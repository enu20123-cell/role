// ============================================================================
// Túsin — frontend application state (Alpine.js)
// ============================================================================

const T = {
  ru: {
    brandSubtitle: "PISA Reading Literacy Engine · KZ",
    navStudent: "Студент / Тренажёр",
    navAdmin: "Аналитика Б2Г / Школа",
    presetsHeading: "Готовые кейсы для демо",
    preset1Title: "История / Наука",
    preset1Desc: "Возрождение Арала и ВИЭ",
    preset2Title: "Медиаграмотность",
    preset2Desc: "Fake vs Fact: вирусный пост",
    preset3Title: "Қазақ публицистикасы",
    preset3Desc: "Аналитикалық эссе (ҚАЗ)",
    textareaPlaceholder: "Вставьте любой текст на русском или казахском языке, или выберите готовый кейс выше...",
    contentLangLabel: "Язык текста:",
    analyzeBtn: "Анализировать текст",
    analyzingBtn: "Анализируем...",
    analyzeHint: "Выберите кейс или вставьте текст, затем нажмите «Анализировать текст».",
    tabAdapt: "Адаптация и Словарь",
    tabTest: "PISA-Тест",
    tabCritical: "Факты vs Манипуляции",
    level1: "Уровень 1 · Базовый",
    level2: "Уровень 2 · Школьный",
    level3: "Уровень 3 · Академический",
    keyTermsHeading: "Ключевые термины и понятия",
    pisaTestHeading: "PISA-тест и сократовская проверка",
    answerPlaceholder: "Введите ваш ответ, опираясь на текст...",
    gradeBtn: "Проверить ответ",
    gradingBtn: "Проверяем...",
    pisaLevelLabel: "PISA Уровень",
    correctPointsHeading: "Что вы поняли верно",
    missedEvidenceHeading: "Какие доказательства из текста вы упустили",
    feedbackHeading: "Обратная связь",
    criticalHeading: "Факты vs Манипуляции",
    verifiedClaimsHeading: "Подтверждённые факты",
    manipulativeHeading: "Манипуляции и эмоциональная лексика",
    objectivityHeading: "Индекс объективности",
    noManipulation: "В тексте не обнаружено явных манипулятивных формулировок.",
    kpiScoreTitle: "Текущий средний балл региона",
    kpiBelowTitle: "Доля учеников ниже базового уровня (< Level 2)",
    kpiCriticalTitle: "Критическое чтение (Level 5–6)",
    kpiActiveTitle: "Школы / ученики (пилотный сценарий)",
    forecastLabel: "Моделируемый прогноз (6 мес.)",
    schoolsLabel: "школ",
    studentsLabel: "учеников",
    filterAll: "Все школы (KZ + RU)",
    filterKk: "Қазақ тілді мектептер",
    filterRu: "Русскоязычные школы",
    chartLevelTitle: "Распределение по уровням PISA",
    chartLevelSubtitle: "Казахстан (базовый 2025) vs Школы на платформе Túsin",
    chartSkillTitle: "Разбор пробелов по навыкам",
    chartSkillSubtitle: "Поиск информации · Интеграция и интерпретация · Оценка достоверности",
    baselineLegend: "Казахстан · Базовый PISA 2025",
    tusinLegend: "Школы на платформе Túsin",
    liveBadge: "демо-модель, не реальные данные",
    errorGeneric: "Произошла ошибка. Попробуйте ещё раз.",
    modeBadgeMock: "офлайн-режим (демо)",
    modeBadgeLive: "LLM подключен",
    demoBanner: "Графики ниже — демо-модель на основе открытых данных PISA, а не результаты реальных школ. Реальная активность этого сервера показана в карточке слева.",
    realTitle: "Реальная активность (этот сервер)",
    realAnalyses: "Разобрано текстов",
    realGrades: "Проверено ответов",
    realFallbacks: "Ответов офлайн-движком",
    realAvg: "Средний PISA-уровень ответов",
    realLevels: "Фактическое распределение уровней ответов",
    realEmpty: "Пока нет данных — разберите текст и проверьте ответ во вкладке «Студент».",
    offlineBadge: "Нет сети — работает офлайн",
    onlineBadge: "Онлайн",
    srcLlm: "Проверено ИИ",
    srcOffline: "Офлайн-движок (рубрика)",
    srcFallback: "ИИ недоступен — ответил офлайн-движок",
    offlineNeedNet: "Нет соединения. Без сети можно работать только с тремя готовыми кейсами.",
    timeoutErr: "Сервер отвечает слишком долго. Проверьте соединение.",
    typeRetrieval: "Поиск информации",
    typeInference: "Интерпретация",
    typeCritical: "Критическая оценка",
  },
  kk: {
    brandSubtitle: "PISA оқу сауаттылығы жүйесі · ҚР",
    navStudent: "Оқушы / Тренажёр",
    navAdmin: "Б2Ү Аналитикасы / Мектеп",
    presetsHeading: "Демо үшін дайын кейстер",
    preset1Title: "Тарих / Ғылым",
    preset1Desc: "Арал теңізінің қалпына келуі",
    preset2Title: "Медиасауаттылық",
    preset2Desc: "Fake vs Fact: вирустық пост",
    preset3Title: "Қазақ публицистикасы",
    preset3Desc: "Талдамалы эссе (ҚАЗ)",
    textareaPlaceholder: "Орыс немен қазақ тіліндегі кез келген мәтінді қойыңыз, немен жоғарыдағы дайын кейсті таңдаңыз...",
    contentLangLabel: "Мәтін тілі:",
    analyzeBtn: "Мәтінді талдау",
    analyzingBtn: "Талдап жатырмыз...",
    analyzeHint: "Кейсті таңдаңыз немен мәтін қойыңыз, сосын «Мәтінді талдау» батырмасын басыңыз.",
    tabAdapt: "Бейімдеу және Сөздік",
    tabTest: "PISA-тест",
    tabCritical: "Фактілер vs Манипуляция",
    level1: "1-деңгей · Негізгі",
    level2: "2-деңгей · Мектеп",
    level3: "3-деңгей · Академиялық",
    keyTermsHeading: "Негізгі терминдер мен ұғымдар",
    pisaTestHeading: "PISA-тест және сократтық тексеру",
    answerPlaceholder: "Мәтінге сүйеніп жауабыңызды жазыңыз...",
    gradeBtn: "Жауапты тексеру",
    gradingBtn: "Тексеріп жатырмыз...",
    pisaLevelLabel: "PISA деңгейі",
    correctPointsHeading: "Дұрыс түсінген тұстарыңыз",
    missedEvidenceHeading: "Мәтіннен өткізіп жіберген дәлелдер",
    feedbackHeading: "Кері байланыс",
    criticalHeading: "Фактілер vs Манипуляция",
    verifiedClaimsHeading: "Расталған фактілер",
    manipulativeHeading: "Манипуляция және эмоционалды лексика",
    objectivityHeading: "Объективтілік индексі",
    noManipulation: "Мәтінде анық манипулятивті тіркестер табылмады.",
    kpiScoreTitle: "Аймақтың қазіргі орташа балы",
    kpiBelowTitle: "Базалық деңгейден төмен оқушылар үлесі (< 2-деңгей)",
    kpiCriticalTitle: "Сыни оқу (5–6 деңгей)",
    kpiActiveTitle: "Мектептер / оқушылар (пилоттық сценарий)",
    forecastLabel: "Модельдік болжам (6 ай)",
    schoolsLabel: "мектеп",
    studentsLabel: "оқушы",
    filterAll: "Барлық мектептер (ҚАЗ + ОРЫС)",
    filterKk: "Қазақ тілді мектептер",
    filterRu: "Орыс тілді мектептер",
    chartLevelTitle: "PISA деңгейлері бойынша бөлу",
    chartLevelSubtitle: "Қазақстан (2025 база) vs Túsin платформасындағы мектептер",
    chartSkillTitle: "Дағдылар бойынша олқылықтар",
    chartSkillSubtitle: "Ақпаратты табу · Интеграция мен түсіндіру · Дереккөзді бағалау",
    baselineLegend: "Қазақстан · PISA 2025 базасы",
    tusinLegend: "Túsin платформасындағы мектептер",
    liveBadge: "демо-модель, нақты дерек емес",
    errorGeneric: "Қате орын алды. Қайталап көріңіз.",
    modeBadgeMock: "офлайн режим (демо)",
    modeBadgeLive: "LLM қосылған",
    demoBanner: "Төмендегі графиктер — ашық PISA деректеріне негізделген демо-модель, нақты мектептердің нәтижесі емес. Осы сервердің нақты белсенділігі сол жақтағы картада көрсетілген.",
    realTitle: "Нақты белсенділік (осы сервер)",
    realAnalyses: "Талданған мәтін",
    realGrades: "Тексерілген жауап",
    realFallbacks: "Офлайн-қозғалтқыш жауабы",
    realAvg: "Жауаптардың орташа PISA деңгейі",
    realLevels: "Жауап деңгейлерінің нақты бөлінуі",
    realEmpty: "Әзірге дерек жоқ — «Оқушы» бетінде мәтінді талдап, жауапты тексеріңіз.",
    offlineBadge: "Желі жоқ — офлайн жұмыс істейді",
    onlineBadge: "Онлайн",
    srcLlm: "ЖИ тексерді",
    srcOffline: "Офлайн-қозғалтқыш (рубрика)",
    srcFallback: "ЖИ қолжетімсіз — офлайн-қозғалтқыш жауап берді",
    offlineNeedNet: "Байланыс жоқ. Желісіз тек үш дайын кейспен жұмыс істеуге болады.",
    timeoutErr: "Сервер тым ұзақ жауап береді. Байланысты тексеріңіз.",
    typeRetrieval: "Ақпаратты табу",
    typeInference: "Түсіндіру",
    typeCritical: "Сыни баға беру",
  },
};

