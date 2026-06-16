# backend/app/rag/ingestion.py

"""
Knowledge base documents ko Supabase pgvector mein ingest karo
Run: python -m app.rag.ingestion
"""

import os
import asyncio
import time
from pathlib import Path
from loguru import logger
from app.rag.embeddings import embed_batch
from app.db.supabase import get_supabase

KNOWLEDGE_BASE_DIR = Path(__file__).parent.parent.parent / "knowledge_base"
CHUNK_SIZE = 500
CHUNK_OVERLAP = 50

def chunk_text(text: str, chunk_size: int = CHUNK_SIZE) -> list[str]:
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunk_size - CHUNK_OVERLAP):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)
    return chunks

def get_category_from_filename(filename: str) -> str:
    if "security" in filename: return "security"
    elif "performance" in filename: return "performance"
    elif "style" in filename or "pep" in filename: return "style"
    elif "antipattern" in filename: return "bugs"
    else: return "general"

def get_language_from_filename(filename: str) -> str:
    if "python" in filename or "pep" in filename: return "python"
    elif "javascript" in filename or "js" in filename: return "javascript"
    elif "java" in filename: return "java"
    else: return "general"

async def ingest_documents():
    supabase = get_supabase()

    # Timeout badhao
    from httpx import Timeout
    supabase.postgrest.session.timeout = Timeout(120.0)

    md_files = list(KNOWLEDGE_BASE_DIR.glob("*.md"))

    if not md_files:
        logger.warning(f"No .md files found in {KNOWLEDGE_BASE_DIR}")
        return

    logger.info(f"Found {len(md_files)} documents to ingest")
    total_chunks = 0

    for file_path in md_files:
        logger.info(f"Processing: {file_path.name}")

        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()

        chunks = chunk_text(content)
        category = get_category_from_filename(file_path.name)
        language = get_language_from_filename(file_path.name)

        # Batch embed karo
        embeddings = embed_batch(chunks)

        # Ek ek row insert karo — timeout avoid karne ke liye
        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
            row = {
                "title": f"{file_path.stem} — Part {i+1}",
                "content": chunk,
                "source": file_path.name,
                "language": language,
                "category": category,
                "embedding": embedding
            }
            try:
                supabase.table("documents").insert(row).execute()
                logger.info(f"✅ Inserted chunk {i+1} for {file_path.name}")
            except Exception as e:
                logger.error(f"❌ Failed chunk {i+1} for {file_path.name}: {e}")
                # 2 second wait karke retry karo
                time.sleep(2)
                try:
                    supabase.table("documents").insert(row).execute()
                    logger.info(f"✅ Retry successful for chunk {i+1}")
                except Exception as e2:
                    logger.error(f"❌ Retry failed: {e2}")
                    continue

            # Har insert ke baad thoda wait karo
            time.sleep(0.5)

        total_chunks += len(chunks)
        logger.info(f"🎉 {file_path.name} — {len(chunks)} chunks ingested")

    logger.info(f"🎉 Ingestion complete! Total chunks: {total_chunks}")

if __name__ == "__main__":
    asyncio.run(ingest_documents())
