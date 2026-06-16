
# backend/app/analysis/linting.py

import asyncio
import tempfile
import os
import subprocess
import json
from typing import Dict, Any
from loguru import logger

async def run_linter(code: str, language: str) -> Dict[str, Any]:
    try:
        if language == "python":
            return await asyncio.to_thread(_pylint_check, code)
        elif language in ["javascript", "typescript"]:
            return await asyncio.to_thread(_eslint_check, code, language)
        else:
            return {"issues": [], "language": language}
    except Exception as e:
        logger.error(f"Linting error: {e}")
        return {"issues": []}

def _pylint_check(code: str) -> Dict[str, Any]:
    import pylint.lint
    from pylint.reporters.json_reporter import JSONReporter
    import io

    with tempfile.NamedTemporaryFile(
        mode="w", suffix=".py", delete=False
    ) as f:
        f.write(code)
        tmp_path = f.name

    try:
        output = io.StringIO()
        reporter = JSONReporter(output)

        pylint.lint.Run(
            [tmp_path, "--output-format=json"],
            reporter=reporter,
            exit=False
        )

        output.seek(0)
        raw = output.getvalue()

        issues = []
        if raw.strip():
            data = json.loads(raw)
            for item in data:
                issues.append({
                    "line": item.get("line"),
                    "message": item.get("message"),
                    "symbol": item.get("symbol"),
                    "category": item.get("type"),
                })

        return {"issues": issues, "total": len(issues)}
    finally:
        os.unlink(tmp_path)

def _eslint_check(code: str, language: str) -> Dict[str, Any]:
    ext = ".ts" if language == "typescript" else ".js"

    with tempfile.NamedTemporaryFile(
        mode="w", suffix=ext, delete=False
    ) as f:
        f.write(code)
        tmp_path = f.name

    try:
        result = subprocess.run(
            ["eslint", "--format=json", tmp_path],
            capture_output=True, text=True, timeout=30
        )

        issues = []
        if result.stdout:
            data = json.loads(result.stdout)
            for file_result in data:
                for msg in file_result.get("messages", []):
                    issues.append({
                        "line": msg.get("line"),
                        "message": msg.get("message"),
                        "severity": "error" if msg.get("severity") == 2 else "warning",
                    })

        return {"issues": issues}
    except Exception as e:
        logger.warning(f"ESLint error: {e}")
        return {"issues": []}
    finally:
        os.unlink(tmp_path)
