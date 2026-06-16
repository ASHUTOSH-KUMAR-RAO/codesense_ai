
# backend/app/api/v1/routes/health.py

from fastapi import APIRouter
from app.db.redis import get_redis
from loguru import logger

router = APIRouter()

@router.get("/health")
async def health_check():
    redis_ok = False
    try:
        redis = await get_redis()
        await redis.ping()
        redis_ok = True
    except Exception as e:
        logger.warning(f"Redis health check failed: {e}")

    return {
        "status": "ok",
        "redis": "ok" if redis_ok else "unavailable",
        "version": "1.0.0"
    }
