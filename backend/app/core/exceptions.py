
# backend/app/core/exceptions.py

from fastapi import Request
from fastapi.responses import JSONResponse
from loguru import logger

class ReviewException(Exception):
    def __init__(self, message: str, status_code: int = 400):
        self.message = message
        self.status_code = status_code

class RateLimitException(Exception):
    def __init__(self, message: str = "Rate limit exceeded"):
        self.message = message

class AuthException(Exception):
    def __init__(self, message: str = "Unauthorized"):
        self.message = message

async def review_exception_handler(request: Request, exc: ReviewException):
    logger.error(f"ReviewException: {exc.message}")
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.message}
    )

async def rate_limit_exception_handler(request: Request, exc: RateLimitException):
    return JSONResponse(
        status_code=429,
        content={"detail": exc.message}
    )

async def auth_exception_handler(request: Request, exc: AuthException):
    return JSONResponse(
        status_code=401,
        content={"detail": exc.message}
    )
