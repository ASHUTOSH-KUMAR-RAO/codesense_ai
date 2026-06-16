
# backend/app/rag/retriever.py

from supabase import Client
from app.db.supabase import get_supabase
from app.rag.embeddings import embed_text
from app.schemas.review import Citation
from loguru import logger
from typing import List

MATCH_THRESHOLD = 0.3
MATCH_COUNT = 5

async def retrieve_relevant_docs(
    query: str,
    language: str = "python",
    category: str = "general"
) -> List[Citation]:
    """
    Query Supabase pgvector for relevant documentation chunks
    """
    try:
        supabase: Client = get_supabase()

        # Embed the query
        query_embedding = embed_text(query)

        # Call Supabase RPC function for vector similarity search
        result = supabase.rpc(
            "match_documents",
            {
                "query_embedding": query_embedding,
                "match_threshold": MATCH_THRESHOLD,
                "match_count": MATCH_COUNT,
                "filter_language": language,
                "filter_category": category,
            }
        ).execute()

        if not result.data:
            logger.warning(f"No documents found for query: {query[:50]}")
            return []

        citations = []
        for doc in result.data:
            citations.append(Citation(
                source=doc.get("source", ""),
                title=doc.get("title", ""),
                excerpt=doc.get("content", "")[:300],
                relevance_score=doc.get("similarity", 0.0)
            ))

        logger.info(f"Retrieved {len(citations)} docs for query: {query[:50]}")
        return citations

    except Exception as e:
        logger.error(f"Retrieval error: {e}")
        return []


async def retrieve_multi_query(
    queries: List[str],
    language: str = "python"
) -> List[Citation]:
    """
    Multiple queries retrieve karo aur deduplicate karo
    """
    all_citations = []
    seen_sources = set()

    for query in queries:
        citations = await retrieve_relevant_docs(query, language=language)
        for citation in citations:
            if citation.source not in seen_sources:
                seen_sources.add(citation.source)
                all_citations.append(citation)

    # Sort by relevance
    all_citations.sort(key=lambda x: x.relevance_score, reverse=True)
    return all_citations[:8]  # Top 8 unique citations
