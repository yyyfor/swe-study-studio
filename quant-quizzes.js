/* ============================================================
   QuantMemo Route 03 — 48 Bilingual Scenario MCQs, Phase Syntheses & Decision Matrix
   3 Questions per Stage (Foundational + Core + Advanced) · Senior SWE Focus
   ============================================================ */

window.QUANT_QUIZZES = {
  phaseSummaries: [
    {
      id: "phase1",
      title: { zh: "第一篇总结：资产类别、数据与清算机构（Stages 01–05）", en: "Phase I Synthesis: Assets, Data & Market Plumbing (Stages 01–05)" },
      coreQuestion: {
        zh: "真实市场里到底在交易什么？数据管道与交易后清算如何决定策略能否真正落地？",
        en: "What is actually traded, and how do market data lineage and post-trade clearing constrain real strategies?"
      },
      synthesis: {
        zh: "先看清股票（ETF 申赎、融券借贷、公司行为）、利率（净价/全价、Bootstrapping、DV01 与 Repo）和外汇（Base/Quote、CIP 抛补平价与 CLS）的物理规则；再用不可变 SecurityID + 双时态 PIT 数据防线消除前视偏差；最后打通 OMS → 交易所 → CCP Novation → T+1 DvP 清算生命周期。",
        en: "Master Equities (ETF arbitrage, stock loan recalls, splits), Fixed Income (bootstrapping, DV01, Repo), and FX (CIP, cross-currency basis, CLS). Protect backtests with immutable SecurityIDs and bi-temporal PIT queries, and respect CCP novation and T+1 DvP settlement."
      },
      keyLinks: { zh: "主线：资产权利 → 无套利平价 → PIT 干净数据 → CCP 清算交割", en: "Arc: Asset Claims → No-Arb Parity → Bi-Temp PIT Data → CCP Clearing" }
    },
    {
      id: "phase2",
      title: { zh: "第二篇总结：衍生品定价与动态对冲（Stages 06–08）", en: "Phase II Synthesis: Options Pricing & Greeks Hedging (Stages 06–08)" },
      coreQuestion: {
        zh: "为什么期权价格不依赖方向预测 μ？交易台如何把泰勒导数变成高速数值引擎？",
        en: "Why do option prices drop expected drift μ, and how do desks turn Taylor sensitivities into calibrated engines?"
      },
      synthesis: {
        zh: "基于 Put-Call 平价与自融资动态复制，衍生品价值等于风险中性测度 Q 下的复制成本；每天通过 Gamma 波动收割对抗 Theta 损耗，并用 AAD 反向传播加速数百个 Greeks；最后用稳健求根、正则化校准与 QMC/LSM 数值引擎拟合市场隐含波动率曲面。",
        en: "Put-Call Parity and self-financing replication force option prices to equal hedging cost under Q, eliminating drift μ. Desks trade realized Gamma against Theta rent using AAD for fast Greeks, and calibrate regularized PDE/QMC/LSM engines to live IV surfaces."
      },
      keyLinks: { zh: "主线：无套利复制 → 测度 Q → Gamma/Theta 对冲 → 正则化校准", en: "Arc: Replication → Q-Measure → Gamma/Theta → Regularized Calibration" }
    },
    {
      id: "phase3",
      title: { zh: "第三篇总结：微观结构、做市与执行算法（Stages 09–12）", en: "Phase III Synthesis: Order Books, Market Making & Execution (Stages 09–12)" },
      coreQuestion: {
        zh: "订单在交易所队列里如何排队成交？大单如何避免被高频捕食并最小化隐性滑点？",
        en: "How do orders queue inside matching engines, and how do makers and execution algos survive adverse selection?"
      },
      synthesis: {
        zh: "撮合引擎维护价格-时间 FIFO 队列与 L3 事件流，队列不平衡驱动 Microprice；做市商靠库存偏斜和 Markout 诊断防御有毒知情流；执行系统则基于平方根冲击定律与 Execution Shortfall 基准，借助 Almgren-Chriss 调度、暗池中间价与随机抖动隐藏母单指纹。",
        en: "Matching engines run deterministic FIFO queues where L3 feeds track queue rank and Microprice. Market makers survive toxic flow via Markouts and inventory skewing, while execution algos balance square-root impact vs urgency via jittered Almgren-Chriss and dark pools."
      },
      keyLinks: { zh: "主线：LOB 队列 → 库存偏斜做市 → IS 冲击拆解 → 防捕食调度", en: "Arc: LOB Queue → Inventory Skew → IS Impact → Anti-Gaming Execution" }
    },
    {
      id: "phase4",
      title: { zh: "第四篇总结：组合优化、尾部风控、因子与机构（Stages 13–16）", en: "Phase IV Synthesis: Portfolio, Tail Risk, Factors & Industry (Stages 13–16)" },
      coreQuestion: {
        zh: "如何将高噪 Alpha 变成经得起危机考验的多策略组合，并在量化行业找到工程位置？",
        en: "How do you convert noisy alphas into crisis-resilient portfolios, and where do Senior SWEs create edge?"
      },
      synthesis: {
        zh: "拒绝脆性原始 MVO，用 Ledoit-Wolf 收缩、HRP、L1 换手惩罚与半凯利控制杠杆；用一致性 Expected Shortfall、FHS 与极值理论取代盲视深度的 VaR；用 Barra 因子模型降维并剥离隐含 Beta；最终明确自己在自营做市、Pod 平台或卖方交易台的核心工程壁垒。",
        en: "Replace brittle MVO with Ledoit-Wolf shrinkage, HRP, L1 turnover penalties, and Half-Kelly sizing. Upgrade Gaussian VaR to coherent Expected Shortfall + FHS + EVT, strip unintended betas with Barra neutralization, and match your systems edge to Prop, Pod, or Bank desks."
      },
      keyLinks: { zh: "主线：正则化组合 → ES 尾部防线 → Barra 纯 Alpha → 工程护城河", en: "Arc: Robust Sizing → Coherent ES → Barra Neutral → Engineering Edge" }
    }
  ],

  decisionMatrix: [
    {
      scenario: { zh: "处理拆股/分红后的历史回测与实盘下单", en: "Backtesting signals vs sizing live orders across splits" },
      choice: { zh: "双管线分离：信号用向后复权全收益序列，下单股数/Tick/佣金用原始未复权价", en: "Dual pipes: Total-Return adjusted prices for signals; raw unadjusted for sizing & ticks" },
      tradeoff: { zh: "避免前复权把历史价格压到 $0.01 以下导致股数和滑点失真。", en: "Prevents backward adjustments from shrinking old prices below $0.01 and breaking share/tick math." },
      stageId: "s01",
      stageLabel: { zh: "S01 & S04 · 股票与数据", en: "S01 & S04 · Equities & Data" }
    },
    {
      scenario: { zh: "构造 2 年期 vs 10 年期国债曲线陡峭化交易", en: "Structuring a 2s10s Treasury curve steepener trade" },
      choice: { zh: "按 DV01 相等（Duration-Neutral）配置名义面值（约 4.5 : 1）", en: "Equalize DV01 across both legs (~4.5:1 par notional ratio)" },
      tradeoff: { zh: "剔除了利率平行移动方向风险，纯粹押注 2Y–10Y 斜率变化。", en: "Strips parallel level risk completely to isolate pure curve slope twist." },
      stageId: "s02",
      stageLabel: { zh: "S02 · 固定收益", en: "S02 · Fixed Income" }
    },
    {
      scenario: { zh: "跨历史修正财报数据的无前视回测查询", en: "Point-in-Time backtest queries over restated fundamentals" },
      choice: { zh: "使用不可变 SecurityID + 双时态查询 `valid_at ≤ T AND known_at ≤ T`", en: "Immutable SecurityID + Bi-Temporal filter `valid_at ≤ T AND known_at ≤ T`" },
      tradeoff: { zh: "存储体积略增，换取彻底消灭 Ticker 复用与事后重述泄露。", en: "Slightly larger append-only storage in exchange for zero look-ahead or symbol-recycling bugs." },
      stageId: "s04",
      stageLabel: { zh: "S04 · 市场数据", en: "S04 · Market Data" }
    },
    {
      scenario: { zh: "蒙特卡洛引擎同时输出 500 个市场参数的 Greeks", en: "Computing 500 market-input Greeks inside a Monte Carlo book" },
      choice: { zh: "采用伴随自动微分（AAD）一次前向 + 一次反向传播", en: "Use Adjoint Algorithmic Differentiation (AAD) single reverse pass" },
      tradeoff: { zh: "代码需维护计算图磁带（Tape），计算耗时从 501× 降至约 3×。", en: "Requires tape/graph bookkeeping but cuts compute from ~501x to ~3x." },
      stageId: "s07",
      stageLabel: { zh: "S07 · Greeks 与对冲", en: "S07 · Greeks & Hedging" }
    },
    {
      scenario: { zh: "估算美式一篮子高维路径依赖期权价格", en: "Pricing a multi-asset path-dependent American option" },
      choice: { zh: "Longstaff-Schwartz 回归（LSM）+ Sobol QMC + 控制变量", en: "Longstaff-Schwartz American MC + Sobol QMC + Control Variates" },
      tradeoff: { zh: "规避有限差分 PDE 的维度灾难，并在有限路径下将收敛阶提至近 O(1/N)。", en: "Escapes PDE curse of dimensionality while accelerating convergence toward O(1/N)." },
      stageId: "s08",
      stageLabel: { zh: "S08 · 定价模型", en: "S08 · Pricing Models" }
    },
    {
      scenario: { zh: "买一挂 5,000 股、卖一仅 200 股时执行买单", en: "Executing a buy slice when Bid size is 5,000 vs Ask size 200" },
      choice: { zh: "依据向上偏斜的 Microprice 主动吃掉卖一（Cross the Spread）", en: "Cross the spread aggressively guided by upward-skewed Microprice" },
      tradeoff: { zh: "主动付出半价差与 Taker 费，但躲过了排队踏空后追高好几个 Tick 的损失。", en: "Pays immediate half-spread to avoid missing the fill and chasing price ticks higher." },
      stageId: "s09",
      stageLabel: { zh: "S09 · 限价订单簿", en: "S09 · Order Books" }
    },
    {
      scenario: { zh: "做市过程中单边买单不断成交导致库存 q 大幅为正", en: "Market maker accumulates heavy excess long inventory q > 0" },
      choice: { zh: "用 Avellaneda-Stoikov 公式连续下移买卖报价中轴（Skewing）", en: "Continuously skew Bid/Ask reservation price downward with q" },
      tradeoff: { zh: "主动减少买单命中、吸引市场被动买走库存，无需市价跨价差平仓。", en: "Attracting passive sell fills avoids paying aggressive taker spread to flatten." },
      stageId: "s10",
      stageLabel: { zh: "S10 · 做市策略", en: "S10 · Market Making" }
    },
    {
      scenario: { zh: "执行占日均成交量 8% 且 Alpha 半衰期极短的大母单", en: "Executing an 8%-ADV order with fast-decaying intraday alpha" },
      choice: { zh: "前倾型 Implementation Shortfall 调度 + 暗池中间价 + 随机发单抖动", en: "Front-loaded IS schedule + dark midpoint sweeps + randomized jitter" },
      tradeoff: { zh: "前期略增盘口冲击，换取大幅压低信号衰减与防高频指纹抢跑泄漏。", en: "Accepts slight early impact to beat alpha decay and hide slicing cadence from predators." },
      stageId: "s12",
      stageLabel: { zh: "S12 · 执行算法", en: "S12 · Execution Algos" }
    },
    {
      scenario: { zh: "股票池 500 只标的使用仅 250 天历史数据做优化配置", en: "Allocating across 500 stocks using only 250 daily observations" },
      choice: { zh: "Ledoit-Wolf 收缩 / Barra 因子协方差 + L1 换手惩罚（或 HRP）", en: "Ledoit-Wolf shrinkage / Barra factor Σ + L1 turnover penalty (or HRP)" },
      tradeoff: { zh: "放弃极端理论收益峰值，彻底根除矩阵奇异与样本外权重剧烈震荡。", en: "Eliminates singular Σ⁻¹ explosion and out-of-sample weight blowups." },
      stageId: "s13",
      stageLabel: { zh: "S13 & S15 · 组合与因子", en: "S13 & S15 · Portfolio & Factors" }
    },
    {
      scenario: { zh: "监管与内部风控度量极端暴跌尾部与跨 Pod 分配限额", en: "Measuring catastrophic tail risk and allocating limits across Pods" },
      choice: { zh: "97.5% Expected Shortfall (FHS) + 欧拉（Euler）边际风险分解", en: "97.5% Expected Shortfall (FHS) + Euler additive risk allocation" },
      tradeoff: { zh: "对计算资源要求更高，但抓住尾部深度且满足一致性公理与公平分摊。", en: "Heavier compute than parametric VaR, but coherent, tail-aware, and additively fair." },
      stageId: "s14",
      stageLabel: { zh: "S14 · 风险度量", en: "S14 · Risk Measures" }
    }
  ],

  questions: [
    /* ===================== STAGE 01 ===================== */
    {
      id: "qs01-1",
      stageId: "s01",
      level: "foundational",
      tag: { zh: "基础 · 股权与 ETF", en: "Foundational · Equities & ETFs" },
      question: {
        zh: "当一只跟踪纳斯达克 100 的 ETF 二级市场交易价格比其一篮子成分股实时净值（NAV）高出 0.40% 时，授权参与人（AP）如何进行无风险套利并压平溢价？",
        en: "When an ETF trades 0.40% above its underlying basket NAV, how does an Authorized Participant (AP) arbitrage the premium back down?"
      },
      options: {
        zh: [
          "在二级市场买入 ETF，然后向发行人赎回（Redeem）换成一篮子股票",
          "买入一篮子底层成分股，向发行人实物申购（Create）新 ETF 份额并在二级市场卖出",
          "联系交易所强制修改 ETF 撮合参考价使其等于 NAV",
          "做空成分股同时买入看涨期权锁定永续分红"
        ],
        en: [
          "Buy the ETF secondary and Redeem it for underlying shares",
          "Buy the cheaper underlying basket, Create new ETF shares with the issuer, and sell the ETF",
          "Ask the exchange to halt and reset the ETF midpoint to NAV",
          "Short the underlying basket and buy protective calls"
        ]
      },
      answer: 1,
      explanation: {
        zh: "永远是「买便宜的、卖贵的」：成分股相对便宜、ETF 贵，因此买齐成分股向发行人实物申购（Create）新 ETF 份额再抛向二级市场，增加 ETF 供给直至溢价收敛。",
        en: "Always buy cheap, sell rich: buy the cheaper basket, swap it for newly minted ETF shares (Create), and sell the overpriced ETF until parity restores."
      }
    },
    {
      id: "qs01-2",
      stageId: "s01",
      level: "core",
      tag: { zh: "核心 · 融券做空", en: "Core · Stock Loan" },
      question: {
        zh: "你的多空回测系统用「空头 0.30% 固定借券成本」做空一只热门小盘股赚了大钱，但上线实盘第一周就亏惨且被强制平仓。最可能忽略了什么？",
        en: "Your long-short backtest assumed a flat 30 bps borrow cost and made huge alpha shorting a crowded small-cap, yet bled out and got forced-covered live. What was missed?"
      },
      options: {
        zh: [
          "该小盘股处于 Special 状态，真实负回扣借券费高达年化 60%+，且出借方随时发起了 Recall 强平",
          "多头股票忘记加了 T+1 结算延迟",
          "ETF 申购赎回导致指数除数变小",
          "普通股在破产时优先级高于公司债券"
        ],
        en: [
          "The name went 'Special' (60%+ annualized negative-rebate fee) and lenders triggered a Recall buy-in",
          "Long legs lacked a T+1 settlement timestamp",
          "ETF creation shrank the index divisor",
          "Common shares rank senior to corporate debt in default"
        ]
      },
      answer: 0,
      explanation: {
        zh: "热门拥挤空头往往进入 Hard-to-Borrow（Special）队列，费率从 0.3% 暴涨到几十个百分点（负回扣），且出借人拥有随时 Recall 召回股票的权利。",
        en: "Crowded shorts go Special with 20%–100%+ annualized borrow fees (negative rebates) and face sudden lender Recalls."
      }
    },
    {
      id: "qs01-3",
      stageId: "s01",
      level: "advanced",
      tag: { zh: "进阶 · 指数与复权", en: "Advanced · Corporate Actions" },
      question: {
        zh: "一家量化公司发现执行引擎计算出的下单股数总是差 4 倍，同时手续费估算也错得离谱。排查发现数据表只存了一列「前复权收盘价」。根本原因是什么？",
        en: "An execution engine sizes orders off by 4x and misestimates per-share commissions because the data lake only stores backward-adjusted prices. Why?"
      },
      options: {
        zh: [
          "前复权会把历史拆股（如 1 拆 4）和分红折算进过往价格，改变了当时的真实成交价格与每股最小 Tick，不能用于股数与手续费计算",
          "前复权价格没有扣除 ADR 托管转换费",
          "前复权默认按自由流通市值加权，放大了大盘股权重",
          "前复权把收盘集合竞价覆盖成了盘中均价"
        ],
        en: [
          "Backward adjustment scales historical prices by split/dividend factors—distorting true historical nominal share price, share counts, and per-share fees",
          "Backward adjustment omits ADR depositary conversion fees",
          "Backward adjustment weights prices by free-float market cap",
          "Backward adjustment overwrites official closing auctions"
        ]
      },
      answer: 0,
      explanation: {
        zh: "信号和收益率必须使用全收益复权序列以消除除权跳空；但计算当时下单股数（Notional / Raw Price）、Tick 凑整和按股数收费的佣金必须使用未复权原始价格。",
        en: "Use total-return adjusted prices for returns/signals, and unadjusted raw prices for share sizing, tick rounding, and per-share commissions."
      }
    },

    /* ===================== STAGE 02 ===================== */
    {
      id: "qs02-1",
      stageId: "s02",
      level: "foundational",
      tag: { zh: "基础 · 债券报价", en: "Foundational · Bond Pricing" },
      question: {
        zh: "在交易系统里买入一张 10 年期美国国债，屏幕上报价（Clean Price）是 98.50，但结算单实际扣款却显示 99.75。这多出来的 1.25 是什么？",
        en: "You buy a 10Y Treasury quoted at a Clean Price of 98.50, yet cash settlement debits 99.75. What accounts for the extra 1.25?"
      },
      options: {
        zh: [
          "主经纪商额外扣除的 Repo 担保折扣（Haircut）",
          "自上次付息日到交割日之间累计的应计利息（Accrued Interest，即全价 Dirty = Clean + Accrued）",
          "国债期货交割篮子转换因子溢价",
          "因为利率上升导致债券的负凸性补偿"
        ],
        en: [
          "Prime broker Repo collateral haircut",
          "Accrued Interest accumulated since the last coupon date (Dirty Price = Clean + Accrued)",
          "Treasury futures conversion factor premium",
          "Negative convexity yield adjustment"
        ]
      },
      answer: 1,
      explanation: {
        zh: "屏幕报净价（Clean）以剥离每日利息锯齿波动，真实打款必须支付含自上次付息日以来的应计利息全价（Dirty Price）。",
        en: "Markets quote Clean Price to remove daily coupon accrual sawtooths, while buyers pay full Dirty Price = Clean + Accrued Interest."
      }
    },
    {
      id: "qs02-2",
      stageId: "s02",
      level: "core",
      tag: { zh: "核心 · 曲线对冲", en: "Core · Curve Trades" },
      question: {
        zh: "某交易员想押注国债收益率曲线变陡（买 2 年期、空 10 年期），2Y DV01 = $190/百万面值，10Y DV01 = $855/百万面值。如果他买了 $45M 面值的 2 年期国债，应该做空多少面值的 10 年期才能保持久期中性？",
        en: "To put on a duration-neutral 2s10s steepener (Long 2Y, Short 10Y) where 2Y DV01 = $190/MM and 10Y DV01 = $855/MM, how much 10Y notional hedges $45M of 2Y?"
      },
      options: {
        zh: [
          "做空 $45M 面值（1:1 现金中性即可）",
          "做空 $10M 面值（使两边 DV01 同为 $8,550/bp）",
          "做空 $202.5M 面值（按到期年限倒数 10/2 放大）",
          "不需要做空 10Y，只需借隔夜 Repo 对冲"
        ],
        en: [
          "Short $45M (1:1 cash-neutral)",
          "Short $10M (matching DV01 at $8,550/bp on both legs)",
          "Short $202.5M (scaling by 10/2 maturity ratio)",
          "None; overnight Repo neutralizes curve duration"
        ]
      },
      answer: 1,
      explanation: {
        zh: "45M × $190/M = $8,550/bp；因此 10Y 需要 $8,550 / $855 = $10M 面值。切忌 1:1 面值匹配（Cash-Neutral），否则会暴露巨大的单边利率方向风险！",
        en: "2Y leg DV01 = 45 × $190 = $8,550/bp; hedging with 10Y requires $8,550 / $855 = $10M notional."
      }
    },
    {
      id: "qs02-3",
      stageId: "s02",
      level: "advanced",
      tag: { zh: "进阶 · 凸性与 MBS", en: "Advanced · Convexity & MBS" },
      question: {
        zh: "当市场利率在一天内急剧下跌 100 bps 时，普通无含权 30 年期国债涨幅超越了久期切线预测，而住房抵押贷款支持证券（MBS）涨幅却远远跑输且久期迅速缩短。为什么？",
        en: "When yields plunge 100 bps, a bullet 30Y Treasury beats its duration tangent, while Agency MBS lag badly and shorten in duration. Why?"
      },
      options: {
        zh: [
          "MBS 按 ACT/360 计息而国债按 ACT/ACT 计息",
          "MBS 持有人隐含卖出了房主提前再融资还款期权：利率下跌触发大量房贷提前按面值偿还（负凸性），封死了上涨空间",
          "MBS 无法用作 Repo 抵押品融资",
          "因为国债期货 CTD 切换导致国债被人为拉高"
        ],
        en: [
          "MBS uses ACT/360 day-count while Treasuries use ACT/ACT",
          "MBS investors are short a prepayment call option: plunging mortgage rates trigger mass refinancing at par (Negative Convexity), capping upside",
          "MBS cannot be financed in Repo markets",
          "CTD switching artificially inflated the bullet Treasury"
        ]
      },
      answer: 1,
      explanation: {
        zh: "MBS 等价于「普通债券 − 房主的提前还款看涨期权」，导致利率下降时本金提前还回只能低息再投资，呈现经典的负凸性。",
        en: "An MBS is a bond minus the homeowner's prepayment call option, creating Negative Convexity when falling yields trigger refinancing at par."
      }
    },

    /* ===================== STAGE 03 ===================== */
    {
      id: "qs03-1",
      stageId: "s03",
      level: "foundational",
      tag: { zh: "基础 · 外汇报价", en: "Foundational · FX Quoting" },
      question: {
        zh: "在报价系统看到 EURUSD = 1.0800 / 1.0802（买价/卖价）。你想反推出以欧元为标价货币的 USDEUR 卖价（Ask，即交易员愿意卖 1 美元换给你多少欧元），正确计算是？",
        en: "Given EURUSD = 1.0800 / 1.0802 (Bid/Ask), how should your pricing engine compute the Ask quote of the inverted pair USDEUR?"
      },
      options: {
        zh: [
          "1 / 1.0802 = 0.92575",
          "1 / 1.0800 = 0.92593（求倒数时 Bid 与 Ask 必须同时互换位置）",
          "1.0800 − 1.0000 = 0.0800",
          "取中间价倒数 1 / 1.0801"
        ],
        en: [
          "1 / 1.0802 = 0.92575",
          "1 / 1.0800 = 0.92593 (inverting a currency pair flips Bid and Ask)",
          "1.0800 - 1.0000 = 0.0800",
          "1 / 1.0801 (mid inversion)"
        ]
      },
      answer: 1,
      explanation: {
        zh: "买入 USD 卖出 EUR 等价于卖出 EUR 买入 USD（Hit 对方的 EURUSD Bid 1.0800），因此 Ask(USDEUR) = 1 / Bid(EURUSD) = 0.92593，保证 Ask > Bid。",
        en: "Buying 1 USD with EUR means hitting the dealer's EURUSD Bid (1.0800), so Ask(USDEUR) = 1 / Bid(EURUSD) = 0.92593 > Bid(USDEUR)."
      }
    },
    {
      id: "qs03-2",
      stageId: "s03",
      level: "core",
      tag: { zh: "核心 · CIP 与 Carry", en: "Core · CIP vs Carry" },
      question: {
        zh: "美元利率 5%，日元利率 0.2%。某软件工程师写了一个脚本「借 0.2% 日元、即期换成美元存 5% 国库券，同时签 1 年期 FX 远期锁死汇率」，期望无风险躺赚 4.8%。实盘运行发现利润归零，为什么？",
        en: "An engineer borrows JPY at 0.2%, converts spot to buy 5% USD T-bills, and locks a 1Y FX forward expecting 4.8% risk-free yield—yet locks 0%. Why?"
      },
      options: {
        zh: [
          "抛补利率平价（CIP）强制 1 年期远期日元相对即期升值约 4.8%，刚好抹平两国利差",
          "交易所收走了 4.8% 的三角套利税",
          "因为日元汇率采用 0.01 Pip 惯例导致精度丢失",
          "CLS 银行禁止同时做即期与远期交易"
        ],
        en: [
          "Covered Interest Parity (CIP) forces the 1Y forward JPY to trade ~4.8% stronger than spot, exactly offsetting the interest spread",
          "Exchanges charge a 4.8% triangular arbitrage fee",
          "JPY 0.01 pip quoting creates rounding loss",
          "CLS blocks combining spot and forward legs"
        ]
      },
      answer: 0,
      explanation: {
        zh: "CIP 是锁死远期平价的无套利恒等式：低息货币远期必升水、高息货币远期必贴水。只有放弃远期锁汇承担汇率暴跌风险（Carry Trade），才可能赚利差。",
        en: "Under CIP, forward points exactly absorb the rate differential. Carry traders only earn that spread by leaving FX risk unhedged."
      }
    },
    {
      id: "qs03-3",
      stageId: "s03",
      level: "advanced",
      tag: { zh: "进阶 · 交叉货币基差", en: "Advanced · Cross-Currency Basis" },
      question: {
        zh: "在季末或全球流动性紧张时刻，为什么通过 EURUSD FX Swap 隐含借入美元的成本，往往显著高于美国本土货币市场 SOFR 利率（出现负 Cross-Currency Basis）？",
        en: "Why does the USD funding rate implied by EURUSD FX Swaps often jump noticeably above cash USD SOFR rates during quarter-ends or market stress (negative Cross-Currency Basis)?"
      },
      options: {
        zh: [
          "欧洲央行自动把欧元利率下调了 100 bps",
          "受巴塞尔杠杆率等资产负债表监管限制，拥有充裕美元现金的大银行不愿在季末扩张资产负债表来做掉期套利，导致离岸美元融资管道拥堵溢价",
          "因为美股实行了 T+1 结算导致欧洲股市停止交易",
          "购买力平价（PPP）在日内瞬时发生作用"
        ],
        en: [
          "The ECB cuts euro policy rates automatically at quarter-end",
          "Bank balance-sheet / leverage-ratio caps constrain dealers from expanding balance sheets to arbitrage the global scramble for USD swap funding",
          "US T+1 equity settlement halts European FX clearing",
          "Purchasing Power Parity snaps back intraday"
        ]
      },
      answer: 1,
      explanation: {
        zh: "套利 CIP 基差需要银行动用资产负债表空间（借现金再做 Swap）。后危机时代的监管杠杆率约束使得供给无弹性，全球机构狂借美元时基差便会大幅走阔。",
        en: "Arbitraging CIP basis consumes bank balance sheet capacity; post-2008 leverage constraints restrict arbitrageurs when global demand for USD swaps surges."
      }
    },

    /* ===================== STAGE 04 ===================== */
    {
      id: "qs04-1",
      stageId: "s04",
      level: "foundational",
      tag: { zh: "基础 · 证券主键", en: "Foundational · Identifiers" },
      question: {
        zh: "设计量化平台 Security Master 数据库时，为什么严禁直接拿股票代码（Ticker，如 AAPL / META）作为历史时间序列表的主键？",
        en: "Why should a Security Master database NEVER use a stock Ticker (e.g., AAPL, META) as the primary key in historical time-series tables?"
      },
      options: {
        zh: [
          "Ticker 字符串长度不固定，会影响 B-Tree 索引二分查找速度",
          "公司会改名换代码（FB → META），退市公司代码还会被新公司回收复用，且同公司可能在多国挂牌产生冲突",
          "Ticker 仅包含数字不包含字母",
          "交易所每小时会随机轮换一次所有股票 Ticker"
        ],
        en: [
          "Variable-length strings slightly slow B-Tree comparisons",
          "Firms rename tickers (FB → META), exchanges recycle delisted symbols onto new firms, and dual listings clash across venues",
          "Tickers only contain numeric digits",
          "Exchanges rotate all symbols hourly"
        ]
      },
      answer: 1,
      explanation: {
        zh: "Ticker 是可变外部别名。必须分配系统内部不可变 `SecurityID` 作为主键，再用双时态表映射 ISIN / CUSIP / FIGI + MIC。",
        en: "Tickers are mutable aliases subject to renames and recycling. Key internally on an immutable SecurityID mapped across time to ISIN/CUSIP/FIGI + MIC."
      }
    },
    {
      id: "qs04-2",
      stageId: "s04",
      level: "core",
      tag: { zh: "核心 · 数据防泄漏", en: "Core · Bi-Temporal PIT" },
      question: {
        zh: "你用某基本面数据库回测 2019–2023 年价值因子，样本外表现惊艳；但上线后毫无用处。排查发现数据库只存了 `fiscal_period_end`（Valid Time），供应商在财报公布几周后或重述时直接原地 UPDATE 覆盖。缺失了哪一列导致前视偏差？",
        en: "A value-factor backtest shines on 2019–2023 data yet fails live. The DB only records `fiscal_period_end` (Valid Time) and overwrites rows on restatements. Which missing timestamp caused look-ahead bias?"
      },
      options: {
        zh: [
          "Missing Known Time / As-Of Time（系统首次收到该条数据的真实时间戳，需 `known_at <= T`）",
          "Missing UTC Midnight Offset（午夜时区偏差）",
          "Missing MIC Venue Code（交易所编码）",
          "Missing Contract Multiplier（合约乘数）"
        ],
        en: [
          "Known Time / As-Of Time (`known_at <= T` to see only what was actually known on date T)",
          "UTC Midnight Offset",
          "MIC Venue Code",
          "Contract Multiplier"
        ]
      },
      answer: 0,
      explanation: {
        zh: "比如 Q4 财报 `valid_at = 12/31`，但实际上 2 月 15 日才公之于众（且 5 月可能被重述）。没有双时态 `known_at <= T` 过滤，1 月初的回测就偷看了未发布的财报！",
        en: "Q4 earnings have `valid_at = Dec 31` but aren't released until February (and may be restated later). Without `known_at <= T`, January backtests peek into the future."
      }
    },
    {
      id: "qs04-3",
      stageId: "s04",
      level: "advanced",
      tag: { zh: "进阶 · K线清洗与SIP", en: "Advanced · Bar Construction" },
      question: {
        zh: "用原始逐笔成交构建美股常规时段 1 分钟 OHLC K 线时，如果不检查消息体里的 Sale Condition Flags，最容易把哪两类脏数据揉进最高/最低价制造假均值回归信号？",
        en: "When building regular-session 1-minute US equity OHLC bars from raw trades, ignoring Sale Condition Flags mixes which two noise prints into High/Low?"
      },
      options: {
        zh: [
          "Odd-Lot（不足百股的零股）/ Out-of-Sequence 补报单 / 盘前盘后跨市场成交",
          "只包含大宗做市商的暗池中间价成交",
          "开盘集合竞价与收盘集合竞价的整手成交",
          "高流动性蓝筹股的正常连续买一卖一成交"
        ],
        en: [
          "Odd-lots (<100 shares), out-of-sequence/late prints, and extended-hours prints",
          "Midpoint institutional dark pool prints only",
          "Regular-hours round-lot auction prints",
          "Continuous top-of-book blue-chip prints"
        ]
      },
      answer: 0,
      explanation: {
        zh: "根据 SIP/CTA 规范，不足一手零股、延迟补报单（Form-T/Sold-Out-of-Sequence）往往偏离实时 NBBO 极大且不更新官方高低点，不剔除就会产生永远成交不了的虚假毛刺。",
        en: "Odd-lots, late out-of-sequence prints, and extended-hours prints don't update official high/low marks under SIP rules and create phantom reversion signals."
      }
    },

    /* ===================== STAGE 05 ===================== */
    {
      id: "qs05-1",
      stageId: "s05",
      level: "foundational",
      tag: { zh: "基础 · 中央对手方", en: "Foundational · CCP" },
      question: {
        zh: "撮合成交瞬间，中央对手方（CCP）把自己插入原买卖双方正中间取代原始合同关系的法律/清算过程称作什么？",
        en: "What is the clearing process where a CCP steps between buyer and seller post-match to become the sole counterparty to each side?"
      },
      options: {
        zh: [
          "合约更替（Novation）",
          "再质押（Rehypothecation）",
          "自举剥离（Bootstrapping）",
          "代理投票（Proxy Voting）"
        ],
        en: [
          "Novation",
          "Rehypothecation",
          "Bootstrapping",
          "Proxy Voting"
        ]
      },
      answer: 0,
      explanation: {
        zh: "Novation（合约更替）消除了买卖双方的互相违约信用链条，把 O(N²) 双边图谱压缩成围绕 CCP 的 O(N) 星型多边轧差网络。",
        en: "Novation replaces bilateral contracts with two contracts facing the CCP, enabling O(N) multilateral netting."
      }
    },
    {
      id: "qs05-2",
      stageId: "s05",
      level: "core",
      tag: { zh: "核心 · 托管 vs PB", en: "Core · Custodian vs PB" },
      question: {
        zh: "主权财富基金（只做多、不加杠杆）更倾向把资产放进传统 Custodian，而多空对冲基金必须把资产放进 Prime Broker（PB）。两者的核心区别是？",
        en: "Long-only sovereign funds park assets at a Custodian, whereas long-short hedge funds use Prime Brokers (PBs). What is the key operational difference?"
      },
      options: {
        zh: [
          "Custodian 只提供纯安全隔离保管；PB 打包提供杠杆融资、融券 Locate 与跨资产保证金，代价是 PB 通常有权将部分抵押品再质押（Rehypothecation）",
          "Custodian 收取更高利息且强制要求每天做空股票",
          "PB 归美联储直接经营，不收取任何资金利差费用",
          "Custodian 可以把客户股票直接借给别人不给回报"
        ],
        en: [
          "Custodians focus on segregated safekeeping; PBs bundle margin leverage, stock locates, and cross-margining—in exchange for financing spreads and rehypothecation rights",
          "Custodians require higher leverage and mandatory short selling",
          "PBs are zero-fee public utilities run by the Fed",
          "Custodians do not track corporate actions"
        ]
      },
      answer: 0,
      explanation: {
        zh: "对冲基金靠 PB 获得杠杆、融券库存和交叉保证金；2008 年雷曼破产也警醒了行业采用 Multi-Prime 分散以及严格限制再质押上限。",
        en: "PBs power hedge fund leverage and stock borrowing, while rehypothecation exposure motivates Multi-Prime diversification."
      }
    },
    {
      id: "qs05-3",
      stageId: "s05",
      level: "advanced",
      tag: { zh: "进阶 · 清算与行情延迟", en: "Advanced · Margin & Feeds" },
      question: {
        zh: "某高频做市团队用美国全市场综合行情带（SIP Consolidated Tape）的历史时间戳回测跨交易所套利，发现胜率高达 95%；实盘一跑却次次晚到吃残渣。原因是什么？",
        en: "An HFT cross-venue arb backtest built on consolidated SIP timestamps showed a 95% win rate, yet failed completely live. Why?"
      },
      options: {
        zh: [
          "SIP 汇总发布天然比各交易所直连专有行情（Direct Proprietary Feed）慢几十微秒到数毫秒，实盘中更快的机构早就利用直连 Feed 扫光了机会",
          "SIP 不包含纳斯达克的数据",
          "因为 DvP 交割周期改成了 T+1 导致套利失效",
          "CCP 对跨交易所套利征收了 50% 初始保证金"
        ],
        en: [
          "The consolidated SIP lags direct proprietary exchange feeds by µs–ms; faster firms using direct feeds already sniped those quotes before SIP printed",
          "The SIP omits Nasdaq quotes entirely",
          "T+1 DvP settlement blocked intraday fills",
          "CCPs charge 50% Initial Margin on arb trades"
        ]
      },
      answer: 0,
      explanation: {
        zh: "用滞后合并的 SIP 时间戳模拟纳秒/微秒级套利，等于拿着慢半拍的报纸去和直播厅里的人赛跑。",
        en: "Backtesting latency-sensitive signals on slower SIP timestamps vs live proprietary feeds creates pure phantom arbitrage."
      }
    },

    /* ===================== STAGE 06 ===================== */
    {
      id: "qs06-1",
      stageId: "s06",
      level: "foundational",
      tag: { zh: "基础 · Put-Call 平价", en: "Foundational · Put-Call Parity" },
      question: {
        zh: "无分红股票当前价 S = $100，无风险利率贴现后行权价 K = $100 的折现现值 PV(K) = $98。如果市场上同到期欧式 Call 卖 $7，无套利下同到期同 K 的欧式 Put 应卖多少钱？",
        en: "A non-dividend stock is at S = $100, PV(K) = $98 for strike K = $100, and the European Call trades at $7. What must the matching European Put cost?"
      },
      options: {
        zh: [
          "$7",
          "$5（由 C − P = S − PV(K) → 7 − P = 100 − 98 = 2 → P = 5）",
          "$9",
          "$2"
        ],
        en: [
          "$7",
          "$5 (from C − P = S − PV(K) → 7 − P = 100 − 98 = 2 → P = 5)",
          "$9",
          "$2"
        ]
      },
      answer: 1,
      explanation: {
        zh: "由 Put-Call Parity：C − P = S − PV(K)，代入得 7 − P = 100 − 98 = 2，所以 P = $5。任何偏离都会引发无风险套利！",
        en: "Put-Call Parity: C - P = S - PV(K) → 7 - P = 100 - 98 = 2 → P = $5."
      }
    },
    {
      id: "qs06-2",
      stageId: "s06",
      level: "core",
      tag: { zh: "核心 · 蝶式无套利", en: "Core · Butterfly Convexity" },
      question: {
        zh: "某自动化期权扫描脚本发现同到期行权价 K=90, 100, 110 的欧式看涨期权报价分别为 $14, $10, $5。请问这里存在什么异常？",
        en: "An option scanner spots European Calls with strikes K = 90, 100, 110 quoted at $14, $10, and $5. What arbitrage condition is violated?"
      },
      options: {
        zh: [
          "没有异常，价格随行权价递增而单调递减即可",
          "违反行权价凸性约束！买入 90C + 110C 并卖出 2 份 100C 构造的蝶式价差成本为 14 + 5 − 20 = −$1（负价格白拿现金，到期赔付却 ≥ 0）",
          "违反了时间价值必大于零的条件",
          "违反了美式看涨期权必须提前行权的边界"
        ],
        en: [
          "No violation; call prices simply decrease with strike",
          "Violates strike convexity! Long 90C + 110C − 2×100C butterfly costs 14 + 5 − 20 = −$1 (free upfront cash with non-negative payoff)",
          "Violates positive time value",
          "Violates American call early-exercise rule"
        ]
      },
      answer: 1,
      explanation: {
        zh: "蝶式价差（Long K1 + Long K3 − 2×Mid K2）在到期日无论标的落在哪里赔付都非负，因此今天的价格必须 ≥ 0（C 关于 K 必须下凸）。",
        en: "A Butterfly payoff is always ≥ 0 at expiry, so its price C(90)+C(110)-2C(100) must be ≥ 0 (convexity in strike)."
      }
    },
    {
      id: "qs06-3",
      stageId: "s06",
      level: "advanced",
      tag: { zh: "进阶 · 隐含密度与 Q 测度", en: "Advanced · Breeden-Litzenberger" },
      question: {
        zh: "某研究员用 Breeden-Litzenberger 公式 `e^(rT) · ∂²C/∂K²` 从标普 500 期权价格曲线提取出左尾概率分布，直接当作「标普未来一年大跌 20% 的真实客观概率」去算策略夏普比率。这犯了什么概念错误？",
        en: "A researcher integrates `e^(rT) · ∂²C/∂K²` to compute the probability of a 20% crash and plugs it directly into a Sharpe optimization as the real-world crash odds. What is the flaw?"
      },
      options: {
        zh: [
          "混淆了风险中性测度 Q 与真实世界测度 P：期权价格隐含的风险中性左尾放大了投资者对崩盘的恐慌溢价（Variance Risk Premium），远高于真实历史崩盘频率",
          "Breeden-Litzenberger 公式只能用于看跌期权，不能用于看涨期权",
          "求二阶导数时必须先除以股票的 Beta",
          "只有二叉树才能计算隐含密度"
        ],
        en: [
          "Conflating Risk-Neutral Q with Real-World P: option-implied density Q bakes in crash-fear risk premia, overstating true P-measure crash odds",
          "Breeden-Litzenberger only works on Puts, never Calls",
          "You must divide ∂²C/∂K² by equity Beta first",
          "Implied densities can only be extracted from binomial trees"
        ]
      },
      answer: 0,
      explanation: {
        zh: "测度 Q 将真实概率与投资者的风险厌恶权重（Pricing Kernel / 恐慌溢价）乘在了一起：买暴跌保险的人太多把左尾价格推高，使得 Q 下的左尾面积明显胖于真实 P 测度。",
        en: "Q-density weights real probabilities by investors' marginal utility (crash aversion), making Q's left tail systematically fatter than real-world P."
      }
    },

    /* ===================== STAGE 07 ===================== */
    {
      id: "qs07-1",
      stageId: "s07",
      level: "foundational",
      tag: { zh: "基础 · Gamma 与 Theta", en: "Foundational · Gamma vs Theta" },
      question: {
        zh: "如果你买入一手平值跨式期权组合（Long Straddle）并在整个持仓期间持续保持 Delta 中性对冲，你到底在押注什么？",
        en: "When you buy an ATM Straddle and continuously Delta-hedge it throughout its life, what exact bet are you making?"
      },
      options: {
        zh: [
          "押注标的资产会单边大涨",
          "押注标的在剩余期限内的「实际已实现波动率（Realized Vol）」高于你买期权时付出的「隐含波动率（Implied Vol）」",
          "押注无风险利率大幅下跌",
          "押注该股票会在除息日大幅分红"
        ],
        en: [
          "A bullish directional rally in spot",
          "That Realized Volatility over the horizon beats the Implied Volatility priced into your Theta rent",
          "A sharp cut in risk-free interest rates",
          "A surprise dividend hike"
        ]
      },
      answer: 1,
      explanation: {
        zh: "Delta 中性组合屏蔽了一阶方向风险，每日 PnL ∝ ½·Γ·S²·(σ_real² − σ_imp²)·Δt：真正赚的是波动幅度能否打赢每日流失的 Theta。",
        en: "Delta-hedged Long Gamma PnL scales with (Realized Var − Implied Var): your hedging gains must outrun daily Theta decay."
      }
    },
    {
      id: "qs07-2",
      stageId: "s07",
      level: "core",
      tag: { zh: "核心 · 对冲频率与成本", en: "Core · Leland & Discrete Hedge" },
      question: {
        zh: "一位量化工程师为了让 Delta 对冲误差趋近于零，把系统调成「股价每跳动 1 美分就立即发市价单对冲」，结果策略稳步流血亏损。这印证了什么原理？",
        en: "To minimize hedging tracking error, an engineer configures a Delta-hedger to rebalance via market orders on every 1¢ spot tick—and steadily bleeds money. Why?"
      },
      options: {
        zh: [
          "现实市场存在买卖价差和交易成本（Leland 模型）：过度高频调仓导致交易成本增长速度远超离散对冲方差的缩减，必须设置带宽容忍小幅漂移",
          "因为 Black-Scholes 公式要求每小时对冲一次",
          "高频对冲会把 Vega 变成负数",
          "每跳 1 美分调仓会导致交易所封禁账号"
        ],
        en: [
          "Under transaction costs (Leland / Whalley-Wilmott), trading every tiny tick burns spread far faster than it reduces variance—an optimal no-trade Delta band is needed",
          "Black-Scholes requires exact hourly rebalancing",
          "Tick-level hedging flips Vega negative",
          "Exchanges ban accounts that hedge on 1¢ moves"
        ]
      },
      answer: 0,
      explanation: {
        zh: "有摩擦世界里不存在完美无成本连续复制。工程实践通过设置成本敏感的 Delta 容忍带宽（No-Trade Band），在方差与滑点间取最优折衷。",
        en: "Transaction costs break continuous hedging; optimal control uses a cost-aware Delta tolerance band before trading."
      }
    },
    {
      id: "qs07-3",
      stageId: "s07",
      level: "advanced",
      tag: { zh: "进阶 · AAD 与高阶 Greeks", en: "Advanced · AAD & Vanna/Charm" },
      question: {
        zh: "某银行衍生品账簿对 400 个市场参数（不同期限利率、隐含波动率网格点、标的价格）敏感，传统每晚「Bump-and-Revalue」蒙特卡洛重跑要花 9 小时。架构师引入 AAD 后缩短至 8 分钟。AAD 为什么能快上百倍？",
        en: "A bank risk job computing 400 sensitivities via Bump-and-Revalue Monte Carlo took 9 hours nightly; switching to AAD cut it to 8 minutes. How?"
      },
      options: {
        zh: [
          "AAD 将蒙特卡洛路径计算记录为计算图，利用反向伴随自动微分在一次前向 + 一次反向传播中以 O(1) 倍时间同时产出全部 400 个导数",
          "AAD 直接把 400 个参数合并成一个平均标量",
          "AAD 跳过了随机数生成直接返回近似零值",
          "AAD 自动将美式期权转成了欧式期权"
        ],
        en: [
          "AAD records the pricing computation graph and computes all 400 exact gradients simultaneously in a single reverse-mode pass (O(1) overhead vs 401 full MC runs)",
          "AAD averages all 400 parameters into one scalar",
          "AAD skips path simulation completely",
          "AAD converts American payoffs to European"
        ]
      },
      answer: 0,
      explanation: {
        zh: "反向模式自动微分（即深度学习的 Backpropagation）对「多输入（400 个参数）、单输出（账簿现值 PV）」的函数具有压倒性复杂度优势。",
        en: "Reverse-mode AD excels at many-inputs-to-one-output functions, delivering every market sensitivity in one backward tape pass."
      }
    },

    /* ===================== STAGE 08 ===================== */
    {
      id: "qs08-1",
      stageId: "s08",
      level: "foundational",
      tag: { zh: "基础 · Black-Scholes", en: "Foundational · BS & Volatility" },
      question: {
        zh: "既然大家都知道现实世界股价有肥尾跳跃、且不同行权价对应不同的隐含波动率（微笑曲面），为什么华尔街期权交易台依然每秒都在调用 Black-Scholes 公式？",
        en: "Since everyone knows BS's constant-volatility assumption is empirically false, why do option desks still evaluate Black-Scholes every second?"
      },
      options: {
        zh: [
          "因为法律规定期权交易所只能用 Black-Scholes",
          "BS 已被当作行业统一的「报价编解码器（Quote Codec）」：交易员按不同行权价报出不同的隐含波动率 IV，通过 BS 公式无损换算成具体美元价格",
          "因为其他模型无法计算看跌期权",
          "因为 Black-Scholes 可以准确预测明天股票涨跌"
        ],
        en: [
          "Securities law mandates Black-Scholes for all quotes",
          "BS serves as the universal 'Price ↔ Implied Vol' translation codec across strike/expiry smiles",
          "Other models cannot price put options",
          "BS predicts tomorrow's equity direction"
        ]
      },
      answer: 1,
      explanation: {
        zh: "把不同行权价/期限的报价统一用 BS 转成 IV 单位后，既剥离了现货每分钟跳动和到期时间变化带来的价格干扰，又能直观对比相对贵贱。",
        en: "Quoting in BS Implied Volatility strips out spot ticks and time decay, making cross-strike/expiry relative value directly comparable."
      }
    },
    {
      id: "qs08-2",
      stageId: "s08",
      level: "core",
      tag: { zh: "核心 · 隐含波动率反解", en: "Core · IV Root-Finding" },
      question: {
        zh: "写隐含波动率反解器时，某工程师直接写了纯 Newton-Raphson 循环 `sigma -= (BS(sigma) - mkt) / Vega(sigma)`。结果遇到深度虚值（OTM）期权立刻崩溃报错 `NaN` 或发散。为什么？",
        en: "A pure Newton-Raphson IV solver (`sigma -= (BS - mkt)/Vega`) blows up to NaN on deep OTM options. Why?"
      },
      options: {
        zh: [
          "深度虚值区期权对波动率极不敏感，Vega 趋近于 0（除以极小数导致步长爆炸），必须结合 Brent 区间夹逼或 Jäckel 有理逼近保底",
          "深度虚值期权的 Gamma 为负数",
          "期权价格关于 σ 不是单调函数",
          "看跌期权的 Vega 永远为负数"
        ],
        en: [
          "In deep OTM/ITM wings, Vega → 0, causing division by near-zero step blowups—requiring safe Brent bracketing or Jäckel's rational method",
          "Deep OTM options have negative Gamma",
          "Option price isn't monotonic in σ",
          "Put Vegas are always negative"
        ]
      },
      answer: 0,
      explanation: {
        zh: "Vega 永远严格大于 0 但可在两翼呈指数级趋零（e^-d1²/2）。生产级 IV 反解必须防止除零跳出合法区间（用保底二分/Brent 或 Jäckel 法）。",
        en: "Because Vega vanishes exponentially in the wings (`exp(-d1^2/2)`), pure Newton overshoots; pair with bracketed Brent or Jäckel's Let's Be Rational."
      }
    },
    {
      id: "qs08-3",
      stageId: "s08",
      level: "advanced",
      tag: { zh: "进阶 · 校准与数值选择", en: "Advanced · Calibration & LSM" },
      question: {
        zh: "你需要为一个同时挂钩 12 只科技股、带有每月触发观察窗且允许提前赎回的路径依赖结构化票据定价与算对冲。在 PDE 有限差分与蒙特卡洛间该如何选型？",
        en: "You must price and hedge a path-dependent callable note linked to a 12-stock basket. Should you pick a Finite-Difference PDE grid or Monte Carlo?"
      },
      options: {
        zh: [
          "选用 12 维 PDE 有限差分网格，速度快且精度高",
          "选用「带 Sobol QMC + 控制变量的 Longstaff-Schwartz (LSM) 蒙特卡洛」：12 维网格在 PDE 下遭遇指数级维度灾难无法存下，而 MC 复杂度随维数仅线性增长且 LSM 可处理提前行权",
          "直接套用单资产 Black-Scholes 解析公式乘以 12",
          "用一维二叉树把 12 只股票价格直接求平均"
        ],
        en: [
          "12D Finite-Difference PDE grid for exact speed",
          "Longstaff-Schwartz (LSM) Monte Carlo with Sobol QMC & Control Variates: 12D PDE suffers exponential curse of dimensionality, whereas MC scales linearly and LSM handles early exercise",
          "Multiply single-asset Black-Scholes by 12",
          "Average the 12 spot prices into a 1D binomial tree"
        ]
      },
      answer: 1,
      explanation: {
        zh: "PDE 每维 100 格在 12 维下就是 100¹² 个状态节点（彻底不可算）；MC 随维度呈线性扩展，结合 Sobol 与 LSM 正是高维含早赎权奇异品的标准工业解法。",
        en: "A 12D PDE grid with 100 points/axis needs 10^24 nodes! Monte Carlo scales linearly with dimension, while Sobol + LSM resolve convergence and early exercise."
      }
    }
,

    /* ===================== STAGE 09 ===================== */
    {
      id: "qs09-1",
      stageId: "s09",
      level: "foundational",
      tag: { zh: "基础 · 订单簿队列", en: "Foundational · LOB Queue" },
      question: {
        zh: "在标准价格-时间优先（Price-Time FIFO）撮合引擎中，你在 $100.00 买一排在第 3 位挂了 200 股，接着发现还想多买于是把这笔挂单直接改单（Modify）增大到 500 股。会发生什么？",
        en: "In a Price-Time FIFO matching engine, you rest 200 shares at $100.00 Bid (rank #3) and send a Modify increasing size to 500 shares. What happens?"
      },
      options: {
        zh: [
          "全部 500 股保留原来的第 3 位排队位置",
          "大多数交易所会将改大数量视为撤单重下（Loss of Priority），你的整笔 500 股（或增量）退回 $100.00 队列最末尾",
          "价格自动涨到 $100.01",
          "立刻按 Pro-Rata 比例抢占前面两位的成交"
        ],
        en: [
          "All 500 shares retain rank #3",
          "Increasing resting size forfeits time priority—pushing your order to the back of the $100.00 FIFO queue",
          "The price automatically steps up to $100.01",
          "Your order converts to Pro-Rata priority"
        ]
      },
      answer: 1,
      explanation: {
        zh: "FIFO 公平原则禁止排在队头的人无限扩量插队：减量（Size Down）保留原时间戳，增量（Size Up）则丧失时间优先权（应该再另下一笔 300 股新单在后面排）。",
        en: "Decreasing size preserves queue rank, whereas increasing size loses time priority—always send a separate child order for extra size!"
      }
    },
    {
      id: "qs09-2",
      stageId: "s09",
      level: "core",
      tag: { zh: "核心 · Microprice", en: "Core · Microprice" },
      question: {
        zh: "当前盘口买一价 $50.00 挂单 9,000 股，卖一价 $50.02 挂单 1,000 股。用队列失衡加权公式算出的 Microprice 是多少，以及它传达什么短期信号？",
        en: "Best Bid is $50.00 for 9,000 shares and Best Ask is $50.02 for 1,000 shares. What is the queue-weighted Microprice and its signal?"
      },
      options: {
        zh: [
          "$50.010（等于简单中间价）",
          "$50.018（(50.00×1000 + 50.02×9000)/10000，强烈靠向薄弱卖一，预示卖一即将被吃穿涨价）",
          "$50.002（靠向厚实的买一）",
          "$49.990（低于买一）"
        ],
        en: [
          "$50.010 (simple mid)",
          "$50.018 ((50.00×1000 + 50.02×9000)/10000—skewed sharply toward the thin Ask, signaling imminent upward tick)",
          "$50.002 (leaning toward heavy Bid)",
          "$49.990 (below Bid)"
        ]
      },
      answer: 1,
      explanation: {
        zh: "买盘极厚而卖盘极薄时，买单更容易吃穿卖一导致价格上跳，所以 Microprice 交叉乘以对面厚度靠向更薄的那一侧（$50.018）。",
        en: "Microprice cross-weights each price by the OPPOSITE side's queue depth, pulling fair value toward the thinner Ask ($50.018)."
      }
    },
    {
      id: "qs09-3",
      stageId: "s09",
      level: "advanced",
      tag: { zh: "进阶 · 回测假象与队列", en: "Advanced · LOB Fill Simulation" },
      question: {
        zh: "在写限价单撮合回测器时，若设定「只要市场成交价等于我方挂单价就算立即全额成交」，往往会导致策略虚高到离谱。这漏掉了哪两大真实微观结构约束？",
        en: "Simulating limit orders with 'touch-to-fill' (assuming instant full fills whenever market prints at your price) severely inflates backtest PnL. What two constraints are missed?"
      },
      options: {
        zh: [
          "前方排队深度尚未耗尽（Queue Priority）+ 成交本身带来的逆向选择（价格即将对你不利时你才一定轮得到成交）",
          "漏掉了收盘集合竞价的 1/32 进制",
          "漏掉了交易所向客户发放的红利",
          "漏掉了 L1 报价必须包含暗池挂单"
        ],
        en: [
          "FIFO queue ahead of you must clear first, AND passive fills suffer Adverse Selection (you fill reliably mainly when informed flow sweeps your level)",
          "32nd-fraction auction rounding",
          "Exchange dividend payouts to resting makers",
          "Inclusion of hidden dark pool size in L1 feeds"
        ]
      },
      answer: 0,
      explanation: {
        zh: "如果价格在你前面停了一下没吃穿队列你就涨飞了，真实中你一分钱没买到；只有卖方凶狠砸穿整档时你才必定买到（买完就跌）。Touch-to-Fill 完美错过痛苦、全收利润！",
        en: "Touch-to-fill gives you wins when market bounces off your price without clearing the queue, ignoring both queue rank and adverse selection."
      }
    },

    /* ===================== STAGE 10 ===================== */
    {
      id: "qs10-1",
      stageId: "s10",
      level: "foundational",
      tag: { zh: "基础 · 做市库存", en: "Foundational · Inventory Skewing" },
      question: {
        zh: "做市商当前理论公允价 s = $100.00，但刚才连续有卖家砸盘，导致做市商手里囤积了 +50,000 股多余多头库存。下一步他应当如何调整双边报价？",
        en: "A market maker's fair value is $100.00, but aggressive sellers just filled them up to +50,000 excess long shares. How should they adjust their two-sided quotes?"
      },
      options: {
        zh: [
          "把买卖报价同时向上抬高到 $100.02 / $100.04 以补偿持有成本",
          "把买卖报价中心整体向下平移（Inventory Skewing，例如报 $99.97 / $99.99），鼓励市场来买走多余库存同时压低继续被动买入概率",
          "彻底撤掉所有买单只挂卖单直到亏完为止",
          "保持围绕 $100.00 完全对称不动"
        ],
        en: [
          "Shift both Bid and Ask higher ($100.02 / $100.04)",
          "Skew both Bid and Ask downward (e.g., $99.97 / $99.99) to attract passive buyers and deter new sells",
          "Pull all Bids and leave only Asks",
          "Keep quotes strictly symmetric around $100.00"
        ]
      },
      answer: 1,
      explanation: {
        zh: "Inventory Skewing 是核心生存技巧：多头过重时降低保留价格 r(s, q) = s − γσ²qτ，靠略低卖价主动诱导买方帮你被动平掉多余库存。",
        en: "Skewing shifts reservation price downward when long (`r = s − γσ²qτ`), letting passive fills mean-revert inventory without crossing the spread."
      }
    },
    {
      id: "qs10-2",
      stageId: "s10",
      level: "core",
      tag: { zh: "核心 · Markout 诊断", en: "Core · Markout Drift" },
      question: {
        zh: "交易台分析某期权/现货做市账户的 Markout 统计：平均赚取半价差（Half-Spread）+1.8 bps，但成交后 +1 秒的价格漂移（Price Impact）平均亏掉 −2.1 bps。该做市商目前的净实现价差（Realized Spread）与诊断结论是？",
        en: "A market maker averages +1.8 bps Half-Spread at fill, but sees -2.1 bps price drift at +1 second post-trade. What is their Realized Spread and diagnosis?"
      },
      options: {
        zh: [
          "Realized Spread = +3.9 bps，做市大赚",
          "Realized Spread = −0.3 bps（纯亏损！）：你的报价太慢或对手流毒性太高，每次被扫后市场迅速朝对你不利方向跳走",
          "Realized Spread = +1.8 bps，1 秒后漂移不计入做市收益",
          "只需要把撤单速度放慢就能转亏为盈"
        ],
        en: [
          "+3.9 bps Realized Spread; healthy profit",
          "-0.3 bps Realized Spread (losing money!): adverse selection from toxic/faster flow exceeds spread earned",
          "+1.8 bps; +1s drift is irrelevant",
          "Slowing down quote updates will fix it"
        ]
      },
      answer: 1,
      explanation: {
        zh: "Realized Spread = Effective Half-Spread − Markout Impact = 1.8 − 2.1 = −0.3 bps。做市商必须提速、加宽报价或过滤掉有毒交易对手。",
        en: "Realized Spread = Half-Spread − Adverse Markout = +1.8 − 2.1 = -0.3 bps. You are getting sniped—cut latency, widen spreads, or segment toxic flow."
      }
    },
    {
      id: "qs10-3",
      stageId: "s10",
      level: "advanced",
      tag: { zh: "进阶 · 抢跑与成交率陷阱", en: "Advanced · Cancel Race & Fill Ratio" },
      question: {
        zh: "软件团队重构了做市报价引擎后自豪汇报：「我们的做市挂单成交率（Fill Ratio）从 18% 暴涨到了 68%！」为什么资深交易员听完反而警铃大作立刻要求排查？",
        en: "After refactoring a market-making engine, engineers celebrate that passive Fill Ratio jumped from 18% to 68%. Why does the head trader immediately panic?"
      },
      options: {
        zh: [
          "成交率暴涨通常意味着报价延迟变高或公允价模型失效（Stale Quotes），导致全市场套利机器人专挑你过时报错的价位疯狂收割（逆向选择飙升）",
          "因为交易所禁止做市商成交率超过 50%",
          "因为成交率提高会减少交易所返佣",
          "因为高成交率会导致 Stock Loan 变成 Hard-to-Borrow"
        ],
        en: [
          "A sudden jump in passive fill ratio almost always means stale quotes or a broken fair-value model—fast snipers are picking you off constantly",
          "Exchanges cap maker fill ratios at 50%",
          "Higher fill ratios forfeit maker rebates",
          "High fill rates trigger stock-loan recalls"
        ]
      },
      answer: 0,
      explanation: {
        zh: "在强逆向选择环境下，「好填的单子往往有毒」。当你的挂单突然变得极其容易成交，极大概率是因为全市场的更快程序都在把你当提款机。",
        en: "In market making, getting filled effortlessly is the classic signature of being stale and picked off by faster participants."
      }
    },

    /* ===================== STAGE 11 ===================== */
    {
      id: "qs11-1",
      stageId: "s11",
      level: "foundational",
      tag: { zh: "基础 · 隐性与显性成本", en: "Foundational · Explicit vs Implicit" },
      question: {
        zh: "机构基金执行大额换仓时，以下哪一项属于「显性成本（Explicit Cost）」，而哪几项属于水面下占主导的「隐性成本（Implicit Cost）」？",
        en: "When an institutional fund executes a large rebalance, which item is Explicit vs Implicit cost?"
      },
      options: {
        zh: [
          "显性：券商佣金与交易所规费；隐性：买卖价差、自身大单冲击成本、决策延误成本与未成交踏空机会成本",
          "显性：市场冲击成本；隐性：券商固定佣金",
          "显性：未成交机会成本；隐性：印花税",
          "所有交易成本在券商对账单上都会精确明列"
        ],
        en: [
          "Explicit: commissions, exchange fees, taxes; Implicit: bid-ask spread, market impact, delay drift, and missed-fill opportunity cost",
          "Explicit: market impact; Implicit: broker commission",
          "Explicit: opportunity cost; Implicit: transaction tax",
          "All trading costs appear cleanly on broker invoices"
        ]
      },
      answer: 0,
      explanation: {
        zh: "券商账单只写显性费用（通常 < 10%），而隐性滑点与冲击往往高达显性费用的 5–20 倍，必须靠 TCA 体系重构基准来测量。",
        en: "Broker invoices only show explicit fees; implicit spread, impact, and opportunity costs typically dominate total execution drag by 5x–20x."
      }
    },
    {
      id: "qs11-2",
      stageId: "s11",
      level: "core",
      tag: { zh: "核心 · 平方根冲击定律", en: "Core · Square-Root Impact Law" },
      question: {
        zh: "已知某股票日均成交额 ADV = $100M、日波动率 σ = 2% (200 bps)，预估市场冲击模型采用平方根定律 `Impact ≈ 0.5 · σ · √(Q / ADV)`。当基金买入规模 Q 从 $1M 扩大 9 倍到 $9M 时，预期冲击成本会怎么变？",
        en: "Under the Square-Root Law (`Impact ≈ 0.5 · σ · √(Q/ADV)`) with σ = 200 bps and ADV = $100M, what happens when order size Q increases 9x from $1M to $9M?"
      },
      options: {
        zh: [
          "扩大 9 倍（从 10 bps 变成 90 bps）",
          "扩大 3 倍（从 0.5×200×√0.01 = 10 bps 变成 0.5×200×√0.09 = 30 bps）",
          "完全不变，永远维持在 10 bps",
          "缩小 3 倍"
        ],
        en: [
          "Scales 9x (10 bps → 90 bps)",
          "Scales 3x (from 0.5×200×√0.01 = 10 bps to 0.5×200×√0.09 = 30 bps)",
          "Stays constant at 10 bps",
          "Drops by 3x"
        ]
      },
      answer: 1,
      explanation: {
        zh: "平方根标度律 `√9 = 3`：规模翻 9 倍时单边冲击翻 3 倍（10 bps → 30 bps），而总美元冲击损耗（Q × Impact）则暴增 27 倍！这正是策略容量限制的物理根源。",
        en: "Size 9x increases bps impact by √9 = 3x (10 → 30 bps), and total dollar slippage (Q × Impact) explodes by 27x!"
      }
    },
    {
      id: "qs11-3",
      stageId: "s11",
      level: "advanced",
      tag: { zh: "进阶 · VWAP 博弈与 TCA 显著性", en: "Advanced · VWAP Bias & SNR" },
      question: {
        zh: "某客户交易占某冷门股全天总成交量的 25%，却拿着「当天买入均价完全等于全天 VWAP」向基金经理邀功。为什么用全天 VWAP 评估自身超大占比订单存在严重偏差？",
        en: "A desk trades 25% of a stock's daily volume and boasts of matching full-day VWAP. Why is full-day VWAP a biased benchmark here?"
      },
      options: {
        zh: [
          "自相关基准污染（Benchmark Gaming）：你自己的巨额买单就占了全天 VWAP 权重的 25%，并且你一路把市场价格和全天 VWAP 一起推高了，跟自己比当然看似零滑点",
          "VWAP 仅适用于债券而不适用于股票",
          "因为 VWAP 包含开盘竞价但剔除了盘中连续撮合",
          "因为单笔订单的 VWAP 没有减去显性印花税"
        ],
        en: [
          "Benchmark contamination: your own 25% volume directly pulls full-day VWAP upward alongside your fills, masking massive permanent & temporary impact",
          "VWAP only applies to fixed income",
          "VWAP excludes continuous intraday trades",
          "VWAP omits explicit commissions"
        ]
      },
      answer: 0,
      explanation: {
        zh: "评估大单必须看下单前决策价（Decision / Arrival Price）的 Implementation Shortfall，并剥离自身成交量对市场基准的污染。",
        en: "Large orders pollute full-day VWAP; measure true impact against pre-trade Decision/Arrival prices via Implementation Shortfall."
      }
    },

    /* ===================== STAGE 12 ===================== */
    {
      id: "qs12-1",
      stageId: "s12",
      level: "foundational",
      tag: { zh: "基础 · 执行算法选型", en: "Foundational · Algo Selection" },
      question: {
        zh: "你开发了一个持仓周期仅有 2 小时、前 15 分钟信号衰减最猛烈的短线 Alpha 模型。现在要把一批订单送进 EMS 算法，最该选哪种基准策略？",
        en: "Your short-term alpha signal decays sharply within its first 15 minutes (2-hour total horizon). Which EMS execution benchmark/schedule fits best?"
      },
      options: {
        zh: [
          "全天均匀切片的 6.5 小时 TWAP",
          "高紧迫度（高 λ）前倾型的 Arrival-Price / Implementation Shortfall（IS）算法，在信号衰减前快速锁定到达价",
          "完全遵循全天 U 型量能曲线、把一半单量留到下午 4 点收盘才买的 VWAP",
          "固定每隔 10 分钟买一次 100 股的机械单"
        ],
        en: [
          "Full-day 6.5-hour uniform TWAP",
          "Front-loaded, high-urgency Implementation Shortfall (Arrival-Price) algo capturing alpha before decay",
          "Full-day U-shaped VWAP pushing half the volume to the close",
          "Strict 100-share prints every 10 minutes"
        ]
      },
      answer: 1,
      explanation: {
        zh: "信号衰减快时，延迟机会成本远高于瞬时盘口冲击。IS 算法通过风险厌恶参数 λ 前倾加快执行进度。",
        en: "When alpha decays rapidly, delay cost dominates impact—requiring a front-loaded Implementation Shortfall trajectory."
      }
    },
    {
      id: "qs12-2",
      stageId: "s12",
      level: "core",
      tag: { zh: "核心 · 反捕食防指纹", en: "Core · Anti-Gaming" },
      question: {
        zh: "一个刚上线的 VWAP 算法每整点整分准时在明池发送完全相同的买单量，结果运行两周后 TCA 发现每次发单前 100ms 卖一总被人提前吃光涨价。这里出现了什么问题，如何修复？",
        en: "A naive VWAP bot sends fixed child clips on exact 60s boundaries, and TCA reveals Ask levels jumping 100ms before every slice. What happened and how do you fix it?"
      },
      options: {
        zh: [
          "Information Leakage（信息泄漏）：周期性指纹被高频捕食者识别并抢跑。应加入时间/手数随机抖动、优先路由暗池中间价并在发现逆向漂移时动态退缩",
          "是因为使用了非复权历史价格",
          "应该把发单改成固定每 30.0 秒一次，翻倍节奏就能跑赢高频",
          "因为没有向交易所支付高水位线管理费"
        ],
        en: [
          "Information Leakage / Signalling: HFT predators fingerprinted your clock cadence. Add timing/size randomization, dark midpoint routing, and adverse-drift backoff",
          "Unadjusted corporate actions broke sizing",
          "Switch to an exact 30.0s fixed cadence to beat HFTs",
          "Missing High-Water Mark exchange fees"
        ]
      },
      answer: 0,
      explanation: {
        zh: "任何机械周期性都会变成电子市场里的明牌靶子；工业执行引擎必配随机抖动（Anti-Gaming Jitter）与暗池掩护。",
        en: "Mechanical periodicity creates a trivial side-channel for HFT front-runners; randomize child timing/sizing and conceal parent intent in dark midpoint pools."
      }
    },
    {
      id: "qs12-3",
      stageId: "s12",
      level: "advanced",
      tag: { zh: "进阶 · 组合联动调度", en: "Advanced · Coupled List Execution" },
      question: {
        zh: "今天盘前优化器生成了一个严格市场中性调仓清单：买入 $50M 科技股组 + 卖出 $50M 金融股组。为什么不能在 EMS 里把每只股票丢进各自独立互不通信的 TWAP 线程？",
        en: "Pre-market optimization emits a market-neutral rebalance ($50M Tech buys, $50M Bank sells). Why shouldn't your EMS launch independent per-ticker TWAP threads?"
      },
      options: {
        zh: [
          "不同股票流动性各异，若买单 1 小时就全成交而空单下午才磨蹭完成，盘中数小时组合会暴露出高达 $50M 的单边净方向 Beta 风险！必须使用风险耦合的组合交易列表调度器",
          "因为单线程 TWAP 无法使用暗池",
          "因为跨行业不能在同一个交易所成交",
          "因为同时跑 50 个 TWAP 会超过 Python GIL 限制"
        ],
        en: [
          "Different liquidity speeds cause one side to finish early while the other lags—leaving $50M of unhedged market Beta intraday! You need a risk-coupled portfolio scheduler",
          "Independent TWAPs cannot access dark pools",
          "Tech and Financials settle on different calendars",
          "Running 50 TWAP threads hits Python's GIL"
        ]
      },
      answer: 0,
      explanation: {
        zh: "组合执行调度器（Portfolio Trade List Scheduler）实时追踪净 Dollar/Factor 残余敞口，对冲腿慢了就自动放缓领先腿，保持全天净风险受控。",
        en: "Coupled portfolio execution tracks live net Beta/Dollar imbalance across all children, throttling faster legs when hedges fall behind."
      }
    },

    /* ===================== STAGE 13 ===================== */
    {
      id: "qs13-1",
      stageId: "s13",
      level: "foundational",
      tag: { zh: "基础 · 切线组合与有效前沿", en: "Foundational · Tangency & CML" },
      question: {
        zh: "在马科维茨投资组合理论中，从无风险利率点出发向所有风险资产构成的「有效前沿」作切线（Capital Market Line），这个切点组合（Tangency Portfolio）具有什么核心数学意义？",
        en: "In Markowitz MPT, what is the defining mathematical property of the Tangency Portfolio where the Capital Market Line touches the Efficient Frontier?"
      },
      options: {
        zh: [
          "它是所有全风险资产组合中总方差绝对最小的组合",
          "它是风险调整后超额收益最大化——即全市场「夏普比率（Sharpe Ratio）最高」的风险资产配比，所有投资者只需按不同杠杆配置它与无风险资产即可（两基金分离）",
          "它是等权 1/N 组合",
          "它保证永远不会产生任何回撤"
        ],
        en: [
          "It has the lowest absolute variance among all portfolios",
          "It achieves the maximum possible Sharpe Ratio among risky portfolios; under Two-Fund Separation every investor holds it blended with risk-free cash",
          "It equals the naive 1/N allocation",
          "It guarantees zero drawdown"
        ]
      },
      answer: 1,
      explanation: {
        zh: "切线组合最大化 (E[R_p] − R_f) / σ_p（即夏普比率）；风险厌恶度只决定你借钱还是存钱（在 CML 上前后移动），不改变风险资产内部结构。",
        en: "The Tangency Portfolio maximizes Sharpe Ratio; investor risk aversion only scales leverage along the CML between cash and that single risky basket."
      }
    },
    {
      id: "qs13-2",
      stageId: "s13",
      level: "core",
      tag: { zh: "核心 · 协方差病态与收缩", en: "Core · MVO & Ledoit-Wolf" },
      question: {
        zh: "用过去 180 个交易日（T=180）的日收益率计算 400 只股票（N=400）的样本协方差矩阵并直接求逆 `Σ⁻¹μ` 做均值方差优化，系统立刻报错矩阵奇异或权重极端发散。本质原因和工程解是什么？",
        en: "Computing a 400-stock sample covariance matrix over 180 days (N > T) and inverting `Σ⁻¹μ` explodes or throws a singular-matrix error. Why, and what fixes it?"
      },
      options: {
        zh: [
          "当 N > T 时样本协方差矩阵秩至多为 T−1（不满秩奇异！），求逆会剧烈放大微小噪声。应使用 Ledoit-Wolf 收缩、Barra 因子模型或免求逆的 HRP（层次风险平价）",
          "因为 180 天必须取对数才能满足正态分布",
          "只要把收益率从日频乘以 252 变成年化就能让矩阵可逆",
          "把所有缺失值填为 0 即可让样本协方差满秩"
        ],
        en: [
          "When N > T, sample covariance has rank ≤ T−1 (mathematically singular!) and amplifies tiny noise eigenvalues. Apply Ledoit-Wolf shrinkage, factor covariance, or inversion-free HRP",
          "Daily returns must be log-transformed to be invertible",
          "Annualizing returns by 252 restores full rank",
          "Filling missing rows with zero restores rank"
        ]
      },
      answer: 0,
      explanation: {
        zh: "在 N > T 的高维小样本世界里，样本协方差必然有 N − T + 1 个零特征值！必须用收缩正则化、因子降维或 HRP 聚类替代原始样本求逆。",
        en: "With N > T, at least N − T + 1 eigenvalues are identically zero! Shrinkage, factor decomposition, or HRP clustering are mandatory."
      }
    },
    {
      id: "qs13-3",
      stageId: "s13",
      level: "advanced",
      tag: { zh: "进阶 · 凯利准则与换手成本", en: "Advanced · Kelly & TC QP" },
      question: {
        zh: "某多策略研究组发现单个子策略年化夏普 1.8、年化波动率 10%。按全凯利公式 `f* = μ / σ²` 算出 18 倍杠杆！但为什么实盘中连经验最老道的量化基金也几乎只跑 0.25x–0.5x 凯利，且在优化器里必加 L1 换手惩罚？",
        en: "A strategy shows Sharpe = 1.8 at 10% vol, giving an 18x Full-Kelly leverage! Why do elite quant funds still cap around 0.25x–0.5x Kelly and add L1 turnover penalties?"
      },
      options: {
        zh: [
          "μ 和 σ 存在估计误差与肥尾崩盘（全凯利一旦估偏即翻倍爆仓，半凯利仅牺牲 25% 收益却压低 75% 方差）；L1 惩罚则构造无交易缓冲带，防止优化器为微弱信号抖动天天反复倒手烧掉利润",
          "因为主经纪商最高只允许 0.5 倍杠杆",
          "L1 惩罚专门用于提高组合的换手率",
          "因为半凯利会让期望收益高于全凯利"
        ],
        en: [
          "Parameter uncertainty & fat tails make Full Kelly dangerously fragile (Half-Kelly cuts variance 75% for just 25% growth cost), while L1 penalties create a no-trade deadzone eliminating churn",
          "Prime Brokers cap all funds at 0.5x gross leverage",
          "L1 penalties are designed to maximize turnover",
          "Half-Kelly yields strictly higher mean return than Full Kelly"
        ]
      },
      answer: 0,
      explanation: {
        zh: "Fractional Kelly 保护组合免于估计误差导致的过度杠杆毁灭；L1 惩罚在凸优化次梯度条件下精确产生「信号变动不够大就不调仓」的工程惰性。",
        en: "Fractional Kelly cushions estimation error and fat tails, while L1 cost penalties mathematically enforce hysteresis against noisy alpha churn."
      }
    },

    /* ===================== STAGE 14 ===================== */
    {
      id: "qs14-1",
      stageId: "s14",
      level: "foundational",
      tag: { zh: "基础 · VaR vs ES", en: "Foundational · VaR vs Expected Shortfall" },
      question: {
        zh: "为什么巴塞尔 III（FRTB）监管框架决定用 97.5% Expected Shortfall（ES / CVaR）全面替代传统的 99% VaR？",
        en: "Why did Basel III (FRTB) replace traditional 99% Value at Risk (VaR) with 97.5% Expected Shortfall (ES / CVaR)?"
      },
      options: {
        zh: [
          "VaR 只回答「最坏 1% 的门槛在哪里」而彻底忽略跌破门槛后到底会亏多少，且违背次可加性（合并风险可能比分开更大）；ES 则是尾部期望均值，既度量极端灾难深度又满足一致性公理",
          "因为 VaR 计算太慢而 ES 只需要一次算术平均",
          "因为 99% VaR 只能用于加密货币不能用于债券",
          "因为 ES 永远给出比 VaR 更小的数字帮银行省资本金"
        ],
        en: [
          "VaR ignores how catastrophic losses get beyond the cutoff and violates subadditivity; ES averages the entire bad tail, capturing tail severity coherently",
          "VaR is computationally slower than ES",
          "VaR only applies to crypto assets",
          "ES always outputs smaller numbers to lower bank capital"
        ]
      },
      answer: 0,
      explanation: {
        zh: "就像 SRE 不能只看 p99 延迟阈值而无视 p99.9 超时爆炸一样，ES 度量整个不良尾部的均值并且是凸的一致性风险度量。",
        en: "Like monitoring average tail latency past p99 instead of just the p99 cutoff, ES measures tail severity and satisfies subadditivity."
      }
    },
    {
      id: "qs14-2",
      stageId: "s14",
      level: "core",
      tag: { zh: "核心 · 波动率与相关性失效", en: "Core · √T & Crisis Correlation" },
      question: {
        zh: "某风控脚本用「过去 1 年日收益标准差 × √10 × 2.33」估算 10 天 99% 损失，并假设股票与信用债平时 0.2 的低相关性将在危机中保护组合。2020 年 3 月一到来模型立刻全面穿仓，为什么？",
        en: "A risk script computes 10-day 99% risk via `1d_std × √10 × 2.33` and relies on 0.2 calm-market correlation—then shatters in March 2020. Why?"
      },
      options: {
        zh: [
          "双重失效：1) 波动率具有强烈聚集性且危机存在连续下跌自相关，√T 缩放失效；2) 流动性踩踏导致危机中各类风险资产相关性瞬间飙升趋近 1（Correlation Breakdown）",
          "因为把 √10 写成了 √252",
          "因为期权做市商在危机中取消了所有买单",
          "因为 2.33 是 95% 置信度而非 99% 置信度"
        ],
        en: [
          "Two failures: volatility clustering + panic autocorrelation break the i.i.d. √T rule, AND forced liquidations drive cross-asset correlations toward 1 in crises",
          "They mistyped √252 as √10",
          "Options makers suspended all quotes",
          "2.33 corresponds to 95% confidence"
        ]
      },
      answer: 0,
      explanation: {
        zh: "正态 i.i.d. + 固定相关矩阵是危机中最致命的幻觉。应采用 EWMA 过滤历史模拟（FHS）、极值理论（EVT）以及危机相关性压力情景。",
        en: "Gaussian i.i.d. scaling and static correlations shatter during panics—use Filtered Historical Simulation, EVT, and stressed ρ → 0.9+ scenarios."
      }
    },
    {
      id: "qs14-3",
      stageId: "s14",
      level: "advanced",
      tag: { zh: "进阶 · 欧拉分解与 Kupiec 检验", en: "Advanced · Euler & Kupiec" },
      question: {
        zh: "风控系统刚把过去 250 个交易日的 99% VaR 实际回测穿透次数统计出来（Kupiec POF 检验）：一共发生了 14 次实际单日亏损超过昨日 VaR 预测值。请问这说明什么，以及各 Pod 风险贡献如何精确拆分？",
        en: "A Kupiec backtest of 99% 1-day VaR over 250 days counts 14 breaches (losses exceeding predicted VaR). What does this tell you, and how do you allocate portfolio ES across Pods?"
      },
      options: {
        zh: [
          "250 天预期仅 ~2.5 次穿透，出现 14 次属于巴塞尔红区严重低估风险模型失效！而拆分多 Pod 风险应使用「欧拉风险分解 w_i · ∂ES/∂w_i」，确保各组归因严格相加等于总 ES",
          "14 次属于完全正常波动；多 Pod 风险按资金金额等比例拆分即可",
          "说明 VaR 模型过于保守，应该把风控限额放宽一倍",
          "只需将各 Pod 单独算出来的 ES 直接相加（忽略相关性抵消）"
        ],
        en: [
          "14 breaches vs ~2.5 expected flags a severe Basel Red-Zone risk model failure! Allocate portfolio ES fairly using Euler contributions `w_i · ∂ES/∂w_i` which sum exactly to total ES",
          "14 breaches is completely normal; split risk by dollar capital",
          "The risk model is too conservative—double Pod limits",
          "Sum standalone Pod ES values ignoring diversification"
        ]
      },
      answer: 0,
      explanation: {
        zh: "250 天 99% VaR 出现 ≥10 次穿透说明模型严重低估波动或肥尾；而欧拉定理利用一阶正齐次性，将包含分散化抵消后的组合总风险无残差分配给各 Pod。",
        en: "14 breaches in 250 days is deep in the Basel Red Zone. Meanwhile, Euler's theorem gives exact additive risk budgeting accounting for diversification."
      }
    },

    /* ===================== STAGE 15 ===================== */
    {
      id: "qs15-1",
      stageId: "s15",
      level: "foundational",
      tag: { zh: "基础 · 因子中性化", en: "Foundational · Factor Neutrality" },
      question: {
        zh: "某量化策略每天买 $100M 股票、同时空 $100M 股票，做到绝对的「Dollar Neutral（多空金额相等）」。为什么风险官审查后却说它依然暴露了巨大的系统性风险？",
        en: "A quant book is strictly Dollar Neutral ($100M Long / $100M Short), yet the Risk Quant flags massive systematic risk. Why?"
      },
      options: {
        zh: [
          "Dollar Neutral 没控制「Beta 和风格因子敞口」：如果多头全是高 Beta 动量科技股而空头全是大盘低 Beta 公用事业股，市场大跌或风格切换时照样两边巨亏",
          "因为做多和做空必须使用不同的股票代码",
          "因为 Dollar Neutral 违反了 T+1 结算规则",
          "因为股票多空必须持有完全同一只股票"
        ],
        en: [
          "Dollar neutrality ignores Beta & Style tilts: long high-beta tech vs short low-beta utilities leaves huge net market and style exposure",
          "Long and short books cannot share tickers",
          "Dollar neutrality violates T+1 settlement",
          "Long-short books must trade identical shares"
        ]
      },
      answer: 0,
      explanation: {
        zh: "净现金为零不代表净风险为零！只有通过 Barra 模型把市场 Beta、行业和关键风格载荷（Size/Value/Momentum）投影中性化，留下的才是纯粹的选股 Alpha。",
        en: "$0 net dollar exposure ≠ zero risk! Use Barra factor neutralization to strip unintended Beta, industry, and style exposures."
      }
    },
    {
      id: "qs15-2",
      stageId: "s15",
      level: "core",
      tag: { zh: "核心 · Barra vs PCA", en: "Core · Fundamental vs Statistical" },
      question: {
        zh: "对比 Barra 基本面因子模型（用市值、估值、动量、GICS 行业做截面特征 X）与纯统计 PCA 因子模型，两者最显著的工程权衡是什么？",
        en: "What is the key engineering tradeoff between a Fundamental Barra risk model and a pure Statistical PCA factor model?"
      },
      options: {
        zh: [
          "Barra 语义清晰可解释且载荷稳健，但对尚未收录进教科书的新市场抱团主题（如 AI 概念股共振）滞后；PCA 自动捕获新共振但特征向量随窗口抖动、易泄漏且难向 PM 解释",
          "PCA 模型永远不会出现矩阵过拟合",
          "Barra 模型只能用于固定收益国债不能用于股票",
          "PCA 不需要历史收益率时间序列"
        ],
        en: [
          "Barra is human-interpretable and stable but lags novel themes (e.g., AI baskets); PCA catches emerging co-movements fast but suffers noisy drifting eigenvectors and poor explainability",
          "PCA never overfits historical samples",
          "Barra works only for bonds, never equities",
          "PCA requires no historical return series"
        ]
      },
      answer: 0,
      explanation: {
        zh: "成熟平台往往将两者混合（Hybrid / IPCA）：先用 Barra 基本面剥离已知大类风格，再在残差上做滚动窗口统计 PCA 探测新兴隐性拥挤。",
        en: "Hybrid architectures strip known Barra factors first, then run rolling-window PCA on residuals to catch emerging theme crowding."
      }
    },
    {
      id: "qs15-3",
      stageId: "s15",
      level: "advanced",
      tag: { zh: "进阶 · Bias Stat 与 Factor Zoo", en: "Advanced · Validation & Zoo" },
      question: {
        zh: "研发团队验证一套风险模型时，发现过去一年预测组合年化波动率是 4%，但实际样本外已实现波动率高达 9%（Bias Statistic = 2.25），且同时在全样本回测里挖掘出了 120 个 t-stat = 2.1 的新因子。这两件事分别意味着什么？",
        en: "Model validation finds Bias Statistic = 2.25 (9% realized vol vs 4% predicted), while researchers present 120 new factors with t-stats ~ 2.1 from mining full history. What do both signals indicate?"
      },
      options: {
        zh: [
          "Bias Statistic 远超 [0.9, 1.1] 说明风险模型存在严重的「遗漏因子（Missing Factors）」低估了真实相关风险；而 120 个 t≈2.1 因子在多重假设检验（Factor Zoo t>3 门槛）下多半是 p-hacking 假阳性",
          "Bias Statistic 越高说明 Alpha 越优秀，且 t=2.1 已经绝对安全可立刻重仓上线",
          "只需把风险模型乘以 0.5 就能把 Bias Stat 调正常",
          "Factor Zoo 说明市场上存在无限多免费午餐"
        ],
        en: [
          "Bias Stat = 2.25 (far outside [0.9, 1.1]) exposes dangerous Missing Factors under-predicting risk; while t ≈ 2.1 across 120 tests is classic Factor Zoo p-hacking (need t > 3.0 hurdle)",
          "Higher Bias Stat means higher Alpha, and t=2.1 is production-ready",
          "Halving predicted risk fixes the Bias Statistic",
          "The Factor Zoo proves infinite free lunches exist"
        ]
      },
      answer: 0,
      explanation: {
        zh: "Bias Statistic = σ_realized / σ_predicted 检验风险矩阵可信度；Harvey-Liu-Zhu 证明在海量回测下传统 t > 2.0 标准会产出成吨伪因子，必须抬高至 t > 3.0 并做样本外检查。",
        en: "Bias Stat outside [0.9, 1.1] flags missing risk structure, while multiple-testing requires raising significance hurdles past t > 3.0 (Harvey et al.)."
      }
    },

    /* ===================== STAGE 16 ===================== */
    {
      id: "qs16-1",
      stageId: "s16",
      level: "foundational",
      tag: { zh: "基础 · 机构类型划分", en: "Foundational · Firm Archetypes" },
      question: {
        zh: "对比「多经理对冲平台 Pod Shop（如 Millennium/Citadel）」与「纯自营高频做市商 Prop/HFT（如 Jane Street/Optiver）」，以下描述最准确的是？",
        en: "Comparing Multi-Manager Pod Shops (Millennium/Citadel) vs Prop/HFT Market Makers (Jane Street/Optiver), which contrast is accurate?"
      },
      options: {
        zh: [
          "Pod Shop 用外部客户资金跑大量彼此隔离的低相关 Pod 并施加严酷回撤止损以换取高杠杆；Prop/HFT 用纯自有资本博弈微秒级电子盘流动性，系统与算法全司高度共享",
          "Pod Shop 没有外部客户且全员共享一份核心代码；Prop/HFT 向养老金收取 2% 管理费",
          "两类公司都严禁聘请没有金融学位的软件工程师",
          "两类公司全部主要靠发研报赚取买方佣金"
        ],
        en: [
          "Pod Shops manage external LP capital across siloed Pods with strict drawdown stop-outs to support high leverage; Prop/HFTs trade firm equity at µs horizons on shared low-latency infra",
          "Pod Shops have zero external LPs while Prop/HFTs charge 2% management fees",
          "Neither firm hires software engineers without finance degrees",
          "Both earn primary revenue from sell-side equity research"
        ]
      },
      answer: 0,
      explanation: {
        zh: "理解商业本质就能看懂架构与文化差异：Pod 重隔离风控与 PIT 数据规模，Prop 重极速低延迟网络与全司协同。",
        en: "Business model shapes engineering culture: Pods optimize multi-tenant risk isolation & PIT data scale; Prop HFTs optimize µs hardware/C++ speed."
      }
    },
    {
      id: "qs16-2",
      stageId: "s16",
      level: "core",
      tag: { zh: "核心 · 岗位工程协同", en: "Core · QR / QD / QT" },
      question: {
        zh: "在量化团队日常开发中，如果研究员（QR）用 Python Pandas 写信号原型，而开发（QD）用另一套独立的 C++ 代码重写实盘执行，最容易爆发什么长期隐患？",
        en: "When QRs prototype signals in Python/Pandas while QDs rewrite them separately in C++ for live trading, what chronic hazard emerges?"
      },
      options: {
        zh: [
          "Research-Production Skew（研究与实盘逻辑偏差）：对缺失值、时区边界、复权与微结构边缘条件处理的一丝不一致，导致回测盈利在实盘悄然漏光却极难排查",
          "会导致 CCP 拒绝执行 Novation 清算",
          "会导致股票 Ticker 被自动回收",
          "会使 Black-Scholes 偏微分方程失效"
        ],
        en: [
          "Research-Production Skew: tiny differences in NaNs, timestamps, corporate actions, or edge rounding silently leak live PnL vs backtests",
          "CCPs reject novation on C++ orders",
          "Exchanges recycle tickers faster",
          "The Black-Scholes PDE breaks"
        ]
      },
      answer: 0,
      explanation: {
        zh: "消除研究-实盘偏差（Parity）是资深量化开发（QD）的最高价值：通常通过将核心特征/执行引擎写在一个 C++/Rust 库里供 Python 绑定调用（pybind11 / PyO3）实现。",
        en: "Senior QDs kill research-prod skew by unifying backtest and live execution onto one shared C++/Rust core exposed to Python via bindings."
      }
    },
    {
      id: "qs16-3",
      stageId: "s16",
      level: "advanced",
      tag: { zh: "进阶 · Pod 经济学与系统风险", en: "Advanced · Pod Leverage & Crowding" },
      question: {
        zh: "为什么 Pod Shop 能够向主经纪商借入 6–10 倍高杠杆运营却平时波动率极低，但历史上（如 2007 年 8 月量化地震 Quant Quake）依然出现过数天内全行业集体暴跌？",
        en: "Why can Pod Shops run 6x–10x leverage with razor-smooth daily equity curves—yet still suffer sudden synchronized crashes like the Aug 2007 Quant Quake?"
      },
      options: {
        zh: [
          "平时靠几十个低相关 Pod（ρ ≈ 0）把组合夏普放大 √K 倍撑起高杠杆；但一旦大基金被迫去杠杆砸盘同一批热门因子，原本不相关的 Pod 相关性瞬间趋向 1，高杠杆加速连环踩踏强平",
          "因为 Pod 基金全部把钱存进了同一个零售银行",
          "因为所有 Pod 都必须每天做空国债",
          "因为 Pass-Through 费用模式在 8 月会自动暂停交易"
        ],
        en: [
          "In calm markets, K orthogonal Pods scale Sharpe by √K to support 6–10x leverage; when forced deleveraging hits crowded factors, Pod correlations jump toward 1 and trigger cascading stop-outs",
          "All Pods deposit cash at one retail branch",
          "Every Pod is forced to short Treasuries daily",
          "Pass-Through fee rules halt trading every August"
        ]
      },
      answer: 0,
      explanation: {
        zh: "多策略平台的核心魔法是「低相关性 + 高杠杆」；一旦市场出现流动性拥挤去杠杆，ρ → 1 就会让高杠杆从收益放大器变成风险放大器。",
        en: "Pod Shop magic relies on near-zero cross-Pod correlation; when crowded-factor deleveraging drives ρ → 1, high leverage accelerates forced unwinds."
      }
    }
  ]
};
