
# backend/app/services/user_service.py

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.user import User
from loguru import logger

async def get_or_create_user(
    db: AsyncSession,
    clerk_id: str,
    email: str
) -> User:
    try:
        result = await db.execute(
            select(User).where(User.clerk_id == clerk_id)
        )
        user = result.scalar_one_or_none()

        if not user:
            user = User(clerk_id=clerk_id, email=email)
            db.add(user)
            await db.commit()
            await db.refresh(user)
            logger.info(f"New user created: {clerk_id}")

        return user
    except Exception as e:
        await db.rollback()
        logger.error(f"get_or_create_user error: {e}")
        raise
