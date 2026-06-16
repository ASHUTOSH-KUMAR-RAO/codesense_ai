

<div align="center">

# 🤝 Contributing to CodeSense AI

Thank you for your interest in contributing to **CodeSense AI** — an intelligent, RAG-powered code review platform!
We welcome contributions of all kinds: bug fixes, new features, documentation improvements, and more.

</div>

---

## 📋 Table of Contents

- [Code of Conduct](#-code-of-conduct)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Development Setup](#-development-setup)
- [Making Contributions](#-making-contributions)
- [Commit Message Format](#-commit-message-format)
- [Pull Request Guidelines](#-pull-request-guidelines)
- [Coding Standards](#-coding-standards)
- [Testing](#-testing)
- [Reporting Bugs](#-reporting-bugs)
- [Requesting Features](#-requesting-features)

---

## 📜 Code of Conduct

By contributing, you agree to maintain a respectful and inclusive environment for everyone.
Be kind, constructive, and collaborative.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** `>= 20.x`
- **Python** `>= 3.11`
- **Docker & Docker Compose** (required for language-specific linter containers)
- **Git**
- A **Supabase** account (free tier works)
- A **Clerk** account (free tier works)
- An **OpenAI** or **Anthropic** API key
- **Redis** (local or Upstash)

### Fork & Clone

```bash
# 1. Fork the repo on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR-USERNAME/codesense_ai.git
cd codesense-ai

# 3. Add upstream remote
git remote add upstream https://github.com/ASHUTOSH-KUMAR-RAO/codesense_ai.git
```

---

## 📁 Project Structure

```
codesense-ai/
├── frontend/        # Next.js 16.2 + TypeScript + Tailwind
├── backend/         # FastAPI + Python 3.11 + LangChain RAG
├── docker/          # Docker Compose configs
├── docs/            # Project documentation
├── scripts/         # Utility scripts (ingest KB, seed DB, benchmarks)
├── CONTRIBUTING.md  # This file
├── CHANGELOG.md     # Version history
└── README.md        # Project overview
```

---

## 🛠️ Development Setup

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Fill in your Clerk keys and API URL
npm run dev
# Runs at http://localhost:3000
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt
pip install -r requirements-dev.txt
cp .env.example .env
# Fill in your API keys and DB credentials
uvicorn app.main:app --reload --port 8000
# Swagger docs at http://localhost:8000/docs
```

### Database Setup

```bash
# Run migrations
alembic upgrade head

# Enable pgvector in Supabase SQL Editor
# CREATE EXTENSION IF NOT EXISTS vector;

# Ingest knowledge base into vector store
python scripts/ingest_knowledge_base.py
```

### Redis & Celery

```bash
# Start Redis
docker run -d -p 6379:6379 redis:alpine

# Start Celery worker
celery -A app.tasks.celery_app worker --loglevel=info
```

### Full Stack (Docker)

```bash
docker-compose -f docker/docker-compose.dev.yml up --build
```

---

## ✍️ Making Contributions

### 1. Sync with upstream

```bash
git checkout main
git pull upstream main
```

### 2. Create a feature branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 3. Make your changes

- Follow the coding standards below
- Write or update tests if applicable
- Update documentation if needed

### 4. Commit your changes

```bash
git add .
git commit -m "feat: add your feature description"
```

### 5. Push and open a Pull Request

```bash
git push origin feature/your-feature-name
```

Then go to GitHub and open a **Pull Request** against the `main` branch.

---

## 💬 Commit Message Format

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>: <short description>
```

| Type | When to use |
|------|-------------|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation changes |
| `style:` | Formatting, missing semicolons, etc. |
| `refactor:` | Code refactor (no feature/bug change) |
| `test:` | Adding or updating tests |
| `chore:` | Dependency updates, config changes |
| `perf:` | Performance improvements |

**Examples:**
```bash
git commit -m "feat: add Kotlin tier-1 linter support"
git commit -m "fix: resolve Redis cache TTL expiry bug"
git commit -m "docs: update RAG pipeline architecture diagram"
```

---

## 🔍 Pull Request Guidelines

- Keep PRs **focused and small** — one feature or fix per PR
- Fill in the PR template with a clear description of **what** and **why**
- Link any related issues: `Closes #123`
- Make sure all tests pass before submitting
- Request a review from at least one maintainer
- Be responsive to review feedback

---

## 🧹 Coding Standards

### Frontend (TypeScript / Next.js)

- Use **TypeScript** strictly — no `any` types
- Follow the existing **shadcn/ui** component patterns
- Use **Zustand** for global state, **TanStack Query** for server state
- Animations via **Framer Motion** only
- Format code with **Prettier** before committing:
  ```bash
  npm run format
  ```
- Lint with ESLint:
  ```bash
  npm run lint
  ```

### Backend (Python / FastAPI)

- Follow **PEP 8** style guide
- Format with **black** and **isort**:
  ```bash
  black .
  isort .
  ```
- Use **Pydantic v2** for all request/response schemas
- Use **async/await** throughout — no blocking calls
- Add **loguru** logging for all important operations
- Keep business logic in `services/`, not in route handlers

---

## 🧪 Testing

### Backend Tests

```bash
cd backend
pytest tests/unit/
pytest tests/integration/
```

### Frontend Tests

```bash
cd frontend
npm run test
```

Please make sure:
- New features include unit tests
- Bug fixes include a regression test
- All existing tests pass before opening a PR

---

## 🐛 Reporting Bugs

Found a bug? Please [open an issue](https://github.com/ASHUTOSH-KUMAR-RAO/codesense_ai/issues) with:

- A clear, descriptive title
- Steps to reproduce the issue
- Expected vs actual behavior
- Screenshots if applicable
- Your environment (OS, Node version, Python version)

---

## 💡 Requesting Features

Have an idea? [Open a feature request](https://github.com/ASHUTOSH-KUMAR-RAO/codesense_ai/issues) with:

- A clear description of the feature
- Why it would be useful
- Any implementation ideas you have

---

## 🏗️ Areas Where Contributions Are Welcome

- 🌐 Adding new **Tier 1 language** support (new linters/scanners)
- 📚 Expanding the **knowledge base** documents
- 🎨 Improving **UI/UX** on the frontend
- ⚡ **Performance optimizations** in the RAG pipeline
- 🧪 Writing more **tests** for backend and frontend
- 📖 Improving **documentation**
- 🐛 **Bug fixes** of any kind

---

<div align="center">

Built with ❤️ by the Ashutosh Kumar Rao
⭐ Star the repo if you found it useful!

</div>
