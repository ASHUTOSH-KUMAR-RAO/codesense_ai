<div align="center">

# ⚡ CodeSense AI
### Intelligent Code Review Platform Powered by RAG

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![LangChain](https://img.shields.io/badge/LangChain-Latest-1C3C3C?style=for-the-badge&logo=langchain)](https://langchain.com/)
[![Supabase](https://img.shields.io/badge/Supabase-pgvector-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge&logo=clerk)](https://clerk.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

**CodeSense AI** is a production-grade, AI-powered code review platform that leverages Retrieval-Augmented Generation (RAG) to provide deep, contextual, and citation-backed code reviews. Submit code in **any programming language** and receive instant feedback on bugs, security vulnerabilities, performance bottlenecks, and best practice violations — all with direct references to the source documentation.

CodeSense AI uses a **Hybrid Language Support** model: Top 10 languages get dedicated deep analysis with language-specific linters, formatters, and security scanners. All remaining languages are supported universally via **Tree-sitter AST parsing** and direct LLM review — meaning no language is left behind.

[Live Demo](#) · [Report Bug](#) · [Request Feature](#)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Language Support](#-language-support)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Pipeline](#-pipeline)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🧠 Overview

CodeSense AI is not just another linting tool. It combines the power of **Large Language Models (LLMs)** with a **RAG pipeline** backed by real coding standards, PEP documentation, security advisories, and best practice guides. Every suggestion the AI makes is grounded in actual sources — not hallucinations.

**Why CodeSense AI?**

- Traditional linters catch syntax errors but miss logic flaws, architecture issues, and security vulnerabilities
- Generic AI tools give suggestions without citations — you can't verify *why* a suggestion is made
- CodeSense AI retrieves the exact rule/documentation that triggered each suggestion, giving you full transparency

---

## 🌐 Language Support

CodeSense AI uses a **Hybrid Tier System** to support virtually every programming language.

---

### 🥇 Tier 1 — Deep Analysis (Top 10 Languages)

These languages get fully dedicated static analysis, security scanning, formatting, and language-specific RAG knowledge bases.

| Language | Linter | Formatter | Security Scanner | Complexity |
|----------|--------|-----------|-----------------|------------|
| 🐍 **Python** | pylint, flake8 | black, isort | bandit | radon |
| 🟨 **JavaScript** | eslint | prettier | npm audit | escomplex |
| 🟦 **TypeScript** | eslint + tsc | prettier | — | escomplex |
| ☕ **Java** | checkstyle | google-java-format | spotbugs | — |
| ⚙️ **C++** | cppcheck | clang-format | — | lizard |
| 🦀 **Rust** | clippy | rustfmt | — | — |
| 🐹 **Go** | golangci-lint | gofmt | gosec | — |
| 💎 **Ruby** | rubocop | rubocop | brakeman | — |
| 🐘 **PHP** | phpstan | php-cs-fixer | — | — |
| 🎯 **Kotlin** | detekt | ktlint | — | — |

---

### 🥈 Tier 2 — Universal Generic Support (All Other Languages)

All remaining languages are supported via **Tree-sitter** universal AST parsing + direct LLM review. No dedicated linter needed — the AI handles it all.

Includes but not limited to:

| Languages |
|-----------|
| SQL, Bash / Shell, Swift, Dart, Scala, R, YAML, Dockerfile |
| C#, C, Lua, Perl, Haskell, Elixir, Erlang, Clojure |
| HTML, CSS, SCSS, GraphQL, Terraform (HCL), Makefile |
| Julia, MATLAB, Assembly, PowerShell, and 80+ more |

---

### 🔍 How Language Detection Works

```
User submits code
        ↓
guesslang (ML model) → detects language with confidence score
        ↓
Pygments tokenizer  → fallback verification
        ↓
Monaco Editor badge → shows detected language to user
        ↓
┌─────────────────────────────────────────┐
│  Tier 1 Language?                       │
│  YES → Deep Analysis (linter + scanner) │
│  NO  → Tree-sitter AST + LLM Review     │
└─────────────────────────────────────────┘
        ↓
Language-specific RAG knowledge retrieval
        ↓
Review generated with citations ✅
```

---

### 📦 Language Support Packages

**Backend:**
```
guesslang              → ML-based language detection (supports 50+ languages)
tree-sitter            → Universal AST parser
tree-sitter-languages  → All language grammars bundled
pygments               → Syntax tokenization fallback
lizard                 → Cross-language cyclomatic complexity
docker SDK (python)    → Isolated linter containers per language
```

**Frontend:**
```
@monaco-editor/react   → Already supports 50+ languages natively ✅
```

---

### 🖥️ Frontend Features

| Feature | Description |
|--------|-------------|
| **Monaco Code Editor** | Full VS Code-like editor with syntax highlighting for 50+ languages, autocomplete, and line numbers. Auto-detects language on paste. |
| **Real-time Streaming Review** | Reviews stream token-by-token with a typewriter effect — no waiting for the full response |
| **Citation Panel** | Every suggestion links to the exact source document, rule, or guideline that inspired it |
| **Multi-Dimension Analysis** | Separate tabs for Security, Performance, Style, Bugs, and Best Practices |
| **Code Quality Score** | Visual circular score indicator (0–100) with letter grade (A/B/C/D/F) |
| **Before / After Diff Viewer** | Side-by-side comparison of your original code and the AI-fixed version using `diff2html` |
| **Review History Timeline** | All past reviews saved and searchable, organized by date |
| **Command Palette (Ctrl+K)** | Quick navigation across the app using `cmdk` |
| **Dark / Light Mode** | Seamless theme switching with `next-themes` and system preference detection |
| **One-click Export** | Download your review as a formatted PDF |
| **Smooth Scroll Experience** | Buttery smooth scrolling powered by Lenis |
| **Animated UI** | Framer Motion powered transitions and micro-animations throughout |
| **Clerk Authentication** | Secure login/signup with social providers, magic links, and MFA support |
| **Responsive Design** | Fully optimized for desktop, tablet, and mobile |
| **Toast Notifications** | Real-time feedback on actions using Sonner |

---

### 🔧 Backend Features

| Feature | Description |
|--------|-------------|
| **RAG Pipeline** | LangChain-powered retrieval from a rich knowledge base of Python docs, PEPs, and security advisories |
| **LangGraph Agentic Review** | Multi-step agentic workflow that plans, retrieves, analyzes, and generates reviews |
| **AST-Based Code Parsing** | Deep Python AST analysis to understand code structure before sending to LLM |
| **Cyclomatic Complexity** | `radon` integration to measure code complexity and flag overly complex functions |
| **Security Vulnerability Scanner** | `bandit` integration to detect SQL injection, hardcoded secrets, insecure hashing, and more |
| **Static Code Analysis** | `pylint` integration for code quality checks and convention violations |
| **Auto Code Formatter** | `black` and `isort` to generate clean, formatted versions of reviewed code |
| **Streaming Responses** | Server-Sent Events (SSE) for real-time token-by-token streaming to the frontend |
| **Redis Caching** | Identical code submissions return cached reviews instantly — no repeated LLM calls |
| **Rate Limiting** | Per-user rate limiting via `slowapi` to prevent abuse |
| **Background Task Queue** | Celery workers handle long-running reviews asynchronously |
| **Hybrid Language Support** | Tier 1 deep analysis for top 10 languages (Python, JS, TS, Java, Go, Rust, C++, Ruby, PHP, Kotlin). Tier 2 universal support for all other languages via Tree-sitter + LLM. |
| **ML Language Detection** | `guesslang` ML model auto-detects language with confidence score. Pygments fallback for 100% coverage. |
| **Token Usage Tracking** | Estimates and logs LLM token usage per review for cost monitoring |
| **LangSmith Tracing** | Full RAG pipeline observability with LangSmith for debugging and optimization |

---

### 🔐 Authentication & Security Features

| Feature | Description |
|--------|-------------|
| **Clerk Auth** | Social login (Google, GitHub), email/password, magic links |
| **JWT Verification** | All API routes protected with Clerk JWT verification via `python-jose` |
| **Role-based Access** | Free vs Pro tier access control |
| **Secure Environment Config** | All secrets managed via `.env` with `python-dotenv` |

---

## 🛠️ Tech Stack

### Frontend

| Category | Technology | Version |
|----------|-----------|---------|
| Framework | Next.js | 16.2 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.x |
| UI Components | shadcn/ui | Latest |
| Premium UI | Aceternity UI + Magic UI | Latest |
| Animations | Framer Motion | 11.x |
| Smooth Scroll | Lenis | Latest |
| Code Editor | Monaco Editor (`@monaco-editor/react`) | Latest |
| Code Diff | diff2html + react-diff-viewer | Latest |
| Auth | Clerk | Latest |
| State Management | Zustand | 4.x |
| Server State | TanStack Query (React Query) | 5.x |
| Charts | Recharts | 2.x |
| Form Handling | React Hook Form + Zod | Latest |
| Notifications | Sonner | Latest |
| Theme | next-themes | Latest |
| Command Palette | cmdk | Latest |
| Analytics | Posthog | Latest |
| Error Tracking | Sentry | Latest |
| Performance | Million.js | Latest |
| Date Utilities | dayjs | Latest |

---

### Backend

| Category | Technology | Version |
|----------|-----------|---------|
| Framework | FastAPI | 0.115.x |
| Language | Python | 3.11+ |
| ASGI Server | Uvicorn + Gunicorn | Latest |
| RAG Framework | LangChain | Latest |
| Agentic Workflows | LangGraph | Latest |
| RAG Monitoring | LangSmith | Latest |
| LLM | Anthropic Claude / OpenAI GPT-4 | Latest |
| Embeddings | Sentence Transformers | Latest |
| Token Counting | tiktoken | Latest |
| ORM | SQLAlchemy (async) | 2.x |
| DB Migrations | Alembic | Latest |
| Async PG Driver | asyncpg | Latest |
| Redis Client | redis-py | Latest |
| Task Queue | Celery + celery-beat | Latest |
| Queue Monitor | Flower | Latest |
| Code Complexity | radon (Python), lizard (cross-language) | Latest |
| Security Scanner | bandit (Python), gosec (Go), brakeman (Ruby) | Latest |
| Static Analysis | pylint, eslint, golangci-lint, checkstyle | Latest |
| Code Formatter | black, isort, prettier, gofmt, rustfmt | Latest |
| Universal AST Parser | tree-sitter + tree-sitter-languages | Latest |
| Language Detection | guesslang + pygments | Latest |
| Auth Verification | python-jose + clerk-backend-sdk | Latest |
| Rate Limiting | slowapi | Latest |
| Validation | Pydantic v2 | Latest |
| HTTP Client | httpx | Latest |
| Logging | loguru | Latest |
| Error Tracking | Sentry SDK | Latest |
| Env Management | python-dotenv | Latest |

---

### Database & Infrastructure

| Category | Technology |
|----------|-----------|
| Primary Database | Supabase (PostgreSQL) |
| Vector Store | Supabase pgvector |
| Cache | Redis |
| File Storage | Supabase Storage |
| Auth Provider | Clerk |
| Monitoring | LangSmith + Sentry + Posthog |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                             │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │              Next.js 16.2 Frontend                        │  │
│   │   Monaco Editor → Zustand → TanStack Query → shadcn/ui   │  │
│   │   Framer Motion + Lenis + Clerk Auth                      │  │
│   └──────────────────┬───────────────────────────────────────┘  │
└──────────────────────┼──────────────────────────────────────────┘
                       │ HTTPS / SSE (Streaming)
                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FastAPI Backend                               │
│                                                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────────────┐  │
│  │  Auth Layer │  │  Rate Limit  │  │   Request Validation  │  │
│  │  (Clerk JWT)│  │  (slowapi)   │  │   (Pydantic v2)       │  │
│  └──────┬──────┘  └──────┬───────┘  └──────────┬────────────┘  │
│         └────────────────┴──────────────────────┘               │
│                           │                                      │
│                           ▼                                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │         Hybrid Language Analysis Layer                    │   │
│  │                                                            │   │
│  │  guesslang → Language Detection                           │   │
│  │       ↓                                                    │   │
│  │  ┌─────────────────────┬──────────────────────────────┐  │   │
│  │  │  Tier 1 (Top 10)    │  Tier 2 (Universal)          │  │   │
│  │  │  Dedicated linters  │  Tree-sitter AST + LLM       │  │   │
│  │  │  formatters         │  Pygments tokenizer           │  │   │
│  │  │  security scanners  │  Generic RAG retrieval        │  │   │
│  │  └─────────────────────┴──────────────────────────────┘  │   │
│  └──────────────────────┬───────────────────────────────────┘   │
│                          │                                       │
│                          ▼                                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              LangGraph Agentic Pipeline                   │   │
│  │   Plan → Retrieve → Analyze → Generate → Cite → Stream   │   │
│  └──────────────────────┬───────────────────────────────────┘   │
│                          │                                       │
│         ┌────────────────┼────────────────┐                     │
│         ▼                ▼                ▼                      │
│  ┌────────────┐  ┌──────────────┐  ┌───────────┐               │
│  │  Supabase  │  │    Redis     │  │  Celery   │               │
│  │  pgvector  │  │    Cache     │  │  Workers  │               │
│  │  (Vector   │  │  (Review     │  │  (Async   │               │
│  │   Store)   │  │   Cache)     │  │  Tasks)   │               │
│  └────────────┘  └──────────────┘  └───────────┘               │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
codesense-ai/
│
├── 📁 frontend/                          # Next.js 16.2 Application
│   ├── 📁 app/                           # App Router (Next.js)
│   │   ├── 📁 (auth)/                    # Auth route group
│   │   │   ├── 📁 sign-in/
│   │   │   │   └── page.tsx
│   │   │   └── 📁 sign-up/
│   │   │       └── page.tsx
│   │   ├── 📁 (dashboard)/               # Protected route group
│   │   │   ├── 📁 dashboard/
│   │   │   │   └── page.tsx              # Main dashboard
│   │   │   ├── 📁 review/
│   │   │   │   ├── page.tsx              # New review page
│   │   │   │   └── 📁 [id]/
│   │   │   │       └── page.tsx          # Single review result page
│   │   │   ├── 📁 history/
│   │   │   │   └── page.tsx              # Review history page
│   │   │   └── 📁 settings/
│   │   │       └── page.tsx              # User settings page
│   │   ├── 📁 api/                       # Next.js API routes
│   │   │   └── 📁 webhooks/
│   │   │       └── clerk/
│   │   │           └── route.ts          # Clerk webhook handler
│   │   ├── layout.tsx                    # Root layout
│   │   ├── page.tsx                      # Landing page
│   │   ├── loading.tsx                   # Global loading UI
│   │   ├── error.tsx                     # Global error UI
│   │   └── not-found.tsx                 # 404 page
│   │
│   ├── 📁 components/                    # Reusable components
│   │   ├── 📁 ui/                        # shadcn/ui base components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── tooltip.tsx
│   │   │   └── ...
│   │   ├── 📁 editor/                    # Monaco Editor components
│   │   │   ├── CodeEditor.tsx            # Main Monaco editor wrapper
│   │   │   ├── EditorToolbar.tsx         # Editor action buttons
│   │   │   └── LanguageBadge.tsx         # Auto-detected language badge
│   │   ├── 📁 review/                    # Review-related components
│   │   │   ├── ReviewCard.tsx            # Individual review card
│   │   │   ├── CitationPanel.tsx         # Citation references panel
│   │   │   ├── DiffViewer.tsx            # Before/after code diff
│   │   │   ├── QualityScore.tsx          # Circular quality score
│   │   │   ├── StreamingReview.tsx       # Typewriter streaming effect
│   │   │   ├── SecurityTab.tsx           # Security issues tab
│   │   │   ├── PerformanceTab.tsx        # Performance tips tab
│   │   │   ├── StyleTab.tsx              # Style suggestions tab
│   │   │   ├── BugsTab.tsx               # Bug detection tab
│   │   │   └── ExportButton.tsx          # Export to PDF button
│   │   ├── 📁 dashboard/                 # Dashboard components
│   │   │   ├── StatsCard.tsx             # Stats overview cards
│   │   │   ├── RecentReviews.tsx         # Recent reviews list
│   │   │   └── UsageChart.tsx            # Recharts usage graph
│   │   ├── 📁 layout/                    # Layout components
│   │   │   ├── Navbar.tsx                # Top navigation bar
│   │   │   ├── Sidebar.tsx               # Left sidebar
│   │   │   ├── Footer.tsx                # Footer
│   │   │   └── CommandMenu.tsx           # cmdk command palette
│   │   ├── 📁 landing/                   # Landing page sections
│   │   │   ├── Hero.tsx                  # Hero section with animation
│   │   │   ├── Features.tsx              # Features grid
│   │   │   ├── HowItWorks.tsx            # Pipeline explainer
│   │   │   ├── Pricing.tsx               # Pricing cards
│   │   │   └── Testimonials.tsx          # Social proof
│   │   └── 📁 shared/                    # Shared utility components
│   │       ├── ThemeToggle.tsx           # Dark/light mode toggle
│   │       ├── LoadingSpinner.tsx        # Loading states
│   │       ├── ErrorBoundary.tsx         # Error boundary wrapper
│   │       └── PageTransition.tsx        # Framer Motion page transitions
│   │
│   ├── 📁 hooks/                         # Custom React hooks
│   │   ├── useReview.ts                  # Review submission + streaming
│   │   ├── useReviewHistory.ts           # Fetch review history
│   │   ├── useCodeEditor.ts              # Monaco editor state
│   │   └── useCommandMenu.ts             # Command palette state
│   │
│   ├── 📁 lib/                           # Utility libraries
│   │   ├── api.ts                        # Axios/fetch API client
│   │   ├── utils.ts                      # shadcn cn() + helpers
│   │   ├── validations.ts                # Zod schemas
│   │   └── constants.ts                  # App-wide constants
│   │
│   ├── 📁 store/                         # Zustand stores
│   │   ├── reviewStore.ts                # Current review state
│   │   ├── editorStore.ts                # Code editor state
│   │   └── uiStore.ts                    # UI state (sidebar, modals)
│   │
│   ├── 📁 types/                         # TypeScript type definitions
│   │   ├── review.ts                     # Review-related types
│   │   ├── api.ts                        # API response types
│   │   └── index.ts                      # Barrel exports
│   │
│   ├── 📁 styles/                        # Global styles
│   │   └── globals.css                   # Tailwind directives + custom CSS
│   │
│   ├── 📁 public/                        # Static assets
│   │   ├── logo.svg
│   │   ├── og-image.png
│   │   └── favicon.ico
│   │
│   ├── middleware.ts                     # Clerk auth middleware
│   ├── next.config.ts                    # Next.js configuration
│   ├── tailwind.config.ts                # Tailwind configuration
│   ├── tsconfig.json                     # TypeScript configuration
│   ├── components.json                   # shadcn/ui configuration
│   └── package.json
│
├── 📁 backend/                           # FastAPI Python Application
│   ├── 📁 app/
│   │   ├── 📁 api/                       # API route handlers
│   │   │   ├── 📁 v1/
│   │   │   │   ├── 📁 routes/
│   │   │   │   │   ├── review.py         # Review endpoints
│   │   │   │   │   ├── history.py        # History endpoints
│   │   │   │   │   ├── user.py           # User endpoints
│   │   │   │   │   └── health.py         # Health check endpoint
│   │   │   │   └── router.py             # v1 router aggregator
│   │   │   └── deps.py                   # Shared dependencies (auth, db)
│   │   │
│   │   ├── 📁 core/                      # Core application config
│   │   │   ├── config.py                 # Pydantic settings from .env
│   │   │   ├── security.py               # Clerk JWT verification
│   │   │   ├── logging.py                # Loguru configuration
│   │   │   └── exceptions.py             # Custom exception handlers
│   │   │
│   │   ├── 📁 rag/                       # RAG Pipeline
│   │   │   ├── pipeline.py               # LangGraph agentic pipeline
│   │   │   ├── retriever.py              # Supabase pgvector retriever
│   │   │   ├── embeddings.py             # Sentence Transformers embeddings
│   │   │   ├── prompts.py                # LLM prompt templates
│   │   │   ├── chains.py                 # LangChain chains
│   │   │   └── ingestion.py              # Knowledge base ingestion script
│   │   │
│   │   ├── 📁 analysis/                  # Code Analysis Layer
│   │   │   ├── ast_parser.py             # Python AST parsing
│   │   │   ├── complexity.py             # radon complexity metrics
│   │   │   ├── security.py               # bandit security scanning
│   │   │   ├── linting.py                # pylint static analysis
│   │   │   └── formatter.py              # black + isort formatting
│   │   │
│   │   ├── 📁 models/                    # SQLAlchemy ORM models
│   │   │   ├── user.py                   # User model
│   │   │   ├── review.py                 # Review model
│   │   │   └── base.py                   # Declarative base
│   │   │
│   │   ├── 📁 schemas/                   # Pydantic request/response schemas
│   │   │   ├── review.py                 # Review schemas
│   │   │   ├── user.py                   # User schemas
│   │   │   └── common.py                 # Shared schemas
│   │   │
│   │   ├── 📁 services/                  # Business logic services
│   │   │   ├── review_service.py         # Review orchestration
│   │   │   ├── cache_service.py          # Redis caching logic
│   │   │   ├── user_service.py           # User management
│   │   │   └── export_service.py         # PDF export generation
│   │   │
│   │   ├── 📁 db/                        # Database layer
│   │   │   ├── session.py                # Async SQLAlchemy session
│   │   │   ├── supabase.py               # Supabase client
│   │   │   └── redis.py                  # Redis client
│   │   │
│   │   ├── 📁 tasks/                     # Celery background tasks
│   │   │   ├── celery_app.py             # Celery application setup
│   │   │   ├── review_tasks.py           # Async review tasks
│   │   │   └── cleanup_tasks.py          # Scheduled cleanup tasks
│   │   │
│   │   └── main.py                       # FastAPI app entrypoint
│   │
│   ├── 📁 alembic/                       # Database migrations
│   │   ├── versions/                     # Migration version files
│   │   ├── env.py
│   │   └── alembic.ini
│   │
│   ├── 📁 knowledge_base/               # RAG Knowledge Base Documents
│   │   ├── pep8_style_guide.md
│   │   ├── python_security_best_practices.md
│   │   ├── python_performance_guide.md
│   │   ├── clean_code_principles.md
│   │   ├── owasp_python_security.md
│   │   └── common_python_antipatterns.md
│   │
│   ├── 📁 tests/                         # Test suite
│   │   ├── 📁 unit/
│   │   │   ├── test_ast_parser.py
│   │   │   ├── test_security_scanner.py
│   │   │   └── test_rag_pipeline.py
│   │   ├── 📁 integration/
│   │   │   ├── test_review_api.py
│   │   │   └── test_auth.py
│   │   └── conftest.py
│   │
│   ├── .env.example                      # Example environment variables
│   ├── requirements.txt                  # Python dependencies
│   ├── requirements-dev.txt              # Dev dependencies
│   └── Dockerfile                        # Backend Dockerfile
│
├── 📁 docker/                            # Docker configuration
│   ├── docker-compose.yml                # Full stack compose
│   ├── docker-compose.dev.yml            # Development compose
│   └── 📁 nginx/
│       └── nginx.conf                    # Nginx reverse proxy config
│
├── 📁 docs/                              # Project documentation
│   ├── api-reference.md                  # API endpoint docs
│   ├── rag-pipeline.md                   # RAG architecture deep-dive
│   ├── deployment.md                     # Deployment guide
│   └── contributing.md                   # Contribution guidelines
│
├── 📁 scripts/                           # Utility scripts
│   ├── ingest_knowledge_base.py          # Ingest docs into pgvector
│   ├── seed_db.py                        # Seed database with test data
│   └── benchmark_rag.py                  # RAG performance benchmarks
│
├── .gitignore
├── .env.example
└── README.md                             # This file
```

---

## 🔄 Pipeline

This section describes the complete end-to-end flow from code submission to review delivery.

```
╔══════════════════════════════════════════════════════════════════════════╗
║                    CODESENSE AI — REVIEW PIPELINE                        ║
╚══════════════════════════════════════════════════════════════════════════╝

 STEP 1: USER INPUT
 ┌──────────────────────────────────────────────────────────┐
 │  User pastes Python code in Monaco Editor                │
 │  → Language auto-detected                                │
 │  → Zod schema validates input (size, type)               │
 │  → Clerk JWT attached to request header                  │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 2: AUTHENTICATION & RATE LIMITING
 ┌──────────────────────────────────────────────────────────┐
 │  FastAPI receives request                                │
 │  → Clerk JWT verified via python-jose                    │
 │  → slowapi checks rate limit (10 reviews/hour free tier) │
 │  → Request validated with Pydantic v2                    │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 3: REDIS CACHE CHECK
 ┌──────────────────────────────────────────────────────────┐
 │  SHA-256 hash of code computed                           │
 │  → Check Redis for existing review                       │
 │  → CACHE HIT: Return cached review instantly (< 50ms)    │
 │  → CACHE MISS: Proceed to Step 4                         │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 3: LANGUAGE DETECTION
 ┌──────────────────────────────────────────────────────────┐
 │  guesslang ML model detects language (50+ supported)     │
 │  → Confidence score computed                             │
 │  → Pygments fallback if confidence < threshold           │
 │  → Monaco Editor badge updated on frontend               │
 │  → Language-specific RAG knowledge base selected         │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 4: HYBRID STATIC CODE ANALYSIS
 ┌──────────────────────────────────────────────────────────┐
 │                                                          │
 │  Is Tier 1 Language? (Python/JS/TS/Java/Go/Rust/        │
 │                        C++/Ruby/PHP/Kotlin)              │
 │                                                          │
 │  YES → Deep Analysis (asyncio.gather):                   │
 │  ├── AST / Tree-sitter → code structure, function map    │
 │  ├── radon / lizard    → cyclomatic complexity score     │
 │  ├── bandit/gosec/etc  → security vulnerabilities        │
 │  ├── pylint/eslint/etc → style + convention violations   │
 │  └── black/prettier/etc→ generates formatted version     │
 │                                                          │
 │  NO → Universal Analysis:                                │
 │  ├── Tree-sitter AST   → structure parsing               │
 │  ├── lizard            → cross-language complexity       │
 │  └── Pygments          → syntax tokenization             │
 │                                                          │
 │  Output: Structured analysis report                      │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 5: RAG RETRIEVAL (LangGraph Agent)
 ┌──────────────────────────────────────────────────────────┐
 │  LangGraph Agent Plans Retrieval Queries                 │
 │  → Generates semantic search queries from code + issues  │
 │  → Sentence Transformers creates query embeddings        │
 │  → Supabase pgvector performs similarity search          │
 │  → Top-K relevant documents retrieved:                   │
 │      ├── PEP 8 rules                                     │
 │      ├── Python security guidelines (OWASP)              │
 │      ├── Performance best practices                       │
 │      └── Clean code principles                           │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 6: LLM REVIEW GENERATION
 ┌──────────────────────────────────────────────────────────┐
 │  Assembled Prompt:                                       │
 │  [System Prompt] + [Code] + [Analysis Report]            │
 │  + [Retrieved Docs with Source Metadata]                 │
 │                                                          │
 │  → LLM (Claude / GPT-4) generates structured review:    │
 │      ├── Bug detections with line numbers                │
 │      ├── Security issues with severity levels           │
 │      ├── Performance recommendations                     │
 │      ├── Style improvements                              │
 │      └── Fixed code snippet                              │
 │                                                          │
 │  → Each suggestion tagged with source citation           │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 7: STREAMING RESPONSE
 ┌──────────────────────────────────────────────────────────┐
 │  Server-Sent Events (SSE) stream tokens to frontend      │
 │  → Frontend renders with typewriter effect               │
 │  → Citations rendered as clickable references            │
 │  → Quality score computed from analysis                  │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 8: PERSISTENCE & CACHING
 ┌──────────────────────────────────────────────────────────┐
 │  Celery background task:                                 │
 │  ├── Save full review to Supabase PostgreSQL             │
 │  ├── Cache review in Redis (TTL: 24 hours)               │
 │  ├── Update user stats (reviews count, avg score)        │
 │  └── LangSmith logs trace for observability             │
 └─────────────────────────┬────────────────────────────────┘
                            │
                            ▼
 STEP 9: USER SEES RESULT 🎉
 ┌──────────────────────────────────────────────────────────┐
 │  ✅ Quality Score (0–100 with letter grade)              │
 │  ✅ Multi-tab review (Security, Performance, Style, Bugs) │
 │  ✅ Citation panel with source links                      │
 │  ✅ Before/After diff viewer                             │
 │  ✅ One-click copy fixed code                            │
 │  ✅ Export as PDF                                        │
 └──────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>= 20.x`
- Python `>= 3.11`
- Docker & Docker Compose (required for language-specific linter containers)
- Supabase account (free tier works)
- Clerk account (free tier works)
- OpenAI or Anthropic API key
- Redis (local or Upstash)

---

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/codesense-ai.git
cd codesense-ai
```

### 2. Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Fill in your environment variables (see below)
npm run dev
```

### 3. Setup Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Fill in your environment variables
uvicorn app.main:app --reload --port 8000
```

### 4. Setup Database

```bash
# Run Supabase migrations
cd backend
alembic upgrade head

# Enable pgvector in Supabase SQL Editor:
# CREATE EXTENSION IF NOT EXISTS vector;

# Ingest knowledge base into vector store
python scripts/ingest_knowledge_base.py
```

### 5. Start Redis (Docker)

```bash
docker run -d -p 6379:6379 redis:alpine
```

### 6. Start Celery Worker

```bash
cd backend
celery -A app.tasks.celery_app worker --loglevel=info
```

### 7. Full Stack with Docker Compose

```bash
docker-compose -f docker/docker-compose.dev.yml up --build
```

---

## 🔑 Environment Variables

### Frontend (`frontend/.env.local`)

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

# Posthog Analytics
NEXT_PUBLIC_POSTHOG_KEY=phc_...
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# Sentry
NEXT_PUBLIC_SENTRY_DSN=https://...
```

### Backend (`backend/.env`)

```env
# App
APP_ENV=development
SECRET_KEY=your-super-secret-key

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-anon-key
SUPABASE_SERVICE_KEY=your-supabase-service-key
DATABASE_URL=postgresql+asyncpg://user:pass@host:5432/dbname

# Redis
REDIS_URL=redis://localhost:6379/0

# Clerk
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# LLM
ANTHROPIC_API_KEY=sk-ant-...
# OR
OPENAI_API_KEY=sk-...

# LangSmith
LANGCHAIN_TRACING_V2=true
LANGCHAIN_API_KEY=ls__...
LANGCHAIN_PROJECT=codesense-ai

# Sentry
SENTRY_DSN=https://...

# Language Support
TIER1_LANGUAGES=python,javascript,typescript,java,cpp,rust,go,ruby,php,kotlin
DOCKER_LINTER_TIMEOUT=30
GUESSLANG_CONFIDENCE_THRESHOLD=0.75

# Celery
CELERY_BROKER_URL=redis://localhost:6379/1
CELERY_RESULT_BACKEND=redis://localhost:6379/2
```

---

## 📡 API Documentation

Once the backend is running, visit:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Key Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/review/` | Submit code for review (streaming SSE) |
| `GET` | `/api/v1/review/{id}` | Get a specific review by ID |
| `GET` | `/api/v1/history/` | Get paginated review history |
| `DELETE` | `/api/v1/review/{id}` | Delete a review |
| `POST` | `/api/v1/review/detect-language` | Detect language of submitted code |
| `GET` | `/api/v1/review/supported-languages` | List all supported languages with tier info |
| `GET` | `/api/v1/user/stats` | Get user stats (total reviews, avg score) |
| `GET` | `/api/v1/health` | Health check |

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](docs/contributing.md) first.

```bash
# Create a feature branch
git checkout -b feature/amazing-feature

# Commit your changes
git commit -m "feat: add amazing feature"

# Push and open a Pull Request
git push origin feature/amazing-feature
```

We follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">

Built with ❤️ by the CodeSense AI Team

⭐ Star this repo if you found it useful!

</div>
