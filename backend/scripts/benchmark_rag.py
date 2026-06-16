
# backend/scripts/benchmark_rag.py

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import asyncio
import time
from app.rag.retriever import retrieve_relevant_docs
from loguru import logger

TEST_QUERIES = [
    "python function naming conventions",
    "SQL injection prevention",
    "python performance optimization",
    "secure password hashing",
    "clean code principles",
]

async def benchmark():
    logger.info("🚀 Starting RAG benchmark...")

    total_time = 0
    total_results = 0

    for query in TEST_QUERIES:
        start = time.time()
        citations = await retrieve_relevant_docs(query, language="python")
        elapsed = time.time() - start
        total_time += elapsed
        total_results += len(citations)

        logger.info(f"Query: '{query[:40]}...'")
        logger.info(f"  Results: {len(citations)} | Time: {elapsed:.2f}s")

        for c in citations:
            logger.info(f"  → {c.title} (score: {c.relevance_score:.3f})")

    logger.info(f"\n📊 BENCHMARK RESULTS:")
    logger.info(f"  Total queries: {len(TEST_QUERIES)}")
    logger.info(f"  Avg time: {total_time/len(TEST_QUERIES):.2f}s")
    logger.info(f"  Avg results: {total_results/len(TEST_QUERIES):.1f}")

if __name__ == "__main__":
    asyncio.run(benchmark())
