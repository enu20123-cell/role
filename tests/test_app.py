import pytest
from fastapi.testclient import TestClient

import llm
import main
import offline

llm.MODE = "mock"  # tests never call a real LLM
client = TestClient(main.app)

ENTRIES = {e["id"]: e for e in offline._BANK}


def test_bank_has_three_entries_with_rubrics():
    assert set(ENTRIES) == {1, 2, 3}
    for e in ENTRIES.values():
        assert len(e["questions"]) == 3
        assert all(len(q["rubric"]) >= 3 for q in e["questions"])


def test_manipulation_phrases_are_exact_quotes():
    for e in ENTRIES.values():
        for m in e["manipulative"]:
            assert m["phrase"] in e["text"]
        for c in e["claims"]:
            assert c in e["text"]


def test_health_and_index():
    assert client.get("/api/health").json()["mode"] == "mock"
    assert client.get("/").status_code == 200
    assert client.get("/sw.js").status_code == 200
    assert client.get("/manifest.webmanifest").status_code == 200
    assert client.get("/static/vendor/alpine.min.js").status_code == 200


@pytest.mark.parametrize("eid", [1, 2, 3])
def test_analyze_uses_curated_bank(eid):
    e = ENTRIES[eid]
    r = client.post("/api/analyze", json={"text": e["text"], "lang": e["lang"]}).json()
    assert r["leveled_text"]["level1_basic"] == e["level1"]
    assert len(r["questions"]) == 3 and r["fallback"] is False
    assert r["critical_literacy"]["objectivity_score"] == e["objectivity"]


def test_fake_news_text_scores_low_objectivity():
    r = client.post("/api/analyze", json={"text": ENTRIES[2]["text"], "lang": "ru"}).json()
    assert r["critical_literacy"]["objectivity_score"] < 30
    assert len(r["critical_literacy"]["manipulative_phrases"]) >= 2


def test_analyze_generic_text_falls_back_to_heuristics():
    text = "Солнечная энергетика быстро развивается в Казахстане. Новые станции строят в Жамбылской области."
    r = client.post("/api/analyze", json={"text": text, "lang": "ru"})
    assert r.status_code == 200 and len(r.json()["questions"]) == 3


def test_validation():
    assert client.post("/api/analyze", json={"text": "коротко", "lang": "ru"}).status_code == 400
    assert client.post("/api/analyze", json={"text": "x" * 12001, "lang": "ru"}).status_code == 422
    assert client.post("/api/analyze", json={"text": "x" * 50, "lang": "en"}).status_code == 422


def _grade(eid, qi, answer):
    e = ENTRIES[eid]
    q = e["questions"][qi]
    return client.post("/api/grade", json={
        "source_text": e["text"], "question": q["question"], "question_type": q["type"],
        "student_answer": answer, "lang": e["lang"],
    }).json()


def test_grading_is_monotonic_and_sensible():
    empty = _grade(1, 0, "не знаю")
    partial = _grade(1, 0, "Построили дамбу на реке, и море стало лучше.")
    good = _grade(
        1, 0,
        "Уровень поднялся благодаря Кокаральской дамбе 2005 года, которая удерживает воду Сырдарьи; "
        "море выросло почти на шесть метров, и в Аральске вернулось рыболовство.",
    )
    assert empty["pisa_level"] == 1
    assert empty["pisa_level"] < partial["pisa_level"] < good["pisa_level"]
    assert good["pisa_level"] >= 5
    assert good["missed_evidence"] == [] and len(good["correct_points"]) == 4


def test_grading_kazakh():
    r = _grade(3, 0, "Назар — шектеулі ресурс, ал компаниялар мен медиа адамның уақыты мен зейінін иелену үшін бәсекелеседі.")
    assert r["pisa_level"] >= 4


def test_stats_endpoint_counts_grades():
    before = client.get("/api/stats").json()["grades"]
    _grade(2, 0, "Автор не ссылается на исследования, он неизвестный эксперт.")
    after = client.get("/api/stats").json()
    assert after["grades"] == before + 1
    assert sum(after["levels"].values()) >= 1


def test_llm_failure_is_flagged_not_silent(monkeypatch):
    monkeypatch.setattr(llm, "MODE", "gemini")
    monkeypatch.setattr(llm, "_call_gemini", lambda *a, **k: (_ for _ in ()).throw(RuntimeError("boom")))
    e = ENTRIES[1]
    r = client.post("/api/analyze", json={"text": e["text"], "lang": "ru"}).json()
    assert r["fallback"] is True and r["source_mode"] == "mock"


def test_rate_limit(monkeypatch):
    monkeypatch.setattr(main, "RATE_LIMIT", 3)
    main._hits.clear()
    codes = [client.post("/api/grade", json={"source_text": "a", "question": "b", "question_type": "critical",
                                             "student_answer": "", "lang": "ru"}).status_code for _ in range(5)]
    assert 429 in codes
    main._hits.clear()
