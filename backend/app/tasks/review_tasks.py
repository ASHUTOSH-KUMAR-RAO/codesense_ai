
# backend/app/tasks/review_tasks.py

from app.tasks.celery_app import celery_app
from loguru import logger

@celery_app.task(
    bind=True,
    max_retries=3,
    default_retry_delay=60,
    name="tasks.save_review"
)
def save_review_task(self, review_data: dict, user_id: str):
    """Background mein review save karo"""
    try:
        import asyncio
        from app.db.session import AsyncSessionLocal
        from app.services.review_service import _save_review

        async def _run():
            async with AsyncSessionLocal() as db:
                await _save_review(
                    db=db,
                    user_id=user_id,
                    code=review_data["code"],
                    language=review_data["language"],
                    tier=review_data["tier"],
                    code_hash=review_data["code_hash"],
                    review_data=review_data["result"]
                )

        asyncio.run(_run())
        logger.info(f"Review saved via Celery for user: {user_id}")

    except Exception as e:
        logger.error(f"Celery save_review error: {e}")
        raise self.retry(exc=e)


@celery_app.task(name="tasks.cache_review")
def cache_review_task(code_hash: str, review_data: dict):
    """Background mein cache set karo"""
    try:
        import asyncio
        from app.services.cache_service import set_cached_review

        asyncio.run(set_cached_review(code_hash, review_data))
        logger.info(f"Review cached via Celery: {code_hash[:16]}")

    except Exception as e:
        logger.error(f"Celery cache_review error: {e}")
