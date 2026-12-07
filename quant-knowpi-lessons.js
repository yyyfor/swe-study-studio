/* ============================================================
   KnowPi Pedagogical Layer for QuantMemo Route 03 (Stages 00–16 + Capstone)
   Replicates KnowPi's micro-lesson structure:
   Hook -> Running Concrete Case -> Math + Boundary -> Table -> Cloze -> Order/Match
   ============================================================ */

window.QUANT_KNOWPI = {
  introModule: {
    id: "s00",
    title: { zh: "开始学习：从高级软件工程师到量化金融", en: "Start Here: Quant Markets for Senior SWEs" },
    subtitle: {
      zh: "课前定位、贯穿全课的 $10M 机构交易主线故事与 3 道诊断热身题",
      en: "Course hook, the $10M institutional trade running story, calibration & 3 diagnostic warm-ups"
    },
    hook: {
      heading: {
        zh: "为什么你已经懂算法、分布式和统计学，却还是看不懂华尔街的亏损归因？",
        en: "Why Can You Architect Distributed Systems Yet Still Misread a Quant PnL Report?"
      },
      body: {
        zh: "QuantMemo Route 03 的核心判断非常犀利：作为高级软件工程师，你已经具备足够的数学功底和工程能力，真正缺失的是「市场究竟如何运转的领域物理定律」。在屏幕上的股价跳动背后，藏着做空借券池、衍生品动态复制成本、订单簿 FIFO 队列毒性、以及协方差矩阵病态放大。本课程将把 16 个阶段、512 篇知识拆成可交互的微课、公式边界、排序配对练习与费曼笔记闭环。",
        en: "QuantMemo Route 03 nails the gap: as a Senior SWE, you already have the math and code. What's missing are the domain physics of financial markets—stock loan recalls, dynamic option replication costs, FIFO queue adverse selection, and ill-conditioned covariance matrices. This KnowPi-style curriculum turns all 16 stages and 512 topics into micro-lessons, explicit formula boundaries, hands-on exercises, and Feynman notes."
      }
    },
    roadmapBullets: {
      zh: [
        "第一篇（阶段 01–05）：搞清股票/债券/外汇真实交割机制、数据 PIT 防泄漏与 CCP 清算管道。",
        "第二篇（阶段 06–08）：看穿期权无套利复制、Greeks 敏感度导数与波动率曲面数值校准。",
        "第三篇（阶段 09–12）：深入撮合引擎 LOB 队列、做市库存偏斜（Markout）与执行算法防捕食。",
        "第四篇（阶段 13–16）：用收缩协方差、Expected Shortfall 与 Barra 因子降维构建机构级组合。",
        "贯穿实战（阶段 10 动手设计）：用系统/数据/执行三层架构，从零跑通一笔 $10M 多策略机构交易。"
      ],
      en: [
        "Phase I (Stages 01–05): Master Equities/Rates/FX plumbing, Point-in-Time market data, and CCP novation.",
        "Phase II (Stages 06–08): Understand no-arbitrage replication, Greeks Taylor sensitivities, and IV calibration.",
        "Phase III (Stages 09–12): Dissect FIFO order books, market maker Markouts/skewing, and anti-gaming execution.",
        "Phase IV (Stages 13–16): Build robust portfolios with shrinkage, Expected Shortfall, Barra factors & firm roles.",
        "Capstone Design: Architect a 3-layer Data / Execution / Risk stack for a $10M institutional trade."
      ]
    },
    runningAnchor: {
      zh: "贯穿全课的真实主线任务：假设你刚加入一家多经理对冲基金（Pod Shop），PM 决定「买入 $10M 看好的半导体股（同时用 SPY 期货和虚值看跌期权对冲系统性暴跌），并在全天盘中执行落地」。每一讲我们都会用这笔 $10M 订单演示当前阶段的真实机制与数字。",
      en: "Running Anchor Task: Imagine you just joined a multi-manager Pod Shop. Your PM wants to deploy a $10M equity position hedged with index futures and OTM puts, executed cleanly intraday. Every stage revisits this exact $10M trade with concrete numbers."
    },
    calibration: [
      {
        id: "cal-1",
        question: { zh: "你目前最熟悉的软件工程背景属于哪一类？（不计分，仅作心智锚定）", en: "Which engineering background best describes you? (Ungraded self-check)" },
        options: {
          zh: ["分布式后端 / 数据平台（熟悉 DDIA、Kafka、数据库）", "底层系统 / C++ / Rust / 网络性能优化", "机器学习 / 算法建模（熟悉矩阵、优化与 PyTorch）", "全栈或业务架构（擅长复杂业务状态机与建模）"],
          en: ["Distributed Backend / Data Infra (DDIA, Kafka, DBs)", "Systems / C++ / Rust / Low-Latency Networking", "ML / Modeling (Linear Algebra, Optimization, PyTorch)", "Full-Stack / Product Architecture (State Machines)"]
        }
      },
      {
        id: "cal-2",
        question: { zh: "你目前对金融市场机制的熟悉程度如何？", en: "How familiar are you with market mechanics today?" },
        options: {
          zh: ["几乎零基础：只在个人账户买卖过股票/ETF", "懂基础概念：知道 K 线、市盈率、简单的期权概念", "有金融工程/个人量化回测经验，但缺乏机构实盘细节", "已在金融科技公司工作，想系统补齐 Quant 理论体系"],
          en: ["Near zero: only bought stocks/ETFs in a retail brokerage", "Basics only: know candlesticks, P/E, and basic calls/puts", "Done personal backtests, missing institutional market plumbing", "Work in fintech, want a systematic Quant curriculum"]
        }
      }
    ],
    warmups: [
      {
        id: "w-1",
        type: "mcq",
        question: {
          zh: "热身题 1：你看到某股票今日在 16:00:00 连续撮合的最后成交价是 $100.20，而 16:00:05 公布的官方收盘集合竞价（Official Close）是 $100.05。指数基金和基金净值（NAV）会用哪一个？",
          en: "Warm-Up 1: A stock's last continuous trade at 16:00:00 prints $100.20, while the Official Closing Auction at 16:00:05 clears at $100.05. Which marks index levels & fund NAV?"
        },
        options: {
          zh: ["$100.20，因为时间点更接近 4 点整", "$100.05，官方收盘竞价是唯一法定估值基准", "两者的算术平均值 $100.125", "由各家券商随机挑选一个即可"],
          en: ["$100.20 because it's closer to 16:00:00", "$100.05—the Official Closing Auction is the canonical benchmark", "Simple average $100.125", "Whatever each broker prefers"]
        },
        answer: 1,
        explanation: {
          zh: "第 4 讲将详解：最后连续成交极易受零股噪音干扰，机构估值、ETF 净值与指数计算全部锚定在流动性最集中的 Official Closing Auction。",
          en: "Covered in Stage 04: Continuous last trades suffer odd-lot noise; NAVs, ETFs, and indices mark strictly to Official Closing Auctions."
        }
      },
      {
        id: "w-2",
        type: "mcq",
        question: {
          zh: "热身题 2：如果两个交易员对同一只股票未来一年是涨 30% 还是跌 20% 争吵不休，只要他们认同相同的波动率，他们对同一张欧式看涨期权的理论定价会怎样？",
          en: "Warm-Up 2: Two desks disagree wildly on whether a stock will rally +30% or drop -20%, yet agree on its volatility. How do their theoretical European Call prices compare?"
        },
        options: {
          zh: ["看涨 30% 的人定价一定贵得多", "看跌 20% 的人算出来的 Call 价格可以是负数", "几乎完全一致，因为期权定价取决于动态复制成本而非方向预测", "无法计算，必须先投票决定股票预期收益率 μ"],
          en: ["The +30% bull prices the Call much higher", "The -20% bear gets a negative Call price", "Identical—options price via dynamic replication cost, not directional drift μ", "Impossible without knowing expected return μ"]
        },
        answer: 2,
        explanation: {
          zh: "第 6 讲核心洞见：通过 Delta 动态对冲，标的资产的期望漂移项 μ 被彻底消去，期权价格等于无风险测度 Q 下的复制成本！",
          en: "Stage 06 insight: Dynamic Delta-hedging cancels out real-world drift μ completely—leaving replication cost under risk-neutral Q."
        }
      },
      {
        id: "w-3",
        type: "cloze",
        promptBefore: { zh: "先做个直觉热身：在订单簿里，把限价单数量从 100 股改大到 200 股会让你失去原本的 ", en: "Intuition check: Increasing a resting limit order's size from 100 to 200 shares loses your existing " },
        promptAfter: { zh: " ，相当于重新排到队尾。", en: " , booting you to the back of the FIFO queue." },
        chips: [
          { zh: "时间优先权 (Queue Priority)", en: "Time Priority (Queue Rank)" },
          { zh: "隐含波动率 (IV)", en: "Implied Volatility" },
          { zh: "应计利息 (Accrued)", en: "Accrued Interest" },
          { zh: "除权因子 (Divisor)", en: "Index Divisor" }
        ],
        answerIdx: 0,
        explanation: {
          zh: "第 9 讲详解：在价格-时间优先的撮合队列中，减量保留排队名次，增量则必须视作新单重排到队尾。",
          en: "Stage 09 detail: Decreasing size preserves queue rank, whereas increasing size resets your timestamp to the back."
        }
      }
    ]
  },

  stageLessons: {
    s01: {
      runningCase: {
        zh: "主线推进（$10M 股票交易）：PM 决定买入 $10M 半导体股票 A 并做空 $10M 大盘 ETF（SPY）对冲。交易台先向主经纪商确认 SPY 与空头对冲篮子处于「Easy-to-Borrow（仅 0.30% 年化借券费）」，并注意股票 A 本周四除息——回测与风控系统必须用「全收益复权序列」算信号，同时用「未复权股数」计算成交股数。",
        en: "Running Case ($10M Trade): Your PM buys $10M of Semi Stock A and shorts $10M of SPY ETF to hedge market beta. You verify SPY is General Collateral (~30 bps borrow fee) and flag that Stock A goes ex-dividend Thursday—signals read total-return adjusted prices while execution sizes raw shares."
      },
      mathBlock: {
        label: { zh: "ETF 套利平价与借券净融资公式", en: "ETF Parity & Stock Loan Net Financing" },
        expr: "Short_Carry = r_cash − Borrow_Fee − Div_Yield    |    |P_ETF − NAV| ≤ TC_create_redeem",
        boundary: {
          zh: "边界条件：一旦做空标的变成 Hard-to-Borrow（Special），Borrow_Fee 会从 0.3% 飙升至 50%+ 使 Rebate 变负，且出借方随时拥有 Recall（强制还券）权力。",
          en: "Boundary: When a short goes 'Special', Borrow_Fee jumps from 0.3% to 50%+ (negative rebate), and lenders retain the right to Recall shares with ~1 day notice."
        }
      },
      comparisonTable: {
        headers: { zh: ["对比维度", "一般抵押券 (General Collateral)", "稀缺高息券 (Hard-to-Borrow Special)"], en: ["Dimension", "General Collateral (GC)", "Hard-to-Borrow (Special)"] },
        rows: [
          { zh: ["市场供需", "机构被动持仓海量，可借库存极充裕", "空头极度拥挤或流通股被锁仓，券池枯竭"], en: ["Supply/Demand", "Abundant passive institutional inventory", "Crowded shorts or tightly held float"] },
          { zh: ["借券年化费率", "约 25–50 bps（现金抵押还能赚正利息回扣）", "5% – 100%+ 年化（负回扣：每天倒贴高额利息）"], en: ["Borrow Fee", "25–50 bps (positive cash-collateral rebate)", "5% – 100%+ annualized (negative rebate)"] },
          { zh: ["策略风险", "稳定可控，可长期持有空头对冲", "随时被 Recall 强制买回平仓引发轧空（Short Squeeze）"], en: ["Operational Risk", "Stable carry for long-short books", "Sudden Recall forced buy-ins & violent squeezes"] }
        ],
        caption: { zh: "表 1：普通空头对冲成本与高拥挤做空成本的量级差异。", en: "Table 1: Structural cost & recall asymmetry between GC and Special stock loans." }
      },
      cloze: {
        promptBefore: { zh: "当 ETF 二级市场成交价显著高于其一篮子成分股净值（NAV）时，授权参与人（AP）会买入成分股并向发行人进行 ", en: "When an ETF trades at a premium above its basket NAV, Authorized Participants buy the underlying basket and submit a " },
        promptAfter: { zh: " 操作，将新生成的 ETF 卖出从而压平溢价。", en: " order to the issuer, selling the newly minted ETF shares to collapse the premium." },
        chips: [
          { zh: "实物申购 (Creation)", en: "Creation" },
          { zh: "实物赎回 (Redemption)", en: "Redemption" },
          { zh: "强制还券 (Recall)", en: "Recall" },
          { zh: "反向拆股 (Reverse Split)", en: "Reverse Split" }
        ],
        answerIdx: 0,
        explanation: { zh: "溢价时买入便宜的成分股篮子「申购（Create）」出新 ETF 份额并卖出；折价时买入便宜 ETF 「赎回（Redeem）」成成分股卖出。", en: "Premium → buy cheap basket, Create ETF shares, sell ETF. Discount → buy cheap ETF, Redeem for basket, sell basket." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：把一笔机构做空交易的完整生命周期按正确因果顺序排列", en: "Ordering: Put the institutional short-sale lifecycle in exact causal order" },
        items: [
          { zh: "1. 向主经纪商（PB）查询库存清单并获取 Locate 借券确认编号", en: "1. Query Prime Broker inventory and secure a valid Locate ID" },
          { zh: "2. 在交易所订单簿卖出借来的股票，换回卖出所得现金抵押品", en: "2. Sell the borrowed shares on the exchange, generating cash proceeds" },
          { zh: "3. 持有空头期间每日支付借券费（或收取 Rebate）并在除息日赔付替代股息", en: "3. Accrue daily borrow fee/rebate and pay manufactured dividends on ex-dates" },
          { zh: "4. 从二级市场买回股票平仓归还券池（或在遭遇 Recall 时被迫加速回补）", en: "4. Buy shares back to close the short and return stock to the lending pool" }
        ],
        explanation: { zh: "先 Locate 才能合法裸卖空以外的做空（Reg SHO），卖出得现金抵押、期间逐日计提借券费与替代股息，最终买回还券。", en: "Reg SHO requires Locate before shorting; proceeds back the borrow while daily fees & manufactured dividends accrue until buy-to-cover." }
      }
    },

    s02: {
      runningCase: {
        zh: "主线推进（固收与融资）：你的 $10M 多空组合在主经纪商账上产生现金管理需求——多余闲置现金通过购买短期美国国库券或隔夜逆回购（Reverse Repo）赚取接近 SOFR 的收益。如果想加做一笔「看陡 2s10s 国债利差交易」，必须对齐两边 DV01（例如 $4,500/bp），而非各买 $10M 面值。",
        en: "Running Case (Rates & Financing): Idle margin cash on your $10M book earns SOFR via T-bills or overnight Reverse Repo. If the PM adds a 2s10s steepener, you size legs to equal DV01 (e.g., $4,500/bp each) rather than equal $10M par notional."
      },
      mathBlock: {
        label: { zh: "债券价格二阶泰勒展开（久期与凸性）", en: "Bond Price Taylor Expansion (Duration & Convexity)" },
        expr: "ΔP / P ≈ −D_mod · Δy + ½ · Convexity · (Δy)²    |    Hedge Ratio = DV01_A / DV01_B",
        boundary: {
          zh: "边界条件：解析修正久期 D_mod 假设现金流不随利率改变。面对可赎回债或 MBS（房主在低利率时提前还贷），必须改用有限差分重定价的 Effective Duration，且凸性会变为负值。",
          en: "Boundary: Analytical Modified Duration assumes fixed cash flows. For callable bonds or MBS (where borrowers prepay when yields drop), cash flows change with rates—requiring Effective Duration and causing Negative Convexity."
        }
      },
      comparisonTable: {
        headers: { zh: ["利率指标", "数学本质", "工程用途"], en: ["Rates Concept", "Mathematical Essence", "Engineering Use"] },
        rows: [
          { zh: ["净价 vs 全价 (Clean/Dirty)", "Dirty = Clean + 应计利息 (Accrued)", "屏幕报价看 Clean，现金结算付 Dirty"], en: ["Clean vs Dirty", "Dirty = Clean + Accrued Interest", "Screen quotes Clean; wire cash settles Dirty"] },
          { zh: ["零息曲线自举 (Bootstrap)", "逐期前向求解贴现因子 DF(t)", "所有衍生品与利率债统一定价贴现底座"], en: ["Zero Bootstrapping", "Forward substitution solving DF(t)", "Arbitrage-free discount engine for all desks"] },
          { zh: ["DV01 / PV01", "收益率升 1bp 的美元净值变化", "跨期限配平对冲比例的通用单位"], en: ["DV01 / PV01", "Dollar price change per +1 bp yield", "Universal unit for duration-neutral sizing"] }
        ],
        caption: { zh: "表 2：固定收益引擎最核心的三组映射关系。", en: "Table 2: Core mapping inside any fixed-income pricing & risk engine." }
      },
      cloze: {
        promptBefore: { zh: "构造国债「久期中性（Duration-Neutral）」利差组合时，必须匹配两条腿的 ", en: "To construct a Duration-Neutral Treasury curve steepener, you must equalize both legs' " },
        promptAfter: { zh: " ，而不是匹配债券面值（Par Notional）。", en: " rather than their cash par notional." },
        chips: [
          { zh: "基点价值 (DV01)", en: "DV01" },
          { zh: "票面利率 (Coupon)", en: "Coupon Rate" },
          { zh: "应计利息 (Accrued)", en: "Accrued Interest" },
          { zh: "转换因子 (CF)", en: "Conversion Factor" }
        ],
        answerIdx: 0,
        explanation: { zh: "10 年期国债的久期远大于 2 年期，只有两边 DV01 相等时，利率曲线平行移动才不会产生净盈亏。", en: "A 10Y bond has ~4.5x the duration of a 2Y bond; matching DV01 neutralizes parallel level shifts." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将固收核心术语与工程直觉正确匹配", en: "Matching: Connect Fixed Income mechanics to their exact definitions" },
        pairs: [
          { left: { zh: "Bootstrapping 零息曲线", en: "Bootstrapping Zero Curve" }, right: { zh: "按到期期限从短到长逐层剥离贴现因子 DF(t)", en: "Sequentially solving DF(t) from short bills to long coupons" } },
          { left: { zh: "Cheapest-to-Deliver (CTD)", en: "Cheapest-to-Deliver (CTD)" }, right: { zh: "空头交割国债期货时净基差最小/隐含回购最高的一只券", en: "Eligible basket bond yielding highest implied repo for the short" } },
          { left: { zh: "Negative Convexity (负凸性)", en: "Negative Convexity" }, right: { zh: "利率暴跌时房贷提前还款导致 MBS 上涨封顶、下跌加速", en: "MBS upside caps as falling yields trigger homeowner refinancing" } },
          { left: { zh: "General Collateral Repo", en: "General Collateral Repo" }, right: { zh: "以普通国债作抵押的标准化隔夜现金拆借市场", en: "Standardized cash borrowing collateralized by generic Treasuries" } }
        ],
        explanation: { zh: "自举法解贴现因子、CTD 为隐含回购最高券、MBS 因提前还款呈负凸性、GC Repo 是融资底层渠道。", en: "Bootstrapping solves DF(t), CTD maximizes implied repo, MBS suffers prepayment negative convexity, and GC Repo funds bond books." }
      }
    },

    s03: {
      runningCase: {
        zh: "主线推进（全球外汇融资）：假设该基金除了美股外，还想用日元低息资金或买一只欧洲半导体股 €5M。在 EURUSD = 1.0800 报价下，交易欧洲股票不能只买现货——要么用 FX Forward/Swap 锁死 3 个月后换回美元的汇率（受抛补利率平价 CIP 锁定），要么承担未对冲的汇率波动风险。",
        en: "Running Case (Global FX Funding): Suppose the PM allocates €5M to a European semi supplier at EURUSD = 1.0800. To avoid currency bets, your desk funds the €5M via an FX Swap—locking forward FX conversion strictly via Covered Interest Parity (CIP) plus any cross-currency basis."
      },
      mathBlock: {
        label: { zh: "抛补利率平价（CIP）与交叉货币基差", en: "Covered Interest Parity & Cross-Currency Basis" },
        expr: "F / S = (1 + r_quote · T) / (1 + r_base · T)    (with Basis b: adjust foreign leg by + b)",
        boundary: {
          zh: "边界条件：CIP（有远期锁汇）是无套利等式；而 UIP（猜高息币未来即期一定会贬值）长期不成立，正是 FX Carry Trade 靠高息利差赚钱但面临避险踩踏崩盘的来源。",
          en: "Boundary: CIP (hedged with a forward) holds tightly except for bank balance-sheet basis b. Uncovered Interest Parity (UIP) routinely fails—fueling Carry Trades that earn spread until risk-off crashes."
        }
      },
      comparisonTable: {
        headers: { zh: ["机制", "核心公式 / 逻辑", "风险特征"], en: ["FX Mechanism", "Core Logic", "Risk Profile"] },
        rows: [
          { zh: ["CIP 抛补利率平价", "远期升贴水完全抵消两国利差", "无汇率方向风险，仅存微小基差波动"], en: ["Covered Parity (CIP)", "Forward points offset rate differential", "Zero FX spot risk; small funding basis"] },
          { zh: ["UIP / Carry Trade", "借低息币（JPY）投高息币（USD）不锁汇", "平时稳赚利差，危机时平仓踩踏暴亏"], en: ["Carry (No CIP Hedge)", "Borrow low-rate FX, hold high-rate unhedged", "Steady carry until sudden crash unwind"] },
          { zh: ["CLS 同步交割 (PvP)", "多边原子交换双边币种资金", "消除跨时区银行倒闭导致的赫斯塔特本金风险"], en: ["CLS Settlement (PvP)", "Atomic multi-currency cash swap", "Eliminates Herstatt principal settlement risk"] }
        ],
        caption: { zh: "表 3：外汇市场利率平价、套息与清算风控机制对比。", en: "Table 3: Interest parity, carry trade risk, and CLS settlement." }
      },
      cloze: {
        promptBefore: { zh: "根据抛补利率平价（CIP），若美元年化利率为 5% 而日元利率为 0%，那么美元兑日元（USDJPY）的远期汇率相对于即期汇率必定呈现 ", en: "Under Covered Interest Parity, if USD yields 5% and JPY yields 0%, forward USDJPY must trade at a " },
        promptAfter: { zh: " ，以防止无风险套利。", en: " relative to spot USDJPY to prevent risk-free arbitrage." },
        chips: [
          { zh: "远期贴水（Forward Discount / 负掉期点）", en: "Forward Discount (Negative Points)" },
          { zh: "远期升水（Forward Premium / 正掉期点）", en: "Forward Premium (Positive Points)" },
          { zh: "完全平价相等 (F = S)", en: "Exact Equality (F = S)" },
          { zh: "三角套利空间", en: "Triangular Spread" }
        ],
        answerIdx: 0,
        explanation: { zh: "高息货币（USD 是 Base）在远期必然贬值（贴水约 5%），才能刚好抵消持有美元期间多赚的 5% 利息。", en: "The higher-yielding Base currency (USD) must trade at a forward discount (~-5%) to offset the 5% interest advantage." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：执行一笔跨币种「合成美元融资（Synthetic USD via FX Swap）」的操作顺序", en: "Ordering: Trace a synthetic funding FX Swap from Day 0 to Maturity" },
        items: [
          { zh: "1. 手头持有充裕日元（JPY）现金，需要在即期市场兑换出美元用于美债买盘", en: "1. Start with surplus JPY cash needing USD funding for a Treasury trade" },
          { zh: "2. 签订 FX Swap 近端（Near Leg）：即期卖出日元、买入美元即期交割", en: "2. Execute Near Leg: sell JPY and buy USD at spot rate S" },
          { zh: "3. 签订 FX Swap 远端（Far Leg）：同时约定 T 日后按远期汇率 F 买回日元、还回美元", en: "3. Execute Far Leg simultaneously: agree to buy JPY / sell USD at forward rate F" },
          { zh: "4. 到期按远期交割，实际隐含美元借款利率由 F/S 掉期点与日元利率共同决定", en: "4. Settle Far Leg at T; implied USD funding cost equals JPY rate + forward points" }
        ],
        explanation: { zh: "FX Swap 是一笔即期（Near Leg）+ 一笔方向相反的远期（Far Leg）打包签单，消除了汇率方向敞口。", en: "An FX Swap bundles a spot trade with an opposite forward leg, converting currency cash flows cleanly without spot FX risk." }
      }
    },

    s04: {
      runningCase: {
        zh: "主线推进（数据基线清洗）：策略回测显示过去十年该半导体股在某一天暴跌 75%，差点触发回撤熔断——你一查数据血缘（Golden Source），发现那天根本不是暴跌，而是公司进行了 1 拆 4 拆股，加上 2018 年该股还曾更换过 Ticker！引入不可变 `SecurityID` 与双时态表后，幽灵回撤彻底消失。",
        en: "Running Case (Data Hygiene): Your historical backtest flags a -75% single-day crash in Stock A—until Golden Source lineage reveals a 4-for-1 stock split plus a 2018 ticker change. Keying on an immutable `SecurityID` inside a Bi-Temporal table eliminates both the phantom crash and look-ahead bias."
      },
      mathBlock: {
        label: { zh: "全收益指数与双时态 Point-in-Time 查询不变式", en: "Total Return Series & Bi-Temporal PIT Invariant" },
        expr: "TR_t = TR_{t-1} · (P_t + Div_t) / (P_{t-1} / SplitFactor_t)    |    valid_at ≤ T ∧ known_at ≤ T",
        boundary: {
          zh: "边界条件：仅筛选 `valid_at <= T` 不足以防止前视偏差！若供应商在 2024 年回溯修改了 2021 年财报或指数权重，必须同时约束 `known_at <= T` 才能忠实还原历史决策现场。",
          en: "Boundary: Filtering only `valid_at <= T` still leaks restatements and vendor backfills! True Point-in-Time requires `valid_at <= T AND known_at <= T`."
        }
      },
      comparisonTable: {
        headers: { zh: ["数据陷阱", "典型症状", "工程防御手段"], en: ["Data Trap", "Symptom", "Engineering Defense"] },
        rows: [
          { zh: ["用 Ticker 作主键", "更名/退市代码复用导致序列错接", "使用内部唯一 SecurityID + ISIN/FIGI 双时态映射"], en: ["Ticker as Primary Key", "Renamed/recycled symbols splice unrelated firms", "Immutable SecurityID + Bi-Temporal ISIN/FIGI map"] },
          { zh: ["未滤零股/盘后成交", "K 线出现虚假长上下影线毛刺", "过滤 Sale Condition Flag（仅留常规撮合）"], en: ["Unfiltered Odd-Lots", "Phantom high/low spikes in OHLC bars", "Filter Trade Condition flags; anchor close to Auction"] },
          { zh: ["混用本地午夜切日", "美股期货/FX 跨夜时段被拦腰斩断", "按交易所 Session Calendar 与 MIC 时区切分"], en: ["Midnight UTC Slicing", "Futures/FX sessions split mid-session", "Align bars strictly to MIC exchange session calendars"] }
        ],
        caption: { zh: "表 4：高级软件工程师接手金融数据管道时最常踩的三个隐形炸弹。", en: "Table 4: Top three production market-data traps and their exact defenses." }
      },
      cloze: {
        promptBefore: { zh: "为了确保历史回测在任意历史时间点 T 不会偷看到事后才补录或重述的财务数据，数据库必须同时记录事实生效时间与 ", en: "To guarantee a backtest at historical timestamp T never peeks at future restatements, tables must store Valid Time alongside " },
        promptAfter: { zh: " （即双时态模型 Bi-Temporal）。", en: " (Bi-Temporal data modeling)." },
        chips: [
          { zh: "系统首次知晓时间 (Known / As-Of Time)", en: "Known / As-Of Time" },
          { zh: "交易所撮合延迟 (RTT)", en: "Matching RTT Latency" },
          { zh: "股票退市时间 (Delist Time)", en: "Delisting Timestamp" },
          { zh: "格林威治午夜时间 (UTC Midnight)", en: "UTC Midnight" }
        ],
        answerIdx: 0,
        explanation: { zh: "Valid Time 记录「财报对应哪个季度」，Known Time 记录「市场真正看到这份（或修正版）财报的精确时间戳」。", en: "Valid Time says which period the metric describes; Known Time records the exact moment the market/pipeline actually received it." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将证券标识与行情清洗术语匹配到准确角色", en: "Matching: Connect Market Conventions & Security Identifiers" },
        pairs: [
          { left: { zh: "ISIN / CUSIP / OpenFIGI", en: "ISIN / CUSIP / OpenFIGI" }, right: { zh: "识别特定金融工具而非易变交易代码的永久编码", en: "Standardized instrument/listing IDs replacing mutable tickers" } },
          { left: { zh: "MIC (ISO 10383)", en: "MIC (ISO 10383)" }, right: { zh: "精确标识某笔行情或成交发生在哪家交易所/暗池", en: "4-char code identifying exact exchange or dark pool venue" } },
          { left: { zh: "Official Closing Price", en: "Official Closing Price" }, right: { zh: "收盘集合竞价撮合产生的基金与指数法定估值价", en: "Closing auction print marking fund NAVs and indices" } },
          { left: { zh: "Corporate Action Taxonomy", en: "Corporate Action Taxonomy" }, right: { zh: "拆股、分红、并购、分拆等调整历史价格连续性的事件表", en: "Structured splits, dividends, spin-offs adjusting price history" } }
        ],
        explanation: { zh: "ISIN/FIGI 标识证券、MIC 标识场所、Official Close 用于估值、Corporate Actions 维护总收益序列连续性。", en: "Identifiers track instruments, MIC tracks venues, Official Close marks valuations, and Corporate Actions maintain continuity." }
      }
    },

    s05: {
      runningCase: {
        zh: "主线推进（清算与托管流）：你的 $10M 订单在交易所撮合成交后，并不是直接从对方账户划股票过来——交易所立刻把成交送进中央对手方（DTCC/NSCC 或 OCC）完成合约更替（Novation），与当晚全基金几百笔买进卖出多边轧差（Netting）后，仅在 T+1 日通过主经纪商（Prime Broker）完成一次净额券款同步交割（DvP）。",
        en: "Running Case (Post-Trade Clearing): Once your $10M trade matches on the exchange, it routes to the CCP for Novation, multilaterally nets against hundreds of your fund's other fills, and settles net shares vs cash atomically (DvP) at T+1 via your Prime Broker."
      },
      mathBlock: {
        label: { zh: "CCP 拓扑降维与多边净额压缩", en: "CCP Counterparty Graph Compression" },
        expr: "Bilateral Edges = N(N − 1) / 2  →  CCP Star Edges = N    |    Net Settlement = Σ Buy_i − Σ Sell_j",
        boundary: {
          zh: "边界条件：多边净额极大降低了交割资金占用，但将所有市场信用集中到了 CCP 一家身上——因此必须审视 CCP 的初始保证金（IM）、违约瀑布（Waterfall）与清算会员隔离账户结构。",
          en: "Boundary: Multilateral netting slashes settlement liquidity needs, but concentrates systemic risk inside the CCP—making Initial Margin, Default Waterfalls, and account segregation critical."
        }
      },
      comparisonTable: {
        headers: { zh: ["机构角色", "服务对象", "核心职责与资金权限"], en: ["Institution", "Clientele", "Core Duties & Balance Sheet Rights"] },
        rows: [
          { zh: ["托管银行 (Custodian)", "公募、养老金、主权基金", "绝对破产隔离保管资产、收息对账，通常不提供杠杆"], en: ["Custodian", "Long-only pensions & ETFs", "Segregated safekeeping & NAV accounting; zero leverage"] },
          { zh: ["主经纪商 (Prime Broker)", "对冲基金 (Hedge Funds)", "提供杠杆融资、借券 Locate、交叉保证金；有权再质押抵押品"], en: ["Prime Broker", "Hedge Funds & Pods", "Margin loans, stock locates, cross-margin; rehypothecation"] },
          { zh: ["中央对手方 (CCP)", "全市场清算会员", "合约更替取代双边信用、收 IM/VM 保证金并执行多边轧差"], en: ["CCP Clearinghouse", "Clearing Members", "Novation hub, IM/VM margining, and multilateral netting"] }
        ],
        caption: { zh: "表 5：机构金融后端三大支柱的分工与权限边界。", en: "Table 5: Separation of duties across Custodians, Prime Brokers, and CCPs." }
      },
      cloze: {
        promptBefore: { zh: "为防止「我把钱转出去了，对方却在收到证券交割前突然破产」的本金损失风险，现代中央证券存管结算系统强制执行 ", en: "To prevent losing principal if a counterparty defaults mid-settlement, CSDs enforce atomic " },
        promptAfter: { zh: " 机制，确保券权转移与资金划拨要么同时完成，要么同时回滚。", en: " so securities transfer if and only if cash settles simultaneously." },
        chips: [
          { zh: "货银对付 (Delivery Versus Payment, DvP)", en: "Delivery Versus Payment (DvP)" },
          { zh: "抵押品再质押 (Rehypothecation)", en: "Rehypothecation" },
          { zh: "名义持有人登记 (Street Name)", en: "Street Name Registration" },
          { zh: "综合账户 (Omnibus Account)", en: "Omnibus Account" }
        ],
        answerIdx: 0,
        explanation: { zh: "DvP（货银对付）类似于数据库中的两阶段原子交换，彻底消除单边先交割带来的信用敞口。", en: "DvP provides atomic cash-vs-security commit, mirroring an atomic swap across ledgers." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：追踪一笔机构股票交易从决策到 T+1 最终交割的全生命周期", en: "Ordering: Trace a trade from alpha signal to T+1 DvP settlement" },
        items: [
          { zh: "1. 组合管理系统（OMS）检查合规限额、头寸上限与融券 Locate", en: "1. OMS validates pre-trade compliance, risk limits, and locates" },
          { zh: "2. 执行管理系统（EMS）拆分子单路由至交易所撮合引擎成交", en: "2. EMS slices child orders and matches on lit/dark exchange books" },
          { zh: "3. 中央对手方（CCP）介入完成合约更替（Novation）与多边净额轧差", en: "3. CCP performs Novation and multilateral netting across daily fills" },
          { zh: "4. T+1 日中央存管处（CSD）与支付系统完成原子级 DvP 券款交割", en: "4. On T+1, CSD and cash leg complete atomic DvP settlement" }
        ],
        explanation: { zh: "交易链路严格遵循：OMS 合规校验 → EMS 执行撮合 → CCP 清算更替 → CSD T+1 交割。", en: "Canonical lifecycle: Pre-trade OMS → EMS Execution → CCP Novation/Netting → CSD T+1 DvP." }
      }
    },

    s06: {
      runningCase: {
        zh: "主线推进（期权尾部保护）：为了给这 $10M 半导体股票组合加上防黑天鹅暴跌保险，PM 决定买入 3 个月虚值看跌期权（Protective Put）。即便研究员极度看好该股未来涨 40%，期权做市商给这份 Put 报价时也完全不理会你的方向预测——价格由复制成本（现货波动率、无风险利率与分红预期）唯一锁定。",
        en: "Running Case (Tail Protection): To cap crash risk on the $10M long, your PM buys 3-month OTM Protective Puts. Even if you expect +40% upside, the options dealer prices those puts without caring about your directional drift—strictly from replication cost (implied vol, rates, dividends)."
      },
      mathBlock: {
        label: { zh: "Put-Call 平价与 Breeden-Litzenberger 隐含概率密度", en: "Put-Call Parity & Breeden-Litzenberger Implied PDF" },
        expr: "C − P = S·e^(−qT) − K·e^(−rT)    |    f_Q(K) = e^(rT) · ∂²C(K, T) / ∂K²",
        boundary: {
          zh: "边界条件：Put-Call 平价严格成立仅针对无提前行权的「欧式期权」且须扣除期间确定性分红；对美式期权它变成不等式区间。而从 ∂²C/∂K² 抽取出的分布 f_Q 是风险中性测度 Q（已包含投资者风险厌恶折价），并非真实历史概率 P！",
          en: "Boundary: Exact Put-Call Parity holds only for European options (becomes an inequality band for American options due to early exercise). And f_Q from ∂²C/∂K² is Risk-Neutral density Q, NOT real-world probability P."
        }
      },
      comparisonTable: {
        headers: { zh: ["概念", "风险中性测度 Q", "真实世界测度 P"], en: ["Dimension", "Risk-Neutral Measure Q", "Real-World Measure P"] },
        rows: [
          { zh: ["核心作用", "衍生品无套利插值定价与对冲计算", "估计组合期望回报、VaR、夏普比率与 Alpha"], en: ["Primary Purpose", "Arbitrage-free derivative pricing & hedging", "Portfolio drift μ, VaR, Sharpe & Alpha"] },
          { zh: ["标的预期收益率", "强制等于无风险利率 r − q（漂移被对冲消去）", "包含风险溢价 r + ERP（远高于无风险利率）"], en: ["Expected Drift", "Forced to r − q (real drift μ cancelled out)", "Includes Risk Premium (r + ERP)"] },
          { zh: ["数据来源", "当前盘口期权截面报价反解（前瞻性）", "历史时间序列统计与基本面因子（历史性）"], en: ["Calibration Source", "Cross-section of live option market prices", "Historical time series & macro/factor data"] }
        ],
        caption: { zh: "表 6：金融工程最易混淆的 P 测度与 Q 测度边界划分。", en: "Table 6: Never mix up Risk-Neutral Q (pricing) and Real-World P (risk/alpha)." }
      },
      cloze: {
        promptBefore: { zh: "根据资产定价基本定理（FTAP），在一个没有套利机会的市场中，当且仅当所有衍生品的到期赔付都能被现货和现金动态复制（即市场是 ", en: "Under the Fundamental Theorem of Asset Pricing, no arbitrage guarantees a martingale measure Q exists, and Q is unique if and only if the market is " },
        promptAfter: { zh: " 的）时，风险中性测度 Q 才是唯一的。", en: " (every payoff can be dynamically replicated)." },
        chips: [
          { zh: "完备 (Complete)", en: "Complete" },
          { zh: "高流动性 (Liquid)", en: "Liquid" },
          { zh: "均值回归 (Mean-Reverting)", en: "Mean-Reverting" },
          { zh: "离散时间 (Discrete-Time)", en: "Discrete-Time" }
        ],
        answerIdx: 0,
        explanation: { zh: "第一定理：无套利 ⟺ 存在等价鞅测度 Q；第二定理：市场完备（无不可复制风险） ⟺ Q 唯一。", en: "FTAP 1: No-arb ⟺ Q exists. FTAP 2: Complete market ⟺ Q is unique." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将期权结构与它们的收益/套利特征准确对应", en: "Matching: Connect Option Structures to Their Exact Mechanics" },
        pairs: [
          { left: { zh: "Synthetic Forward (Long Call + Short Put)", en: "Synthetic Forward (+C − P)" }, right: { zh: "在任意到期价 S_T 下精确等价于 S_T − K 线性损益", en: "Exact linear payoff (S_T − K) at expiry regardless of spot" } },
          { left: { zh: "Butterfly Spread (蝶式价差)", en: "Butterfly Spread" }, right: { zh: "离散版概率密度探针，其价格必须非负以保证无静态套利", en: "Tent payoff probing local density; negative price = static arb" } },
          { left: { zh: "Box Spread (箱型价差)", en: "Box Spread" }, right: { zh: "组合牛市看涨与熊市看跌价差，合成确定无风险借贷利率", en: "Combines bull call + bear put spreads into fixed riskless cashflow" } },
          { left: { zh: "Pin Risk (到期钉住风险)", en: "Pin Risk at Expiry" }, right: { zh: "到期收盘价恰停在行权价 K 上，导致行权与否极度不确定", en: "Spot settles right on strike K, creating ambiguous exercise Delta" } }
        ],
        explanation: { zh: "合成远期体现 Put-Call 平价、蝶式检验价格凸性、箱型锁定合成利率、Pin Risk 发生在到期正中行权价处。", en: "Put-Call Parity creates synthetic forwards, Butterflies enforce convexity, Boxes lock implied rates, and Pin Risk hits near strike at expiry." }
      }
    },

    s07: {
      runningCase: {
        zh: "主线推进（动态 Greeks 风控）：买完看跌期权后，你的账簿不仅多了负 Delta（下跌保护），还多了正 Gamma 和正 Vega，但每天睡一觉要扣一笔时间房租（负 Theta）。交易台每天早晨的 PnL Attribution 脚本会把昨日盈亏拆成 `Theta + Delta·ΔS + ½·Gamma·ΔS² + Vega·Δσ + 交叉项 + 残差`，确保没有任何幽灵亏损。",
        en: "Running Case (Greeks Attribution): Your protective puts add negative Delta, positive Gamma, and positive Vega—while bleeding daily Theta rent. Every morning your PnL Explain job decomposes yesterday's P&L into `Delta·ΔS + ½·Gamma·ΔS² + Theta·Δt + Vega·Δσ + Vanna/Charm + residual`."
      },
      mathBlock: {
        label: { zh: "Delta 中性期权账簿每日盈亏核心公式", en: "Delta-Hedged Option Book Daily PnL" },
        expr: "Daily_PnL ≈ ½ · Gamma · S² · (σ_realized² − σ_implied²) · Δt  −  Trading_Costs",
        boundary: {
          zh: "边界条件：若真实股价突然发生跳过对冲步长的离散跳空（Jump），二阶 Taylor 展开严重失效，高阶残差爆炸；此外在有交易成本时，Leland 公式表明再平衡过密反而亏钱，需设置无交易带宽（No-Trade Band）。",
          en: "Boundary: Large overnight jumps break Taylor approximations. Under discrete transaction costs (Leland model), over-hedging burns spread—requiring an optimal no-trade Delta tolerance band."
        }
      },
      comparisonTable: {
        headers: { zh: ["希腊字母", "微积分定义", "做多期权符号与物理意义"], en: ["Greek", "Calculus Definition", "Long-Option Sign & Intuition"] },
        rows: [
          { zh: ["Delta (Δ)", "∂V / ∂S (一阶价格导数)", "等效持有多少股现货（看涨 >0，看跌 <0）"], en: ["Delta (Δ)", "∂V / ∂S (1st derivative)", "Spot-equivalent share exposure (+Call, -Put)"] },
          { zh: ["Gamma (Γ)", "∂²V / ∂S² (曲率二阶导数)", "恒为正：股价越震荡，自动高抛低吸赚波动率"], en: ["Gamma (Γ)", "∂²V / ∂S² (Curvature)", "Always >0 long: harvests realized chop via re-hedging"] },
          { zh: ["Theta (Θ)", "∂V / ∂t (时间流逝导数)", "通常为负：为享有正 Gamma 每天支付的时间房租"], en: ["Theta (Θ)", "∂V / ∂t (Time decay)", "Usually <0 long: daily rent paid for Gamma convexity"] },
          { zh: ["Vanna / Charm", "∂Δ/∂σ 与 ∂Δ/∂t", "VIX 飙升或临近到期时 Delta 的隐蔽自动漂移"], en: ["Vanna / Charm", "∂Δ/∂σ and ∂Δ/∂t", "Silent Delta drift when IV spikes or expiry nears"] }
        ],
        caption: { zh: "表 7：期权交易台日常风控与 PnL 归因的四大导数坐标。", en: "Table 7: The four core Taylor sensitivities driving options risk & PnL Explain." }
      },
      cloze: {
        promptBefore: { zh: "为了在一次蒙特卡洛定价模拟中同时高效计算上百个市场参数的一阶敏感度（Greeks），现代量化系统借鉴深度学习反向传播思想采用 ", en: "To compute hundreds of Greeks simultaneously inside a single Monte Carlo simulation, quant libraries borrow deep-learning backpropagation via " },
        promptAfter: { zh: " 算法，避免逐个参数扰动重算带来的 O(K) 倍算力开销。", en: " , avoiding O(K) separate bump-and-revalue runs." },
        chips: [
          { zh: "伴随自动微分 (AAD)", en: "Adjoint Algorithmic Differentiation (AAD)" },
          { zh: "主成分分析 (PCA)", en: "Principal Component Analysis (PCA)" },
          { zh: "自举插值法 (Bootstrapping)", en: "Bootstrapping" },
          { zh: "快速傅里叶变换 (FFT)", en: "Fast Fourier Transform (FFT)" }
        ],
        answerIdx: 0,
        explanation: { zh: "AAD（Adjoint Algorithmic Differentiation）通过一次前向和一次反向伴随传播，以 O(1) 倍时间获取全部参数梯度。", en: "AAD computes the entire gradient vector wrt all market inputs in roughly constant time relative to a single forward pricing run." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：模拟一位「Long Gamma（买方期权）交易员」在波动行情中收割对冲收益的一步循环", en: "Ordering: Trace one Delta-hedging profit cycle for a Long Gamma trader" },
        items: [
          { zh: "1. 买入平值看涨期权（Δ = +0.50）并立刻卖空 50 股现货保持初始 Delta 中性", en: "1. Buy 1 ATM Call (Δ = +0.50) and short 50 shares to start Delta-neutral" },
          { zh: "2. 标的股价大跌 5%，期权因正 Gamma 导致 Delta 降至 +0.30（空头相对过多了 20 股）", en: "2. Spot drops 5%; positive Gamma lowers option Δ to +0.30 (now over-short 20 shares)" },
          { zh: "3. 在低位买回 20 股平掉多余空头，重新恢复 Delta 中性", en: "3. Buy back 20 shares at the lower price to re-center Delta to zero" },
          { zh: "4. 随后股价反弹回原位，Delta 升回 +0.50，高位再卖出 20 股锁定「低买高卖」价差", en: "4. Spot rebounds to start; Δ rises back to +0.50, sell 20 shares high to lock cash profit" }
        ],
        explanation: { zh: "正 Gamma 就像自带「自动化网格交易」属性：跌时买回、涨时卖出，不断把波动变成现金抵消 Theta 损耗。", en: "Positive Gamma naturally enforces 'buy low, sell high' re-hedging—converting realized volatility into cash to beat Theta." }
      }
    },

    s08: {
      runningCase: {
        zh: "主线推进（期权数值计算引擎）：交易台需要同时给 500 只股票的香草期权反解隐含波动率（Brent/Jäckel 求根，微秒级完成），并每天早上将 Heston 随机波动率模型正则化校准到当前市场微笑曲面，以便为非标亚式/障碍结构化票据跑 Sobol 准蒙特卡洛定价。",
        en: "Running Case (Pricing Compute): Your desk inverts implied vol across 500 tickers in microseconds via Brent/Jäckel root-finding, calibrates a regularized Heston surface each morning, and prices bespoke barrier notes using Sobol Quasi-Monte Carlo."
      },
      mathBlock: {
        label: { zh: "Black-Scholes 偏微分方程与蒙特卡洛收敛阶", en: "Black-Scholes PDE & Monte Carlo Convergence Rate" },
        expr: "∂V/∂t + ½·σ²·S²·(∂²V/∂S²) + r·S·(∂V/∂S) − r·V = 0    |    Error_MC ~ O(1/√N)  vs  Error_QMC ~ O(logᵈN / N)",
        boundary: {
          zh: "边界条件：Black-Scholes PDE 假设波动率 σ 恒定且连续无跳空，因此与真实市场偏度（Skew）不符。实盘将 BS 作为「价格 ↔ IV 编码器」而非真实分布预测器；同时校准模型参数必须加 L2 正则化，防止把盘口买卖噪点拟合进模型导致对冲次日剧烈抖动。",
          en: "Boundary: BS assumes constant vol and zero jumps, failing on real skews—so desks treat BS purely as a price↔IV codec. Always regularize surface calibration so daily bid-ask noise doesn't destabilize Greeks."
        }
      },
      comparisonTable: {
        headers: { zh: ["数值引擎", "最擅长场景", "致命瓶颈 / 应对"], en: ["Pricing Engine", "Sweet Spot", "Primary Bottleneck / Fix"] },
        rows: [
          { zh: ["解析解 / Carr-Madan FFT", "香草期权与仿射特征函数快速批量定价", "不支持美式提前行权或复杂路径依赖"], en: ["Closed-Form / FFT", "Ultra-fast vanilla calibration across strikes", "Cannot handle American early exercise"] },
          { zh: ["二叉树 / 有限差分 PDE", "低维 (1D–2D) 美式期权与障碍期权精确边界", "维度灾难：超 3 个标的资产计算量指数爆炸"], en: ["Trees / Finite-Diff PDE", "Exact 1D–2D American & barrier boundaries", "Curse of dimensionality above 2–3 assets"] },
          { zh: ["蒙特卡洛 + LSM + Sobol", "高维一篮子期权、复杂路径依赖与美式回归", "朴素收敛慢 O(1/√N)，必加控制变量与 QMC"], en: ["Monte Carlo + LSM + Sobol", "High-dimensional baskets & path-dependent payoffs", "Slow O(1/√N) mitigated by Control Variates & QMC"] }
        ],
        caption: { zh: "表 8：衍生品数值计算三大流派的工程复杂度权衡。", en: "Table 8: Algorithmic complexity tradeoffs across quantitative pricing engines." }
      },
      cloze: {
        promptBefore: { zh: "蒙特卡洛模拟本来只能前向生成路径，难以直接向后倒推美式期权的「继续持有价值」。工程上标准解法是采用 ", en: "Because forward Monte Carlo paths cannot easily evaluate backward early-exercise continuation values, desks use the " },
        promptAfter: { zh: " 算法，在每个行权时刻对实值路径做横截面最小二乘回归近似。", en: " algorithm, fitting cross-sectional least-squares regressions at each exercise date." },
        chips: [
          { zh: "Longstaff-Schwartz (LSM)", en: "Longstaff-Schwartz (LSM)" },
          { zh: "Newton-Raphson 求根", en: "Newton-Raphson" },
          { zh: "Carr-Madan FFT", en: "Carr-Madan FFT" },
          { zh: "Kupiec 失败比例检验", en: "Kupiec Backtest" }
        ],
        answerIdx: 0,
        explanation: { zh: "Longstaff-Schwartz（2001）用截面多项式回归逼近条件期望价值，打通了高维美式衍生品定价的最后一公里。", en: "Longstaff-Schwartz regresses discounted continuation payoffs onto basis functions of state variables across paths." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将定价工程痛点与对应数值加速/稳定技术配对", en: "Matching: Connect Numerical Pricing Challenges to Their Solutions" },
        pairs: [
          { left: { zh: "深度虚值期权 Vega ≈ 0 导致 Newton 求根发散", en: "Zero Vega in deep wings breaks Newton IV" }, right: { zh: "结合 Brent 区间保底或 Jäckel 有理逼近算法", en: "Safe Brent bracketing / Jäckel 'Let's Be Rational'" } },
          { left: { zh: "朴素蒙特卡洛 10 倍精度需 100 倍算力", en: "Naive MC needs 100x paths for 10x accuracy" }, right: { zh: "采用对偶变量、控制变量与 Sobol 准随机序列", en: "Antithetic, Control Variates & Sobol QMC" } },
          { left: { zh: "Heston 模拟步长过粗出现负方差 NaN", en: "Coarse Euler steps trigger negative variance" }, right: { zh: "采用 Andersen QE 离散格式或 Milstein 方案", en: "Andersen Quadratic-Exponential (QE) or Milstein" } },
          { left: { zh: "市场报价微噪导致每日校准参数剧烈跳变", en: "Daily calibration parameters jump on quote noise" }, right: { zh: "在目标函数中加入 Tikhonov / L2 先验正则项", en: "Add Tikhonov / L2 prior regularization penalty" } }
        ],
        explanation: { zh: "每类数值缺陷都有标准工程解：稳健求根、QMC 方差缩减、QE 保正格式与校准正则化。", en: "Robust root-finders, QMC variance reduction, positivity-preserving SDE schemes, and regularized calibration." }
      }
    }
,

    s09: {
      runningCase: {
        zh: "主线推进（订单簿撮合现场）：你的 $10M 买单（约 80,000 股）切分成子单进入纳斯达克撮合引擎。当你挂在 $125.00 买一排队时，前面已经排了 4,200 股。你的 L3 Market-By-Order 重建引擎实时追踪到买一厚度远高于卖一（5,000 vs 200 股），Microprice 瞬间向上偏斜——指示价格即将上跳，此时若想成交，不如立刻主动吃单！",
        en: "Running Case (Inside the Matching Engine): Your $10M buy (~80k shares) slices into Nasdaq. Resting at $125.00 Bid puts 4,200 shares ahead of you. Your L3 book builder sees 5,000 Bid vs 200 Ask—pushing Microprice sharply upward and signaling it's smarter to cross the spread now."
      },
      mathBlock: {
        label: { zh: "买一/卖一队列失衡加权 Microprice 公式", en: "Queue-Imbalance Weighted Microprice" },
        expr: "Microprice = (P_bid · Q_ask + P_ask · Q_bid) / (Q_bid + Q_ask)",
        boundary: {
          zh: "边界条件：注意分子是「交叉相乘对方挂单量」——当 Q_bid ≫ Q_ask 时 Microprice 靠向卖一 P_ask！此公式最适用于大 Tick 股（价差锁在 1 Tick）；在小 Tick 稀疏订单簿上需结合多档深度与马尔可夫状态机（Stoikov Microprice）。",
          en: "Boundary: Notice cross-weighting by opposite size—when Q_bid ≫ Q_ask, Microprice leans toward P_ask! Simple 1-level weighting excels on 1-tick large-tick stocks; small-tick sparse books need multi-level Stoikov Markov weights."
        }
      },
      comparisonTable: {
        headers: { zh: ["行情等级", "推送内容", "量化/高频真实用途"], en: ["Feed Level", "Payload Content", "Production Quant Use"] },
        rows: [
          { zh: ["Level 1 (Top of Book)", "仅最优买一价/量 与 卖一价/量", "低频因子监控、粗略价差估值"], en: ["Level 1 (L1)", "Best Bid/Ask price & aggregate size", "Low-freq checks & basic spread tracking"] },
          { zh: ["Level 2 (MBP)", "前 N 档价位的聚合总挂单量", "盘口斜率（Book Shape）、中等粒度微结构"], en: ["Level 2 (MBP)", "Aggregated depth across top N price levels", "Book slope features & mid-freq signals"] },
          { zh: ["Level 3 (MBO)", "每笔独立 OrderId 的 Add/Modify/Cancel/Exec 事件", "精确追踪自家挂单排队位置与撤销/冰山探测"], en: ["Level 3 (MBO)", "Per-OrderId Add/Modify/Cancel/Exec stream", "Exact queue-rank tracking & iceberg detection"] }
        ],
        caption: { zh: "表 9：L1 / L2 / L3 行情数据在信息密度与系统吞吐上的分级。", en: "Table 9: Information density and engineering demands across L1, L2, and L3 feeds." }
      },
      cloze: {
        promptBefore: { zh: "在大资金拆单或算法跟风行为主导的电子市场中，连续买单之后往往紧跟着更多买单、连续卖单后紧跟着更多卖单，这导致订单流符号在时间序列上呈现极强的 ", en: "Because institutional meta-orders slice over hours, buy trades follow buys and sells follow sells—giving market order-flow signs extreme positive " },
        promptAfter: { zh: " （即便是跨数千笔成交之后依然衰减缓慢，呈现长记忆性）。", en: " decaying slowly over thousands of trades." },
        chips: [
          { zh: "正自相关性 (Autocorrelation)", en: "Autocorrelation" },
          { zh: "均值回归负相关性", en: "Negative Mean Reversion" },
          { zh: "完全白噪声独立性", en: "White-Noise Independence" },
          { zh: "套利无风险平价性", en: "Parity Equilibrium" }
        ],
        answerIdx: 0,
        explanation: { zh: "大母单拆成数千个子单执行（Order Splitting）是订单流呈现长记忆正自相关的最主要原因，尽管价格收益本身接近随机游走。", en: "Meta-order splitting causes strongly autocorrelated order signs (long memory), even while prices stay near-martingale via maker adaptation." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：L3 增量行情重建器（Order Book Builder）在收到交易所事件时的状态转移顺序", en: "Ordering: Trace an L3 Book Builder handling a UDP feed burst" },
        items: [
          { zh: "1. 校验 UDP 数据包递增序列号（Sequence Number），若发现丢包间隙则触发 TCP 快照重传恢复", en: "1. Verify strictly increasing UDP sequence numbers; request TCP replay on gaps" },
          { zh: "2. 收到 Add Order：向对应价格档位双向链表尾部追加节点，并写入 HashMap<OrderId, Node*>", en: "2. On Add Order: append to price-level FIFO tail and index in HashMap<OrderId, Node*>" },
          { zh: "3. 收到 Execute / Partial Fill：扣减队列头部订单剩余量；若归零则弹出节点并更新 L1 买一/卖一指针", en: "3. On Execute: decrement resting head quantity; pop empty orders and update top-of-book" },
          { zh: "4. 收到 Cancel / Size-Up Replace：O(1) 定位节点删除，或若增量改单则重插回价位队列末尾", en: "4. On Cancel or Size-Up: unlink in O(1), or re-append to queue tail on size increase" }
        ],
        explanation: { zh: "先保序列号完整性（防止状态损坏），再按 Add/Exec/Cancel 事件增量驱动本地确定性有限状态机。", en: "Sequence integrity comes first—never update a book across a missing UDP packet—followed by O(1) Add/Exec/Cancel mutations." }
      }
    },

    s10: {
      runningCase: {
        zh: "主线推进（做市商对手盘视角）：当你把 $10M 股票的限价单挂到盘口时，对面的电子做市商正同时在买卖两侧报价赚取 2 bps 价差。一旦他连续被买家打穿导致空头库存累积到 -20,000 股，他会立刻把买卖报价同时往上调（Inventory Skewing），并监测成交后 100ms–10s 的 Markout——若发现每次卖给你后股价都涨，说明你带有预测 Alpha（Toxic Flow），他立刻加宽价差防御。",
        en: "Running Case (The Market Maker Opposite You): As your slices hit the book, an electronic market maker quotes both sides for a 2 bps spread. When your buying pushes their inventory to -20k shares, they skew quotes upward to cover shorts—and if +100ms/+1s Markouts bleed negative against your fills, they widen spreads to defend against toxic flow."
      },
      mathBlock: {
        label: { zh: "Avellaneda-Stoikov 保留价格与做市 PnL 恒等式", en: "Avellaneda-Stoikov Reservation Price & Spread Identity" },
        expr: "r(s, q) = s − q · γ · σ² · (T − t)    |    Realized_PnL = Half_Spread − Adverse_Selection_Markout",
        boundary: {
          zh: "边界条件：随机控制公式假定市场中间价无持续趋势且买卖单到达强度的指数衰减不变。在重大宏观数据发布（如 CPI/FOMC）前几毫秒，知情单毒性瞬间飙升十倍，任何平滑库存偏斜都来不及，必须触发全撤单熔断（Quoting Pull）。",
          en: "Boundary: Continuous reservation-price skewing assumes smooth diffusion. Milliseconds before scheduled macro announcements (CPI/FOMC), adverse selection explodes 10x—making hard quote cancellation mandatory."
        }
      },
      comparisonTable: {
        headers: { zh: ["对手订单流类型", "成交后 Markout 轨迹", "做市商应对策略"], en: ["Order Flow Type", "Post-Trade Markout", "Market Maker Strategy"] },
        rows: [
          { zh: ["无信息散户流 (Uninformed)", "成交后价格平稳不漂移，稳赚全部半价差", "极窄价差竞价抢单（或内部化给价格改善）"], en: ["Uninformed Retail", "Flat post-trade drift; retains full half-spread", "Quote aggressively inside spread / internalize"] },
          { zh: ["大单持续拆单流 (Institutional)", "成交后数秒至数分钟缓慢同向漂移", "随累积库存加速 Skewing 并适度加宽深度档"], en: ["Institutional Slicing", "Gradual drift over seconds to minutes", "Skew reservation price aggressively with inventory q"] },
          { zh: ["极速套利/新闻流 (Toxic HFT)", "成交后 10ms 内价格立刻剧烈打穿亏损", "极速硬件撤单、提高延迟响应并限制该场所挂单"], en: ["Toxic Sniper Flow", "Sharp adverse jump within <10ms of fill", "Cut wire/FPGA cancel latency; pull quotes pre-news"] }
        ],
        caption: { zh: "表 10：做市商通过 Markout 曲线识别不同订单流毒性的三层防御体系。", en: "Table 10: How market makers segment counterparties via Markout telemetry." }
      },
      cloze: {
        promptBefore: { zh: "如果做市商发现自己的买单刚一成交、接下来 1 秒内市场中间价每次都平均下跌 3 个基点，这种因为被动成交而吃亏的现象叫做 ", en: "When a market maker notices prices consistently drop 3 bps within 1 second right after their passive bid fills, that systematic loss to faster/informed traders is called " },
        promptAfter: { zh: " ，它往往吞噬掉做市商绝大多数的毛价差收益。", en: " , which typically consumes most of a maker's gross spread." },
        chips: [
          { zh: "逆向选择成本 (Adverse Selection)", en: "Adverse Selection" },
          { zh: "正面库存红利 (Inventory Carry)", en: "Inventory Carry" },
          { zh: "交易所返佣 (Maker Rebate)", en: "Maker Rebate" },
          { zh: "多边轧差收益 (Netting Gain)", en: "Netting Gain" }
        ],
        answerIdx: 0,
        explanation: { zh: "逆向选择（Adverse Selection / Toxic Flow）是做市商的核心隐形成本——别人只挑你报价过时不利的时候成交。", en: "Adverse selection is the winner's curse of passive quoting: informed counterparties hit your quotes selectively right before price shifts." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将做市工程概念匹配到其准确的实时行为", en: "Matching: Connect Market-Making Mechanisms to Live Behavior" },
        pairs: [
          { left: { zh: "Markouts (+100ms, +1s, +10s)", en: "Markouts (+100ms, +1s, +10s)" }, right: { zh: "成交后追踪中间价漂移以剥离价差收益与逆向亏损", en: "Post-fill price trajectory separating spread from toxicity" } },
          { left: { zh: "Inventory Skewing", en: "Inventory Skewing" }, right: { zh: "随持仓增多下移买卖报价中枢，诱导被动去库存", en: "Shifting quote mid away from inventory to mean-revert book" } },
          { left: { zh: "Order Flow Internalisation", en: "Wholesale Internalization" }, right: { zh: "在明池外用低毒性散户流彼此撮合并提供 NBBO 价改", en: "Matching benign retail flow off-exchange inside NBBO" } },
          { left: { zh: "FX Last Look", en: "FX Last Look" }, right: { zh: "场外接单后保留毫秒复核窗口拒绝过时报价狙击", en: "OTC maker hold-window rejecting stale-quote arbitrage" } }
        ],
        explanation: { zh: "Markouts 做诊断、Skewing 调库存、Internalization 吃低毒流、Last Look 防场外狙击。", en: "Markouts diagnose toxicity, skewing controls inventory, internalization pairs benign flow, and Last Look guards OTC quotes." }
      }
    },

    s11: {
      runningCase: {
        zh: "主线推进（TCA 成本核算）：这笔 $10M 订单总算买完了！券商发来账单：显性佣金只有 0.5 bps（$500）。但你的 TCA 剖析系统拉取全链路时间戳一看：从 PM 决策（Decision Price $125.00）到发单耽误 2 分钟涨到 $125.08（Delay 6.4 bps），执行均价 $125.25（价差+冲击 13.6 bps），未成交留单尾盘涨飞机会成本 2 bps——总执行缺口（Implementation Shortfall）高达 22 bps（$22,000）！",
        en: "Running Case (TCA Autopsy): Your $10M buy finishes with just $500 (0.5 bps) in explicit commissions! Yet your TCA profiler reveals: 2-min OMS delay cost 6.4 bps, temporary/permanent market impact cost 13.6 bps, and unfilled tail cost 2 bps—a 22 bps ($22,000) total Implementation Shortfall."
      },
      mathBlock: {
        label: { zh: "有效价差恒等式与平方根市场冲击定律", en: "Effective Spread Identity & Square-Root Impact Law" },
        expr: "Effective_Spread ≡ Realized_Spread(Δ) + Price_Impact(Δ)    |    Impact ≈ Y · σ · √(Q / ADV)",
        boundary: {
          zh: "边界条件：平方根定律 `√(Q/ADV)` 是横跨正常交易时段（Q/ADV 约 0.5%–20%）的经验标度律；如果单日下单占 ADV 超 40% 或在极端流动性危机期间，冲击会恶化成超线性爆发。另外，单笔 TCA 噪音巨大，需要上百笔父单聚合才具有统计显著性。",
          en: "Boundary: The Square-Root Law holds empirically for typical institutional slices (0.5%–20% ADV) in normal regimes; >40% ADV or crisis freezes become super-linear. Also, single-order slippage has huge noise—aggregate across hundreds of orders for significance."
        }
      },
      comparisonTable: {
        headers: { zh: ["成本构成", "是否出现在券商对账单", "本质原因与优化抓手"], en: ["Cost Component", "On Broker Invoice?", "Root Cause & Optimization Lever"] },
        rows: [
          { zh: ["显性佣金与税费", "是（约 0.2–2 bps）", "券商费率谈判与交易所 Maker-Taker 选择"], en: ["Explicit Commissions", "Yes (~0.2–2 bps)", "Broker rate tiering & exchange fee routing"] },
          { zh: ["延迟成本 (Delay Cost)", "否（隐性流失）", "缩短信号计算→OMS 风控→EMS 发单延迟"], en: ["Delay Cost", "No (Hidden drift)", "Cut alpha-to-EMS pipeline latency"] },
          { zh: ["临时与永久市场冲击", "否（隐性滑点）", "用 Pre-Trade 模型把大单拉长切分并防泄漏"], en: ["Temp + Perm Impact", "No (Hidden slippage)", "Pre-trade sizing, slicing & dark liquidity"] },
          { zh: ["未成交机会成本", "否（踏空损失）", "设置合理的限价保护与未完追单阈值"], en: ["Opportunity Cost", "No (Missed alpha)", "Adaptive completion urgency & limit bounds"] }
        ],
        caption: { zh: "表 11：机构级 TCA 将冰山下的隐性交易摩擦全部显性化。", en: "Table 11: Exposing the 90% hidden iceberg of execution transaction costs." }
      },
      cloze: {
        promptBefore: { zh: "若只考核「已成交订单均价 vs 市场到达价」，交易员只要在价格大涨时干脆放弃买入就能做出漂亮的成绩。为了把「踏空未成交」的损失也计入考核，必须使用 ", en: "Evaluating only filled shares encourages traders to stop buying whenever price runs away. To capture missed-fill alpha decay too, desks measure full " },
        promptAfter: { zh: " （真实组合收益 vs 零成本瞬间全额成交的纸面组合）。", en: " (comparing realized portfolio vs a frictionless Paper Portfolio at Decision Price)." },
        chips: [
          { zh: "执行缺口 (Implementation Shortfall)", en: "Implementation Shortfall" },
          { zh: "日内成交量加权均价 (VWAP)", en: "Full-Day VWAP" },
          { zh: "账面显性佣金 (Explicit Fee)", en: "Explicit Commission" },
          { zh: "名义成交金额 (Notional Volume)", en: "Gross Notional" }
        ],
        answerIdx: 0,
        explanation: { zh: "Perold 的执行缺口（IS）完整囊括了「延迟 + 价差冲击 + 佣金 + 未成交踏空机会成本」，是唯一不可被轻易作弊的基准。", en: "Perold's Implementation Shortfall captures delay, spread/impact, fees, AND unexecuted opportunity cost—making it cheat-resistant." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：追踪一笔机构大买单引发价格先冲高、后局部回落的全过程（临时冲击 vs 永久冲击）", en: "Ordering: Trace Temporary vs Permanent Price Impact across a meta-order" },
        items: [
          { zh: "1. t=0 下单前：市场均衡中间价为决策基准 $100.00", en: "1. t=0 Pre-trade: equilibrium mid sits at Decision Price $100.00" },
          { zh: "2. 执行峰值期间：大买单连续消耗卖盘深度，成交价被临时推高至 $100.40", en: "2. During aggressive slicing: book depletion temporarily spikes fills to $100.40" },
          { zh: "3. 母单执行完毕后：流动性提供方重新补单，盘口回吐部分短暂超调（临时冲击消退）", en: "3. Post-trade: liquidity replenishes and transient price overshoot reverts partly" },
          { zh: "4. 新的平稳期：市场吸收了大买家的基本面信息，价格永久停留在 $100.18（+18 bps 永久冲击）", en: "4. New equilibrium: market prices in buyer information, settling permanently at $100.18" }
        ],
        explanation: { zh: "总峰值滑点（+40 bps）= 临时冲击（+22 bps，会回吐）+ 永久冲击（+18 bps，长期留存）。", en: "Peak slippage (+40 bps) splits into decaying Temporary Impact (+22 bps) and lasting Permanent Impact (+18 bps)." }
      }
    },

    s12: {
      runningCase: {
        zh: "主线推进（智能执行算法调度）：为了把刚才 22 bps 的滑点压到 10 bps 以内，你替基金上线了自适应 Arrival-Price（IS）执行引擎：开盘信号衰减快所以前倾 40% 成交，同时把子单发单间隔随机抖动 4–19 秒、拆单量加噪防止被高频识别指纹，先用暗池 Midpoint Peg 静默吃下 30% 大宗流动性，再通过微观挂单器抢明池队列。",
        en: "Running Case (Optimal Execution): To cut those 22 bps down below 10 bps, you deploy an adaptive Arrival-Price engine: front-loading 40% while alpha is fresh, randomizing slice timers (4–19s jitter) to defeat HFT fingerprinting, sweeping dark midpoint pools first, and posting Microprice-guided passive clips."
      },
      mathBlock: {
        label: { zh: "Almgren-Chriss 最优执行目标函数（冲击 vs 方差权衡）", en: "Almgren-Chriss Optimal Execution Frontier" },
        expr: "min_{x_k}  E[Cost(x)]  +  λ · Var[Cost(x)]    (λ → ∞: 瞬间扫光;  λ → 0: 退化为均匀 TWAP)",
        boundary: {
          zh: "边界条件：Almgren-Chriss 假设临时冲击瞬间消退；而 Obizhaeva-Wang 模型考虑订单簿按指数速率恢复（弹性 Resilience），推导出反直觉的「开局冲击 + 中间等待恢复 + 结尾收尾」U 型最优调度。同时若同时交易多只高相关股票，必须耦合对齐净敞口！",
          en: "Boundary: Almgren-Chriss assumes memoryless temporary impact. Under Obizhaeva-Wang exponential book resilience, optimal schedules become U-shaped bursts! Also couple multi-asset trade lists so one leg doesn't finish hours ahead of its hedge."
        }
      },
      comparisonTable: {
        headers: { zh: ["执行算法", "核心调度逻辑", "适用场景与风险"], en: ["Execution Algo", "Scheduling Logic", "Best Fit & Key Risk"] },
        rows: [
          { zh: ["TWAP", "按时间均匀切分下单", "无明显 Alpha 信号或需匀速平仓；严格周期易被抢跑"], en: ["TWAP", "Uniform slices over clock time", "Neutral drift trades; fixed cadence risks HFT detection"] },
          { zh: ["VWAP", "按历史日内 U 型成交量曲线加权", "紧密贴合全天市场均价，常见于低紧急度调仓"], en: ["VWAP", "Weights slices by intraday volume profile", "Low-urgency benchmark tracking; blind to fast alpha"] },
          { zh: ["Arrival Price (IS)", "前倾加速成交（Almgren-Chriss）", "强短期 Alpha / 高波动标的，防价格迅速跑飞"], en: ["Arrival Price (IS)", "Front-loaded adaptive trajectory", "Fast-decaying alpha or high-volatility names"] },
          { zh: ["Liquidity-Seeking", "暗池探针 + 明池机会主义扫单", "流动性碎片化、大宗机构隐藏意图寻源"], en: ["Liquidity-Seeking", "Dark midpoint sweeps + opportunistic lit fills", "Fragmented books & minimizing footprint leakage"] }
        ],
        caption: { zh: "表 12：机构 EMS 系统四大核心执行算法的权衡矩阵。", en: "Table 12: Institutional execution algorithm selection across urgency and leakage." }
      },
      cloze: {
        promptBefore: { zh: "如果一个 TWAP 算法严格每隔 15.0 秒在公开交易所买入固定 300 股，不出几分钟就会暴露母单轨迹，引来高频程序提前吃空卖一加价倒卖给你——这种现象叫做 ", en: "Sending exactly 300 shares every 15.0s tips off HFT predators to sweep the ask ahead of you and resell higher—an execution failure known as " },
        promptAfter: { zh: " ，需要靠时间/数量随机抖动和暗池掩护来防御。", en: " , mitigated by jitter randomization and dark midpoint routing." },
        chips: [
          { zh: "信息泄漏 (Information Leakage / Signalling)", en: "Information Leakage / Signalling" },
          { zh: "零息曲线自举 (Bootstrapping)", en: "Curve Bootstrapping" },
          { zh: "到期钉住 (Pin Risk)", en: "Pin Risk" },
          { zh: "净额轧差 (Multilateral Netting)", en: "Multilateral Netting" }
        ],
        answerIdx: 0,
        explanation: { zh: "信息泄漏（Signalling Risk）是算法执行的最大隐形敌人，一旦意图暴露，市场冲击会成倍放大。", en: "Information leakage turns your own predictable scheduling clock into a free signal for front-running bots." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将执行工程设计模块匹配到它们解决的问题", en: "Matching: Connect Execution Engine Components to Their Purpose" },
        pairs: [
          { left: { zh: "Anti-Gaming Randomization", en: "Anti-Gaming Jitter" }, right: { zh: "随机化子单手数与发单间隔，防止被算法指纹识别", en: "Randomizing slice sizes & intervals to stop fingerprinting" } },
          { left: { zh: "Dark Pool Midpoint Peg", en: "Dark Pool Midpoint Peg" }, right: { zh: "不亮出挂单深度，在 NBBO 中间价悄然撮合大单省价差", en: "Hiding size off-lit and matching silently at NBBO midpoint" } },
          { left: { zh: "Risk-Aversion λ (Urgency)", en: "Urgency Parameter λ" }, right: { zh: "调控「减少市场冲击（慢）」与「控制飘走风险（快）」滑块", en: "Dial trading off market impact (slow) vs drift risk (fast)" } },
          { left: { zh: "Portfolio Trade List Scheduler", en: "Portfolio Trade Scheduler" }, right: { zh: "同步协调多空两条腿成交进度，避免中间暴露净 Beta", en: "Coupling buy/sell legs so hedged books stay balanced intraday" } }
        ],
        explanation: { zh: "反捕食随机抖动防抢跑、暗池中间价省价差、λ 控制紧迫前沿、组合调度防多空腿脱节。", en: "Jitter stops front-running, dark midpoint saves spread, λ tunes frontier slope, and coupled schedulers keep hedges balanced." }
      }
    },

    s13: {
      runningCase: {
        zh: "主线推进（组合优化分配）：基金不仅看中了股票 A，研究台每天还给出 500 只股票的 Alpha 打分。如果直接把预测收益塞进无约束 Markowitz `Σ⁻¹μ`，优化器竟给出做多 +400% 股票 A、做空 -380% 股票 B 的荒唐杠杆组合！你立刻改用「Ledoit-Wolf 收缩协方差矩阵 + L1 换手惩罚 + 半凯利波动率目标化」，样本外夏普比率瞬间稳健翻倍。",
        en: "Running Case (Portfolio Construction): Scaling from 1 name to 500 daily alpha scores, raw Markowitz `Σ⁻¹μ` spits out absurd +400% / -380% weights! Switching to Ledoit-Wolf shrinkage, an L1 turnover penalty, and Half-Kelly volatility targeting stabilizes weights and doubles out-of-sample Sharpe."
      },
      mathBlock: {
        label: { zh: "带交易成本的工业级凸二次规划（QP）与凯利杠杆", en: "TC-Aware Portfolio Optimization & Fractional Kelly" },
        expr: "max_w  wᵀα − (γ/2)·wᵀΣ_shrunk·w − cᵀ|w − w_prev|    |    f_Kelly = ½ · (μ / σ²) = ½ · Sharpe / σ",
        boundary: {
          zh: "边界条件：一旦使用历史 250 天数据估计 500 只股票协方差（N > T），样本协方差矩阵必定奇异不可逆！必须施加 Ledoit-Wolf 收缩或因子降维，或者改用无需矩阵求逆的层次风险平价（HRP）。此外切勿在高度相关的子策略上独立使用全凯利。",
          en: "Boundary: Whenever universe size N > lookback days T (e.g., 500 stocks, 250 days), sample covariance is rank-deficient and uninvertible! Shrinkage, factor covariance, or matrix-inversion-free HRP is mandatory."
        }
      },
      comparisonTable: {
        headers: { zh: ["组合构建方法", "核心输入要求", "主要优缺点"], en: ["Portfolio Method", "Required Inputs", "Strengths vs Pitfalls"] },
        rows: [
          { zh: ["原始 MVO (Σ⁻¹μ)", "精确期望收益 μ + 精确协方差 Σ", "极度敏感噪音，「误差最大化器」实盘极脆"], en: ["Unconstrained MVO", "Exact μ + Exact Σ", "Hyper-sensitive 'error maximizer'; extreme weights"] },
          { zh: ["Ledoit-Wolf + TC QP", "Alpha α + 收缩协方差 + 换手惩罚", "行业标准：正定稳健、L1 带制造自然无交易区间"], en: ["Shrinkage + TC QP", "Alpha + Shrunk Σ + L1 TC", "Industry standard: stable Σ⁻¹ & churn-free deadzone"] },
          { zh: ["Risk Parity / HRP", "仅需波动率与相关性树聚类", "彻底不依赖不可靠的收益预测 μ，且 HRP 不求逆"], en: ["Risk Parity / HRP", "Vols & hierarchical clustering only", "Zero μ forecast risk; HRP avoids matrix inversion"] }
        ],
        caption: { zh: "表 13：三大主流机构组合配置范式的鲁棒性对比。", en: "Table 13: Comparing estimation fragility vs robustness across portfolio allocators." }
      },
      cloze: {
        promptBefore: { zh: "当资产数量 N 接近或大于历史样本天数 T 时，直接对样本协方差矩阵求逆会严重放大特征值噪音。实践中常用 ", en: "When N assets approach or exceed T observations, inverting sample covariance blows up small-eigenvalue noise—solved cleanly by " },
        promptAfter: { zh: " 将样本协方差向低维结构先验矩阵拉近，在偏差与方差间取得解析最优权衡。", en: " , blending sample covariance with a structured target matrix." },
        chips: [
          { zh: "Ledoit-Wolf 协方差收缩", en: "Ledoit-Wolf Shrinkage" },
          { zh: "全凯利无限杠杆", en: "Full-Kelly Leverage" },
          { zh: "等权 1/N 不再平衡", en: "Buy-and-Hold 1/N" },
          { zh: "单资产市价扫单", en: "Single-Name Market Sweep" }
        ],
        answerIdx: 0,
        explanation: { zh: "Ledoit-Wolf 收缩相当于统计学中的 L2 / Ridge 正则化，以极小偏差换取样本外协方差逆矩阵稳定性的巨幅提升。", en: "Ledoit-Wolf acts as analytical Ridge regularization for covariance matrices, curbing extreme inverse eigenvalues." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：生产级量化基金每日盘前组合优化流水线的执行步骤", en: "Ordering: Order the daily production portfolio-rebalance pipeline" },
        items: [
          { zh: "1. 读取无前视偏差的 Alpha 打分向量 α，与最新经过收缩/因子清理的风险矩阵 Σ", en: "1. Ingest Point-in-Time alpha scores α and latest shrunk/factor risk matrix Σ" },
          { zh: "2. 注入上一交易日真实持仓 w_prev 与各股票 ADV 容量上限、融券可用量约束", en: "2. Load current holdings w_prev alongside ADV capacity & stock-loan borrow caps" },
          { zh: "3. 运行凸二次规划（QP）求解目标函数（Alpha − 风险厌恶方差 − L1 换手成本）", en: "3. Solve convex QP maximizing expected alpha net of variance & L1 transaction costs" },
          { zh: "4. 生成净目标交易清单（Target Trade List），交由多资产耦合执行调度器（EMS）下单", en: "4. Diff target weights vs w_prev to emit trade list into coupled EMS execution" }
        ],
        explanation: { zh: "严格顺序：特征与风险输入 → 现实持仓与借券约束注入 → 凸优化解算目标权重 → 生成交易清单移交执行。", en: "Pipeline: Inputs (α, Σ) → State & Borrow Constraints → Convex QP Solver → Trade List to EMS." }
      }
    },

    s14: {
      runningCase: {
        zh: "主线推进（极端尾部风控）：风控委员会审查你的组合时指出，虽然 99% 参数法 VaR 只有 $180k，但在 2020 年 3 月历史压力测试情景下，跨股票与期权的相关性瞬间飙升到 0.92，组合单周实际亏损深达 $1.1M！风控官要求改用 97.5% Expected Shortfall（ES）+ 过滤历史模拟（FHS），并用欧拉归因把每台子的风险贡献算清。",
        en: "Running Case (Tail Risk Audit): Your risk committee notes that while 99% parametric VaR looks tame at $180k, replaying March 2020 correlations (ρ → 0.92) creates a -$1.1M drawdown! You upgrade to 97.5% Expected Shortfall (ES) via Filtered Historical Simulation and allocate risk via Euler contributions."
      },
      mathBlock: {
        label: { zh: "Expected Shortfall (ES) 与欧拉（Euler）齐次风险分解", en: "Expected Shortfall & Euler Homogeneous Allocation" },
        expr: "ES_α = E[ Loss | Loss ≥ VaR_α ]    |    Total_Risk = Σ_i  w_i · (∂Risk / ∂w_i)  (Exact Decomposition)",
        boundary: {
          zh: "边界条件：用 `√T` 规则把 1 天 VaR 乘以 √10 变成 10 天风险，仅在收益率独立同分布且无自相关时成立；真实危机有强烈的波动率聚集（EWMA/GARCH）和流动性枯竭，且 Hill 尾指数 α < 4 时连四阶矩（峰度）都不收敛！期权账簿也不能用线性 Delta-Normal VaR。",
          en: "Boundary: Scaling 1-day risk by √T breaks under volatility clustering and crisis serial correlation. When tail index α < 4, even kurtosis is infinite; and nonlinear options books require Delta-Gamma or full-revaluation VaR/ES."
        }
      },
      comparisonTable: {
        headers: { zh: ["风控度量", "核心回答的问题", "一致性与致命盲区"], en: ["Risk Measure", "Question Answered", "Coherence & Blind Spots"] },
        rows: [
          { zh: ["VaR (99%)", "99% 的日子里最多亏多少钱？", "非一致性（违背次可加性）；完全盲视最坏 1% 有多深"], en: ["VaR (99%)", "Max loss on 99% of normal days?", "Not coherent (fails subadditivity); blind to worst 1% depth"] },
          { zh: ["Expected Shortfall (ES)", "一旦跌破阈值进入尾部，平均亏多少？", "严格一致性（凸且次可加），巴塞尔 III 法定标准"], en: ["Expected Shortfall (ES)", "Average loss inside the bad tail?", "Coherent & convex; Basel III / FRTB global standard"] },
          { zh: ["Filtered Hist Sim (FHS)", "若今天的高波动遇上历史极端冲击会怎样？", "用 EWMA 先除后乘，动态适应当前市场恐慌程度"], en: ["Filtered Hist Sim", "Past crashes scaled to today's vol regime?", "Standardizes by EWMA vol so calm-era shocks stay relevant"] }
        ],
        caption: { zh: "表 14：现代量化风控体系核心指标对比。", en: "Table 14: Why modern risk systems moved from Gaussian VaR to coherent ES and FHS." }
      },
      cloze: {
        promptBefore: { zh: "与仅给出分位数门槛且违背次可加性的 VaR 不同，把尾部所有超额亏损取条件期望的 ", en: "Unlike VaR—which ignores tail severity beyond the quantile cutoff and violates subadditivity—averaging all losses inside the tail yields " },
        promptAfter: { zh: " 满足一致性风险度量全部四大公理，且能用欧拉定理无残差分解到各交易台。", en: " , which satisfies all four Coherent Risk axioms and decomposes cleanly via Euler's theorem." },
        chips: [
          { zh: "预期尾部损失 (Expected Shortfall / CVaR)", en: "Expected Shortfall (ES / CVaR)" },
          { zh: "平方根时间缩放 (Square-Root Rule)", en: "Square-Root-of-Time Rule" },
          { zh: "参数化线性 VaR (Delta-Normal)", en: "Delta-Normal VaR" },
          { zh: "简单等权分散比率", en: "Simple Diversification Ratio" }
        ],
        answerIdx: 0,
        explanation: { zh: "Expected Shortfall（又称 CVaR）是凸的、次可加的一致性风险度量，巴塞尔 III 明确用它取代了 VaR。", en: "Expected Shortfall (CVaR) is coherent, convex, and captures extreme tail severity." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将尾部风控工具与它们检测或解决的盲区配对", en: "Matching: Connect Risk Tools to the Blind Spots They Catch" },
        pairs: [
          { left: { zh: "Kupiec POF Backtest", en: "Kupiec POF Backtest" }, right: { zh: "校验 250 天内 VaR 实际被击穿次数是否符合 1% 理论预期", en: "Tests if observed VaR breaches match target confidence frequency" } },
          { left: { zh: "Extreme Value Theory (GPD)", en: "Extreme Value Theory (GPD)" }, right: { zh: "用超阈值峰值拟合幂律分布，外推历史样本未见过的黑天鹅", en: "Models tail decay beyond historical sample maxima via POT/GPD" } },
          { left: { zh: "Euler Component Risk", en: "Euler Risk Allocation" }, right: { zh: "按边际风险贡献把总组合 ES 精确加总拆分给各个 Pod", en: "Additively attributes total portfolio ES across desks/positions" } },
          { left: { zh: "Liquidity-Adjusted VaR", en: "Liquidity-Adjusted VaR" }, right: { zh: "根据持仓占 ADV 天数拉长平仓周期并放大压力买卖价差", en: "Extends liquidation horizon & spreads for oversized illiquid bets" } }
        ],
        explanation: { zh: "Kupiec 检验频率、EVT 外推尾部、Euler 做风险分摊、L-VaR 计入清仓周期摩擦。", en: "Kupiec audits breach rates, EVT models rare tails, Euler allocates risk fairly, and L-VaR accounts for exit liquidity." }
      }
    },

    s15: {
      runningCase: {
        zh: "主线推进（Barra 因子透视与中性化）：回看最初买进 $10M 半导体股票 A 并做空 $10M 大盘 SPY 的组合——跑一遍 Barra 风险模型归因后大吃一惊：看似多空金额完全相等（Dollar Neutral），但半导体股的市场 Beta = 1.65 且极度暴露在「高动量 + 科技行业」上，导致 78% 的波动率居然来自风格 Beta 而非选股 Alpha！立刻用正交投影对因子中性化，把残差波动率（Specific Risk）占比提到 85%+。",
        en: "Running Case (Barra Factor X-Ray): Running a Barra equity risk model on your $10M Semi Long / $10M SPY Short reveals a shock: despite $0 net cash, Stock A's 1.65 Beta and Momentum/Tech tilt mean 78% of your variance comes from public factor Beta rather than stock-picking Alpha! Orthogonal factor projection strips those exposures so >85% of risk is pure idiosyncratic alpha."
      },
      mathBlock: {
        label: { zh: "Barra 多因子协方差降维与正交投影中性化", en: "Barra Low-Rank Covariance & Orthogonal Neutralization" },
        expr: "Σ = X · F · Xᵀ + Δ    |    α_neutral = (I − X·(Xᵀ·X)⁻¹·Xᵀ) · α",
        boundary: {
          zh: "边界条件：截面回归构造因子之前，必须对财报极值先做 Winsorize 缩尾（防 P/E=50,000 拽偏斜率）再标准化；使用统计 PCA 因子时必须严格按历史滚动窗口拟合（防未来截面泄露）。同时确保 Alpha 优化器与风控系统对齐同一套因子集（Factor Alignment Problem）。",
          en: "Boundary: Always winsorize extreme accounting ratios before cross-sectional regression, and fit PCA factors strictly on rolling historical windows! Also align your alpha model and risk model factor sets to avoid the Factor Alignment Problem."
        }
      },
      comparisonTable: {
        headers: { zh: ["模型流派", "因子 X 如何得到", "优点与局限"], en: ["Factor Approach", "How Loadings X Are Built", "Pros & Limitations"] },
        rows: [
          { zh: ["基本面模型 (Barra)", "预设市值/PB/动量/GICS 行业特征", "解释性极强、稳定性高；对未命名新抱团主题反应慢"], en: ["Fundamental (Barra)", "Pre-defined Size/Value/Mom/Industry scores", "Intuitive & stable; lags novel market themes (e.g. AI)"] },
          { zh: ["统计因子模型 (PCA)", "对历史收益协方差矩阵做 SVD/PCA", "自动捕获隐含板块共振；特征向量随窗口抖动难命名"], en: ["Statistical (PCA)", "SVD/PCA on historical return matrix", "Catches emerging co-movements; noisy shifting eigenvectors"] },
          { zh: ["Fama-French / Carhart", "按特征排序构造多空因子组合做时序回归", "学术资产定价经典基准；高换手实盘精度不如 Barra"], en: ["Fama-French / Carhart", "Sorted long-short factor portfolios + time-series OLS", "Academic benchmark; coarser than daily Barra WLS"] }
        ],
        caption: { zh: "表 15：多因子风险与定价模型的三大工业及学术流派。", en: "Table 15: Fundamental, statistical, and academic factor model architectures." }
      },
      cloze: {
        promptBefore: { zh: "即使一个组合做到了做多与做空名义金额完全相等（Dollar Neutral），若多头集中在高 Beta 科技股而空头集中在低 Beta 公用事业股，市场下跌或风格轮动仍会造成巨亏——这叫做 ", en: "Even if a book is Dollar Neutral ($100M long / $100M short), leaning long high-beta tech vs short low-beta utilities exposes you to massive style rotation risk—known as " },
        promptAfter: { zh: " ，需要靠 Barra 因子中性化清除。", en: " , which must be stripped via factor neutralization." },
        chips: [
          { zh: "非预期隐含因子暴露 (Unintended Factor Exposure)", en: "Unintended Factor Exposure" },
          { zh: "特质残差α (Pure Idiosyncratic Alpha)", en: "Pure Idiosyncratic Alpha" },
          { zh: "自由流通市值加权", en: "Float-Adjusted Weighting" },
          { zh: "多边净额清算", en: "Multilateral Netting" }
        ],
        answerIdx: 0,
        explanation: { zh: "Pod Shop 等多空对冲基金只付高薪买「特质选股 Alpha」，决不允许基金经理靠暴露在便宜的公共 Beta/风格因子上赚波动钱。", en: "Multi-manager funds pay for idiosyncratic alpha—never unintended exposures to cheap market/style betas." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将多因子研究与验证概念精确对应", en: "Matching: Connect Factor Modeling Concepts & Diagnostics" },
        pairs: [
          { left: { zh: "The Bias Statistic", en: "The Bias Statistic" }, right: { zh: "对比组合实际波动与模型预测波动率，偏离 [0.9, 1.1] 说明有遗漏因子", en: "Realized/predicted vol ratio; outside [0.9, 1.1] flags missing factors" } },
          { left: { zh: "The Factor Zoo Crisis", en: "The Factor Zoo Crisis" }, right: { zh: "400+ 学术异象因子在多重检验校正 (t>3) 与微盘扣费后过半失效", en: "Why >50% of 400+ published anomalies vanish past t>3 & real TC" } },
          { left: { zh: "Winsorization (3×MAD)", en: "Winsorization (3×MAD)" }, right: { zh: "截面上先截断极端异常财务比率，再做 Z-Score 标准化防止 OLS 偏斜", en: "Clipping extreme accounting outliers before cross-sectional OLS" } },
          { left: { zh: "Factor Alignment Problem", en: "Factor Alignment Problem" }, right: { zh: "Alpha 与风控所含因子集不一致，导致优化器把风险藏进风控盲区", en: "Mismatch between alpha and risk factors letting optimizers hide risk" } }
        ],
        explanation: { zh: "Bias Stat 检模型准度、Factor Zoo 警示过拟合、Winsorize 防极端值、Factor Alignment 统一研究与风控底座。", en: "Bias stat validates risk, Factor Zoo warns on data-mining, winsorizing curbs outliers, and factor alignment prevents blind spots." }
      }
    },

    s16: {
      runningCase: {
        zh: "主线终局（组织架构与你的位置）：这笔 $10M 交易背后是整台量化机器的协同：研究员（QR）发现半导体供应链 Alpha 因子，量化开发（QD）用双时态数据管线与零偏差 C++/Python 引擎把调度算法、Barra 中性化与 TCA 接进实盘，交易员（QT）在盘中盯住 Markout 与紧急止损，风控（Risk Quant）死守 5% Pod 回撤红线——最终净利润按合约比例分给团队。",
        en: "Running Case (End-to-End Team Synergy): Behind this $10M trade stands the quant machine: a QR discovered the supply-chain alpha; a QD engineered the bi-temporal data pipe, zero-skew execution engine, and Barra risk integration; a QT monitors live Markouts; and a Risk Quant guards the Pod's 5% drawdown stop-out."
      },
      mathBlock: {
        label: { zh: "信息比率基本定律（Grinold-Kahn）与多 Pod 杠杆原理", en: "Fundamental Law of Active Management & Pod Leverage" },
        expr: "IR ≈ IC · √Breadth    |    Combined_Sharpe_of_K_Uncorrelated_Pods = √K · Sharpe_single_pod",
        boundary: {
          zh: "边界条件：多经理 Pod Shop 之所以敢加 5–10 倍杠杆，前提是旗下几十个 Pod 之间真正相互独立（ρ ≈ 0）。一旦全市场同时挤进相同的动量/流动性拥挤因子（如 2007 年 8 月 Quant Quake），原本看似无关的 Pod 相关性瞬间趋向 1，平台不得不在几天内被迫统一强平去杠杆！",
          en: "Boundary: Stacking K uncorrelated Pods scales Sharpe by √K and unlocks 5x–10x Prime Broker leverage—ONLY while Pod correlations stay near zero. In crowded-factor deleveraging (like Aug 2007 Quant Quake), Pod correlations jump toward 1 simultaneously."
        }
      },
      comparisonTable: {
        headers: { zh: ["机构类型", "资金来源与费率", "对 Senior SWE 最核心要求"], en: ["Firm Archetype", "Capital & Fee Model", "What They Pay Senior SWEs For"] },
        rows: [
          { zh: ["自营高频做市商 (Jane Street/HRT/Optiver)", "纯自有资本，无外部 LP 客户", "微秒/纳秒级 C++/Rust/FPGA、确定性状态机与硬件调优"], en: ["Prop / HFT Market Makers", "Pure firm equity, zero external LPs", "µs/ns C++/Rust/FPGA engines, deterministic state machines"] },
          { zh: ["多经理 Pod 平台 (Citadel/Millennium)", "机构 LP 资金（常见 Pass-Through 转嫁费用）", "海量 PIT 数据湖、多因子风控平台与零偏差回测-实盘内核"], en: ["Multi-Manager Pod Shops", "External LP capital + Pass-Through", "Petabyte PIT data infra, risk engines & zero-skew research-prod"] },
          { zh: ["传统长仓公募 (BlackRock/Vanguard)", "万亿级低费率零售/养老金 AUM", "大规模组合优化、基准跟踪误差控制与可靠自动化清算"], en: ["Long-Only Asset Managers", "Trillions in low-bps index/active AUM", "Scale optimization, tracking-error control & resilient ops"] },
          { zh: ["卖方投行交易台 (Goldman/JPMorgan)", "做市价差 + 机构衍生品定制费", "高速衍生品定价库（AAD/PDE/MC）与监管合规风控系统"], en: ["Sell-Side Bank Desks", "Dealer spread + bespoke OTC structuring", "Fast derivative pricing libraries (AAD/PDE) & FRTB risk"] }
        ],
        caption: { zh: "表 16：四大类量化机构的商业模式与工程技术栈坐标系。", en: "Table 16: Mapping business models to Senior SWE technical leverage across quant firms." }
      },
      cloze: {
        promptBefore: { zh: "量化研发工程师（QD）在团队中最核心的工程价值之一，是确保研究员的离线历史回测与实盘交易系统共享同一套数据清洗、成本与执行逻辑，彻底消除 ", en: "A Quant Developer's highest-leverage mission is ensuring offline backtests and live production share identical data/cost/execution logic—eliminating " },
        promptAfter: { zh: " 导致回测暴赚而实盘莫名失血的隐形故障。", en: " that makes profitable backtests bleed quietly in live markets." },
        chips: [
          { zh: "研究-实盘逻辑偏差 (Research-Production Skew)", en: "Research-Production Skew" },
          { zh: "高水位线费用 (High-Water Mark)", en: "High-Water Mark" },
          { zh: "交割失败惩罚 (Buy-In Penalty)", en: "Buy-In Penalty" },
          { zh: "逆向抛补平价 (Reverse CIP)", en: "Reverse CIP" }
        ],
        answerIdx: 0,
        explanation: { zh: "保持研究原型与实盘系统零偏差（Research-Production Parity）是防止模型在实盘隐蔽失效的第一道工程防线。", en: "Eliminating Research-Production Skew via shared C++/Rust cores or identical event-sourced replay prevents silent live alpha leaks." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将量化四大核心岗位与他们日常主导的职责配对", en: "Matching: Connect Quant Roles to Their Primary Ownership" },
        pairs: [
          { left: { zh: "Quant Researcher (QR)", en: "Quant Researcher (QR)" }, right: { zh: "从数据与统计建模中挖掘 Alpha 信号或推导衍生品定价公式", en: "Discovers statistical alpha signals or derives pricing models" } },
          { left: { zh: "Quant Developer (QD)", en: "Quant Developer (QD)" }, right: { zh: "打造低延迟执行引擎、PIT 数据基建与零偏差回测核心库", en: "Builds low-latency execution, PIT data infra & zero-skew backtesters" } },
          { left: { zh: "Quant Trader (QT)", en: "Quant Trader (QT)" }, right: { zh: "盘中盯盘监控异常 Markout、调控做市参数与突发流动性应急", en: "Monitors intraday live books, Markouts, skew params & incidents" } },
          { left: { zh: "Risk Quant", en: "Risk Quant" }, right: { zh: "独立计量因子暴露、ES 尾部压力测试与强制执行回撤熔断", en: "Independently measures factor bets, ES stress tests & stop-outs" } }
        ],
        explanation: { zh: "QR 产模型、QD 筑工程底座、QT 掌盘中调度、Risk Quant 守住生存底线。", en: "QR discovers edge, QD engineers reliability & speed, QT steers live risk/execution, and Risk Quant enforces survival bounds." }
      }
    }
  },

  capstoneModule: {
    id: "capstone",
    title: { zh: "动手设计：量化系统的 Data / Execution / Risk 三层闭环", en: "Capstone Design: 3-Layer Data / Execution / Risk Quant Stack" },
    subtitle: {
      zh: "仿照 KnowPi 实战设计章：把全部 16 讲知识串成一条从盘前数据到盘后清算的三层工业闭环",
      en: "Synthesize all 16 stages into an end-to-end 3-layer architecture for our $10M multi-strategy trade"
    },
    intro: {
      zh: "前面 16 讲把股票、利率、外汇、衍生品定价、订单簿微观结构、TCA、执行调度、组合优化和因子风控拆开讲透了。现在轮到你站在系统总架构师的高度，为我们的贯穿主线任务「$10M 多空半导体基金 + 期权保护」设计一套可落地的三层量化系统闭环：Data & Research Layer（数据与研究层）· Execution & Microstructure Layer（执行与微观层）· Portfolio, Risk & Clearing Layer（组合、风控与清算层）。",
      en: "Across 16 stages we dissected asset plumbing, pricing models, LOB microstructure, TCA, execution, portfolio optimization, and factor risk. Now wear your Senior Systems Architect hat and assemble all 3 layers for our running $10M Long-Short Semi + Put Protection trade: Data & Research · Execution & Microstructure · Portfolio, Risk & Clearing."
    },
    layersTable: {
      headers: { zh: ["系统分层", "核心架构组件", "防线上必加的硬性约束 / 监控指标"], en: ["System Layer", "Core Architectural Components", "Mandatory Invariants & Telemetry"] },
      rows: [
        {
          zh: ["1. Data & Research 层", "不可变 SecurityID + 双时态 Golden Source + 公司行为总收益调整", "查询强制 `valid_at <= T AND known_at <= T`；隔离连续末笔与 Official Close"],
          en: ["1. Data & Research", "Immutable SecurityID + Bi-Temporal Golden Source + Corporate Actions", "Enforce `valid_at <= T AND known_at <= T`; separate Official Close vs noisy prints"]
        },
        {
          zh: ["2. Execution & LOB 层", "L3 订单簿状态机 + 耦合组合调度器 + 暗池/明池 SOR + 反捕食抖动", "实时跟踪 Microprice 与 Markouts (+100ms/+1s/+10s)；计算含未成交在内的 IS 缺口"],
          en: ["2. Execution & LOB", "L3 Book Builder + Coupled List Scheduler + Dark/Lit SOR + Jitter", "Monitor Microprice & Markouts (+100ms/+1s/+10s); score full Implementation Shortfall"]
        },
        {
          zh: ["3. Portfolio, Risk & Clearing 层", "Ledoit-Wolf / Barra 因子中性化 QP + 期权 Greeks 归因 + PB/CCP T+1 清算", "Bias Stat ∈ [0.9, 1.1]；监控 97.5% ES 与 FHS；保证做空 Locate 与 T+1 DvP 对账一致"],
          en: ["3. Portfolio, Risk & Clearing", "Shrinkage / Barra Neutral QP + Greeks Attribution + PB/CCP T+1 DvP", "Bias Stat ∈ [0.9, 1.1]; enforce 97.5% ES + FHS; reconcile locates & T+1 DvP settlement"]
        }
      ],
      caption: { zh: "表 17：Senior Software Engineer 视角下的机构级三层量化系统全景架构。", en: "Table 17: Three-layer institutional quant architecture mapping DDIA rigor to market physics." }
    },
    designPrompt: {
      title: { zh: "设计演练：当「$10M 多空半导体策略 + 看跌期权保护」遇上突发财报与流动性骤降", en: "Design Drill: Handling an Earnings Surprise & Liquidity Crunch on Your $10M Book" },
      prompt: {
        zh: "假设明天盘前某半导体龙头突发业绩爆雷，VIX 隐含波动率翻倍、做空篮子借券费突然变成 Special（35% 年化）且遭遇部分 Recall。请先在心中梳理数据输入、执行降冲与风控/清算响应的闭环路径，再对照下方参考闭环并完成最后三道综合校验题！",
        en: "Scenario: Overnight earnings shock doubles implied vol, turns a short leg Special (35% fee + partial Recall), and widens spreads 4x. Trace the data → execution → risk/clearing response loop before checking the Reference Loop and final drills below."
      },
      referenceLoop: {
        zh: "参考闭环：双时态数据更新财报与 Special 借券率 → 优化器在 TC 与 Borrow 惩罚下生成减仓/替换清单 → 执行器切为自适应低泄漏暗池+随机抖动算法（避开盲目市价扫单）→ 期权账簿按 Vanna/Gamma 重算 Delta 并用带宽调仓 → 风险引擎按 FHS + 97.5% ES 重算保证金余量 → 盘后经 CCP 多边轧差完成 T+1 DvP 交割与 Markout/IS 复盘归因。",
        en: "Reference Loop: Bi-temporal ingest flags new earnings & 35% borrow rate → TC/Borrow-aware QP outputs net unwind list → Adaptive SOR hides in dark midpoint with anti-gaming jitter → Options desk updates Vanna/Gamma Delta bands → Risk recalculates FHS 97.5% ES & margin buffer → CCP multilateral netting settles T+1 DvP and logs full IS + Markout attribution."
      }
    },
    orderDrill: {
      id: "cap-order",
      title: { zh: "闭环排序：将完整量化系统在单个交易日内的端到端运转链条按因果先后排序", en: "Ordering: Connect the full daily end-to-end quant trading loop" },
      items: [
        { zh: "1. 盘前 Data 层：拉取双时态隔夜行情、公司行为、借券 Locate 清单与收缩风险矩阵 Σ", en: "1. Pre-market Data: Ingest bi-temporal prices, corp actions, Locate list & shrunk Σ" },
        { zh: "2. 盘前 Portfolio 层：运行 Barra 因子中性化 + TC 感知优化器生成耦合目标交易清单", en: "2. Pre-market Portfolio: Solve Barra-neutral TC-aware QP for coupled target trade list" },
        { zh: "3. 盘中 Execution 层：消费 L3 事件流更新 Microprice，靠防捕食随机调度与暗池完成下单", en: "3. Intraday Execution: Rebuild L3 book, track Microprice & execute via jittered SOR/dark pools" },
        { zh: "4. 盘后 Risk & Clearing 层：做 Greeks/IS/Markout 归因、跑 97.5% ES 检查并与 CCP/PB 完成 T+1 DvP 对账", en: "4. Post-trade Risk & Clear: Run PnL/IS/Markout attribution, 97.5% ES audit & CCP T+1 DvP" }
      ],
      explanation: { zh: "这四步完整串联起了 QuantMemo Route 03 的四大篇章：数据基石 → 组合优化 → 微观执行 → 归因清算。", en: "These four phases unify all 16 stages: Data Foundations → Portfolio Sizing → Microstructure Execution → Risk & Clearing." }
    },
    matchDrill: {
      id: "cap-match",
      title: { zh: "故障诊断配对：当实盘出现以下神秘亏损或报警时，定位最先排查的系统层与模块", en: "Fault Diagnosis: Match Live Production Incidents to Their Root Module" },
      pairs: [
        { left: { zh: "历史回测单日暴跌 75%，实盘却风平浪静", en: "Backtest shows -75% crash on a calm real day" }, right: { zh: "Data 层：漏掉拆股 Corporate Action 或混用未复权价", en: "Data Layer: Missing split corporate action adjustment" } },
        { left: { zh: "净敞口看似 $0，大盘科技暴跌时却同方向双杀", en: "$0 net dollar book bleeds heavily in tech selloff" }, right: { zh: "Factor 层：只做了 Dollar Neutral 未做 Barra 风格/Beta 中性化", en: "Factor Layer: Dollar-neutral only, unhedged Barra Beta/Style" } },
        { left: { zh: "算法每次整点发单前 200ms 卖一价就突然上跳", en: "Ask ticks up 200ms before every scheduled slice" }, right: { zh: "Execution 层：固定周期暴露指纹导致信息泄漏被抢跑", en: "Execution Layer: Periodic cadence leaking info to HFT predators" } },
        { left: { zh: "99% VaR 每天都稳稳达标，一次小黑天鹅却赔穿三个月利润", en: "99% VaR passes daily yet one tail event wipes 3 months" }, right: { zh: "Risk 层：VaR 盲视尾部深度且期权账簿忽视 Gamma/Vanna", en: "Risk Layer: VaR blind to tail depth & linear model missed Gamma" } }
      ],
      explanation: { zh: "做过 SRE/后端排查的工程师一旦掌握金融领域物理规则，定位量化故障就像看线上分布式监控一样清晰！", en: "Once you know the market physics, diagnosing quant failures feels just like debugging production distributed systems!" }
    },
    finalMcq: {
      id: "cap-mcq",
      question: {
        zh: "架构综合决策：作为负责从零搭建多策略量化平台的 Senior Quant Developer，以下哪项架构原则能同时避免「前视未来偏差」「回测-实盘偏差」与「多空净值瞬间爆仓」？",
        en: "Capstone Architecture Check: Which engineering architecture simultaneously prevents look-ahead bias, research-production skew, and hidden factor blowups?"
      },
      options: {
        zh: [
          "研究用最新版覆盖式数据库+Python估算固定1bp滑点，实盘用另一套C++代码直接按市价全扫",
          "双时态 PIT 数据仓库 + 研究/实盘共享确定性特征与成本核心库 + Barra 因子中性化及 97.5% ES 硬限额",
          "直接把 500 只股票历史收盘价丢给无约束 Markowitz Σ⁻¹μ，靠全凯利放大倍数追求最高年化收益",
          "把全天买卖单都写成固定 60.0 秒一次的公开限价单，并拿 99% 正态分布 VaR 作为唯一风控指标"
        ],
        en: [
          "Mutable overwrite DB + Python fixed 1bp backtester rewritten into separate C++ live market-sweep code",
          "Bi-temporal PIT data + shared deterministic research/live core + Barra factor neutralization & 97.5% ES limits",
          "Feed 500 raw stock closes into unconstrained Markowitz Σ⁻¹μ with Full-Kelly leverage",
          "Send fixed 60.0s lit TWAP slices governed solely by Gaussian 99% VaR"
        ]
      },
      answer: 1,
      explanation: {
        zh: "双时态 PIT 锁死前视偏差，共享核心库消除 Research-Prod Skew，Barra 中性化+收缩+ES 守住高杠杆基金的生存底线——这正是高级软件工程师在量化领域最硬核的架构护城河。",
        en: "Bi-temporal PIT prevents look-ahead, shared deterministic cores eliminate research-prod skew, and Barra neutralization + shrinkage + ES protect survival."
      }
    }
  },

  sources: [
    {
      title: { zh: "QuantMemo — Route 03: Switching From Software or Science (核心大纲原源)", en: "QuantMemo — Route 03: Switching From Software or Science (Primary Syllabus)" },
      desc: { zh: "包含 16 个阶段、512 篇知识条目与 94 个 Start Here 核心检查点的完整软件/理科背景转量化学习路线图。", en: "Original 16-stage, 512-article roadmap with 94 'Start here' checkpoints bridging software/STEM to quantitative finance." },
      url: "https://quantmemo.com/learn/roadmaps/switch",
      tag: "Primary Roadmap"
    },
    {
      title: { zh: "KnowPi 费曼原点 — 互动微课与练习教学架构参考", en: "KnowPi Lessons — Micro-Loop Pedagogy & Interactive Exercise Blueprint" },
      desc: { zh: "参考了 KnowPi 课程的「课前热身 → 具体案例贯穿 → 公式与边界明示 → 对比表 → 填空/排序/配对/设计闭环」教学流与双模式阅读体验。", en: "Inspired the 2-mode reader, per-block audio & source toggles, running concrete task, epistemic boundaries, and 5 exercise formats." },
      url: "https://knowpi.cn",
      tag: "Pedagogy & UX"
    },
    {
      title: { zh: "Designing Data-Intensive Applications (DDIA 2nd Edition) · 本站姊妹课程", en: "Designing Data-Intensive Applications (DDIA 2e) · Companion Track" },
      desc: { zh: "将 DDIA 中的日志流（L3/CDC）、双时态真源、2PC/DvP 原子性与尾延迟（p99/ES）思想直接映射到量化工程实战。", en: "Bridges DDIA distributed systems concepts (WAL/CDC, Bi-temporal Golden Source, DvP, Tail Latency) directly into quant engineering." },
      url: "ddia.html",
      tag: "Companion Course"
    },
    {
      title: { zh: "John C. Hull — Options, Futures, and Other Derivatives", en: "John C. Hull — Options, Futures, and Other Derivatives" },
      desc: { zh: "衍生品定价、互换、Black-Scholes PDE、Greeks 动态对冲与利率期限结构模型的标准参考教材（Stages 02, 06–08）。", en: "Canonical reference for derivatives, swaps, Black-Scholes, Greeks, and interest rate term structure models (Stages 02, 06–08)." },
      url: "https://quantmemo.com/learn/roadmaps/switch",
      tag: "Derivatives Classic"
    },
    {
      title: { zh: "Cartea, Jaimungal & Penalva — Algorithmic and High-Frequency Trading", en: "Cartea, Jaimungal & Penalva — Algorithmic and High-Frequency Trading" },
      desc: { zh: "深入订单簿随机过程、Avellaneda-Stoikov 做市最优控制与 Almgren-Chriss/Obizhaeva-Wang 执行模型的权威专著（Stages 09–12）。", en: "Authoritative mathematical treatment of LOB dynamics, optimal market making, and execution scheduling (Stages 09–12)." },
      url: "https://quantmemo.com/learn/roadmaps/switch",
      tag: "Microstructure"
    },
    {
      title: { zh: "Grinold & Kahn / Marcos López de Prado — 组合管理与金融机器学习", en: "Grinold & Kahn / Marcos López de Prado — Active Portfolio Management & AFML" },
      desc: { zh: "覆盖信息比率基本定律（IR ≈ IC·√Breadth）、Barra 多因子模型、HRP 层次风险平价与回测防过拟合（Stages 13–15）。", en: "Covers the Fundamental Law of Active Management, Barra factor risk, HRP, and rigorous backtest validation (Stages 13–15)." },
      url: "https://quantmemo.com/learn/roadmaps/switch",
      tag: "Portfolio & Factors"
    }
  ]
};
