
# backend/app/models/user.py

from sqlalchemy import Column, String, Integer, Float, Boolean
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
from app.models.base import Base, TimestampMixin

class User(Base, TimestampMixin):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    clerk_id = Column(String, unique=True, nullable=False, index=True)
    email = Column(String, unique=True, nullable=False)
    username = Column(String, nullable=True)

    # Stats
    total_reviews = Column(Integer, default=0)
    avg_quality_score = Column(Float, default=0.0)
    is_pro = Column(Boolean, default=False)

    # Relationships
    reviews = relationship("Review", back_populates="user", lazy="dynamic")
