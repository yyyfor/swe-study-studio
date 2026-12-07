/* ==========================================================================
   Senior & Staff System Design Studio Controller (sysdesign-app.js)
   Renders explicit 4-stage flow: Preparation -> Thinking -> Solution -> Drills
   + Case Comparison Matrix + 45m Playbook + Markdown Notes + 12-Q Mock
   ========================================================================== */
(function () {
  "use strict";

  const P1 = window.SYSDESIGN_DATA_P1;
  const P2 = window.SYSDESIGN_DATA_P2;
  const DIAG = window.SYSDESIGN_DIAGRAMS;

  const MODULES = [...P1.modules, ...P2.modules]; // sd01..sd12
  const CHAPTERS = [
    { id: "sd00", kind: "intro", num: 0, title: P1.introModule.title, subtitle: P1.introModule.subtitle },
    ...MODULES.map((m) => ({
      id: m.id,
      kind: "case",
      num: m.num,
      phase: m.phase,
      caseBadge: m.caseBadge,
      title: m.title,
      subtitle: m.subtitle,
      data: m
    })),
    {
      id: "sdchk",
      kind: "mock",
      num: 13,
      title: { zh: "综合系统设计演练 · 12 题随机测验", en: "Full System Design Mock · 12 Random Probes" },
      subtitle: { zh: "从 sd01–sd12 精选每课 1 题实战检验架构抉择反应", en: "1 architectural trade-off probe drawn from each case sd01–sd12" }
    }
  ];

  const KEYS = {
    lang: "studyhub_lang_v1",
    theme: "ddia2e_theme_v1",
    completed: "sysdesign_completed_v1",
    streak: "sysdesign_streak_v1",
    notes: "sysdesign_notes_v1",
    quiz: "sysdesign_quiz_answers_v1"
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
    quizAnswers: loadJson(KEYS.quiz, {}),
    notes: localStorage.getItem(KEYS.notes) || "",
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
  const mdInline = (s) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+?)`/g, "<code>$1</code>");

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
      topBrandTitle: [ui("系统设计 Studio", "System Design Studio")],
      navHub: [ui("总览 Hub", "Hub")],
      navQuant: [ui("Quant 量化", "Quant")],
      navInterview: [ui("技术面试", "Interview")],
      navSysDesign: [ui("系统设计", "SysDesign")],
      navDdia: ["DDIA 2e"],
      railLearnLbl: [ui("学习", "Learn")],
      railMatrixLbl: [ui("选型表", "Matrix")],
      railNotesLbl: [ui("笔记", "Notes")],
      railPlaybookLbl: [ui("估算表", "Math")],
      heroKicker: ["PREPARATION · THINKING EVOLUTION · PRODUCTION SOLUTION · STAFF DRILLS"],
      heroTitle: [ui("Senior & Staff 系统设计精讲 Studio", "Senior & Staff System Design Studio")],
      heroSub: [
        ui(
          "每道经典高频系统设计均严格遵循「准备 (SLO/估算/Schema) → 推导演化 (V1→V3/权衡) → 生产落地方案 (读写链路/故障隔离) → 交互验收」四阶段精讲。",
          "Every high-frequency case study breaks down strictly into 4 stages: Preparation (SLOs, capacity math & schema) → Thinking (V1→V3 evolution & trade-offs) → Production Solution → Interactive Drills."
        )
      ],
      panoHeading: [ui("10 大经典案例 + 九大缓存模式全景（点击直达）", "10 High-Frequency Cases & 9 Caching Defenses (Click any node)")],
      zoomPanoramaBtn: [ui("🔍 放大全景", "🔍 Zoom Map")],
      tocHeading: [ui("系统设计路线 · 14 个交互章节", "Roadmap · 14 Interactive Chapters")],
      matrixHeading: [ui("10 大经典系统设计横向对比与核心不变量速览", "10-Case Architecture Comparison & Key Invariants Matrix")],
      matrixSub: [ui("从关键指标、主力存储、核心瓶颈与突破方案一眼打通选型条件反射", "Compare workload profiles, primary stores, first bottlenecks, and winning solutions side by side")],
      notesHeading: [ui("个人系统设计白板笔记 (Markdown)", "Personal System Design Whiteboard Notes (Markdown)")],
      notesSub: [ui("点击各案例内的「✍️ 收入笔记」随时汇总你的 Trade-Off 模板，可导出本地留存", "Click 'Add to Notes' inside any case to save Trade-Off rubrics and export Markdown")],
      seedNotesBtn: [ui("✨ 自动生成 45m 模板", "✨ Seed 45m Template")],
      exportNotesBtn: [ui("⬇ 导出 system-design-notes.md", "⬇ Export system-design-notes.md")],
      playbookHeading: [ui("面试官最看重的容量速算数字与 9 大缓存故障清单", "Back-of-the-Envelope Latency Numbers & 9 Caching Failure Modes")],
      playbookSub: [ui("背熟以下常用数量级，白板计算 QPS / RAM / 存储不卡壳；点击模块直达详细拆解", "Anchor your capacity math with crisp constants; click any item to open its deep dive")],
      prevChapterBtn: [ui("← 上一案例", "← Prev")],
      nextChapterBtn: [ui("下一案例 →", "Next →")]
    };
    Object.entries(map).forEach(([id, [txt]]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    });

    renderAll();
    if (state.activeChapterId) renderReader(state.activeChapterId, false);
  }

  function updateStats() {
    const doneCount = state.completed.length;
    const totalCount = CHAPTERS.length;
    const pct = Math.round((doneCount / totalCount) * 100);
    const correctMcqs = (P2.mcqs || []).filter((q) => state.quizAnswers[q.id] === q.answer).length;

    const fill = document.getElementById("overviewProgressFill");
    if (fill) fill.style.width = `${pct}%`;

    const cPill = document.getElementById("statCompletedPill");
    if (cPill) cPill.textContent = ui(`已完成 ${doneCount} / ${totalCount} 课`, `Completed ${doneCount} / ${totalCount}`);
    const qPill = document.getElementById("statQuizPill");
    if (qPill) qPill.textContent = ui(`已刷对 ${correctMcqs} / ${(P2.mcqs || []).length} 道演练题`, `Solved ${correctMcqs} / ${(P2.mcqs || []).length} Drills`);
    const pPill = document.getElementById("statPctPill");
    if (pPill) pPill.textContent = ui(`进度 ${pct}%`, `Progress ${pct}%`);

    const tocMeta = document.getElementById("tocProgressText");
    if (tocMeta) tocMeta.textContent = ui(`${doneCount} / ${totalCount} 已完成`, `${doneCount} / ${totalCount} Done`);

    const contBtn = document.getElementById("continueStudyBtn");
    if (contBtn) {
      const next = CHAPTERS.find((c) => !state.completed.includes(c.id)) || CHAPTERS[0];
      contBtn.textContent = doneCount === 0
        ? ui("开始第 0 课总纲 →", "Start Playbook →")
        : ui(`继续：${t(next.title).slice(0, 18)} →`, `Continue: ${t(next.title).slice(0, 20)} →`);
    }
  }

  function renderPanorama() {
    const el = document.getElementById("panoramaContainer");
    if (el && DIAG) el.innerHTML = DIAG.render("panorama", state.lang);
  }

  function renderToc() {
    const list = document.getElementById("tocList");
    if (!list) return;
    const phaseMap = {};
    (P1.phases || []).forEach((p) => { phaseMap[p.id] = `${p.roman} · ${t(p.title)}`; });

    let lastPhase = null;
    list.innerHTML = CHAPTERS.map((ch) => {
      let sep = "";
      if (ch.phase && ch.phase !== lastPhase) {
        lastPhase = ch.phase;
        sep = `<div class="kp-toc-phase-sep">${esc(phaseMap[ch.phase] || ch.phase)}</div>`;
      } else if (ch.kind === "mock") {
        sep = `<div class="kp-toc-phase-sep">${ui("FINALE · 全真模拟大考", "FINALE · SYSTEM DESIGN MOCK")}</div>`;
      }
      const done = state.completed.includes(ch.id);
      const badge = ch.kind === "intro" ? "00" : ch.kind === "mock" ? "★" : String(ch.num).padStart(2, "0");
      const meta = ch.kind === "intro"
        ? ui("45m 总纲 + 估算", "45m Playbook")
        : ch.kind === "mock"
          ? ui("12 题模拟考", "12-Q Mock")
          : ui(`${ch.caseBadge} · 四阶段全拆`, `${ch.caseBadge} · 4-Stage Guide`);

      return `${sep}
        <button class="kp-toc-item ${done ? "is-done" : ""}" data-open-ch="${ch.id}" type="button">
          <div class="kp-toc-dot">${done ? "✓" : badge}</div>
          <div class="kp-toc-body">
            <div class="kp-toc-title">${esc(t(ch.title))}</div>
            <div class="kp-toc-sub">${esc(t(ch.subtitle))}</div>
          </div>
          <div class="kp-toc-meta">${esc(meta)}</div>
        </button>`;
    }).join("");
  }

  function renderMatrix() {
    const wrap = document.getElementById("matrixTableWrap");
    if (!wrap) return;
    const rows = [
      { id: "sd01", sys: ui("9大缓存防线", "9 Cache Defenses"), ratio: ui("超高读 98% Hit", "Read-heavy >98%"), store: "Caffeine L1 + Redis Cluster + Bloom", crux: ui("穿透/击穿/雪崩/热Key打满单分片", "Penetration / Breakdown / Hot Shard NIC"), sol: ui("Bloom + Singleflight / Logical TTL + Hot Key Split", "Bloom + Singleflight / Logical Exp + Key Split") },
      { id: "sd02", sys: ui("Case 01 分布式限流", "Case 01 Rate Limiter"), ratio: "500k+ Check/s (<2ms)", store: "Redis Lua + etcd Rules", crux: ui("非原子读改写漏放 / Fixed Window 双倍突发", "GET+SET race / 2x boundary spike"), sol: ui("Token Bucket EVALSHA + 本地批取 + Fail-Open", "Atomic Token Bucket + local batch + Fail-Open") },
      { id: "sd03", sys: ui("Case 02 短链引擎", "Case 02 URL Shortener"), ratio: "100:1 (1k W / 100k R)", store: "Redis Edge + Sharded SQL (Hash)", crux: ui("MD5 碰撞读前查重 / `clicks+1` 行锁崩盘", "Hash collisions / sync click update locks"), sol: ui("号段 Range + Feistel Base62 + 302 异步 Kafka", "Range + Feistel Base62 + 302 async Kafka") },
      { id: "sd04", sys: ui("Case 03 实时聊天", "Case 03 Chat & Presence"), ratio: "50M DAU · 10M WS", store: "ScyllaDB Time Bucket + Redis Registry", crux: ui("有状态路由 / 离线防丢 / 好友上线广播风暴", "Cross-GW push / Presence heartbeat storm"), sol: ui("Persist-Before-Notify + 懒加载订阅 + Jitter 断链", "Persist first + visible-only Presence + jitter waves") },
      { id: "sd05", sys: ui("Case 04 信息流 Feed", "Case 04 News Feed"), ratio: "300k R / 5k W", store: "Redis ZSET IDs + Outbox + Ranker", crux: ui("5000万粉丝大 V Push 写放大堵死队列", "50M follower Push amplification stall"), sol: ui("Hybrid Fan-Out (普通 Push + 大 V 读时归并)", "Hybrid Fan-Out (Push normal + Pull celebrities)") },
      { id: "sd06", sys: ui("Case 05 支付与账本", "Case 05 Payment Ledger"), ratio: "ACID (5k–20k TPS)", store: "PostgreSQL Append-Only Ledger", crux: ui("事务持锁调外部 HTTP / 双花 / 平台热账户锁", "SQL locks across HTTP / double charge / hot row"), sol: ui("BIGINT分 + DB外PSP调用 + 复式分录 + 64子桶", "Non-Tx PSP + Double-Entry + 64 sub-accounts") },
      { id: "sd07", sys: ui("Case 06 通知中心", "Case 06 Notify Hub"), ratio: "100M+ / day Spikes", store: "Priority Kafka P0/P1/P2 + Delay ZSET", crux: ui("5000万营销推送引发 OTP 队头阻塞 + 厂商 429", "Promo blasts starve 2FA OTP / Vendor 429"), sol: ui("物理级联隔离 + 厂商令牌桶 + 410 Token 自动清洗", "Priority isolation + Token Bucket + 410 prune") },
      { id: "sd08", sys: ui("Case 07 搜索与联想", "Case 07 Search & Trie"), ratio: "10x Keystroke Amp", store: "Memory Top-K Trie + ES (BM25 + HNSW)", crux: ui("全表 LIKE 扫 / `from+size` 深分页 OOM", "SQL LIKE / deep `from+size` merge OOM"), sol: ui("Trie 节点预存 Top-10 + RRF 融合 + `search_after`", "Precomputed Trie + BM25/Vector RRF + search_after") },
      { id: "sd09", sys: ui("Case 08 订票与 10M 秒杀", "Case 08 Booking & 10M"), ratio: "10M Edge → 10k DB", store: "CDN + Sharded Redis Lua + PG Hold", crux: ui("10M 脉冲直冲单行排他锁 / TOCTOU 超卖", "Single-row lock meltdown / oversell race"), sol: ui("四层漏斗 (`local_sold_out` + Redis拆桶 + 条件更新)", "4-layer funnel + `WHERE stock>=qty` last guard") },
      { id: "sd10", sys: ui("Case 09 实时行情风控", "Case 09 Risk & Feed"), ratio: "1M Streams · 500k Tick/s", store: "Kafka + Flink RocksDB + Timescale/CH", crux: ui("乱序 K 线歪算 / 巨鲸倾斜 / 百万推流 OOM", "Out-of-order lag / single key skew / slow socket"), sol: ui("Event-Time Watermark + 加盐预聚合 + 100ms 合帧", "Event-Time + 2-phase salt + 100ms conflation") },
      { id: "sd11", sys: ui("Case 10 企业 AI Agent", "Case 10 Enterprise AI"), ratio: "<1.2s TTFT + ACID", store: "PG/Vector + Redis ACL Cache + OTel", crux: ui("提示注入套密 / LLM 算错退款 / 无评估盲上线", "ACL prompt leaks / LLM math bugs / un-gated deploys"), sol: ui("Pre-Retrieval ACL + 确定性代码 + 审批 + Eval CI", "Pre-ACL filter + deterministic math + Approval + CI") }
    ];

    wrap.innerHTML = `
      <table class="kp-table">
        <thead>
          <tr>
            <th>${ui("系统案例", "Case Study")}</th>
            <th>${ui("量级与特征", "Scale Profile")}</th>
            <th>${ui("主力技术栈", "Primary Stack")}</th>
            <th>${ui("核心瓶颈 (First Break)", "First Bottleneck")}</th>
            <th>${ui("Offer 级破局架构", "Winning Architecture")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((r) => `
            <tr style="cursor:pointer" data-open-ch="${r.id}">
              <td><strong style="color:var(--kp-purple)">${esc(r.sys)} →</strong></td>
              <td><code>${esc(r.ratio)}</code></td>
              <td>${esc(r.store)}</td>
              <td>${esc(r.crux)}</td>
              <td>${esc(r.sol)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>`;
  }

  function renderPlaybook() {
    const el = document.getElementById("playbookContent");
    if (!el) return;
    const nums = P1.introModule.cheatsheetNumbers || [];
    const sd01 = MODULES.find((m) => m.id === "sd01");
    el.innerHTML = `
      <div class="kp-capacity-grid" style="margin-bottom:20px">
        ${nums.map((n) => `
          <div class="kp-capacity-tile">
            <div class="kp-capacity-tile__label">${esc(t(n.label))}</div>
            <div class="kp-capacity-tile__val">${esc(n.val)}</div>
            <div class="kp-capacity-tile__sub">${esc(t(n.sub))}</div>
          </div>`).join("")}
      </div>
      ${sd01 ? `
        <div class="kp-toc-card">
          <div class="kp-toc-card__head">
            <span>${ui("KB 9 大缓存故障与分布式对策完整速查 (点击打开 sd01 精讲)", "KB 9 Caching Failure Modes Reference (Click to open sd01)")}</span>
            <button class="kp-btn-soft" data-open-ch="sd01" type="button">${ui("打开 sd01 →", "Open sd01 →")}</button>
          </div>
          <pre class="kp-code-block" style="margin:0;border-radius:10px"><code>${esc(sd01.preparation.apiAndSchema[0].code)}</code></pre>
        </div>` : ""}`;
  }

  function renderNotesEditor() {
    const ed = document.getElementById("notesEditor");
    if (ed && ed.value !== state.notes) ed.value = state.notes;
  }

  function appendToNotes(snippet) {
    const prefix = state.notes.trim() ? "\n\n" : "";
    state.notes = `${state.notes}${prefix}${snippet}`;
    localStorage.setItem(KEYS.notes, state.notes);
    renderNotesEditor();
  }

  function renderAll() {
    updateStats();
    renderPanorama();
    renderToc();
    renderMatrix();
    renderPlaybook();
    renderNotesEditor();
  }

  // ---------- Audio & Lightbox ----------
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

  // ---------- Interactive Exercises ----------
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
        <div class="kp-explain-box" ${saved === undefined ? "hidden" : ""}>${mdInline(t(qObj.explanation))}</div>
      </div>`;
  }

  function renderClozeCard(clozeId, c) {
    const chips = c.chips || [];
    const saved = state.quizAnswers[clozeId];
    const answered = saved !== undefined;
    const isRight = answered && saved === c.answerIdx;
    const blankTxt = answered ? esc(t(chips[saved])) : ui("点击下方设计模式补全", "Select a concept chip");
    return `
      <div class="kp-exercise-card" data-cloze-id="${clozeId}" data-answer="${c.answerIdx}">
        <div class="kp-exercise-tag">${ui("架构核心填空 · Cloze Check", "Architecture Concept Check")}</div>
        <p class="kp-cloze-sentence">
          ${mdInline(t(c.promptBefore))}
          <span class="kp-cloze-blank ${answered ? (isRight ? "is-correct" : "is-wrong") : ""}">${blankTxt}</span>
          ${mdInline(t(c.promptAfter))}
        </p>
        <div class="kp-chip-bank">
          ${chips.map((ch, idx) => `
            <button class="kp-word-chip ${saved === idx ? "is-used" : ""}" data-cloze-chip="${idx}" type="button">${esc(t(ch))}</button>`).join("")}
        </div>
        <div class="kp-explain-box" ${answered && isRight ? "" : "hidden"}>✓ ${mdInline(t(c.explanation))}</div>
      </div>`;
  }

  function renderInteractiveExercise(mod) {
    const ex = mod.interactive;
    if (!ex) return "";
    const exId = `int-${mod.id}`;
    if (ex.type === "order") {
      const items = ex.items || [];
      const orderIdx = items.map((_, i) => i);
      if (orderIdx.length > 1) orderIdx.push(orderIdx.shift());
      return `
        <div class="kp-exercise-card" data-order-id="${exId}">
          <div class="kp-exercise-tag">${ui("架构流程排序 · Ordering", "Execution Sequence Ordering")}</div>
          <h3 style="margin:6px 0 12px;font-size:1rem">${esc(t(ex.title))}</h3>
          <div class="kp-order-list">
            ${orderIdx.map((origIdx) => `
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
            <button class="kp-btn-primary" data-check-order="${exId}" type="button">${ui("核对架构链路", "Verify Pipeline")}</button>
            <span class="kp-order-status" style="font-size:0.85rem;font-weight:600"></span>
          </div>
          <div class="kp-explain-box" hidden>${mdInline(t(ex.explanation))}</div>
        </div>`;
    }
    if (ex.type === "match") {
      const pairs = ex.pairs || [];
      const rightIndices = pairs.map((_, i) => (i + 1) % pairs.length);
      return `
        <div class="kp-exercise-card" data-match-id="${exId}">
          <div class="kp-exercise-tag">${ui("组件职责配对 · Matching", "Pattern Matching")}</div>
          <h3 style="margin:6px 0 12px;font-size:1rem">${esc(t(ex.title))}</h3>
          <div class="kp-match-rows">
            ${pairs.map((p, idx) => `
              <div class="kp-match-row" data-pair-idx="${idx}">
                <div style="font-weight:600;font-size:0.9rem">${esc(t(p.left))}</div>
                <select class="kp-match-select" data-row="${idx}" style="padding:8px 10px;border-radius:10px;border:1.5px solid var(--kp-border);background:var(--kp-surface);color:var(--kp-text);font-size:0.85rem;width:100%">
                  <option value="">${ui("-- 请选择匹配架构目标 --", "-- Select match --")}</option>
                  ${rightIndices.map((ri) => `<option value="${ri}">${esc(t(pairs[ri].right))}</option>`).join("")}
                </select>
              </div>`).join("")}
          </div>
          <div style="margin-top:12px;display:flex;gap:10px;align-items:center">
            <button class="kp-btn-primary" data-check-match="${exId}" type="button">${ui("核对配对", "Check Matches")}</button>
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
    return `
      <div class="kp-block">
        <div class="kp-lesson-header__top">
          <div>
            <div class="kp-course-tag">MODULE 00 · 45-MIN OFFER PLAYBOOK</div>
            <h1 style="margin:6px 0">${esc(t(intro.title))}</h1>
            <p class="kp-lesson-sub">${esc(t(intro.subtitle))}</p>
          </div>
          <button class="kp-listen-pill" data-speak="${esc(t(intro.hook.body))}" type="button">🔊 ${ui("收听", "Listen")}</button>
        </div>
        <div class="kp-case-box">
          <div class="kp-case-box__kicker">${esc(t(intro.hook.heading))}</div>
          <p style="margin:6px 0 0;line-height:1.68">${mdInline(t(intro.hook.body))}</p>
        </div>
        <h3 style="margin-top:18px">${ui("必背容量速算锚点", "Anchor Numbers for Back-of-the-Envelope Math")}</h3>
        <div class="kp-capacity-grid">
          ${(intro.cheatsheetNumbers || []).map((n) => `
            <div class="kp-capacity-tile">
              <div class="kp-capacity-tile__label">${esc(t(n.label))}</div>
              <div class="kp-capacity-tile__val">${esc(n.val)}</div>
              <div class="kp-capacity-tile__sub">${esc(t(n.sub))}</div>
            </div>`).join("")}
        </div>
      </div>

      ${(intro.warmups || []).map((w, idx) =>
        w.type === "cloze"
          ? `<div class="kp-block">${renderClozeCard(w.id, w)}</div>`
          : `<div class="kp-block">${renderMcqCard(w, idx + 1)}</div>`
      ).join("")}`;
  }

  function buildCaseHtml(mod) {
    const prep = mod.preparation || {};
    const think = mod.thinking || {};
    const sol = mod.solution || {};
    const modMcqs = (P2.mcqs || []).filter((q) => q.moduleId === mod.id);
    const tabs = prep.apiAndSchema || [];

    const speakText = `${t(mod.title)}. ${t(think.naiveApproach)} ${t(sol.writePath)}`;

    return `
      <!-- Header -->
      <div class="kp-block">
        <div class="kp-lesson-header__top">
          <div>
            <div class="kp-course-tag">${esc(mod.caseBadge || `CASE ${mod.num}`)}</div>
            <h1 style="margin:6px 0">${esc(t(mod.title))}</h1>
            <p class="kp-lesson-sub">${esc(t(mod.subtitle))}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="kp-listen-pill" data-speak="${esc(speakText)}" type="button">🔊 ${ui("收听精讲", "Listen")}</button>
            <button class="kp-tool-btn" data-note-case="${mod.id}" type="button">✍️ ${ui("收入笔记", "Add to Notes")}</button>
          </div>
        </div>

        <div class="kp-sd-stage-bar">
          <a class="kp-sd-badge kp-sd-badge--prep" href="#stage-prep-${mod.id}">1 · Preparation (${ui("准备/数学/DDL", "Req & Math")})</a>
          <a class="kp-sd-badge kp-sd-badge--think" href="#stage-think-${mod.id}">2 · Thinking (${ui("瓶颈→演化→权衡", "V1→V3 & Trade-offs")})</a>
          <a class="kp-sd-badge kp-sd-badge--sol" href="#stage-sol-${mod.id}">3 · Solution (${ui("生产图/读写/深挖", "Diagram & Deep Dive")})</a>
          <a class="kp-sd-badge kp-sd-badge--drill" href="#stage-drill-${mod.id}">4 · Drills (${ui("交互实战检验", "Drills & Feynman")})</a>
        </div>

        <div class="kp-block-foot" style="margin-top:10px">
          <button class="kp-source-toggle" data-toggle-src="src-${mod.id}" type="button">▶ ${ui("来源：office-ratio KB 系统设计剧本与大厂真题", "Source: KB System Design Playbook & Scenarios")}</button>
          <div class="kp-source-drawer" id="src-${mod.id}" hidden>
            <div class="kp-source-card">
              <span class="kp-source-pill">office-ratio-miniapp</span>
              ${ui(
                "依据 KB《System Design Playbook》《9 Caching Failure Modes》《10 Typical Scenarios (Expedia/10M QPS/Crypto/Risk)》及《H1/H2 AI Agent》实战模板编排。",
                "Synthesized from KB System Design Playbook, 9 Caching Failure Modes, 10 Typical Scenarios (Expedia / 10M QPS / Crypto / Risk) & H1/H2 AI Agent blueprints."
              )}
            </div>
          </div>
        </div>
      </div>

      <!-- STAGE 1: PREPARATION -->
      <div class="kp-block" id="stage-prep-${mod.id}">
        <div class="kp-sd-stage-bar"><span class="kp-sd-badge kp-sd-badge--prep">STAGE 1 · PREPARATION (${ui("需求澄清 · 容量估算 · API & Schema", "Scope · Capacity Math · API & Schema")})</span></div>
        <h3 style="margin-top:6px">${ui("1.1 功能边界与非功能性 SLO", "1.1 Scope & Non-Functional SLOs")}</h3>
        <ul class="kp-bullet-list">
          ${((prep.requirements && (prep.requirements[state.lang] || prep.requirements.zh)) || []).map((r) => `<li>${mdInline(r)}</li>`).join("")}
        </ul>

        ${prep.capacityMath && prep.capacityMath.length ? `
          <h3 style="margin-top:16px">${ui("1.2 白板容量估算 (Back-of-the-Envelope Math)", "1.2 Capacity Math & Bounds")}</h3>
          <div class="kp-capacity-grid">
            ${prep.capacityMath.map((c) => `
              <div class="kp-capacity-tile">
                <div class="kp-capacity-tile__label">${esc(t(c.label))}</div>
                <div class="kp-capacity-tile__val">${esc(c.value)}</div>
                <div class="kp-capacity-tile__sub">${esc(t(c.formula))}</div>
              </div>`).join("")}
          </div>` : ""}

        ${tabs.length ? `
          <h3 style="margin-top:18px">${ui("1.3 核心数据 Schema / API 契约", "1.3 Data Model, Indexes & Contracts")}</h3>
          <div class="kp-code-box" data-codebox="${mod.id}">
            <div class="kp-code-tabs">
              ${tabs.map((tb, idx) => `<button class="kp-code-tab ${idx === 0 ? "active" : ""}" data-tab-idx="${idx}" type="button">${esc(tb.lang)}</button>`).join("")}
            </div>
            ${tabs.map((tb, idx) => `
              <pre class="kp-code-block" data-pane-idx="${idx}" ${idx === 0 ? "" : "hidden"}><code>${esc(tb.code)}</code></pre>
            `).join("")}
          </div>` : ""}
      </div>

      <!-- STAGE 2: THINKING -->
      <div class="kp-block" id="stage-think-${mod.id}">
        <div class="kp-sd-stage-bar"><span class="kp-sd-badge kp-sd-badge--think">STAGE 2 · THINKING PROCESS (${ui("从极简 V1 发现瓶颈到逐级演化与权衡", "V1 Bottlenecks → V2/V3 Evolution → Trade-Offs")})</span></div>

        <div class="kp-case-box" style="margin-top:10px">
          <div class="kp-case-box__kicker">${ui("2.1 最初朴素做法 (Naive V1 MVP)", "2.1 Naive V1 Starting Point")}</div>
          <p style="margin:4px 0 0;line-height:1.65">${mdInline(t(think.naiveApproach))}</p>
        </div>

        <div class="kp-boundary-note" style="margin-top:12px">
          <strong style="display:block;margin-bottom:4px">🔥 ${ui("2.2 为什么 V1 在规模扩张时会首先崩溃 (First Bottlenecks)", "2.2 Why V1 Breaks Under Load (First Bottlenecks)")}</strong>
          <span>${mdInline(t(think.bottlenecks))}</span>
        </div>

        <h3 style="margin-top:16px">${ui("2.3 架构逐步演化路径 (V1 → V2 → V3)", "2.3 Step-by-Step Architectural Evolution")}</h3>
        <div style="display:grid;gap:10px">
          ${(think.evolutionSteps || []).map((st) => `
            <div class="kp-swe-box">
              <strong style="color:var(--kp-purple);display:block;margin-bottom:4px">${esc(st.stage)}</strong>
              <span>${mdInline(t(st.desc))}</span>
            </div>`).join("")}
        </div>

        ${think.tradeoffTable ? `
          <div class="kp-table-wrap" style="margin-top:16px">
            <table class="kp-table">
              <thead>
                <tr>${(think.tradeoffTable.headers[state.lang] || think.tradeoffTable.headers.zh).map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${(think.tradeoffTable.rows || []).map((r) => `
                  <tr>${(r[state.lang] || r.zh).map((cell) => `<td>${mdInline(cell)}</td>`).join("")}</tr>
                `).join("")}
              </tbody>
            </table>
            ${think.tradeoffTable.caption ? `<div class="kp-table-caption">${esc(t(think.tradeoffTable.caption))}</div>` : ""}
          </div>` : ""}
      </div>

      <!-- STAGE 3: PRODUCTION SOLUTION -->
      <div class="kp-block" id="stage-sol-${mod.id}">
        <div class="kp-sd-stage-bar"><span class="kp-sd-badge kp-sd-badge--sol">STAGE 3 · PRODUCTION SOLUTION (${ui("全貌架构图 · 端到端读写流 · Staff 深挖与追问", "Architecture SVG · Read/Write Flows · Staff Deep Dives")})</span></div>

        <div class="kp-diagram-bar" style="margin-top:10px">
          <h3>${ui("3.1 生产级全貌架构图", "3.1 Production Architecture Blueprint")}</h3>
          <button class="kp-btn-soft" data-zoom-diag="${mod.diagramKey}" type="button">🔍 ${ui("全屏放大", "Expand SVG")}</button>
        </div>
        <div class="kp-diagram-frame">
          ${DIAG ? DIAG.render(mod.diagramKey, state.lang) : ""}
        </div>

        <div style="display:grid;gap:12px;margin-top:16px">
          <div class="kp-case-box">
            <div class="kp-case-box__kicker">📖 ${ui("3.2 核心读链路 (Read Path)", "3.2 End-to-End Read Path")}</div>
            <p style="margin:4px 0 0;line-height:1.65">${mdInline(t(sol.readPath))}</p>
          </div>
          <div class="kp-case-box">
            <div class="kp-case-box__kicker">✏️ ${ui("3.3 核心写链路 (Write Path)", "3.3 End-to-End Write Path")}</div>
            <p style="margin:4px 0 0;line-height:1.65">${mdInline(t(sol.writePath))}</p>
          </div>
        </div>

        ${sol.deepDives && sol.deepDives.length ? `
          <h3 style="margin-top:18px">${ui("3.4 Staff+ 核心深挖专题 (Deep Dives)", "3.4 Staff+ Technical Deep Dives")}</h3>
          <div style="display:grid;gap:10px">
            ${sol.deepDives.map((d) => `
              <div class="kp-swe-box">
                <strong style="display:block;margin-bottom:4px">${mdInline(t(d.title))}</strong>
                <span>${mdInline(t(d.body))}</span>
              </div>`).join("")}
          </div>` : ""}

        ${sol.failureModes ? `
          <div class="kp-boundary-note" style="margin-top:14px">
            <strong style="display:block;margin-bottom:4px">🛡️ ${ui("3.5 极端故障隔离与兜底", "3.5 Failure Modes & Graceful Degradation")}</strong>
            <span>${mdInline(t(sol.failureModes))}</span>
          </div>` : ""}

        ${sol.followUps && sol.followUps.length ? `
          <h3 style="margin-top:18px">${ui("3.6 面试官杀手锏追问 (Follow-Up Probes)", "3.6 Classic Interviewer Follow-Ups")}</h3>
          <div class="kp-qa-list">
            ${sol.followUps.map((f) => `
              <div class="kp-qa-card">
                <div class="kp-qa-card__q">${mdInline(t(f.q))}</div>
                <div class="kp-qa-card__a">${mdInline(t(f.a))}</div>
              </div>`).join("")}
          </div>` : ""}
      </div>

      <!-- STAGE 4: DRILLS -->
      <div id="stage-drill-${mod.id}"></div>
      ${mod.cloze ? `<div class="kp-block">${renderClozeCard(`cloze-${mod.id}`, mod.cloze)}</div>` : ""}
      ${mod.interactive ? `<div class="kp-block">${renderInteractiveExercise(mod)}</div>` : ""}
      ${modMcqs.length ? `<div class="kp-block">
        <h3 style="margin-top:0">${ui("阶段 4 · 架构场景选择题实测", "Stage 4 · Architecture Scenario Check")}</h3>
        <div style="display:grid;gap:16px">
          ${modMcqs.map((q, idx) => renderMcqCard(q, idx + 1)).join("")}
        </div>
      </div>` : ""}

      ${mod.feynman ? `
        <div class="kp-block">
          <div class="feynman-panel">
            <h3 style="margin-top:0">🎙 ${ui("白板口述费曼检验 (60 秒脱口而出)", "Whiteboard Feynman Challenge (60s Pitch)")}</h3>
            <p style="line-height:1.65">${mdInline(t(mod.feynman.prompt))}</p>
            <textarea rows="4" placeholder="${ui("尝试写出你的核心架构逻辑、权衡与故障对策...", "Draft your 60-second pitch before checking the rubric...")}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--kp-border);background:var(--kp-surface);color:var(--kp-text);font-family:inherit;font-size:0.9rem;margin-bottom:10px"></textarea>
            <button class="kp-btn-soft" data-reveal-feyn="${mod.id}" type="button">${ui("展开 Offer 级参考表达", "Reveal Offer-Level Rubric")}</button>
            <div class="kp-explain-box" id="feyn-${mod.id}" hidden style="margin-top:12px">${mdInline(t(mod.feynman.guide))}</div>
          </div>
        </div>` : ""}
    `;
  }

  function pickMockMcqs() {
    if (state.mockIds.length === 12) return state.mockIds.map((id) => P2.mcqs.find((q) => q.id === id)).filter(Boolean);
    const chosen = MODULES.map((m) => {
      const pool = (P2.mcqs || []).filter((q) => q.moduleId === m.id);
      return pool[Math.floor(Math.random() * pool.length)];
    }).filter(Boolean);
    state.mockIds = chosen.map((q) => q.id);
    return chosen;
  }

  function buildMockHtml() {
    const qs = pickMockMcqs();
    const answered = qs.filter((q) => state.quizAnswers[q.id] !== undefined).length;
    const score = qs.filter((q) => state.quizAnswers[q.id] === q.answer).length;
    return `
      <div class="kp-block">
        <div class="kp-lesson-header__top">
          <div>
            <div class="kp-course-tag">FINAL MOCK · 12 ARCHITECTURE PROBES</div>
            <h1 style="margin:6px 0">${ui("全真系统设计 12 题综合测试", "System Design 12-Question Mock")}</h1>
            <p class="kp-lesson-sub">${ui(`已答 ${answered} / ${qs.length} 题 · 当前正确 ${score} / ${qs.length}`, `Answered ${answered} / ${qs.length} · Score ${score} / ${qs.length}`)}</p>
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
        ? (idx < CHAPTERS.length - 1 ? ui("✓ 已完成 · 下一案例 →", "✓ Completed · Next →") : ui("✓ 全部案例已通关！", "✓ All Complete!"))
        : (idx < CHAPTERS.length - 1 ? ui("✓ 标记完成并下一章", "✓ Complete & Next") : ui("✓ 标记完成本案例", "✓ Mark Complete"));
    }

    if (ch.kind === "intro") stream.innerHTML = buildIntroHtml();
    else if (ch.kind === "mock") stream.innerHTML = buildMockHtml();
    else stream.innerHTML = buildCaseHtml(ch.data);

    if (scrollTop) stream.scrollTop = 0;
  }

  function closeReader() {
    window.speechSynthesis && window.speechSynthesis.cancel();
    state.activeChapterId = null;
    document.getElementById("kpReaderView").hidden = true;
    document.getElementById("kpOverviewShell").hidden = false;
    history.replaceState(null, "", "sysdesign.html");
    renderAll();
  }

  function bindEvents() {
    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
    document.getElementById("readerThemeBtn")?.addEventListener("click", toggleTheme);

    const handleLang = () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      applyLang();
    };
    document.getElementById("langSwitchBtn")?.addEventListener("click", handleLang);
    document.getElementById("readerLangBtn")?.addEventListener("click", handleLang);

    document.getElementById("kpRail")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (!btn) return;
      state.activeTab = btn.dataset.tab;
      document.querySelectorAll(".kp-rail__btn").forEach((b) => b.classList.toggle("active", b === btn));
      const tabIds = { learn: "tabLearn", matrix: "tabMatrix", notes: "tabNotes", playbook: "tabPlaybook" };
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

    document.getElementById("notesEditor")?.addEventListener("input", (e) => {
      state.notes = e.target.value;
      localStorage.setItem(KEYS.notes, state.notes);
    });

    document.getElementById("seedNotesBtn")?.addEventListener("click", () => {
      const tpl = [
        `# ${ui("45 分钟 System Design 通用答题模板", "45-Minute System Design Answer Template")}`,
        "",
        `## 1. Preparation (12m)`,
        `- Functional MVP (3 bullets max) + Non-Functional SLOs (Read/Write QPS, P99, Consistency vs Availability)`,
        `- Capacity Math: Peak = 3-5x Avg; RAM/Storage anchor (1B x 1KB = 1TB)`,
        `- API Endpoints + Primary Table Partition/Shard Keys`,
        "",
        `## 2. Thinking & Evolution (15m)`,
        `- Start with V1 Monolith + PG + Redis → Identify first bottleneck (row lock, fan-out, hot shard NIC)`,
        `- Evolve to V2/V3 with explicit Trade-offs`,
        "",
        `## 3. Solution & Staff Self-Audit (18m)`,
        `- Read Path vs Write Path + Idempotency + Outbox + Load Shedding Switches`
      ].join("\n");
      appendToNotes(tpl);
    });

    document.getElementById("exportNotesBtn")?.addEventListener("click", () => {
      const blob = new Blob([state.notes || "# System Design Notes\n"], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "system-design-notes.md";
      a.click();
      URL.revokeObjectURL(url);
    });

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

    document.body.addEventListener("click", (e) => {
      const jumpEl = e.target.closest("[data-open-ch], [data-jump]");
      if (jumpEl) {
        const target = jumpEl.dataset.openCh || jumpEl.dataset.jump;
        if (CHAPTERS.some((c) => c.id === target)) {
          openChapter(target);
          return;
        }
      }

      const noteBtn = e.target.closest("[data-note-case]");
      if (noteBtn) {
        const m = MODULES.find((x) => x.id === noteBtn.dataset.noteCase);
        if (m) {
          appendToNotes(`## ${m.id.toUpperCase()} · ${t(m.title)}\n- **Bottleneck**: ${t(m.thinking?.bottlenecks)}\n- **Write Path**: ${t(m.solution?.writePath)}`);
          noteBtn.textContent = ui("✓ 已加入笔记", "✓ Saved!");
        }
        return;
      }

      const tabBtn = e.target.closest("[data-tab-idx]");
      if (tabBtn) {
        const box = tabBtn.closest(".kp-code-box");
        const targetIdx = tabBtn.dataset.tabIdx;
        box.querySelectorAll(".kp-code-tab").forEach((b) => b.classList.toggle("active", b === tabBtn));
        box.querySelectorAll(".kp-code-block").forEach((pre) => { pre.hidden = pre.dataset.paneIdx !== targetIdx; });
        return;
      }

      const speakBtn = e.target.closest("[data-speak]");
      if (speakBtn) {
        speakText(speakBtn, speakBtn.dataset.speak);
        return;
      }

      const srcBtn = e.target.closest("[data-toggle-src]");
      if (srcBtn) {
        const drawer = document.getElementById(srcBtn.dataset.toggleSrc);
        if (drawer) {
          drawer.hidden = !drawer.hidden;
          srcBtn.textContent = (drawer.hidden ? "▶ " : "▼ ") + srcBtn.textContent.replace(/^[▶▼]\s*/, "");
        }
        return;
      }

      const zoomBtn = e.target.closest("[data-zoom-diag]");
      if (zoomBtn) {
        openLightbox(zoomBtn.dataset.zoomDiag);
        return;
      }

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

      const moveBtn = e.target.closest("[data-move]");
      if (moveBtn) {
        const row = moveBtn.closest(".kp-order-card");
        const list = row.parentElement;
        if (moveBtn.dataset.move === "up" && row.previousElementSibling) list.insertBefore(row, row.previousElementSibling);
        if (moveBtn.dataset.move === "down" && row.nextElementSibling) list.insertBefore(row.nextElementSibling, row);
        return;
      }

      const checkOrder = e.target.closest("[data-check-order]");
      if (checkOrder) {
        const card = checkOrder.closest(".kp-exercise-card");
        const ok = [...card.querySelectorAll(".kp-order-card")].every((r, idx) => Number(r.dataset.origIdx) === idx);
        const st = card.querySelector(".kp-order-status");
        if (st) {
          st.textContent = ok ? ui("✓ 架构链路完全正确！", "✓ Sequence Verified!") : ui("× 顺序有误，请调整重试", "× Out of order, adjust and retry");
          st.style.color = ok ? "var(--kp-sage)" : "#d94646";
        }
        const exp = card.querySelector(".kp-explain-box");
        if (exp && ok) exp.hidden = false;
        return;
      }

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
            ? ui(`✓ 全部 ${hits} 组架构配对正确！`, `✓ All ${hits} matched!`)
            : ui(`${hits} / ${selects.length} 组正确，请修正标红行`, `${hits} / ${selects.length} matched — fix highlighted`);
          st.style.color = hits === selects.length ? "var(--kp-sage)" : "#d94646";
        }
        const exp = card.querySelector(".kp-explain-box");
        if (exp && hits === selects.length) exp.hidden = false;
        return;
      }

      const feynBtn = e.target.closest("[data-reveal-feyn]");
      if (feynBtn) {
        const box = document.getElementById(`feyn-${feynBtn.dataset.revealFeyn}`);
        if (box) box.hidden = !box.hidden;
        return;
      }

      if (e.target.id === "reshuffleMockBtn") {
        state.mockIds = [];
        const qs = pickMockMcqs();
        qs.forEach((q) => { delete state.quizAnswers[q.id]; });
        saveJson(KEYS.quiz, state.quizAnswers);
        renderReader("sdchk", true);
      }
    });
  }

  initStreak();
  applyTheme();
  bindEvents();
  applyLang();

  const initialHash = location.hash ? location.hash.slice(1) : "";
  if (initialHash && CHAPTERS.some((c) => c.id === initialHash)) {
    openChapter(initialHash, false);
  }
})();
