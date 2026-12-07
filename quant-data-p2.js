/* ============================================================
   QuantMemo Route 03: Switching From Software or Science (Part 2: Stages 09-16 + Glossary)
   Bilingual (ZH / EN) · Senior Software Engineer Mental Models
   ============================================================ */

window.QUANT_DATA_P2 = {
  stages: [
    /* ===================== STAGE 09: ORDER BOOKS & MECHANICS ===================== */
    {
      id: "s09",
      num: 9,
      phase: "phase3",
      diagramKey: "s09",
      title: { zh: "限价订单簿与撮合机制", en: "Order Books & Mechanics" },
      subtitle: {
        zh: "撮合引擎内部数据结构、L1/L2/L3 行情重建、挂单队列成交概率与微观中间价（Microprice）",
        en: "Matching engine mechanics, L1/L2/L3 book reconstruction, queue fill probability, and Microprice"
      },
      thesis: {
        zh: "交易所撮合引擎本质上是一个确定性单线程事件循环，维护价格优先 + 时间 FIFO 优先队列；订单流具有极强自相关性，队列位置决定了挂单能否成交以及是否会遭到逆向选择。",
        en: "An exchange matching engine is a deterministic single-threaded event loop over price-time FIFO priority queues. Because order flow is heavily autocorrelated, queue position dictates both fill probability and adverse selection."
      },
      sweAnalogy: {
        headline: {
          zh: "撮合引擎 = 价格红黑树 + 价位 FIFO 双向链表；L3 行情 = 交易所 WAL 事件日志",
          en: "Matching Engine = Price Map + FIFO Deque; L3 Feed = Exchange Event Sourcing WAL"
        },
        body: {
          zh: "这是软件工程师最能发挥主场优势的领域！每档价格是一个 FIFO 队列（或按规模 Pro-Rata 分配），买卖盘之间用数组/B-Tree 索引最佳买一/卖一。L1 只给最优价，L2 只给各档聚合深度，而 L3（Market-By-Order）就像 DDIA 的 Write-Ahead Log（Add / Modify / Cancel / Execute 事件流），让你完整重放队列里每一笔订单在前方排了多少队。",
          en: "This is pure systems engineering: a Limit Order Book is two sorted price maps (Bids descending, Asks ascending) pointing to FIFO doubly-linked lists of orders. L3 Market-By-Order feeds are literally an Event Sourcing WAL (Add, Cancel, Execute) letting your engine track exact queue position ahead of your resting order."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 12（单线程有序事件流 / WAL 日志物化状态机）",
          en: "Maps to DDIA Ch 12 (Single-Partition Ordered Event Log / Deterministic State Machine)"
        }
      },
      diagramTitle: {
        zh: "限价订单簿（LOB）数据结构、L3 事件流与 Microprice 失衡偏移图解",
        en: "Limit Order Book (LOB) Data Structures, L3 Event Alphabet & Microprice Skew"
      },
      diagramCaption: {
        zh: "左侧展示撮合引擎内部买盘/卖盘价位树及每档内的 FIFO 队列（队头优先成交，改大数量会丢掉时间优先权）；右上展示 L3 增量事件重建订单簿的过程；右下展示当买一挂单远厚于卖一时，微观中间价（Microprice）向卖一方向偏斜的信号含义。",
        en: "Left: Sorted Bid/Ask price levels with FIFO order queues (increasing size resets time priority!). Top-right: Rebuilding LOB state from L3 Add/Cancel/Execute messages. Bottom-right: Imbalance-weighted Microprice shifting toward the thinner Ask."
      },
      concepts: [
        {
          label: "MATCHING ENGINE & QUEUE",
          title: { zh: "价格-时间优先（FIFO）与 Pro-Rata 撮合", en: "Price-Time FIFO vs Pro-Rata Matching" },
          desc: {
            zh: "股票市场普遍采用「价格优先、时间优先」：同一价位先到先得，想插队只能加价。部分利率/期权期货（如 SOFR 期货）采用 Pro-Rata（按挂单量比例瓜分成交），导致交易员故意挂超大虚单来抢份额。",
            en: "Equities use Price-Time FIFO (earlier resting orders fill first; size increases lose queue rank). STIR futures/options often use Pro-Rata matching—incentivizing oversized 'ghost' quotes to game allocation shares."
          },
          sweNote: {
            zh: "数据结构：每笔订单 `O(1)` 撤单靠 `HashMap<OrderId, Node*>` 直接索引双向链表节点 + 价位指针。",
            en: "Data structure: `HashMap<OrderId, Node*>` + intrusive doubly-linked list enables O(1) cancel/modify in C++."
          }
        },
        {
          label: "L1 / L2 / L3 & REBUILD",
          title: { zh: "L1 / L2 / L3 行情分级与状态重建", en: "L1, L2, L3 Feeds & Book Rebuilding" },
          desc: {
            zh: "L1 只播最优买卖一档（Top of Book）；L2（Market-By-Price）播前 N 档聚合挂单量；L3（Market-By-Order）播每一笔独立订单 ID 的生老病死，高频模型必须消费 L3 来精确估算自家挂单在队列里的位置。",
            en: "L1 streams top-of-book; L2 streams aggregated depth per price level; L3 streams every individual OrderId lifecycle (Add/Cancel/Execute), which is essential for estimating exact queue position."
          },
          sweNote: {
            zh: "工程坑：交易所 UDP 组播会丢包，重建器必须处理 Sequence Gap，并向快照重传服务器（TCP Replay）拉取基准快照对齐。",
            en: "Systems detail: UDP multicast drops happen—your book builder must detect sequence gaps and replay snapshots cleanly."
          }
        },
        {
          label: "MICROPRICE & IMBALANCE",
          title: { zh: "订单簿失衡与微观中间价（Microprice）", en: "Book Imbalance & The Microprice" },
          desc: {
            zh: "简单中间价 `(Bid + Ask)/2` 忽略了挂单厚度。如果买一挂着 5,000 股而卖一只有 100 股，下一跳大概率向上吃穿卖一！Microprice 按对面盘厚度加权（或基于马尔可夫链拟合），是比 Mid 更准的无偏短期公允价。",
            en: "Simple mid `(Bid + Ask)/2` ignores size. If Bid holds 5,000 shares vs 100 on Ask, price is far likelier to tick up. Volume-weighted Microprice (and Stoikov Markov Microprice) predicts short-term fair value much better."
          },
          sweNote: {
            zh: "公式：加权 Microprice = (P_bid · Q_ask + P_ask · Q_bid) / (Q_bid + Q_ask) —— 注意分子是交叉乘对方挂单量！",
            en: "Formula: Microprice = (Bid·Q_ask + Ask·Q_bid) / (Q_bid + Q_ask)—note cross-weighting by opposite queue size!"
          }
        },
        {
          label: "FILL PROBABILITY & TOXICITY",
          title: { zh: "挂单成交概率与逆向选择（Adverse Selection）", en: "Fill Probability & Adverse Selection" },
          desc: {
            zh: "排在买一队尾挂限价买单时，如果马上就能成交，往往是因为有知情大单正在砸盘（成交即浮亏）；反之如果价格立刻涨飞了，你的买单根本轮不到成交！这就是为什么被动挂单的真实收益远低于静态回测。",
            en: "A resting limit buy at the back of the queue fills primarily when aggressive sellers sweep the whole level—meaning price is about to drop right after you fill! Naive backtests overstate limit-order PnL massively."
          },
          sweNote: {
            zh: "回测建模：模拟限价单成交时，必须对每档建立排队位置计数器，不能碰到价格就算成交。",
            en: "Sim rule: track exact queue ahead (`qty_ahead`); touching bid price alone NEVER guarantees a fill."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "把撮合引擎模拟写成「触价即成交（Touch-to-Fill）」", en: "Assuming Limit Orders Fill Whenever Market Touches Their Price" },
          desc: {
            zh: "如果你的策略在 $100.00 挂买单，而市场上 $100.00 仅成交了 100 股且你前面排了 5,000 股，你在实盘根本一分钱都没成交。只有当市场穿透到 $99.99 或把 $100.00 队列吃空，你的单子才能保证完全成交。",
            en: "If you rest at $100.00 behind 5,000 shares and only 100 shares print at $100.00, you get zero fills in live trading. Only trade-throughs ($99.99) or modeled queue exhaustion guarantee fills."
          }
        },
        {
          title: { zh: "混淆「大 Tick 股票」与「小 Tick 股票」的微观行为", en: "Applying One LOB Strategy Across Large-Tick and Small-Tick Stocks" },
          desc: {
            zh: "在 $0.01 最小变动占股价比例很大的大 Tick 股票（如 $15 银行股），队列极厚、价差永远锁死在 1 个 Tick，竞争核心是排队速度；在 $800 高价小 Tick 股票，队列极薄、价差好几个 Tick，核心是快速改价（Cancel/Replace）防被吃。",
            en: "Large-tick stocks ($15 names) have spread pinned at 1¢ and deep queues—making queue priority king. Small-tick stocks ($800 names) have multi-tick spreads and sparse queues—making fast cancel/requoting king."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：向一位数据库工程师解释「为什么在限价订单簿上把自己的买单从 100 股改大到 200 股会害惨自己」，以及为什么「能成交的限价单往往让你瞬间亏钱」？",
          en: "Feynman Check: Explain to a systems engineer why modifying a resting limit order's size UP from 100 to 200 shares hurts your fill quality, and why getting filled on a passive order often feels like bad news."
        },
        guide: {
          zh: "参考表达：在 FIFO 撮合队列里，减小挂单量保留你原本的排队名次，但增加挂单量等价于先撤单再重新插到队尾（丢光了之前好不容易排到的前排位置）。此外，当你排在队尾好不容易买到股票时，往往是因为市场出现了一股凶猛的卖方大单把你前面所有买单都吃穿了——这意味着价格大概率正往下砸，买到手瞬间就浮亏（逆向选择），而真正要大涨时人家在前面就把买单抢光了根本轮不到你。",
          en: "Reference: In a FIFO queue, reducing order size keeps your rank, whereas increasing size acts as a cancel-and-replace that boots your entire order to the back of the line. Furthermore, passive orders at the back fill selectively when aggressive informed flow sweeps the entire level (Adverse Selection): when the market rallies, you get left behind unfilled; when it crashes, you get filled right before prices drop further."
        }
      },
      topics: [
        { id: "s09-01", en: "How a Matching Engine Works", zh: "交易所撮合引擎内部工作原理", tier: "Advanced", startHere: true, gloss: { zh: "基于价格优先/时间 FIFO 队列对限价单与市价单做确定性状态转移的核心内核。", en: "Deterministic event loop matching incoming orders against sorted Bid/Ask price-time priority queues." } },
        { id: "s09-02", en: "Modelling Fill Probability for a Resting Order", zh: "静态挂单成交概率建模", tier: "Advanced", startHere: true, gloss: { zh: "结合当前排队位置、撤单率与订单流到达强度估算限价单在价格移走前的成交率。", en: "Estimating resting order fill odds from queue rank, cancel rates, and arrival intensities." } },
        { id: "s09-03", en: "The Microprice", zh: "微观中间价（Microprice）", tier: "Advanced", startHere: true, gloss: { zh: "利用买一/卖一挂单量不平衡与价差动态加权出的无偏短期公允价格估计。", en: "Imbalance-adjusted fair price estimate correcting naive mid-price for queue asymmetry." } },
        { id: "s09-04", en: "Add, Cancel And Execute: The Event Alphabet", zh: "新增、撤单与成交：L3 订单簿事件字母表", tier: "Foundational", startHere: false },
        { id: "s09-05", en: "Level 1, Level 2 and Level 3 Market Data", zh: "L1、L2 与 L3 市场深度行情分级", tier: "Foundational", startHere: false },
        { id: "s09-06", en: "Stop And Stop-Limit Orders", zh: "止损单（Stop）与止损限价单（Stop-Limit）", tier: "Foundational", startHere: false },
        { id: "s09-07", en: "Time In Force: Day, GTC, IOC And FOK", zh: "订单有效时间指令：Day、GTC、IOC 与 FOK", tier: "Foundational", startHere: false },
        { id: "s09-08", en: "Book Resilience And Replenishment", zh: "订单簿弹性与大单扫盘后的深度恢复", tier: "Core", startHere: false },
        { id: "s09-09", en: "Depth At Touch And The Shape Of The Book", zh: "买一/卖一深度与盘口形态特征", tier: "Core", startHere: false },
        { id: "s09-10", en: "Detecting Hidden Liquidity", zh: "冰山单与隐藏流动性探测", tier: "Core", startHere: false },
        { id: "s09-11", en: "Large-Tick Versus Small-Tick Stocks", zh: "大 Tick 股 vs 小 Tick 股微观结构差异", tier: "Core", startHere: false },
        { id: "s09-12", en: "Order Arrival And Cancellation Intensities", zh: "订单到达率与撤单强度建模", tier: "Core", startHere: false },
        { id: "s09-13", en: "Order Book Features For Machine Learning", zh: "机器学习的订单簿微结构特征工程", tier: "Core", startHere: false },
        { id: "s09-14", en: "Pegged, Midpoint-Peg And Discretionary Orders", zh: "盯住盘口单、中间价盯住单与自由裁量单", tier: "Core", startHere: false },
        { id: "s09-15", en: "Pro-Rata And Size-Pro-Rata Matching", zh: "按比例（Pro-Rata）与规模优先撮合机制", tier: "Core", startHere: false },
        { id: "s09-16", en: "Rebuilding The Book From A Message Feed", zh: "从逐笔增量消息流重建完整订单簿", tier: "Core", startHere: false },
        { id: "s09-17", en: "Why Order Flow Is So Autocorrelated", zh: "为何订单流在时间上高度自相关（大单拆单效应）", tier: "Core", startHere: false },
        { id: "s09-18", en: "Agent-Based Market Simulation", zh: "基于多智能体的市场仿真", tier: "Advanced", startHere: false },
        { id: "s09-19", en: "Market-By-Order Versus Market-By-Price Feeds", zh: "逐笔委托（MBO）vs 价位聚合（MBP）行情对比", tier: "Advanced", startHere: false },
        { id: "s09-20", en: "The Queue-Reactive Model", zh: "队列反应式订单簿模型（Queue-Reactive）", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 10: MARKET MAKING ===================== */
    {
      id: "s10",
      num: 10,
      phase: "phase3",
      diagramKey: "s10",
      title: { zh: "做市策略与库存控制", en: "Market Making" },
      subtitle: {
        zh: "买卖价差捕获 vs 逆向选择成本、Markouts 事后漂移度量、库存偏斜报价与随机控制",
        en: "Spread capture vs adverse selection, Markout curves, inventory skewing, and Avellaneda-Stoikov"
      },
      thesis: {
        zh: "做市商不是无脑双边挂单赚买卖价差的印钞机，而是以「短期库存波动 + 被知情交易者单边打穿（Toxic Flow）」为代价，靠毫秒级定价与库存偏斜（Skewing）勉强赚取正期望收益的流动性提供者。",
        en: "Market makers aren't risk-free spread collectors—they earn the bid-ask spread while absorbing inventory variance and toxic informed flow, surviving via fast requoting and inventory-skewed quotes."
      },
      sweAnalogy: {
        headline: {
          zh: "做市报价器 = 带状态反馈环（Inventory PID 控制器）的实时定价微服务",
          en: "Market Maker = Real-Time Pricing Service With an Inventory Feedback Controller"
        },
        body: {
          zh: "把做市商想象成带有限缓冲区的负载均衡器：正常库存 q = 0 时围绕公允价对称挂出 Bid/Ask 赚取价差；一旦买单成交过多导致库存积压 q > 0，控制环立刻下调保留价格 `r(s, q) = s − γ·σ²·q·(T−t)`（Inventory Skewing），让卖单更便宜好脱手、买单更低难成交。而衡量是否撞上知情大鳄的探针就是 Markouts（成交后 10ms / 1s / 10s 的价格漂移曲线）。",
          en: "A market maker acts like a stateful buffer controller: at zero inventory q=0, it quotes symmetrically around fair value; when q > 0 accumulates, the Avellaneda-Stoikov controller shifts reservation price downward `r = s − γ·σ²·q·τ` to shed inventory fast. Meanwhile, Markout curves (mid-price drift at +10ms, +1s, +10s post-fill) act as observability telemetry detecting toxic flow."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 02（尾延迟放大 / 被慢响应对手收割）与闭环流式监控",
          en: "Maps to DDIA Ch 02 (Tail Latency SLA — stale quotes get sniped in microseconds)"
        }
      },
      diagramTitle: {
        zh: "做市商库存偏斜报价控制环与成交后 Markouts 逆向选择衰减曲线",
        en: "Market Maker Inventory-Skewing Control Loop & Post-Trade Markout Curves"
      },
      diagramCaption: {
        zh: "左图展示当持有正库存 q > 0 时，做市商如何下移挂单区间，提高卖单成交率并抑制继续买入；右图展示做市商 PnL 的经典拆解：赚取一半价差（Half-Spread），但面对散户流（Uninformed）价差保值、面对知情流（Toxic）则在几百毫秒内迅速亏穿价差。",
        en: "Left: Holding positive inventory q > 0 shifts both Bid and Ask downward to attract buyers and deter sellers. Right: Markout PnL decomposes Half-Spread earned minus Post-Trade Drift (benign retail flow holds spread; toxic informed flow decays negative fast)."
      },
      concepts: [
        {
          label: "SPREAD vs ADVERSE SELECTION",
          title: { zh: "做市经济学：价差收入 vs 逆向选择（Toxic Flow）", en: "Spread Capture vs Adverse Selection" },
          desc: {
            zh: "做市商总 PnL = 赚到的买卖半价差（Half-Spread）+ 交易所做市返佣（Rebate）− 被更聪明/更快的人在价格变动前打穿的逆向选择亏损（Adverse Selection）。后者往往吃掉 70%–90% 的毛价差。",
            en: "Market Maker PnL = Half-Spread Earned + Maker Rebates − Adverse Selection (getting picked off right before price moves). Typically, adverse selection eats 70%–90% of gross spread!"
          },
          sweNote: {
            zh: "核心公式：PnL = (Execution_Price − Mid_t0) × Side + (Mid_t+Δ − Mid_t0) × Side ≈ HalfSpread − MarkoutLoss。",
            en: "Identity: Realized Spread(Δ) = Effective Half-Spread − Price Impact(Δ)."
          }
        },
        {
          label: "MARKOUTS TELEMETRY",
          title: { zh: "Markouts：用事后价格漂移诊断订单流毒性", en: "Markouts: Measuring Post-Trade Drift" },
          desc: {
            zh: "每笔被动成交发生后，追踪未来 10ms、100ms、1s、10s、60s 市场中间价相对成交时刻的方向性移动。如果某类客户每次成交后价格都朝对你不利的方向漂移，说明对方携带短期 Alpha（高毒性），必须加宽报价或降低份额。",
            en: "Track signed mid-price drift at +10ms, +100ms, +1s, +60s after each fill. Consistently negative markouts on a specific venue or OTC client signal toxic informed flow—widen spreads or fade them."
          },
          sweNote: {
            zh: "类比 SRE：Markout 曲线就是做市商的 Distributed Tracing 火焰图，一眼看穿利润漏在哪里。",
            en: "SRE analogy: Markout curves are latency/loss flamegraphs revealing exactly which counterparty bleeds alpha."
          }
        },
        {
          label: "INVENTORY SKEWING",
          title: { zh: "Avellaneda-Stoikov 库存偏斜报价", en: "Skewing Quotes to Manage Inventory" },
          desc: {
            zh: "永远不要等到库存打满限额才市价砍仓（那样白亏价差和冲击）。正确做法是随着库存累积线性/非线性下调理论参考价（Reservation Price），把去库存成本转嫁给市场对手盘。",
            en: "Don't wait for hard inventory limits and cross the spread to dump. Continuously shift your Reservation Price `r(s,q) = s − γσ²qτ` so passive fills naturally mean-revert your inventory toward zero."
          },
          sweNote: {
            zh: "代码直觉：买一、卖一价差宽度由波动率和竞争强度决定，而买卖报价的「中轴位置」由当前库存决定。",
            en: "Rule of thumb: Spread width reflects vol & toxicity; quote center skews linearly with current inventory q."
          }
        },
        {
          label: "INTERNALIZATION & LAST LOOK",
          title: { zh: "订单流内部化（Internalization）与外汇 Last Look", en: "Wholesale Internalization & FX Last Look" },
          desc: {
            zh: "像 Citadel Securities 这样的批发做市商承接零售券商订单流，因为散户单整体毒性低、彼此可内部撮合对冲，因而能给出优于交易所 NBBO 的价格改善（Price Improvement）；而场外 FX 做市商常用 Last Look 机制在接单前几十毫秒复核报价是否过时。",
            en: "Wholesale market makers pay for retail flow because uninformed flow internalizes cleanly, allowing price improvement inside NBBO. OTC FX makers historically use 'Last Look' hold windows to reject stale-quote snipers."
          },
          sweNote: {
            zh: "风控底线：做市商在宏观数据发布（如非农 CPI）前毫秒级撤光双边挂单（Quoting Pull），否则瞬间被收割。",
            en: "Safety: cancel all resting quotes milliseconds before scheduled macro releases (FOMC/CPI/NFP)."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "为了追求高成交率（Fill Ratio），盲目把报价挂得太窄", en: "Chasing High Fill Ratios by Tightening Quotes" },
          desc: {
            zh: "软件工程师常把「请求成功率 / 成交率高」当成好指标。在交易里恰好相反：如果你的做市挂单成交率奇高（比如 >60%），几乎可以确定你的报价过时太慢了，专被全市场速度最快的套利程序当肉吃（Winner's Curse）。",
            en: "In software, high hit rates are good; in market making, a suspiciously high fill ratio usually means your fair-value model is stale and fast snipers are picking you off on every price tick."
          }
        },
        {
          title: { zh: "在挂单模型里忘了把「撤单延迟（Cancel Latency）」算进风险里", en: "Ignoring Cancel-Ack Race Conditions During Market Sweeps" },
          desc: {
            zh: "行情突变动时你发出 `Cancel` 指令，但数据包在路上飞的 50 微秒里，对方的 `Aggressive Market Order` 已经先一步抵达交易所把你打穿成交了。回测必须模拟真实双向网络 RTT 延迟。",
            en: "When fair value jumps, your Cancel packet races against incoming taker orders across the wire—by the time Cancel reaches the matching engine, you've already been filled at the stale price."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释为什么「被知情交易者打穿（Adverse Selection）」是做市商最大的敌人，以及做市商为什么要不断根据库存调整报价中心（Skewing）而不是硬扛到底？",
          en: "Feynman Check: Why is Adverse Selection (rather than random volatility) the true enemy of a market maker, and why do makers skew quotes instead of holding inventory until crossing the spread?"
        },
        guide: {
          zh: "参考表达：如果市场上全是盲目随机买卖的散户，做市商买进卖出稳稳赚取买卖价差，毫无压力。但真实市场里有掌握更快行情或内幕信息的知情交易者——他们只在你报价太便宜时抢光你的卖单、在你报价太高时砸光你的买单，导致你买完就跌、卖完就涨，这叫逆向选择。因此做市商一旦发现库存偏多，不能死扛着赌市场反弹，而要主动把整个买卖报价窗口往下挪一点，既吸引别人来买走你的多余库存，又防止继续被动买入。",
          en: "Reference: With pure noise traders, a market maker effortlessly earns spread from both sides. In reality, faster/informed traders selectively hit your quotes right before prices move against you—meaning you buy right before drops and sell right before rallies (Adverse Selection). By skewing quotes away from accumulated inventory, the maker gently incentivizes mean-reverting passive fills instead of paying aggressive taker costs to flatten risk."
        }
      },
      topics: [
        { id: "s10-01", en: "Markouts: Measuring Post-Trade Drift", zh: "Markouts：度量成交后价格漂移与毒性", tier: "Core", startHere: true, gloss: { zh: "统计成交后各时间窗中间价相对成交价的损益走势，剥离价差收益与逆向选择亏损。", en: "Post-fill price trajectory over +10ms..+60s separating gross spread earned from adverse selection." } },
        { id: "s10-02", en: "P&L Attribution For A Market Maker", zh: "做市商盈亏归因拆解", tier: "Core", startHere: true, gloss: { zh: "将总 PnL 分解为已实现价差、返佣收入、库存持有损益与对冲交易成本。", en: "Splitting MM PnL into realized spread, maker rebates, inventory MTM, and hedging costs." } },
        { id: "s10-03", en: "Skewing Quotes To Manage Inventory", zh: "通过报价偏斜（Skewing）管理库存", tier: "Core", startHere: true, gloss: { zh: "随持仓增减动态平移买卖报价中枢，被动诱导市场帮自己去库存。", en: "Shifting quote center asymmetrically with inventory q to attract risk-reducing passive fills." } },
        { id: "s10-04", en: "The Economics Of Market Making", zh: "做市商业务的底层经济学", tier: "Core", startHere: true, gloss: { zh: "提供即时流动性换取价差与返佣，同时管理库存方差与有毒流损耗的平衡。", en: "Balancing immediacy spread/rebates against inventory risk and informed-flow adverse selection." } },
        { id: "s10-05", en: "Backtesting A Market Making Strategy", zh: "做市策略的高保真历史回测", tier: "Core", startHere: false },
        { id: "s10-06", en: "ETF Market Making And Create/Redeem", zh: "ETF 做市与一级市场申赎对冲", tier: "Core", startHere: false },
        { id: "s10-07", en: "Fill Ratios And Hit Rates", zh: "成交率（Fill Ratio）与命中率监控", tier: "Core", startHere: false },
        { id: "s10-08", en: "FX Market Making And Last Look", zh: "外汇做市与 Last Look 延迟复核", tier: "Core", startHere: false },
        { id: "s10-09", en: "Hedging A Market Maker's Book", zh: "做市商多资产库存账簿对冲", tier: "Core", startHere: false },
        { id: "s10-10", en: "Internalisation And Wholesale Market Makers", zh: "订单内部化与零售批发做市商", tier: "Core", startHere: false },
        { id: "s10-11", en: "Inventory Limits And Position Caps", zh: "库存上限与硬性风控熔断", tier: "Core", startHere: false },
        { id: "s10-12", en: "Market Making In Stressed Markets", zh: "极端压力行情下的做市生存法则", tier: "Core", startHere: false },
        { id: "s10-13", en: "Market Making With A Directional Signal", zh: "融入短期方向性 Alpha 信号的做市", tier: "Core", startHere: false },
        { id: "s10-14", en: "Multi-Asset Market Making And Correlated Inventory", zh: "多资产协同做市与相关性库存抵消", tier: "Core", startHere: false },
        { id: "s10-15", en: "Options Market Making", zh: "期权波动率曲面做市", tier: "Core", startHere: false },
        { id: "s10-16", en: "Quoting Around Scheduled News", zh: "宏观经济/财报新闻窗口前后报价撤退策略", tier: "Core", startHere: false },
        { id: "s10-17", en: "Rebate Capture Strategies", zh: "交易所流动性返佣（Maker-Taker）套利", tier: "Core", startHere: false },
        { id: "s10-18", en: "Segmenting Client Flow", zh: "场外客户订单流毒性分级（Flow Segmentation）", tier: "Core", startHere: false },
        { id: "s10-19", en: "The Grossman-Miller Model", zh: "Grossman-Miller 流动性供给均衡模型", tier: "Core", startHere: false },
        { id: "s10-20", en: "When To Requote", zh: "何时重挂报价：价差变动阈值 vs 排队损失权衡", tier: "Core", startHere: false },
        { id: "s10-21", en: "Stochastic Control Formulations Of Market Making", zh: "做市问题的随机最优控制（HJB / Avellaneda-Stoikov）", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 11: TRANSACTION COSTS ===================== */
    {
      id: "s11",
      num: 11,
      phase: "phase3",
      diagramKey: "s11",
      title: { zh: "交易成本分析（TCA）", en: "Transaction Costs" },
      subtitle: {
        zh: "显性与隐性成本、有效价差 vs 实现价差、永久冲击 vs 临时冲击、执行缺口（IS）",
        en: "Explicit vs implicit costs, effective/realized spread, permanent vs temporary impact, and Implementation Shortfall"
      },
      thesis: {
        zh: "券商佣金只是交易成本冰山露出水面的 10%；真正扼杀策略夏普比率的，是水面下 90% 的买卖价差、自身大单推高市场价格的冲击成本，以及拖延成交的机会成本。",
        en: "Brokerage commissions are the 10% tip of the iceberg—90% of trading drag hides beneath the surface in bid-ask spreads, your own order's market impact, delay drift, and unfilled opportunity cost."
      },
      sweAnalogy: {
        headline: {
          zh: "TCA = 交易执行层的 APM 性能剖析器；永久冲击 vs 临时冲击 = 写穿缓存 vs 瞬时拥塞",
          en: "TCA = Execution APM Profiler; Permanent vs Temporary Impact = State Mutation vs Transient Queueing"
        },
        body: {
          zh: "就像线上服务不能只看 CPU 账单而不看网络 RTT 延迟一样，量化不能只扣万分之二的佣金！你下一笔大单就像往限流服务打突发流量：临时冲击（Temporary Impact）是盘口被吃光后瞬间涨价、过会儿又弹回来的排队拥塞；永久冲击（Permanent Impact）则是市场发现有个大买家后把新均衡价永久抬高。",
          en: "Backtesting with commissions alone is like profiling an API by CPU cost while ignoring network I/O. Your large parent order hits the book with two effects: Temporary Impact (transient liquidity depletion that reverts afterward) and Permanent Impact (information leakage permanently repricing fair value)."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 02（观测指标全链路拆分：服务耗时 vs 排队延迟）",
          en: "Maps to DDIA Ch 02 (Decomposing End-to-End Latency into Service + Queueing)"
        }
      },
      diagramTitle: {
        zh: "交易执行滑点拆解与永久冲击 vs 临时冲击演化路径图",
        en: "Implementation Shortfall Decomposition: Delay, Temporary & Permanent Impact"
      },
      diagramCaption: {
        zh: "展示一笔买单从投资组合经理产生决策价（Decision Price）→ 拖延到市场到达价（Arrival Price）→ 分片执行期间因消耗盘口造成的瞬时高溢价（Temporary Impact）→ 买单结束价格部分回落但仍留下永久抬升（Permanent Impact），以及未成交部分的机会成本。",
        en: "Tracks a buy order from Decision Price → Arrival Price (Delay Cost) → Peak Impact during slicing (Temporary + Permanent) → Post-trade reversion leaving Permanent Impact, plus Opportunity Cost on unexecuted shares."
      },
      concepts: [
        {
          label: "EFFECTIVE vs REALIZED SPREAD",
          title: { zh: "有效价差、实现价差与价格冲击恒等式", en: "Effective Spread, Realized Spread & Impact" },
          desc: {
            zh: "有效价差（Effective Spread）= `2 × Side × (P_fill − Mid_t0)`，衡量买方实际付出了多少即时成本；将其拆为「未来 Δ 秒后的实现价差（Realized Spread）」加上「价格冲击（Price Impact = 2 × Side × (Mid_t+Δ − Mid_t0))」。",
            en: "Effective Spread = `2·d·(P_fill − Mid_0)` measures true execution cost vs midpoint. It splits cleanly into Realized Spread (liquidity provider's profit after horizon Δ) plus Price Impact `2·d·(Mid_Δ − Mid_0)`."
          },
          sweNote: {
            zh: "恒等式：Effective Spread ≡ Realized Spread(Δ) + Price Impact(Δ)，这是所有微观结构 TCA 报表的核心公式。",
            en: "Identity: Effective Spread ≡ Realized Spread + Price Impact."
          }
        },
        {
          label: "SQUARE-ROOT IMPACT LAW",
          title: { zh: "平方根市场冲击定律与 Pre-Trade 模型", en: "Square-Root Law & Pre-Trade Cost Models" },
          desc: {
            zh: "大量实证跨市场证明，一笔占全天成交量 V 的大单 Q，其市场冲击并非线性而是近似平方根关系：`Impact ≈ Y · σ · √(Q / V)`。因为交易量扩大 4 倍通常持续更长时间摊薄，冲击只翻 2 倍。",
            en: "Across equities, futures, and FX, meta-order price impact follows the empirical Square-Root Law: `Impact ≈ Y · σ · √(Q / V)`, where σ is daily vol and Q/V is fraction of daily volume (ADV)."
          },
          sweNote: {
            zh: "工程估算：若某股票日波动 σ = 2%、你想买占 ADV 4% 的仓位（Y≈0.6），单边冲击约 `0.6 × 200bps × √0.04 = 24 bps`！",
            en: "Quick math: σ = 200 bps, Q/V = 4%, Y ≈ 0.6 → expected impact ≈ 0.6 × 200 × 0.2 = 24 bps one-way."
          }
        },
        {
          label: "IMPLEMENTATION SHORTFALL",
          title: { zh: "Perold 执行缺口（Implementation Shortfall）", en: "Implementation Shortfall & Paper Portfolio" },
          desc: {
            zh: "将实际成交组合收益与「零成本按决策瞬间价格瞬间全额成交的纸面组合（Paper Portfolio）」对比，差值就是总执行缺口 = 显性佣金 + 延误成本 + 冲击滑点 + 未成交机会成本。",
            en: "Introduced by Perold: IS compares your actual realized portfolio against an idealized Paper Portfolio filled instantaneously at the initial Decision Price—capturing delay, spread/impact, fees, and missed fills."
          },
          sweNote: {
            zh: "为什么必须测未成交机会成本？如果只测「已成交单均价」，交易员只要在涨飞时停止下单就能刷出漂亮 TCA，结果基金彻底踏空！",
            en: "Why Opportunity Cost matters: without it, a trader can game TCA by refusing to buy whenever price rallies away!"
          }
        },
        {
          label: "VWAP BENCHMARK GAMING",
          title: { zh: "基准博弈陷阱与 TCA 统计显著性", en: "Benchmark Gaming & Statistical Significance in TCA" },
          desc: {
            zh: "很多机构拿成交量加权均价（VWAP）考核执行团队，但当你的大单占全天成交 20% 时，你自己就是 VWAP 的一部分，自然很容易跑平或「击败」被自己拉高的 VWAP；此外单笔交易噪音极大，TCA 必须汇总成百上千笔订单才具统计置信度。",
            en: "Evaluating a 20%-ADV order against full-day VWAP is circular—your own fills pull VWAP toward you! Plus single-order slippage has huge variance (σ ≈ 100 bps vs 10 bps cost), demanding hundreds of parent orders for statistical significance."
          },
          sweNote: {
            zh: "统计常识：单日噪音 200 bps vs 期望冲击节省 5 bps → 需要 N ≈ (200/5)² = 1,600 笔独立订单才能显著区分两家券商算法！",
            en: "SNR math: 200 bps daily vol vs 5 bps algo improvement needs ~1,600 independent orders for t-stat ≈ 2."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "回测框架里用「固定 1bp 或零成本」模拟高频调仓策略", en: "Hardcoding Fixed 1 bps Slippage Across All Market Caps & Regimes" },
          desc: {
            zh: "1bp 滑点在标普 500 期货上也许偏贵，但在小盘股或波动率飙升翻倍时可能实际高达 40bp！固定常量滑点会让回测系统疯狂偏好高换手小盘股伪策略。",
            en: "1 bps might be generous on E-mini futures, yet 40x too optimistic on mid-cap stocks or during VIX spikes. Always scale cost models by spread, volatility σ, and Q/ADV."
          }
        },
        {
          title: { zh: "按「成交价格 vs 收盘价」判断算法好坏，忽略决策前信息泄漏", en: "Ignoring Delay Cost Between Signal Generation and OMS Order Release" },
          desc: {
            zh: "Alpha 信号在 9:30:00 计算完成，由于风控批处理排队拖了 3 分钟才发到市场（Arrival Price 已经涨了 15 bps），执行算法就算省下 2 bps 也救不回前面白丢的 15 bps。",
            en: "If your batch optimizer waits 3 minutes before submitting to the EMS and price drifts +15 bps, saving 2 bps vs Arrival Price hides the real 17 bps total shortfall."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么把一笔 100 万股的大单在 10 秒内直接市价扫光会产生巨大亏损，而拆成一整天慢慢买也可能亏钱」？",
          en: "Feynman Check: Why does executing a huge parent order in 10 seconds lose money via impact, yet stretching it over 3 days can ALSO lose money?"
        },
        guide: {
          zh: "参考表达：10 秒内一口气扫光盘口，你会瞬间吃穿所有浅层卖单甚至付出比平时高几倍的临时冲击价格（买方排队被榨干）。但如果为了压低盘口冲击而拖拖拉拉买上三天，第一你的 Alpha 信号可能早在半天内就失效了（时间衰减与机会成本），第二在这三天里股票本身的随机波动（方差风险）可能让价格莫名其妙涨飞 5%。所以执行算法本质上是在「即时冲击成本」和「拖延方差/Alpha 衰减风险」之间找最优平衡点。",
          en: "Reference: Sweeping the book in 10 seconds exhausts resting liquidity and pays huge temporary + permanent price impact. Stretching the order over 3 days minimizes instantaneous impact, BUT exposes you to massive timing variance (price drifting away randomly) and alpha decay while you wait. Execution optimization is literally balancing Impact Cost vs Timing Risk."
        }
      },
      topics: [
        { id: "s11-01", en: "Effective Spread, Realised Spread And Price Impact", zh: "有效价差、实现价差与价格冲击", tier: "Core", startHere: true, gloss: { zh: "将实际成交价差精准拆解为流动性提供方留存收益（实现价差）与信息性永久冲击。", en: "Identity splitting effective spread paid into liquidity-provider realized spread plus permanent impact." } },
        { id: "s11-02", en: "Permanent Versus Temporary Impact", zh: "永久冲击 vs 临时冲击", tier: "Core", startHere: true, gloss: { zh: "消耗瞬时盘口深度引起的短暂价格尖刺（可恢复）与揭示大单意图引起的永久重定价。", en: "Transient liquidity-depletion price rebound vs permanent information-driven fair value shift." } },
        { id: "s11-03", en: "Pre-Trade Cost Models", zh: "交易前（Pre-Trade）成本预测模型", tier: "Core", startHere: true, gloss: { zh: "下单前结合标的平均成交额（ADV）、价差、波动率与目标时长估算预期滑点。", en: "Forecasting expected slippage pre-trade using ADV participation, spread, volatility, and horizon." } },
        { id: "s11-04", en: "Commissions, Exchange Fees And Transaction Taxes", zh: "佣金、交易所费用与交易印花税", tier: "Foundational", startHere: false },
        { id: "s11-05", en: "Implicit Versus Explicit Trading Costs", zh: "隐性交易成本 vs 显性交易成本", tier: "Foundational", startHere: false },
        { id: "s11-06", en: "Benchmark Gaming And VWAP Bias", zh: "基准博弈与 VWAP 自相关偏差", tier: "Core", startHere: false },
        { id: "s11-07", en: "Borrow Costs and Short Selling Fees", zh: "融券利息与做空交易成本", tier: "Core", startHere: false },
        { id: "s11-08", en: "Broker And Venue Execution Scorecards", zh: "券商与交易场所执行质量评分卡", tier: "Core", startHere: false },
        { id: "s11-09", en: "Calibrating A Market Impact Model", zh: "市场冲击模型的实证校准", tier: "Core", startHere: false },
        { id: "s11-10", en: "Decomposing Slippage", zh: "滑点全维度拆解归因", tier: "Core", startHere: false },
        { id: "s11-11", en: "Delay Cost And The Decision Price", zh: "延迟成本与决策基准价", tier: "Core", startHere: false },
        { id: "s11-12", en: "Post-Trade TCA Reporting", zh: "盘后 TCA 归因报告体系", tier: "Core", startHere: false },
        { id: "s11-13", en: "Statistical Significance In TCA", zh: "TCA 评估中的信噪比与统计显著性", tier: "Core", startHere: false },
        { id: "s11-14", en: "The Opportunity Cost Of Unfilled Orders", zh: "未成交订单的机会成本量化", tier: "Core", startHere: false }
      ]
    },

    /* ===================== STAGE 12: EXECUTION ALGORITHMS ===================== */
    {
      id: "s12",
      num: 12,
      phase: "phase3",
      diagramKey: "s12",
      title: { zh: "最优执行算法", en: "Execution Algorithms" },
      subtitle: {
        zh: "Almgren-Chriss 最优前沿、TWAP/VWAP/IS 调度、防捕食（Anti-Gaming）与暗池路由",
        en: "Almgren-Chriss trajectory frontier, TWAP/VWAP/IS slicing, anti-gaming randomization, and dark pools"
      },
      thesis: {
        zh: "最优执行是一个随机最优控制问题：将母单（Parent Order）切片为子单（Child Orders），在「压低市场冲击（慢买）」与「控制价格飘走风险（快买）」间沿着风险厌恶边界求解最优时间表。",
        en: "Optimal execution solves a control problem: slicing a parent order into child orders along an efficient frontier balancing impact minimization (trade slowly) against price-drift risk and alpha decay (trade fast)."
      },
      sweAnalogy: {
        headline: {
          zh: "执行算法 = 分布式拥塞控制 + 隐私防侧信道（Anti-Gaming）调度器",
          en: "Execution Algo = Congestion Control Loop + Anti-Side-Channel Scheduler"
        },
        body: {
          zh: "还记得写 TCP 拥塞控制（AIMD）吗？Execution Algo 正是市场里的拥塞控制器：宏观层（Macro Scheduler）决定每分钟目标参与率（POV / Almgren-Chriss 指数衰减轨迹）；微观层（Micro Router）则像智能路由一样决定发被动挂单还是主动扫单、先去暗池（Dark Pool）探测大单还是去明池（Lit Exchange）抢排队，同时随机化子单大小与发单间隔，防止被高频捕食程序通过周期性指纹识别出来抢跑（Front-running）！",
          en: "Think of an execution algo like TCP congestion control meets security against timing side-channels. The Macro Scheduler sets the time trajectory (Almgren-Chriss exponentially front-loaded vs VWAP volume curve), while the Micro Order Placer chooses passive vs aggressive, lit vs dark venues—randomizing child sizes and intervals so predatory HFT bots can't fingerprint your slicing clock."
        },
        ddiaLink: {
          zh: "关联工程思维：反压（Backpressure）、随机抖动防共振（Jitter）与有限状态机",
          en: "Engineering link: Backpressure adaptation, jitter randomization & deterministic FSMs"
        }
      },
      diagramTitle: {
        zh: "母单到子单分级执行架构：Almgren-Chriss 轨迹前沿与智能路由器（SOR）",
        en: "Parent-to-Child Execution Stack: Almgren-Chriss Frontier & Smart Order Router"
      },
      diagramCaption: {
        zh: "左侧展示不同紧急程度风险厌恶参数 λ 下的 Almgren-Chriss 最优执行轨迹（高 λ 前倾抢跑以锁住到达价，λ=0 退化为均匀 TWAP）；右侧展示微观控制器如何结合盘口信号、反捕食随机抖动与暗池中间价撮合完成子单落地。",
        en: "Left: Almgren-Chriss trajectories across urgency λ (high λ front-loads like Implementation Shortfall; λ=0 flattens to TWAP). Right: Micro router blending anti-gaming jitter, passive/aggressive switching, and dark-pool midpoint checks."
      },
      concepts: [
        {
          label: "BENCHMARK & URGENCY",
          title: { zh: "TWAP、VWAP 与 Arrival-Price（IS）算法选型", en: "Choosing TWAP, VWAP, or Implementation Shortfall" },
          desc: {
            zh: "TWAP 匀速切分（适合信号平滑或防规律性？其实太规律最容易被盯上）；VWAP 按日内典型 U 型成交量曲线分配权重（开盘收盘多买、午盘少买）；IS（Arrival Price）则专门针对强 Alpha 策略，前倾加速成交以防信号衰减。",
            en: "TWAP slices uniformly over time; VWAP weights slices by the intraday U-shaped volume curve; Implementation Shortfall (Arrival Price) front-loads execution when alpha decays fast or volatility risk dominates."
          },
          sweNote: {
            zh: "Almgren-Chriss：风险厌恶 λ 越大，最优轨迹呈指数衰减前倾；遇到短期瞬态冲击模型（Obizhaeva-Wang）甚至会在首尾呈 U 型爆发成交。",
            en: "Almgren-Chriss: higher λ yields steeper front-loading; Obizhaeva-Wang transient-impact produces U-shaped bursts."
          }
        },
        {
          label: "ANTI-GAMING & LEAKAGE",
          title: { zh: "信息泄漏（Information Leakage）与反捕食逻辑", en: "Information Leakage & Anti-Gaming Logic" },
          desc: {
            zh: "如果你的 TWAP 每隔整 60.0 秒在纳斯达克固定买 500 股，不出 3 分钟高频自营商就能检测到周期性特征并抢在你前面把卖一买光再加价卖给你！工业级执行算法必须加入时间与手数随机抖动、隐藏真实总量（Iceberg/Dark），并在发现价格异常抢跑时主动减速退缩。",
            en: "Sending 500 shares every 60.0s gets detected by HFT predators within minutes, who front-run your next slice. Production algos randomize slice sizes/intervals, rest in dark midpoint pools, and throttle back when adverse price drift spikes."
          },
          sweNote: {
            zh: "安全类比：就像加密协议里加随机 Padding 防止流量分析侧信道攻击。",
            en: "Security parallel: randomized padding & jitter defeating traffic-analysis side-channels."
          }
        },
        {
          label: "PASSIVE vs AGGRESSIVE",
          title: { zh: "被动挂单 vs 主动吃单的微观权衡", en: "Passive Limit vs Aggressive Taker Placement" },
          desc: {
            zh: "被动挂在买一能省下半个买卖价差甚至拿返佣，但如果没成交导致落后进度表，最后被迫在更高的价格追单反而亏更多。现代微观下单器会根据 Microprice 失衡度与剩余时间进度自动切换「被动等待 ↔ 主动扫单」。",
            en: "Posting passively saves the half-spread (plus rebates) but risks falling behind schedule if price runs away. Smart placers switch dynamically between passive queue-joining and aggressive taking based on Microprice and schedule lag."
          },
          sweNote: {
            zh: "经验法则：买单遇到强看涨 Microprice 时，别排队等了，立刻主动 Crossing Spread 吃掉卖一最划算！",
            en: "Tactic: cross the spread immediately when Microprice signals imminent upward tick!"
          }
        },
        {
          label: "DARK POOLS & LIT VENUES",
          title: { zh: "暗池流动性探测与多场所智能路由（SOR）", en: "Sourcing Dark Liquidity & Smart Order Routing" },
          desc: {
            zh: "暗池（Dark Pools，如机构中间价撮合池）不对外公布挂单深度，专门让不想暴露意图的机构大单在 NBBO 中间价悄然对碰。SOR 会先发送小额 IOC 探针到高口碑暗池成交，剩下的再拆给各大明池。",
            en: "Dark pools hide resting depth and match blocks silently at NBBO midpoint, shielding parent size from lit-book predators. A Smart Order Router sweeps trusted dark midpoint pools first, then splits remainder across lit exchanges."
          },
          sweNote: {
            zh: "毒池警觉：部分高返佣或向高频开放的暗池存在「信息泄漏（Toxic Dark Pools）」——必须通过 Markout 分场所打分剔除。",
            en: "Caution: monitor venue-level post-fill Markouts to blacklist leaky dark pools."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "用「历史真实分钟成交量」而非「昨日预测成交量曲线」去跑 VWAP 回测", en: "Using Realized Intraday Volume Instead of Forecasted Volume in VWAP Backtests" },
          desc: {
            zh: "在回测里读取当天最终总成交量来分配各分钟交易比例，属于典型的前视未来偏差（Look-ahead Bias）！实盘只能用过去 20 天的平滑历史分时量曲线加上盘中动态更新预测。",
            en: "Sizing 10:00 AM slices using the day's final total volume is classic look-ahead bias! Live algos must forecast the intraday volume curve from trailing history plus online Bayesian updates."
          }
        },
        {
          title: { zh: "把多只强相关股票的组合调仓分别独立跑各自执行算法", en: "Executing a Multi-Asset Rebalance List Independently Without Portfolio Scheduling" },
          desc: {
            zh: "如果今天既要买 1 亿科技股 A 又要空 1 亿半导体股 B，却让两个独立执行线程以不同速度成交（比如 A 买完了 B 还没空），中间几小时你的多空对冲组合会暴露在巨大的纯市场方向风险中！组合交易列表必须联动对齐净敞口（Risk-Coupled Execution）。",
            en: "Running independent TWAPs on Long A and Short B without synchronizing progress creates massive unhedged market beta during execution if one leg lags. Portfolio trade lists require coupled risk-aware scheduling."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释为什么一个写得过于「整整齐齐、每隔 10 秒买 100 股」的 TWAP 执行算法，在真实高频市场里反而执行成本最高？",
          en: "Feynman Check: Explain why a textbook clean TWAP bot buying exactly 100 shares every 10.0 seconds gets eaten alive in real electronic markets."
        },
        guide: {
          zh: "参考表达：真实电子市场里有大量毫秒级模式识别的套利程序。如果你的脚本严格按固定 10.0 秒脉冲下单，对手方只要观察到前三次 100 股的定期买单，就能立刻以极高置信度推断背后有个大母单要在未来半小时持续买入。于是他们会在第 9.9 秒提前扫空所有便宜卖单，然后在第 10.0 秒以高出一个 Tick 的价格转卖给你（抢跑/捕食）。只有加入随机抖动、利用暗池隐身以及在对方抬价时退缩，才能隐藏母单指纹。",
          en: "Reference: Electronic markets crawl with pattern-detecting HFT bots. A metronomic 100-shares-every-10.0s footprint acts like a beacon—after 3 pulses, predators infer a large parent buyer and front-run every subsequent slice by sweeping cheap asks at t=9.9s to sell back to you higher at t=10.0s. Randomizing timing/size, hiding in dark midpoint pools, and backing off on spikes defeats fingerprinting."
        }
      },
      topics: [
        { id: "s12-01", en: "Choosing an Execution Benchmark", zh: "如何选择合适的执行评估基准", tier: "Core", startHere: true, gloss: { zh: "根据策略 Alpha 半衰期与订单规模在 Arrival Price、VWAP、Close 等基准间匹配算法。", en: "Matching Arrival Price, VWAP, or Close benchmarks to alpha half-life and order urgency." } },
        { id: "s12-02", en: "Information Leakage and Signalling Risk", zh: "信息泄漏与意图暴露（Signalling）风险", tier: "Core", startHere: true, gloss: { zh: "子单规律或过大挂单暴露背后母单方向，引发高频抢跑抬高成交均价的风险。", en: "Predictable child footprints tipping off predators to front-run your parent order." } },
        { id: "s12-03", en: "Passive Versus Aggressive Placement", zh: "被动挂单与主动吃单决策", tier: "Core", startHere: true, gloss: { zh: "节省价差返佣（被动）与确保追上时间表、避免踏空（主动）之间的微秒级权衡。", en: "Microsecond trade-off between earning spread passively vs guaranteeing schedule progress aggressively." } },
        { id: "s12-04", en: "Backtesting And Simulating Execution Algos", zh: "执行算法回测与订单簿仿真器构建", tier: "Advanced", startHere: true, gloss: { zh: "模拟排队位置、自发单对市场冲击的反馈效应与网络 RTT 延迟的高保真仿真。", en: "High-fidelity simulation tracking queue rank, self-impact market reaction, and wire latencies." } },
        { id: "s12-05", en: "The Obizhaeva-Wang Transient Impact Model", zh: "Obizhaeva-Wang 瞬态冲击与弹性订单簿模型", tier: "Advanced", startHere: true, gloss: { zh: "假设订单簿深度随时间指数恢复，推导出优于匀速切分的 U 型两头集中执行策略。", en: "Exponential book resilience yielding U-shaped front/back-loaded optimal execution schedules." } },
        { id: "s12-06", en: "Slicing A Parent Order Into Children", zh: "母单切片为子单的基础工程", tier: "Foundational", startHere: false },
        { id: "s12-07", en: "Anti-Gaming Logic In Execution Algos", zh: "执行算法中的反捕食与随机化防指纹", tier: "Core", startHere: false },
        { id: "s12-08", en: "Arrival-Price Algorithms", zh: "到达价（Implementation Shortfall）执行算法", tier: "Core", startHere: false },
        { id: "s12-09", en: "Block Trades And The Upstairs Market", zh: "大宗交易与场外询价（Upstairs Market）", tier: "Core", startHere: false },
        { id: "s12-10", en: "Choosing A Participation Rate", zh: "设定目标市场成交占比（POV）参数", tier: "Core", startHere: false },
        { id: "s12-11", en: "Estimating The Volume Curve For VWAP", zh: "预测日内 VWAP 成交量分布曲线", tier: "Core", startHere: false },
        { id: "s12-12", en: "How Deep To Place A Limit Order", zh: "限价挂单的深度档位选择优化", tier: "Core", startHere: false },
        { id: "s12-13", en: "Liquidity-Seeking Algorithms", zh: "多场所流动性搜寻（Liquidity-Seeking）算法", tier: "Core", startHere: false },
        { id: "s12-14", en: "RFQ And Request-For-Quote Execution", zh: "场外询价协议（RFQ）执行机制", tier: "Core", startHere: false },
        { id: "s12-15", en: "Sourcing Dark Liquidity", zh: "暗池流动性挖掘与毒性过滤", tier: "Core", startHere: false },
        { id: "s12-16", en: "Static Versus Adaptive Execution Schedules", zh: "静态时间表 vs 自适应状态反馈调度", tier: "Core", startHere: false },
        { id: "s12-17", en: "Urgency And The Risk-Aversion Parameter", zh: "紧迫度与风险厌恶参数 λ 调优", tier: "Core", startHere: false },
        { id: "s12-18", en: "Optimal Execution Using Limit Orders", zh: "基于限价单的最优控制执行", tier: "Advanced", startHere: false },
        { id: "s12-19", en: "Propagator Models Of Price Impact", zh: "价格冲击传播核（Propagator）模型", tier: "Advanced", startHere: false },
        { id: "s12-20", en: "Reinforcement Learning For Order Execution", zh: "强化学习在订单执行调度中的应用", tier: "Advanced", startHere: false },
        { id: "s12-21", en: "Scheduling A Portfolio Trade List", zh: "多资产组合调仓清单联合最优调度", tier: "Advanced", startHere: false },
        { id: "s12-22", en: "Trading Into Alpha: Execution With A Signal", zh: "带短期预测信号的执行耦合（Trading Into Alpha）", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 13: PORTFOLIO CONSTRUCTION ===================== */
    {
      id: "s13",
      num: 13,
      phase: "phase4",
      diagramKey: "s13",
      title: { zh: "投资组合构建与优化", en: "Portfolio Construction" },
      subtitle: {
        zh: "均值-方差优化（MVO）病态放大陷阱、协方差收缩（Ledoit-Wolf）、Black-Litterman、风险平价与凯利准则",
        en: "Markowitz MVO pitfalls, Ledoit-Wolf shrinkage, Black-Litterman, Risk Parity / HRP, and Kelly sizing"
      },
      thesis: {
        zh: "教科书式的均值-方差优化在现实中被称为「误差最大化器」：对期望收益和协方差矩阵逆 Σ⁻¹ 的微小采样噪声，会导致权重剧烈集中并给出极度脆弱的组合；工业级组合优化的核心是正则化、收缩估计与交易成本惩罚。",
        en: "Textbook Mean-Variance Optimization is an 'error maximizer'—inverting a noisy sample covariance Σ⁻¹ blows up weights on estimation error. Production portfolio construction survives via covariance shrinkage, hierarchical clustering (HRP), risk parity, and turnover penalties."
      },
      sweAnalogy: {
        headline: {
          zh: "组合优化 = 带 L1/L2 正则化的凸二次规划（QP）；协方差求逆病态 = 高维特征共线性爆炸",
          en: "Portfolio Optimizer = Regularized Quadratic Program; Σ⁻¹ Instability = Multicollinear Matrix Inversion"
        },
        body: {
          zh: "做过线性回归或特征工程的工程师对「条件数（Condition Number）过大导致矩阵求逆爆炸」一定不陌生！当用 250 天数据估计 500 只股票的协方差矩阵时，样本矩阵甚至是不满秩奇异的！所以要用 Ledoit-Wolf 把样本矩阵向结构化目标收缩（等同于 Ridge 正则化），用 HRP（层次风险平价）替代全局矩阵求逆，并在目标函数里直接减去交易成本惩罚项 `− γ_tc · |w − w_prev|`，防止每天无意义翻倍换手。",
          en: "Estimating a 500×500 covariance matrix from 250 daily rows yields a rank-deficient, ill-conditioned matrix—inverting Σ⁻¹ amplifies noise identically to unregularized multicollinear OLS! Production optimizers apply Ledoit-Wolf shrinkage (Ridge regularization), Hierarchical Risk Parity (avoiding Σ⁻¹ completely), and L1 turnover penalties inside a convex QP."
        },
        ddiaLink: {
          zh: "关联工程思维：凸优化求解器（OSQP/CVXPY）、正则化与状态平滑滞后",
          en: "Engineering link: Convex QP solvers, Ridge/Lasso regularization & hysteresis"
        }
      },
      diagramTitle: {
        zh: "有效前沿、切线组合（Max Sharpe）与稳健收缩/风险平价对比图",
        en: "Efficient Frontier, Tangency Portfolio & Shrinkage / Risk Parity Robustness"
      },
      diagramCaption: {
        zh: "展示马科维茨有效前沿曲线与资本市场线（CML）切点（最大夏普比率组合），同时对比原始 MVO 极易极端集中于少数伪信号资产，而 Ledoit-Wolf 收缩与 Risk Parity / HRP 如何分散风险预算防止样本外崩盘。",
        en: "Plots the Markowitz Efficient Frontier and Capital Market Line tangency portfolio, contrasting raw MVO's extreme corner weights against Ledoit-Wolf shrinkage and Risk Parity / HRP risk budgeting."
      },
      concepts: [
        {
          label: "MVO ERROR MAXIMIZER",
          title: { zh: "有效前沿、切线组合与 MVO「误差最大化」陷阱", en: "Efficient Frontier, Tangency & MVO Error Maximization" },
          desc: {
            zh: "理论上最优风险收益比组合权重正比于 `w* ∝ Σ⁻¹ · μ`。但预测预期收益 μ 的信噪比极低，而矩阵求逆 Σ⁻¹ 专门放大最小特征值（即相关性几乎为 1 的伪差噪方向），结果给出「做多+500% 谷歌、做空-490% 微软」这种荒谬杠杆权重。",
            en: "Theoretical optimal weights `w* ∝ Σ⁻¹μ` amplify noise: μ estimates have tiny SNR, while Σ⁻¹ magnifies tiny spurious eigenvalues—outputting insane +500% / -490% weights on near-identical stocks."
          },
          sweNote: {
            zh: "铁律：在真实量化基金里，无约束 Markowitz `Σ⁻¹μ` 从来不会被直接上线；必须加单票上限、换手约束与协方差压缩。",
            en: "Rule: Unconstrained `Σ⁻¹μ` never runs in production—always enforce box limits, shrinkage, and TC penalties."
          }
        },
        {
          label: "SHRINKAGE & HRP",
          title: { zh: "Ledoit-Wolf 协方差收缩与层次风险平价（HRP）", en: "Ledoit-Wolf Shrinkage & Hierarchical Risk Parity" },
          desc: {
            zh: "Ledoit-Wolf 找一个最优权重 δ，将噪杂的样本协方差矩阵 S 与低方差的结构目标 F（如等方差或单因子模型）加权平均：`Σ_shrunk = δ·F + (1−δ)·S`。而 López de Prado 提出的 HRP 干脆用树状聚类排序 + 自顶向下二分方差分配，彻底绕开矩阵求逆。",
            en: "Ledoit-Wolf blends noisy sample covariance S with a structured prior F (`δF + (1−δ)S`) via analytical optimal δ. HRP goes further: hierarchical clustering + recursive bisection allocates weights without ever inverting Σ."
          },
          sweNote: {
            zh: "随机矩阵理论（RMT）：Marchenko-Pastur 定律能精准划出样本特征值里哪些是纯白噪声、哪些是真实市场结构。",
            en: "RMT connection: Marchenko-Pastur eigenvalue clipping separates real market structure from random noise."
          }
        },
        {
          label: "KELLY CRITERION & VOL TARGET",
          title: { zh: "凯利公式（Kelly Criterion）与波动率目标化", en: "Kelly Criterion & Volatility Targeting" },
          desc: {
            zh: "凯利准则求解最大化长期对数财富增长率的最优杠杆 `f* = μ / σ²`（即 Sharpe / Volatility）。全凯利波动极剧烈且一不小心估高 μ 就会过度杠杆破产；实践几乎一律用半凯利（Half-Kelly，牺牲 25% 预期收益换取方差骤降 75%），并按每日波动率倒数动态调整仓位（Vol Targeting）。",
            en: "Full Kelly `f* = μ / σ²` maximizes log-wealth growth, but parameter uncertainty makes full Kelly terrifyingly volatile. Desks run Fractional Kelly (0.25x–0.5x, cutting variance 75% for only 25% growth cost) plus Volatility Targeting (`w_t ∝ σ_target / σ̂_t`)."
          },
          sweNote: {
            zh: "计算：若策略年化 Sharpe = 1.5、波动率 σ = 10%，全凯利杠杆 = 1.5 / 0.10 = 15 倍！半凯利 = 7.5 倍。",
            en: "Sanity check: Sharpe 1.5 at 10% vol implies 15x full Kelly—which is why real funds scale down severely!"
          }
        },
        {
          label: "TC-AWARE OPTIMIZATION",
          title: { zh: "交易成本感知与 Black-Litterman 观点融合", en: "TC-Aware Optimization & Black-Litterman" },
          desc: {
            zh: "每天如果因为信号微弱抖动 0.5% 就全盘调仓，交易成本会瞬间吞掉所有 Alpha。在目标函数里显式加入惩罚项产生「无交易缓冲带（No-Trade Zone）」；Black-Litterman 则用贝叶斯更新把投资经理主观观点平稳融合进市场均衡先验中。",
            en: "Including L1 turnover cost `λ_tc·||w − w_prev||₁` creates a natural no-trade deadzone preventing churn on noisy signal jitters. Black-Litterman uses Bayesian updating to blend subjective views into market-cap equilibrium priors."
          },
          sweNote: {
            zh: "工程公式：`max_w wᵀα − (γ/2) wᵀΣw − c·||w − w_prev||₁` —— 典型的二阶锥/二次凸优化问题。",
            en: "Objective: `max_w wᵀα − (γ/2) wᵀΣw − TC(w − w_prev)` solved via convex QP (e.g., OSQP/Clarabel)."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "给高相关资产直接做「全凯利仓位独立叠加」导致组合整体严重超配", en: "Sizing Correlated Strategies Independently With Kelly" },
          desc: {
            zh: "10 个看起来名字不同的动量策略，其实在市场因子上相关性高达 0.85。如果每个策略单独按半凯利分配杠杆后直接加起来，总风险暴露会爆炸；必须使用多维凯利向量 `f* = Σ⁻¹ μ`。",
            en: "Running 10 correlated strategies at individual Half-Kelly sums into catastrophic leverage during drawdowns. Multi-asset Kelly demands the joint covariance matrix `f* = Σ⁻¹μ`."
          }
        },
        {
          title: { zh: "只优化「预期收益与方差」，忘了组合容量（Capacity）上限", en: "Ignoring Strategy Capacity & Linear vs Quadratic Impact Scaling" },
          desc: {
            zh: "资金规模从 1000 万扩大到 10 亿时，滑点不是按线性增长而是按 `Q^1.5` 加速侵蚀收益。每个 Alpha 信号都有硬性容量天花板，超出部分边际净夏普为负。",
            en: "Scaling AUM 100x doesn't scale slippage linearly—quadratic/3-halves impact costs crush marginal alpha past a strategy's capacity ceiling."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么把全书最经典的 Markowitz 均值-方差公式 w = Σ⁻¹μ 原封不动写进代码，实盘效果往往惨不忍睹，甚至不如简单的 1/N 等权组合」？",
          en: "Feynman Check: Explain why plugging textbook Markowitz `w = Σ⁻¹μ` directly into code often underperforms a naive `1/N` equal-weight portfolio out-of-sample."
        },
        guide: {
          zh: "参考表达：因为公式里需要的两个输入——未来预期收益率 μ 和协方差逆矩阵 Σ⁻¹——全都是充满噪音的估计值。均值 μ 最难猜，哪怕某两只股票历史年化收益仅仅偶然差了 1%，但因为这两只股票高度相关，协方差矩阵求逆后就会把这个 1% 的微小噪音放大成「做多 300% A 股、做空 290% B 股」的极端杠杆赌注。样本外只要行情稍微反转一点就爆亏。这就是为什么必须用收缩（Shrinkage）、风险平价或重采样技术给优化器「戴上枷锁」。",
          en: "Reference: Both inputs—expected returns μ and inverse covariance Σ⁻¹—contain severe estimation noise. Inverting Σ magnifies the tiniest spurious differences between highly correlated assets into massive long/short levered bets (+300% vs -290%) that explode out-of-sample. Naive `1/N` has zero estimation error; practical optimizers bridge the gap via Ledoit-Wolf shrinkage, constraints, and Risk Parity."
        }
      },
      topics: [
        { id: "s13-01", en: "The Tangency Portfolio and the Capital Market Line", zh: "切线组合与资本市场线（CML）", tier: "Core", startHere: true, gloss: { zh: "无风险资产与风险资产有效前沿的切点组合，实现全市场最高理论夏普比率。", en: "Tangent point from risk-free rate to the efficient frontier, maximizing Sharpe ratio." } },
        { id: "s13-02", en: "The Merton Portfolio Problem", zh: "Merton 连续时间最优消费与投资组合问题", tier: "Advanced", startHere: true, gloss: { zh: "连续时间框架下求解动态最优风险资产配置比例（与单期均值方差及凯利公式紧密相连）。", en: "Continuous-time stochastic control solution for optimal dynamic asset allocation." } },
        { id: "s13-03", en: "Transaction-Cost-Aware Portfolio Optimization", zh: "交易成本感知的投资组合优化", tier: "Advanced", startHere: true, gloss: { zh: "在目标函数中显式惩罚换手冲击成本，构建无交易缓冲带避免过度调仓。", en: "Embedding L1/nonlinear transaction costs into convex optimization to create a no-trade buffer." } },
        { id: "s13-04", en: "MPT (Harry Markowitz)", zh: "现代投资组合理论（MPT）", tier: "", startHere: false },
        { id: "s13-05", en: "The Efficient Frontier", zh: "马科维茨有效前沿", tier: "Core", startHere: false },
        { id: "s13-06", en: "The Capital Asset Pricing Model (CAPM)", zh: "资本资产定价模型（CAPM）", tier: "Core", startHere: false },
        { id: "s13-07", en: "Pitfalls of Mean-Variance Optimization", zh: "均值-方差优化（MVO）的病态陷阱", tier: "Advanced", startHere: false },
        { id: "s13-08", en: "Covariance Matrix Estimation", zh: "高维协方差矩阵估计难题", tier: "Advanced", startHere: false },
        { id: "s13-09", en: "Shrinkage", zh: "统计收缩估计思想（Shrinkage）", tier: "", startHere: false },
        { id: "s13-10", en: "Ledoit-Wolf Covariance Shrinkage", zh: "Ledoit-Wolf 解析最优协方差收缩", tier: "Advanced", startHere: false },
        { id: "s13-11", en: "The Black-Litterman Model", zh: "Black-Litterman 贝叶斯观点融合模型", tier: "Advanced", startHere: false },
        { id: "s13-12", en: "Risk Parity", zh: "风险平价（Risk Parity）配置", tier: "Advanced", startHere: false },
        { id: "s13-13", en: "Hierarchical Risk Parity (López de Prado)", zh: "层次风险平价（HRP）算法", tier: "", startHere: false },
        { id: "s13-14", en: "Factor Risk Models", zh: "多因子风险降维模型", tier: "Advanced", startHere: false },
        { id: "s13-15", en: "The Kelly Criterion", zh: "凯利准则与对数财富最优增长", tier: "Advanced", startHere: false },
        { id: "s13-16", en: "Position Sizing", zh: "交易仓位缩放艺术", tier: "", startHere: false },
        { id: "s13-17", en: "Vol Targeting", zh: "目标波动率动态仓位调整", tier: "", startHere: false },
        { id: "s13-18", en: "Value at Risk (VaR)", zh: "在险价值（VaR）约束", tier: "Advanced", startHere: false },
        { id: "s13-19", en: "Expected Shortfall (CVaR)", zh: "条件在险价值 / 预期尾部损失（ES/CVaR）", tier: "Advanced", startHere: false },
        { id: "s13-20", en: "Coherent Risk Measures", zh: "一致性风险度量公理体系", tier: "Advanced", startHere: false },
        { id: "s13-21", en: "Portfolio Capacity", zh: "投资组合资金容量估算", tier: "Advanced", startHere: false },
        { id: "s13-22", en: "Diversification", zh: "分散化与有效独立赌注数（Breadth）", tier: "Foundational", startHere: false },
        { id: "s13-23", en: "Leverage and Margin", zh: "组合杠杆与保证金约束", tier: "Foundational", startHere: false },
        { id: "s13-24", en: "The Risk-Return Tradeoff", zh: "风险与收益的基本权衡", tier: "Foundational", startHere: false },
        { id: "s13-25", en: "Correlation Clustering", zh: "资产相关性层次聚类", tier: "", startHere: false },
        { id: "s13-26", en: "Equal Weighted vs Market Cap Weighted", zh: "等权配置 vs 市值加权", tier: "", startHere: false },
        { id: "s13-27", en: "Information Coefficient", zh: "信息系数（IC）与信息比率（IR）", tier: "Core", startHere: false },
        { id: "s13-28", en: "Jensen's Alpha", zh: "詹森阿尔法（Jensen's Alpha）", tier: "Core", startHere: false },
        { id: "s13-29", en: "Minimum-Variance Portfolio", zh: "全局最小方差组合（GMVP）", tier: "Core", startHere: false },
        { id: "s13-30", en: "Short-Sale Constraints in Portfolio Optimization", zh: "纯多头/卖空受限组合优化", tier: "Core", startHere: false },
        { id: "s13-31", en: "Stress Testing and Scenario Analysis", zh: "压力测试与历史/假设情景分析", tier: "Core", startHere: false },
        { id: "s13-32", en: "Tracking Error", zh: "相对基准跟踪误差（Tracking Error）", tier: "Core", startHere: false },
        { id: "s13-33", en: "Treynor Ratio", zh: "特雷诺比率（单位 Beta 超额收益）", tier: "Core", startHere: false },
        { id: "s13-34", en: "Turnover and Rebalancing", zh: "组合换手率控制与再平衡频率", tier: "Core", startHere: false },
        { id: "s13-35", en: "Two-Fund Separation", zh: "两基金分离定理", tier: "Core", startHere: false },
        { id: "s13-36", en: "Utility Functions and Risk Aversion", zh: "效用函数与风险厌恶系数", tier: "Core", startHere: false },
        { id: "s13-37", en: "Cardinality and Sparsity Constraints", zh: "持仓数量基数与稀疏性（L0）约束", tier: "Advanced", startHere: false },
        { id: "s13-38", en: "CPPI and Portfolio Insurance", zh: "固定比例投资组合保险（CPPI）", tier: "Advanced", startHere: false },
        { id: "s13-39", en: "Drawdown Control", zh: "最大回撤动态控制机制", tier: "Advanced", startHere: false },
        { id: "s13-40", en: "Entropy Pooling and View Blending", zh: "Meucci 熵池化与非正态主观观点融合", tier: "Advanced", startHere: false },
        { id: "s13-41", en: "Marginal Contribution to Risk", zh: "边际风险贡献（MCTR）与成分分解", tier: "Advanced", startHere: false },
        { id: "s13-42", en: "Maximum-Diversification Portfolio", zh: "最大分散化比率组合", tier: "Advanced", startHere: false },
        { id: "s13-43", en: "Mean-CVaR Optimization", zh: "均值-CVaR 尾部风险凸优化", tier: "Advanced", startHere: false },
        { id: "s13-44", en: "Multi-Period Portfolio Choice", zh: "多期动态规划投资组合选择", tier: "Advanced", startHere: false },
        { id: "s13-45", en: "Nested Clustered Optimization", zh: "嵌套聚类优化（NCO）", tier: "Advanced", startHere: false },
        { id: "s13-46", en: "Omega Ratio", zh: "Omega 概率加权损益比", tier: "Advanced", startHere: false },
        { id: "s13-47", en: "Random Matrix Theory in Finance", zh: "随机矩阵理论（RMT）降噪", tier: "Advanced", startHere: false },
        { id: "s13-48", en: "Resampled Efficiency", zh: "Michaud 重采样有效前沿", tier: "Advanced", startHere: false },
        { id: "s13-49", en: "Risk Budgeting", zh: "通用风险预算框架", tier: "Advanced", startHere: false },
        { id: "s13-50", en: "Robust Portfolio Optimization", zh: "不确定集下的鲁棒组合优化", tier: "Advanced", startHere: false },
        { id: "s13-51", en: "Tail-Risk Hedging", zh: "尾部黑天鹅风险对冲策略", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 14: RISK MEASURES ===================== */
    {
      id: "s14",
      num: 14,
      phase: "phase4",
      diagramKey: "s14",
      title: { zh: "风险度量与尾部极值", en: "Risk Measures" },
      subtitle: {
        zh: "VaR vs 预期尾部损失（ES/CVaR）、危机相关性飙升、极值理论（EVT）与欧拉风险归因",
        en: "VaR vs Expected Shortfall (CVaR), Kupiec backtesting, crisis correlation spikes, EVT, and Euler allocation"
      },
      thesis: {
        zh: "高斯正态假设下的方差和 √T 缩放规则在危机中彻底失灵——金融资产呈现肥尾（Fat Tails）、波动率聚集与「危机时所有相关性趋向于 1」，风控必须依赖一致性的 Expected Shortfall 与极值分布。",
        en: "Gaussian variance and the √T rule shatter in crashes: financial returns have fat tails, volatility clustering, and 'correlations going to 1 in a crisis'. Modern risk engines rely on coherent Expected Shortfall, Filtered Historical Simulation, and Extreme Value Theory."
      },
      sweAnalogy: {
        headline: {
          zh: "VaR = p99 延迟阈值（盲视 p99.9 爆炸）；Expected Shortfall = p99 以上尾部的平均值",
          en: "VaR = p99 Latency Threshold (Blind to p99.9 Blowups); Expected Shortfall = Mean Above p99"
        },
        body: {
          zh: "做后端 SRE 立刻就能明白 VaR 的缺陷：99% VaR 只告诉你「99% 的日子里亏损不超过 500 万」，但它完全不管最惨那 1% 的日子到底亏 501 万还是亏 50 亿（而且不满足次可加性：合并两个组合 VaR 反而可能变大）！Expected Shortfall（ES / CVaR）则像监控「最慢 1% 请求的平均耗时」，既抓住了尾部灾难的真实深度，又是数学上严谨的「一致性风险度量（Coherent）」，还能通过 Euler 定理完美拆解归因到每个交易台。",
          en: "Any SRE who understands tail latency instantly spots VaR's flaw: 99% VaR is just the p99 cutoff—it tells you nothing about whether the worst 1% blows up by $5.1M or $5B, and it even violates subadditivity! Expected Shortfall (ES / CVaR) measures the mean of that worst 1% tail—making it convex, subadditive (Coherent), and cleanly decomposable across desks via Euler's homogeneous theorem."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 02（p99 尾延迟分布与相关性级联崩溃）",
          en: "Maps to DDIA Ch 02 (Right-Skewed Tail Distributions & Correlated Cascading Failures)"
        }
      },
      diagramTitle: {
        zh: "肥尾收益分布对比图：99% VaR 截断点 vs Expected Shortfall 尾部均值与极值分布",
        en: "Fat-Tailed Loss Distribution: VaR Quantile Cutoff vs Expected Shortfall (ES) Tail Mean"
      },
      diagramCaption: {
        zh: "对比正态分布（虚线，低估极端事件）与真实金融资产肥尾分布（实线）：VaR 仅标出第 1% 分位点门槛，对右侧深渊毫无感知；Expected Shortfall 对整个红色尾部区域积分求期望，配合广义帕累托分布（GPD）刻画超越阈值的黑天鹅尾部。",
        en: "Compares thin-tailed Gaussian (dashed) vs empirical fat-tailed returns (solid): VaR stops at the quantile boundary, blind to tail severity; Expected Shortfall integrates the entire red tail region modeled via Generalized Pareto EVT."
      },
      concepts: [
        {
          label: "VaR vs EXPECTED SHORTFALL",
          title: { zh: "在险价值（VaR）vs 条件尾部损失（ES / CVaR）", en: "Value at Risk vs Expected Shortfall" },
          desc: {
            zh: "VaR_α 回答「以 α 置信度最多亏多少」；ES_α 回答「一旦跌破 VaR 线进入最坏 (1−α) 尾部，平均要亏多少」。巴塞尔协议 III（FRTB）已正式用 97.5% ES 替代 99% VaR 作为银行交易账簿法定资本金基准。",
            en: "VaR_α asks 'what loss won't be exceeded α% of days?' ES_α asks 'if things go past that cutoff, what is our expected loss?' Basel III (FRTB) replaced 99% VaR with 97.5% ES precisely because VaR missed fat-tail blowups."
          },
          sweNote: {
            zh: "四大一致性公理（Coherent）：单调性、平移不变性、正齐次性、次可加性（合并风险 ≤ 各自风险之和）。VaR 违反次可加性！",
            en: "Coherent axioms: Monotonicity, Translation Invariance, Positive Homogeneity, Subadditivity (VaR fails #4!)."
          }
        },
        {
          label: "SQRT(T) RULE & VOL CLUSTERING",
          title: { zh: "波动率聚集（EWMA）与 √T 规则的破产", en: "EWMA Volatility & Limits of the √T Rule" },
          desc: {
            zh: "把 1 天 VaR 乘以 √10 变成 10 天 VaR，隐含假设每天收益独立同分布（i.i.d.）。但真实市场波动率高度自相关（暴跌之后连续暴跌），加上流动性枯竭和序列负/正自相关，直接用 √T 缩放严重低估多日连环踩踏风险。",
            en: "Scaling 1-day VaR by √10 assumes i.i.d. normal returns. Real markets exhibit strong GARCH/EWMA volatility clustering and serial correlation during panics, breaking the √T rule badly."
          },
          sweNote: {
            zh: "工程方案：Filtered Historical Simulation（FHS）先用 EWMA/GARCH 除掉当前波动率状态得到标准化残差，再重采样模拟。",
            en: "Fix: Filtered Historical Simulation standardizes historical shocks by EWMA vol, resamples, and rescales by today's vol."
          }
        },
        {
          label: "CRISIS CORRELATION & EVT",
          title: { zh: "危机相关性崩塌与极值理论（EVT）", en: "Correlation Breakdown & Extreme Value Theory" },
          desc: {
            zh: "平时分散投资看似相关性只有 0.2 的各类风险资产，一旦遇到流动性危机，由于所有基金同时被迫去杠杆平仓，相关性瞬间飙升到 0.9+。对极端尾部不能靠几百天普通数据拟合，而要使用极值理论（Peaks Over Threshold + 广义帕累托分布 GPD）拟合尾指数 ξ。",
            en: "Assets with 0.2 correlation in calm regimes jump to 0.9+ during margin-call liquidations. Extreme Value Theory (Peaks-Over-Threshold → Generalized Pareto Distribution) models tail decay power laws beyond historical sample limits."
          },
          sweNote: {
            zh: "Hill Estimator 用于估算肥尾幂律衰减指数 α：α < 4 时连四阶矩（峰度）都是无穷大，样本峰度根本不收敛！",
            en: "Hill Estimator: if tail index α < 4, theoretical kurtosis is infinite—sample kurtosis never converges!"
          }
        },
        {
          label: "EULER ALLOCATION & BACKTESTING",
          title: { zh: "欧拉（Euler）风险分解与 Kupiec 回测检验", en: "Euler Risk Allocation & Kupiec VaR Backtest" },
          desc: {
            zh: "对于满足正齐次性的风险指标 R（如组合波动率、ES），欧拉定理保证各子账户的「成分风险（Component Risk = w_i · ∂R/∂w_i）」严格相加等于总风险，完美解决多基金经理风险预算分摊问题。而 Kupiec 检验检查 99% VaR 一年是否真只被击穿约 2.5 次。",
            en: "By Euler's theorem for homogeneous functions, Component ES (`w_i · ∂ES/∂w_i`) sums EXACTLY to total portfolio ES—giving fair capital attribution across desks. Kupiec POF tests whether actual 99% VaR breaches match the expected 1% rate."
          },
          sweNote: {
            zh: "监控红灯：250 个交易日内 99% VaR 击穿 ≤ 4 次为绿区，5–9 次黄区，≥ 10 次红区说明模型严重失效。",
            en: "Basel traffic light (250 days, 99% VaR): 0–4 breaches Green, 5–9 Amber, 10+ Red."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "拿静态方差-协方差矩阵算期权非线性账簿的 VaR", en: "Using Linear Delta-Normal Variance-Covariance VaR on an Options Book" },
          desc: {
            zh: "如果你做了「大涨大跌都巨亏」的跨式期权卖方（Short Gamma），线性 Delta-Normal VaR 甚至显示你的 Delta = 0、风险接近零！对于含期权组合，至少要上 Delta-Gamma 二阶近似或全重定价（Full Revaluation）历史/蒙特卡洛 VaR。",
            en: "A short straddle has zero Delta at the center, so linear Delta-Normal VaR reports ~0 risk right before a big move destroys the book! Options require Delta-Gamma or full-revaluation Monte Carlo VaR."
          }
        },
        {
          title: { zh: "忘了考虑清仓所需的「流动性调整（Liquidity-Adjusted VaR）」", en: "Assuming Every Position Liquidates in 1 Day Regardless of ADV" },
          desc: {
            zh: "普通 1-Day VaR 假设明天随时能按市价砍掉全部仓位。如果某只冷门信用债或小盘股你的持仓占 15 天总成交量（15×ADV），强平需要好几周时间且价差扩宽 10 倍，必须做分期流动性加权。",
            en: "Standard 1-day VaR assumes instant exit at mid. If your position equals 15 days of ADV, exiting takes weeks under stressed spreads—requiring Liquidity-Adjusted VaR (L-VaR)."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：向一位工程总监解释「为什么一家银行就算把 99% VaR 控制在 100 万美元以内，还是有可能在某一天一次性亏掉 5 亿美元破产」？",
          en: "Feynman Check: Explain to an Engineering VP how a trading desk with a strict $1M 99%-VaR limit can still blow up for $500M in a single week."
        },
        guide: {
          zh: "参考表达：99% VaR 只是一条「发生概率阈值线」：它相当于承诺「一年 250 天里有 247 天亏损不会超过 100 万」。但对于剩下那最倒霉的 1%（一年约 2.5 天），VaR 对亏损上限没有任何约束！如果交易员专门卖极度虚值的末日灾难保险（平时每天稳赚 1 万，一旦市场暴跌 20% 就赔 5 亿），在 99% 分位数以内一切风平浪静，VaR 看起来极低；直到那 1% 的黑天鹅降临才暴露全部毁灭性尾部。这正是监管机构要求改用统计尾部平均损失 Expected Shortfall 并加压力测试的根本原因。",
          en: "Reference: 99% VaR only promises that on 99% of days losses stay below $1M—it places ZERO cap on how bad the worst 1% of days can be! A trader selling deep out-of-the-money crash puts earns steady pennies 99% of the time (reporting tiny VaR) while accumulating a $500M cliff inside the 1% tail. That's why coherent Expected Shortfall (which averages the entire tail) and stress scenarios are mandatory."
        }
      },
      topics: [
        { id: "s14-01", en: "Correlation Breakdown in Crises", zh: "危机时刻的相关性飙升与分散化失效", tier: "Core", startHere: true, gloss: { zh: "市场恐慌与统一去杠杆导致平时低相关的资产瞬间同向暴跌（相关性趋近 1）。", en: "De-leveraging panics force normally uncorrelated assets to sell off together near ρ → 1." } },
        { id: "s14-02", en: "Historical Simulation VaR", zh: "历史模拟法 VaR", tier: "Core", startHere: true, gloss: { zh: "直接将历史真实收益率逐日套用到当前持仓重算损益取分位数，天然保留肥尾与相关性。", en: "Non-parametric VaR replaying past return vectors directly onto current portfolio positions." } },
        { id: "s14-03", en: "Mapping Positions to Risk Factors", zh: "持仓向底层风险因子的映射降维", tier: "Core", startHere: true, gloss: { zh: "将成千上万只具体证券按敏感度映射到几十个核心利率、信用与股票因子上统一算险。", en: "Projecting thousands of individual instruments onto a compact set of core risk factors." } },
        { id: "s14-04", en: "VaR Backtesting and the Kupiec Test", zh: "VaR 事后检验与 Kupiec 失败比例测试", tier: "Core", startHere: true, gloss: { zh: "统计实际超额亏损穿透 VaR 的次数及聚集度（Christoffersen），校验风控模型是否失真。", en: "Likelihood-ratio testing whether observed VaR exception counts match the target confidence level." } },
        { id: "s14-05", en: "Euler Allocation of Portfolio Risk", zh: "组合风险的欧拉（Euler）边际归因分解", tier: "Advanced", startHere: true, gloss: { zh: "利用一阶齐次函数欧拉定理，将总 VaR/ES 无残差地精确分摊至每个策略或交易员。", en: "Exact additive attribution of portfolio VaR/ES to individual desks via Euler's homogeneous theorem." } },
        { id: "s14-06", en: "Extreme Value Theory for Tail Risk", zh: "刻画极端尾部黑天鹅的极值理论（EVT）", tier: "Advanced", startHere: true, gloss: { zh: "利用块最大值（GEV）或超阈值峰值（GPD）对稀疏极端事件做渐近外推建模。", en: "Modeling rare catastrophic tails asymptotically via GEV block maxima or POT Generalized Pareto." } },
        { id: "s14-07", en: "Drawdown Duration and Time Under Water", zh: "回撤持续期与水下创新高等待时间", tier: "Core", startHere: false },
        { id: "s14-08", en: "EWMA Volatility and RiskMetrics", zh: "指数加权移动平均（EWMA）波动率与 RiskMetrics", tier: "Core", startHere: false },
        { id: "s14-09", en: "Lower Partial Moments", zh: "下偏矩（LPM）下行风险度量", tier: "Core", startHere: false },
        { id: "s14-10", en: "Semideviation and Downside Risk", zh: "半方差（Semideviation）与下行波动率", tier: "Core", startHere: false },
        { id: "s14-11", en: "The Diversification Ratio", zh: "分散化比率（加权波动率 / 组合总波动率）", tier: "Core", startHere: false },
        { id: "s14-12", en: "The Square-Root-of-Time Rule", zh: "时间平方根（√T）风险缩放法则及其局限", tier: "Core", startHere: false },
        { id: "s14-13", en: "Variance-Covariance VaR", zh: "参数化方差-协方差 VaR（Delta-Normal）", tier: "Core", startHere: false },
        { id: "s14-14", en: "Aggregating Risk Across Books and Desks", zh: "跨台子跨资产全局风险聚合", tier: "Advanced", startHere: false },
        { id: "s14-15", en: "Backtesting Expected Shortfall", zh: "Expected Shortfall 的可回测性检验", tier: "Advanced", startHere: false },
        { id: "s14-16", en: "Component VaR", zh: "成分 VaR（Component VaR）", tier: "Advanced", startHere: false },
        { id: "s14-17", en: "Conditional Drawdown at Risk", zh: "条件在险回撤（CDaR）", tier: "Advanced", startHere: false },
        { id: "s14-18", en: "Cornish-Fisher VaR", zh: "引入偏度与峰度修正的 Cornish-Fisher VaR", tier: "Advanced", startHere: false },
        { id: "s14-19", en: "Coskewness and Cokurtosis", zh: "高阶协偏度与协峰度风险", tier: "Advanced", startHere: false },
        { id: "s14-20", en: "CoVaR and Marginal Expected Shortfall", zh: "系统性传染风险：CoVaR 与边际预期损失（MES）", tier: "Advanced", startHere: false },
        { id: "s14-21", en: "Delta-Gamma VaR for Option Books", zh: "期权账簿的二阶 Delta-Gamma VaR", tier: "Advanced", startHere: false },
        { id: "s14-22", en: "Distortion Risk Measures", zh: "扭曲风险度量（Distortion Risk Measures）", tier: "Advanced", startHere: false },
        { id: "s14-23", en: "Evaluating Volatility Forecasts", zh: "波动率预测评估（Mincer-Zarnowitz 与 QLIKE）", tier: "Advanced", startHere: false },
        { id: "s14-24", en: "Filtered Historical Simulation", zh: "波动率过滤历史模拟法（FHS）", tier: "Advanced", startHere: false },
        { id: "s14-25", en: "Incremental VaR", zh: "新增一笔交易的增量 VaR（Incremental VaR）", tier: "Advanced", startHere: false },
        { id: "s14-26", en: "Liquidity-Adjusted VaR", zh: "考虑平仓周期与价差扩张的流动性 VaR", tier: "Advanced", startHere: false },
        { id: "s14-27", en: "Monte Carlo VaR", zh: "全重定价蒙特卡洛 VaR", tier: "Advanced", startHere: false },
        { id: "s14-28", en: "Peaks Over Threshold and the Generalised Pareto Distribution", zh: "超阈值峰值（POT）与广义帕累托分布（GPD）", tier: "Advanced", startHere: false },
        { id: "s14-29", en: "Spectral Risk Measures", zh: "谱风险度量（Spectral Risk Measures）", tier: "Advanced", startHere: false },
        { id: "s14-30", en: "Tail Dependence Coefficients", zh: "极值尾相关性系数（Copula Tail Dependence）", tier: "Advanced", startHere: false },
        { id: "s14-31", en: "The Hill Estimator and the Tail Index", zh: "Hill 尾指数估计量", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 15: FACTOR MODELS ===================== */
    {
      id: "s15",
      num: 15,
      phase: "phase4",
      diagramKey: "s15",
      title: { zh: "多因子模型与风险归因", en: "Factor Models" },
      subtitle: {
        zh: "套利定价理论（APT）、Barra 股票风险模型、基本面 vs 统计因子、因子中性化与因子动物园危机",
        en: "APT, Barra equity risk models, fundamental vs statistical PCA factors, neutralization, and the Factor Zoo"
      },
      thesis: {
        zh: "把 3,000 只股票的收益率分解成 K ≈ 40 个公共因子（市场、行业、规模、价值、动量等）的线性组合加上特质残差，不仅将协方差矩阵参数从 450 万降维到几千个，更让多空对冲基金能把不想要的公共风格 Beta 精准清零。",
        en: "Factor models project 3,000 stock returns onto ~40 common factors (Market, Industries, Size, Value, Momentum) plus idiosyncratic noise—shrinking covariance parameters from 4.5M down to thousands while letting funds neutralize unintended style exposures."
      },
      sweAnalogy: {
        headline: {
          zh: "多因子模型 = 股票收益的线性降维嵌入（Embedding）；因子中性化 = 正交子空间投影",
          en: "Factor Model = Linear Low-Rank Matrix Factorization (Σ = XFXᵀ + Δ); Neutralization = Orthogonal Projection"
        },
        body: {
          zh: "面对 N = 3000 只股票，直接估计 `N×N` 协方差矩阵需要 450 万个参数（样本根本不够！）。因子模型就像机器学习里的低秩矩阵分解 `R = X·f + ε`：`X` 是 N×K 的因子暴露矩阵（规模/估值/行业），`F` 是 K×K 的因子协方差矩阵，特质风险矩阵 `Δ` 近似对角阵！把总协方差写成 `Σ = X·F·Xᵀ + Δ` 后，不仅矩阵必然正定可逆，做因子中性化也只是把信号向量投影到 X 的零空间 `α_neutral = (I − X(XᵀX)⁻¹Xᵀ)α`。",
          en: "Estimating 3,000×3,000 covariances directly needs 4.5M parameters! A Barra model applies low-rank matrix factorization `r = X·f + ε`, decomposing covariance into `Σ = XFXᵀ + Δ` (with diagonal specific risk Δ). Neutralizing unintended style exposures is literally projecting your alpha vector onto the orthogonal complement of X."
        },
        ddiaLink: {
          zh: "关联工程思维：线性代数低秩分解（SVD/PCA）与特征正交化",
          en: "Engineering link: Low-rank factorization (SVD/PCA) & orthogonal subspace projection"
        }
      },
      diagramTitle: {
        zh: "Barra 多因子模型分解架构：Σ = X·F·Xᵀ + Δ 与因子中性化投影图",
        en: "Barra Multi-Factor Decomposition (Σ = XFXᵀ + Δ) & Orthogonal Neutralization"
      },
      diagramCaption: {
        zh: "展示 N 只股票如何通过标准化的风格/行业/国家因子载荷矩阵 X（N×K），拆解为系统性公共因子收益 f（K×1）与互相独立的特质残差 ε（N×1）；底部展示多空策略通过回归去残差剥离市场与行业 Beta，仅保留纯特质 Alpha。",
        en: "Decomposes N stock returns via standardized exposure matrix X (N×K) into systematic style/industry factors f plus diagonal specific risk Δ, enabling orthogonal projection to strip hidden Beta and isolate pure Alpha."
      },
      concepts: [
        {
          label: "APT & BARRA STRUCTURE",
          title: { zh: "套利定价理论（APT）与 Barra 截面模型", en: "APT & Barra-Style Cross-Sectional Models" },
          desc: {
            zh: "CAPM 认为只有一个市场因子，APT 推广为多维系统风险因子。Barra 模型每天横向（Cross-sectional）跑加权最小二乘回归（WLS，按市值平方根加权并缩尾标准化），用已知公司特征作为因子载荷 X，反推出当天的因子收益率 f_t。",
            en: "APT extends single-beta CAPM to multiple priced risk factors. Barra models freeze known fundamentals/exposures X (standardized & winsorized) and run daily cross-sectional WLS regressions (weighted by √market_cap) to extract factor returns f_t."
          },
          sweNote: {
            zh: "注意方向：Fama-French 先按因子排序构造多空组合（时间序列回归求 Beta）；Barra 则先定义公司特征 X（截面回归求因子收益 f_t）。",
            en: "Key distinction: Fama-French builds portfolios then estimates betas via time-series; Barra defines exposures X then fits factor returns cross-sectionally."
          }
        },
        {
          label: "FUNDAMENTAL vs STATISTICAL",
          title: { zh: "基本面因子 vs 统计因子（PCA / IPCA）", en: "Fundamental vs Statistical Factor Models" },
          desc: {
            zh: "基本面模型（市值/PB/动量/GICS行业）可解释性极强、容易向 PM 解释为何今天亏钱，但对尚未归纳进教科书的新抱团主题（比如 AI 算力概念股共振）反应迟钝；统计因子模型直接对历史收益矩阵做 PCA/SVD，秒抓隐性共振但特征向量随窗口飘移且难以命名。",
            en: "Fundamental factors (Size/Value/Industries) are human-readable and stable, but lag novel market regimes (e.g., AI meme baskets). Statistical PCA/SVD factors capture emerging co-movements fast, at the cost of noisy, shifting eigenvectors."
          },
          sweNote: {
            zh: "前沿实践：IPCA（Instrumented PCA）或「基本面去残差后再对残差跑统计 PCA」结合两者优势。",
            en: "Hybrid: fit fundamental Barra factors first, then run PCA on residuals to catch hidden themes."
          }
        },
        {
          label: "FACTOR NEUTRALIZATION",
          title: { zh: "隐含因子暴露（Unintended Exposure）与因子对齐", en: "Unintended Exposures, Neutralization & Factor Alignment" },
          desc: {
            zh: "就算你写了一个表面看「Dollar Neutral（多 1 亿、空 1 亿）」的纯统计套利策略，如果多头全是高 Beta 小盘科技股、空头全是大盘高股息公用事业股，一旦利率飙升风格切换就会惨烈回撤！此外若 Alpha 研究与风控系统使用的因子集不一致（Factor Alignment Problem），优化器会无意把风险塞进风控看不见的缝隙里。",
            en: "Being Dollar-Neutral ($100M long / $100M short) does NOT mean risk-neutral! If longs lean small-cap growth and shorts lean large-cap value, style rotation wrecks you. And if your alpha factors misalign with your risk model's factors, the optimizer hides risk in blind spots."
          },
          sweNote: {
            zh: "防线：监控 Bias Statistic（实际波动 / 预测波动）：理想风险模型应在 0.9–1.1 之间，超出表示有隐藏未建模因子！",
            en: "Diagnostic: Bias Statistic (realized / predicted vol) outside [0.9, 1.1] flags missing risk factors."
          }
        },
        {
          label: "FACTOR ZOO & REPLICATION",
          title: { zh: "「因子动物园」与学术回测复现危机", en: "The Factor Zoo & Replication Crisis" },
          desc: {
            zh: "金融学术界过去三十年发表了 400 多个据称能稳定跑赢大盘的「显著因子」（Factor Zoo）。但 Harvey 等人证实，绝大多数因子只是多重假设检验过拟合（p-hacking）或集中存在于无法交易的微盘股中，扣完实盘交易成本与按多重检验调整 t-stat 门槛（t > 3.0）后超过半数立刻消亡。",
            en: "Academics published 400+ 'anomalies' (the Factor Zoo). Harvey et al. showed most fail once you raise the t-statistic hurdle above 3.0 for multiple-testing (data-mining) bias and exclude illiquid micro-caps."
          },
          sweNote: {
            zh: "软件工程对应：同一套测试集调 500 次超参数必然蒙出一个过拟合神模型；必须严格做样本外检验与多重检验校正（Deflated Sharpe）。",
            en: "ML parallel: running 500 backtests guarantees false positives—enforce Benjamini-Hochberg / Deflated Sharpe."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "截面上忘记「缩尾（Winsorize）」处理极端财务指标（如 P/E = 50,000）", en: "Skipping Winsorization on Raw Accounting Ratios Before Regression" },
          desc: {
            zh: "一只刚扭亏为盈微利 1 分钱的公司会导致市盈率或盈利变化率冲到上万倍，在截面回归中单凭这一只畸形股票就把整条因子斜率拽偏。必须先按 3 倍 MAD 或 1%/99% 分位数缩尾后再 Z-score 标准化。",
            en: "One firm with $0.001 EPS produces a 50,000x P/E outlier that hijacks the entire cross-sectional OLS slope! Always winsorize (e.g., 3×MAD) before Z-scoring."
          }
        },
        {
          title: { zh: "把「回测里的事后因子收益率」当成实时已知信号", en: "Using Full-Sample PCA Eigenvectors Across Historical Backtests" },
          desc: {
            zh: "对 2015–2025 年全样本跑一次 PCA 提取特征向量，然后用它回测 2016 年的风险对冲或因子策略，相当于让 2016 年的模型偷看了未来十年的行业轮动结构。所有统计因子必须严格采用滚动历史窗口（Expanding/Rolling Window）。",
            en: "Fitting PCA eigenvectors over the full 2015–2025 dataset leaks future regime covariance into 2016 backtests! Always estimate statistical factors strictly on trailing rolling windows."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么多空对冲基金经常要求策略做到对 Barra 行业与风格因子中性，如果只做到多空金额相等（Dollar Neutral）会有什么危险」？",
          en: "Feynman Check: Explain why Pod Shops demand Beta- and Style-neutral portfolios rather than settling for simple Dollar Neutrality ($100M Long / $100M Short)."
        },
        guide: {
          zh: "参考表达：买 1 亿高波动 AI 科技股同时卖空 1 亿低波动水电公用事业股，账面净市值虽然是 0（Dollar Neutral），但实际上你同时下了三大赌注：做多市场 Beta（科技股贝塔 1.8 vs 水电 0.4）、做多成长/动量因子、做多科技行业。一旦宏观加息或市场风格反转，这两边同时暴亏。多空对冲基金给基金经理高杠杆，是因为买方客户只要「纯粹的选股 Alpha」，不要替客户白白暴露在这些买 ETF 就能便宜拿到的公共因子风险上。",
          en: "Reference: Long $100M high-beta AI tech vs Short $100M low-beta utilities is Dollar Neutral ($0 net), yet carries huge Market Beta (1.8 vs 0.4), Growth/Momentum tilt, and Tech sector risk. If rates spike and styles rotate, both legs bleed simultaneously. Multi-manager funds give PMs high leverage ONLY if they strip out cheap public factor betas via Barra neutralization so investors get pure idiosyncratic alpha."
        }
      },
      topics: [
        { id: "s15-01", en: "Arbitrage Pricing Theory", zh: "套利定价理论（APT）", tier: "Advanced", startHere: true, gloss: { zh: "无套利条件下资产预期回报必定是其对多维系统性风险因子敞口的线性函数。", en: "No-arbitrage theorem tying expected returns linearly to systematic factor sensitivities." } },
        { id: "s15-02", en: "Barra-Style Equity Risk Models", zh: "Barra 多因子股票风险模型架构", tier: "Advanced", startHere: true, gloss: { zh: "以标准化基本面风格与行业特征为载荷矩阵，通过截面回归每日剥离因子与特质风险。", en: "Cross-sectional equity risk model decomposing variance into style/industry factors + specific risk." } },
        { id: "s15-03", en: "Estimating the Factor Covariance Matrix", zh: "因子协方差矩阵的稳健估计", tier: "Advanced", startHere: true, gloss: { zh: "利用指数加权、Newey-West 自相关修正与特征值调整缓解多因子矩阵噪音。", en: "Estimating factor covariance using EWMA decay, Newey-West lag adjustment, and eigen-cleaning." } },
        { id: "s15-04", en: "Fundamental vs Statistical Factor Models", zh: "基本面因子模型 vs 统计（PCA）因子模型", tier: "Advanced", startHere: true, gloss: { zh: "可解释性强的预设特征暴露对比自动捕获未知市场共振的纯数据驱动隐因子。", en: "Interpretable pre-specified attribute models vs data-driven latent PCA covariance factors." } },
        { id: "s15-05", en: "The Factor Zoo and the Replication Crisis", zh: "「因子动物园」与学术界可复现危机", tier: "Advanced", startHere: true, gloss: { zh: "多重数据挖掘、微盘股幻觉与交易成本如何淘汰了绝大多数已发表异象因子。", en: "Why multiple testing, micro-cap illusions, and trading costs invalidate most published anomalies." } },
        { id: "s15-06", en: "Unintended Factor Exposures", zh: "策略无意中携带的隐含因子暴露", tier: "Core", startHere: false },
        { id: "s15-07", en: "Beta Estimation Error", zh: "历史 Beta 估计误差与均值回归", tier: "Advanced", startHere: false },
        { id: "s15-08", en: "Beta Shrinkage: Blume and Vasicek", zh: "Beta 收缩修正：Blume 与 Vasicek 贝叶斯法", tier: "Advanced", startHere: false },
        { id: "s15-09", en: "Characteristic Portfolios", zh: "特征组合（Characteristic Portfolios）", tier: "Advanced", startHere: false },
        { id: "s15-10", en: "Conditional and Time-Varying Betas", zh: "条件时变 Beta 建模", tier: "Advanced", startHere: false },
        { id: "s15-11", en: "Cross-Sectional Factor Return Regressions", zh: "截面因子收益率加权回归", tier: "Advanced", startHere: false },
        { id: "s15-12", en: "Decomposing Portfolio Risk by Factor", zh: "按公共因子与特质风险拆解组合波动率", tier: "Advanced", startHere: false },
        { id: "s15-13", en: "Determining the Number of Factors", zh: "如何确定最优统计因子个数 K（Bai-Ng / RMT）", tier: "Advanced", startHere: false },
        { id: "s15-14", en: "Estimating Specific (Idiosyncratic) Risk", zh: "个股特质残差风险估计与收缩", tier: "Advanced", startHere: false },
        { id: "s15-15", en: "Factor Neutralisation", zh: "正交投影与多空组合因子中性化", tier: "Advanced", startHere: false },
        { id: "s15-16", en: "Factor-Mimicking Portfolios", zh: "因子模仿组合（Factor-Mimicking Portfolios）", tier: "Advanced", startHere: false },
        { id: "s15-17", en: "Hedging Factor Exposures", zh: "使用 ETF 或期货对冲组合因子敞口", tier: "Advanced", startHere: false },
        { id: "s15-18", en: "Instrumented Principal Component Analysis", zh: "带工具变量主成分分析（IPCA）", tier: "Advanced", startHere: false },
        { id: "s15-19", en: "Macroeconomic Factor Models", zh: "宏观经济变量（通胀/利率）驱动因子模型", tier: "Advanced", startHere: false },
        { id: "s15-20", en: "Profitability and Investment Factors", zh: "盈利能力（RMW）与投资风格（CMA）因子", tier: "Advanced", startHere: false },
        { id: "s15-21", en: "Pure Factor Portfolios", zh: "纯因子组合（仅对单一因子暴露为 1 其余为 0）", tier: "Advanced", startHere: false },
        { id: "s15-22", en: "Residual Correlation and Missing Factors", zh: "特质残差相关性诊断与遗漏因子探测", tier: "Advanced", startHere: false },
        { id: "s15-23", en: "Sector and Country Factors", zh: "行业与国家哑变量因子", tier: "Advanced", startHere: false },
        { id: "s15-24", en: "Standardising and Winsorising Factor Exposures", zh: "因子载荷的缩尾去极值与 Z-Score 标准化", tier: "Advanced", startHere: false },
        { id: "s15-25", en: "The Bias Statistic for Risk Model Testing", zh: "检验风险模型准确度的 Bias Statistic", tier: "Advanced", startHere: false },
        { id: "s15-26", en: "The Carhart Four-Factor Model", zh: "Carhart 四因子模型（引入动量 UMD）", tier: "Advanced", startHere: false },
        { id: "s15-27", en: "The Factor Alignment Problem", zh: "Alpha 信号与风控因子不一致的对齐盲区", tier: "Advanced", startHere: false },
        { id: "s15-28", en: "The Gibbons-Ross-Shanken Test", zh: "Gibbons-Ross-Shanken（GRS）联合检验", tier: "Advanced", startHere: false },
        { id: "s15-29", en: "The q-Factor Model", zh: "Hou-Xue-Zhang q-因子投资模型", tier: "Advanced", startHere: false },
        { id: "s15-30", en: "Validating a Risk Model", zh: "生产级风险模型的全面验证框架", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 16: FIRMS & ROLES ===================== */
    {
      id: "s16",
      num: 16,
      phase: "phase4",
      diagramKey: "s16",
      title: { zh: "量化机构版图与职业角色", en: "Firms & Roles" },
      subtitle: {
        zh: "买方 vs 卖方、多策略 Pod Shop 机制、自营高频做市商、薪酬经济学以及 QR / QD / QT 分工",
        en: "Buy-side vs sell-side, multi-manager Pod Shops, HFT prop market makers, comp economics, and QR/QD/QT"
      },
      thesis: {
        zh: "同样写量化代码，在投行 Desk Quant、高盛/Citadel 等多经理平台 Pod Shop、Jane Street/Optiver 自营做市商、或贝莱德 Long-Only 资管中，你的技术栈、考核指标（PnL vs Infra）与奖金结构截然不同。",
        en: "Quant engineering isn't monolithic: working as a Desk Quant at a bank, a QD inside a multi-manager Pod Shop, an HFT systems engineer at a prop market maker, or a quant dev at a long-only manager entails completely different latencies, incentives, and pay curves."
      },
      sweAnalogy: {
        headline: {
          zh: "Pod Shop = 共享强风控底座的 Multi-Tenant 微服务集群；Desk Quant vs Central Quant = 业务线研发 vs 平台基建",
          en: "Pod Shop = Multi-Tenant Platform With Strict Rate/Drawdown Quotas; Desk vs Central = Product Eng vs Core Infra"
        },
        body: {
          zh: "用硅谷科技大厂组织架构一眼看穿华尔街：Pod Shop（Millennium / Citadel / Point72）把全公司算力、数据、执行和风控平台做成共享底座（Central Infra），上面跑着几百个互不通信的独立 Pod 微服务——每个 Pod 拥有独立资金配额，触发 5%–10% 回撤红线就像 Pod 发生 OOM 立刻被平台强杀（Stop-Out），活下来的 Pod 拿走净利润的 15%–20% 分成；而自营 HFT（Jane Street / HRT / Jump）没有外部客户（不用看管理费脸色），全员共享一个超大单一策略库。",
          en: "Pod Shops (Millennium, Citadel, Balyasny) run like a multi-tenant cloud: central teams provide market data, execution, and risk orchestration, while siloed Pods get independent capital quotas, strict drawdown kill-switches (5%–10%), and ~15%–20% net PnL payouts. Prop HFT shops (Jane Street, HRT, Optiver) trade proprietary capital with zero outside LPs, enabling deep firm-wide collaboration on ultra-low-latency C++/FPGA stacks."
        },
        ddiaLink: {
          zh: "关联工程视角：强隔离多租户配额（Pod）vs 单体极致共享内核（Prop HFT）",
          en: "Org architecture: Isolated multi-tenant Pod quotas vs unified shared-alpha Prop stack"
        }
      },
      diagramTitle: {
        zh: "量化机构生态矩阵与 QR / QD / QT / Risk Quant 协同工作流",
        en: "Quant Industry Ecosystem Map & QR / QD / QT / Risk Quant Collaboration"
      },
      diagramCaption: {
        zh: "上半部分按资金来源（外部 LP vs 自营资本）与交易频率划分四大类机构（Long-Only、Multi-Manager Pod、Prop/HFT、Sell-Side 投行）；下半部分展示量化研究员（QR）、量化开发（QD）、量化交易员（QT）与风控量化（Risk）之间的每日生产闭环。",
        en: "Top: Industry quadrants by capital source (LP vs Prop) and frequency (Long-Only, Multi-Manager Pod, Prop/HFT, Sell-Side). Bottom: Daily loop linking Quant Researcher (QR), Quant Developer (QD), Quant Trader (QT), and Risk Quant."
      },
      concepts: [
        {
          label: "FIRM ARCHETYPES",
          title: { zh: "四大机构类型：对冲基金、自营做市商、公募资管与投行", en: "Hedge Funds, Prop Shops, Asset Managers & Banks" },
          desc: {
            zh: "1) 传统长仓资管（BlackRock/Vanguard）：管理费低、规模万亿、追相对基准跟踪误差；2) 对冲基金（2/20 收费）：追绝对正收益与高夏普；3) 自营高频做市商（Jane Street/Optiver/HRT）：纯自有资金博弈毫秒微秒级流动性；4) 卖方投行交易台（GS/JPM）：服务机构客户报价并消化库存风控。",
            en: "1) Long-Only (BlackRock): low bps fees on trillions, beat benchmark with low tracking error. 2) Hedge Funds: charge management + performance fees for uncorrelated alpha. 3) Prop/HFT (Jane Street/HRT/Optiver): trade firm equity at µs/ms horizons. 4) Sell-Side Banks: quote institutional OTC derivatives and manage inventory."
          },
          sweNote: {
            zh: "Senior SWE 最容易切入的入口：Prop Shop 交易基建（C++/Rust/FPGA/网络）、Pod Shop 平台 QD、或对冲基金数据/研究平台团队。",
            en: "Best Senior SWE entry ramps: Low-latency C++/Rust systems at Prop/HFT, Central Data/Execution QD at Pods."
          }
        },
        {
          label: "POD & PASS-THROUGH",
          title: { zh: "多经理 Pod Shop 与 Pass-Through 经济学", en: "The Pod Model & Pass-Through Economics" },
          desc: {
            zh: "平台基金把底层几十上百个低相关性策略 Pod 捆绑成一条平稳直线般的净值曲线，因此能向主经纪商借入 5–10 倍高杠杆放大收益！为了抢最顶尖的 PM 和研究员，平台普遍采用费用转嫁（Pass-Through）：软件、行情、员工奖金直接从基金费用里扣，剩下再分超额业绩。",
            en: "Multi-manager platforms combine dozens of orthogonal market-neutral Pods into a smooth equity curve, unlocking 5x–10x Prime Broker leverage. Under Pass-Through fee structures, cloud/data/compensation expenses pass directly to fund LPs so top talent can receive aggressive payouts."
          },
          sweNote: {
            zh: "职业风险提醒：Pod 的考核周期极短（半年到一年），触及硬性回撤上限就会整组被砍，节奏高压但回报直接挂钩。",
            en: "Career reality: Pods face tight drawdown triggers (e.g., 5% soft cut, 8% kill)—high upside, zero patience for multi-year slumps."
          }
        },
        {
          label: "QR vs QD vs QT vs RISK",
          title: { zh: "核心岗位分工：QR、QD、QT 与 Desk/Central Quant", en: "QR, QD, QT, Risk Quant & Desk vs Central" },
          desc: {
            zh: "QR（研究员）负责数据挖掘、统计建模与 Alpha/定价模型原型；QD（量化开发）负责把研究原型变成低延迟、零 Bug、回测实盘一致（Zero Research-Prod Skew）的生产引擎与数据管道；QT（量化交易员）在盘中监控执行算法、管理库存与突发异常处理；Desk Quant 紧贴交易台快速迭代，Central Quant 负责全公司通用核心库。",
            en: "QR discovers signals & models; QD engineers ultra-reliable backtest/live engines, data pipelines, and low-latency execution with zero research-prod skew; QT runs live books, monitors anomalies, and tunes risk; Desk Quants embed directly with traders while Central Quants build shared firm-wide infra."
          },
          sweNote: {
            zh: "高级工程师护城河：消除「Python 研究代码 vs C++ 实盘代码」两套实现导致的逻辑分歧，往往是 QD 最值钱的价值所在。",
            en: "Senior SWE superpower: eliminating Python-research vs C++-live implementation skew!"
          }
        },
        {
          label: "COMPENSATION ECONOMICS",
          title: { zh: "量化行业到底怎么发工资和奖金？", en: "How Quants Actually Get Paid" },
          desc: {
            zh: "与科技大厂靠 RSU 股票涨跌不同，量化行业绝大多数用全现金或递延现金分红（几乎没有可上市变现的股权）。基本工资（Base）有上限，真正拉开几十倍差距的是与公司/交易台年度实现净利润（Realized PnL）挂钩的 Bonus（以及部分老牌基金的递延跟投池）。",
            en: "Unlike Big Tech RSUs, quant pay is overwhelmingly cash (plus deferred fund-linked bonuses). Base salaries cap early; total comp scales nonlinearly with firm or Pod realized PnL, Sharpe quality, and seat leverage."
          },
          sweNote: {
            zh: "切记区分「Formulaic PnL Cut（写进合同的利润提成）」与「Discretionary Bonus（老板主观年终奖）」。",
            en: "Key negotiation point: contractual formulaic PnL % cut (PMs/top QRs) vs discretionary firm bonus pool (Central Infra)."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "把科技大厂的「追求代码大而全优雅抽象」照搬进高频或 Desk 团队", en: "Over-Engineering Big-Tech Microservices Into a Latency-Critical Desk" },
          desc: {
            zh: "在 10 微秒生死线的高频交易里，虚函数多态、动态内存分配（malloc）、JSON 序列化或 Kafka 跨进程跳转都是致命延迟炸弹；而在快速试错的 Desk Quant 面前，花三个月搭一套过度设计的框架也会错过市场窗口。",
            en: "In 10µs prop systems, heap allocations, virtual calls, and microservice hops kill edge; on a fast-moving desk, over-abstracting a framework misses the trade window completely. Match architecture to the exact latency & iteration SLA."
          }
        },
        {
          title: { zh: "忽视「零回测-实盘偏差（Research-Production Parity）」的隐性价值", en: "Maintaining Separate Research and Production Codebases That Silently Diverge" },
          desc: {
            zh: "研究团队用 Pandas 随手写一版未来数据清洗脚本，工程团队用 C++ 重写实盘版本，结果上线后滑点和边界条件处理差了一丁点，一个月亏损上百万都查不出原因。统一核心特征算子库是高级工程师的核心贡献。",
            en: "Rewriting QR Python prototypes into separate C++ live code creates subtle rounding/edge-case skew that silently bleeds PnL. Sharing a single C++/Rust core wrapped via pybind11 eliminates parity bugs."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么高盛这样的投行更在意服务客户报价的对冲成本，Citadel 这样的 Pod 基金对回撤极其残酷，而 Jane Street 这样的自营做市商却愿意在非金融背景的工程师身上砸重金」？",
          en: "Feynman Check: Explain how the business models of a Sell-Side Bank, a Pod Shop Hedge Fund, and a Prop Market Maker shape what each one rewards in a Senior Software Engineer."
        },
        guide: {
          zh: "参考表达：三者的商业引擎完全不同：投行赚的是帮机构客户承接风险和做市的价差费，受严厉资本金监管限制，核心需要算得准、不违约、风控合规；Pod 基金赚的是高杠杆放大后的稳定超额收益（用低相关性多 Pod 换高杠杆），所以任何单个 Pod 一旦跌破 5%–10% 就会破坏整体杠杆安全，必须无情砍仓，工程重点在海量数据治理、因子风控与高效回测；而自营做市商没有外部客户，完全靠自己的速度和定价系统在公开市场上抢微秒级价差，每一纳秒延迟、每一次系统不宕机都直接变成白花花的现金利润，所以软件工程本身就是直接的 Alpha 印钞机。",
          en: "Reference: Each firm optimizes a different money-making engine. Sell-side banks intermediate client flow under heavy regulatory capital rules—rewarding accurate pricing & risk systems. Multi-manager Pods stack uncorrelated market-neutral teams to safely run 5x–10x leverage—requiring ruthless drawdown stop-outs and rock-solid central data/risk infra. Prop HFT market makers trade only their own equity on lit exchanges—every microsecond shaved off latency or bug prevented directly captures spread from competitors, turning world-class systems engineering into literal alpha."
        }
      },
      topics: [
        { id: "s16-01", en: "Hedge Funds: Structure and Economics", zh: "对冲基金结构与管理费/业绩提成经济学", tier: "Foundational", startHere: true, gloss: { zh: "GP/LP 有限合伙架构、2/20 费用模式、高水位线（High-Water Mark）与赎回锁定机制。", en: "GP/LP structure, management vs performance fees, high-water marks, and pass-through models." } },
        { id: "s16-02", en: "How Quants Get Paid", zh: "量化从业者的薪酬与奖金体系", tier: "Foundational", startHere: true, gloss: { zh: "Base 薪资、自由裁量奖金、合同制 PnL 分成与递延兑现机制如何随角色与机构变化。", en: "How base caps, discretionary pools, formulaic PnL cuts, and deferrals vary across firm types." } },
        { id: "s16-03", en: "Map of the Quant Industry", zh: "量化金融行业全景版图", tier: "Foundational", startHere: true, gloss: { zh: "从长仓公募、多策略对冲基金、自营做市商到投行交易台的完整生态坐标系。", en: "Navigating long-only asset managers, hedge funds, prop/HFT shops, and sell-side desks." } },
        { id: "s16-04", en: "Proprietary Trading Firms", zh: "纯自营交易机构（Prop Shops）运作模式", tier: "Foundational", startHere: false },
        { id: "s16-05", en: "Asset Managers, Pensions and the Long-Only World", zh: "传统公募资管、养老金与长仓世界", tier: "Foundational", startHere: false },
        { id: "s16-06", en: "Bank Trading Desks and the Sell Side", zh: "投行交易台与卖方做市生态", tier: "Foundational", startHere: false },
        { id: "s16-07", en: "Desk Quant vs Central Quant", zh: "台前 Desk Quant vs 中央平台 Central Quant", tier: "Foundational", startHere: false },
        { id: "s16-08", en: "Electronic Market-Making Firms", zh: "电子化高频做市商（Citadel Sec / Optiver / JS）", tier: "Foundational", startHere: false },
        { id: "s16-09", en: "High, Mid and Low Frequency Shops", zh: "高频、中频与低频量化机构技术栈对比", tier: "Foundational", startHere: false },
        { id: "s16-10", en: "Systematic vs Discretionary Investing", zh: "系统化量化投资 vs 主观基本面投资（含 Quantamental）", tier: "Foundational", startHere: false },
        { id: "s16-11", en: "The Pod and Multi-Manager Model", zh: "多经理平台基金（Pod Shop）运转法则", tier: "Foundational", startHere: false },
        { id: "s16-12", en: "The Portfolio Manager", zh: "投资组合经理（PM）的角色与考核", tier: "Foundational", startHere: false },
        { id: "s16-13", en: "The Quant Developer", zh: "量化开发工程师（QD）：高频、回测与数据基建", tier: "Foundational", startHere: false },
        { id: "s16-14", en: "The Quant Researcher", zh: "量化研究员（QR）：信号、统计与定价研究", tier: "Foundational", startHere: false },
        { id: "s16-15", en: "The Quant Trader", zh: "量化交易员（QT）：盘中执行与风控调参", tier: "Foundational", startHere: false },
        { id: "s16-16", en: "The Risk Quant", zh: "风险量化专家（Risk Quant）：极限风控与独立监督", tier: "Foundational", startHere: false }
      ]
    }
  ],

  /* ==================== 24-TERM WALL STREET <-> SWE ROSETTA STONE GLOSSARY ==================== */
  glossary: [
    {
      term: "Delta (Δ) & Greeks",
      zhTerm: "希腊字母与敏感度导数",
      category: "Derivatives",
      stageId: "s07",
      def: {
        zh: "衍生品价格对标的股价（Delta 一阶、Gamma 二阶）、时间（Theta）与波动率（Vega）的偏导数，是动态对冲的指令坐标。",
        en: "Partial derivatives of an option price wrt spot (Delta, Gamma), time (Theta), and implied vol (Vega)."
      },
      sweAnalogy: {
        zh: "相当于定价函数的一阶雅可比与二阶海森矩阵；用 AAD（反向传播）可一次性算出全部梯度。",
        en: "Jacobian & Hessian of the pricing function—computed in one reverse pass via AAD (backprop)."
      }
    },
    {
      term: "Risk-Neutral Measure (Q)",
      zhTerm: "风险中性测度 Q",
      category: "Pricing",
      stageId: "s06",
      def: {
        zh: "让所有资产贴现价格变成鞅的数学等价概率测度，使衍生品价值等于该测度下到期赔付的期望贴现值。",
        en: "Equivalent martingale probability measure under which discounted asset prices are martingales—eliminating drift μ."
      },
      sweAnalogy: {
        zh: "就像为了简化积分而做的「坐标系换元（Coordinate Transform）」，并不是真的假设人类不怕风险。",
        en: "A mathematical coordinate transform for replication—never confuse it with real-world forecasting measure P."
      }
    },
    {
      term: "Limit Order Book (LOB)",
      zhTerm: "限价订单簿",
      category: "Microstructure",
      stageId: "s09",
      def: {
        zh: "交易所按价格-时间优先排队维护的双向未成交限价指令池，最优买价（Bid）与最优卖价（Ask）之间形成买卖价差。",
        en: "Two-sided priority queue of resting limit orders sorted by price-time priority, defining Bid, Ask, and depth."
      },
      sweAnalogy: {
        zh: "两棵有序价格树（Bids 降序、Asks 升序），每个价位挂载一个 FIFO 双向链表 + HashMap O(1) 撤单索引。",
        en: "Sorted Bid/Ask price trees pointing to intrusive FIFO doubly-linked lists with O(1) HashMap cancel lookup."
      }
    },
    {
      term: "Adverse Selection / Markout",
      zhTerm: "逆向选择与事后漂移度量",
      category: "Market Making",
      stageId: "s10",
      def: {
        zh: "做市商挂单被信息更灵通或速度更快的对手吃掉后，价格紧接着朝不利方向走，导致看似赚了价差实则亏损。",
        en: "Getting filled right before market price moves against you—measured via post-trade Markout drift curves."
      },
      sweAnalogy: {
        zh: "相当于缓存节点来不及失效（Cache Invalidation Race），被高频读请求白嫖了过时报价。",
        en: "A stale-cache race condition where faster callers exploit your un-updated quote before Cancel arrives."
      }
    },
    {
      term: "CCP & Novation",
      zhTerm: "中央对手方与合约更替",
      category: "Institutions",
      stageId: "s05",
      def: {
        zh: "交易达成瞬间，清算所介入买卖双方之间成为各自唯一对手方，实现多边净额轧差与统一保证金防违约。",
        en: "Clearinghouse steps into every matched trade post-execution, replacing bilateral credit risk with O(N) netting."
      },
      sweAnalogy: {
        zh: "把 O(N²) 点对点网状耦合重构成 O(N) 星型消息总线 + 幂等净额合并器。",
        en: "Refactors an O(N²) mesh topology into an O(N) central message broker with multilateral netting."
      }
    },
    {
      term: "Bi-Temporal / Point-in-Time",
      zhTerm: "双时态与无前视时间快照",
      category: "Market Data",
      stageId: "s04",
      def: {
        zh: "同时记录「事实发生时间」与「市场/系统首次知晓时间」，杜绝财报重述或历史补录污染过往回测信号。",
        en: "Tracking both Valid Time and Known Time so backfills/restatements never leak future data into past simulations."
      },
      sweAnalogy: {
        zh: "类似数据库 MVCC 快照隔离读：`WHERE valid_at <= T AND known_at <= T`。",
        en: "Database MVCC snapshot isolation for historical replay: `valid_at <= T AND known_at <= T`."
      }
    },
    {
      term: "DV01 / PV01",
      zhTerm: "基点价值（美元久期）",
      category: "Fixed Income",
      stageId: "s02",
      def: {
        zh: "收益率曲线平行上移 1 个基点（0.01%）时债券或组合美元净值的变化量，是跨期限对冲的通用尺度。",
        en: "Dollar value change of a bond or rates book for a 1 bp (0.01%) parallel shift in yield."
      },
      sweAnalogy: {
        zh: "类似系统里按「单位延迟敏感度」归一化各异构组件，让 2 年债和 10 年债能公平配平。",
        en: "Normalizes heterogeneous bonds onto one hedging unit so 2Y and 10Y legs neutralize evenly."
      }
    },
    {
      term: "Bootstrapping (Curves)",
      zhTerm: "零息曲线自举剥离",
      category: "Fixed Income",
      stageId: "s02",
      def: {
        zh: "从短端零息票据出发，利用已求得的近期贴现因子逐层向远期求解附息债隐含零息利率的无套利算法。",
        en: "Iterative forward-substitution solving zero-coupon discount factors from short maturities out to long bonds."
      },
      sweAnalogy: {
        zh: "按到期时间拓扑排序后对下三角线性方程组做 O(N) 前向代换求解。",
        en: "Topological forward substitution down a lower-triangular cash-flow matrix."
      }
    },
    {
      term: "Repo & Stock Loan (Special)",
      zhTerm: "回购融资与高息难借券",
      category: "Financing",
      stageId: "s01",
      def: {
        zh: "以证券作抵押拆借现金（Repo）或反过来借出特定稀缺股票供做空（Specials，借券费极高甚至负回扣）。",
        en: "Collateralized cash borrowing (Repo) or scarce-security borrowing (Stock Loan Specials with high borrow rates)."
      },
      sweAnalogy: {
        zh: "借券做空如同申请一把可能随时被抢占回收（Recall）且按秒计费的分布式租约锁。",
        en: "Shorting is holding a revocable distributed lease whose fee spikes under pool contention."
      }
    },
    {
      term: "Covered Interest Parity (CIP)",
      zhTerm: "抛补利率平价",
      category: "FX",
      stageId: "s03",
      def: {
        zh: "远期汇率与即期汇率之比必须匹配两国利率之比，否则可通过借低息币换汇并锁死远期实现无风险套利。",
        en: "Arbitrage identity forcing FX forward points to offset the interest rate differential between two currencies."
      },
      sweAnalogy: {
        zh: "跨币种账本之间的无套利守恒约束；一旦由于银行通道拥堵出现偏差即表现为 Cross-Currency Basis。",
        en: "Cross-currency conservation invariant; balance-sheet congestion shows up as Cross-Currency Basis."
      }
    },
    {
      term: "Basis Point (bp / bps)",
      zhTerm: "基点（万分之一）",
      category: "Conventions",
      stageId: "s04",
      def: {
        zh: "1 bp = 0.01% = 0.0001；100 bps = 1%。在利率、利差、交易滑点与借券费率领域比百分比更常用。",
        en: "1 bp = 0.01% = 0.0001 (100 bps = 1%). Universal precision unit for yields, spreads, and slippage."
      },
      sweAnalogy: {
        zh: "避免写 `0.0003` 时少写或多写一个零引发 10x 灾难的工程语音单位（“3 个 bps”）。",
        en: "Like saying '300 microseconds' instead of '0.0003 seconds'—prevents costly decimal-place typos."
      }
    },
    {
      term: "Implementation Shortfall",
      zhTerm: "执行缺口（IS）",
      category: "Execution / TCA",
      stageId: "s11",
      def: {
        zh: "真实成交组合与「决策瞬间零成本成交的纸面组合」之差，囊括延误、冲击、佣金与未成交机会成本。",
        en: "Total slippage vs Decision Price: sum of delay drift, market impact, commissions, and missed-fill opportunity cost."
      },
      sweAnalogy: {
        zh: "端到端真实业务延迟指标（从用户点击到 DB 落盘），而不是单看某个子微服务的局部耗时。",
        en: "True end-to-end SLA metric from decision trigger to settled fill, immune to local benchmark gaming."
      }
    },
    {
      term: "Permanent vs Temporary Impact",
      zhTerm: "永久冲击 vs 临时冲击",
      category: "Execution / TCA",
      stageId: "s11",
      def: {
        zh: "大单消耗局部盘口导致的短暂价格回弹（临时）vs 暴露大买家意图引起的市场公允中枢永久上移（永久）。",
        en: "Transient liquidity depletion that mean-reverts after trading stops vs permanent information repricing."
      },
      sweAnalogy: {
        zh: "瞬时流量排队毛刺（恢复后消失）vs 永久修改下游全局状态机水位。",
        en: "Transient queue spike that drains vs permanent state mutation in market consensus."
      }
    },
    {
      term: "Microprice",
      zhTerm: "微观中间价",
      category: "Microstructure",
      stageId: "s09",
      def: {
        zh: "结合买一/卖一挂单量不平衡加权修正后的瞬时公允价估计，比简单 `(Bid+Ask)/2` 更有短期预测力。",
        en: "Queue-imbalance weighted fair price estimate outperforming naive `(Bid+Ask)/2` at sub-second horizons."
      },
      sweAnalogy: {
        zh: "基于双向积压队列长度计算的加权均衡预估指针。",
        en: "Queue-pressure weighted fair-value estimator derived from L1/L2 depth asymmetry."
      }
    },
    {
      term: "Inventory Skewing",
      zhTerm: "库存偏斜报价",
      category: "Market Making",
      stageId: "s10",
      def: {
        zh: "做市商随净持仓增加主动向不利侧下调/上调买卖报价中心，利用被动成交低成本去库存。",
        en: "Shifting Bid/Ask quote center away from accumulated inventory q so passive counterparties mean-revert your book."
      },
      sweAnalogy: {
        zh: "带反馈控制环的动态背压调节器（Backpressure Pricing），避免队列溢出触发硬强平。",
        en: "Proportional feedback controller applying price backpressure before hitting hard inventory caps."
      }
    },
    {
      term: "Information Leakage",
      zhTerm: "意图泄漏 / 信号暴露",
      category: "Execution",
      stageId: "s12",
      def: {
        zh: "母单拆分过于规律或挂单过大被高频捕食者识别出后续买盘方向，遭抢跑抬价导致成本飙升。",
        en: "Detectable child-order patterns tipping off HFT predators to front-run your remaining parent order."
      },
      sweAnalogy: {
        zh: "算法发包周期暴露出的「时序侧信道（Timing Side-Channel）」，需靠随机抖动与暗池混淆防御。",
        en: "A timing/size side-channel attack on your execution scheduler—mitigated with jitter and dark pools."
      }
    },
    {
      term: "Expected Shortfall (ES / CVaR)",
      zhTerm: "预期尾部损失",
      category: "Risk",
      stageId: "s14",
      def: {
        zh: "在最坏 (1−α) 极端尾部情景下的平均预期亏损，克服了 VaR 盲视尾部深度且不满足次可加性的致命缺陷。",
        en: "Expected loss conditional on exceeding the VaR threshold—coherent, convex, and tail-severity aware."
      },
      sweAnalogy: {
        zh: "不仅仅看 p99 阈值线，而是统计所有突破 p99 的长尾异常请求平均耗时。",
        en: "Average latency across all requests worse than p99, rather than just reporting the p99 cutoff."
      }
    },
    {
      term: "Covariance Shrinkage",
      zhTerm: "协方差矩阵收缩",
      category: "Portfolio",
      stageId: "s13",
      def: {
        zh: "将充满噪声的样本协方差矩阵向低维结构目标矩阵拉近（如 Ledoit-Wolf），防止矩阵求逆爆炸。",
        en: "Blending noisy sample covariance with a structured target matrix (`δF + (1−δ)S`) to stabilize Σ⁻¹."
      },
      sweAnalogy: {
        zh: "高维线性系统里的经典 L2 / Ridge 正则化，牺牲微弱偏差换取方差骤降。",
        en: "Classic Ridge / L2 regularization trading slight bias for huge out-of-sample variance reduction."
      }
    },
    {
      term: "Kelly Criterion",
      zhTerm: "凯利准则",
      category: "Portfolio",
      stageId: "s13",
      def: {
        zh: "最大化长期复利对数增长率的理论最优杠杆比率 `f* = μ / σ²`；实盘常乘以 0.25–0.5 安全系数防爆仓。",
        en: "Log-wealth growth maximizing leverage `f* = μ / σ²`; scaled to Fractional Kelly (0.25–0.5x) for estimation safety."
      },
      sweAnalogy: {
        zh: "信息论信道容量与最优赌注分配的跨界结晶（Bell Labs 同源理论）。",
        en: "Born at Bell Labs alongside Shannon's information theory—optimal compounding under uncertainty."
      }
    },
    {
      term: "Barra Factor Model",
      zhTerm: "Barra 多因子风险模型",
      category: "Factors",
      stageId: "s15",
      def: {
        zh: "将成千上万只股票映射为几十个公共风格/行业因子的线性载荷加特质风险：`Σ = XFXᵀ + Δ`。",
        en: "Decomposes equity covariance into ~40 style/industry factors plus diagonal idiosyncratic variance (`XFXᵀ + Δ`)."
      },
      sweAnalogy: {
        zh: "将 O(N²) 稠密矩阵降维成低秩因子嵌入 `X` + 稀疏对角残差 `Δ`。",
        en: "Low-rank matrix factorization turning an intractable dense N×N covariance into compact factor embeddings."
      }
    },
    {
      term: "Information Coefficient (IC)",
      zhTerm: "信息系数",
      category: "Alpha / Portfolio",
      stageId: "s13",
      def: {
        zh: "横截面上策略预测信号与股票未来真实超额收益率之间的相关系数（常见优秀日频 IC 仅在 0.02–0.06）。",
        en: "Cross-sectional correlation between predicted alpha scores and realized forward returns (good daily IC is ~0.03–0.05!)."
      },
      sweAnalogy: {
        zh: "量化不是高精度图像识别（AUC 0.99），而是极低信噪比下靠广度大数定律（IR ≈ IC·√Breadth）聚沙成塔。",
        en: "Unlike 99%-accuracy ML, quant lives in ultra-low-SNR regimes scaling edge via `IR ≈ IC · √N_bets`."
      }
    },
    {
      term: "Implied Volatility (IV) Smile",
      zhTerm: "隐含波动率微笑",
      category: "Pricing",
      stageId: "s08",
      def: {
        zh: "从不同行权价期权市价反解 BS 公式得到的波动率呈 U 形或倾斜曲线，反映市场对尾部跳空的额外定价。",
        en: "Strike-dependent implied volatilities backed out of BS, capturing fat-tail crash risk and skew."
      },
      sweAnalogy: {
        zh: "BS 公式只是统一编码协议；市场用不同行权价的 IV 数值来表达非高斯真实分布形状。",
        en: "BS is just the codec; the IV curve encodes the market's non-Gaussian tail shape."
      }
    },
    {
      term: "Pod Shop / Multi-Manager",
      zhTerm: "多经理平台基金",
      category: "Industry",
      stageId: "s16",
      def: {
        zh: "由中央平台统一提供基建与严格风控，旗下数十至数百个相互隔离独立交易组（Pod）各自运作并按业绩分成。",
        en: "Platform hedge fund (Millennium/Citadel) giving siloed trading Pods shared infra, high leverage, and strict drawdown cuts."
      },
      sweAnalogy: {
        zh: "运行严格资源配额与 OOM Kill-Switch 的多租户微服务集群。",
        en: "Multi-tenant compute cluster enforcing strict drawdown kill-switches per isolated Pod."
      }
    },
    {
      term: "Research–Prod Parity",
      zhTerm: "研究与实盘一致性",
      category: "Quant Engineering",
      stageId: "s16",
      def: {
        zh: "确保离线回测使用的信号逻辑、数据清洗、成本模型与实盘低延迟执行引擎产生完全一致的行为，消除幻觉收益。",
        en: "Guaranteeing offline backtest research logic matches live production execution tick-for-tick with zero skew."
      },
      sweAnalogy: {
        zh: "就像用同一套确定性状态机源码既跑仿真重放（Replay）又跑线上服务（类似 DDIA 事件溯源）。",
        en: "Running the exact same deterministic event-sourced core in both historical replay and live production."
      }
    }
  ]
};
