/* ==========================================================================
   Senior Technical Interview Studio Controller (interview-app.js)
   Mirrors KnowPi 2-Mode UX: Overview (Learn / 60 Q&A Bank / Notes / Cheatsheet)
   + Fullscreen Interactive Reader (i00 Intro, i01-i12 Modules, ichk Mock)
   ========================================================================== */
(function () {
  "use strict";

  const P1 = window.INTERVIEW_DATA_P1;
  const P2 = window.INTERVIEW_DATA_P2;
  const DIAG = window.INTERVIEW_DIAGRAMS;

  const MODULES = [...P1.modules, ...P2.modules]; // i01..i12
  const CHAPTERS = [
    { id: "i00", kind: "intro", num: 0, title: P1.introModule.title, subtitle: P1.introModule.subtitle },
    ...MODULES.map((m) => ({ id: m.id, kind: "module", num: m.num, pillar: m.pillar, title: m.title, subtitle: m.subtitle, data: m })),
    {
      id: "ichk",
      kind: "mock",
      num: 13,
      title: { zh: "综合模拟面试 · 12 题随机大考", en: "Mock Technical Loop · 12 Random Questions" },
      subtitle: { zh: "从 i01–i12 每个模块抽取 1 道生产级场景追问题", en: "1 scenario probe drawn from every module i01–i12 with instant rubric" }
    }
  ];

  // Flatten all 60 Q&As with module metadata
  const ALL_QAS = MODULES.flatMap((m) =>
    (m.qaBank || []).map((q) => ({
      ...q,
      moduleId: m.id,
      moduleNum: m.num,
      pillar: m.pillar,
      moduleTitle: m.title
    }))
  );

  const KEYS = {
    lang: "studyhub_lang_v1",
    theme: "ddia2e_theme_v1",
    completed: "interview_completed_v1",
    streak: "interview_streak_v1",
    mastered: "interview_qa_mastered_v1",
    notes: "interview_notes_v1",
    quiz: "interview_quiz_answers_v1"
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  let state = {
    lang: localStorage.getItem(KEYS.lang) === "en" ? "en" : "zh",
    theme: localStorage.getItem(KEYS.theme) === "dark" ? "dark" : "light",
    activeTab: "learn",
    completed: loadJson(KEYS.completed, []),
    masteredQas: loadJson(KEYS.mastered, []),
    quizAnswers: loadJson(KEYS.quiz, {}),
    notes: localStorage.getItem(KEYS.notes) || "",
    qaCategory: "all",
    qaSearch: "",
    activeChapterId: null,
    mockIds: []
  };

  const t = (obj) => {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] ?? obj.zh ?? obj.en ?? "";
  };

  const ui = (zh, en) => (state.lang === "en" ? en : zh);

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function mdInline(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+?)`/g, "<code>$1</code>");
  }

  // ---------- Streak Management ----------
  function initStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const data = loadJson(KEYS.streak, { count: 1, lastDay: today });
    if (data.lastDay !== today) {
      const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      data.count = data.lastDay === yest ? (data.count || 0) + 1 : 1;
      data.lastDay = today;
      saveJson(KEYS.streak, data);
    }
    const el = document.getElementById("streakNum");
    if (el) el.textContent = String(data.count || 1);
  }

  // ---------- Theme & Language Sync ----------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem(KEYS.theme, state.theme);
    const icon = state.theme === "dark" ? "☀" : "☾";
    ["themeToggleBtn", "readerThemeBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = icon;
    });
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  }

  function applyLang() {
    localStorage.setItem(KEYS.lang, state.lang);
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    const toggleTxt = state.lang === "en" ? "中文" : "EN";
    ["langSwitchBtn", "readerLangBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = toggleTxt;
    });

    const map = {
      topBrandTitle: [ui("Senior 面试 Studio", "Senior Interview Studio")],
      navHub: [ui("总览 Hub", "Hub")],
      navQuant: [ui("Quant 量化", "Quant")],
      navInterview: [ui("技术面试", "Interview")],
      navSysDesign: [ui("系统设计", "SysDesign")],
      navDdia: ["DDIA 2e"],
      railLearnLbl: [ui("学习", "Learn")],
      railBankLbl: [ui("60题库", "60 Q&As")],
      railNotesLbl: [ui("笔记", "Notes")],
      railSheetLbl: [ui("速查", "Sheet")],
      heroKicker: ["JAVA · PYTHON · KOTLIN · DSA · K8S/AWS · MIDDLEWARE"],
      heroTitle: [ui("Senior SWE 高频面试精讲与三语工程实战", "Senior SWE Technical Interview Studio")],
      heroSub: [
        ui(
          "融合 office-ratio 知识库与 2025–2026 大厂后端高频真题：覆盖 Java 21 / Python Asyncio / Kotlin 协程、核心数据结构与 J1–J5 工程编码、Kubernetes & AWS EKS，以及 PG / Redis / Kafka / ES / gRPC。",
          "Grounded in the office-ratio KB & 2025–2026 Senior backend loops: Java 21 / Python Asyncio / Kotlin Coroutines, DSA & J1–J5 coding labs, Kubernetes & AWS EKS, and PG / Redis / Kafka / ES / gRPC."
        )
      ],
      panoHeading: [ui("四支柱 12 模块知识图谱（点击模块直达）", "4-Pillar · 12-Module Knowledge Map (Click any node)")],
      zoomPanoramaBtn: [ui("🔍 放大全景", "🔍 Zoom Map")],
      tocHeading: [ui("学习路线 · 14 个交互章节", "Roadmap · 14 Interactive Chapters")],
      bankHeading: [ui("60 道 Senior 高频追问与反问拆解题库", "60 High-Frequency Senior Interview Q&As")],
      bankSub: [ui("按主题支柱或技术关键词检索，标记已掌握状态，或一键沉淀至个人面试笔记", "Filter by pillar or keyword, track mastery, and export key answers to your Markdown notes")],
      notesHeading: [ui("个人面试复盘笔记 (Markdown)", "Personal Interview Prep Notes (Markdown)")],
      notesSub: [ui("在课程学习或题库中点击「✍️ 收入笔记」即可自动追加，随时编辑导出", "Click 'Add to Notes' anywhere in lessons or Q&As to append snippets and export Markdown")],
      seedNotesBtn: [ui("✨ 自动生成高频提纲", "✨ Seed High-Freq Outline")],
      exportNotesBtn: [ui("⬇ 导出 interview-prep-notes.md", "⬇ Export interview-prep-notes.md")],
      sheetHeading: [ui("考前 5 分钟速查表 (20 条黄金工程准绳)", "5-Minute Pre-Interview Cheatsheet (20 Golden Rules)")],
      sheetSub: [ui("复杂度结论、K8s/PG 命令、Redis 防线与 Kafka 契约一页掌握，点击条目直达对应课程", "Complexity bounds, K8s/PG commands, Redis guards & Kafka contracts at a glance — click any card to open its lesson")],
      prevChapterBtn: [ui("← 上一课", "← Prev")],
      nextChapterBtn: [ui("下一课 →", "Next →")]
    };
    Object.entries(map).forEach(([id, [text]]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    });

    const searchInput = document.getElementById("qaSearchInput");
    if (searchInput) {
      searchInput.placeholder = ui(
        "搜索关键技术词，如 Virtual Thread、Write Skew、Outbox、Pinning、RRF...",
        "Search keywords: Virtual Thread, Write Skew, Outbox, Pinning, RRF..."
      );
    }

    renderAll();
    if (state.activeChapterId) {
      renderReader(state.activeChapterId, false);
    }
  }

  // ---------- Overview Renderers ----------
  function updateStats() {
    const doneCount = state.completed.length;
    const totalCount = CHAPTERS.length; // 14
    const pct = Math.round((doneCount / totalCount) * 100);
    const qaCount = state.masteredQas.length;

    const fill = document.getElementById("overviewProgressFill");
    if (fill) fill.style.width = `${pct}%`;

    const cPill = document.getElementById("statCompletedPill");
    if (cPill) cPill.textContent = ui(`已完成 ${doneCount} / ${totalCount} 课`, `Completed ${doneCount} / ${totalCount}`);
    const mPill = document.getElementById("statMasteredPill");
    if (mPill) mPill.textContent = ui(`已掌握 ${qaCount} / ${ALL_QAS.length} 真题`, `Mastered ${qaCount} / ${ALL_QAS.length} Q&As`);
    const pPill = document.getElementById("statPctPill");
    if (pPill) pPill.textContent = ui(`进度 ${pct}%`, `Progress ${pct}%`);

    const tocMeta = document.getElementById("tocProgressText");
    if (tocMeta) tocMeta.textContent = ui(`${doneCount} / ${totalCount} 已完成`, `${doneCount} / ${totalCount} Done`);
    const bankBadge = document.getElementById("bankProgressBadge");
    if (bankBadge) bankBadge.textContent = ui(`已掌握 ${qaCount} / ${ALL_QAS.length}`, `Mastered ${qaCount} / ${ALL_QAS.length}`);

    const contBtn = document.getElementById("continueStudyBtn");
    if (contBtn) {
      const next = CHAPTERS.find((c) => !state.completed.includes(c.id)) || CHAPTERS[0];
      contBtn.textContent = doneCount === 0
        ? ui("开始第 0 课 →", "Start Intro →")
        : ui(`继续：${t(next.title).slice(0, 18)} →`, `Continue: ${t(next.title).slice(0, 20)} →`);
    }
  }

  function renderPanorama() {
    const container = document.getElementById("panoramaContainer");
    if (!container || !DIAG) return;
    container.innerHTML = DIAG.render("panorama", state.lang);
  }

  function renderToc() {
    const list = document.getElementById("tocList");
    if (!list) return;

    const pillarNames = {};
    (P1.pillars || []).forEach((p) => {
      pillarNames[p.id] = `${p.roman} · ${t(p.title)}`;
    });

    let lastPillar = null;
    const html = CHAPTERS.map((ch, idx) => {
      let sep = "";
      if (ch.pillar && ch.pillar !== lastPillar) {
        lastPillar = ch.pillar;
        sep = `<div class="kp-toc-phase-sep">${esc(pillarNames[ch.pillar] || ch.pillar)}</div>`;
      } else if (ch.kind === "mock") {
        sep = `<div class="kp-toc-phase-sep">${ui("FINALE · 综合实战检验", "FINALE · FULL MOCK LOOP")}</div>`;
      }

      const done = state.completed.includes(ch.id);
      const badge = ch.kind === "intro" ? "00" : ch.kind === "mock" ? "★" : String(ch.num).padStart(2, "0");
      const qaLen = ch.data && ch.data.qaBank ? ch.data.qaBank.length : 0;
      const metaLabel = ch.kind === "intro"
        ? ui("导论 & 热身", "Intro & Warmup")
        : ch.kind === "mock"
          ? ui("12 题模拟面试", "12-Q Mock")
          : ui(`${qaLen} 道追问 + 3 代码题`, `${qaLen} Q&As + Drills`);

      return `${sep}
        <button class="kp-toc-item ${done ? "is-done" : ""}" data-open-ch="${ch.id}" type="button">
          <div class="kp-toc-dot">${done ? "✓" : badge}</div>
          <div class="kp-toc-body">
            <div class="kp-toc-title">${esc(t(ch.title))}</div>
            <div class="kp-toc-sub">${esc(t(ch.subtitle))}</div>
          </div>
          <div class="kp-toc-meta">${esc(metaLabel)}</div>
        </button>`;
    }).join("");

    list.innerHTML = html;
  }

  // ---------- 60 Q&A Bank ----------
  function renderQaBank() {
    const list = document.getElementById("qaBankList");
    if (!list) return;

    // Sync filter chip labels cleanly
    const chipMap = {
      all: ui(`全部 (${ALL_QAS.length})`, `All (${ALL_QAS.length})`),
      runtime: ui("Java / Python / Kotlin (20)", "Java / Python / Kotlin (20)"),
      dsa: ui("DSA & 实战编码 (15)", "DSA & Coding Labs (15)"),
      middleware: ui("PG / Redis / Kafka / ES / gRPC (15)", "PG / Redis / Kafka / ES (15)"),
      cloud: ui("K8s / AWS / API / OTel (10)", "K8s / AWS / API / OTel (10)"),
      unmastered: ui("仅看未掌握", "Unmastered Only")
    };
    document.querySelectorAll("#qaCategoryPills .kp-chip").forEach((btn) => {
      const k = btn.dataset.cat;
      if (chipMap[k]) btn.textContent = chipMap[k];
      btn.classList.toggle("active", state.qaCategory === k);
    });

    const query = state.qaSearch.trim().toLowerCase();
    const filtered = ALL_QAS.filter((item) => {
      if (state.qaCategory === "runtime" && item.pillar !== "lang") return false;
      if (state.qaCategory === "dsa" && item.pillar !== "dsa") return false;
      if (state.qaCategory === "middleware" && item.pillar !== "middleware") return false;
      if (state.qaCategory === "cloud" && item.pillar !== "cloud") return false;
      if (state.qaCategory === "unmastered" && state.masteredQas.includes(item.id)) return false;

      if (!query) return true;
      const hay = [
        item.question.zh, item.question.en,
        item.offerAnswer.zh, item.offerAnswer.en,
        item.followUp ? item.followUp.zh : "",
        item.followUp ? item.followUp.en : "",
        item.moduleId
      ].join(" ").toLowerCase();
      return hay.includes(query);
    });

    if (filtered.length === 0) {
      list.innerHTML = `<div class="kp-qa-card"><p style="margin:0;color:var(--kp-text-muted)">${ui("没有匹配的面试题，请尝试清空筛选条件或更换关键词。", "No matching questions found. Try clearing your filter or search terms.")}</p></div>`;
      return;
    }

    list.innerHTML = filtered.map((q) => {
      const mastered = state.masteredQas.includes(q.id);
      return `
        <div class="kp-qa-card ${mastered ? "is-mastered" : ""}">
          <div class="kp-qa-card__head">
            <span class="kp-qa-badge">${esc(q.moduleId.toUpperCase())} · ${esc(q.diff || "Senior")}</span>
            <span style="font-size:0.78rem;color:var(--kp-text-muted)">${esc(t(q.moduleTitle))}</span>
          </div>
          <div class="kp-qa-card__q">${mdInline(t(q.question))}</div>
          <div class="kp-qa-card__a">${mdInline(t(q.offerAnswer))}</div>
          ${q.followUp ? `<div class="kp-qa-followup">${mdInline(t(q.followUp))}</div>` : ""}
          <div class="kp-qa-actions">
            <button class="kp-tool-btn" data-toggle-qa="${q.id}" type="button">
              ${mastered ? ui("✓ 已掌握 (点击取消)", "✓ Mastered") : ui("○ 标记已掌握", "○ Mark Mastered")}
            </button>
            <button class="kp-tool-btn" data-note-qa="${q.id}" type="button">
              ${ui("✍️ 收入笔记", "✍️ Add to Notes")}
            </button>
            <button class="kp-tool-btn" data-open-ch="${q.moduleId}" type="button">
              ${ui("打开所属课程 →", "Open Module →")}
            </button>
          </div>
        </div>`;
    }).join("");
  }

  // ---------- Cheatsheet ----------
  function renderCheatsheet() {
    const grid = document.getElementById("cheatsheetGrid");
    if (!grid) return;
    grid.innerHTML = (P2.cheatsheet || []).map((c) => `
      <div class="kp-cheat-card" data-open-ch="${c.moduleId}" role="button" tabindex="0">
        <div class="kp-cheat-head">
          <span class="kp-cheat-term">${esc(c.term)}</span>
          <span class="kp-cheat-cmd">${esc(c.commandOrBigO)}</span>
        </div>
        <p class="kp-cheat-rule">${esc(t(c.rule))}</p>
        <div style="font-size:0.75rem;color:var(--kp-purple);font-weight:600">
          ${esc(c.category)} · ${esc(c.moduleId.toUpperCase())} →
        </div>
      </div>
    `).join("");
  }

  // ---------- Notes ----------
  function renderNotesEditor() {
    const ed = document.getElementById("notesEditor");
    if (ed && ed.value !== state.notes) ed.value = state.notes;
  }

  function appendToNotes(markdownSnippet) {
    const prefix = state.notes.trim() ? "\n\n" : "";
    state.notes = `${state.notes}${prefix}${markdownSnippet}`;
    localStorage.setItem(KEYS.notes, state.notes);
    renderNotesEditor();
  }

  function renderAll() {
    updateStats();
    renderPanorama();
    renderToc();
    renderQaBank();
    renderCheatsheet();
    renderNotesEditor();
  }

  // ---------- Speech Synthesis ----------
  function speakText(btn, text) {
    if (!("speechSynthesis" in window)) return;
    if (btn.classList.contains("is-speaking")) {
      window.speechSynthesis.cancel();
      document.querySelectorAll(".kp-listen-pill.is-speaking").forEach((b) => b.classList.remove("is-speaking"));
      return;
    }
    window.speechSynthesis.cancel();
    document.querySelectorAll(".kp-listen-pill.is-speaking").forEach((b) => b.classList.remove("is-speaking"));
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.lang === "en" ? "en-US" : "zh-CN";
    utter.rate = state.lang === "en" ? 1.02 : 1.06;
    btn.classList.add("is-speaking");
    utter.onend = () => btn.classList.remove("is-speaking");
    utter.onerror = () => btn.classList.remove("is-speaking");
    window.speechSynthesis.speak(utter);
  }

  // ---------- Lightbox ----------
  function openLightbox(diagramKey) {
    const lb = document.getElementById("lightbox");
    const content = document.getElementById("lightboxContent");
    if (!lb || !content || !DIAG) return;
    content.innerHTML = `<div class="kp-diagram-frame">${DIAG.render(diagramKey, state.lang)}</div>`;
    lb.hidden = false;
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.hidden = true;
    lb.setAttribute("aria-hidden", "true");
  }

  // ---------- Interactive Exercise Helpers ----------
  function renderMcqCard(qObj, idxNum) {
    const saved = state.quizAnswers[qObj.id];
    const opts = (qObj.options && (qObj.options[state.lang] || qObj.options.zh)) || [];
    const tagTxt = qObj.tag ? t(qObj.tag) : `Q${idxNum}`;
    return `
      <div class="kp-exercise-card" data-mcq-id="${qObj.id}" data-answer="${qObj.answer}">
        <div class="kp-quiz-tag">${esc(tagTxt)}</div>
        <h3 style="margin:6px 0 12px;font-size:1.02rem;line-height:1.5">${idxNum}. ${mdInline(t(qObj.question))}</h3>
        <div class="kp-mcq-list">
          ${opts.map((opt, idx) => {
            let cls = "";
            if (saved !== undefined) {
              if (idx === qObj.answer) cls = "is-correct";
              else if (idx === saved) cls = "is-wrong";
            }
            return `
              <button class="kp-mcq-opt ${cls}" data-mcq-opt="${idx}" type="button">
                <span class="kp-mcq-num">${String.fromCharCode(65 + idx)}</span>
                <span>${mdInline(opt)}</span>
              </button>`;
          }).join("")}
        </div>
        <div class="kp-explain-box" ${saved === undefined ? "hidden" : ""}>
          ${mdInline(t(qObj.explanation))}
        </div>
      </div>`;
  }

  function renderClozeCard(clozeId, c) {
    const chips = c.chips || [];
    const saved = state.quizAnswers[clozeId];
    const answered = saved !== undefined;
    const isRight = answered && saved === c.answerIdx;
    const blankTxt = answered ? esc(t(chips[saved])) : ui("点击下方术语卡片填空", "Click a chip below");
    return `
      <div class="kp-exercise-card" data-cloze-id="${clozeId}" data-answer="${c.answerIdx}">
        <div class="kp-exercise-tag">${ui("概念填空 · Cloze Check", "Concept Check · Cloze")}</div>
        <p class="kp-cloze-sentence">
          ${mdInline(t(c.promptBefore))}
          <span class="kp-cloze-blank ${answered ? (isRight ? "is-correct" : "is-wrong") : ""}">${blankTxt}</span>
          ${mdInline(t(c.promptAfter))}
        </p>
        <div class="kp-chip-bank">
          ${chips.map((ch, idx) => `
            <button class="kp-word-chip ${saved === idx ? "is-used" : ""}" data-cloze-chip="${idx}" type="button">
              ${esc(t(ch))}
            </button>`).join("")}
        </div>
        <div class="kp-explain-box" ${answered && isRight ? "" : "hidden"}>
          ✓ ${mdInline(t(c.explanation))}
        </div>
      </div>`;
  }

  function renderInteractiveExercise(mod) {
    const ex = mod.interactive;
    if (!ex) return "";
    const exId = `int-${mod.id}`;
    if (ex.type === "order") {
      // Deterministic non-sorted initial shuffle per module
      const items = ex.items || [];
      const orderIdx = items.map((_, i) => i);
      if (orderIdx.length > 1) orderIdx.push(orderIdx.shift());
      return `
        <div class="kp-exercise-card" data-order-id="${exId}">
          <div class="kp-exercise-tag">${ui("步骤排序 · Ordering", "Sequence Ordering")}</div>
          <h3 style="margin:6px 0 12px;font-size:1rem">${esc(t(ex.title))}</h3>
          <div class="kp-order-list">
            ${orderIdx.map((origIdx, pos) => `
              <div class="kp-order-card" data-orig-idx="${origIdx}">
                <div class="kp-order-card__left">
                  <span class="kp-grip">☰</span>
                  <span>${esc(t(items[origIdx]).replace(/^\d+\.\s*/, ""))}</span>
                </div>
                <div class="kp-order-btns">
                  <button class="kp-order-move" data-move="up" type="button">↑</button>
                  <button class="kp-order-move" data-move="down" type="button">↓</button>
                </div>
              </div>`).join("")}
          </div>
          <div style="margin-top:12px;display:flex;gap:10px;align-items:center">
            <button class="kp-btn-primary" data-check-order="${exId}" type="button">${ui("核对顺序", "Check Sequence")}</button>
            <span class="kp-order-status" style="font-size:0.85rem;font-weight:600"></span>
          </div>
          <div class="kp-explain-box" hidden>${mdInline(t(ex.explanation))}</div>
        </div>`;
    }

    if (ex.type === "match") {
      const pairs = ex.pairs || [];
      // Deterministic rotation for right options
      const rightIndices = pairs.map((_, i) => (i + 1) % pairs.length);
      return `
        <div class="kp-exercise-card" data-match-id="${exId}">
          <div class="kp-exercise-tag">${ui("机制配对 · Matching", "Concept Matching")}</div>
          <h3 style="margin:6px 0 12px;font-size:1rem">${esc(t(ex.title))}</h3>
          <div class="kp-match-rows">
            ${pairs.map((p, idx) => `
              <div class="kp-match-row" data-pair-idx="${idx}">
                <div style="font-weight:600;font-size:0.9rem">${esc(t(p.left))}</div>
                <select class="kp-match-select" data-row="${idx}" style="padding:8px 10px;border-radius:10px;border:1.5px solid var(--kp-border);background:var(--kp-surface);color:var(--kp-text);font-size:0.85rem;width:100%">
                  <option value="">${ui("-- 请选择匹配特性 --", "-- Select match --")}</option>
                  ${rightIndices.map((ri) => `<option value="${ri}">${esc(t(pairs[ri].right))}</option>`).join("")}
                </select>
              </div>`).join("")}
          </div>
          <div style="margin-top:12px;display:flex;gap:10px;align-items:center">
            <button class="kp-btn-primary" data-check-match="${exId}" type="button">${ui("检查配对", "Check Matches")}</button>
            <span class="kp-match-status" style="font-size:0.85rem;font-weight:600"></span>
          </div>
          <div class="kp-explain-box" hidden>${mdInline(t(ex.explanation))}</div>
        </div>`;
    }
    return "";
  }

  // ---------- Reader Builders ----------
  function buildIntroHtml() {
    const intro = P1.introModule;
    const warmups = intro.warmups || [];
    return `
      <div class="kp-block">
        <div class="kp-lesson-header__top">
          <div>
            <div class="kp-course-tag">MODULE 00 · ${ui("总纲与热身", "PLAYBOOK & WARMUP")}</div>
            <h1 style="margin:6px 0">${esc(t(intro.title))}</h1>
            <p class="kp-lesson-sub">${esc(t(intro.subtitle))}</p>
          </div>
          <button class="kp-listen-pill" data-speak="${esc(t(intro.hook.body))}" type="button">🔊 ${ui("收听", "Listen")}</button>
        </div>
        <div class="kp-case-box">
          <div class="kp-case-box__kicker">${esc(t(intro.hook.heading))}</div>
          <p style="margin:6px 0 0;line-height:1.68">${mdInline(t(intro.hook.body))}</p>
        </div>
        <h3 style="margin-top:18px">${ui("四支柱学习路线一览", "Four-Pillar Roadmap")}</h3>
        <ul class="kp-bullet-list">
          ${(intro.roadmapBullets[state.lang] || intro.roadmapBullets.zh).map((b) => `<li>${mdInline(b)}</li>`).join("")}
        </ul>
      </div>

      <div class="kp-block">
        <h3>${ui("考前快速校准 (仅辅助自我定位，不计分)", "Self-Calibration (Ungraded)")}</h3>
        ${(intro.calibration || []).map((c) => `
          <div style="margin-bottom:14px">
            <div style="font-weight:600;margin-bottom:8px">${esc(t(c.question))}</div>
            <div class="kp-filter-pills">
              ${(c.options[state.lang] || c.options.zh).map((opt, idx) => `
                <button class="kp-chip ${state.quizAnswers[c.id] === idx ? "active" : ""}" data-cal-id="${c.id}" data-cal-idx="${idx}" type="button">${esc(opt)}</button>
              `).join("")}
            </div>
          </div>`).join("")}
      </div>

      ${warmups.map((w, idx) =>
        w.type === "cloze"
          ? `<div class="kp-block">${renderClozeCard(w.id, w)}</div>`
          : `<div class="kp-block">${renderMcqCard(w, idx + 1)}</div>`
      ).join("")}
    `;
  }

  function buildModuleHtml(mod) {
    const modMcqs = (P2.mcqs || []).filter((q) => q.moduleId === mod.id);
    const tabs = mod.codeTabs || [];
    const speakBody = `${t(mod.title)}. ${t(mod.thesis)} ${t(mod.mentalModel)}`;

    return `
      <!-- Header & Thesis -->
      <div class="kp-block">
        <div class="kp-lesson-header__top">
          <div>
            <div class="kp-course-tag">MODULE ${String(mod.num).padStart(2, "0")} · ${esc(mod.pillar.toUpperCase())}</div>
            <h1 style="margin:6px 0">${esc(t(mod.title))}</h1>
            <p class="kp-lesson-sub">${esc(t(mod.subtitle))}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="kp-listen-pill" data-speak="${esc(speakBody)}" type="button">🔊 ${ui("收听精讲", "Listen")}</button>
            <button class="kp-tool-btn" data-note-module="${mod.id}" type="button">✍️ ${ui("收入笔记", "Add to Notes")}</button>
          </div>
        </div>

        <div class="kp-case-box">
          <div class="kp-case-box__kicker">${ui("核心论点 · Thesis", "Core Thesis")}</div>
          <p style="margin:4px 0 0;line-height:1.68">${mdInline(t(mod.thesis))}</p>
        </div>

        <div class="kp-swe-box" style="margin-top:14px">
          <strong>${ui("工程师心智模型 · Mental Model：", "Engineering Mental Model: ")}</strong>
          <span>${mdInline(t(mod.mentalModel))}</span>
        </div>

        <div class="kp-block-foot">
          <button class="kp-source-toggle" data-toggle-src="src-${mod.id}" type="button">▶ ${ui("来源：office-ratio KB 知识库依据", "Source: KB & Loop Calibration")}</button>
          <div class="kp-source-drawer" id="src-${mod.id}" hidden>
            <div class="kp-source-card">
              <span class="kp-source-pill">office-ratio-miniapp</span>
              ${ui(
                `本模块依据知识库《Java 并发与轻量服务实践》《面试实验室：编码练习 J1-J5》《PostgreSQL 迁移实践》《API 兼容演进与幂等设计》及 Senior 后端面试追问清单编排。`,
                `Grounded in office-ratio KB specs (Java Lightweight Concurrency, Coding Labs J1–J5, PG Online Migrations, API Compatibility & Idempotency) and 2025/2026 Senior backend rubrics.`
              )}
            </div>
          </div>
        </div>
      </div>

      <!-- Cobalt Architecture Diagram -->
      <div class="kp-block">
        <div class="kp-diagram-bar">
          <h3>${ui("底层架构与流转图解", "Architecture & Mechanism Diagram")}</h3>
          <button class="kp-btn-soft" data-zoom-diag="${mod.diagramKey}" type="button">🔍 ${ui("全屏放大", "Expand SVG")}</button>
        </div>
        <div class="kp-diagram-frame">
          ${DIAG ? DIAG.render(mod.diagramKey, state.lang) : ""}
        </div>
      </div>

      <!-- Multi-Language Code Tabs -->
      ${tabs.length ? `
        <div class="kp-block">
          <h3 style="margin-top:0">${ui("多语言生产级实现对照 (Java / Python / Kotlin / SQL)", "Production Implementation Switcher")}</h3>
          <div class="kp-code-box" data-codebox="${mod.id}">
            <div class="kp-code-tabs">
              ${tabs.map((tb, idx) => `<button class="kp-code-tab ${idx === 0 ? "active" : ""}" data-tab-idx="${idx}" type="button">${esc(tb.lang)}</button>`).join("")}
            </div>
            ${tabs.map((tb, idx) => `
              <pre class="kp-code-block" data-pane-idx="${idx}" ${idx === 0 ? "" : "hidden"}><code>${esc(tb.code)}</code></pre>
            `).join("")}
          </div>
        </div>` : ""}

      <!-- Formula / Boundary + Comparison Table -->
      <div class="kp-block">
        ${mod.formulaOrComplexity ? `
          <div class="kp-math-card">
            <div style="font-size:0.8rem;font-weight:700;color:var(--kp-purple);margin-bottom:6px">${esc(t(mod.formulaOrComplexity.label))}</div>
            <div class="kp-math-expr">${esc(mod.formulaOrComplexity.expr)}</div>
          </div>
          <div class="kp-boundary-note" style="margin-top:12px">
            ${mdInline(t(mod.formulaOrComplexity.boundary))}
          </div>` : ""}

        ${mod.comparisonTable ? `
          <div class="kp-table-wrap" style="margin-top:16px">
            <table class="kp-table">
              <thead>
                <tr>${(mod.comparisonTable.headers[state.lang] || mod.comparisonTable.headers.zh).map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${(mod.comparisonTable.rows || []).map((r) => `
                  <tr>${(r[state.lang] || r.zh).map((cell) => `<td>${mdInline(cell)}</td>`).join("")}</tr>
                `).join("")}
              </tbody>
            </table>
            ${mod.comparisonTable.caption ? `<div class="kp-table-caption">${esc(t(mod.comparisonTable.caption))}</div>` : ""}
          </div>` : ""}
      </div>

      <!-- Production Gotchas -->
      ${mod.gotchas && mod.gotchas.length ? `
        <div class="kp-block">
          <h3 style="margin-top:0">${ui("高频生产翻车陷阱 (Gotchas)", "High-Frequency Production Traps")}</h3>
          <div style="display:grid;gap:12px">
            ${mod.gotchas.map((g) => `
              <div class="kp-boundary-note">
                <strong style="display:block;margin-bottom:4px">${mdInline(t(g.title))}</strong>
                <span>${mdInline(t(g.desc))}</span>
              </div>`).join("")}
          </div>
        </div>` : ""}

      <!-- Module 5 High-Frequency Q&As -->
      ${mod.qaBank && mod.qaBank.length ? `
        <div class="kp-block">
          <h3 style="margin-top:0">${ui(`本课 ${mod.qaBank.length} 道大厂原声追问 (${mod.id.toUpperCase()})`, `Module Interview Q&As (${mod.qaBank.length})`)}</h3>
          <div class="kp-qa-list">
            ${mod.qaBank.map((q) => {
              const mastered = state.masteredQas.includes(q.id);
              return `
                <div class="kp-qa-card ${mastered ? "is-mastered" : ""}">
                  <div class="kp-qa-card__head">
                    <span class="kp-qa-badge">${esc(q.diff || "Senior")}</span>
                    <button class="kp-tool-btn" data-toggle-qa="${q.id}" type="button">
                      ${mastered ? ui("✓ 已掌握", "✓ Mastered") : ui("○ 标记已掌握", "○ Mark Mastered")}
                    </button>
                  </div>
                  <div class="kp-qa-card__q">${mdInline(t(q.question))}</div>
                  <div class="kp-qa-card__a">${mdInline(t(q.offerAnswer))}</div>
                  ${q.followUp ? `<div class="kp-qa-followup">${mdInline(t(q.followUp))}</div>` : ""}
                </div>`;
            }).join("")}
          </div>
        </div>` : ""}

      <!-- Interactive Exercises: Cloze + Order/Match + MCQs -->
      ${mod.cloze ? `<div class="kp-block">${renderClozeCard(`cloze-${mod.id}`, mod.cloze)}</div>` : ""}
      ${mod.interactive ? `<div class="kp-block">${renderInteractiveExercise(mod)}</div>` : ""}
      ${modMcqs.length ? `<div class="kp-block">
        <h3 style="margin-top:0">${ui("场景真题实战检验", "Scenario Verification MCQs")}</h3>
        <div style="display:grid;gap:16px">
          ${modMcqs.map((q, idx) => renderMcqCard(q, idx + 1)).join("")}
        </div>
      </div>` : ""}

      <!-- Feynman Check -->
      ${mod.feynman ? `
        <div class="kp-block">
          <div class="feynman-panel">
            <h3 style="margin-top:0">🎙 ${ui("费曼输出自测（白板口述关）", "Whiteboard Feynman Check")}</h3>
            <p style="line-height:1.65">${mdInline(t(mod.feynman.prompt))}</p>
            <textarea rows="4" placeholder="${ui("用自己的话尝试写出核心机制、边界与线上对策...", "Draft your 60-second explanation before revealing the reference...")}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--kp-border);background:var(--kp-surface);color:var(--kp-text);font-family:inherit;font-size:0.9rem;margin-bottom:10px"></textarea>
            <button class="kp-btn-soft" data-reveal-feyn="${mod.id}" type="button">${ui("展开高分参考回答", "Reveal Reference Rubric")}</button>
            <div class="kp-explain-box" id="feyn-${mod.id}" hidden style="margin-top:12px">${mdInline(t(mod.feynman.guide))}</div>
          </div>
        </div>` : ""}
    `;
  }

  function pickMockMcqs() {
    if (state.mockIds.length === 12) return state.mockIds.map((id) => P2.mcqs.find((q) => q.id === id)).filter(Boolean);
    const chosen = MODULES.map((m) => {
      const pool = P2.mcqs.filter((q) => q.moduleId === m.id);
      return pool[Math.floor(Math.random() * pool.length)];
    }).filter(Boolean);
    state.mockIds = chosen.map((q) => q.id);
    return chosen;
  }

  function buildMockHtml() {
    const qs = pickMockMcqs();
    const answeredCount = qs.filter((q) => state.quizAnswers[q.id] !== undefined).length;
    const score = qs.filter((q) => state.quizAnswers[q.id] === q.answer).length;
    return `
      <div class="kp-block">
        <div class="kp-lesson-header__top">
          <div>
            <div class="kp-course-tag">MOCK LOOP · 12 SCENARIO QUESTIONS</div>
            <h1 style="margin:6px 0">${ui("全栈资深工程师综合模拟面试", "Senior Full-Loop Technical Mock")}</h1>
            <p class="kp-lesson-sub">${ui(`已作答 ${answeredCount} / ${qs.length} 题 · 当前得分 ${score} / ${qs.length}`, `Answered ${answeredCount} / ${qs.length} · Score ${score} / ${qs.length}`)}</p>
          </div>
          <button class="kp-btn-soft" id="reshuffleMockBtn" type="button">🔄 ${ui("重抽一套 12 题", "Reshuffle 12 Qs")}</button>
        </div>
      </div>
      <div class="kp-block" style="display:grid;gap:18px">
        ${qs.map((q, idx) => renderMcqCard(q, idx + 1)).join("")}
      </div>`;
  }

  function openChapter(chId, pushHash = true) {
    const idx = CHAPTERS.findIndex((c) => c.id === chId);
    if (idx === -1) return;
    state.activeChapterId = chId;
    if (pushHash) history.replaceState(null, "", `#${chId}`);
    renderReader(chId, true);
  }

  function renderReader(chId, scrollTop) {
    const idx = CHAPTERS.findIndex((c) => c.id === chId);
    const ch = CHAPTERS[idx];
    if (!ch) return;

    const overview = document.getElementById("kpOverviewShell");
    const reader = document.getElementById("kpReaderView");
    const stream = document.getElementById("readerStream");
    if (!overview || !reader || !stream) return;

    overview.hidden = true;
    reader.hidden = false;

    const crumb = document.getElementById("readerCrumb");
    if (crumb) crumb.textContent = `${ch.id.toUpperCase()} · ${t(ch.title)}`;
    const stepTxt = document.getElementById("readerStepText");
    if (stepTxt) stepTxt.textContent = `${idx + 1} / ${CHAPTERS.length}`;
    const pFill = document.getElementById("readerProgressFill");
    if (pFill) pFill.style.width = `${Math.round(((idx + 1) / CHAPTERS.length) * 100)}%`;

    const prevBtn = document.getElementById("prevChapterBtn");
    const nextBtn = document.getElementById("nextChapterBtn");
    const doneBtn = document.getElementById("completeChapterBtn");
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === CHAPTERS.length - 1;
    const isDone = state.completed.includes(chId);
    if (doneBtn) {
      doneBtn.textContent = isDone
        ? (idx < CHAPTERS.length - 1 ? ui("✓ 已完成 · 下一课 →", "✓ Completed · Next →") : ui("✓ 全部课程已通关！", "✓ Track Complete!"))
        : (idx < CHAPTERS.length - 1 ? ui("✓ 标记完成并进入下一课", "✓ Complete & Next") : ui("✓ 标记完成本课程", "✓ Mark Complete"));
    }

    if (ch.kind === "intro") stream.innerHTML = buildIntroHtml();
    else if (ch.kind === "mock") stream.innerHTML = buildMockHtml();
    else stream.innerHTML = buildModuleHtml(ch.data);

    if (scrollTop) stream.scrollTop = 0;
  }

  function closeReader() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    state.activeChapterId = null;
    document.getElementById("kpReaderView").hidden = true;
    document.getElementById("kpOverviewShell").hidden = false;
    history.replaceState(null, "", "interview.html");
    renderAll();
  }

  // ---------- Event Bindings ----------
  function bindEvents() {
    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
    document.getElementById("readerThemeBtn")?.addEventListener("click", toggleTheme);

    const handleLang = () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      applyLang();
    };
    document.getElementById("langSwitchBtn")?.addEventListener("click", handleLang);
    document.getElementById("readerLangBtn")?.addEventListener("click", handleLang);

    // Rail Tab Switching
    document.getElementById("kpRail")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (!btn) return;
      state.activeTab = btn.dataset.tab;
      document.querySelectorAll(".kp-rail__btn").forEach((b) => b.classList.toggle("active", b === btn));
      const tabIds = { learn: "tabLearn", bank: "tabBank", notes: "tabNotes", cheatsheet: "tabCheatsheet" };
      Object.entries(tabIds).forEach(([k, id]) => {
        const pane = document.getElementById(id);
        if (pane) pane.hidden = k !== state.activeTab;
      });
    });

    document.getElementById("continueStudyBtn")?.addEventListener("click", () => {
      const next = CHAPTERS.find((c) => !state.completed.includes(c.id)) || CHAPTERS[0];
      openChapter(next.id);
    });

    document.getElementById("zoomPanoramaBtn")?.addEventListener("click", () => openLightbox("panorama"));
    document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);

    document.getElementById("qaSearchInput")?.addEventListener("input", (e) => {
      state.qaSearch = e.target.value;
      renderQaBank();
    });

    document.getElementById("qaCategoryPills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.qaCategory = btn.dataset.cat;
      renderQaBank();
    });

    // Notes editor persistence + Seed + Export
    document.getElementById("notesEditor")?.addEventListener("input", (e) => {
      state.notes = e.target.value;
      localStorage.setItem(KEYS.notes, state.notes);
    });
    document.getElementById("seedNotesBtn")?.addEventListener("click", () => {
      const outline = [
        `# ${ui("Senior SWE 面试高频核心清单", "Senior SWE High-Frequency Checklist")}`,
        "",
        "## Runtime (Java / Python / Kotlin)",
        `- ${ui("Java 21 虚拟线程不扩容 HikariCP，必配 Semaphore + JEP 491 避 synchronized Pinning", "Virtual Threads need Semaphore bulkheads; mind JDK 21 synchronized pinning")}`,
        `- ${ui("Python async def 严禁同步 requests/psycopg2；用 asyncio.to_thread & tracemalloc", "Never block asyncio loop with sync libraries; offload with asyncio.to_thread")}`,
        `- ${ui("Kotlin catch(Exception) 必重抛 CancellationException；supervisorScope 隔离子异常", "Kotlin coroutines must rethrow CancellationException; supervisorScope isolates failures")}`,
        "",
        "## Databases, Redis, Kafka & K8s",
        `- ${ui("PG 零停机 DDL：lock_timeout + CREATE INDEX CONCURRENTLY + NOT VALID/VALIDATE", "PG DDL: lock_timeout + CONCURRENTLY + NOT VALID then VALIDATE")}`,
        `- ${ui("Redis 分布式锁配合存储端单调递增 Fencing Token；禁用 KEYS *，关闭 THP", "Redis locks need monotonic storage Fencing Tokens; replace KEYS * with SCAN")}`,
        `- ${ui("Kafka Outbox + Debezium CDC 消灭双写不一致；Retry/DLQ 隔离毒丸", "Transactional Outbox + Debezium eliminates dual-writes; isolate poison pills to DLQ")}`,
        `- ${ui("K8s preStop sleep 等 Endpoints 摘除再停口；IRSA + S3 Gateway VPC Endpoint 零成本绕过 NAT", "K8s preStop drains cleanly; IRSA + S3 Gateway Endpoint removes NAT egress")}`
      ].join("\n");
      appendToNotes(outline);
    });
    document.getElementById("exportNotesBtn")?.addEventListener("click", () => {
      const blob = new Blob([state.notes || "# Senior Interview Notes\n"], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "interview-prep-notes.md";
      a.click();
      URL.revokeObjectURL(url);
    });

    // Reader Footer Nav
    document.getElementById("readerBackBtn")?.addEventListener("click", closeReader);
    document.getElementById("prevChapterBtn")?.addEventListener("click", () => {
      const idx = CHAPTERS.findIndex((c) => c.id === state.activeChapterId);
      if (idx > 0) openChapter(CHAPTERS[idx - 1].id);
    });
    document.getElementById("nextChapterBtn")?.addEventListener("click", () => {
      const idx = CHAPTERS.findIndex((c) => c.id === state.activeChapterId);
      if (idx >= 0 && idx < CHAPTERS.length - 1) openChapter(CHAPTERS[idx + 1].id);
    });
    document.getElementById("completeChapterBtn")?.addEventListener("click", () => {
      const cur = state.activeChapterId;
      if (cur && !state.completed.includes(cur)) {
        state.completed.push(cur);
        saveJson(KEYS.completed, state.completed);
      }
      const idx = CHAPTERS.findIndex((c) => c.id === cur);
      if (idx >= 0 && idx < CHAPTERS.length - 1) openChapter(CHAPTERS[idx + 1].id);
      else closeReader();
    });

    // Global Delegation for dynamically rendered elements
    document.body.addEventListener("click", (e) => {
      // Jump to module from SVG node, TOC item, Q&A link, or Cheatsheet
      const jumpEl = e.target.closest("[data-open-ch], [data-jump]");
      if (jumpEl) {
        const targetId = jumpEl.dataset.openCh || jumpEl.dataset.jump;
        if (CHAPTERS.some((c) => c.id === targetId)) {
          openChapter(targetId);
          return;
        }
      }

      // Toggle Q&A mastery
      const qaToggle = e.target.closest("[data-toggle-qa]");
      if (qaToggle) {
        const qId = qaToggle.dataset.toggleQa;
        if (state.masteredQas.includes(qId)) state.masteredQas = state.masteredQas.filter((x) => x !== qId);
        else state.masteredQas.push(qId);
        saveJson(KEYS.mastered, state.masteredQas);
        updateStats();
        renderQaBank();
        if (state.activeChapterId) renderReader(state.activeChapterId, false);
        return;
      }

      // Add Q&A or Module to Notes
      const qaNote = e.target.closest("[data-note-qa]");
      if (qaNote) {
        const q = ALL_QAS.find((x) => x.id === qaNote.dataset.noteQa);
        if (q) {
          appendToNotes(`### ${t(q.question)}\n- **Answer**: ${t(q.offerAnswer)}\n${q.followUp ? `- **Trap**: ${t(q.followUp)}` : ""}`);
          qaNote.textContent = ui("✓ 已加入笔记", "✓ Added!");
        }
        return;
      }
      const modNote = e.target.closest("[data-note-module]");
      if (modNote) {
        const m = MODULES.find((x) => x.id === modNote.dataset.noteModule);
        if (m) {
          appendToNotes(`## ${m.id.toUpperCase()} · ${t(m.title)}\n> ${t(m.thesis)}\n\n- **Mental Model**: ${t(m.mentalModel)}`);
          modNote.textContent = ui("✓ 已收藏至笔记", "✓ Saved to Notes");
        }
        return;
      }

      // Multi-language Code Tabs inside Reader
      const tabBtn = e.target.closest("[data-tab-idx]");
      if (tabBtn) {
        const box = tabBtn.closest(".kp-code-box");
        const targetIdx = tabBtn.dataset.tabIdx;
        box.querySelectorAll(".kp-code-tab").forEach((b) => b.classList.toggle("active", b === tabBtn));
        box.querySelectorAll(".kp-code-block").forEach((pre) => { pre.hidden = pre.dataset.paneIdx !== targetIdx; });
        return;
      }

      // Listen TTS
      const speakBtn = e.target.closest("[data-speak]");
      if (speakBtn) {
        speakText(speakBtn, speakBtn.dataset.speak);
        return;
      }

      // Source drawer
      const srcBtn = e.target.closest("[data-toggle-src]");
      if (srcBtn) {
        const drawer = document.getElementById(srcBtn.dataset.toggleSrc);
        if (drawer) {
          drawer.hidden = !drawer.hidden;
          srcBtn.textContent = (drawer.hidden ? "▶ " : "▼ ") + srcBtn.textContent.replace(/^[▶▼]\s*/, "");
        }
        return;
      }

      // Zoom SVG inside Reader
      const zoomBtn = e.target.closest("[data-zoom-diag]");
      if (zoomBtn) {
        openLightbox(zoomBtn.dataset.zoomDiag);
        return;
      }

      // Calibration pill click
      const calBtn = e.target.closest("[data-cal-id]");
      if (calBtn) {
        state.quizAnswers[calBtn.dataset.calId] = Number(calBtn.dataset.calIdx);
        saveJson(KEYS.quiz, state.quizAnswers);
        renderReader(state.activeChapterId, false);
        return;
      }

      // MCQ option click
      const mcqOpt = e.target.closest("[data-mcq-opt]");
      if (mcqOpt) {
        const card = mcqOpt.closest("[data-mcq-id]");
        const qId = card.dataset.mcqId;
        const picked = Number(mcqOpt.dataset.mcqOpt);
        const answer = Number(card.dataset.answer);
        state.quizAnswers[qId] = picked;
        saveJson(KEYS.quiz, state.quizAnswers);

        card.querySelectorAll(".kp-mcq-opt").forEach((b, i) => {
          b.classList.remove("is-correct", "is-wrong");
          if (i === answer) b.classList.add("is-correct");
          else if (i === picked) b.classList.add("is-wrong");
        });
        const exp = card.querySelector(".kp-explain-box");
        if (exp) exp.hidden = false;
        return;
      }

      // Cloze chip click
      const chip = e.target.closest("[data-cloze-chip]");
      if (chip) {
        const card = chip.closest("[data-cloze-id]");
        const cid = card.dataset.clozeId;
        const picked = Number(chip.dataset.clozeChip);
        const answer = Number(card.dataset.answer);
        state.quizAnswers[cid] = picked;
        saveJson(KEYS.quiz, state.quizAnswers);

        const blank = card.querySelector(".kp-cloze-blank");
        blank.textContent = chip.textContent.trim();
        blank.classList.remove("is-correct", "is-wrong");
        blank.classList.add(picked === answer ? "is-correct" : "is-wrong");
        card.querySelectorAll(".kp-word-chip").forEach((c, i) => c.classList.toggle("is-used", i === picked));
        const exp = card.querySelector(".kp-explain-box");
        if (exp) exp.hidden = picked !== answer;
        return;
      }

      // Order up/down
      const moveBtn = e.target.closest("[data-move]");
      if (moveBtn) {
        const row = moveBtn.closest(".kp-order-card");
        const list = row.parentElement;
        if (moveBtn.dataset.move === "up" && row.previousElementSibling) list.insertBefore(row, row.previousElementSibling);
        if (moveBtn.dataset.move === "down" && row.nextElementSibling) list.insertBefore(row.nextElementSibling, row);
        return;
      }

      // Order verify
      const checkOrder = e.target.closest("[data-check-order]");
      if (checkOrder) {
        const card = checkOrder.closest(".kp-exercise-card");
        const rows = [...card.querySelectorAll(".kp-order-card")];
        const ok = rows.every((r, idx) => Number(r.dataset.origIdx) === idx);
        const st = card.querySelector(".kp-order-status");
        if (st) {
          st.textContent = ok ? ui("✓ 顺序完全正确！", "✓ Perfect Sequence!") : ui("× 顺序有误，请微调后再试", "× Out of order, adjust and retry");
          st.style.color = ok ? "var(--kp-sage)" : "#d94646";
        }
        const exp = card.querySelector(".kp-explain-box");
        if (exp && ok) exp.hidden = false;
        return;
      }

      // Match verify
      const checkMatch = e.target.closest("[data-check-match]");
      if (checkMatch) {
        const card = checkMatch.closest(".kp-exercise-card");
        const selects = [...card.querySelectorAll(".kp-match-select")];
        let hits = 0;
        selects.forEach((sel) => {
          const row = Number(sel.dataset.row);
          const ok = sel.value !== "" && Number(sel.value) === row;
          if (ok) hits++;
          sel.style.borderColor = ok ? "var(--kp-sage)" : "#d94646";
        });
        const st = card.querySelector(".kp-match-status");
        if (st) {
          st.textContent = hits === selects.length
            ? ui(`✓ 全部 ${hits} 组匹配正确！`, `✓ All ${hits} matched!`)
            : ui(`${hits} / ${selects.length} 组匹配正确，请修正标红项`, `${hits} / ${selects.length} matched — fix highlighted rows`);
          st.style.color = hits === selects.length ? "var(--kp-sage)" : "#d94646";
        }
        const exp = card.querySelector(".kp-explain-box");
        if (exp && hits === selects.length) exp.hidden = false;
        return;
      }

      // Feynman reveal
      const feynBtn = e.target.closest("[data-reveal-feyn]");
      if (feynBtn) {
        const box = document.getElementById(`feyn-${feynBtn.dataset.revealFeyn}`);
        if (box) box.hidden = !box.hidden;
        return;
      }

      // Mock Reshuffle
      if (e.target.id === "reshuffleMockBtn") {
        state.mockIds = [];
        const qs = pickMockMcqs();
        qs.forEach((q) => { delete state.quizAnswers[q.id]; });
        saveJson(KEYS.quiz, state.quizAnswers);
        renderReader("ichk", true);
      }
    });
  }

  // ---------- Boot ----------
  initStreak();
  applyTheme();
  bindEvents();
  applyLang();

  const initialHash = location.hash ? location.hash.slice(1) : "";
  if (initialHash && CHAPTERS.some((c) => c.id === initialHash)) {
    openChapter(initialHash, false);
  }
})();
