
# Changelog

All notable changes to **CodeSense AI** will be documented in this file.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) — we follow [Semantic Versioning](https://semver.org/).

---

## [1.0.0] - 2026-06-16 🎉

### 🚀 Initial Release

---

### Frontend (Next.js 16.2 + TypeScript)

#### Added
- Monaco Editor integration with syntax highlighting for 50+ languages
- Real-time streaming review with typewriter effect via SSE
- Citation panel — every suggestion links to its source document
- Multi-tab review UI: Security, Performance, Style, Bugs, Best Practices
- Code Quality Score — circular indicator (0–100) with letter grade (A/B/C/D/F)
- Before/After diff viewer using `diff2html` + `react-diff-viewer`
- Review History Timeline — all past reviews saved and searchable
- Command Palette (`Ctrl+K`) powered by `cmdk`
- Dark / Light mode with `next-themes` and system preference detection
- One-click PDF export of review results
- Smooth scrolling via `Lenis`
- Framer Motion powered animations and page transitions
- Clerk Authentication — social login (Google, GitHub), magic links, MFA
- Responsive design for desktop, tablet, and mobile
- Toast notifications via `Sonner`
- Zustand for global state management
- TanStack Query (React Query v5) for server state
- Posthog analytics integration
- Sentry error tracking

---

### Backend (FastAPI + Python 3.11)

#### Added
- FastAPI REST API with full Swagger / ReDoc documentation
- LangGraph agentic RAG pipeline: Plan → Retrieve → Analyze → Generate → Cite → Stream
- LangChain RAG with Supabase pgvector for knowledge retrieval
- Sentence Transformers embeddings for semantic search
- Hybrid Language Support system:
  - **Tier 1** — Deep analysis for Python, JavaScript, TypeScript, Java, C++, Rust, Go, Ruby, PHP, Kotlin
  - **Tier 2** — Universal Tree-sitter AST + LLM review for 80+ other languages
- `guesslang` ML-based language detection with Pygments fallback
- Python AST parser for deep code structure analysis
- `radon` cyclomatic complexity metrics
- `bandit` security vulnerability scanner
- `pylint` static analysis integration
- `black` + `isort` auto code formatter
- Server-Sent Events (SSE) for real-time token streaming
- Redis caching — identical submissions return cached reviews (< 50ms)
- `slowapi` rate limiting — 10 reviews/hour on free tier
- Celery + celery-beat background task queue
- Celery Flower queue monitor
- Async SQLAlchemy v2 ORM with Alembic migrations
- Supabase PostgreSQL as primary database
- Clerk JWT verification via `python-jose`
- LangSmith full RAG pipeline observability and tracing
- Loguru structured logging
- Sentry SDK error tracking
- Token usage tracking per review for cost monitoring
- Pydantic v2 request/response validation

---

### Infrastructure & DevOps

#### Added
- Docker Compose setup for full stack (`docker-compose.yml`)
- Separate development Docker Compose (`docker-compose.dev.yml`)
- Nginx reverse proxy configuration
- Alembic database migrations
- Knowledge base ingestion script (`scripts/ingest_knowledge_base.py`)
- Database seed script (`scripts/seed_db.py`)
- RAG benchmark script (`scripts/benchmark_rag.py`)
- `.env.example` for both frontend and backend

---

### Knowledge Base

#### Added
- `pep8_style_guide.md`
- `python_security_best_practices.md`
- `python_performance_guide.md`
- `clean_code_principles.md`
- `owasp_python_security.md`
- `common_python_antipatterns.md`

---

### API Endpoints

#### Added
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/review/` | Submit code for review (SSE streaming) |
| `GET` | `/api/v1/review/{id}` | Get a specific review |
| `GET` | `/api/v1/history/` | Paginated review history |
| `DELETE` | `/api/v1/review/{id}` | Delete a review |
| `POST` | `/api/v1/review/detect-language` | Detect language of submitted code |
| `GET` | `/api/v1/review/supported-languages` | List all supported languages with tier info |
| `GET` | `/api/v1/user/stats` | User stats (total reviews, avg score) |
| `GET` | `/api/v1/health` | Health check |

---

*Upcoming in v1.1.0: GitHub PR integration, VS Code extension, team collaboration features*
