# backend/app/api/v1/routes/user.py

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.session import get_db
from app.models.user import User
from pydantic import BaseModel
from loguru import logger

router = APIRouter()

class UserSyncRequest(BaseModel):
    clerk_id: str
    email: str

@router.post("/sync")
async def sync_user(
    payload: UserSyncRequest,
    db: AsyncSession = Depends(get_db)
):
    # Already exists check karo
    result = await db.execute(
        select(User).where(User.clerk_id == payload.clerk_id)
    )
    existing = result.scalar_one_or_none()

    if existing:
        logger.info(f"User already exists: {payload.clerk_id}")
        return {"status": "exists", "user_id": str(existing.id)}

    # Naya user banao
    new_user = User(
        clerk_id=payload.clerk_id,
        email=payload.email,
    )
    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)
    logger.info(f"✅ New user synced: {payload.clerk_id}")

    return {"status": "created", "user_id": str(new_user.id)}
