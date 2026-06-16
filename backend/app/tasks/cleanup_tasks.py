
# backend/app/tasks/cleanup_tasks.py

from app.tasks.celery_app import celery_app
from loguru import logger

@celery_app.task(name="tasks.cleanup_old_reviews")
def cleanup_old_reviews():
    """30 din purane reviews delete karo"""
    try:
        import asyncio
        from app.db.session import AsyncSessionLocal
        from app.models.review import Review
        from sqlalchemy import delete
        from datetime import datetime, timedelta

        async def _run():
            async with AsyncSessionLocal() as db:
                cutoff = datetime.utcnow() - timedelta(days=30)
                await db.execute(
                    delete(Review).where(Review.created_at < cutoff)
                )
                await db.commit()
                logger.info("Old reviews cleanup complete")

        asyncio.run(_run())

    except Exception as e:
        logger.error(f"Cleanup error: {e}")
