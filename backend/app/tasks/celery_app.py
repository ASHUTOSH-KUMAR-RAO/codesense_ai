

# backend/app/tasks/celery_app.py

from celery import Celery
from app.core.config import settings

celery_app = Celery(
    "codesense",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND,
    include=[
        "app.tasks.review_tasks",
        "app.tasks.cleanup_tasks"
    ]
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="Asia/Kolkata",
    enable_utc=True,
    task_track_started=True,
    task_acks_late=True,
    worker_prefetch_multiplier=1,
    # Beat schedule — cleanup har raat 2 baje
    beat_schedule={
        "cleanup-old-cache": {
            "task": "app.tasks.cleanup_tasks.cleanup_old_reviews",
            "schedule": 86400.0,  # 24 hours
        }
    }
)
