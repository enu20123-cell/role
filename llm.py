"""LLM access layer for Túsin.

Reads GEMINI_API_KEY or OPENAI_API_KEY from the environment (via .env).
If neither is set, falls back to a deterministic mock mode so the demo
never crashes without network/API access.
"""
import logging
import os
import re
from typing import Callable, Type, TypeVar

from dotenv import load_dotenv
from pydantic import BaseModel

import offline
from schemas import (
    AnalyzeResponse,
    CriticalLiteracy,
    GradeResponse,
    KeyTerm,
    LeveledText,
    ManipulationPhrase,
    PisaQuestion,
)

load_dotenv()

log = logging.getLogger("tusin.llm")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()

if GEMINI_API_KEY:
    MODE = "gemini"
elif OPENAI_API_KEY:
    MODE = "openai"
else:
    MODE = "mock"

T = TypeVar("T", bound=BaseModel)

_gemini_client = None
_openai_client = None


def _get_gemini_client():
    global _gemini_client
    if _gemini_client is None:
        from google import genai

        _gemini_client = genai.Client(api_key=GEMINI_API_KEY)
    return _gemini_client


def _get_openai_client():
    global _openai_client
    if _openai_client is None:
        from openai import OpenAI

        _openai_client = OpenAI(api_key=OPENAI_API_KEY)
    return _openai_client


def _call_gemini(prompt: str, schema: Type[T]) -> T:
    from google.genai import types

    client = _get_gemini_client()
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=schema,
            temperature=0.4,
        ),
    )
    return schema.model_validate_json(response.text)


def _call_openai(prompt: str, schema: Type[T]) -> T:
    client = _get_openai_client()
    completion = client.beta.chat.completions.parse(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        response_format=schema,
        temperature=0.4,
    )
    parsed = completion.choices[0].message.parsed
    if parsed is None:
        raise RuntimeError("OpenAI returned no parsed structured output")
    return parsed


def generate_structured(prompt: str, schema: Type[T], mock_fn: Callable[[], T]) -> T:
    """Try the configured LLM provider; on any error fall back to the offline engine.

    The fallback is never silent: the result carries fallback=True so the UI can say so.
    """
    if MODE == "mock":
        return mock_fn()
    try:
        result = _call_gemini(prompt, schema) if MODE == "gemini" else _call_openai(prompt, schema)
    except Exception as exc:  # network, quota, bad JSON, ...
        log.warning("LLM call failed (%s): %s -- using offline fallback", MODE, exc)
        result = mock_fn()
        if hasattr(result, "fallback"):
            result.fallback = True  # type: ignore[attr-defined]
        return result

    if hasattr(result, "source_mode"):
        result.source_mode = MODE  # type: ignore[attr-defined]
    return result


# ---------------------------------------------------------------------------
# Mock mode — deterministic heuristics, no network calls.
# ---------------------------------------------------------------------------

_TRIGGER_WORDS = {
    "ru": [
        "шок", "срочно", "сенсация", "ужас", "катастрофа", "никогда", "всегда",
        "каждый", "все знают", "эксклюзив", "невероятно", "скрывают", "немедленно",
        "спасение", "предательство", "чудо", "опасность", "паника",
    ],
    "kk": [
        "жарылыс", "шок", "дереу", "сенсация", "апат", "ешқашан", "әрдайым",
        "барлығы біледі", "ерекше", "сенбейсің", "жасырады", "қауіп", "құтқару",
    ],
}

_RETRIEVAL_LABEL = {"ru": "Поиск информации", "kk": "Ақпаратты табу"}
_INFERENCE_LABEL = {"ru": "Интерпретация и подтекст", "kk": "Түсіндіру және астарлы мағына"}
_CRITICAL_LABEL = {"ru": "Критическая оценка", "kk": "Сыни баға беру"}

_STOPWORDS = {
    "и", "в", "на", "с", "по", "для", "это", "что", "как", "его", "она", "они",
    "но", "а", "же", "к", "от", "из", "у", "о", "не", "бы", "то", "за", "же",
    "мен", "бен", "пен", "және", "бір", "осы", "бұл", "да", "де", "үшін", "оны",
}


