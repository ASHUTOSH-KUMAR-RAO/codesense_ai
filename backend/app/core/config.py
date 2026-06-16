# backend/app/core/config.py

from pydantic_settings import BaseSettings  # ← ye hona chahiye
from pydantic import field_validator
from typing import List

class Settings(BaseSettings):
    # App
    APP_ENV: str = "development"
    SECRET_KEY: str
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000"]

    @field_validator("ALLOWED_ORIGINS", mode="before")
    @classmethod
    def parse_allowed_origins(cls, v):
        if isinstance(v, str):
            return [origin.strip() for origin in v.split(",")]
        return v

    # Supabase
    SUPABASE_URL: str
    SUPABASE_KEY: str
    SUPABASE_SERVICE_KEY: str
    DATABASE_URL: str

    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"

    # Clerk
    CLERK_SECRET_KEY: str
    CLERK_WEBHOOK_SECRET: str

    # LLM
    GROQ_API_KEY: str = ""

    # LangSmith
    LANGCHAIN_TRACING_V2: bool = True
    LANGCHAIN_API_KEY: str = ""
    LANGCHAIN_PROJECT: str = "codesense-ai"

    # Sentry
    SENTRY_DSN: str = ""

    # Language Support
    TIER1_LANGUAGES: List[str] = [
        "python", "javascript", "typescript",
        "java", "cpp", "rust", "go",
        "ruby", "php", "kotlin"
    ]

    @field_validator("TIER1_LANGUAGES", mode="before")
    @classmethod
    def parse_tier1_languages(cls, v):
        if isinstance(v, str):
            return [lang.strip() for lang in v.split(",")]
        return v

    GUESSLANG_CONFIDENCE_THRESHOLD: float = 0.75
    DOCKER_LINTER_TIMEOUT: int = 30

    # Celery
    CELERY_BROKER_URL: str = "redis://localhost:6379/1"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/2"

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
