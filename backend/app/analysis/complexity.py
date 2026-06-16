
# backend/app/analysis/complexity.py

import asyncio
from typing import Dict, Any
from loguru import logger

async def get_complexity_report(code: str, language: str) -> Dict[str, Any]:
    try:
        if language == "python":
            return await asyncio.to_thread(_radon_complexity, code)
        else:
            return await asyncio.to_thread(_lizard_complexity, code, language)
    except Exception as e:
        logger.error(f"Complexity error: {e}")
        return {}

def _radon_complexity(code: str) -> Dict[str, Any]:
    from radon.complexity import cc_visit
    from radon.metrics import mi_visit

    blocks = cc_visit(code)
    mi_score = mi_visit(code, multi=True)

    functions = []
    for block in blocks:
        functions.append({
            "name": block.name,
            "complexity": block.complexity,
            "rank": block.rank,
            "line": block.lineno,
        })

    high_complexity = [f for f in functions if f["complexity"] > 10]

    return {
        "functions": functions,
        "high_complexity_functions": high_complexity,
        "maintainability_index": round(mi_score, 2),
        "avg_complexity": round(
            sum(f["complexity"] for f in functions) / len(functions), 2
        ) if functions else 0,
    }

def _lizard_complexity(code: str, language: str) -> Dict[str, Any]:
    import lizard
    result = lizard.analyze_file.analyze_source_code(f"code.{language}", code)

    functions = []
    for func in result.function_list:
        functions.append({
            "name": func.name,
            "complexity": func.cyclomatic_complexity,
            "line": func.start_line,
        })

    return {
        "functions": functions,
        "high_complexity_functions": [
            f for f in functions if f["complexity"] > 10
        ],
        "avg_complexity": round(
            sum(f["complexity"] for f in functions) / len(functions), 2
        ) if functions else 0,
    }
