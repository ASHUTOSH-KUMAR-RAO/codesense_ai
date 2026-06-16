# backend/scripts/ingest_huggingface.py

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import asyncio
import time
from loguru import logger
from app.rag.embeddings import embed_batch
from app.db.supabase import get_supabase
from httpx import Timeout

async def ingest_huggingface():
    try:
        from datasets import load_dataset
    except ImportError:
        logger.error("datasets not installed! Run: pip install datasets")
        return

    supabase = get_supabase()
    supabase.postgrest.session.timeout = Timeout(120.0)

    logger.info("Loading HuggingFace dataset...")
    dataset = load_dataset(
        "iamtarun/python_code_instructions_18k_alpaca",
        split="train"
    )

    logger.info(f"Dataset loaded — {len(dataset)} examples")

    rows_to_insert = []
    for i, item in enumerate(dataset.select(range(300))):
        instruction = item.get("instruction", "")
        output = item.get("output", "")
        if not instruction or not output:
            continue
        content = f"## {instruction}\n\n{output}"
        rows_to_insert.append({
            "title": instruction[:100],
            "content": content[:1000],
            "source": "HuggingFace: python_code_instructions_18k_alpaca",
            "language": "python",
            "category": "general",
        })

    logger.info(f"Embedding {len(rows_to_insert)} examples...")
    contents = [r["content"] for r in rows_to_insert]
    embeddings = embed_batch(contents)

    success = 0
    for i, (row, embedding) in enumerate(zip(rows_to_insert, embeddings)):
        row["embedding"] = embedding
        try:
            supabase.table("documents").insert(row).execute()
            success += 1
            if i % 25 == 0:
                logger.info(f"Progress: {i}/{len(rows_to_insert)}")
            time.sleep(0.3)
        except Exception as e:
            logger.error(f"Failed {i}: {e}")
            time.sleep(2)
            try:
                supabase.table("documents").insert(row).execute()
                success += 1
            except:
                continue

    logger.info(f"🎉 Done! {success}/{len(rows_to_insert)} ingested!")

if __name__ == "__main__":
    asyncio.run(ingest_huggingface())
