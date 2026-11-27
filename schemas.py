"""Pydantic schemas shared by the Túsin API and the LLM structured-output calls."""
from typing import List, Literal
from pydantic import BaseModel, Field


class AnalyzeRequest(BaseModel):
    text: str = Field(max_length=12000)
    lang: Literal["ru", "kk"] = "ru"


class LeveledText(BaseModel):
    level1_basic: str = Field(description="Simplified rewrite for weak readers (short sentences, common words), keeping every fact.")
    level2_school: str = Field(description="Rewrite at standard school / PISA baseline reading level.")
    level3_academic: str = Field(description="Rewrite at academic / advanced level with richer vocabulary and nuance.")


class KeyTerm(BaseModel):
    term: str
    definition: str = Field(description="Short, simple contextual definition of the term as used in this text.")


class PisaQuestion(BaseModel):
    type: Literal["retrieval", "inference", "critical"]
    type_label: str = Field(description="Human-readable label for the question type, in the text's language.")
    question: str


class Questions(BaseModel):
    questions: List[PisaQuestion] = Field(description="Exactly 3 questions: one retrieval, one inference, one critical.")


class ManipulationPhrase(BaseModel):
    phrase: str = Field(description="Exact quote copied from the source text.")
    explanation: str = Field(description="Why this phrase is manipulative / emotionally loaded / biased.")


class CriticalLiteracy(BaseModel):
    verified_claims: List[str] = Field(description="Factual, verifiable claims stated in the text.")
    manipulative_phrases: List[ManipulationPhrase]
    objectivity_score: int = Field(ge=0, le=100, description="0 = pure propaganda/manipulation, 100 = fully objective/neutral.")


class AnalyzeResponse(BaseModel):
    leveled_text: LeveledText
    key_terms: List[KeyTerm]
    questions: List[PisaQuestion]
    critical_literacy: CriticalLiteracy
    source_mode: Literal["gemini", "openai", "mock"] = "mock"
    fallback: bool = Field(default=False, description="True if the LLM failed and the offline engine answered instead.")


class GradeRequest(BaseModel):
    source_text: str = Field(max_length=12000)
    question: str = Field(max_length=1000)
    question_type: Literal["retrieval", "inference", "critical"]
    student_answer: str = Field(max_length=4000)
    lang: Literal["ru", "kk"] = "ru"


class GradeResponse(BaseModel):
    pisa_level: int = Field(ge=1, le=6, description="PISA reading proficiency level demonstrated by this answer, 1 (lowest) to 6 (highest).")
    correct_points: List[str] = Field(description="What the student got right, short bullet phrases.")
    missed_evidence: List[str] = Field(description="Specific evidence/quotes from the source text the student missed or should have used.")
    feedback: str = Field(description="Short constructive feedback message, 1-3 sentences, in the text's language.")
    source_mode: Literal["gemini", "openai", "mock"] = "mock"
    fallback: bool = Field(default=False, description="True if the LLM failed and the offline engine answered instead.")
