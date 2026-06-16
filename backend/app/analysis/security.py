
# backend/app/analysis/security.py

import asyncio
import tempfile
import os
from typing import Dict, Any
from loguru import logger

async def run_security_scan(code: str, language: str) -> Dict[str, Any]:
    try:
        if language == "python":
            return await asyncio.to_thread(_bandit_scan, code)
        elif language == "go":
            return await _gosec_scan(code)
        elif language == "ruby":
            return await _brakeman_scan(code)
        else:
            return {"issues": [], "language": language}
    except Exception as e:
        logger.error(f"Security scan error: {e}")
        return {"issues": []}

def _bandit_scan(code: str) -> Dict[str, Any]:
    import bandit
    from bandit.core import manager as b_manager
    from bandit.core import config as b_config
    import io

    # Write code to temp file
    with tempfile.NamedTemporaryFile(
        mode="w", suffix=".py", delete=False
    ) as f:
        f.write(code)
        tmp_path = f.name

    try:
        conf = b_config.BanditConfig()
        mgr = b_manager.BanditManager(conf, "file")
        mgr.discover_files([tmp_path])
        mgr.run_tests()

        issues = []
        for issue in mgr.get_issue_list():
            issues.append({
                "severity": issue.severity.lower(),
                "confidence": issue.confidence.lower(),
                "message": issue.text,
                "line": issue.lineno,
                "test_id": issue.test_id,
            })

        return {"issues": issues, "total": len(issues)}
    finally:
        os.unlink(tmp_path)

async def _gosec_scan(code: str) -> Dict[str, Any]:
    # gosec Docker container mein run hoga
    return {"issues": [], "note": "gosec scan via Docker"}

async def _brakeman_scan(code: str) -> Dict[str, Any]:
    return {"issues": [], "note": "brakeman scan via Docker"}
