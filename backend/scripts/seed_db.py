
# backend/scripts/seed_db.py

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import asyncio
from app.db.session import AsyncSessionLocal
from app.models.user import User
from app.models.review import Review
from loguru import logger
import uuid

async def seed():
    async with AsyncSessionLocal() as db:
        # Test user banao
        user = User(
            id=uuid.uuid4(),
            clerk_id="test_user_seed",
            email="test@codesense.ai",
            total_reviews=3,
            avg_quality_score=85.0,
        )
        db.add(user)
        await db.commit()
        logger.info(f"✅ Test user created: {user.email}")

if __name__ == "__main__":
    asyncio.run(seed())
