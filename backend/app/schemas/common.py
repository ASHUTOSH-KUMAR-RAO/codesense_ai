
# backend/app/schemas/common.py

from pydantic import BaseModel
from typing import Optional, Any
from datetime import datetime
import uuid

class BaseResponse(BaseModel):
    success: bool = True
    message: str = "OK"

class PaginatedResponse(BaseModel):
    items: list[Any]
    total: int
    page: int
    per_page: int
    has_next: bool
    has_prev: bool
