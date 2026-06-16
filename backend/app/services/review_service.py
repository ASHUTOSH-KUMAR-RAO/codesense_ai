# backend/app/services/review_service.py

import json
from typing import AsyncGenerator, Optional
from loguru import logger
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid
import datetime

from app.core.config import settings
from app.schemas.review import ReviewRequest
from app.models.review import Review
from app.models.user import User

# ── Language Detection ────────────────────────────────────
def detect_language(code: str) -> tuple[str, float]:
    return _pygments_detect(code)

def _pygments_detect(code: str) -> tuple[str, float]:
    from pygments.lexers import guess_lexer
    from pygments.util import ClassNotFound
    try:
        lexer = guess_lexer(code)
        lang = lexer.name.lower()
        mappings = {
            "python 3": "python",
            "javascript": "javascript",
            "typescript": "typescript",
            "go": "go",
        }
        return mappings.get(lang, lang), 0.85
    except ClassNotFound:
        return "python", 0.5

get_language_tier = lambda language: 1 if language.lower() in [l.lower() for l in settings.TIER1_LANGUAGES] else 2

# ── Main Review Stream ────────────────────────────────────
async def stream_review(
    request: ReviewRequest,
    user_id: str,
    db: AsyncSession
) -> AsyncGenerator[str, None]:

    if request.language:
        language = request.language.lower()
        confidence = 1.0
    else:
        language, confidence = detect_language(request.code)

    tier = get_language_tier(language)

    yield f"data: {json.dumps({'type': 'language', 'language': language, 'tier': tier, 'confidence': round(confidence, 2)})}\n\n"

    from app.rag.pipeline import run_review_pipeline
    final_data = None

    async for chunk in run_review_pipeline(request.code, language, tier):
        yield chunk
        if '"type": "complete"' in chunk:
            try:
                data = json.loads(chunk.replace("data: ", "").strip())
                if data.get("type") == "complete":
                    final_data = data.get("data", {})
            except Exception:
                pass

    # ✅ DB mein save karo
    if final_data and db:
        try:
            # Pehle DB se user ka actual UUID fetch karo
            result = await db.execute(
                select(User).where(User.clerk_id == user_id)
            )
            db_user = result.scalar_one_or_none()

            if db_user:
                review = Review(
                    user_id=db_user.id,  # ✅ actual UUID
                    original_code=request.code,
                    formatted_code=final_data.get("refactored_code", ""),
                    language=language,
                    language_tier=tier,
                    quality_score=final_data.get("quality_score"),
                    letter_grade=final_data.get("letter_grade"),
                    review_data={
                        "bugs": final_data.get("bugs", []),
                        "vulnerabilities": final_data.get("vulnerabilities", []),
                        "practices": final_data.get("practices", []),
                        "styles": final_data.get("styles", []),
                        "metrics": final_data.get("metrics", {}),
                    },
                    citations=final_data.get("citations", []),
                    code_hash=str(uuid.uuid5(uuid.NAMESPACE_DNS, request.code)),
                )
                db.add(review)
                await db.commit()
                await db.refresh(review)
                logger.info(f"✅ Review saved to DB: {review.id}")
            else:
                logger.error(f"❌ User not found in DB: {user_id}")

        except Exception as e:
            logger.error(f"❌ DB save failed: {e}")
            await db.rollback()

        yield f"data: {json.dumps({'type': 'complete', 'data': final_data})}\n\n"

    yield "data: [DONE]\n\n"

# ── Get History ───────────────────────────────────────────
async def get_review_history(
    db: AsyncSession,
    user_id: Optional[str] = None,
    page: int = 1,
    per_page: int = 10
) -> dict:
    try:
        result = await db.execute(
            select(User).where(User.clerk_id == user_id)
        )
        db_user = result.scalar_one_or_none()

        if not db_user:
            return {"items": [], "page": page, "per_page": per_page, "has_next": False, "has_prev": False}

        query = select(Review).where(
            Review.user_id == db_user.id
        ).order_by(Review.created_at.desc())

        result = await db.execute(query)
        reviews = result.scalars().all()

        items = [
            {
                "id": str(r.id),
                "language": r.language,
                "letter_grade": r.letter_grade,
                "quality_score": r.quality_score,
                "created_at": r.created_at.isoformat() + "Z",
                "issue_count": len(r.review_data.get("bugs", [])) + len(r.review_data.get("vulnerabilities", []))
            }
            for r in reviews
        ]

        return {
            "items": items,
            "page": page,
            "per_page": per_page,
            "has_next": False,
            "has_prev": False
        }
    except Exception as e:
        logger.error(f"History fetch failed: {e}")
        return {"items": [], "page": page, "per_page": per_page, "has_next": False, "has_prev": False}

# ── Get Single Review ─────────────────────────────────────
async def get_review_by_id(db: AsyncSession, review_id: str, user_id: Optional[str] = None):
    try:
        result = await db.execute(
            select(Review).where(Review.id == uuid.UUID(review_id))
        )
        return result.scalar_one_or_none()
    except Exception as e:
        logger.error(f"Review fetch failed: {e}")
        return None
