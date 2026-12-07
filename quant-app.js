/* ============================================================
   KnowPi Studio × QuantMemo Route 03 — Interactive Controller
   2-Mode Shell: Overview (Learn/Notes/Roadmap/Sources) + Focused Reader
   ============================================================ */

(function () {
  const P1 = window.QUANT_DATA_P1;
  const P2 = window.QUANT_DATA_P2;
  const KP = window.QUANT_KNOWPI;
  const DIAGRAMS = window.QUANT_DIAGRAMS;
  const QUIZZES = window.QUANT_QUIZZES;

  const DATA = {
    phases: P1.phases,
    stages: [...P1.stages, ...P2.stages],
    glossary: P2.glossary
  };

  /* -------------------- Storage Keys -------------------- */
  const KEY_LANG = "studyhub_lang_v1";
  const KEY_THEME = "ddia2e_theme_v1";
  const KEY_COMPLETED = "quant_completed_ch_v1";
  const KEY_STREAK = "quant_streak_v1";
  const KEY_FLAGS = "quant_flags_v1";
  const KEY_NOTES = "quant_notes_v1";
  const KEY_QUIZ = "quant_quiz_answers_v1";

  /* -------------------- Build 22-Chapter Curriculum Arc -------------------- */
  function buildChapters() {
    const list = [];
    list.push({
      id: "s00",
      kind: "intro",
      numLabel: "00",
      phase: null,
      title: KP.introModule.title,
      sub: KP.introModule.subtitle
    });

    const phaseBreaks = {
      s05: { id: "chk1", phase: "phase1", title: { zh: "阶段测验 I：资产类别与市场基础设施", en: "Checkpoint I: Assets, Data & Plumbing" }, sub: { zh: "第 01–05 讲综合诊断与混合题型检验", en: "Mixed review across Stages 01–05" } },
      s08: { id: "chk2", phase: "phase2", title: { zh: "阶段测验 II：衍生品定价与 Greeks", en: "Checkpoint II: Options & Greeks" }, sub: { zh: "第 06–08 讲复制理论与校准模型检验", en: "Mixed review across Stages 06–08" } },
      s12: { id: "chk3", phase: "phase3", title: { zh: "阶段测验 III：订单簿、做市与执行", en: "Checkpoint III: LOB, MM & Execution" }, sub: { zh: "第 09–12 讲微观结构与调度检验", en: "Mixed review across Stages 09–12" } }
    };

    DATA.stages.forEach((st) => {
      list.push({
        id: st.id,
        kind: "stage",
        numLabel: st.num < 10 ? "0" + st.num : String(st.num),
        phase: st.phase,
        stage: st,
        title: st.title,
        sub: st.subtitle
      });
      if (phaseBreaks[st.id]) {
        const cb = phaseBreaks[st.id];
        list.push({
          id: cb.id,
          kind: "checkpoint",
          numLabel: "Q",
          phase: cb.phase,
          title: cb.title,
          sub: cb.sub
        });
      }
    });

    list.push({
      id: "capstone",
      kind: "capstone",
      numLabel: "17",
      phase: "phase4",
      title: KP.capstoneModule.title,
      sub: KP.capstoneModule.subtitle
    });
    list.push({
      id: "chk4",
      kind: "checkpoint",
      numLabel: "★",
      phase: "phase4",
      title: { zh: "综合测验：全路径 16 阶段模拟考与决策矩阵", en: "Final Assessment: 16-Stage Exam & Trade-Off Matrix" },
      sub: { zh: "16 题随机抽样实战 + 10 项工程决策对照表", en: "16-question comprehensive mock + engineering matrix" }
    });
    return list;
  }

  const CHAPTERS = buildChapters();
  const ALL_TOPICS = DATA.stages.flatMap((s) => s.topics);
  const START_HERE_COUNT = ALL_TOPICS.filter((t) => t.startHere).length;

  /* -------------------- Persistent State -------------------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  const state = {
    lang: localStorage.getItem(KEY_LANG) === "en" ? "en" : "zh",
    theme: localStorage.getItem(KEY_THEME) === "dark" ? "dark" : "light",
    activeRailTab: "learn", // "learn" | "notes" | "roadmap" | "sources"
    activeChapterId: null, // null = overview mode; string = reader mode
    showPanorama: false,
    roadmapFilter: "startHere", // "startHere" | "all" | "Foundational" | "Core" | "Advanced" | "flagged"
    roadmapQuery: "",
    glossaryQuery: "",
    notesFontSize: 16,
    completed: new Set(loadJSON(KEY_COMPLETED, [])),
    streak: Number(localStorage.getItem(KEY_STREAK) || 0),
    flags: new Set(loadJSON(KEY_FLAGS, [])),
    notes: loadJSON(KEY_NOTES, {}),
    quizAnswers: loadJSON(KEY_QUIZ, {}),
    orderDrafts: {}, // temporary shuffled order per exercise id
    matchDrafts: {}, // { activeLeftIdx, pairs: { leftIdx: rightIdx } }
    mockExam: null, // { qIds, answers, submitted }
    speakingId: null,
    zoomScale: 1
  };

  /* -------------------- DOM References -------------------- */
  const els = {
    overviewShell: document.getElementById("kpOverviewShell"),
    readerView: document.getElementById("kpReaderView"),
    topBreadcrumb: document.getElementById("topBreadcrumb"),
    overviewStreak: document.getElementById("overviewStreak"),
    readerStreak: document.getElementById("readerStreak"),
    themeToggle: document.getElementById("themeToggle"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    tabLearn: document.getElementById("tabLearn"),
    tabNotes: document.getElementById("tabNotes"),
    tabRoadmap: document.getElementById("tabRoadmap"),
    tabSources: document.getElementById("tabSources"),
    readerCloseBtn: document.getElementById("readerCloseBtn"),
    readerCloseLabel: document.getElementById("readerCloseLabel"),
    readerTitle: document.getElementById("readerTitle"),
    readerProgressFill: document.getElementById("readerProgressFill"),
    readerStream: document.getElementById("readerStream"),
    lightbox: document.getElementById("lightbox"),
    lightboxBackdrop: document.getElementById("lightboxBackdrop"),
    lightboxClose: document.getElementById("lightboxClose"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxEyebrow: document.getElementById("lightboxEyebrow"),
    lightboxSvgWrap: document.getElementById("lightboxSvgWrap"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    zoomInBtn: document.getElementById("zoomInBtn"),
    zoomOutBtn: document.getElementById("zoomOutBtn"),
    zoomResetBtn: document.getElementById("zoomResetBtn"),
    zoomLevel: document.getElementById("zoomLevel")
  };

  /* -------------------- Helpers -------------------- */
  function L(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] ?? obj.zh ?? obj.en ?? "";
  }

  function t(zh, en) {
    return state.lang === "en" ? en : zh;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bumpStreak(delta) {
    state.streak += delta;
    try {
      localStorage.setItem(KEY_STREAK, String(state.streak));
    } catch (e) {}
    syncStreakUI();
  }

  function syncStreakUI() {
    const label = `⚡ ${state.streak}`;
    if (els.overviewStreak) els.overviewStreak.textContent = label;
    if (els.readerStreak) els.readerStreak.textContent = label;
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    if (els.themeIconSun && els.themeIconMoon) {
      els.themeIconSun.style.display = theme === "dark" ? "none" : "block";
      els.themeIconMoon.style.display = theme === "dark" ? "block" : "none";
    }
    try {
      localStorage.setItem(KEY_THEME, theme);
    } catch (e) {}
  }

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    try {
      localStorage.setItem(KEY_LANG, lang);
    } catch (e) {}
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
    });
    syncChromeI18n();
    if (state.activeChapterId) {
      renderReader(state.activeChapterId);
    } else {
      renderActiveOverviewTab();
    }
  }

  function syncChromeI18n() {
    const dict = {
      navHub: t("首页 Hub", "Hub"),
      navQuant: t("Quant 量化", "Quant"),
      navInterview: t("Tech 面试", "Interview"),
      navSysDesign: t("系统设计", "SysDesign"),
      navDdia: "DDIA 2e",
      railLearn: t("学习", "Learn"),
      railNotes: t("笔记", "Notes"),
      railRoadmap: t("路线 512", "512 Map"),
      railSources: t("来源", "Sources")
    };
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    if (els.topBreadcrumb) {
      els.topBreadcrumb.textContent = t(
        "首页 > QuantMemo Route 03 · 软件工程师转量化学习路线",
        "Home > QuantMemo Route 03 · Switching From Software to Quant"
      );
    }
    if (els.readerCloseLabel) {
      els.readerCloseLabel.textContent = t("目录", "Overview");
    }
  }

  /* -------------------- Speech Synthesis (KnowPi 收听 Pill) -------------------- */
  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.speakingId = null;
    document.querySelectorAll(".kp-listen-pill").forEach((b) => {
      b.classList.remove("is-speaking");
      const lbl = b.querySelector("span");
      if (lbl) lbl.textContent = t("收听", "Listen");
    });
  }

  function toggleSpeech(blockId, text, btnEl) {
    if (!("speechSynthesis" in window)) return;
    if (state.speakingId === blockId) {
      stopSpeech();
      return;
    }
    stopSpeech();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.lang === "en" ? "en-US" : "zh-CN";
    utter.rate = state.lang === "en" ? 1.02 : 1.05;
    state.speakingId = blockId;
    btnEl.classList.add("is-speaking");
    const lbl = btnEl.querySelector("span");
    if (lbl) lbl.textContent = t("停止", "Stop");
    utter.onend = () => stopSpeech();
    utter.onerror = () => stopSpeech();
    window.speechSynthesis.speak(utter);
  }

  /* -------------------- Shared Block Footer (▶ 来源 + 收听) -------------------- */
  function renderBlockFoot(blockId, speechText, sourceChips) {
    const chipsHtml = (sourceChips || [])
      .map((chip) => {
        if (chip.topicId) {
          const flagged = state.flags.has(chip.topicId);
          return `
            <span class="kp-source-pill">
              <span>${esc(chip.label)}</span>
              <button type="button" class="flag-btn ${flagged ? "is-flagged" : ""}" data-flag-tid="${chip.topicId}" style="padding:1px 7px;font-size:0.68rem;">
                ${flagged ? "✓ " + t("已插旗", "Flagged") : "⚑ " + t("插旗", "Flag")}
              </button>
            </span>`;
        }
        return `<span class="kp-source-pill">${esc(chip.label)}</span>`;
      })
      .join("");

    return `
      <div class="kp-block-foot">
        <div class="kp-block-foot__row">
          <button type="button" class="kp-source-toggle" data-toggle-src="${blockId}" aria-expanded="false">
            <span>▶</span>
            <span>${t("来源", "Sources")}</span>
          </button>
          <button type="button" class="kp-listen-pill" data-tts-id="${blockId}" data-tts-text="${esc(speechText)}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            <span>${t("收听", "Listen")}</span>
          </button>
        </div>
        <div class="kp-source-drawer" id="src-${blockId}" hidden>
          ${chipsHtml}
        </div>
      </div>`;
  }

  /* -------------------- TAB 1: LEARN (Overview & 22-Chapter Timeline) -------------------- */
  function getNextChapterId() {
    const next = CHAPTERS.find((c) => !state.completed.has(c.id));
    return next ? next.id : CHAPTERS[0].id;
  }

  function renderLearnTab() {
    const doneCount = state.completed.size;
    const totalCount = CHAPTERS.length;
    const pct = Math.round((doneCount / totalCount) * 100);
    const nextId = getNextChapterId();

    const panoramaHtml = state.showPanorama
      ? `
      <div class="kp-lesson-header" style="padding:20px 22px;">
        <div class="kp-header-actions" style="margin-bottom:12px;">
          <div>
            <span class="eyebrow">${t("QUANTMEMO ROUTE 03 · 点击任意阶段直达学习", "QUANTMEMO ROUTE 03 · CLICK ANY STAGE TO OPEN")}</span>
            <h2 style="margin:2px 0 0;font-size:1.1rem;">${t("16 阶段量化知识全景图", "16-Stage Quant Architecture Map")}</h2>
          </div>
          <button type="button" class="kp-btn-soft" data-diagram-key="panorama" data-diagram-title="${esc(t("QuantMemo Route 03 全景架构图", "QuantMemo Route 03 Architecture Map"))}">
            ${t("全屏放大", "Zoom")}
          </button>
        </div>
        <div class="kp-diagram-frame" id="overviewPanoWrap">${DIAGRAMS.render("panorama", state.lang)}</div>
      </div>`
      : "";

    let lastPhase = null;
    const tocHtml = CHAPTERS.map((ch) => {
      let sep = "";
      if (ch.phase && ch.phase !== lastPhase && ch.kind === "stage") {
        lastPhase = ch.phase;
        const ph = DATA.phases.find((p) => p.id === ch.phase);
        sep = `<div class="kp-toc-phase-sep">${esc(ph.roman)} · ${esc(L(ph.title))}</div>`;
      }
      const isDone = state.completed.has(ch.id);
      const isChk = ch.kind === "checkpoint";
      const badgeHtml = isChk
        ? `<span class="kp-quiz-tag">${t("阶段测验", "Quiz")}</span>`
        : ch.kind === "capstone"
          ? `<span class="kp-quiz-tag">${t("动手设计", "Design")}</span>`
          : "";
      const rightMeta = ch.stage
        ? `${ch.stage.topics.filter((x) => state.flags.has(x.id)).length}/${ch.stage.topics.length} ${t("篇", "topics")}`
        : ch.kind === "intro"
          ? t("热身 3 题", "3 warm-ups")
          : t("综合练习", "Practice");

      return `
        ${sep}
        <button type="button" class="kp-toc-item" data-open-ch="${ch.id}">
          <span class="kp-toc-dot ${isDone ? "is-done" : ""} ${isChk ? "is-checkpoint" : ""}">
            ${isDone ? "✓" : esc(ch.numLabel)}
          </span>
          <span class="kp-toc-body">
            <span class="kp-toc-title">${esc(L(ch.title))} ${badgeHtml}</span>
            <span class="kp-toc-sub">${esc(L(ch.sub))}</span>
          </span>
          <span class="kp-toc-meta">${esc(rightMeta)}</span>
        </button>`;
    }).join("");

    els.tabLearn.innerHTML = `
      <div class="kp-lesson-header">
        <div class="kp-lesson-header__top">
          <div>
            <span class="kp-course-tag">QuantMemo Route 03 · ${t("16 阶段 · 512 篇 · 22 小节", "16 Stages · 512 Topics · 22 Chapters")}</span>
            <h1>${t("从高级软件工程师到量化金融", "Quant Markets for Senior Software Engineers")}</h1>
          </div>
          <div class="kp-gear-wrap">
            <button type="button" class="icon-btn" id="gearBtn" title="${t("小节设置", "Settings")}" aria-label="Settings">⚙</button>
            <div class="kp-gear-popover" id="gearPopover" hidden>
              <button type="button" id="resetProgressBtn">${t("重置所有学习与做题进度", "Reset All Progress")}</button>
            </div>
          </div>
        </div>
        <p class="kp-lesson-sub">
          ${t(
            "你已经拥有数学和代码能力——这里用 KnowPi 微课闭环补全最后一块拼图：真实金融市场如何运转、如何无套利定价、如何躲避订单簿逆向选择与构建稳健组合。",
            "You already have the math and code. This KnowPi-style studio fills the missing domain physics: how markets trade, price, hedge, clear, and survive tail crises."
          )}
        </p>

        <div class="kp-progress-meta">
          <span>${t("小节完成进度", "Lesson Progress")} · ${pct}%</span>
          <span>${t(`已完成 ${totalCount} 个中的 ${doneCount} 个`, `${doneCount} / ${totalCount} completed`)} · ⚑ ${state.flags.size}/${ALL_TOPICS.length}</span>
        </div>
        <div class="kp-progress-track">
          <div class="kp-progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="kp-header-actions">
          <button type="button" class="kp-btn-primary" data-open-ch="${nextId}">
            <span>${doneCount === 0 ? t("开始第 0 讲：热身与主线故事 →", "Start Ch 00: Warm-Up & Story →") : t("继续学习下一小节 →", "Continue Learning →")}</span>
          </button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="kp-btn-soft" id="togglePanoBtn">
              ${state.showPanorama ? t("收起全景图", "Hide Map") : t("展开 16 阶段全景图", "16-Stage Map")}
            </button>
            <button type="button" class="kp-btn-soft" data-jump-rail="roadmap">
              ${t(`查看 512 篇清单 (${START_HERE_COUNT} Start Here)`, `512 Topics (${START_HERE_COUNT} Start Here)`)}
            </button>
          </div>
        </div>
      </div>

      ${panoramaHtml}

      <div class="kp-toc-card">
        <div class="kp-toc-card__head">
          <h2>${t("目录 · 22 个交互微课小节", "Syllabus · 22 Interactive Chapters")}</h2>
          <span class="kp-toc-meta">${t("点击任意一节进入专注阅读模式", "Click any chapter for distraction-free reader")}</span>
        </div>
        <div class="kp-toc-list">${tocHtml}</div>
      </div>
    `;
  }

  /* -------------------- TAB 2: COMPILED NOTES (KnowPi 笔记 Tab) -------------------- */
  function renderNotesTab() {
    const compiledSections = DATA.stages
      .map((st) => {
        const lesson = KP.stageLessons[st.id];
        const noteObj = state.notes[st.id] || {};
        return `
          <div style="margin-bottom:28px;padding-bottom:22px;border-bottom:1px solid var(--kp-border);">
            <span class="kp-course-tag">STAGE ${st.num < 10 ? "0" + st.num : st.num} · ${esc(L(st.title))}</span>
            <h2 style="margin:6px 0 8px;">${esc(L(st.thesis))}</h2>
            <p><strong>${t("SWE 心智模型：", "SWE Analogy:")}</strong> ${esc(L(st.sweAnalogy.body))}</p>
            <p><strong>${t("核心公式：", "Core Formula:")}</strong> <code>${esc(lesson.mathBlock.expr)}</code></p>
            <p style="font-size:0.86rem;color:var(--kp-ink-sec);"><strong>${t("边界警示：", "Boundary:")}</strong> ${esc(L(lesson.mathBlock.boundary))}</p>
            ${
              noteObj.text
                ? `<div class="kp-case-box" style="margin-top:10px;"><div class="kp-case-box__kicker">${t("我的费曼笔记", "My Feynman Note")}</div><p style="margin:0;">${esc(noteObj.text)}</p></div>`
                : `<p style="font-size:0.82rem;color:var(--kp-ink-muted);font-style:italic;">${t("（尚未在本讲末尾写下个人费曼笔记，点击下方「打开阅读器写笔记」添加）", "(No personal Feynman note yet — open chapter to record yours)")}</p>`
            }
          </div>`;
      })
      .join("");

    els.tabNotes.innerHTML = `
      <div class="kp-editor-bar">
        <div class="kp-editor-tools">
          <button type="button" class="kp-tool-btn" data-font-delta="-1">A−</button>
          <span class="kp-toc-meta" id="notesFontSizeLabel">${state.notesFontSize}px</span>
          <button type="button" class="kp-tool-btn" data-font-delta="1">A+</button>
          <button type="button" class="kp-tool-btn" data-exec="bold"><strong>B</strong></button>
          <button type="button" class="kp-tool-btn" data-exec="italic"><em>I</em></button>
          <button type="button" class="kp-tool-btn" data-exec="underline"><u>U</u></button>
          <button type="button" class="kp-tool-btn" data-exec="hiliteColor">${t("荧光笔", "Highlight")}</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="kp-btn-soft" id="exportNotesMdBtn">${t("导出全部 Markdown 笔记", "Export Markdown")}</button>
        </div>
      </div>

      <div class="kp-notes-doc" id="compiledNotesDoc" contenteditable="true" style="font-size:${state.notesFontSize}px;">
        <h1 style="margin-top:0;">${t("QuantMemo Route 03 全课程汇编笔记（含个人费曼总结）", "QuantMemo Route 03 Compiled Course Notes & Feynman Reflections")}</h1>
        <p style="color:var(--kp-ink-sec);">${t("仿照 KnowPi「笔记」视图：将全课 16 阶段核心逻辑、公式边界与你的费曼手记汇总为一篇可随时排版编辑的长文笔记。", "KnowPi Notes View: Full lecture synthesis, formula boundaries, and your personal Feynman reflections compiled into one editable document.")}</p>
        <hr style="border:none;border-top:1px solid var(--kp-border);margin:20px 0;"/>
        ${compiledSections}
      </div>
    `;
  }

  /* -------------------- TAB 3: 512 ROADMAP CHECKLIST -------------------- */
  function renderRoadmapTab() {
    const q = state.roadmapQuery.trim().toLowerCase();
    const flt = state.roadmapFilter;

    let visibleTotal = 0;
    const stageBlocks = DATA.stages
      .map((st) => {
        const items = st.topics.filter((tp) => {
          if (flt === "startHere" && !tp.startHere) return false;
          if (flt === "flagged" && !state.flags.has(tp.id)) return false;
          if (["Foundational", "Core", "Advanced"].includes(flt) && tp.tier !== flt) return false;
          if (q) {
            const hay = `${tp.en} ${tp.zh} ${tp.gloss ? L(tp.gloss) : ""} ${st.title.zh} ${st.title.en}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        if (!items.length) return "";
        visibleTotal += items.length;
        const flaggedInStage = st.topics.filter((x) => state.flags.has(x.id)).length;

        return `
          <div class="kp-toc-card" style="margin-bottom:16px;">
            <div class="kp-toc-card__head">
              <div>
                <span class="kp-course-tag">STAGE ${st.num < 10 ? "0" + st.num : st.num} · ${flaggedInStage}/${st.topics.length} ${t("已插旗", "flagged")}</span>
                <h2 style="margin:4px 0 0;">${esc(L(st.title))}</h2>
              </div>
              <button type="button" class="kp-btn-soft" data-open-ch="${st.id}">${t("打开微课 →", "Open Lesson →")}</button>
            </div>
            <div class="topic-list">
              ${items
                .map((tp, idx) => {
                  const isFlagged = state.flags.has(tp.id);
                  const tierCls = tp.tier ? `tier-badge--${tp.tier.toLowerCase()}` : "";
                  const glossHtml = tp.gloss ? `<div class="topic-gloss">${esc(L(tp.gloss))}</div>` : "";
                  return `
                    <div class="topic-row ${isFlagged ? "is-flagged" : ""}">
                      <div class="topic-row__main">
                        <div class="topic-row__top">
                          <span class="topic-idx">${idx + 1}.</span>
                          <span class="topic-title">${esc(state.lang === "en" ? tp.en : tp.zh)}</span>
                          ${tp.tier ? `<span class="tier-badge ${tierCls}">${esc(tp.tier)}</span>` : ""}
                          ${tp.startHere ? `<span class="start-here-pill">Start here</span>` : ""}
                        </div>
                        <div class="topic-sub">${esc(state.lang === "en" ? tp.zh : tp.en)}</div>
                        ${glossHtml}
                      </div>
                      <div class="topic-row__actions">
                        <button type="button" class="flag-btn ${isFlagged ? "is-flagged" : ""}" data-flag-tid="${tp.id}">
                          ${isFlagged ? "✓ " + t("已插旗", "Flagged") : "⚑ " + t("插旗", "Plant flag")}
                        </button>
                      </div>
                    </div>`;
                })
                .join("")}
            </div>
          </div>`;
      })
      .join("");

    const filterBtns = [
      { id: "startHere", label: t(`必读检查点 Start Here (${START_HERE_COUNT})`, `Start Here (${START_HERE_COUNT})`) },
      { id: "all", label: t(`全部路线 (${ALL_TOPICS.length})`, `All Topics (${ALL_TOPICS.length})`) },
      { id: "Foundational", label: "Foundational" },
      { id: "Core", label: "Core" },
      { id: "Advanced", label: "Advanced" },
      { id: "flagged", label: t(`已插旗 (${state.flags.size})`, `Flagged (${state.flags.size})`) }
    ];

    els.tabRoadmap.innerHTML = `
      <div class="kp-lesson-header" style="padding:20px 24px;">
        <div class="kp-header-actions" style="margin-bottom:12px;">
          <div>
            <span class="kp-course-tag">QuantMemo Route 03 · 100% Verbatim Syllabus</span>
            <h2 style="margin:4px 0 4px;">${t("512 篇完整量化知识路线与进度插旗", "Complete 512-Article Roadmap & Flag Tracker")}</h2>
            <p style="margin:0;font-size:0.85rem;color:var(--kp-ink-sec);">
              ${t("建议优先攻克带「Start here」标记的 94 篇核心基石文章（附中文直觉速解），每学完一篇即可插旗记录。", "Start with the 94 'Start here' checkpoints (complete with plain-language glosses), then plant flags as you master all 512.")}
            </p>
          </div>
          <span class="kp-toc-meta">${t(`当前显示 ${visibleTotal} 篇`, `Showing ${visibleTotal} topics`)}</span>
        </div>

        <div class="topic-toolbar">
          <div class="topic-filter-pills">
            ${filterBtns
              .map(
                (b) =>
                  `<button type="button" class="topic-pill ${flt === b.id ? "is-active" : ""}" data-roadmap-filter="${b.id}">${esc(b.label)}</button>`
              )
              .join("")}
          </div>
          <input type="search" id="roadmapSearchInput" value="${esc(state.roadmapQuery)}" placeholder="${t("搜索 512 篇主题 (如 Bootstrapping, VaR, LOB)...", "Search 512 topics (e.g., Bootstrapping, VaR, LOB)...")}" style="padding:7px 12px;border-radius:9px;border:1px solid var(--kp-border-strong);background:var(--kp-subtle);color:var(--kp-ink);min-width:250px;" />
        </div>
      </div>

      ${stageBlocks || `<div class="empty-state"><h3>${t("没有匹配的主题", "No matching topics")}</h3></div>`}
    `;
  }

  /* -------------------- TAB 4: SOURCES & ROSETTA STONE GLOSSARY -------------------- */
  function renderSourcesTab() {
    const q = state.glossaryQuery.trim().toLowerCase();
    const glossaryItems = DATA.glossary.filter((g) => {
      if (!q) return true;
      return `${g.term} ${g.zhTerm} ${g.category} ${L(g.def)} ${L(g.sweAnalogy)}`.toLowerCase().includes(q);
    });

    const sourceCards = KP.sources
      .map((src) => {
        const isInternal = src.url.endsWith(".html");
        return `
          <div class="kp-source-card">
            <div>
              <span class="kp-exercise-tag">${esc(src.tag)}</span>
              <h3>${esc(L(src.title))}</h3>
              <p>${esc(L(src.desc))}</p>
            </div>
            <a href="${esc(src.url)}" ${isInternal ? "" : 'target="_blank" rel="noopener noreferrer"'} class="kp-btn-soft" style="flex-shrink:0;">
              ${isInternal ? t("进入课程 →", "Open →") : "↗"}
            </a>
          </div>`;
      })
      .join("");

    els.tabSources.innerHTML = `
      <div class="kp-lesson-header" style="padding:20px 24px;">
        <span class="kp-course-tag">${t(`${KP.sources.length} 个核心参考来源`, `${KP.sources.length} Reference Sources`)}</span>
        <h2 style="margin:4px 0 12px;">${t("教材来源、论文参考与架构映射", "Primary Syllabus, Companion Books & References")}</h2>
        ${sourceCards}
      </div>

      <div class="kp-toc-card">
        <div class="kp-header-actions" style="margin-bottom:14px;">
          <div>
            <span class="kp-course-tag">WALL STREET ↔ SWE ROSETTA STONE</span>
            <h2 style="margin:4px 0 0;">${t("24 个高频金融术语 ↔ 软件工程类比速查表", "24-Term Quant ↔ Software Engineering Rosetta Stone")}</h2>
          </div>
          <input type="search" id="glossarySearchInput" value="${esc(state.glossaryQuery)}" placeholder="${t("搜索术语 (如 Delta, CCP, CIP, ES)...", "Search glossary...")}" style="padding:7px 12px;border-radius:9px;border:1px solid var(--kp-border-strong);background:var(--kp-subtle);color:var(--kp-ink);min-width:220px;" />
        </div>
        <div class="glossary-grid">
          ${glossaryItems
            .map(
              (g) => `
            <div class="glossary-card" style="background:var(--kp-subtle);border-color:var(--kp-border);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                <span class="kp-exercise-tag" style="margin:0;">${esc(g.category)}</span>
                <button type="button" class="bridge-link bridge-link--quant" data-open-ch="${g.stageId}" style="border:none;background:none;cursor:pointer;">${esc(g.stageId.toUpperCase())} →</button>
              </div>
              <div class="glossary-card__term">${esc(g.term)} <span>${esc(g.zhTerm)}</span></div>
              <p class="glossary-card__def">${esc(L(g.def))}</p>
              <div style="margin-top:8px;padding-top:7px;border-top:1px dashed var(--kp-border-strong);font-size:0.79rem;color:var(--kp-ink);">
                <strong>SWE:</strong> ${esc(L(g.sweAnalogy))}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderActiveOverviewTab() {
    els.tabLearn.hidden = state.activeRailTab !== "learn";
    els.tabNotes.hidden = state.activeRailTab !== "notes";
    els.tabRoadmap.hidden = state.activeRailTab !== "roadmap";
    els.tabSources.hidden = state.activeRailTab !== "sources";

    document.querySelectorAll("[data-rail-tab]").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-rail-tab") === state.activeRailTab);
    });

    if (state.activeRailTab === "learn") renderLearnTab();
    else if (state.activeRailTab === "notes") renderNotesTab();
    else if (state.activeRailTab === "roadmap") renderRoadmapTab();
    else renderSourcesTab();
  }

  /* ============================================================
     MODE 2: DISTRACTION-FREE CHAPTER READER & 5 EXERCISE ENGINES
     ============================================================ */

  /* 1. Numbered MCQ Card */
  function renderMcqExercise(ex, tagLabel, isMock) {
    const selected = isMock ? state.mockExam?.answers[ex.id] : state.quizAnswers[ex.id];
    const hasAnswered = typeof selected === "number";
    const showRes = isMock ? Boolean(state.mockExam?.submitted) : hasAnswered;
    const opts = L(ex.options) || [];

    return `
      <div class="kp-exercise-card kp-block" data-reader-block>
        <span class="kp-exercise-tag">${esc(tagLabel)}</span>
        <h3>${esc(L(ex.question))}</h3>
        <div class="kp-mcq-list">
          ${opts
            .map((txtOpt, idx) => {
              const cls = ["kp-mcq-opt"];
              if (isMock && !showRes && selected === idx) cls.push("is-selected");
              if (showRes) {
                if (idx === ex.answer) cls.push("is-correct");
                else if (selected === idx) cls.push("is-wrong");
              }
              const attr = isMock ? `data-mock-qid="${ex.id}"` : `data-mcq-id="${ex.id}" data-mcq-ans="${ex.answer}"`;
              return `
                <button type="button" class="${cls.join(" ")}" ${attr} data-opt-idx="${idx}" ${showRes ? "disabled" : ""}>
                  <span class="kp-mcq-num">${idx + 1}</span>
                  <span>${esc(txtOpt)}</span>
                </button>`;
            })
            .join("")}
        </div>
        ${
          showRes
            ? `<div class="kp-explain-box">
                <strong>${selected === ex.answer ? "✓ " + t("回答正确！", "Correct!") : "✗ " + t(`正确答案：${ex.answer + 1}`, `Correct Answer: #${ex.answer + 1}`)}</strong>
                ${esc(L(ex.explanation))}
                ${!isMock ? `<div style="margin-top:8px;"><button type="button" class="kp-btn-soft" data-reset-ex="${ex.id}">${t("重做此题", "Retry")}</button></div>` : ""}
              </div>`
            : ""
        }
      </div>`;
  }

  /* 2. Cloze Word-Chip Fill-in-the-Blank */
  function renderClozeExercise(exId, clozeObj) {
    const saved = state.quizAnswers[exId];
    const hasAnswered = typeof saved === "number";
    const isCorrect = hasAnswered && saved === clozeObj.answerIdx;
    const blankText = hasAnswered ? L(clozeObj.chips[saved]) : "________";
    const blankCls = hasAnswered ? (isCorrect ? "is-correct" : "is-wrong") : "";

    return `
      <div class="kp-exercise-card kp-block" data-reader-block>
        <span class="kp-exercise-tag">${t("词块填空练习 · CLOZE CHECK", "FILL-IN-THE-BLANK · CLOZE")}</span>
        <div class="kp-cloze-sentence">
          <span>${esc(L(clozeObj.promptBefore))}</span>
          <span class="kp-cloze-blank ${blankCls}">${esc(blankText)}</span>
          <span>${esc(L(clozeObj.promptAfter))}</span>
        </div>
        <div class="kp-chip-bank">
          ${clozeObj.chips
            .map((chip, idx) => {
              const cls = ["kp-word-chip"];
              if (hasAnswered) {
                if (idx === clozeObj.answerIdx) cls.push("is-correct");
                else if (idx === saved) cls.push("is-wrong");
              }
              return `
                <button type="button" class="${cls.join(" ")}" data-cloze-id="${exId}" data-cloze-idx="${idx}" data-cloze-ans="${clozeObj.answerIdx}" ${hasAnswered ? "disabled" : ""}>
                  <span style="font-family:var(--font-mono);opacity:0.65;">[${idx + 1}]</span>
                  <span>${esc(L(chip))}</span>
                </button>`;
            })
            .join("")}
        </div>
        ${
          hasAnswered
            ? `<div class="kp-explain-box">
                <strong>${isCorrect ? "✓ " + t("理解准确！", "Spot On!") : "✗ " + t("再核对一次：", "Check Again:")}</strong>
                ${esc(L(clozeObj.explanation))}
                <div style="margin-top:8px;"><button type="button" class="kp-btn-soft" data-reset-ex="${exId}">${t("重填", "Retry")}</button></div>
              </div>`
            : ""
        }
      </div>`;
  }

  /* 3. Ordering Sequence Sort Cards */
  function getOrderDraft(exId, count) {
    if (!state.orderDrafts[exId] || state.orderDrafts[exId].length !== count) {
      // Deterministic non-trivial shuffle so it never starts pre-solved
      const arr = Array.from({ length: count }, (_, i) => i);
      if (count >= 4) state.orderDrafts[exId] = [arr[2], arr[0], arr[3], arr[1], ...arr.slice(4)];
      else state.orderDrafts[exId] = arr.reverse();
    }
    return state.orderDrafts[exId];
  }

  function renderOrderExercise(exId, obj) {
    const draft = getOrderDraft(exId, obj.items.length);
    const verified = state.quizAnswers[exId];
    const isVerified = Array.isArray(verified);
    const displayOrder = isVerified ? verified : draft;
    const allRight = isVerified && displayOrder.every((origIdx, pos) => origIdx === pos);

    return `
      <div class="kp-exercise-card kp-block" data-reader-block>
        <span class="kp-exercise-tag">${t("因果排序练习 · ORDERING", "SEQUENCE SORT · ORDERING")}</span>
        <h3>${esc(L(obj.title))}</h3>
        <div class="kp-order-list">
          ${displayOrder
            .map((origIdx, pos) => {
              const label = L(obj.items[origIdx]).replace(/^\d+\.\s*/, "");
              const rowCls = isVerified ? (origIdx === pos ? "is-right-pos" : "is-wrong-pos") : "";
              return `
                <div class="kp-order-card ${rowCls}">
                  <div class="kp-order-card__left">
                    <span class="kp-grip">⋮⋮</span>
                    <span>${esc(label)}</span>
                  </div>
                  ${
                    !isVerified
                      ? `<div class="kp-order-btns">
                          <button type="button" class="kp-order-move" data-order-move="${exId}" data-pos="${pos}" data-dir="-1" ${pos === 0 ? "disabled" : ""}>↑</button>
                          <button type="button" class="kp-order-move" data-order-move="${exId}" data-pos="${pos}" data-dir="1" ${pos === displayOrder.length - 1 ? "disabled" : ""}>↓</button>
                        </div>`
                      : `<span>${origIdx === pos ? "✓" : `→ #${origIdx + 1}`}</span>`
                  }
                </div>`;
            })
            .join("")}
        </div>
        ${
          !isVerified
            ? `<button type="button" class="kp-btn-primary" data-order-verify="${exId}">${t("检查顺序", "Verify Order")}</button>`
            : `<div class="kp-explain-box">
                <strong>${allRight ? "✓ " + t("全序正确！", "Perfect Sequence!") : "✗ " + t("部分顺序错位：", "Order Mismatch:")}</strong>
                ${esc(L(obj.explanation))}
                <div style="margin-top:8px;"><button type="button" class="kp-btn-soft" data-reset-order="${exId}">${t("重新排序", "Retry")}</button></div>
              </div>`
        }
      </div>`;
  }

  /* 4. Matching Pairing Cards */
  function getMatchDraft(exId, count) {
    if (!state.matchDrafts[exId]) {
      const shuffledRight = Array.from({ length: count }, (_, i) => i);
      if (count === 4) shuffledRight.splice(0, 4, 2, 0, 3, 1);
      state.matchDrafts[exId] = { activeLeft: 0, pairs: {}, rightOrder: shuffledRight };
    }
    return state.matchDrafts[exId];
  }

  function renderMatchExercise(exId, obj) {
    const draft = getMatchDraft(exId, obj.pairs.length);
    const saved = state.quizAnswers[exId];
    const isVerified = saved && typeof saved === "object" && saved.verified;
    const pairsMap = isVerified ? saved.pairs : draft.pairs;
    const allCorrect = isVerified && obj.pairs.every((_, i) => pairsMap[i] === i);
    const usedRight = new Set(Object.values(pairsMap));

    return `
      <div class="kp-exercise-card kp-block" data-reader-block>
        <span class="kp-exercise-tag">${t("概念配对练习 · MATCHING", "CONCEPT PAIRING · MATCHING")}</span>
        <h3>${esc(L(obj.title))}</h3>
        <p style="font-size:0.8rem;color:var(--kp-ink-muted);margin:-6px 0 12px;">
          ${t("先点左侧行（或右侧虚线框）选中要配对的概念，再点击下方对应的定义词条。", "Click a row slot below, then click its matching definition chip.")}
        </p>
        <div class="kp-match-rows">
          ${obj.pairs
            .map((p, lIdx) => {
              const rIdx = pairsMap[lIdx];
              const assignedText = typeof rIdx === "number" ? L(obj.pairs[rIdx].right) : t("点击选择右侧定义…", "Select matching definition…");
              const rowCls = isVerified ? (rIdx === lIdx ? "is-matched" : "is-mismatch") : "";
              const slotCls = !isVerified && draft.activeLeft === lIdx ? "is-active-slot" : "";
              return `
                <div class="kp-match-row ${rowCls}">
                  <strong>${lIdx + 1}. ${esc(L(p.left))}</strong>
                  <span style="color:var(--kp-ink-muted);">→</span>
                  <button type="button" class="kp-match-slot ${slotCls}" data-match-slot="${exId}" data-left-idx="${lIdx}" ${isVerified ? "disabled" : ""}>
                    ${esc(assignedText)}
                  </button>
                </div>`;
            })
            .join("")}
        </div>
        ${
          !isVerified
            ? `<div class="kp-chip-bank" style="margin-bottom:12px;">
                ${draft.rightOrder
                  .map((rIdx) => {
                    const isUsed = usedRight.has(rIdx);
                    return `
                      <button type="button" class="kp-word-chip" data-match-chip="${exId}" data-right-idx="${rIdx}" ${isUsed ? 'style="opacity:0.45;"' : ""}>
                        ${esc(L(obj.pairs[rIdx].right))}
                      </button>`;
                  })
                  .join("")}
              </div>
              <button type="button" class="kp-btn-primary" data-match-verify="${exId}" ${Object.keys(pairsMap).length < obj.pairs.length ? "disabled style='opacity:0.5;'" : ""}>
                ${t("校验配对结果", "Verify Pairs")}
              </button>`
            : `<div class="kp-explain-box">
                <strong>${allCorrect ? "✓ " + t("全部配对正确！", "All Matched!") : "✗ " + t("有误配项：", "Some Mismatches:")}</strong>
                ${esc(L(obj.explanation))}
                <div style="margin-top:8px;"><button type="button" class="kp-btn-soft" data-reset-match="${exId}">${t("重新配对", "Retry")}</button></div>
              </div>`
        }
      </div>`;
  }

  /* 5. Feynman Reflection Panel */
  function renderFeynmanPanel(st) {
    const note = state.notes[st.id] || { text: "", confidence: "" };
    return `
      <div class="feynman-panel kp-block" data-reader-block>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="kp-course-tag" style="margin:0;">${t("费曼输出检验 · FEYNMAN NOTE", "FEYNMAN REFLECTION · EXPLAIN BACK")}</span>
          <button type="button" class="kp-btn-soft" data-toggle-guide="${st.id}">${t("查看参考费曼表达", "Show Reference Answer")}</button>
        </div>
        <p style="font-weight:700;margin:0 0 10px;">${esc(L(st.feynman.prompt))}</p>
        <div id="feynman-guide-${st.id}" class="kp-design-loop" hidden style="margin-bottom:10px;">
          ${esc(L(st.feynman.guide))}
        </div>
        <textarea class="feynman-textarea" data-feynman-input="${st.id}" placeholder="${t("用大白话向一位后端工程师解释本讲的核心机制（自动保存至本地笔记库）...", "Explain this stage cleanly to a fellow Senior SWE (auto-saved locally)...")}">${esc(note.text || "")}</textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px;">
          <div class="confidence-pills">
            <button type="button" class="confidence-pill ${note.confidence === "shaky" ? "is-active" : ""}" data-conf-stage="${st.id}" data-conf="shaky">${t("⚠ 还不够透彻", "⚠ Shaky")}</button>
            <button type="button" class="confidence-pill ${note.confidence === "clear" ? "is-active" : ""}" data-conf-stage="${st.id}" data-conf="clear">${t("✓ 讲明白了", "✓ Clear")}</button>
            <button type="button" class="confidence-pill ${note.confidence === "mastered" ? "is-active" : ""}" data-conf-stage="${st.id}" data-conf="mastered">${t("★ 彻底吃透", "★ Mastered")}</button>
          </div>
          <span class="kp-toc-meta" id="feynman-status-${st.id}">${note.updatedAt ? t("已自动保存", "Saved") : ""}</span>
        </div>
      </div>`;
  }

  /* -------------------- Chapter Content Builders -------------------- */
  function renderIntroChapter() {
    const m = KP.introModule;
    const calHtml = m.calibration
      .map((c) => {
        const chosen = state.quizAnswers[c.id];
        return `
          <div class="kp-exercise-card kp-block" data-reader-block>
            <span class="kp-exercise-tag">${t("背景校准 · UNGRADED", "CALIBRATION · UNGRADED")}</span>
            <h3>${esc(L(c.question))}</h3>
            <div class="kp-mcq-list">
              ${L(c.options)
                .map(
                  (opt, idx) => `
                <button type="button" class="kp-mcq-opt ${chosen === idx ? "is-correct" : ""}" data-cal-id="${c.id}" data-opt-idx="${idx}">
                  <span class="kp-mcq-num">${idx + 1}</span>
                  <span>${esc(opt)}</span>
                </button>`
                )
                .join("")}
            </div>
          </div>`;
      })
      .join("");

    const warmHtml = m.warmups
      .map((w, idx) => {
        if (w.type === "cloze") return renderClozeExercise(w.id, w);
        return renderMcqExercise(w, t(`课前热身 #${idx + 1} · DIAGNOSTIC`, `WARM-UP #${idx + 1} · DIAGNOSTIC`), false);
      })
      .join("");

    return `
      <div class="kp-block" data-reader-block>
        <span class="kp-course-tag">CHAPTER 00 · ${t("开始学习", "START HERE")}</span>
        <h1 style="margin:6px 0 12px;font-size:1.75rem;line-height:1.25;">${esc(L(m.title))}</h1>
        <h2>${esc(L(m.hook.heading))}</h2>
        <p>${esc(L(m.hook.body))}</p>
        ${renderBlockFoot("intro-hook", L(m.hook.heading) + ". " + L(m.hook.body), [{ label: "QuantMemo Route 03: Switching From Software" }])}
      </div>

      <div class="kp-block" data-reader-block>
        <h2>${t("本讲内容与全课主线故事", "Syllabus & Running Institutional Case")}</h2>
        <ul class="kp-bullet-list">
          ${L(m.roadmapBullets).map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
        <div class="kp-case-box">
          <div class="kp-case-box__kicker">${t("贯穿全课的 $10M 实战主线", "RUNNING ANCHOR TASK ($10M TRADE)")}</div>
          <p style="margin:0;">${esc(L(m.runningAnchor))}</p>
        </div>
        ${renderBlockFoot("intro-map", L(m.runningAnchor), [{ label: "KnowPi Lecture Blueprint (4 Phases, 16 Stages)" }])}
      </div>

      ${calHtml}

      <div class="kp-block" data-reader-block>
        <h2>${t("先做几道热身题", "Diagnostic Warm-Ups")}</h2>
        <p style="color:var(--kp-ink-sec);">${t("先按自己的软件工程直觉作答——就算猜错也没关系，后面的微课会逐一揭晓市场物理规律。", "Answer intuitively first—mistakes expose the exact mental shifts upcoming chapters teach.")}</p>
      </div>
      ${warmHtml}
    `;
  }

  function renderStageChapter(st) {
    const lesson = KP.stageLessons[st.id];
    const startTopics = st.topics.filter((x) => x.startHere);
    const srcChips = startTopics.slice(0, 6).map((x) => ({
      topicId: x.id,
      label: state.lang === "en" ? x.en : `${x.zh} (${x.en})`
    }));

    const mcqs = QUIZZES.questions.filter((q) => q.stageId === st.id);
    const inlineMcq1 = mcqs[0] ? renderMcqExercise(mcqs[0], t("即时自测 #1 · FOUNDATIONAL", "QUICK CHECK #1 · FOUNDATIONAL"), false) : "";
    const inlineMcq2 = mcqs[1] ? renderMcqExercise(mcqs[1], t("即时自测 #2 · CORE", "QUICK CHECK #2 · CORE"), false) : "";
    const inlineMcq3 = mcqs[2] ? renderMcqExercise(mcqs[2], t("进阶排错 #3 · ADVANCED", "DIAGNOSTIC #3 · ADVANCED"), false) : "";

    const tblHeaders = L(lesson.comparisonTable.headers);
    const tblRows = lesson.comparisonTable.rows
      .map((r) => `<tr>${L(r).map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
      .join("");

    return `
      <!-- Block 1: Hook & Thesis -->
      <div class="kp-block" data-reader-block>
        <span class="kp-course-tag">STAGE ${st.num < 10 ? "0" + st.num : st.num} · ${st.topics.length} ${t("篇 QuantMemo 主题", "QuantMemo Topics")}</span>
        <h1 style="margin:6px 0 8px;font-size:1.72rem;line-height:1.25;">${esc(L(st.title))}</h1>
        <p style="font-size:1.03rem;font-weight:650;color:var(--kp-ink);">${esc(L(st.thesis))}</p>
        <div class="kp-case-box">
          <div class="kp-case-box__kicker">${t("贯穿案例：$10M 机构交易现场", "RUNNING CASE: $10M INSTITUTIONAL TRADE")}</div>
          <p style="margin:0;">${esc(L(lesson.runningCase))}</p>
        </div>
        ${renderBlockFoot(`${st.id}-b1`, L(st.thesis) + " " + L(lesson.runningCase), srcChips)}
      </div>

      <!-- Block 2: Senior SWE Mental Model Bridge -->
      <div class="kp-block" data-reader-block>
        <h2>${esc(L(st.sweAnalogy.headline))}</h2>
        <div class="kp-swe-box">
          <p style="margin:0 0 8px;">${esc(L(st.sweAnalogy.body))}</p>
          <a href="ddia.html" class="bridge-link">${esc(L(st.sweAnalogy.ddiaLink))} ↗</a>
        </div>
        ${renderBlockFoot(`${st.id}-b2`, L(st.sweAnalogy.headline) + " " + L(st.sweAnalogy.body), [{ label: L(st.sweAnalogy.ddiaLink) }])}
      </div>

      <!-- Block 3: Cobalt-Blue Architecture Diagram -->
      <div class="kp-block" data-reader-block>
        <h2>${esc(L(st.diagramTitle))}</h2>
        <div class="kp-diagram-thesis">${esc(L(st.diagramCaption))}</div>
        <div class="kp-diagram-frame">${DIAGRAMS.render(st.diagramKey, state.lang)}</div>
        <div class="kp-diagram-bar">
          <span class="kp-toc-meta">KnowPi Vector Diagram · ${esc(st.id.toUpperCase())}</span>
          <button type="button" class="kp-btn-soft" data-diagram-key="${st.diagramKey}" data-diagram-title="${esc(L(st.diagramTitle))}" data-diagram-caption="${esc(L(st.diagramCaption))}">
            ${t("放大查看", "Zoom Diagram")}
          </button>
        </div>
        ${renderBlockFoot(`${st.id}-b3`, L(st.diagramCaption), srcChips.slice(0, 3))}
      </div>

      <!-- Block 4: Core Math Formula + Epistemic Boundary -->
      <div class="kp-block" data-reader-block>
        <h2>${esc(L(lesson.mathBlock.label))}</h2>
        <div class="kp-math-card">
          <div class="kp-math-expr">${esc(lesson.mathBlock.expr)}</div>
        </div>
        <div class="kp-boundary-note">
          <strong>${t("边界条件与失效警告：", "Epistemic Boundary:")}</strong> ${esc(L(lesson.mathBlock.boundary))}
        </div>
        ${renderBlockFoot(`${st.id}-b4`, L(lesson.mathBlock.label) + ". " + L(lesson.mathBlock.boundary), srcChips.slice(2, 5))}
      </div>

      <!-- Inline Check 1 -->
      ${inlineMcq1}

      <!-- Block 5: 4 Deep Concepts + Beige-Header Comparison Table -->
      <div class="kp-block" data-reader-block>
        <h2>${t("核心机制逐层拆解", "Core Mechanics Breakdown")}</h2>
        <div class="concepts-grid" style="margin-bottom:18px;">
          ${st.concepts
            .map(
              (c) => `
            <div class="concept-card" style="background:var(--kp-card);border-color:var(--kp-border);">
              <div class="concept-card__label">${esc(c.label)}</div>
              <h4>${esc(L(c.title))}</h4>
              <p>${esc(L(c.desc))}</p>
              <div class="concept-swe-note"><strong>SWE / Math:</strong> ${esc(L(c.sweNote))}</div>
            </div>`
            )
            .join("")}
        </div>

        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead><tr>${tblHeaders.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${tblRows}</tbody>
          </table>
        </div>
        <p class="kp-table-caption">${esc(L(lesson.comparisonTable.caption))}</p>
        ${renderBlockFoot(`${st.id}-b5`, st.concepts.map((c) => L(c.title) + ": " + L(c.desc)).join(" "), srcChips)}
      </div>

      <!-- Inline Cloze -->
      ${renderClozeExercise(`${st.id}-cloze`, lesson.cloze)}

      <!-- Inline Check 2 -->
      ${inlineMcq2}

      <!-- Block 6: Senior SWE Gotchas -->
      <div class="kp-block" data-reader-block>
        <h2>${t("Senior SWE 最容易踩的生产级陷阱", "Classic Senior SWE Gotchas")}</h2>
        <div class="kp-boundary-note" style="margin-top:0;">
          ${st.gotchas
            .map(
              (g, i) => `
            <div style="${i > 0 ? "margin-top:12px;padding-top:10px;border-top:1px dashed rgba(194,120,3,0.28);" : ""}">
              <strong>⚠ ${esc(L(g.title))}</strong>
              <div style="margin-top:3px;">${esc(L(g.desc))}</div>
            </div>`
            )
            .join("")}
        </div>
        ${renderBlockFoot(`${st.id}-b6`, st.gotchas.map((g) => L(g.title) + ". " + L(g.desc)).join(" "), [{ label: `${st.topics.length} Route 03 Topics` }])}
      </div>

      <!-- Inline Ordering or Matching Drill -->
      ${lesson.interactive.type === "order" ? renderOrderExercise(`${st.id}-inter`, lesson.interactive) : renderMatchExercise(`${st.id}-inter`, lesson.interactive)}

      <!-- Inline Check 3 -->
      ${inlineMcq3}

      <!-- Block 7: Stage Start-Here Checkpoints Quick Flagging -->
      <div class="kp-block" data-reader-block>
        <h3>${t(`本讲必读检查点 (${startTopics.length} Start Here · 一键插旗)`, `Stage Checkpoints (${startTopics.length} Start Here · Plant Flags)`)}</h3>
        <div class="topic-list">
          ${startTopics
            .map((tp, idx) => {
              const isFlagged = state.flags.has(tp.id);
              return `
                <div class="topic-row ${isFlagged ? "is-flagged" : ""}">
                  <div class="topic-row__main">
                    <div class="topic-row__top">
                      <span class="topic-idx">${idx + 1}.</span>
                      <span class="topic-title">${esc(state.lang === "en" ? tp.en : tp.zh)}</span>
                      <span class="tier-badge tier-badge--${tp.tier.toLowerCase()}">${esc(tp.tier)}</span>
                    </div>
                    <div class="topic-sub">${esc(state.lang === "en" ? tp.zh : tp.en)}</div>
                    ${tp.gloss ? `<div class="topic-gloss">${esc(L(tp.gloss))}</div>` : ""}
                  </div>
                  <button type="button" class="flag-btn ${isFlagged ? "is-flagged" : ""}" data-flag-tid="${tp.id}">
                    ${isFlagged ? "✓ " + t("已插旗", "Flagged") : "⚑ " + t("插旗", "Flag")}
                  </button>
                </div>`;
            })
            .join("")}
        </div>
      </div>

      <!-- Block 8: Feynman Reflection Note -->
      ${renderFeynmanPanel(st)}
    `;
  }

  function renderCapstoneChapter() {
    const cap = KP.capstoneModule;
    const headers = L(cap.layersTable.headers);
    const rows = cap.layersTable.rows.map((r) => `<tr>${L(r).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");

    return `
      <div class="kp-block" data-reader-block>
        <span class="kp-course-tag">CAPSTONE · ${t("三层系统架构设计", "SYSTEM / EXECUTION / RISK DESIGN")}</span>
        <h1 style="margin:6px 0 12px;font-size:1.72rem;line-height:1.25;">${esc(L(cap.title))}</h1>
        <p>${esc(L(cap.intro))}</p>
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <p class="kp-table-caption">${esc(L(cap.layersTable.caption))}</p>
        ${renderBlockFoot("cap-b1", L(cap.intro), [{ label: "KnowPi Ch10 Blueprint: 3-Layer Synthesis" }])}
      </div>

      <div class="kp-block" data-reader-block>
        <h2>${esc(L(cap.designPrompt.title))}</h2>
        <p>${esc(L(cap.designPrompt.prompt))}</p>
        <div class="kp-design-loop">
          <strong>${t("参考闭环：", "Reference Loop:")}</strong> ${esc(L(cap.designPrompt.referenceLoop))}
        </div>
        ${renderBlockFoot("cap-b2", L(cap.designPrompt.prompt) + " " + L(cap.designPrompt.referenceLoop), [{ label: "$10M Multi-Strategy Case" }])}
      </div>

      ${renderOrderExercise(cap.orderDrill.id, cap.orderDrill)}
      ${renderMatchExercise(cap.matchDrill.id, cap.matchDrill)}
      ${renderMcqExercise(cap.finalMcq, t("架构终极决策 · CAPSTONE CHECK", "FINAL ARCHITECTURE CHECK"), false)}
    `;
  }

  function renderCheckpointChapter(chId) {
    const phaseMap = { chk1: "phase1", chk2: "phase2", chk3: "phase3", chk4: "phase4" };
    const phaseId = phaseMap[chId];
    const phaseSum = QUIZZES.phaseSummaries.find((p) => p.id === phaseId);
    const phaseStages = DATA.stages.filter((s) => s.phase === phaseId);

    if (chId === "chk4") {
      // Final Assessment: 16-Question Mock Exam + Phase IV Synthesis + 10-Row Decision Matrix
      if (!state.mockExam) {
        const qIds = DATA.stages.map((st) => {
          const qs = QUIZZES.questions.filter((q) => q.stageId === st.id);
          return qs[Math.floor(Math.random() * qs.length)].id;
        });
        state.mockExam = { qIds, answers: {}, submitted: false };
      }

      const mockQs = state.mockExam.qIds.map((id) => QUIZZES.questions.find((q) => q.id === id)).filter(Boolean);
      const answeredCount = Object.keys(state.mockExam.answers).length;
      const correctCount = mockQs.filter((q) => state.mockExam.answers[q.id] === q.answer).length;

      return `
        <div class="kp-block" data-reader-block>
          <span class="kp-course-tag">FINAL ASSESSMENT · ${t("全路径 16 阶段模拟考", "16-STAGE COMPREHENSIVE EXAM")}</span>
          <h1 style="margin:6px 0 10px;font-size:1.72rem;">${t("综合测验与量化工程决策矩阵", "Final Assessment & Quant Trade-Off Matrix")}</h1>
          <p>${esc(L(phaseSum.synthesis))}</p>
        </div>

        <div class="kp-exercise-card kp-block" data-reader-block>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <span class="kp-exercise-tag">${t("每个阶段抽 1 题 · 共 16 题", "1 QUESTION PER STAGE · 16 TOTAL")}</span>
              <h2 style="margin:4px 0 0;">${t("全路径摸底模拟考", "Full-Route Mock Exam")}</h2>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="kp-btn-soft" id="regenMockBtn">${t("换一套随机卷", "New Random Exam")}</button>
              ${!state.mockExam.submitted ? `<button type="button" class="kp-btn-primary" id="submitMockBtn">${t(`交卷评分 (${answeredCount}/16)`, `Submit (${answeredCount}/16)`)}</button>` : ""}
            </div>
          </div>
          ${
            state.mockExam.submitted
              ? `<div class="kp-design-loop" style="margin-bottom:14px;">
                  <strong>${t(`模拟考得分：${correctCount} / ${mockQs.length} (${Math.round((correctCount / mockQs.length) * 100)}%)`, `Score: ${correctCount} / ${mockQs.length} (${Math.round((correctCount / mockQs.length) * 100)}%)`)}</strong>
                </div>`
              : ""
          }
          ${mockQs.map((q, idx) => renderMcqExercise(q, `${q.stageId.toUpperCase()} · #${idx + 1}`, true)).join("")}
        </div>

        <div class="kp-block" data-reader-block>
          <h2>${t("10 大量化工程核心权衡决策矩阵", "10-Scenario Quant Engineering Decision Matrix")}</h2>
          <div class="kp-table-wrap">
            <table class="kp-table">
              <thead><tr><th>${t("场景", "Scenario")}</th><th>${t("工程首选方案", "Recommended Choice")}</th><th>${t("核心权衡", "Trade-Off")}</th></tr></thead>
              <tbody>
                ${QUIZZES.decisionMatrix
                  .map(
                    (row) => `
                  <tr>
                    <td><strong>${esc(L(row.scenario))}</strong></td>
                    <td>${esc(L(row.choice))}</td>
                    <td>${esc(L(row.tradeoff))}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // Checkpoints I, II, III: Phase Synthesis + Stage Review Drills (Advanced MCQs + Cloze + Order/Match)
    const advMcqs = phaseStages.map((st) => QUIZZES.questions.find((q) => q.stageId === st.id && q.level === "advanced")).filter(Boolean);
    const interDrills = phaseStages
      .slice(0, 2)
      .map((st) => {
        const lsn = KP.stageLessons[st.id];
        return lsn.interactive.type === "order"
          ? renderOrderExercise(`${chId}-${st.id}-ord`, lsn.interactive)
          : renderMatchExercise(`${chId}-${st.id}-mat`, lsn.interactive);
      })
      .join("");

    return `
      <div class="kp-block" data-reader-block>
        <span class="kp-course-tag">${esc(chId.toUpperCase())} · ${t("阶段检验", "PHASE CHECKPOINT")}</span>
        <h1 style="margin:6px 0 10px;font-size:1.72rem;">${esc(L(phaseSum.title))}</h1>
        <div class="kp-case-box">
          <div class="kp-case-box__kicker">${t("本篇核心之问", "CORE QUESTION")}</div>
          <p style="margin:0 0 8px;font-weight:700;">${esc(L(phaseSum.coreQuestion))}</p>
          <p style="margin:0;">${esc(L(phaseSum.synthesis))}</p>
        </div>
        ${renderBlockFoot(`${chId}-sum`, L(phaseSum.synthesis), [{ label: L(phaseSum.keyLinks) }])}
      </div>

      ${advMcqs.map((q) => renderMcqExercise(q, `${q.stageId.toUpperCase()} · ${t("高阶检验", "ADVANCED CHECK")}`, false)).join("")}
      ${interDrills}
    `;
  }

  /* -------------------- Reader Lifecycle -------------------- */
  function openReader(chId) {
    stopSpeech();
    state.activeChapterId = chId;
    els.overviewShell.hidden = true;
    els.readerView.hidden = false;
    renderReader(chId);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeReader() {
    stopSpeech();
    state.activeChapterId = null;
    els.readerView.hidden = true;
    els.overviewShell.hidden = false;
    renderActiveOverviewTab();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderReader(chId) {
    const chIdx = CHAPTERS.findIndex((c) => c.id === chId);
    const ch = CHAPTERS[chIdx];
    if (!ch) return;

    let bodyHtml = "";
    if (ch.kind === "intro") bodyHtml = renderIntroChapter();
    else if (ch.kind === "stage") bodyHtml = renderStageChapter(ch.stage);
    else if (ch.kind === "capstone") bodyHtml = renderCapstoneChapter();
    else bodyHtml = renderCheckpointChapter(ch.id);

    const prevCh = chIdx > 0 ? CHAPTERS[chIdx - 1] : null;
    const nextCh = chIdx < CHAPTERS.length - 1 ? CHAPTERS[chIdx + 1] : null;
    const isDone = state.completed.has(ch.id);

    const footerNav = `
      <div class="kp-reader-footer">
        ${prevCh ? `<button type="button" class="kp-btn-soft" data-open-ch="${prevCh.id}">← ${esc(L(prevCh.title))}</button>` : `<span></span>`}
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="kp-btn-soft" data-toggle-complete="${ch.id}">
            ${isDone ? "✓ " + t("已完成本节", "Completed") : t("标记完成", "Mark Complete")}
          </button>
          ${nextCh ? `<button type="button" class="kp-btn-primary" data-complete-and-next="${ch.id}" data-next-id="${nextCh.id}">${t("完成并进入下一讲 →", "Complete & Next →")}</button>` : `<button type="button" class="kp-btn-primary" id="finishReturnBtn">${t("完成全部课程 · 返回目录", "Finish & Return to Overview")}</button>`}
        </div>
      </div>`;

    els.readerStream.innerHTML = bodyHtml + footerNav;
    updateReaderProgress();
  }

  function updateReaderProgress() {
    if (!state.activeChapterId) return;
    const ch = CHAPTERS.find((c) => c.id === state.activeChapterId);
    const blocks = Array.from(els.readerStream.querySelectorAll("[data-reader-block]"));
    const total = Math.max(1, blocks.length);
    let current = 1;
    const midY = window.scrollY + window.innerHeight * 0.35;
    blocks.forEach((b, idx) => {
      if (b.offsetTop <= midY) current = idx + 1;
    });
    if (els.readerTitle && ch) {
      els.readerTitle.textContent = `${L(ch.title)} · ${current}/${total}`;
    }
    if (els.readerProgressFill) {
      els.readerProgressFill.style.width = `${Math.round((current / total) * 100)}%`;
    }
  }

  /* -------------------- Lightbox -------------------- */
  function openLightbox(key, title, caption) {
    state.zoomScale = 1;
    els.lightboxEyebrow.textContent = t("KnowPi 矢量架构图", "KnowPi Vector Diagram");
    els.lightboxTitle.textContent = title || "Diagram";
    els.lightboxCaption.textContent = caption || "";
    els.lightboxSvgWrap.innerHTML = DIAGRAMS.render(key, state.lang);
    els.lightboxSvgWrap.style.transform = "scale(1)";
    els.zoomLevel.textContent = "100%";
    els.lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  /* -------------------- Global Delegated Events -------------------- */
  function initEvents() {
    document.addEventListener("click", (e) => {
      const target = e.target;

      // Language buttons
      const langBtn = target.closest("[data-lang-btn]");
      if (langBtn) {
        applyLang(langBtn.getAttribute("data-lang-btn"));
        return;
      }

      // Rail tabs
      const railBtn = target.closest("[data-rail-tab]");
      if (railBtn) {
        state.activeRailTab = railBtn.getAttribute("data-rail-tab");
        renderActiveOverviewTab();
        return;
      }

      const jumpRail = target.closest("[data-jump-rail]");
      if (jumpRail) {
        state.activeRailTab = jumpRail.getAttribute("data-jump-rail");
        renderActiveOverviewTab();
        return;
      }

      // Open Chapter Reader
      const openChBtn = target.closest("[data-open-ch]");
      if (openChBtn) {
        openReader(openChBtn.getAttribute("data-open-ch"));
        return;
      }

      // Panorama clickable node
      const panoNode = target.closest(".pano-node");
      if (panoNode) {
        const jId = panoNode.getAttribute("data-jump");
        if (jId) openReader(jId);
        return;
      }

      // Toggle Panorama in Learn tab
      if (target.closest("#togglePanoBtn")) {
        state.showPanorama = !state.showPanorama;
        renderLearnTab();
        return;
      }

      // Gear popover & reset
      if (target.closest("#gearBtn")) {
        const pop = document.getElementById("gearPopover");
        if (pop) pop.hidden = !pop.hidden;
        return;
      }
      if (target.closest("#resetProgressBtn")) {
        state.completed.clear();
        state.flags.clear();
        state.quizAnswers = {};
        state.streak = 0;
        saveJSON(KEY_COMPLETED, []);
        saveJSON(KEY_FLAGS, []);
        saveJSON(KEY_QUIZ, {});
        try { localStorage.setItem(KEY_STREAK, "0"); } catch (err) {}
        syncStreakUI();
        renderLearnTab();
        return;
      }

      // Complete / Complete & Next
      const compNext = target.closest("[data-complete-and-next]");
      if (compNext) {
        const curId = compNext.getAttribute("data-complete-and-next");
        const nxtId = compNext.getAttribute("data-next-id");
        if (!state.completed.has(curId)) bumpStreak(5);
        state.completed.add(curId);
        saveJSON(KEY_COMPLETED, Array.from(state.completed));
        openReader(nxtId);
        return;
      }
      const toggleComp = target.closest("[data-toggle-complete]");
      if (toggleComp) {
        const cid = toggleComp.getAttribute("data-toggle-complete");
        if (state.completed.has(cid)) state.completed.delete(cid);
        else { state.completed.add(cid); bumpStreak(5); }
        saveJSON(KEY_COMPLETED, Array.from(state.completed));
        renderReader(cid);
        return;
      }
      if (target.closest("#finishReturnBtn")) {
        if (state.activeChapterId && !state.completed.has(state.activeChapterId)) {
          state.completed.add(state.activeChapterId);
          bumpStreak(10);
          saveJSON(KEY_COMPLETED, Array.from(state.completed));
        }
        closeReader();
        return;
      }

      // Block Footer: ▶ Sources Drawer
      const srcToggle = target.closest("[data-toggle-src]");
      if (srcToggle) {
        const id = srcToggle.getAttribute("data-toggle-src");
        const drawer = document.getElementById(`src-${id}`);
        if (drawer) {
          drawer.hidden = !drawer.hidden;
          srcToggle.setAttribute("aria-expanded", String(!drawer.hidden));
          srcToggle.querySelector("span").textContent = drawer.hidden ? "▶" : "▼";
        }
        return;
      }

      // Block Footer: 收听 TTS
      const ttsBtn = target.closest("[data-tts-id]");
      if (ttsBtn) {
        toggleSpeech(ttsBtn.getAttribute("data-tts-id"), ttsBtn.getAttribute("data-tts-text"), ttsBtn);
        return;
      }

      // Topic Plant Flag
      const flagBtn = target.closest("[data-flag-tid]");
      if (flagBtn) {
        const tid = flagBtn.getAttribute("data-flag-tid");
        if (state.flags.has(tid)) state.flags.delete(tid);
        else { state.flags.add(tid); bumpStreak(1); }
        saveJSON(KEY_FLAGS, Array.from(state.flags));
        if (state.activeChapterId) {
          flagBtn.classList.toggle("is-flagged", state.flags.has(tid));
          flagBtn.textContent = state.flags.has(tid) ? "✓ " + t("已插旗", "Flagged") : "⚑ " + t("插旗", "Flag");
          const row = flagBtn.closest(".topic-row");
          if (row) row.classList.toggle("is-flagged", state.flags.has(tid));
        } else {
          renderActiveOverviewTab();
        }
        return;
      }

      // Roadmap filter pills
      const rFilter = target.closest("[data-roadmap-filter]");
      if (rFilter) {
        state.roadmapFilter = rFilter.getAttribute("data-roadmap-filter");
        renderRoadmapTab();
        return;
      }

      // Calibration ungraded radio
      const calBtn = target.closest("[data-cal-id]");
      if (calBtn) {
        const cid = calBtn.getAttribute("data-cal-id");
        state.quizAnswers[cid] = Number(calBtn.getAttribute("data-opt-idx"));
        saveJSON(KEY_QUIZ, state.quizAnswers);
        renderReader(state.activeChapterId);
        return;
      }

      // Inline MCQ
      const mcqBtn = target.closest("[data-mcq-id]");
      if (mcqBtn) {
        const qid = mcqBtn.getAttribute("data-mcq-id");
        const optIdx = Number(mcqBtn.getAttribute("data-opt-idx"));
        const ans = Number(mcqBtn.getAttribute("data-mcq-ans"));
        state.quizAnswers[qid] = optIdx;
        if (optIdx === ans) bumpStreak(2);
        saveJSON(KEY_QUIZ, state.quizAnswers);
        renderReader(state.activeChapterId);
        return;
      }

      // Mock Exam Option
      const mockOpt = target.closest("[data-mock-qid]");
      if (mockOpt && state.mockExam && !state.mockExam.submitted) {
        state.mockExam.answers[mockOpt.getAttribute("data-mock-qid")] = Number(mockOpt.getAttribute("data-opt-idx"));
        renderReader(state.activeChapterId);
        return;
      }
      if (target.closest("#submitMockBtn") && state.mockExam) {
        state.mockExam.submitted = true;
        bumpStreak(10);
        renderReader(state.activeChapterId);
        return;
      }
      if (target.closest("#regenMockBtn")) {
        state.mockExam = null;
        renderReader(state.activeChapterId);
        return;
      }

      // Cloze chip click
      const clozeBtn = target.closest("[data-cloze-id]");
      if (clozeBtn) {
        const cid = clozeBtn.getAttribute("data-cloze-id");
        const idx = Number(clozeBtn.getAttribute("data-cloze-idx"));
        const ans = Number(clozeBtn.getAttribute("data-cloze-ans"));
        state.quizAnswers[cid] = idx;
        if (idx === ans) bumpStreak(2);
        saveJSON(KEY_QUIZ, state.quizAnswers);
        renderReader(state.activeChapterId);
        return;
      }

      // Order moves & verify
      const moveBtn = target.closest("[data-order-move]");
      if (moveBtn) {
        const eid = moveBtn.getAttribute("data-order-move");
        const pos = Number(moveBtn.getAttribute("data-pos"));
        const dir = Number(moveBtn.getAttribute("data-dir"));
        const arr = state.orderDrafts[eid];
        if (arr && pos + dir >= 0 && pos + dir < arr.length) {
          const tmp = arr[pos];
          arr[pos] = arr[pos + dir];
          arr[pos + dir] = tmp;
          renderReader(state.activeChapterId);
        }
        return;
      }
      const verOrd = target.closest("[data-order-verify]");
      if (verOrd) {
        const eid = verOrd.getAttribute("data-order-verify");
        const arr = [...(state.orderDrafts[eid] || [])];
        state.quizAnswers[eid] = arr;
        if (arr.every((v, i) => v === i)) bumpStreak(3);
        saveJSON(KEY_QUIZ, state.quizAnswers);
        renderReader(state.activeChapterId);
        return;
      }
      const rstOrd = target.closest("[data-reset-order]");
      if (rstOrd) {
        const eid = rstOrd.getAttribute("data-reset-order");
        delete state.quizAnswers[eid];
        delete state.orderDrafts[eid];
        saveJSON(KEY_QUIZ, state.quizAnswers);
        renderReader(state.activeChapterId);
        return;
      }

      // Match slots, chips & verify
      const slotBtn = target.closest("[data-match-slot]");
      if (slotBtn) {
        const eid = slotBtn.getAttribute("data-match-slot");
        const lIdx = Number(slotBtn.getAttribute("data-left-idx"));
        if (state.matchDrafts[eid]) {
          state.matchDrafts[eid].activeLeft = lIdx;
          renderReader(state.activeChapterId);
        }
        return;
      }
      const chipMatch = target.closest("[data-match-chip]");
      if (chipMatch) {
        const eid = chipMatch.getAttribute("data-match-chip");
        const rIdx = Number(chipMatch.getAttribute("data-right-idx"));
        const d = state.matchDrafts[eid];
        if (d) {
          d.pairs[d.activeLeft] = rIdx;
          // Advance activeLeft to next unassigned slot
          const nextUnassigned = d.rightOrder.findIndex((_, i) => typeof d.pairs[i] !== "number");
          if (nextUnassigned >= 0) d.activeLeft = nextUnassigned;
          renderReader(state.activeChapterId);
        }
        return;
      }
      const verMatch = target.closest("[data-match-verify]");
      if (verMatch) {
        const eid = verMatch.getAttribute("data-match-verify");
        const d = state.matchDrafts[eid];
        if (d) {
          state.quizAnswers[eid] = { verified: true, pairs: { ...d.pairs } };
          if (Object.keys(d.pairs).every((k) => Number(k) === d.pairs[k])) bumpStreak(3);
          saveJSON(KEY_QUIZ, state.quizAnswers);
          renderReader(state.activeChapterId);
        }
        return;
      }
      const rstMatch = target.closest("[data-reset-match]");
      if (rstMatch) {
        const eid = rstMatch.getAttribute("data-reset-match");
        delete state.quizAnswers[eid];
        delete state.matchDrafts[eid];
        saveJSON(KEY_QUIZ, state.quizAnswers);
        renderReader(state.activeChapterId);
        return;
      }

      // Reset generic MCQ / Cloze
      const rstEx = target.closest("[data-reset-ex]");
      if (rstEx) {
        delete state.quizAnswers[rstEx.getAttribute("data-reset-ex")];
        saveJSON(KEY_QUIZ, state.quizAnswers);
        renderReader(state.activeChapterId);
        return;
      }

      // Feynman Guide Toggle & Confidence
      const guideBtn = target.closest("[data-toggle-guide]");
      if (guideBtn) {
        const sid = guideBtn.getAttribute("data-toggle-guide");
        const el = document.getElementById(`feynman-guide-${sid}`);
        if (el) el.hidden = !el.hidden;
        return;
      }
      const confBtn = target.closest("[data-conf-stage]");
      if (confBtn) {
        const sid = confBtn.getAttribute("data-conf-stage");
        const cur = state.notes[sid] || { text: "" };
        cur.confidence = confBtn.getAttribute("data-conf");
        cur.updatedAt = Date.now();
        state.notes[sid] = cur;
        saveJSON(KEY_NOTES, state.notes);
        renderReader(state.activeChapterId);
        return;
      }

      // Notes Tab Formatting Bar & Export
      const fontDelta = target.closest("[data-font-delta]");
      if (fontDelta) {
        state.notesFontSize = Math.min(24, Math.max(13, state.notesFontSize + Number(fontDelta.getAttribute("data-font-delta"))));
        const doc = document.getElementById("compiledNotesDoc");
        const lbl = document.getElementById("notesFontSizeLabel");
        if (doc) doc.style.fontSize = `${state.notesFontSize}px`;
        if (lbl) lbl.textContent = `${state.notesFontSize}px`;
        return;
      }
      const execBtn = target.closest("[data-exec]");
      if (execBtn) {
        const cmd = execBtn.getAttribute("data-exec");
        document.execCommand(cmd, false, cmd === "hiliteColor" ? "#FEF08A" : null);
        return;
      }
      if (target.closest("#exportNotesMdBtn")) {
        const md = DATA.stages
          .map((st) => {
            const n = state.notes[st.id];
            return `## Stage ${st.num}: ${L(st.title)}\n**Thesis:** ${L(st.thesis)}\n\n**Feynman Note:**\n${n?.text || "(none)"}\n`;
          })
          .join("\n---\n\n");
        const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "quant-feynman-notes.md";
        a.click();
        URL.revokeObjectURL(url);
        return;
      }

      // Zoom Diagram Lightbox
      const zoomBtn = target.closest("[data-diagram-key]");
      if (zoomBtn) {
        openLightbox(
          zoomBtn.getAttribute("data-diagram-key"),
          zoomBtn.getAttribute("data-diagram-title"),
          zoomBtn.getAttribute("data-diagram-caption")
        );
        return;
      }
    });

    // Live inputs (Feynman textarea, Roadmap search, Glossary search)
    document.addEventListener("input", (e) => {
      const target = e.target;
      if (target.matches("[data-feynman-input]")) {
        const sid = target.getAttribute("data-feynman-input");
        const cur = state.notes[sid] || { confidence: "" };
        cur.text = target.value;
        cur.updatedAt = Date.now();
        state.notes[sid] = cur;
        saveJSON(KEY_NOTES, state.notes);
        const stLbl = document.getElementById(`feynman-status-${sid}`);
        if (stLbl) stLbl.textContent = t("已自动保存", "Saved");
        return;
      }
      if (target.id === "roadmapSearchInput") {
        state.roadmapQuery = target.value;
        renderRoadmapTab();
        const inp = document.getElementById("roadmapSearchInput");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
        return;
      }
      if (target.id === "glossarySearchInput") {
        state.glossaryQuery = target.value;
        renderSourcesTab();
        const inp = document.getElementById("glossarySearchInput");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }
    });

    els.themeToggle.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    els.readerCloseBtn.addEventListener("click", closeReader);

    els.lightboxBackdrop.addEventListener("click", closeLightbox);
    els.lightboxClose.addEventListener("click", closeLightbox);
    els.zoomInBtn.addEventListener("click", () => {
      state.zoomScale = Math.min(2.2, +(state.zoomScale + 0.2).toFixed(2));
      els.lightboxSvgWrap.style.transform = `scale(${state.zoomScale})`;
      els.zoomLevel.textContent = `${Math.round(state.zoomScale * 100)}%`;
    });
    els.zoomOutBtn.addEventListener("click", () => {
      state.zoomScale = Math.max(0.6, +(state.zoomScale - 0.2).toFixed(2));
      els.lightboxSvgWrap.style.transform = `scale(${state.zoomScale})`;
      els.zoomLevel.textContent = `${Math.round(state.zoomScale * 100)}%`;
    });
    els.zoomResetBtn.addEventListener("click", () => {
      state.zoomScale = 1;
      els.lightboxSvgWrap.style.transform = "scale(1)";
      els.zoomLevel.textContent = "100%";
    });

    window.addEventListener("scroll", updateReaderProgress, { passive: true });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.lightbox.hidden) closeLightbox();
    });
  }

  function boot() {
    applyTheme(state.theme);
    syncStreakUI();
    initEvents();
    applyLang(state.lang);

    // Support direct ?stage=s01 or #s01 links from Hub
    const params = new URLSearchParams(window.location.search);
    const jumpStage = params.get("stage") || (window.location.hash ? window.location.hash.slice(1) : "");
    if (jumpStage && CHAPTERS.some((c) => c.id === jumpStage)) {
      openReader(jumpStage);
    }
  }

  boot();
})();