const PRESETS = [
  {
    id: 1,
    lang: "ru",
    titleKey: "preset1Title",
    descKey: "preset1Desc",
  },
  {
    id: 2,
    lang: "ru",
    titleKey: "preset2Title",
    descKey: "preset2Desc",
  },
  {
    id: 3,
    lang: "kk",
    titleKey: "preset3Title",
    descKey: "preset3Desc",
  },
];

const ADMIN_DATA = {
  all: {
    score: 385, forecastScore: 428,
    below: 64, forecastBelow: 39,
    critical: 0.4, forecastCritical: 6.2,
    schools: 47, students: 12840,
    levelLabels: ["1b", "1a", "2", "3", "4", "5–6"],
    levelBaseline: [22, 42, 22, 10, 3.6, 0.4],
    levelTusin: [14, 25, 28, 19, 7.8, 6.2],
    skillLabels: ["Поиск информации", "Интеграция и интерпретация", "Оценка достоверности"],
    skillLabelsKk: ["Ақпаратты табу", "Интеграция мен түсіндіру", "Дереккөзді бағалау"],
    skillBaseline: [58, 41, 29],
    skillTusin: [74, 63, 57],
  },
  kk: {
    score: 378, forecastScore: 419,
    below: 67, forecastBelow: 42,
    critical: 0.3, forecastCritical: 5.1,
    schools: 29, students: 7420,
    levelLabels: ["1b", "1a", "2", "3", "4", "5–6"],
    levelBaseline: [24, 43, 21, 9, 2.7, 0.3],
    levelTusin: [15, 27, 27, 18, 7.6, 5.1],
    skillLabels: ["Поиск информации", "Интеграция и интерпретация", "Оценка достоверности"],
    skillLabelsKk: ["Ақпаратты табу", "Интеграция мен түсіндіру", "Дереккөзді бағалау"],
    skillBaseline: [55, 38, 25],
    skillTusin: [71, 59, 52],
  },
  ru: {
    score: 392, forecastScore: 435,
    below: 61, forecastBelow: 36,
    critical: 0.5, forecastCritical: 7.1,
    schools: 18, students: 5420,
    levelLabels: ["1b", "1a", "2", "3", "4", "5–6"],
    levelBaseline: [20, 41, 23, 11, 4.4, 0.5],
    levelTusin: [13, 23, 28, 20, 8.7, 7.1],
    skillLabels: ["Поиск информации", "Интеграция и интерпретация", "Оценка достоверности"],
    skillLabelsKk: ["Ақпаратты табу", "Интеграция мен түсіндіру", "Дереккөзді бағалау"],
    skillBaseline: [60, 43, 32],
    skillTusin: [76, 66, 61],
  },
};

