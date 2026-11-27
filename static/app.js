// ============================================================================
// Túsіn — frontend application state (Alpine.js)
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
    kpiActiveTitle: "Активные школы / ученики (Live + Pilot)",
    forecastLabel: "Прогноз с Túsіn (6 мес.)",
    schoolsLabel: "школ",
    studentsLabel: "учеников",
    filterAll: "Все школы (KZ + RU)",
    filterKk: "Қазақ тілді мектептер",
    filterRu: "Русскоязычные школы",
    chartLevelTitle: "Распределение по уровням PISA",
    chartLevelSubtitle: "Казахстан (базовый 2025) vs Школы на платформе Túsіn",
    chartSkillTitle: "Разбор пробелов по навыкам",
    chartSkillSubtitle: "Поиск информации · Интеграция и интерпретация · Оценка достоверности",
    baselineLegend: "Казахстан · Базовый PISA 2025",
    tusinLegend: "Школы на платформе Túsіn",
    liveBadge: "обновляется в реальном времени",
    errorGeneric: "Произошла ошибка. Попробуйте ещё раз.",
    modeBadgeMock: "офлайн-режим (демо)",
    modeBadgeLive: "LLM подключен",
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
    kpiActiveTitle: "Белсенді мектептер / оқушылар (Live + Pilot)",
    forecastLabel: "Túsіn болжамы (6 ай)",
    schoolsLabel: "мектеп",
    studentsLabel: "оқушы",
    filterAll: "Барлық мектептер (ҚАЗ + ОРЫС)",
    filterKk: "Қазақ тілді мектептер",
    filterRu: "Орыс тілді мектептер",
    chartLevelTitle: "PISA деңгейлері бойынша бөлу",
    chartLevelSubtitle: "Қазақстан (2025 база) vs Túsіn платформасындағы мектептер",
    chartSkillTitle: "Дағдылар бойынша олқылықтар",
    chartSkillSubtitle: "Ақпаратты табу · Интеграция мен түсіндіру · Дереккөзді бағалау",
    baselineLegend: "Қазақстан · PISA 2025 базасы",
    tusinLegend: "Túsіn платформасындағы мектептер",
    liveBadge: "нақты уақытта жаңарады",
    errorGeneric: "Қате орын алды. Қайталап көріңіз.",
    modeBadgeMock: "офлайн режим (демо)",
    modeBadgeLive: "LLM қосылған",
  },
};

const PRESETS = [
  {
    id: 1,
    lang: "ru",
    titleKey: "preset1Title",
    descKey: "preset1Desc",
    text: `Аральское море, когда-то четвёртое по величине озеро в мире, к 1990-м годам потеряло более 60% своей площади из-за масштабного забора воды для ирригации хлопковых полей в советский период. Последствия экологической катастрофы ощущаются до сих пор: солёные и пыльные бури разносят соль и ядохимикаты на сотни километров, что приводит к росту респираторных заболеваний среди населения Приаралья. Однако за последние два десятилетия ситуация в Северном (Малом) Аральском море заметно улучшилась. Строительство Кокаральской дамбы в 2005 году позволило удерживать воду, поступающую из реки Сырдарьи, и уровень моря в северной части поднялся почти на шесть метров. Это привело к восстановлению рыболовства в городе Аральск, где уловы вновь составляют несколько тысяч тонн в год. Параллельно Казахстан инвестирует в возобновляемую энергетику: к 2029 году планируется довести долю ВИЭ в энергобалансе страны до 15%, а к 2060 году — достичь углеродной нейтральности. Эксперты отмечают, что успех восстановления Малого Арала показывает: при системных инвестициях и международном сотрудничестве даже тяжёлые экологические катастрофы можно частично обратить, хотя Южное Аральское море, по прогнозам, в прежнем виде уже не восстановится.`,
  },
  {
    id: 2,
    lang: "ru",
    titleKey: "preset2Title",
    descKey: "preset2Desc",
    text: `ШОК! Учёные скрывают правду: обычная вода из-под крана делает казахстанцев больными каждый день! В соцсетях распространяется ролик, где неизвестный «эксперт» утверждает, что водопроводная вода в крупных городах Казахстана содержит «опасные химикаты», которые власти намеренно не раскрывают населению. Автор видео заявляет, что никто из чиновников не решится выпить стакан такой воды перед камерой, а значит, все боятся последствий! Ролик набрал более двух миллионов просмотров за три дня, собрав тысячи панических комментариев. Между тем официальные лаборатории санитарно-эпидемиологической службы регулярно публикуют данные о качестве воды, которые доступны на государственных порталах, однако автор видео эти данные не упоминает и не ссылается ни на одно реальное исследование. Независимые эксперты-химики, опрошенные изданием, подчёркивают: громкие утверждения без ссылок на конкретные лабораторные анализы нельзя считать доказательством, а эмоциональный тон видео — классический приём для привлечения внимания и увеличения просмотров, а не способ донести проверенную информацию.`,
  },
  {
    id: 3,
    lang: "kk",
    titleKey: "preset3Title",
    descKey: "preset3Desc",
    text: `Қазіргі қоғамда ақпарат ағыны соншалықты көп, адамның назарын ұстап тұру қиынға айналды. Дегенмен, назар — бұл шектеулі ресурс, және оны қалай жұмсайтынымыз біздің ойлау сапамызды анықтайды. Кейбір зерттеушілер мұны «назар экономикасы» деп атайды: компаниялар мен медиа құралдары адамның уақыты мен зейінін иелену үшін бір-бірімен бәсекелеседі. Бұл бәсекелестіктің салдарынан ақпарат көбіне тереңдік пен дәлдіктен гөрі эмоцияны оятуға бейімделген түрде беріледі. Автордың пікірінше, бұл үрдіс оқырманның сыни тұрғыда ойлау қабілетін бірте-бірте әлсіретеді, себебі жылдам әрі қызықты мазмұн баяу әрі терең талдауды ығыстырып шығарады. Сонымен қатар, мәтінде тікелей айтылмаса да, автор білім беру жүйесінің жастарды осындай ақпарат ағынына төзімді етіп тәрбиелеуі керектігін меңзейді — өйткені тек факт жаттау емес, ақпарат көзін сұрақ қою арқылы бағалай білу ғана адамды манипуляциядан қорғай алады.`,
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

    init() {
      this.loadProgress();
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
      if (!p) return;
      this.activePreset = id;
      this.contentLang = p.lang;
      this.sourceText = p.text;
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
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: this.sourceText, lang: this.contentLang }),
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.detail || this.t("errorGeneric"));
        }
        this.analysis = await res.json();
        this.activeTab = "adapt";
        this.selectedLevel = 2;
      } catch (e) {
        this.analyzeError = e.message || this.t("errorGeneric");
      } finally {
        this.analyzing = false;
      }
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
        const res = await fetch("/api/grade", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source_text: this.sourceText,
            question: q.question,
            question_type: q.type,
            student_answer: answer,
            lang: this.contentLang,
          }),
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.detail || this.t("errorGeneric"));
        }
        this.gradeResults[idx] = await res.json();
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

    get liveStudents() {
      return this.adminData.students + this.progress.completed * 3;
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
      if (v === "admin") this.$nextTick(() => this.renderCharts());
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
