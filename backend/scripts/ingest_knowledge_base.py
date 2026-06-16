
# backend/scripts/ingest_knowledge_base.py

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.rag.ingestion import ingest_documents
import asyncio

if __name__ == "__main__":
    print("🚀 Starting knowledge base ingestion...")
    asyncio.run(ingest_documents())