// Chart.js instances are kept OUTSIDE Alpine's reactive state on purpose:
// Alpine deep-proxies anything assigned into its component data, and a proxied
// Chart.js instance breaks internally (its own `this` no longer matches the
// object Chart.js registered internally), causing blank charts after a re-render.
const chartInstances = { levelChart: null, skillChart: null };

function normText(t) {
  return t.split(/\s+/).filter(Boolean).join(" ");
}

async function postJson(url, body, ctx) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30000);
  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
  } catch (e) {
    const err = new Error(ctx.t("offlineNeedNet"));
    err.network = true;
    throw err;
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(typeof data.detail === "string" ? data.detail : ctx.t("errorGeneric"));
  }
  return res.json();
}

function bankToAnalysis(e) {
  return {
    leveled_text: { level1_basic: e.level1, level2_school: e.text, level3_academic: e.level3 },
    key_terms: e.key_terms,
    questions: e.questions.map((q) => ({ type: q.type, type_label: q.type_label, question: q.question })),
    critical_literacy: { verified_claims: e.claims, manipulative_phrases: e.manipulative, objectivity_score: e.objectivity },
    source_mode: "mock",
    fallback: false,
  };
}

const FEEDBACK = {
  ru: {
    low: "Ответ пока слабо связан с текстом. Найдите в тексте конкретные факты и опирайтесь на них.",
    mid: "Хорошее начало: вы поняли часть текста. Добавьте недостающие детали и подтвердите мысли фактами.",
    high: "Сильный ответ с опорой на текст. Так выглядит уверенное, внимательное чтение.",
    empty: "Ответ не предоставлен.",
    short: "Ответ слишком короткий — напишите хотя бы 1–2 предложения с опорой на текст.",
  },
  kk: {
    low: "Жауап мәтінмен әлсіз байланысқан. Мәтіннен нақты фактілерді тауып, соларға сүйеніңіз.",
    mid: "Жақсы бастама: мәтіннің бір бөлігін түсіндіңіз. Жетіспейтін деталь қосып, ойыңызды фактімен бекітіңіз.",
    high: "Мәтінге сүйенген күшті жауап. Зейінді әрі сенімді оқу осындай болады.",
    empty: "Жауап берілмеді.",
    short: "Жауап тым қысқа — мәтінге сүйеніп, кемінде 1–2 сөйлем жазыңыз.",
  },
};

