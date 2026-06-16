
# backend/app/rag/embeddings.py

from sentence_transformers import SentenceTransformer
from loguru import logger
from typing import List
import numpy as np

# Singleton pattern — model ek baar load hoga
_model: SentenceTransformer = None

def get_embedding_model() -> SentenceTransformer:
    global _model
    if _model is None:
        logger.info("Loading embedding model...")
        _model = SentenceTransformer("all-MiniLM-L6-v2")
        logger.info("Embedding model loaded ✅")
    return _model

def embed_text(text: str) -> List[float]:
    model = get_embedding_model()
    embedding = model.encode(text, normalize_embeddings=True)
    return embedding.tolist()

def embed_batch(texts: List[str]) -> List[List[float]]:
    model = get_embedding_model()
    embeddings = model.encode(texts, normalize_embeddings=True, batch_size=32)
    return embeddings.tolist()
