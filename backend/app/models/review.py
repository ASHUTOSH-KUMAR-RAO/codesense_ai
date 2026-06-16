# backend/app/models/review.py

from sqlalchemy import Column, String, Integer, Float, Text, Boolean, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
import uuid
from app.models.base import Base, TimestampMixin

class Review(Base, TimestampMixin):
    __tablename__ = "reviews"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, index=True)  # ✅ Fix

    original_code = Column(Text, nullable=False)
    formatted_code = Column(Text, nullable=True)
    language = Column(String, nullable=True)
    language_tier = Column(Integer, nullable=True)
    quality_score = Column(Float, nullable=True)
    letter_grade = Column(String, nullable=True)
    review_data = Column(JSONB, default=dict)
    citations = Column(JSONB, default=list)
    token_usage = Column(Integer, default=0)
    cache_hit = Column(Boolean, default=False)
    code_hash = Column(String, nullable=True)

    user = relationship("User", back_populates="reviews")