// Mirrors offline.grade() in offline.py — keep both in sync.
function gradeWithRubric(rubric, answer, qtype, lang) {
  const fb = FEEDBACK[lang] || FEEDBACK.ru;
  const ans = answer.trim();
  const words = ans ? ans.split(/\s+/).length : 0;
  if (words < 3) {
    return { pisa_level: 1, correct_points: [], missed_evidence: rubric.slice(0, 2).map((g) => g.evidence),
             feedback: ans ? fb.short : fb.empty, source_mode: "mock", fallback: false };
  }
  const low = ans.toLowerCase();
  const covered = rubric.filter((g) => g.keys.some((k) => low.includes(k)));
  const missed = rubric.filter((g) => !covered.includes(g));
  const frac = covered.length / rubric.length;
  let level = 1 + Math.floor(frac * 3 + 0.5);
  if (frac === 1 && words >= 15) level += 1;
  if (frac === 1 && words >= 30 && qtype === "critical") level += 1;
  if (words < 6) level = Math.min(level, 2);
  level = Math.max(1, Math.min(6, level));
  return {
    pisa_level: level,
    correct_points: covered.map((g) => g.point),
    missed_evidence: missed.map((g) => g.evidence).slice(0, 3),
    feedback: level <= 2 ? fb.low : level <= 4 ? fb.mid : fb.high,
    source_mode: "mock",
    fallback: false,
  };
}

