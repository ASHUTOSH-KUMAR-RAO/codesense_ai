
# backend/app/api/v1/routes/review.py

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.review import (
    ReviewRequest,
    ReviewResponse,
    LanguageDetectRequest,
    LanguageDetectResponse
)
from app.services.review_service import (
    stream_review,
    detect_language,
    get_language_tier,
    get_review_by_id
)
from app.core.config import settings
import uuid

router = APIRouter()

@router.post("/")
async def submit_review(
    request: ReviewRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Submit code for review — SSE streaming response"""
    return StreamingResponse(
        stream_review(request, str(current_user.clerk_id), db),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        }
    )

@router.get("/{review_id}")
async def get_review(
    review_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Get single review by ID"""
    try:
        uuid.UUID(review_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid review ID")

    review = await get_review_by_id(db, review_id, str(current_user.id))
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")

    return ReviewResponse.model_validate(review)

@router.post("/detect-language", response_model=LanguageDetectResponse)
async def detect_language_endpoint(
    request: LanguageDetectRequest,
    current_user: User = Depends(get_current_user)
):
    """Detect programming language of submitted code"""
    language, confidence = await detect_language(request.code)
    tier = get_language_tier(language)
    return LanguageDetectResponse(
        language=language,
        confidence=confidence,
        tier=tier
    )

@router.get("/supported-languages")
async def get_supported_languages(
    current_user: User = Depends(get_current_user)
):
    """List all supported languages with tier info"""
    tier1 = [l.lower() for l in settings.TIER1_LANGUAGES]
    return {
        "tier1": tier1,
        "tier2": "All other languages via Tree-sitter + LLM",
        "total_supported": "80+"
    }
