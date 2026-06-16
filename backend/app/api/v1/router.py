# backend/app/api/v1/router.py

from fastapi import APIRouter
from app.api.v1.routes import review, history, health, user  # ✅ user add kiya

api_router = APIRouter()

api_router.include_router(health.router, tags=["Health"])

api_router.include_router(
    review.router,
    prefix="/review",
    tags=["Review"]
)

api_router.include_router(
    history.router,
    prefix="/history",
    tags=["History"]
)

# ✅ User sync route — auto registration ke liye
api_router.include_router(
    user.router,
    prefix="/user",
    tags=["User"]
)