function tusinApp() {
  return {
    uiLang: "ru",
    view: "student",
    contentLang: "ru",
    sourceText: "",
    activePreset: null,

    analyzing: false,
    analyzeError: "",
    analysis: null,

    activeTab: "adapt",
    selectedLevel: 2,

    studentAnswers: { 0: "", 1: "", 2: "" },
    grading: { 0: false, 1: false, 2: false },
    gradeResults: { 0: null, 1: null, 2: null },
    gradeErrors: { 0: "", 1: "", 2: "" },

    progress: { completed: 0 },
    adminFilter: "all",
    presets: PRESETS,

    t(key) {
      return (T[this.uiLang] && T[this.uiLang][key]) || key;
    },

    presetMeta(id) {
      const p = this.presets.find((x) => x.id === id);
      if (!p) return { title: "", desc: "" };
      return { title: this.t(p.titleKey), desc: this.t(p.descKey) };
    },

    bank: null,
    mode: "",
    online: navigator.onLine,
    srcInfo: "",
    stats: null,

    async init() {
      this.loadProgress();
      window.addEventListener("online", () => { this.online = true; this.loadMode(); });
      window.addEventListener("offline", () => { this.online = false; });
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      }
      try {
        const r = await fetch("/static/offline_bank.json");
        this.bank = (await r.json()).entries;
      } catch (e) { this.bank = null; }
      this.loadMode();
    },

    async loadMode() {
      try {
        const r = await fetch("/api/health");
        this.mode = (await r.json()).mode;
      } catch (e) { this.mode = ""; }
    },

    bankEntry(text) {
      if (!this.bank) return null;
      const n = normText(text);
      return this.bank.find((e) => normText(e.text) === n) || null;
    },

    async loadStats() {
      try {
        const r = await fetch("/api/stats");
        this.stats = await r.json();
      } catch (e) { this.stats = null; }
    },

    loadProgress() {
      try {
        const saved = JSON.parse(localStorage.getItem("tusin_progress") || "{}");
        this.progress.completed = saved.completed || 0;
      } catch (e) {
        this.progress.completed = 0;
      }
    },

    bumpProgress() {
      this.progress.completed += 1;
      localStorage.setItem("tusin_progress", JSON.stringify({ completed: this.progress.completed }));
    },

    choosePreset(id) {
      const p = PRESETS.find((x) => x.id === id);
      const entry = this.bank && this.bank.find((e) => e.id === id);
      if (!p || !entry) return;
      this.activePreset = id;
      this.contentLang = p.lang;
      this.sourceText = entry.text;
      this.analysis = null;
      this.analyzeError = "";
    },

    async analyzeText() {
      if (!this.sourceText.trim() || this.analyzing) return;
      this.analyzing = true;
      this.analyzeError = "";
      this.analysis = null;
      this.gradeResults = { 0: null, 1: null, 2: null };
      this.gradeErrors = { 0: "", 1: "", 2: "" };
      this.studentAnswers = { 0: "", 1: "", 2: "" };
      try {
        let data;
        try {
          data = await postJson("/api/analyze", { text: this.sourceText, lang: this.contentLang }, this);
        } catch (e) {
          if (!e.network) throw e;
          const entry = this.bankEntry(this.sourceText);
          if (!entry) throw new Error(this.t("offlineNeedNet"));
          data = bankToAnalysis(entry);
        }
        this.analysis = data;
        this.activeTab = "adapt";
        this.selectedLevel = 2;
      } catch (e) {
        this.analyzeError = e.message || this.t("errorGeneric");
      } finally {
        this.analyzing = false;
      }
    },

    sourceLabel(res) {
      if (!res) return "";
      if (res.fallback) return this.t("srcFallback");
      return res.source_mode === "mock" ? this.t("srcOffline") : this.t("srcLlm");
    },

    leveledTextFor(level) {
      if (!this.analysis) return "";
      if (level === 1) return this.analysis.leveled_text.level1_basic;
      if (level === 3) return this.analysis.leveled_text.level3_academic;
      return this.analysis.leveled_text.level2_school;
    },

    async gradeAnswer(idx) {
      if (!this.analysis || this.grading[idx]) return;
      const q = this.analysis.questions[idx];
      const answer = this.studentAnswers[idx];
      if (!answer || !answer.trim()) return;
      this.grading[idx] = true;
      this.gradeErrors[idx] = "";
      try {
        let data;
        try {
          data = await postJson("/api/grade", {
            source_text: this.sourceText,
            question: q.question,
            question_type: q.type,
            student_answer: answer,
            lang: this.contentLang,
          }, this);
        } catch (e) {
          if (!e.network) throw e;
          const entry = this.bankEntry(this.sourceText);
          const bq = entry && entry.questions.find((x) => x.question === q.question);
          if (!bq) throw new Error(this.t("offlineNeedNet"));
          data = gradeWithRubric(bq.rubric, answer, q.type, this.contentLang);
        }
        this.gradeResults[idx] = data;
        this.bumpProgress();
      } catch (e) {
        this.gradeErrors[idx] = e.message || this.t("errorGeneric");
      } finally {
        this.grading[idx] = false;
      }
    },

    levelBadgeClass(level) {
      if (level >= 5) return "bg-emerald-100 text-emerald-700 border-emerald-300";
      if (level >= 3) return "bg-amber-100 text-amber-700 border-amber-300";
      return "bg-rose-100 text-rose-700 border-rose-300";
    },

    objectivityBarClass(score) {
      if (score >= 70) return "bg-emerald-500";
      if (score >= 40) return "bg-amber-500";
      return "bg-rose-500";
    },

    get adminData() {
      return ADMIN_DATA[this.adminFilter];
    },

    get realLevelBars() {
      if (!this.stats) return [];
      const total = Object.values(this.stats.levels).reduce((x, y) => x + y, 0) || 1;
      return Object.entries(this.stats.levels).map(([lvl, n]) => ({ lvl, n, pct: Math.round((n / total) * 100) }));
    },

    avgLevel(type) {
      const v = this.stats && this.stats.avg_level_by_type[type];
      return v == null ? "—" : v.toFixed(1);
    },

    skillLabelsForUi() {
      return this.uiLang === "kk" ? this.adminData.skillLabelsKk : this.adminData.skillLabels;
    },

    setAdminFilter(f) {
      this.adminFilter = f;
      this.$nextTick(() => this.renderCharts());
    },

    switchView(v) {
      this.view = v;
      if (v === "admin") {
        this.loadStats();
        this.$nextTick(() => this.renderCharts());
      }
    },

    setUiLang(l) {
      this.uiLang = l;
      if (this.view === "admin") this.$nextTick(() => this.renderCharts());
    },

    renderCharts() {
      const data = this.adminData;
      if (chartInstances.levelChart) chartInstances.levelChart.destroy();
      if (chartInstances.skillChart) chartInstances.skillChart.destroy();

      const levelCtx = document.getElementById("levelChart");
      if (levelCtx) {
        chartInstances.levelChart = new Chart(levelCtx, {
          type: "bar",
          data: {
            labels: data.levelLabels,
            datasets: [
              { label: this.t("baselineLegend"), data: data.levelBaseline, backgroundColor: "#cbd5e1", borderRadius: 4 },
              { label: this.t("tusinLegend"), data: data.levelTusin, backgroundColor: "#4f46e5", borderRadius: 4 },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } },
            scales: {
              y: { beginAtZero: true, max: 50, ticks: { callback: (v) => v + "%" } },
            },
          },
        });
      }

      const skillCtx = document.getElementById("skillChart");
      if (skillCtx) {
        chartInstances.skillChart = new Chart(skillCtx, {
          type: "bar",
          data: {
            labels: this.skillLabelsForUi(),
            datasets: [
              { label: this.t("baselineLegend"), data: data.skillBaseline, backgroundColor: "#cbd5e1", borderRadius: 4 },
              { label: this.t("tusinLegend"), data: data.skillTusin, backgroundColor: "#4f46e5", borderRadius: 4 },
            ],
          },
          options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } },
            scales: {
              x: { beginAtZero: true, max: 100, ticks: { callback: (v) => v + "%" } },
            },
          },
        });
      }
    },
  };
}

document.addEventListener("alpine:init", () => {
  Alpine.data("tusin", tusinApp);
});
