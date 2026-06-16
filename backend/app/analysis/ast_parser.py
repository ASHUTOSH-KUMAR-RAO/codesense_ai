
# backend/app/analysis/ast_parser.py

import ast
import asyncio
from typing import Dict, Any
from loguru import logger

async def parse_code(code: str, language: str) -> Dict[str, Any]:
    """Parse code structure using AST (Python) or Tree-sitter (others)"""
    try:
        if language == "python":
            return await asyncio.to_thread(_parse_python_ast, code)
        else:
            return await _parse_treesitter(code, language)
    except Exception as e:
        logger.error(f"AST parse error: {e}")
        return {}

def _parse_python_ast(code: str) -> Dict[str, Any]:
    tree = ast.parse(code)

    functions = []
    classes = []
    imports = []

    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef):
            functions.append({
                "name": node.name,
                "line": node.lineno,
                "args": [a.arg for a in node.args.args],
                "decorators": [ast.unparse(d) for d in node.decorator_list],
            })
        elif isinstance(node, ast.ClassDef):
            classes.append({
                "name": node.name,
                "line": node.lineno,
                "methods": [n.name for n in ast.walk(node) if isinstance(n, ast.FunctionDef)]
            })
        elif isinstance(node, (ast.Import, ast.ImportFrom)):
            imports.append(ast.unparse(node))

    return {
        "functions": functions,
        "classes": classes,
        "imports": imports,
        "total_lines": len(code.splitlines()),
    }


async def _parse_treesitter(code: str, language: str) -> Dict[str, Any]:
    """Fallback — basic parsing without tree-sitter"""
    lines = code.splitlines()
    return {
        "total_lines": len(lines),
        "language": language,
        "has_errors": False,
        "note": "Basic parsing — tree-sitter not available"
    }
