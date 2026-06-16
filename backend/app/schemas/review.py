
# backend/app/schemas/review.py

from pydantic import BaseModel, field_validator
from typing import Optional, List, Any
from datetime import datetime
import uuid

# ── Request ──────────────────────────────────────────────
class ReviewRequest(BaseModel):
    code: str
    language: Optional[str] = None  # If None, auto-detect

    @field_validator("code")
    @classmethod
    def code_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Code cannot be empty")
        if len(v) > 50000:
            raise ValueError("Code too large — max 50,000 characters")
        return v

class LanguageDetectRequest(BaseModel):
    code: str

# ── Citation ─────────────────────────────────────────────
class Citation(BaseModel):
    source: str
    title: str
    excerpt: str
    relevance_score: float

# ── Review Issue ─────────────────────────────────────────
class ReviewIssue(BaseModel):
    line_number: Optional[int] = None
    severity: str          # critical / high / medium / low
    category: str          # security / performance / style / bug
    message: str
    suggestion: str
    citation: Optional[Citation] = None

# ── Response ─────────────────────────────────────────────
class ReviewResponse(BaseModel):
    id: uuid.UUID
    language: str
    language_tier: int
    quality_score: float
    letter_grade: str
    issues: List[ReviewIssue]
    formatted_code: Optional[str]
    citations: List[Citation]
    token_usage: int
    cache_hit: bool
    created_at: datetime

    class Config:
        from_attributes = True

class ReviewHistoryItem(BaseModel):
    id: uuid.UUID
    language: str
    quality_score: float
    letter_grade: str
    created_at: datetime
    cache_hit: bool

    class Config:
        from_attributes = True

class LanguageDetectResponse(BaseModel):
    language: str
    confidence: float
    tier: int
