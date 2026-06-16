
# backend/app/db/supabase.py

from supabase import create_client, Client
from app.core.config import settings
from loguru import logger

supabase_client: Client = None

def get_supabase() -> Client:
    global supabase_client
    if supabase_client is None:
        supabase_client = create_client(
            settings.SUPABASE_URL,
            settings.SUPABASE_SERVICE_KEY
        )
        logger.info("Supabase client initialized")
    return supabase_client
