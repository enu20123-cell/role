# Túsіn (Түсін) — PISA Reading Literacy Engine

Interactive, PISA-aligned reading comprehension and critical literacy trainer for Kazakhstani schools. Built for the **"Education: Reading & Comprehension" (Кейс 3)** hackathon track.

Supports **Kazakh (Қазақша)** and **Russian (Русский)** UI and content. Two modes:

- **Студент / Тренажёр** — a 2-column reading workspace: adaptive text levels + key terms, PISA-style comprehension questions with AI grading (PISA Level 1–6), and a fact-vs-manipulation critical literacy scanner.
- **Аналитика Б2Г / Школа** — a Ministry/school analytics dashboard with KPI cards, PISA level distribution and skill-gap charts, and a school-language filter.

## Tech stack

- **Backend:** Python + FastAPI, Pydantic structured schemas, `google-genai` (Gemini) or `openai` SDK for structured JSON output.
- **Frontend:** Single-page app served by FastAPI — Tailwind CSS (CDN), Alpine.js, Chart.js. No build step.
- **State:** In-memory on the server (no DB needed); student progress is tracked client-side via `localStorage`.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and set **one** of the keys (optional):

```bash
cp .env.example .env
# GEMINI_API_KEY=...
# or
# OPENAI_API_KEY=...
```

If neither key is set, the app runs in **offline mock mode** — deterministic heuristic responses instead of LLM calls, so the demo never crashes without network/API access.

## Run

```bash
uvicorn main:app --reload
```

Open http://127.0.0.1:8000

## Project structure

```
main.py          FastAPI app and routes (/api/analyze, /api/grade)
schemas.py       Pydantic request/response models (shared with LLM structured output)
prompts.py       Prompt templates sent to the LLM
llm.py           Gemini/OpenAI structured-output wrapper + offline mock fallback
static/
  index.html     Single-page app (Tailwind + Alpine + Chart.js)
  app.js         Alpine component: state, API calls, translations (RU/KK), demo presets, admin dashboard data
  style.css      Skeleton loading animation, scrollbars
```

## API

- `GET /api/health` — `{status, mode}` where `mode` is `gemini` / `openai` / `mock`.
- `POST /api/analyze` — `{text, lang}` → leveled rewrites (3 levels), key terms, 3 PISA questions, critical-literacy scan with objectivity score.
- `POST /api/grade` — `{source_text, question, question_type, student_answer, lang}` → PISA level (1–6), what the student got right, missed evidence, feedback.
