
# backend/app/analysis/formatter.py

import asyncio
import tempfile
import os
import subprocess
from loguru import logger

async def format_code(code: str, language: str) -> str:
    try:
        if language == "python":
            return await asyncio.to_thread(_black_format, code)
        elif language in ["javascript", "typescript"]:
            return await asyncio.to_thread(_prettier_format, code, language)
        elif language == "go":
            return await asyncio.to_thread(_gofmt_format, code)
        elif language == "rust":
            return await asyncio.to_thread(_rustfmt_format, code)
        else:
            return code
    except Exception as e:
        logger.error(f"Formatter error: {e}")
        return code

def _black_format(code: str) -> str:
    import black
    try:
        return black.format_str(code, mode=black.Mode())
    except Exception:
        return code

def _prettier_format(code: str, language: str) -> str:
    ext = ".ts" if language == "typescript" else ".js"
    with tempfile.NamedTemporaryFile(
        mode="w", suffix=ext, delete=False
    ) as f:
        f.write(code)
        tmp_path = f.name
    try:
        subprocess.run(
            ["prettier", "--write", tmp_path],
            capture_output=True, timeout=30
        )
        with open(tmp_path) as f:
            return f.read()
    except Exception:
        return code
    finally:
        os.unlink(tmp_path)

def _gofmt_format(code: str) -> str:
    result = subprocess.run(
        ["gofmt"],
        input=code, capture_output=True,
        text=True, timeout=30
    )
    return result.stdout if result.returncode == 0 else code

def _rustfmt_format(code: str) -> str:
    with tempfile.NamedTemporaryFile(
        mode="w", suffix=".rs", delete=False
    ) as f:
        f.write(code)
        tmp_path = f.name
    try:
        subprocess.run(
            ["rustfmt", tmp_path],
            capture_output=True, timeout=30
        )
        with open(tmp_path) as f:
            return f.read()
    except Exception:
        return code
    finally:
        os.unlink(tmp_path)
