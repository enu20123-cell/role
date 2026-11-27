"""Túsіn — PISA reading comprehension & critical literacy trainer.

Run with:  uvicorn main:app --reload
"""
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

import llm
from prompts import analyze_prompt, grade_prompt
from schemas import AnalyzeRequest, AnalyzeResponse, GradeRequest, GradeResponse

app = FastAPI(title="Túsіn API", version="1.0.0")

app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/")
def index():
    return FileResponse("static/index.html")


@app.get("/api/health")
def health():
    return {"status": "ok", "mode": llm.MODE}


@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze(req: AnalyzeRequest):
    text = req.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Text is required")
    if len(text) > 12000:
        raise HTTPException(status_code=400, detail="Text is too long (max 12000 characters)")

    prompt = analyze_prompt(text, req.lang)
    result = llm.generate_structured(
        prompt,
        AnalyzeResponse,
        lambda: llm.mock_analyze(text, req.lang),
    )
    return result


@app.post("/api/grade", response_model=GradeResponse)
def grade(req: GradeRequest):
    if not req.student_answer.strip():
        raise HTTPException(status_code=400, detail="Student answer is required")

    prompt = grade_prompt(req.source_text, req.question, req.question_type, req.student_answer, req.lang)
    result = llm.generate_structured(
        prompt,
        GradeResponse,
        lambda: llm.mock_grade(req.source_text, req.question, req.question_type, req.student_answer, req.lang),
    )
    return result
