
# backend/app/services/cache_service.py

import hashlib
import json
from typing import Optional, Dict, Any
from loguru import logger
from app.db.redis import get_redis

CACHE_TTL = 86400  # 24 hours

def compute_code_hash(code: str, language: str) -> str:
    """SHA-256 hash — same code + language = same hash"""
    content = f"{language}:{code.strip()}"
    return hashlib.sha256(content.encode()).hexdigest()

async def get_cached_review(code_hash: str) -> Optional[Dict[str, Any]]:
    try:
        redis = await get_redis()
        cached = await redis.get(f"review:{code_hash}")
        if cached:
            logger.info(f"Cache HIT for hash: {code_hash[:16]}...")
            return json.loads(cached)
        logger.info(f"Cache MISS for hash: {code_hash[:16]}...")
        return None
    except Exception as e:
        logger.error(f"Cache get error: {e}")
        return None

async def set_cached_review(
    code_hash: str,
    review_data: Dict[str, Any]
) -> None:
    try:
        redis = await get_redis()
        await redis.setex(
            f"review:{code_hash}",
            CACHE_TTL,
            json.dumps(review_data)
        )
        logger.info(f"Cached review for hash: {code_hash[:16]}...")
    except Exception as e:
        logger.error(f"Cache set error: {e}")

async def delete_cached_review(code_hash: str) -> None:
    try:
        redis = await get_redis()
        await redis.delete(f"review:{code_hash}")
    except Exception as e:
        logger.error(f"Cache delete error: {e}")
