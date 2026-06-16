# backend/app/rag/pipeline.py

import json
import asyncio
from typing import AsyncGenerator, List, Dict, Any
from loguru import logger
from openai import AsyncOpenAI

from app.core.config import settings
from app.rag.retriever import retrieve_multi_query
from app.rag.prompts import build_review_prompt, build_query_prompt
from app.schemas.review import Citation
from app.analysis.ast_parser import parse_code
from app.analysis.complexity import get_complexity_report
from app.analysis.security import run_security_scan
from app.analysis.linting import run_linter
from app.analysis.formatter import format_code

# ── Groq Client (OpenAI compatible) ──────────────────────
client = AsyncOpenAI(
    api_key=settings.GROQ_API_KEY,
    base_url="https://api.groq.com/openai/v1",
)

MODEL = "openai/gpt-oss-20b"

# ── Grade Calculator ──────────────────────────────────────
def calculate_grade(score: float) -> str:
    if score >= 90: return "A"
    elif score >= 80: return "B"
    elif score >= 70: return "C"
    elif score >= 60: return "D"
    else: return "F"

# ── Query Generator ───────────────────────────────────────
async def generate_retrieval_queries(
    code: str,
    language: str,
    issues: List[str]
) -> List[str]:
    try:
        response = await client.chat.completions.create(
            model=MODEL,
            max_tokens=500,
            messages=[{
                "role": "user",
                "content": build_query_prompt(code[:500], language, ", ".join(issues[:5]))
            }]
        )
        text = response.choices[0].message.content.strip()
        queries = json.loads(text)
        return queries if isinstance(queries, list) else []
    except Exception as e:
        logger.error(f"Query generation error: {e}")
        return [
            f"{language} best practices",
            f"{language} security vulnerabilities",
            f"{language} performance optimization"
        ]

# ── Analysis Runner ───────────────────────────────────────
async def run_analysis(code: str, language: str, tier: int) -> Dict[str, Any]:
    report = {}

    if tier == 1:
        tasks = [
            parse_code(code, language),
            get_complexity_report(code, language),
            run_security_scan(code, language),
            run_linter(code, language),
            format_code(code, language),
        ]
        results = await asyncio.gather(*tasks, return_exceptions=True)

        report["ast"] = results[0] if not isinstance(results[0], Exception) else {}
        report["complexity"] = results[1] if not isinstance(results[1], Exception) else {}
        report["security"] = results[2] if not isinstance(results[2], Exception) else {}
        report["linting"] = results[3] if not isinstance(results[3], Exception) else {}
        report["formatted_code"] = results[4] if not isinstance(results[4], Exception) else code
    else:
        report["ast"] = await parse_code(code, language)
        report["formatted_code"] = code

    return report

# ── Format Context Docs ───────────────────────────────────
def format_context_docs(citations: List[Citation]) -> str:
    if not citations:
        return "No specific documentation found."

    formatted = []
    for i, citation in enumerate(citations, 1):
        formatted.append(f"""[{i}] {citation.title}
Source: {citation.source}
Relevance: {citation.relevance_score:.2f}
Content: {citation.excerpt}""")
    return "\n\n".join(formatted)

# ── Main Pipeline ─────────────────────────────────────────
async def run_review_pipeline(
    code: str,
    language: str,
    tier: int
) -> AsyncGenerator[str, None]:

    try:
        # STEP 1: Static Analysis
        logger.info(f"Step 1: Running {tier} tier analysis for {language}")
        yield f"data: {json.dumps({'type': 'status', 'message': 'Running static analysis...'})}\n\n"

        analysis_report = await run_analysis(code, language, tier)
        formatted_code = analysis_report.get("formatted_code", code)

        security_issues = list(analysis_report.get("security", {}).get("issues", []))
        linting_issues = list(analysis_report.get("linting", {}).get("issues", []))
        all_issues = security_issues + linting_issues

        # STEP 2: Generate Retrieval Queries
        logger.info("Step 2: Generating retrieval queries")
        yield f"data: {json.dumps({'type': 'status', 'message': 'Generating search queries...'})}\n\n"

        queries = await generate_retrieval_queries(
            code=code,
            language=language,
            issues=[str(i) for i in all_issues[:5]]
        )

        # STEP 3: RAG Retrieval
        logger.info(f"Step 3: Retrieving docs for {len(queries)} queries")
        yield f"data: {json.dumps({'type': 'status', 'message': 'Retrieving relevant documentation...'})}\n\n"

        citations = await retrieve_multi_query(queries, language=language)

        # STEP 4: Build Prompt
        logger.info("Step 4: Building LLM prompt")
        context_docs = format_context_docs(citations)

        analysis_summary = json.dumps({
            "complexity": analysis_report.get("complexity", {}),
            "security_issues": security_issues[:10],
            "linting_issues": linting_issues[:10],
        }, indent=2)

        prompt = build_review_prompt(code, language, analysis_summary, context_docs)

        # STEP 5: LLM Streaming
        logger.info("Step 5: Streaming LLM review")
        yield f"data: {json.dumps({'type': 'status', 'message': 'Generating AI review...'})}\n\n"

        full_response = ""

        stream = await client.chat.completions.create(
            model=MODEL,
            max_tokens=4000,
            messages=[{"role": "user", "content": prompt}],
            stream=True
        )

        async for chunk in stream:
            text = chunk.choices[0].delta.content or ""
            if text:
                full_response += text
                yield f"data: {json.dumps({'type': 'token', 'content': text})}\n\n"

        # STEP 6: Parse Response
        logger.info("Step 6: Parsing LLM response")
        clean = full_response.strip()
        if "```json" in clean:
            clean = clean.split("```json")[1].split("```")[0].strip()
        elif "```" in clean:
            clean = clean.split("```")[1].split("```")[0].strip()

        review_data = json.loads(clean)
        quality_score = review_data.get("quality_score", 70)
        letter_grade = calculate_grade(quality_score)

        # STEP 7: Final Result
        final_result = {
            "type": "complete",
            "quality_score": quality_score,
            "letter_grade": letter_grade,
            "summary": review_data.get("summary", ""),
            "issues": review_data.get("issues", []),
            "formatted_code": review_data.get("formatted_code", formatted_code),
            "citations": [c.model_dump() for c in citations],
            "token_usage": 0,
        }

        yield f"data: {json.dumps({'type': 'complete', 'data': final_result})}\n\n"
        yield "data: [DONE]\n\n"

        logger.info(f"Pipeline complete — Score: {quality_score} Grade: {letter_grade}")

    except Exception as e:
        logger.error(f"Pipeline error: {e}")
        yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"
