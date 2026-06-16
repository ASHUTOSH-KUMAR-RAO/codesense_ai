
# backend/app/schemas/user.py

from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
import uuid

class UserCreate(BaseModel):
    clerk_id: str
    email: EmailStr
    username: Optional[str] = None

class UserUpdate(BaseModel):
    username: Optional[str] = None
    is_pro: Optional[bool] = None

class UserStats(BaseModel):
    total_reviews: int
    avg_quality_score: float
    is_pro: bool

class UserResponse(BaseModel):
    id: uuid.UUID
    clerk_id: str
    email: str
    username: Optional[str]
    total_reviews: int
    avg_quality_score: float
    is_pro: bool
    created_at: datetime

    class Config:
        from_attributes = True
