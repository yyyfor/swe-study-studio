/* ============================================================
   KnowPi × StudyStudio Unified 4-Track Hub Controller (hub.js)
   Tracks live progress across:
     1) Quant Route 03 (quant.html)
     2) Senior SWE Interview Studio (interview.html)
     3) Staff System Design Studio (sysdesign.html)
     4) DDIA 2e Visual Guide (ddia.html)
   ============================================================ */

(function () {
  const KEY_LANG = "studyhub_lang_v1";
  const KEY_THEME = "ddia2e_theme_v1";

  const state = {
    lang: localStorage.getItem(KEY_LANG) === "en" ? "en" : "zh",
    theme: localStorage.getItem(KEY_THEME) === "dark" ? "dark" : "light"
  };

  const els = {
    hubRoot: document.getElementById("hubRoot"),
    hubStreak: document.getElementById("hubStreak"),
    themeToggle: document.getElementById("themeToggle"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon")
  };

  function t(zh, en) {
    return state.lang === "en" ? en : zh;
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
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
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-lang-btn") === lang);
    });
    const navDict = {
      navHub: t("首页 Hub", "Hub"),
      navQuant: t("Quant 量化", "Quant"),
      navInterview: t("技术面试", "Interview"),
      navSysDesign: t("系统设计", "SysDesign"),
      navDdia: "DDIA 2e"
    };
    document.querySelectorAll("[data-hub-i18n]").forEach((el) => {
      const k = el.getAttribute("data-hub-i18n");
      if (navDict[k]) el.textContent = navDict[k];
    });
    renderHub();
  }

  function readStreakValue(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      if (typeof parsed === "number") return parsed;
      if (parsed && typeof parsed.count === "number") return parsed.count;
      return 0;
    } catch {
      return Number(localStorage.getItem(key) || 0) || 0;
    }
  }

  function getProgressStats() {
    // Track 1: Quant
    const qCompleted = loadJSON("quant_completed_ch_v1", []);
    const qFlags = loadJSON("quant_flags_v1", []);
    const qNotes = loadJSON("quant_notes_v1", {});
    const qStreak = readStreakValue("quant_streak_v1");
    const qNoteCount = Object.values(qNotes).filter((n) => n && n.text && n.text.trim().length > 0).length;

    // Track 2: Technical Interview Studio
    const ivCompleted = loadJSON("interview_completed_v1", []);
    const ivMastered = loadJSON("interview_qa_mastered_v1", []);
    const ivStreak = readStreakValue("interview_streak_v1");

    // Track 3: System Design Studio
    const sdCompleted = loadJSON("sysdesign_completed_v1", []);
    const sdQuiz = loadJSON("sysdesign_quiz_answers_v1", {});
    const sdStreak = readStreakValue("sysdesign_streak_v1");

    // Track 4: DDIA 2e
    const ddiaMastered = loadJSON("ddia2e_mastered_takeaways_v1", []);
    const ddiaQuiz = loadJSON("ddia2e_quiz_answers_v1", {});

    return {
      totalStreak: Math.max(qStreak, ivStreak, sdStreak),
      quantChaptersDone: Array.isArray(qCompleted) ? qCompleted.length : 0,
      quantChaptersTotal: 22,
      quantFlags: Array.isArray(qFlags) ? qFlags.length : 0,
      quantNotes: qNoteCount,
      ivDone: Array.isArray(ivCompleted) ? ivCompleted.length : 0,
      ivTotal: 14,
      ivMasteredQas: Array.isArray(ivMastered) ? ivMastered.length : 0,
      sdDone: Array.isArray(sdCompleted) ? sdCompleted.length : 0,
      sdTotal: 14,
      sdQuizCount: Object.keys(sdQuiz).length,
      ddiaTakeaways: Array.isArray(ddiaMastered) ? ddiaMastered.length : 0,
      ddiaQuizAnswered: Object.keys(ddiaQuiz).length
    };
  }

  const BRIDGE_ROWS = [
    {
      left: { zh: "DDIA Ch 08 · MVCC Write Skew & 2PC", en: "DDIA Ch 08 · MVCC Write Skew & 2PC" },
      leftHref: "ddia.html#ch08",
      mid: { zh: "Interview i08 · PG 在线迁移与 SSI", en: "Interview i08 · PG Online DDL & SSI" },
      midHref: "interview.html#i08",
      right: { zh: "SysDesign Case 05 · 复式不可变账本", en: "SysDesign Case 05 · Double-Entry Ledger" },
      rightHref: "sysdesign.html#sd06",
      why: {
        zh: "PostgreSQL Repeatable Read 的 Write Skew 与银行账务防双花同出一源：要么升格 SSI / `SELECT FOR UPDATE`，要么短事务 CAS + 借贷平衡表校验。",
        en: "Postgres Write Skew and ledger double-spending share the exact anomaly: enforce SSI / row locks alongside short-tx CAS & balanced debit/credit rows."
      }
    },
    {
      left: { zh: "DDIA Ch 12–13 · WAL 与事件溯源", en: "DDIA Ch 12–13 · Ordered WAL & Event Sourcing" },
      leftHref: "ddia.html#ch12",
      mid: { zh: "Interview i10 · Kafka Outbox + Debezium CDC", en: "Interview i10 · Kafka Outbox + Debezium CDC" },
      midHref: "interview.html#i10",
      right: { zh: "Quant S09 · L3 MBO 行情簿重建内核", en: "Quant S09 · L3 MBO Book Replay Engine" },
      rightHref: "quant.html?stage=s09",
      why: {
        zh: "无论是消灭跨库双写不一致还是零偏差重建交易所盘口，同源同一条有序不可变 append-only 日志 + 消费端幂等去重是终极解。",
        en: "Both zero-skew L3 market replay and reliable service integration rely on a single append-only WAL/Outbox relayed to idempotent consumers."
      }
    },
    {
      left: { zh: "DDIA Ch 09 · 共识与 Fencing Token", en: "DDIA Ch 09 · Consensus & Fencing Tokens" },
      leftHref: "ddia.html#ch09",
      mid: { zh: "Interview i09 · Redis 锁 GC 僵尸防线", en: "Interview i09 · Redis Lock Fencing Guard" },
      midHref: "interview.html#i09",
      right: { zh: "SysDesign Case 08 · 10M 秒杀纵深防超卖", en: "SysDesign Case 08 · 10M Flash Sale Guard" },
      rightHref: "sysdesign.html#sd09",
      why: {
        zh: "永远别指望应用层 TTL 看门狗保安全：STW GC 暂停唤醒后的僵尸写必须由底层存储校验单调 Fencing Token 或原子 `WHERE stock>=qty` 拦截。",
        en: "Never rely on app-side TTLs for absolute safety: zombie writes past GC pauses must be fenced at storage via monotonic tokens or atomic SQL predicates."
      }
    },
    {
      left: { zh: "Interview i07 · KB J2 RRF 融合 + J5 Top-K", en: "Interview i07 · KB J2 RRF & J5 Top-K" },
      leftHref: "interview.html#i07",
      mid: { zh: "SysDesign Case 07 · 混合检索 & Trie", en: "SysDesign Case 07 · Hybrid Search & Trie" },
      midHref: "sysdesign.html#sd08",
      right: { zh: "SysDesign Case 10 · KB H1/H2 AI Agent", en: "SysDesign Case 10 · KB H1/H2 AI Agent" },
      rightHref: "sysdesign.html#sd11",
      why: {
        zh: "从一行不依赖量纲的 `1/(60+rank)` 工程编码，升级成百亿商品搜素引擎，再加上 Pre-Retrieval ACL 与确定性退款代码，演进成工业 AI 平台。",
        en: "Scale the J2 RRF coding primitive directly into enterprise BM25+HNSW search and ACL-enforced Enterprise RAG & Refund Agents."
      }
    },
    {
      left: { zh: "DDIA Ch 01–02 · p99 尾延迟与记录系统", en: "DDIA Ch 01–02 · p99 Tail Latency" },
      leftHref: "ddia.html#ch02",
      mid: { zh: "Interview i11 · K8s CFS 100ms 节流与零502", en: "Interview i11 · K8s CFS & Graceful Drain" },
      midHref: "interview.html#i11",
      right: { zh: "Quant S14 · p99 VaR vs ES 尾部风险", en: "Quant S14 · VaR vs Expected Shortfall" },
      rightHref: "quant.html?stage=s14",
      why: {
        zh: "平庸工程只看平均值，顶级系统设计盯紧 P99.9 毛刺与极端尾部（无论是容器 CFS 配额冻结，还是金融 Expected Shortfall 尾损）。",
        en: "Averages lie; Staff systems engineering and quantitative risk both converge on diagnosing tail distributions and fat-tail outliers."
      }
    },
    {
      left: { zh: "Interview i01–i04 · Java 21/Python/Kotlin", en: "Interview i01–i04 · Java/Python/Kotlin" },
      leftHref: "interview.html#i01",
      mid: { zh: "Interview i12 · API EMVC + OTel 尾部采样", en: "Interview i12 · EMVC API & OTel Tracing" },
      midHref: "interview.html#i12",
      right: { zh: "SysDesign Case 01/09 · 限流 Lua 与 Flink", en: "SysDesign Case 01/09 · Lua & Flink Risk" },
      rightHref: "sysdesign.html#sd10",
      why: {
        zh: "语言协程或虚拟线程虽然极大便宜了并发阻塞等待，但后端瓶颈仍在下游连接池、CFSQuota 与跨区网络传播，必须配全链路 TraceID 观测。",
        en: "Virtual threads and coroutines scale cheap I/O tasks, but safe production systems still rely on Semaphore bulkheads, API EMVC, and OTel tail traces."
      }
    }
  ];

  function renderHub() {
    const stats = getProgressStats();
    if (els.hubStreak) els.hubStreak.textContent = `⚡ ${stats.totalStreak}`;

    const qPct = Math.round((stats.quantChaptersDone / stats.quantChaptersTotal) * 100);
    const ivPct = Math.round((stats.ivDone / stats.ivTotal) * 100);
    const sdPct = Math.round((stats.sdDone / stats.sdTotal) * 100);
    const dPct = Math.round((stats.ddiaTakeaways / 70) * 100);

    els.hubRoot.innerHTML = `
      <section class="hub-hero">
        <span class="kp-course-tag">KNOWPI × SENIOR SWE STUDIO · 4 INTERACTIVE TRACKS</span>
        <h1>
          ${t("工程师全维进阶工作台。", "Senior SWE Career & Architecture Studio.")}
          <span class="accent-purple">${t("算法 × 运行时 × 系统设计 × 量化金融。", "Runtimes · DSA · System Design · Quant.")}</span>
        </h1>
        <p>
          ${t(
            "融合 office-ratio 知识库、QuantMemo Route 03、大厂高频系统设计与《DDIA 2e》，打造一站式双语 KnowPi 互动微课工作台：含 60 道大厂追问真题、10 大完整 Preparation→Thinking→Solution 架构实战、多语言对照与自动化白板笔记。",
            "Four tightly linked bilingual KnowPi studios grounded in the office-ratio KB, QuantMemo Route 03, 2025–2026 Senior SWE interviews, and DDIA 2e: 60 deep Q&As, 10 end-to-end System Design case studies, Java/Python/Kotlin templates, and persistent Markdown notes."
          )}
        </p>

        <div class="feynman-loop-strip">
          <div class="loop-step">
            <div class="loop-step__num">01 · ${t("双语精讲 + 蓝底 SVG", "READ + COBALT SVGs")}</div>
            <h3>${t("无干扰聚焦阅读 × 语音听课", "Distraction-Free Reader + TTS")}</h3>
            <p>${t("全站 60+ 篇 KnowPi 结构化微课与 50+ 幅蓝底架构矢量图（点击可下钻放大，中英文即时同步切换）。", "60+ focused micro-lessons and 50+ interactive cobalt-blue SVGs with instant 中文/EN switching & audio TTS.")}</p>
          </div>
          <div class="loop-step">
            <div class="loop-step__num">02 · ${t("思考演进 + 5类练习", "THINK + 5 DRILL TYPES")}</div>
            <h3>${t("V1→V3 推演 × 填空排序配对", "V1→V3 Evolution + Drills")}</h3>
            <p>${t("拒绝死记硬背架构框图：每道题均演示单点突破演化与代价权衡，配套单选、填空、排序、配对与模拟大考。", "Master why V1 breaks and how V3 evolves cleanly, tested via MCQs, Cloze, Ordering, Matching & Mock Exams.")}</p>
          </div>
          <div class="loop-step">
            <div class="loop-step__num">03 · ${t("题库沉淀 + MD 导出", "NOTES + MARKDOWN EXPORT")}</div>
            <h3>${t("跨赛道能力图谱全打通", "Exportable Prep Playbooks")}</h3>
            <p>${t("一键将高分解答与架构权衡写入个人长文笔记，随时导出 `.md` 供考前 5 分钟速查突击。", "Collect Q&A rubrics and Trade-Off tables into editable Markdown notes exportable offline before loops.")}</p>
          </div>
        </div>
      </section>

      <section class="courses-grid">
        <!-- Track 1: Technical Interview Studio -->
        <article class="course-card course-card--interview">
          <div>
            <div class="course-card__eyebrow">TRACK 01 · SENIOR SWE HIGH-FREQ INTERVIEW</div>
            <h2>${t("Java / Python / Kotlin + DSA + 云原生中间件面试", "Java / Python / Kotlin + DSA + Cloud & Middleware")}</h2>
            <p class="course-card__desc">
              ${t(
                "涵盖虚拟线程/ZGC/Asyncio/Kotlin 协程、滑窗/图论/DP 与 J1–J5 工程手写、K8s 探针停机与 AWS IRSA/OTel，以及 PG/Redis/Kafka/ES/gRPC。",
                "Deep internals on Java 21/Python/Kotlin, DSA & J1–J5 coding labs, K8s/AWS EKS & OTel, plus PG, Redis, Kafka, ES & gRPC."
              )}
            </p>
            <div class="course-card__stats">
              <span class="course-stat-pill">${t("14 交互课程", "14 Chapters")}</span>
              <span class="course-stat-pill">${t("60 高频真题库", "60 Q&As")}</span>
              <span class="course-stat-pill">${t("Java/Py/Kt 对照", "3-Lang Code")}</span>
              <span class="course-stat-pill">${t("20 考前速查", "20 Cheats")}</span>
            </div>
            <div class="course-card__progress">
              <div class="kp-progress-meta" style="margin-bottom:5px;">
                <span>${t("课程与真题掌握度", "Lessons & Q&A Mastery")}</span>
                <span>${stats.ivDone} / ${stats.ivTotal} (${ivPct}%) · 🎯 ${stats.ivMasteredQas}/60</span>
              </div>
              <div class="kp-progress-track" style="margin-bottom:0;">
                <div class="kp-progress-fill" style="width:${ivPct}%;background:#0D9488;"></div>
              </div>
            </div>
          </div>
          <a href="interview.html" class="course-card__cta course-card__cta--interview">
            ${stats.ivDone > 0 ? t("继续高频技术面试工作台 →", "Continue Interview Studio →") : t("进入技术面试 Studio →", "Open Interview Studio →")}
          </a>
        </article>

        <!-- Track 2: System Design Studio -->
        <article class="course-card course-card--sysdesign">
          <div>
            <div class="course-card__eyebrow">TRACK 02 · STAFF SYSTEM DESIGN STUDIO</div>
            <h2>${t("高并发系统设计全流程 (Preparation → Thinking → Solution)", "High-Scale System Design (Prep → Thinking → Solution)")}</h2>
            <p class="course-card__desc">
              ${t(
                "KB 九大缓存故障模式 + 10 大顶流案例（限流/短链/聊天/Feed/复式支付/通知/混合检索/Expedia+10M 秒杀/实时风控/KB H1·H2 企业 AI Agent）。",
                "9 KB Caching Failure Modes + 10 iconic cases (Rate Limiter, TinyURL, Chat, Hybrid Feed, Ledger, Notifications, Search, 10M Flash Sale, Risk, H1/H2 AI Agent)."
              )}
            </p>
            <div class="course-card__stats">
              <span class="course-stat-pill">${t("14 章节 + Matrix", "14 Units + Matrix")}</span>
              <span class="course-stat-pill">${t("13 蓝底全貌图", "13 Cobalt SVGs")}</span>
              <span class="course-stat-pill">${t("45m 容量估算", "45m Math Tiles")}</span>
              <span class="course-stat-pill">${t("36 情景钻研题", "36 Drills")}</span>
            </div>
            <div class="course-card__progress">
              <div class="kp-progress-meta" style="margin-bottom:5px;">
                <span>${t("案例通关与演练进度", "Cases & Drill Progress")}</span>
                <span>${stats.sdDone} / ${stats.sdTotal} (${sdPct}%) · ✦ ${stats.sdQuizCount}/36</span>
              </div>
              <div class="kp-progress-track" style="margin-bottom:0;">
                <div class="kp-progress-fill" style="width:${sdPct}%;background:#D97706;"></div>
              </div>
            </div>
          </div>
          <a href="sysdesign.html" class="course-card__cta course-card__cta--sysdesign">
            ${stats.sdDone > 0 ? t("继续系统设计架构拆解 →", "Continue SysDesign Studio →") : t("进入系统设计 Studio →", "Open SysDesign Studio →")}
          </a>
        </article>

        <!-- Track 3: Quant Finance -->
        <article class="course-card course-card--quant">
          <div>
            <div class="course-card__eyebrow">TRACK 03 · QUANTMEMO ROUTE 03 × KNOWPI</div>
            <h2>${t("软件工程师转量化金融实战路线", "Quant Finance for Senior Software Engineers")}</h2>
            <p class="course-card__desc">
              ${t(
                "从股票/债券/外汇机制、PIT 市场数据与 CCP 清算出发，穿透期权复制、LOB 订单簿做市、TCA 执行调度，直达组合收缩与 Barra 因子风控。",
                "From Equities/Rates/FX plumbing, bi-temporal data & CCPs through options replication, L3 order books, market making & execution to shrinkage & Barra factors."
              )}
            </p>
            <div class="course-card__stats">
              <span class="course-stat-pill">${t("22 微课小节", "22 Chapters")}</span>
              <span class="course-stat-pill">${t("512 原版主题", "512 Topics")}</span>
              <span class="course-stat-pill">${t("17 蓝底矢量图", "17 Cobalt SVGs")}</span>
              <span class="course-stat-pill">${t("48+ 互动练习", "48+ Exercises")}</span>
            </div>
            <div class="course-card__progress">
              <div class="kp-progress-meta" style="margin-bottom:5px;">
                <span>${t("微课小节进度", "Chapter Progress")}</span>
                <span>${stats.quantChaptersDone} / ${stats.quantChaptersTotal} (${qPct}%) · ⚑ ${stats.quantFlags}/512 · ✍ ${stats.quantNotes}/16</span>
              </div>
              <div class="kp-progress-track" style="margin-bottom:0;">
                <div class="kp-progress-fill" style="width:${qPct}%"></div>
              </div>
            </div>
          </div>
          <a href="quant.html" class="course-card__cta course-card__cta--quant">
            ${stats.quantChaptersDone > 0 ? t("继续量化学习工作台 →", "Continue Quant Studio →") : t("进入 Quant KnowPi Studio →", "Open Quant KnowPi Studio →")}
          </a>
        </article>

        <!-- Track 4: DDIA 2e -->
        <article class="course-card course-card--ddia">
          <div>
            <div class="course-card__eyebrow">TRACK 04 · DESIGNING DATA-INTENSIVE APPLICATIONS 2E</div>
            <h2>${t("设计数据密集型应用（第二版）图解指南", "Designing Data-Intensive Applications (2e) Guide")}</h2>
            <p class="course-card__desc">
              ${t(
                "你原有的 DDIA 2e 交互式图解指南完整保留：3 大篇章、14 个章节、15 幅高密度架构图、70 条工程实战观点与 42 道随堂分级测验。",
                "Your original DDIA 2e interactive field guide preserved intact: 3 parts, 14 chapters, 15 architecture diagrams, 70 engineering takeaways & 42 quizzes."
              )}
            </p>
            <div class="course-card__stats">
              <span class="course-stat-pill">${t("14 完整章节", "14 Chapters")}</span>
              <span class="course-stat-pill">${t("15 架构图解", "15 Diagrams")}</span>
              <span class="course-stat-pill">${t("70 工程观点", "70 Takeaways")}</span>
              <span class="course-stat-pill">${t("42 随堂测验", "42 Quizzes")}</span>
            </div>
            <div class="course-card__progress">
              <div class="kp-progress-meta" style="margin-bottom:5px;">
                <span>${t("观点掌握与测验", "Takeaways & Quizzes")}</span>
                <span>${stats.ddiaTakeaways} / 70 (${dPct}%) · Quiz ${stats.ddiaQuizAnswered}/42</span>
              </div>
              <div class="kp-progress-track" style="margin-bottom:0;">
                <div class="kp-progress-fill" style="width:${dPct}%;background:var(--p1);"></div>
              </div>
            </div>
          </div>
          <a href="ddia.html" class="course-card__cta course-card__cta--ddia">
            ${stats.ddiaTakeaways > 0 ? t("继续 DDIA 2e 图解指南 →", "Continue DDIA 2e Guide →") : t("打开 DDIA 2e 图解指南 →", "Open DDIA 2e Guide →")}
          </a>
        </article>
      </section>

      <section class="bridge-section">
        <span class="kp-course-tag">CROSS-TRACK ENGINEERING BRIDGE</span>
        <h2>${t("四大赛道底层原理全景打通对照表", "How Foundations Connect Across All 4 Tracks")}</h2>
        <p>${t("系统原理 → 中间件实现 → 架构案例 → 量化金融，点击任意链接直接跳转至对应章节微课深造。", "Click any module link below to connect low-level systems theory, coding drills, large-scale design, and quant plumbing.")}</p>
        <div class="kp-table-wrap">
          <table class="kp-table">
            <thead>
              <tr>
                <th>${t("底层基石 (DDIA / 算法)", "Foundation (DDIA / Coding)")}</th>
                <th>${t("面试核心实现 (Interview)", "Middleware & Runtime (Interview)")}</th>
                <th>${t("高阶架构应用 (SysDesign / Quant)", "Scale & Domain (SysDesign / Quant)")}</th>
                <th>${t("底层本质相通点", "Unified First Principle")}</th>
              </tr>
            </thead>
            <tbody>
              ${BRIDGE_ROWS.map(
                (r) => `
                <tr>
                  <td><a href="${r.leftHref}" class="bridge-link">${t(r.left.zh, r.left.en)} ↗</a></td>
                  <td><a href="${r.midHref}" class="bridge-link" style="color:#0D9488">${t(r.mid.zh, r.mid.en)} ↗</a></td>
                  <td><a href="${r.rightHref}" class="bridge-link bridge-link--quant">${t(r.right.zh, r.right.en)} ↗</a></td>
                  <td>${t(r.why.zh, r.why.en)}</td>
                </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function initEvents() {
    document.addEventListener("click", (e) => {
      const langBtn = e.target.closest("[data-lang-btn]");
      if (langBtn) applyLang(langBtn.getAttribute("data-lang-btn"));
    });
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
  }

  applyTheme(state.theme);
  initEvents();
  applyLang(state.lang);
})();
