
# backend/app/core/security.py

from fastapi import HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
import httpx
from app.core.config import settings
from loguru import logger

security = HTTPBearer()

async def get_clerk_public_keys():
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"https://api.clerk.dev/v1/jwks",
            headers={"Authorization": f"Bearer {settings.CLERK_SECRET_KEY}"}
        )
        return response.json()

async def verify_clerk_token(
    credentials: HTTPAuthorizationCredentials = Security(security)
) -> dict:
    token = credentials.credentials
    try:
        jwks = await get_clerk_public_keys()
        header = jwt.get_unverified_header(token)

        # Find matching key
        public_key = None
        for key in jwks.get("keys", []):
            if key.get("kid") == header.get("kid"):
                public_key = key
                break

        if not public_key:
            raise HTTPException(status_code=401, detail="Invalid token key")

        payload = jwt.decode(
            token,
            public_key,
            algorithms=["RS256"],
            options={"verify_aud": False}
        )
        return payload

    except JWTError as e:
        logger.error(f"JWT Error: {e}")
        raise HTTPException(status_code=401, detail="Invalid or expired token")