def _split_sentences(text: str):
    parts = re.split(r"(?<=[.!?…])\s+", text.strip())
    return [p.strip() for p in parts if p.strip()]


def _significant_words(text: str):
    words = re.findall(r"[A-Za-zА-Яа-яЁёӘәҒғҢңӨөҰұҮүҺһІі]{4,}", text)
    return [w for w in words if w.lower() not in _STOPWORDS]


def mock_analyze(text: str, lang: str) -> AnalyzeResponse:
    entry = offline.find_entry(text)
    if entry:
        return AnalyzeResponse(**offline.build_analyze(entry))
    sentences = _split_sentences(text) or [text.strip() or "..."]
    words = _significant_words(text)

    # --- leveled rewrites (heuristic, not a real paraphrase) ---
    simple_sentences = []
    for s in sentences:
        tokens = s.split()
        if len(tokens) > 14:
            s = " ".join(tokens[:14]) + ("..." if lang == "ru" else "...")
        simple_sentences.append(s)
    level1 = " ".join(simple_sentences)
    level2 = text.strip()
    level3 = text.strip()
    if lang == "ru":
        level3 += " (Данный фрагмент требует более глубокого анализа подтекста и авторской позиции.)"
    else:
        level3 += " (Бұл үзінді автордың көзқарасы мен астарлы мағынасын тереңірек талдауды қажет етеді.)"

    # --- key terms: longest unique significant words ---
    seen = []
    for w in sorted(set(words), key=lambda w: -len(w)):
        if w.lower() not in [s.lower() for s in seen]:
            seen.append(w)
        if len(seen) >= 5:
            break
    if lang == "ru":
        key_terms = [KeyTerm(term=w, definition=f"Понятие «{w}», ключевое для понимания смысла текста.") for w in seen]
    else:
        key_terms = [KeyTerm(term=w, definition=f"«{w}» — мәтіннің мағынасын түсінуге маңызды ұғым.") for w in seen]

    # --- questions ---
    if lang == "ru":
        questions = [
            PisaQuestion(type="retrieval", type_label=_RETRIEVAL_LABEL["ru"], question="Какой основной факт или событие описывается в тексте? Приведите конкретную деталь из текста."),
            PisaQuestion(type="inference", type_label=_INFERENCE_LABEL["ru"], question="Как вы думаете, с какой целью автор написал этот текст, и на что намекают его слова, напрямую не сказанные в тексте?"),
            PisaQuestion(type="critical", type_label=_CRITICAL_LABEL["ru"], question="Согласны ли вы с позицией текста? Оцените, насколько убедительны приведённые аргументы, и объясните свой вывод."),
        ]
    else:
        questions = [
            PisaQuestion(type="retrieval", type_label=_RETRIEVAL_LABEL["kk"], question="Мәтінде сипатталған негізгі факт немесе оқиға қандай? Мәтіннен нақты дәлел келтіріңіз."),
            PisaQuestion(type="inference", type_label=_INFERENCE_LABEL["kk"], question="Автордың бұл мәтінді жазудағы мақсаты қандай деп ойлайсыз, тікелей айтылмаған немесе астарланған?"),
            PisaQuestion(type="critical", type_label=_CRITICAL_LABEL["kk"], question="Мәтіндегі көзқараспен келісесіз бе? Келтірілген дәлелдердің сенімділігін бағалап, қорытындыңызды түсіндіріңіз."),
        ]

    # --- critical literacy scan ---
    lower_text = text.lower()
    triggers = _TRIGGER_WORDS.get(lang, _TRIGGER_WORDS["ru"])
    hits = []
    for trig in triggers:
        if trig in lower_text:
            for s in sentences:
                if trig in s.lower() and s not in [h.phrase for h in hits]:
                    hits.append(ManipulationPhrase(
                        phrase=s.strip(),
                        explanation=(
                            f"Содержит эмоционально заряженное слово «{trig}», которое усиливает эмоцию, а не передаёт факт."
                            if lang == "ru"
                            else f"«{trig}» деген эмоционалды сөз факт емес, эмоцияны күшейтеді."
                        ),
                    ))
                    break
    exclam = text.count("!")
    if exclam >= 2 and len(hits) < 4:
        for s in sentences:
            if "!" in s and s not in [h.phrase for h in hits]:
                hits.append(ManipulationPhrase(
                    phrase=s.strip(),
                    explanation=(
                        "Восклицательный знак усиливает эмоциональное давление на читателя."
                        if lang == "ru"
                        else "Леп белгісі оқырманға эмоционалды қысым жасайды."
                    ),
                ))
                break

    neutral_claims = [s for s in sentences if s not in [h.phrase for h in hits]][:3]
    objectivity_score = max(5, 100 - len(hits) * 18 - exclam * 4)

    critical_literacy = CriticalLiteracy(
        verified_claims=neutral_claims or sentences[:2],
        manipulative_phrases=hits,
        objectivity_score=min(100, objectivity_score),
    )

    return AnalyzeResponse(
        leveled_text=LeveledText(level1_basic=level1, level2_school=level2, level3_academic=level3),
        key_terms=key_terms or [KeyTerm(term="—", definition="Недостаточно текста для извлечения терминов." if lang == "ru" else "Терминдерді анықтауға мәтін жеткіліксіз.")],
        questions=questions,
        critical_literacy=critical_literacy,
        source_mode="mock",
    )


