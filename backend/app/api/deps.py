# backend/app/api/deps.py

from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db.session import get_db
from app.models.user import User
from app.core.config import settings
from clerk_backend_api import Clerk
import jwt

security = HTTPBearer()
clerk_client = Clerk(bearer_auth=settings.CLERK_SECRET_KEY)

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncSession = Depends(get_db)
) -> User:
    token = credentials.credentials

    try:
        # JWT decode karo without verification pehle clerk_id nikalne ke liye
        payload = jwt.decode(token, options={"verify_signature": False})
        clerk_id = payload.get("sub")

    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {str(e)}")

    if not clerk_id:
        raise HTTPException(status_code=401, detail="Invalid token payload")

    # DB se real user fetch karo
    result = await db.execute(
        select(User).where(User.clerk_id == clerk_id)
    )
    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="User not found in DB")

    return user
