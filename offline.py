"""Offline content bank + rubric grader.

Works with no network and no API key. The same rubric logic is mirrored in
static/app.js so the browser can grade the demo texts even when the server
is unreachable (rural school with a dropped connection).
"""
import json
import math
from pathlib import Path
from typing import List, Optional, Tuple

BANK_PATH = Path(__file__).parent / "static" / "offline_bank.json"

try:
    _BANK = json.loads(BANK_PATH.read_text(encoding="utf-8"))["entries"]
except (OSError, ValueError, KeyError):
    _BANK = []


def norm(text: str) -> str:
    return " ".join(text.split())


def find_entry(text: str) -> Optional[dict]:
    n = norm(text)
    for e in _BANK:
        if norm(e["text"]) == n:
            return e
    return None


def find_rubric(source_text: str, question: str) -> Optional[List[dict]]:
    e = find_entry(source_text)
    if not e:
        return None
    for q in e["questions"]:
        if q["question"] == question:
            return q["rubric"]
    return None


FEEDBACK = {
    "ru": {
        "low": "Ответ пока слабо связан с текстом. Найдите в тексте конкретные факты и опирайтесь на них.",
        "mid": "Хорошее начало: вы поняли часть текста. Добавьте недостающие детали и подтвердите мысли фактами.",
        "high": "Сильный ответ с опорой на текст. Так выглядит уверенное, внимательное чтение.",
        "empty": "Ответ не предоставлен.",
        "short": "Ответ слишком короткий — напишите хотя бы 1–2 предложения с опорой на текст.",
    },
    "kk": {
        "low": "Жауап мәтінмен әлсіз байланысқан. Мәтіннен нақты фактілерді тауып, соларға сүйеніңіз.",
        "mid": "Жақсы бастама: мәтіннің бір бөлігін түсіндіңіз. Жетіспейтін деталь қосып, ойыңызды фактімен бекітіңіз.",
        "high": "Мәтінге сүйенген күшті жауап. Зейінді әрі сенімді оқу осындай болады.",
        "empty": "Жауап берілмеді.",
        "short": "Жауап тым қысқа — мәтінге сүйеніп, кемінде 1–2 сөйлем жазыңыз.",
    },
}


def grade(rubric: List[dict], answer: str, qtype: str, lang: str) -> Tuple[int, List[str], List[str], str]:
    """Deterministic rubric grading. MUST stay identical to gradeWithRubric() in app.js."""
    fb = FEEDBACK.get(lang, FEEDBACK["ru"])
    ans = answer.strip()
    words = len(ans.split()) if ans else 0
    if words < 3:
        missed = [g["evidence"] for g in rubric[:2]]
        return 1, [], missed, fb["short"] if ans else fb["empty"]

    low = ans.lower()
    covered = [g for g in rubric if any(k in low for k in g["keys"])]
    missed_groups = [g for g in rubric if g not in covered]
    frac = len(covered) / len(rubric)
    level = 1 + math.floor(frac * 3 + 0.5)
    if frac == 1 and words >= 15:
        level += 1
    if frac == 1 and words >= 30 and qtype == "critical":
        level += 1
    if words < 6:
        level = min(level, 2)
    level = max(1, min(6, level))

    feedback = fb["low"] if level <= 2 else fb["mid"] if level <= 4 else fb["high"]
    return level, [g["point"] for g in covered], [g["evidence"] for g in missed_groups][:3], feedback


def build_analyze(entry: dict) -> dict:
    return {
        "leveled_text": {
            "level1_basic": entry["level1"],
            "level2_school": entry["text"],
            "level3_academic": entry["level3"],
        },
        "key_terms": entry["key_terms"],
        "questions": [
            {"type": q["type"], "type_label": q["type_label"], "question": q["question"]}
            for q in entry["questions"]
        ],
        "critical_literacy": {
            "verified_claims": entry["claims"],
            "manipulative_phrases": entry["manipulative"],
            "objectivity_score": entry["objectivity"],
        },
        "source_mode": "mock",
    }
