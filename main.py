"""Túsin — PISA reading comprehension & critical literacy trainer.

Run with:  uvicorn main:app --reload
"""
import threading
import time
from collections import defaultdict, deque
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

import llm
from prompts import analyze_prompt, grade_prompt
from schemas import AnalyzeRequest, AnalyzeResponse, GradeRequest, GradeResponse

BASE = Path(__file__).parent
app = FastAPI(title="Túsin API", version="1.1.0")

app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")

# ---------------------------------------------------------------------------
# Rate limiting (per client IP, in memory) — protects the LLM key from abuse.
# ---------------------------------------------------------------------------
RATE_LIMIT = 40          # requests ...
RATE_WINDOW = 60         # ... per this many seconds
_hits = defaultdict(deque)
_hits_lock = threading.Lock()


@app.middleware("http")
async def security_and_rate_limit(request: Request, call_next):
    if request.url.path.startswith("/api/") and request.method == "POST":
        ip = request.client.host if request.client else "unknown"
        now = time.monotonic()
        with _hits_lock:
            q = _hits[ip]
            while q and now - q[0] > RATE_WINDOW:
                q.popleft()
            if len(q) >= RATE_LIMIT:
                return JSONResponse({"detail": "Too many requests. Please wait a minute."}, status_code=429)
            q.append(now)
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "no-referrer"
    return response


# ---------------------------------------------------------------------------
# Real usage statistics (this server process) — shown on the analytics tab.
# ---------------------------------------------------------------------------
_stats_lock = threading.Lock()
STATS = {
    "analyses": 0,
    "grades": 0,
    "fallbacks": 0,
    "levels": {str(i): 0 for i in range(1, 7)},
    "by_type": {t: {"n": 0, "sum": 0} for t in ("retrieval", "inference", "critical")},
    "started_at": time.time(),
}


def _count_analysis(fallback: bool):
    with _stats_lock:
        STATS["analyses"] += 1
        STATS["fallbacks"] += int(fallback)


def _count_grade(level: int, qtype: str, fallback: bool):
    with _stats_lock:
        STATS["grades"] += 1
        STATS["fallbacks"] += int(fallback)
        STATS["levels"][str(level)] += 1
        STATS["by_type"][qtype]["n"] += 1
        STATS["by_type"][qtype]["sum"] += level


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
@app.get("/")
def index():
    return FileResponse(BASE / "static" / "index.html")


@app.get("/sw.js")
def service_worker():
    # Served from the site root so its scope covers the whole app (offline support).
    return FileResponse(BASE / "static" / "sw.js", media_type="application/javascript",
                        headers={"Cache-Control": "no-cache"})


@app.get("/manifest.webmanifest")
def manifest():
    return FileResponse(BASE / "static" / "manifest.webmanifest", media_type="application/manifest+json")


@app.get("/api/health")
def health():
    return {"status": "ok", "mode": llm.MODE}


@app.get("/api/stats")
def stats():
    with _stats_lock:
        by_type = {
            t: (round(v["sum"] / v["n"], 2) if v["n"] else None) for t, v in STATS["by_type"].items()
        }
        return {
            "analyses": STATS["analyses"],
            "grades": STATS["grades"],
            "fallbacks": STATS["fallbacks"],
            "levels": dict(STATS["levels"]),
            "avg_level_by_type": by_type,
            "mode": llm.MODE,
        }


@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze(req: AnalyzeRequest):
    text = req.text.strip()
    if len(text) < 40:
        raise HTTPException(status_code=400, detail="Text is too short (min 40 characters)")

    result = llm.generate_structured(
        analyze_prompt(text, req.lang),
        AnalyzeResponse,
        lambda: llm.mock_analyze(text, req.lang),
    )
    _count_analysis(result.fallback)
    return result


@app.post("/api/grade", response_model=GradeResponse)
def grade(req: GradeRequest):
    if not req.student_answer.strip():
        raise HTTPException(status_code=400, detail="Student answer is required")

    result = llm.generate_structured(
        grade_prompt(req.source_text, req.question, req.question_type, req.student_answer, req.lang),
        GradeResponse,
        lambda: llm.mock_grade(req.source_text, req.question, req.question_type, req.student_answer, req.lang),
    )
    _count_grade(result.pisa_level, req.question_type, result.fallback)
    return result
