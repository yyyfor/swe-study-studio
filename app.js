/* ============================================================
   DDIA 2nd Edition Visual Field Guide — Interactive Controller
   ============================================================ */

(function () {
  const DATA = window.DDIA_DATA;
  const DIAGRAMS = window.DDIA_DIAGRAMS;
  const QUIZZES = window.DDIA_QUIZZES;

  const STORAGE_KEY_MASTERED = "ddia2e_mastered_takeaways_v1";
  const STORAGE_KEY_QUIZ = "ddia2e_quiz_answers_v1";
  const STORAGE_KEY_THEME = "ddia2e_theme_v1";

  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    activePart: "all",
    searchQuery: "",
    viewMode: "full", // "full" | "takeaways" | "quiz"
    quizFilter: "all", // "all" | "basic" | "proficient" | "wrong" | "unanswered"
    mastered: loadMastered(),
    quizAnswers: loadQuizAnswers(),
    mockExam: null, // { questionIds: [], answers: {}, submitted: false }
    zoomScale: 1
  };

  /* -------------------- DOM Refs -------------------- */
  const els = {
    progressFill: document.getElementById("progressFill"),
    sidebar: document.getElementById("sidebar"),
    sidebarOverlay: document.getElementById("sidebarOverlay"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileThemeBtn: document.getElementById("mobileThemeBtn"),
    themeToggle: document.getElementById("themeToggle"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    tocContainer: document.getElementById("tocContainer"),
    masteryCount: document.getElementById("masteryCount"),
    masteryBarFill: document.getElementById("masteryBarFill"),
    quizMasteryCount: document.getElementById("quizMasteryCount"),
    quizMasteryBarFill: document.getElementById("quizMasteryBarFill"),
    partFilterBar: document.getElementById("partFilterBar"),
    panoramaSection: document.getElementById("panoramaSection"),
    panoramaContainer: document.getElementById("panoramaContainer"),
    searchStatus: document.getElementById("searchStatus"),
    searchStatusText: document.getElementById("searchStatusText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    chaptersView: document.getElementById("chaptersView"),
    takeawaysView: document.getElementById("takeawaysView"),
    quizView: document.getElementById("quizView"),
    glossaryGrid: document.getElementById("glossaryGrid"),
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

  /* -------------------- Storage Helpers -------------------- */
  function loadMastered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_MASTERED);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function saveMastered() {
    try {
      localStorage.setItem(STORAGE_KEY_MASTERED, JSON.stringify(Array.from(state.mastered)));
    } catch (e) {
      /* ignore storage quota errors */
    }
  }

  function loadQuizAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_QUIZ);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveQuizAnswers() {
    try {
      localStorage.setItem(STORAGE_KEY_QUIZ, JSON.stringify(state.quizAnswers));
    } catch (e) {
      /* ignore storage quota errors */
    }
  }

  /* -------------------- Utilities -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    if (!query) return safe;
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escapedQuery})`, "gi");
    return safe.replace(regex, "<mark>$1</mark>");
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function getQuestionsForChapter(chId) {
    return QUIZZES.questions.filter((q) => q.chapterId === chId);
  }

  function getChapterQuizStats(chId) {
    const qs = getQuestionsForChapter(chId);
    let answered = 0;
    let correct = 0;
    let basicCorrect = 0;
    let profCorrect = 0;
    qs.forEach((q) => {
      const sel = state.quizAnswers[q.id];
      if (typeof sel === "number") {
        answered++;
        if (sel === q.answer) {
          correct++;
          if (q.level === "basic") basicCorrect++;
          else profCorrect++;
        }
      }
    });

    let status = "none";
    if (correct === qs.length && qs.length > 0) {
      status = "proficient";
    } else if (basicCorrect >= 1 && correct >= 1) {
      status = "basic";
    }

    return {
      total: qs.length,
      answered,
      correct,
      basicCorrect,
      profCorrect,
      status
    };
  }

  function getGlobalQuizStats() {
    const qs = QUIZZES.questions;
    let answered = 0;
    let correct = 0;
    let basicTotal = 0;
    let basicCorrect = 0;
    let profTotal = 0;
    let profCorrect = 0;

    qs.forEach((q) => {
      if (q.level === "basic") basicTotal++;
      else profTotal++;

      const sel = state.quizAnswers[q.id];
      if (typeof sel === "number") {
        answered++;
        if (sel === q.answer) {
          correct++;
          if (q.level === "basic") basicCorrect++;
          else profCorrect++;
        }
      }
    });

    let readinessLabel = "尚未开始测评";
    if (answered > 0) {
      if (basicCorrect === basicTotal && profCorrect >= Math.ceil(profTotal * 0.8)) {
        readinessLabel = "★ 达到熟练掌握水准";
      } else if (basicCorrect >= Math.ceil(basicTotal * 0.75) && correct >= Math.ceil(qs.length * 0.5)) {
        readinessLabel = "✓ 达到基本掌握水准";
      } else {
        readinessLabel = "巩固练习中";
      }
    }

    return {
      total: qs.length,
      answered,
      correct,
      basicTotal,
      basicCorrect,
      profTotal,
      profCorrect,
      readinessLabel
    };
  }

  function chapterMatches(ch, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    const sum = QUIZZES.chapterSummaries[ch.id];
    const qs = getQuestionsForChapter(ch.id);
    const haystack = [
      `第${ch.num}章`,
      `ch${ch.num}`,
      `ch${pad2(ch.num)}`,
      ch.title,
      ch.en,
      ch.thesis,
      ch.diagramTitle,
      ch.diagramCaption,
      ...ch.outline.map((o) => `${o.h2} ${o.h3}`),
      ...ch.concepts.map((c) => `${c.label} ${c.title} ${c.desc}`),
      ...ch.takeaways.map((t) => `${t.tag} ${t.title} ${t.desc}`),
      sum ? `${sum.mentalModel} ${sum.basicGoal} ${sum.proficientGoal} ${sum.pitfall}` : "",
      ...qs.map((item) => `${item.tag} ${item.question} ${item.options.join(" ")} ${item.explanation}`)
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function getFilteredChapters() {
    return DATA.chapters.filter((ch) => {
      if (state.activePart !== "all" && ch.part !== state.activePart) return false;
      return chapterMatches(ch, state.searchQuery);
    });
  }

  /* -------------------- Theme -------------------- */
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY_THEME);
    } catch (e) {}
    applyTheme(saved === "dark" ? "dark" : "light");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    if (els.themeIconSun && els.themeIconMoon) {
      els.themeIconSun.style.display = isDark ? "none" : "block";
      els.themeIconMoon.style.display = isDark ? "block" : "none";
    }
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (e) {}
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  /* -------------------- Render Sidebar TOC -------------------- */
  function renderTOC() {
    const html = DATA.parts
      .map((part) => {
        const chs = DATA.chapters.filter((c) => c.part === part.id);
        return `
          <div class="toc__group">
            <div class="toc__part-title">
              <span class="toc__dot toc__dot--${part.id}"></span>
              <span>${part.roman} · ${part.title.replace(/^第.+部分：/, "")}</span>
            </div>
            ${chs
              .map(
                (c) => `
              <a class="toc__link" href="#${c.id}" data-ch="${c.id}" data-part="${c.part}">
                <span class="toc__num">${pad2(c.num)}</span>
                <span class="toc__name">${escapeHtml(c.title)}</span>
                <span class="toc__badge" data-toc-badge="${c.id}"></span>
              </a>`
              )
              .join("")}
          </div>`;
      })
      .join("");
    els.tocContainer.innerHTML = html;

    els.tocContainer.querySelectorAll(".toc__link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const chId = link.getAttribute("data-ch");
        if (state.viewMode !== "full" || state.activePart !== "all" || state.searchQuery) {
          e.preventDefault();
          jumpToChapter(chId);
        }
        closeMobileSidebar();
      });
    });
  }

  function jumpToChapter(chId) {
    state.viewMode = "full";
    state.activePart = "all";
    state.searchQuery = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    syncModeButtons();
    syncPartChips();
    renderMain();
    requestAnimationFrame(() => {
      const target = document.getElementById(chId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* -------------------- Render Panorama -------------------- */
  function renderPanorama() {
    els.panoramaContainer.innerHTML = DIAGRAMS.panorama || "";
    els.panoramaContainer.querySelectorAll(".pano-node").forEach((node) => {
      node.addEventListener("click", () => {
        const targetId = node.getAttribute("data-jump");
        if (targetId) jumpToChapter(targetId);
      });
    });
  }

  /* -------------------- Render Mastery Progress -------------------- */
  function updateMasteryUI() {
    const total = DATA.chapters.length * 5;
    const count = state.mastered.size;
    els.masteryCount.textContent = `${count} / ${total}`;
    els.masteryBarFill.style.width = `${Math.round((count / total) * 100)}%`;

    const qStats = getGlobalQuizStats();
    if (els.quizMasteryCount && els.quizMasteryBarFill) {
      els.quizMasteryCount.textContent = `${qStats.correct} / ${qStats.total}`;
      els.quizMasteryBarFill.style.width = `${Math.round((qStats.correct / qStats.total) * 100)}%`;
    }

    // Update TOC chapter mastery badges
    DATA.chapters.forEach((ch) => {
      const badge = els.tocContainer.querySelector(`[data-toc-badge="${ch.id}"]`);
      if (!badge) return;
      const st = getChapterQuizStats(ch.id);
      badge.classList.remove("is-basic", "is-proficient");
      if (st.status === "proficient") {
        badge.classList.add("is-proficient");
        badge.textContent = "★3/3";
      } else if (st.status === "basic") {
        badge.classList.add("is-basic");
        badge.textContent = `${st.correct}/3`;
      } else {
        badge.textContent = "";
      }
    });
  }

  function renderTakeawayCard(ch, t, idx, q) {
    const tid = `${ch.id}-t${idx + 1}`;
    const isChecked = state.mastered.has(tid);
    return `
      <div class="takeaway-item ${isChecked ? "is-checked" : ""}" data-tid="${tid}">
        <span class="takeaway-num takeaway-num--${ch.part}">0${idx + 1}</span>
        <div class="takeaway-body">
          <div class="takeaway-top">
            <span class="takeaway-title">${highlightText(t.title, q)}</span>
            <span class="takeaway-tag">${highlightText(t.tag, q)}</span>
          </div>
          <p class="takeaway-desc">${highlightText(t.desc, q)}</p>
        </div>
        <button class="takeaway-check" type="button" data-toggle-tid="${tid}" aria-pressed="${isChecked}">
          ${isChecked ? "✓ 已掌握" : "○ 标记掌握"}
        </button>
      </div>`;
  }

  /* -------------------- Quiz Card Renderer -------------------- */
  function renderQuizCard(item, indexLabel, query, mode) {
    // mode: "inline" | "mock"
    const isMock = mode === "mock";
    const selected = isMock ? state.mockExam.answers[item.id] : state.quizAnswers[item.id];
    const hasAnswered = typeof selected === "number";
    const showResult = isMock ? Boolean(state.mockExam && state.mockExam.submitted) : hasAnswered;
    const isCorrect = hasAnswered && selected === item.answer;

    const levelClass = item.level === "basic" ? "level-badge--basic" : "level-badge--proficient";

    let resultTagHtml = "";
    if (showResult) {
      if (isCorrect) {
        resultTagHtml = `<span class="quiz-result-tag quiz-result-tag--ok">✓ 回答正确</span>`;
      } else if (hasAnswered) {
        resultTagHtml = `<span class="quiz-result-tag quiz-result-tag--err">✗ 正确答案：${LETTERS[item.answer]}</span>`;
      } else {
        resultTagHtml = `<span class="quiz-result-tag quiz-result-tag--err">未作答（答案：${LETTERS[item.answer]}）</span>`;
      }
    }

    const optionsHtml = item.options
      .map((optText, idx) => {
        const cls = ["quiz-opt"];
        if (isMock && !showResult && selected === idx) {
          cls.push("is-selected");
        }
        if (showResult) {
          if (idx === item.answer) cls.push("is-correct");
          else if (selected === idx && idx !== item.answer) cls.push("is-wrong");
        }
        const disabledAttr = showResult ? "disabled" : "";
        const actionAttr = isMock ? `data-mock-qid="${item.id}" data-opt-idx="${idx}"` : `data-qid="${item.id}" data-opt-idx="${idx}"`;
        return `
          <button class="${cls.join(" ")}" type="button" ${actionAttr} ${disabledAttr}>
            <span class="quiz-opt__letter">${LETTERS[idx]}</span>
            <span>${highlightText(optText, query)}</span>
          </button>`;
      })
      .join("");

    const explanationHtml = showResult
      ? `
        <div class="quiz-explanation">
          <div><strong>解析：</strong>${highlightText(item.explanation, query)}</div>
          ${!isMock ? `<button class="quiz-retry-btn" type="button" data-retry-qid="${item.id}">重做此题</button>` : ""}
        </div>`
      : "";

    return `
      <div class="quiz-card" data-quiz-card="${item.id}">
        <div class="quiz-card__head">
          <div class="quiz-card__meta">
            <span class="quiz-num">${escapeHtml(indexLabel)}</span>
            <span class="level-badge ${levelClass}">${highlightText(item.tag, query)}</span>
          </div>
          ${resultTagHtml}
        </div>
        <p class="quiz-question">${highlightText(item.question, query)}</p>
        <div class="quiz-options">${optionsHtml}</div>
        ${explanationHtml}
      </div>`;
  }

  function renderChapterMasteryPill(chId) {
    const st = getChapterQuizStats(chId);
    if (st.status === "proficient") {
      return `<span class="chapter-mastery-pill is-proficient">★ 已达熟练掌握 (${st.correct}/${st.total})</span>`;
    }
    if (st.status === "basic") {
      return `<span class="chapter-mastery-pill is-basic">✓ 已达基本掌握 (${st.correct}/${st.total})</span>`;
    }
    if (st.answered > 0) {
      return `<span class="chapter-mastery-pill">已答 ${st.answered}/${st.total} · 正确 ${st.correct}</span>`;
    }
    return `<span class="chapter-mastery-pill">未测验 (0/${st.total})</span>`;
  }

  /* -------------------- Render Main View -------------------- */
  function renderMain() {
    const filtered = getFilteredChapters();
    const q = state.searchQuery.trim();
    const isFiltering = Boolean(q) || state.activePart !== "all";

    if (isFiltering) {
      els.searchStatus.hidden = false;
      const partLabel =
        state.activePart === "all"
          ? "全部篇章"
          : DATA.parts.find((p) => p.id === state.activePart)?.title || "";
      els.searchStatusText.textContent = `当前筛选：${partLabel}${q ? ` · 关键词「${q}」` : ""} — 共匹配 ${filtered.length} 个章节（${filtered.length * 5} 条观点 · ${filtered.length * 3} 道测验题）`;
    } else {
      els.searchStatus.hidden = true;
    }

    els.panoramaSection.hidden = state.viewMode !== "full" || Boolean(q);

    if (state.viewMode === "full") {
      els.chaptersView.hidden = false;
      els.takeawaysView.hidden = true;
      els.quizView.hidden = true;
      renderFullChapters(filtered, q);
    } else if (state.viewMode === "takeaways") {
      els.chaptersView.hidden = true;
      els.takeawaysView.hidden = false;
      els.quizView.hidden = true;
      renderTakeawaysHub(filtered, q);
    } else {
      els.chaptersView.hidden = true;
      els.takeawaysView.hidden = true;
      els.quizView.hidden = false;
      renderQuizHub(filtered, q);
    }

    bindInteractiveCards();
    setupScrollSpy();
  }

  function renderFullChapters(chapters, q) {
    if (!chapters.length) {
      els.chaptersView.innerHTML = `
        <div class="empty-state">
          <h3>未找到匹配的章节、观点或测验</h3>
          <p>试试更换关键词，例如：<code>LSM</code>、<code>CQRS</code>、<code>2PC</code>、<code>Fencing</code>、<code>CDC</code>、<code>隐私</code>。</p>
        </div>`;
      return;
    }

    let html = "";
    let lastPart = null;

    chapters.forEach((ch) => {
      if (ch.part !== lastPart) {
        lastPart = ch.part;
        const partObj = DATA.parts.find((p) => p.id === ch.part);
        html += `
          <div class="part-banner part-banner--${partObj.id}" id="${partObj.id}">
            <span class="part-banner__tag">${partObj.roman} · ${partObj.range} · ${partObj.en}</span>
            <h2>${escapeHtml(partObj.title)}</h2>
            <p>${escapeHtml(partObj.desc)}</p>
          </div>`;
      }

      const partObj = DATA.parts.find((p) => p.id === ch.part);
      const svgMarkup = DIAGRAMS[ch.diagramKey] || "";
      const summary = QUIZZES.chapterSummaries[ch.id];
      const chQuestions = getQuestionsForChapter(ch.id);

      html += `
        <article class="chapter-card" id="${ch.id}" data-part="${ch.part}">
          <header class="chapter-card__head">
            <div class="chapter-card__kicker">
              <span class="ch-badge ch-badge--${ch.part}">${partObj.roman} · CH ${pad2(ch.num)}</span>
              <span class="ch-en">${escapeHtml(ch.en)}</span>
            </div>
            <h3 class="chapter-card__title">第 ${ch.num} 章：${highlightText(ch.title, q)}</h3>
            <p class="chapter-quote">${escapeHtml(ch.quote)}</p>
            <div class="thesis-box">
              <strong>一句话核心：</strong>${highlightText(ch.thesis, q)}
            </div>
          </header>

          <!-- 1. Book Chapter Structure Outline -->
          <div class="subblock">
            <div class="subblock__head">
              <h4 class="subblock__title">
                <span>本章结构脉络</span>
                <span class="subblock__pill">同步 ddia.vonng.com/_print/ 目录</span>
              </h4>
            </div>
            <div class="outline-grid">
              ${ch.outline
                .map(
                  (sec, i) => `
                <div class="outline-item">
                  <div class="outline-item__h2">${ch.num}.${i + 1} ${highlightText(sec.h2, q)}</div>
                  <div class="outline-item__h3">${highlightText(sec.h3, q)}</div>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <!-- 2. Custom Architecture / Flow Diagram -->
          <div class="subblock">
            <div class="subblock__head">
              <h4 class="subblock__title">
                <span>可视化图解：${highlightText(ch.diagramTitle, q)}</span>
                <span class="subblock__pill">SVG 架构/流程图</span>
              </h4>
              <button class="btn-zoom" type="button" data-diagram-key="${ch.diagramKey}" data-diagram-title="第 ${ch.num} 章 · ${escapeHtml(ch.diagramTitle)}" data-diagram-caption="${escapeHtml(ch.diagramCaption)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                放大查看
              </button>
            </div>
            <div class="diagram-stage">${svgMarkup}</div>
            <p class="diagram-caption"><strong>图解说明：</strong>${highlightText(ch.diagramCaption, q)}</p>
          </div>

          <!-- 3. Core Highlights Breakdown -->
          <div class="subblock">
            <div class="subblock__head">
              <h4 class="subblock__title">
                <span>本章核心重点拆解</span>
                <span class="subblock__pill">KEY CONCEPTS</span>
              </h4>
            </div>
            <div class="concepts-grid">
              ${ch.concepts
                .map(
                  (c) => `
                <div class="concept-card">
                  <div class="concept-card__label">${escapeHtml(c.label)}</div>
                  <h4>${highlightText(c.title, q)}</h4>
                  <p>${highlightText(c.desc, q)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <!-- 4. Top 5 Most Practical & Important Takeaways -->
          <div class="subblock">
            <div class="subblock__head">
              <h4 class="subblock__title">
                <span>本章 5 个最实用、最重要的工程观点</span>
                <span class="subblock__pill">TOP 5 PRACTICAL TAKEAWAYS</span>
              </h4>
            </div>
            <div class="takeaways-list">
              ${ch.takeaways.map((t, idx) => renderTakeawayCard(ch, t, idx, q)).join("")}
            </div>
          </div>

          <!-- 5. Chapter Summary & Two-Tier Mastery Rubric -->
          <div class="subblock">
            <div class="subblock__head">
              <h4 class="subblock__title">
                <span>本章总结与掌握标准</span>
                <span class="subblock__pill">CHAPTER SUMMARY &amp; RUBRIC</span>
              </h4>
            </div>
            <div class="summary-panel">
              <div class="summary-mental">
                <strong>心法口诀：</strong>${highlightText(summary.mentalModel, q)}
              </div>
              <div class="summary-goals">
                <div class="goal-card goal-card--basic">
                  <span class="goal-card__badge">✓ 基本掌握标准</span>
                  <p>${highlightText(summary.basicGoal, q)}</p>
                </div>
                <div class="goal-card goal-card--proficient">
                  <span class="goal-card__badge">★ 熟练掌握标准</span>
                  <p>${highlightText(summary.proficientGoal, q)}</p>
                </div>
              </div>
              <div class="summary-pitfall">
                <strong>⚠ 高频误区避坑：</strong>${highlightText(summary.pitfall, q)}
              </div>
            </div>
          </div>

          <!-- 6. Chapter In-Class Quiz -->
          <div class="subblock">
            <div class="subblock__head">
              <h4 class="subblock__title">
                <span>本章随堂测验（1 基础 + 2 熟练实战）</span>
                ${renderChapterMasteryPill(ch.id)}
              </h4>
              <div class="quiz-header-actions">
                <button class="quiz-reset-ch-btn" type="button" data-reset-ch="${ch.id}">重做本章</button>
              </div>
            </div>
            <div class="quiz-list">
              ${chQuestions.map((item, idx) => renderQuizCard(item, `Q${ch.num}.${idx + 1}`, q, "inline")).join("")}
            </div>
          </div>
        </article>`;
    });

    els.chaptersView.innerHTML = html;
  }

  function renderTakeawaysHub(chapters, q) {
    if (!chapters.length) {
      els.takeawaysView.innerHTML = `
        <div class="empty-state">
          <h3>未找到匹配的工程观点</h3>
          <p>请清除筛选或更换其他关键词。</p>
        </div>`;
      return;
    }

    const totalShown = chapters.length * 5;
    let html = `
      <div class="takeaways-hub__header">
        <div>
          <span class="eyebrow">PRACTICAL CHEAT-SHEET · 工程实战精粹速览</span>
          <h2>全书 70 条核心观点清单（当前展示 ${totalShown} 条）</h2>
          <p>每章精炼 5 条最值得在系统评审、技术选型与故障复盘中直接落地的黄金法则，点击右侧按钮可持久化记录掌握进度。</p>
        </div>
      </div>`;

    chapters.forEach((ch) => {
      const partObj = DATA.parts.find((p) => p.id === ch.part);
      html += `
        <div class="hub-chapter-group">
          <div class="hub-chapter-group__head">
            <h3>
              <span class="ch-badge ch-badge--${ch.part}">${partObj.roman} · CH ${pad2(ch.num)}</span>
              <span>第 ${ch.num} 章：${highlightText(ch.title, q)}</span>
            </h3>
            <button class="hub-jump-btn" type="button" data-jump-full="${ch.id}">查看本章架构图 →</button>
          </div>
          <div class="takeaways-list">
            ${ch.takeaways.map((t, idx) => renderTakeawayCard(ch, t, idx, q)).join("")}
          </div>
        </div>`;
    });

    els.takeawaysView.innerHTML = html;
  }

  /* -------------------- Render Quiz & Summary Hub -------------------- */
  function startMockExam() {
    const basicPool = QUIZZES.questions.filter((q) => q.level === "basic");
    const profPool = QUIZZES.questions.filter((q) => q.level === "proficient");

    function shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    const picked = [...shuffle(basicPool).slice(0, 4), ...shuffle(profPool).slice(0, 6)];
    const finalOrder = shuffle(picked).map((item) => item.id);

    state.mockExam = {
      questionIds: finalOrder,
      answers: {},
      submitted: false
    };
    renderMain();
  }

  function renderMockExamPanel(q) {
    const exam = state.mockExam;
    if (!exam) return "";
    const qs = exam.questionIds
      .map((id) => QUIZZES.questions.find((item) => item.id === id))
      .filter(Boolean);
    const answeredCount = Object.keys(exam.answers).length;

    let scoreBanner = "";
    if (exam.submitted) {
      let totalCorrect = 0;
      let basicCorrect = 0;
      let basicTotal = 0;
      let profCorrect = 0;
      let profTotal = 0;
      const weakChapters = new Set();

      qs.forEach((item) => {
        if (item.level === "basic") basicTotal++;
        else profTotal++;
        if (exam.answers[item.id] === item.answer) {
          totalCorrect++;
          if (item.level === "basic") basicCorrect++;
          else profCorrect++;
        } else {
          weakChapters.add(item.chapterId);
        }
      });

      const verdict =
        totalCorrect >= 9
          ? "★ 优秀！已全面达到熟练掌握水准"
          : totalCorrect >= 7
          ? "✓ 良好！达到基本掌握，可复盘错题迈向熟练"
          : "需要回看对应章节图解与总结加强巩固";

      const weakLinksHtml = Array.from(weakChapters)
        .map((cid) => {
          const ch = DATA.chapters.find((c) => c.id === cid);
          return ch
            ? `<button class="hub-jump-btn" type="button" data-jump-full="${ch.id}">复习 Ch ${pad2(ch.num)} ${escapeHtml(ch.title)} →</button>`
            : "";
        })
        .join("");

      scoreBanner = `
        <div class="mock-score-banner">
          <h4>模拟小测成绩：${totalCorrect} / ${qs.length} 题（${Math.round((totalCorrect / qs.length) * 100)}%）— ${verdict}</h4>
          <p>基础概念题：${basicCorrect}/${basicTotal} 正确 · 熟练实战题：${profCorrect}/${profTotal} 正确</p>
          ${weakLinksHtml ? `<div class="mock-weak-links">${weakLinksHtml}</div>` : ""}
        </div>`;
    }

    return `
      <div class="mock-exam-panel" id="mockExamPanel">
        <div class="mock-exam-panel__head">
          <div>
            <span class="eyebrow">MOCK EXAM · 随机抽检全书三篇（4 道基础 + 6 道熟练实战）</span>
            <h3>10 题综合模拟小测（已答 ${answeredCount} / ${qs.length}）</h3>
          </div>
          <div class="quiz-dashboard__actions">
            <button class="btn-secondary" type="button" id="newMockExamBtn">换一组题</button>
            <button class="btn-secondary" type="button" id="closeMockExamBtn">收起模拟测验</button>
          </div>
        </div>
        ${scoreBanner}
        <div class="quiz-list">
          ${qs
            .map((item, idx) => {
              const ch = DATA.chapters.find((c) => c.id === item.chapterId);
              return renderQuizCard(item, `模拟 #${idx + 1} · Ch ${pad2(ch.num)}`, q, "mock");
            })
            .join("")}
        </div>
        <div class="mock-exam-footer">
          <span class="eyebrow">${exam.submitted ? "已交卷并同步错题与解析" : "完成全部作答或随时交卷查看解析"}</span>
          ${
            !exam.submitted
              ? `<button class="btn-primary" type="button" id="submitMockExamBtn">提交模拟答卷并评分</button>`
              : `<button class="btn-primary" type="button" id="retryMockExamBtn">再来一套新题</button>`
          }
        </div>
      </div>`;
  }

  function renderQuizHub(filteredChapters, q) {
    const gs = getGlobalQuizStats();
    const basicPct = Math.round((gs.basicCorrect / gs.basicTotal) * 100);
    const profPct = Math.round((gs.profCorrect / gs.profTotal) * 100);
    const totalPct = Math.round((gs.correct / gs.total) * 100);

    // Filter questions inside filtered chapters
    const allowedChIds = new Set(filteredChapters.map((c) => c.id));
    const filterButtons = [
      { id: "all", label: `全部题目 (${gs.total})` },
      { id: "basic", label: `仅基础题 (${gs.basicTotal})` },
      { id: "proficient", label: `仅熟练实战 (${gs.profTotal})` },
      { id: "wrong", label: "错题本" },
      { id: "unanswered", label: "未作答" }
    ];

    let questionGroupsHtml = "";
    filteredChapters.forEach((ch) => {
      const chQs = getQuestionsForChapter(ch.id).filter((item) => {
        if (!allowedChIds.has(item.chapterId)) return false;
        const sel = state.quizAnswers[item.id];
        if (state.quizFilter === "basic") return item.level === "basic";
        if (state.quizFilter === "proficient") return item.level === "proficient";
        if (state.quizFilter === "wrong") return typeof sel === "number" && sel !== item.answer;
        if (state.quizFilter === "unanswered") return typeof sel !== "number";
        return true;
      });

      if (!chQs.length) return;
      const partObj = DATA.parts.find((p) => p.id === ch.part);
      const sum = QUIZZES.chapterSummaries[ch.id];

      questionGroupsHtml += `
        <div class="hub-chapter-group">
          <div class="hub-chapter-group__head">
            <h3>
              <span class="ch-badge ch-badge--${ch.part}">${partObj.roman} · CH ${pad2(ch.num)}</span>
              <span>第 ${ch.num} 章：${highlightText(ch.title, q)}</span>
              ${renderChapterMasteryPill(ch.id)}
            </h3>
            <button class="hub-jump-btn" type="button" data-jump-full="${ch.id}">复习本章图解 →</button>
          </div>
          <div class="summary-mental" style="margin-bottom:12px;">
            <strong>章末心法：</strong>${highlightText(sum.mentalModel, q)}
          </div>
          <div class="quiz-list">
            ${chQs.map((item, idx) => renderQuizCard(item, `Q${ch.num}.${idx + 1}`, q, "inline")).join("")}
          </div>
        </div>`;
    });

    if (!questionGroupsHtml) {
      questionGroupsHtml = `
        <div class="empty-state">
          <h3>当前筛选条件下暂无题目</h3>
          <p>可以切换筛选标签（如点击「全部题目」）或重置搜索关键词。</p>
        </div>`;
    }

    els.quizView.innerHTML = `
      <!-- 1. Mastery Readiness Dashboard -->
      <section class="quiz-dashboard">
        <div class="quiz-dashboard__top">
          <div>
            <span class="eyebrow">MASTERY READINESS · 随堂测验与掌握度自检</span>
            <h2>DDIA 全书掌握度评估：${gs.readinessLabel}</h2>
            <p>共 42 道分级测验题（每章 1 道「基本掌握」概念题 + 2 道「熟练掌握」架构实战/避坑题），与各章内测验实时同步。</p>
          </div>
          <div class="quiz-dashboard__actions">
            <button class="btn-primary" type="button" id="startMockExamBtn">🎯 开启 10 题综合模拟小测</button>
            <button class="btn-secondary" type="button" id="resetAllQuizBtn">重置全部测验</button>
          </div>
        </div>

        <div class="readiness-grid">
          <div class="readiness-card">
            <div class="readiness-card__head">
              <span>总正确题数</span>
              <strong>${totalPct}%</strong>
            </div>
            <div class="readiness-card__num">${gs.correct} / ${gs.total}</div>
            <div class="mastery-bar"><div class="mastery-bar__fill" style="width:${totalPct}%"></div></div>
          </div>

          <div class="readiness-card">
            <div class="readiness-card__head">
              <span>基本掌握（基础概念 14 题）</span>
              <strong>${basicPct}%</strong>
            </div>
            <div class="readiness-card__num">${gs.basicCorrect} / ${gs.basicTotal}</div>
            <div class="mastery-bar"><div class="mastery-bar__fill" style="width:${basicPct}%"></div></div>
          </div>

          <div class="readiness-card">
            <div class="readiness-card__head">
              <span>熟练掌握（工程实战 28 题）</span>
              <strong>${profPct}%</strong>
            </div>
            <div class="readiness-card__num">${gs.profCorrect} / ${gs.profTotal}</div>
            <div class="mastery-bar"><div class="mastery-bar__fill mastery-bar__fill--quiz" style="width:${profPct}%"></div></div>
          </div>
        </div>
      </section>

      <!-- 2. Optional Active Mock Exam -->
      ${renderMockExamPanel(q)}

      <!-- 3. Three-Part Synthesis Summaries -->
      <h2 class="hub-section-title">全书三大篇章脉络总结</h2>
      <div class="part-summary-grid">
        ${QUIZZES.partSummaries
          .map(
            (ps) => `
          <div class="part-sum-card part-sum-card--${ps.id}">
            <h3>${escapeHtml(ps.title)}</h3>
            <p class="part-sum-card__q">${escapeHtml(ps.coreQuestion)}</p>
            <p class="part-sum-card__body">${escapeHtml(ps.synthesis)}</p>
            <div class="part-sum-card__links">${escapeHtml(ps.keyLinks)}</div>
          </div>`
          )
          .join("")}
      </div>

      <!-- 4. Architecture Decision Matrix -->
      <h2 class="hub-section-title">DDIA 高频架构决策速查总表（面试 &amp; 评审直用）</h2>
      <div class="decision-table-wrap">
        <table class="decision-table">
          <thead>
            <tr>
              <th>业务与系统场景</th>
              <th>推荐方案 / 工程选择</th>
              <th>关键代价与权衡取舍</th>
              <th>对应章节</th>
            </tr>
          </thead>
          <tbody>
            ${QUIZZES.decisionMatrix
              .map(
                (row) => `
              <tr>
                <td>${highlightText(row.scenario, q)}</td>
                <td>${highlightText(row.choice, q)}</td>
                <td>${highlightText(row.tradeoff, q)}</td>
                <td><button class="hub-jump-btn" type="button" data-jump-full="${row.chapterId}">${escapeHtml(row.chapterLabel)} →</button></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <!-- 5. Interactive 42-Question Bank -->
      <h2 class="hub-section-title">全书 42 道随堂测验题库</h2>
      <div class="quiz-filter-bar" role="group" aria-label="测验题目筛选">
        ${filterButtons
          .map(
            (fb) => `
          <button class="filter-chip ${state.quizFilter === fb.id ? "is-active" : ""}" type="button" data-quiz-filter="${fb.id}">
            ${fb.label}
          </button>`
          )
          .join("")}
      </div>
      ${questionGroupsHtml}
    `;
  }

  function renderGlossary() {
    els.glossaryGrid.innerHTML = DATA.glossary
      .map(
        (g) => `
      <div class="glossary-card">
        <div class="glossary-card__term">${escapeHtml(g.term)} <span>${escapeHtml(g.en)}</span></div>
        <p class="glossary-card__def">${escapeHtml(g.def)}</p>
      </div>`
      )
      .join("");
  }

  /* -------------------- Card & Quiz Event Bindings -------------------- */
  function bindInteractiveCards() {
    // Mastery checkboxes
    document.querySelectorAll("[data-toggle-tid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-toggle-tid");
        if (state.mastered.has(tid)) {
          state.mastered.delete(tid);
        } else {
          state.mastered.add(tid);
        }
        saveMastered();
        updateMasteryUI();

        const checked = state.mastered.has(tid);
        const item = btn.closest(".takeaway-item");
        if (item) item.classList.toggle("is-checked", checked);
        btn.setAttribute("aria-pressed", String(checked));
        btn.textContent = checked ? "✓ 已掌握" : "○ 标记掌握";
      });
    });

    // Inline / Hub quiz option click
    document.querySelectorAll("[data-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-qid");
        const optIdx = Number(btn.getAttribute("data-opt-idx"));
        if (typeof state.quizAnswers[qid] === "number") return;
        state.quizAnswers[qid] = optIdx;
        saveQuizAnswers();
        updateMasteryUI();
        renderMain();
      });
    });

    // Retry single question
    document.querySelectorAll("[data-retry-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-retry-qid");
        delete state.quizAnswers[qid];
        saveQuizAnswers();
        updateMasteryUI();
        renderMain();
      });
    });

    // Reset all questions in one chapter
    document.querySelectorAll("[data-reset-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chId = btn.getAttribute("data-reset-ch");
        getQuestionsForChapter(chId).forEach((q) => delete state.quizAnswers[q.id]);
        saveQuizAnswers();
        updateMasteryUI();
        renderMain();
      });
    });

    // Quiz Hub Dashboard actions
    const startMockBtn = document.getElementById("startMockExamBtn");
    if (startMockBtn) startMockBtn.addEventListener("click", startMockExam);

    const newMockBtn = document.getElementById("newMockExamBtn");
    if (newMockBtn) newMockBtn.addEventListener("click", startMockExam);

    const retryMockBtn = document.getElementById("retryMockExamBtn");
    if (retryMockBtn) retryMockBtn.addEventListener("click", startMockExam);

    const closeMockBtn = document.getElementById("closeMockExamBtn");
    if (closeMockBtn) {
      closeMockBtn.addEventListener("click", () => {
        state.mockExam = null;
        renderMain();
      });
    }

    const submitMockBtn = document.getElementById("submitMockExamBtn");
    if (submitMockBtn) {
      submitMockBtn.addEventListener("click", () => {
        if (!state.mockExam) return;
        state.mockExam.submitted = true;
        // Also sync answered mock exam items into global quizAnswers for items not yet answered
        Object.keys(state.mockExam.answers).forEach((qid) => {
          state.quizAnswers[qid] = state.mockExam.answers[qid];
        });
        saveQuizAnswers();
        updateMasteryUI();
        renderMain();
      });
    }

    // Mock exam option selection
    document.querySelectorAll("[data-mock-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.mockExam || state.mockExam.submitted) return;
        const qid = btn.getAttribute("data-mock-qid");
        const optIdx = Number(btn.getAttribute("data-opt-idx"));
        state.mockExam.answers[qid] = optIdx;
        renderMain();
      });
    });

    const resetAllQuizBtn = document.getElementById("resetAllQuizBtn");
    if (resetAllQuizBtn) {
      resetAllQuizBtn.addEventListener("click", () => {
        state.quizAnswers = {};
        state.mockExam = null;
        saveQuizAnswers();
        updateMasteryUI();
        renderMain();
      });
    }

    // Quiz Hub Filter Chips
    document.querySelectorAll("[data-quiz-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizFilter = btn.getAttribute("data-quiz-filter");
        renderMain();
      });
    });

    // Diagram Zoom Buttons
    document.querySelectorAll(".btn-zoom").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-diagram-key");
        const title = btn.getAttribute("data-diagram-title") || "架构图解";
        const caption = btn.getAttribute("data-diagram-caption") || "";
        openLightbox(key, title, caption);
      });
    });

    // Jump from Cheat-Sheet / Quiz Hub to Full Diagram
    document.querySelectorAll("[data-jump-full]").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToChapter(btn.getAttribute("data-jump-full"));
      });
    });
  }

  /* -------------------- Lightbox -------------------- */
  function openLightbox(diagramKey, title, caption) {
    const svg = DIAGRAMS[diagramKey];
    if (!svg) return;
    state.zoomScale = 1;
    els.lightboxEyebrow.textContent = diagramKey === "panorama" ? "BOOK OVERVIEW MAP" : `CHAPTER DIAGRAM · ${diagramKey.toUpperCase()}`;
    els.lightboxTitle.textContent = title;
    els.lightboxSvgWrap.innerHTML = svg;
    els.lightboxCaption.textContent = caption || "支持上方按钮放大/缩小检视图表细节，按 ESC 键关闭。";
    applyLightboxZoom();
    els.lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function applyLightboxZoom() {
    els.lightboxSvgWrap.style.transform = `scale(${state.zoomScale})`;
    els.zoomLevel.textContent = `${Math.round(state.zoomScale * 100)}%`;
  }

  /* -------------------- Scroll Spy & Reading Progress -------------------- */
  let spyObserver = null;
  function setupScrollSpy() {
    if (spyObserver) spyObserver.disconnect();
    if (state.viewMode !== "full") return;

    const cards = document.querySelectorAll(".chapter-card");
    if (!cards.length) return;

    spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            els.tocContainer.querySelectorAll(".toc__link").forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("data-ch") === id);
            });
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0.01 }
    );

    cards.forEach((c) => spyObserver.observe(c));
  }

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    els.progressFill.style.width = pct.toFixed(1) + "%";
  }

  /* -------------------- Mobile Sidebar -------------------- */
  function openMobileSidebar() {
    els.sidebar.classList.add("is-open");
    els.sidebarOverlay.classList.add("is-open");
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove("is-open");
    els.sidebarOverlay.classList.remove("is-open");
  }

  /* -------------------- Sync Controls -------------------- */
  function syncModeButtons() {
    document.querySelectorAll(".mode-switch__btn").forEach((b) => {
      const active = b.getAttribute("data-mode") === state.viewMode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  function syncPartChips() {
    els.partFilterBar.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.getAttribute("data-part") === state.activePart);
    });
  }

  /* -------------------- Init -------------------- */
  function initEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);
    if (els.mobileThemeBtn) els.mobileThemeBtn.addEventListener("click", toggleTheme);

    if (els.mobileMenuBtn) els.mobileMenuBtn.addEventListener("click", openMobileSidebar);
    els.sidebarOverlay.addEventListener("click", closeMobileSidebar);

    // Search
    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      els.searchClear.hidden = !state.searchQuery;
      renderMain();
    });

    els.searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchClear.hidden = true;
      renderMain();
      els.searchInput.focus();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.activePart = "all";
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchClear.hidden = true;
      syncPartChips();
      renderMain();
    });

    // View mode switch
    document.querySelectorAll(".mode-switch__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.getAttribute("data-mode");
        syncModeButtons();
        renderMain();
        closeMobileSidebar();
      });
    });

    // Part filters
    els.partFilterBar.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.activePart = chip.getAttribute("data-part");
        syncPartChips();
        renderMain();
      });
    });

    // Lightbox controls
    els.lightboxBackdrop.addEventListener("click", closeLightbox);
    els.lightboxClose.addEventListener("click", closeLightbox);
    els.zoomInBtn.addEventListener("click", () => {
      state.zoomScale = Math.min(2.2, +(state.zoomScale + 0.2).toFixed(2));
      applyLightboxZoom();
    });
    els.zoomOutBtn.addEventListener("click", () => {
      state.zoomScale = Math.max(0.6, +(state.zoomScale - 0.2).toFixed(2));
      applyLightboxZoom();
    });
    els.zoomResetBtn.addEventListener("click", () => {
      state.zoomScale = 1;
      applyLightboxZoom();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.lightbox.hidden) closeLightbox();
    });

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
  }

  function boot() {
    initTheme();
    renderTOC();
    renderPanorama();
    renderGlossary();
    updateMasteryUI();
    initEvents();
    renderMain();
    updateScrollProgress();
  }

  boot();
})();