def mock_grade(source_text: str, question: str, question_type: str, student_answer: str, lang: str) -> GradeResponse:
    rubric = offline.find_rubric(source_text, question)
    if rubric:
        level, correct, missed, feedback = offline.grade(rubric, student_answer, question_type, lang)
        return GradeResponse(pisa_level=level, correct_points=correct, missed_evidence=missed, feedback=feedback, source_mode="mock")
    answer = student_answer.strip()
    answer_words = {w.lower() for w in _significant_words(answer)}
    source_words = {w.lower() for w in _significant_words(source_text)}

    if not answer or len(answer.split()) < 3:
        level = 1
        overlap = set()
    else:
        overlap = answer_words & source_words
        ratio = len(overlap) / max(1, min(len(source_words), 25))
        base = 2 + round(ratio * 4)
        length_bonus = 1 if len(answer.split()) > 25 else 0
        level = max(1, min(6, base + length_bonus))

    sentences = _split_sentences(source_text)
    missed = [s for s in sentences if not any(w in s.lower() for w in list(overlap)[:3])][:2]
    correct = [w for w in list(overlap)[:4]]

    if lang == "ru":
        correct_points = [f"Упомянули «{w}» — релевантно тексту." for w in correct] or (["Ответ дан, но пока без опоры на конкретные детали текста."] if answer else ["Ответ не предоставлен."])
        missed_evidence = missed or ["Используйте больше конкретных цитат и деталей из текста."]
        if level <= 2:
            feedback = "Ответ слишком общий или не связан с текстом. Попробуйте опереться на конкретные факты и цитаты из текста."
        elif level <= 4:
            feedback = "Хороший ответ, вы поняли часть текста, но можно глубже объяснить причины и связи, подтверждая слова цитатами."
        else:
            feedback = "Отличный ответ с опорой на текст и собственной оценкой — именно так выглядит критическое чтение высокого уровня."
    else:
        correct_points = [f"«{w}» сөзін атадыңыз — мәтінге сәйкес." for w in correct] or (["Жауап берілді, бірақ мәтіннің нақты деталдарына сүйенбеген."] if answer else ["Жауап берілмеді."])
        missed_evidence = missed or ["Мәтіннен нақты дәйек пен дәлелдерді көбірек қолданыңыз."]
        if level <= 2:
            feedback = "Жауап тым жалпы немесе мәтінмен байланыссыз. Мәтіндегі нақты фактілер мен дәйектерге сүйеніңіз."
        elif level <= 4:
            feedback = "Жақсы жауап, мәтінді ішінара түсіндіңіз, бірақ себеп-салдарды тереңірек түсіндіруге болады."
        else:
            feedback = "Мәтінге сүйенген және өз бағаңызды берген тамаша жауап — жоғары деңгейлі сыни оқу осындай болады."

    return GradeResponse(
        pisa_level=level,
        correct_points=correct_points,
        missed_evidence=missed_evidence,
        feedback=feedback,
        source_mode="mock",
    )
