/* ============================================================
   QuantMemo Route 03: Switching From Software or Science (Part 1: Stages 01-08)
   Bilingual (ZH / EN) · Senior Software Engineer Mental Models
   ============================================================ */

window.QUANT_DATA_P1 = {
  phases: [
    {
      id: "phase1",
      roman: "PHASE I",
      range: { zh: "阶段 01 – 05", en: "Stages 01 – 05" },
      title: { zh: "第一篇：资产类别与市场基石", en: "Asset Classes, Conventions & Market Institutions" },
      desc: {
        zh: "先搞清真实世界里究竟在交易什么（股票、债券、外汇），数据清洗与报价有哪些坑，以及一笔交易从下单到清算如何流经交易所与中央对手方（CCP）。",
        en: "Before pricing models or alphas, master what is actually traded (Equities, Rates, FX), how messy market data & conventions work, and how trades clear through exchanges, prime brokers, and CCPs."
      }
    },
    {
      id: "phase2",
      roman: "PHASE II",
      range: { zh: "阶段 06 – 08", en: "Stages 06 – 08" },
      title: { zh: "第二篇：衍生品定价与动态对冲", en: "Options Theory, Greeks & Pricing Models" },
      desc: {
        zh: "理解无套利定价的本质：期权价格不是猜未来涨跌，而是复制成本；Greeks 是 Taylor 展开的敏感度导数；定价模型是将离散市场隐含波动率拟合为连续曲面的数值计算引擎。",
        en: "Grasp no-arbitrage pricing: options are priced by replication cost rather than directional forecasts. Greeks are Taylor-series sensitivities, and pricing models are numerical engines calibrated to live implied volatility."
      }
    },
    {
      id: "phase3",
      roman: "PHASE III",
      range: { zh: "阶段 09 – 12", en: "Stages 09 – 12" },
      title: { zh: "第三篇：微观结构、做市与执行算法", en: "Order Books, Market Making & Execution" },
      desc: {
        zh: "进入高频与低延迟工程师最熟悉的领域：限价订单簿（LOB）本质上是双端优先队列事件流；做市商靠赚取买卖价差但承担逆向选择风险；执行算法要在市场冲击与时间风险间求解最优调度。",
        en: "Where systems engineering meets trading: a limit order book is a dual priority-queue state machine fed by L3 events; market makers earn spread while dodging toxic flow; execution algos optimize impact vs urgency."
      }
    },
    {
      id: "phase4",
      roman: "PHASE IV",
      range: { zh: "阶段 13 – 16", en: "Stages 13 – 16" },
      title: { zh: "第四篇：组合构建、风控、因子与行业图谱", en: "Portfolio, Risk, Factors & Quant Industry" },
      desc: {
        zh: "把单个策略升维成工业级投资组合：在协方差矩阵噪声与交易成本约束下分配资金，用尾部指标（VaR/ES）与多因子模型（Barra）剥离隐含风险，并定位你在对冲基金与自营做市商中的角色。",
        en: "Scale signals into institutional portfolios: allocate capital under noisy covariance matrices and transaction costs, decompose risk with VaR/ES and Barra factor models, and map roles across pods, banks, and prop shops."
      }
    }
  ],

  stages: [
    /* ===================== STAGE 01: EQUITIES ===================== */
    {
      id: "s01",
      num: 1,
      phase: "phase1",
      diagramKey: "s01",
      title: { zh: "股票市场", en: "Equities" },
      subtitle: {
        zh: "所有权索取权、ETF 申赎套利、融券做空机制与公司行为对价格序列的影响",
        en: "Residual claims, ETF create/redeem arbitrage, stock loan economics, and corporate actions"
      },
      thesis: {
        zh: "股票不是屏幕上的随机数序列，而是具有投票权、分红权、拆合股演化历史且受做空借券供给约束的法律实体凭证。",
        en: "A stock is not a pure random walk ticker: it is a legal residual claim with dividends, splits, index-inclusion flows, and hard-to-borrow financing constraints."
      },
      sweAnalogy: {
        headline: {
          zh: "把股票看作「永续分红的状态对象」+「带物理交割与借贷锁的资产图谱」",
          en: "Think of Equities as Stateful Perpetual Claims with Borrowing Locks & ETF Microservice Wrappers"
        },
        body: {
          zh: "在后端系统里，做空就像向借贷池申请一把带有动态费率（Borrow Fee）的分布式锁，随时可能被出借方 Recall（强行收回）。而 ETF 则是聚合底层一篮子股票的「可套利包装器」：一旦 ETF 价格偏离成分股净值（NAV），授权参与人（AP）就能通过 Create/Redeem 原子批处理接口抹平价差。",
          en: "Shorting a stock is like acquiring a revocable lease on a scarce resource: you pay a dynamic borrow rate and risk a sudden Recall. Meanwhile, an ETF acts like a wrapper microservice over a basket of underlying tickers—Authorized Participants run Create/Redeem atomic swaps whenever ETF price diverges from basket NAV."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 05（数据演化）与 Ch 12（事件流物化视图）",
          en: "Maps to DDIA Ch 05 (Schema/Data Evolution) & Ch 12 (Materialized Views)"
        }
      },
      diagramTitle: {
        zh: "ETF 申赎套利闭环与融券做空资金流图解",
        en: "ETF Create/Redeem Arbitrage Loop & Stock Loan Shorting Flow"
      },
      diagramCaption: {
        zh: "左半部分展示当 ETF 溢价时，授权参与人（AP）买入一篮子成分股并向发行人申购 ETF 份额后在二级市场卖出，实现无风险基差收敛；右半部分展示做空者向主经纪商借券、卖出得现金并按日支付借券费/负回扣（Negative Rebate）与替代股息。",
        en: "Left: When an ETF trades above NAV, an AP buys the underlying basket, delivers it to the issuer for new ETF shares (Create), and sells ETF shares to collapse the premium. Right: Short sellers borrow shares via a Prime Broker, post cash collateral, and pay borrow fees plus manufactured dividends."
      },
      concepts: [
        {
          label: "OWNERSHIP & RISK PREMIUM",
          title: { zh: "剩余索取权与股权风险溢价（ERP）", en: "Residual Claim & Equity Risk Premium" },
          desc: {
            zh: "破产清算时债权人先拿钱，股东拿剩下的（剩余索取权）。正因为承担更高不确定性，长期而言股票预期回报必须高于无风险国债，这段超额补偿就是股权风险溢价。",
            en: "Debt holders get paid first in bankruptcy; equity holders hold the residual claim. To compensate for bearing bottom-of-the-stack volatility, equities command an expected excess return over risk-free rates (ERP)."
          },
          sweNote: {
            zh: "类比：股权 = 优先级最低的 Callback，但享有上不封顶的 Upside；ERP ≈ E[R_equity] − R_f（历史约 4%–6%）。",
            en: "Formula: ERP = E[R_equity] - R_f (historically ~4%–6% annualized)."
          }
        },
        {
          label: "ETF ARBITRAGE",
          title: { zh: "ETF 一二级市场申购/赎回套利", en: "ETF Creation & Redemption Mechanism" },
          desc: {
            zh: "ETF 价格之所以紧贴净值（NAV），靠的不是发行人管制，而是授权参与人（AP）可以在一级市场用一篮子股票实物换 ETF（Create）或反过来拆成股票（Redeem）。",
            en: "ETF prices track NAV not by rule, but via Authorized Participants (APs) who swap baskets of underlying stocks for ETF shares (Creation) or vice versa (Redemption) in primary markets."
          },
          sweNote: {
            zh: "套利条件：|P_ETF - NAV| > 申赎手续费 + 篮子买卖价差 + 冲击成本。跨市场（如美股交易 A 股 ETF）时区错位会导致显著溢价。",
            en: "Arb trigger: |P_ETF - NAV| > basket spread + fees. Timezone mismatch (US-listed China ETFs) creates persistent basis."
          }
        },
        {
          label: "STOCK LOAN & SHORTING",
          title: { zh: "融券池、Rebate 与「硬借券（Special）」", en: "Stock Loan, Rebates & Hard-to-Borrow Specials" },
          desc: {
            zh: "做空必须先找到可借股票（Locate）。普通大盘股（GC）借券费极低，现金抵押还能拿接近无风险利率的利息回扣（Rebate）；热门散户抱团股借券枯竭时变成 Special，借券费飙升甚至出现负回扣。",
            en: "Shorting requires an upfront Locate. General Collateral (GC) stocks earn positive cash-collateral interest (Rebate), while crowded shorts go 'Special' with negative rebates (you pay high annualized borrow fees)."
          },
          sweNote: {
            zh: "工程坑：回测若忽略 Hard-to-Borrow 费率（可达 20%–100%+ 年化）和 Recall 风险，做空因子策略几乎全军覆没。",
            en: "Backtest trap: ignoring 20%–100%+ annualized borrow fees on specials makes paper short-alpha unrealizable."
          }
        },
        {
          label: "CORPORATE ACTIONS",
          title: { zh: "公司行为与复权序列陷阱", en: "Corporate Actions & Price Adjustment" },
          desc: {
            zh: "拆股（1拆4）、现金分红、配股、分拆（Spin-off）都会在除权日导致股价「看似暴跌」，但股东真实总财富并未变化。量化回测必须同时保留未复权成交价与向后复权总收益序列。",
            en: "Splits, dividends, and spin-offs cause nominal price jumps on ex-dates with zero real wealth change. Quant pipelines need unadjusted prices for execution sizing and total-return adjusted prices for signal/PnL."
          },
          sweNote: {
            zh: "铁律：计算收益率与均线用复权价（Total Return），估算 Tick Size 与手续费用真实未复权价（Raw Price）。",
            en: "Rule: use adjusted prices for returns/indicators, raw unadjusted prices for tick size, share counts, and commissions."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "把「前复权价格」直接拿去做实盘撮合或滑点计算", en: "Using Backward-Adjusted Prices for Execution & Tick Math" },
          desc: {
            zh: "前复权会把十年前的股价乘以极小系数（甚至出现负股价！）。若拿它算最小变动价位（$0.01 Tick）或股数取整，信号和真实交易单量会完全错乱。",
            en: "Backward split/dividend adjustments can shrink historical prices below $0.01 (or even negative!). Never feed adjusted prices into tick-size rounding or commission models."
          }
        },
        {
          title: { zh: "忽略指数调入/调出日（Index Rebalance）的流动性畸变", en: "Ignoring Index Reconstitution & Closing Auction Spikes" },
          desc: {
            zh: "被动指数基金必须在生效日收盘竞价（Closing Auction）调仓，以实现零跟踪误差。这会在尾盘制造巨大但短暂的成交量脉冲，若策略误把它当成基本面信号就会接飞刀。",
            en: "Passive funds trade at the exact closing auction on rebalance days to minimize tracking error, creating massive temporary volume/price dislocations that aren't fundamental alpha."
          }
        },
        {
          title: { zh: "忽视小盘股流动性与 T+1 结算资金错配", en: "Underestimating Small-Cap Capacity & T+1 Settlement" },
          desc: {
            zh: "看似夏普比率高达 4.0 的小盘股策略，可能每天市场总成交额（ADV）只有几十万美元；此外，美国已切换到 T+1 结算，跨国 ADR/ETF 资金周转时差更敏感。",
            en: "A Sharpe-4 micro-cap backtest often hits a brick wall when constrained to <5% of Average Daily Volume (ADV). T+1 settlement also tightens cross-border ADR/ETF funding cycles."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：假设你向一位后端架构师解释「为什么一只跟踪标普500的 ETF 价格不会长期偏离其成分股总价，以及做空这只股票时借券费从何而来」？",
          en: "Feynman Check: Explain to a fellow backend engineer why an S&P 500 ETF stays pegged to its basket value, and why shorting an individual stock can suddenly fail or become expensive."
        },
        guide: {
          zh: "参考表达：ETF 就像一个支持「原子级打包/拆包」的包装接口：当 ETF 比一篮子成分股贵时，授权参与人（AP）买齐成分股打包换取 ETF 并卖出获利，从而把溢价压平。而做空相当于先向别人租借股票再卖出，正常股票租借池充足、成本极低；一旦大家都想空同一只股票导致池子枯竭，出借方就会把租金（Borrow Fee）抬高甚至随时收回股票（Recall），逼迫空头平仓。",
          en: "Reference: An ETF exposes an atomic pack/unpack interface (Create/Redeem) to Authorized Participants. Whenever ETF price drifts from its underlying basket, APs buy the cheaper side, convert via the issuer, and sell the richer side until parity returns. Shorting requires renting shares from a finite lending pool—when everyone crowds into the same short, inventory dries up, borrow fees spike, and lenders can recall shares anytime."
        }
      },
      topics: [
        { id: "s01-01", en: "What a Share of Stock Actually Is", zh: "股票份额的本质", tier: "Foundational", startHere: true, gloss: { zh: "公司净资产的剩余索取权与投票治理权凭证，而非单纯的价格数字。", en: "A legal residual claim on corporate cash flows and voting rights, subordinate to all debt." } },
        { id: "s01-02", en: "ADR Arbitrage and the Conversion Mechanism", zh: "ADR 套利与存托凭证转换机制", tier: "Core", startHere: true, gloss: { zh: "美股存托凭证（ADR）与本土正股可通过托管行双向转换，跨市价差受汇率与转换费约束。", en: "ADRs convert into local ordinary shares via depositary banks; arb bounds depend on FX and conversion fees." } },
        { id: "s01-03", en: "Dividend Arbitrage and Yield Enhancement", zh: "股息套利与收益增强", tier: "Core", startHere: true, gloss: { zh: "利用不同司法辖区预扣税率差异，在除息日前后通过借券或衍生品捕获税差收益。", en: "Capturing tax-treaty wedges around ex-dividend dates via securities lending or derivatives." } },
        { id: "s01-04", en: "Equal-Weight and Alternative Index Weighting", zh: "等权与替代性指数加权方法", tier: "Core", startHere: true, gloss: { zh: "相比市值加权自带追高属性，等权或基本面加权天然执行「高抛低吸」再平衡。", en: "Unlike cap-weighting (momentum tilt), equal/fundamental weights implicitly rebalance contrarian style." } },
        { id: "s01-05", en: "ETF Creation and Redemption", zh: "ETF 申购与赎回机制", tier: "Core", startHere: true, gloss: { zh: "授权参与人通过一篮子实物股票与 ETF 份额的双向互换，维持一级与二级市场价格锚定。", en: "APs swap baskets of underlying shares for ETF units (and back) to keep ETF price anchored to NAV." } },
        { id: "s01-06", en: "How an Equity Index Is Built", zh: "股票指数是如何编制的", tier: "Core", startHere: true, gloss: { zh: "通过准入筛选、自由流通市值加权与除数（Divisor）连续性调整构造可跟踪基准。", en: "Built from eligibility screens, free-float market-cap weights, and divisor continuity adjustments." } },
        { id: "s01-07", en: "IPO Bookbuilding and Allocation", zh: "IPO 询价建账与配售机制", tier: "Core", startHere: true, gloss: { zh: "承销商向机构路演收集价格-需求曲线并人为压低发行价以奖励优质买方。", en: "Underwriters collect institutional demand curves and intentionally underprice to allocate to sticky investors." } },
        { id: "s01-08", en: "Takeover Defences and the Market for Corporate Control", zh: "反收购防御与公司控制权市场", tier: "Core", startHere: true, gloss: { zh: "毒丸计划、交错董事会等条款如何提高恶意收购门槛并影响并购套利赔率。", en: "Poison pills and staggered boards raise takeover friction and alter merger-arb spreads." } },
        { id: "s01-09", en: "The Economics of the Stock Loan Market", zh: "融券市场的经济学逻辑", tier: "Core", startHere: true, gloss: { zh: "托管机构出借长仓换取额外收益，卖空方以现金抵押换券并承担借券费与 Recall 风险。", en: "Custodians lend long inventory for yield while shorts post cash collateral and face borrow fees and recalls." } },
        { id: "s01-10", en: "The Equity Risk Premium", zh: "股权风险溢价（ERP）", tier: "Core", startHere: true, gloss: { zh: "投资者持有股票而非无风险国债所要求的事前超额预期回报。", en: "The expected excess return demanded by investors for holding risky equities over risk-free bonds." } },
        { id: "s01-11", en: "The Index Inclusion Effect", zh: "指数成分股纳入效应", tier: "Core", startHere: true, gloss: { zh: "新纳入标普500等指数的股票因被动基金强制买盘而在生效日前后产生显著超额波动。", en: "Forced buying by index trackers creates predictable price/volume pressure around inclusion dates." } },
        { id: "s01-12", en: "The Move to T+1 Settlement", zh: "向 T+1 结算周期的演进", tier: "Core", startHere: true, gloss: { zh: "成交后次日完成交割大幅压缩对手方敞口，但压缩了跨境外汇与借券对账窗口。", en: "Next-day settlement cuts counterparty credit risk but tightens FX funding and recall ops windows." } },
        { id: "s01-13", en: "The Small-Cap Liquidity Problem", zh: "小盘股流动性困境", tier: "Core", startHere: true, gloss: { zh: "小盘股因子溢价虽高，但买卖价差宽、日成交额低，资金容量极易见顶。", en: "Wide spreads and thin ADV mean small-cap alpha hits capacity limits fast under real execution." } },
        { id: "s01-14", en: "Authorised, Issued and Treasury Shares", zh: "授权股本、已发行股本与库存股", tier: "Foundational", startHere: false },
        { id: "s01-15", en: "Large, Mid, Small and Micro Cap Tiers", zh: "大盘、中盘、小盘与微盘股分层", tier: "Foundational", startHere: false },
        { id: "s01-16", en: "Regulation NMS and the NBBO", zh: "美国 NMS 法规与全美最佳买卖报价（NBBO）", tier: "Foundational", startHere: false },
        { id: "s01-17", en: "Accelerated Bookbuilds and Block Placements", zh: "加速簿记配售与大宗配股", tier: "Core", startHere: false },
        { id: "s01-18", en: "Adjusting Price History for Corporate Actions", zh: "针对公司行为的历史价格复权", tier: "Core", startHere: false },
        { id: "s01-19", en: "ADV Screens and Liquidity Tiering", zh: "日均成交额（ADV）筛选与流动性分级", tier: "Core", startHere: false },
        { id: "s01-20", en: "Buyback Execution and the Rule 10b-18 Safe Harbour", zh: "股票回购执行与 Rule 10b-18 安全港", tier: "Core", startHere: false },
        { id: "s01-21", en: "Control Premiums and Minority Discounts", zh: "控制权溢价与少数股权折价", tier: "Core", startHere: false },
        { id: "s01-22", en: "Country Classification: Developed, Emerging, Frontier", zh: "国家市场分类：发达、新兴与前沿市场", tier: "Core", startHere: false },
        { id: "s01-23", en: "Direct Listings and Reference Prices", zh: "直接上市与参考价格机制", tier: "Core", startHere: false },
        { id: "s01-24", en: "Dividend Withholding Tax and Treaty Rates", zh: "股息预扣税与税收协定税率", tier: "Core", startHere: false },
        { id: "s01-25", en: "Dual-Class Structures and Sunset Clauses", zh: "AB 股双重股权结构与日落条款", tier: "Core", startHere: false },
        { id: "s01-26", en: "Dual-Listed Company Structures", zh: "双重上市公司（DLC）架构", tier: "Core", startHere: false },
        { id: "s01-27", en: "Equity Index Futures and the Basis", zh: "股指期货与基差（Basis）", tier: "Core", startHere: false },
        { id: "s01-28", en: "ETF Premiums, Discounts and Tracking Difference", zh: "ETF 折溢价与跟踪偏离度", tier: "Core", startHere: false },
        { id: "s01-29", en: "Ex-Dividend Date Mechanics", zh: "除息日价格与权益机制", tier: "Core", startHere: false },
        { id: "s01-30", en: "Fails to Deliver and the Buy-In Process", zh: "交割失败（FTD）与强制买回机制", tier: "Core", startHere: false },
        { id: "s01-31", en: "Float-Adjusted Capitalisation Weighting", zh: "自由流通市值加权法", tier: "Core", startHere: false },
        { id: "s01-32", en: "GDRs and Rule 144A Placements", zh: "全球存托凭证（GDR）与 144A 私募配售", tier: "Core", startHere: false },
        { id: "s01-33", en: "GICS and ICB Sector Classification", zh: "GICS 与 ICB 行业分类标准", tier: "Core", startHere: false },
        { id: "s01-34", en: "Going Private and Voluntary Delisting", zh: "私有化与自愿退市", tier: "Core", startHere: false },
        { id: "s01-35", en: "Hard-to-Borrow Names and Specials", zh: "难借券标的与 Special 高息券", tier: "Core", startHere: false },
        { id: "s01-36", en: "Holding Company Discounts", zh: "控股公司折价现象", tier: "Core", startHere: false },
        { id: "s01-37", en: "How Short Selling Works", zh: "卖空交易的全流程运作", tier: "Core", startHere: false },
        { id: "s01-38", en: "Index Capping and Concentration Limits", zh: "指数权重上限与集中度约束", tier: "Core", startHere: false },
        { id: "s01-39", en: "Index Eligibility Screens", zh: "指数准入筛选规则", tier: "Core", startHere: false },
        { id: "s01-40", en: "Index Reconstitution Calendars and Effective Dates", zh: "指数定期调样日历与生效日", tier: "Core", startHere: false },
        { id: "s01-41", en: "Initial Public Offerings", zh: "首次公开募股（IPO）全貌", tier: "Core", startHere: false },
        { id: "s01-42", en: "IPO Lock-Up Expiry", zh: "IPO 限售股解禁效应", tier: "Core", startHere: false },
        { id: "s01-43", en: "Leveraged and Inverse ETFs", zh: "杠杆与反向 ETF（波动率损耗）", tier: "Core", startHere: false },
        { id: "s01-44", en: "Locates and Easy-to-Borrow Lists", zh: "寻券确认（Locate）与易借券清单", tier: "Core", startHere: false },
        { id: "s01-45", en: "Manufactured Dividends on Short Positions", zh: "空头仓位的替代股息（Manufactured Dividend）", tier: "Core", startHere: false },
        { id: "s01-46", en: "Opening and Closing Auctions", zh: "开盘集合竞价与收盘集合竞价", tier: "Core", startHere: false },
        { id: "s01-47", en: "Penny Stocks and Sub-Dollar Pricing", zh: "仙股与低于 1 美元的最小报价规则", tier: "Core", startHere: false },
        { id: "s01-48", en: "Preferred Shares", zh: "优先股的混合股债特征", tier: "Core", startHere: false },
        { id: "s01-49", en: "Proxy Voting Mechanics and Record Dates", zh: "代理投票机制与股权登记日", tier: "Core", startHere: false },
        { id: "s01-50", en: "Rehypothecation and Collateral Reuse", zh: "抵押品再质押（Rehypothecation）", tier: "Core", startHere: false },
        { id: "s01-51", en: "Securities Lending and Borrow Fees", zh: "证券借贷与借券费率定价", tier: "Core", startHere: false },
        { id: "s01-52", en: "Settlement, Clearing and T+1", zh: "清算、结算与 T+1 流程", tier: "Core", startHere: false },
        { id: "s01-53", en: "Shareholder Activism and Proxy Fights", zh: "激进股东行动主义与代理权争夺", tier: "Core", startHere: false },
        { id: "s01-54", en: "Short Interest and Days to Cover", zh: "空头持仓比例与回补天数（Days to Cover）", tier: "Core", startHere: false },
        { id: "s01-55", en: "Single-Stock Financing and Equity Repo", zh: "个股融资与股票回购协议", tier: "Core", startHere: false },
        { id: "s01-56", en: "SPAC Structure and the De-SPAC Process", zh: "SPAC 特殊目的收购公司结构", tier: "Core", startHere: false },
        { id: "s01-57", en: "Spin-Offs and Carve-Outs", zh: "业务分拆（Spin-Off）与剥离上市", tier: "Core", startHere: false },
        { id: "s01-58", en: "Stock Splits and Reverse Splits", zh: "拆股与合股机制", tier: "Core", startHere: false },
        { id: "s01-59", en: "Tender Offers and Takeover Mechanics", zh: "要约收购与并购交割机制", tier: "Core", startHere: false },
        { id: "s01-60", en: "The A-H Share Premium", zh: "A-H 股溢价之谜与资金管制", tier: "Core", startHere: false },
        { id: "s01-61", en: "The Greenshoe Option and Price Stabilisation", zh: "绿鞋机制（超额配售选择权）与护盘", tier: "Core", startHere: false },
        { id: "s01-62", en: "The Index Divisor and Continuity Adjustments", zh: "指数除数与基期连续性调整", tier: "Core", startHere: false },
        { id: "s01-63", en: "The Rebate Rate and Negative Rebates", zh: "现金抵押回扣率与负回扣", tier: "Core", startHere: false },
        { id: "s01-64", en: "Total Return Swaps and Delta One", zh: "总收益互换（TRS）与 Delta One 业务", tier: "Core", startHere: false }
      ]
    },

    /* ===================== STAGE 02: FIXED INCOME ===================== */
    {
      id: "s02",
      num: 2,
      phase: "phase1",
      diagramKey: "s02",
      title: { zh: "固定收益与利率", en: "Fixed Income" },
      subtitle: {
        zh: "净价/全价、收益率曲线自举（Bootstrapping）、久期凸性、回购融资与国债期货基差",
        en: "Clean/dirty pricing, zero-curve bootstrapping, duration & convexity, repo financing, and CTD basis"
      },
      thesis: {
        zh: "固收市场的核心不是预测单个债券涨跌，而是将未来离散现金流映射到同一条无套利贴现曲线（Zero Curve），并对利率曲线的水平、斜率与曲率风险做精准对冲。",
        en: "Fixed income is less about guessing single bond prices and more about mapping all cash flows onto one arbitrage-free discount curve, then hedging level, slope, and curvature shocks."
      },
      sweAnalogy: {
        headline: {
          zh: "收益率曲线 = 随时间变化的贴现 API；Bootstrapping = 按依赖拓扑序解三角形方程组",
          en: "Yield Curve = Time-Indexed Discount API; Bootstrapping = Topological Forward Substitution"
        },
        body: {
          zh: "债券报价（Clean Price）就像为了展示方便去掉了毫秒小数点，真实打款必须加上应计利息（Dirty Price）。而 Bootstrapping 零息曲线就像自底向上解析依赖 DAG：先用 3 个月、6 个月短期零息票据解出近期贴现因子 DF(t)，再代入 2 年期、5 年期附息债方程逐层剥离出远期零息利率。",
          en: "Bond quoting splits Clean Price (display) from Dirty Price (actual cash paid = Clean + Accrued Interest). Bootstrapping a zero curve works like forward substitution on a dependency DAG: solve short-end discount factors from bills first, then plug them into longer coupon bonds step by step."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 04（数值精度与浮点陷阱）与 Ch 11（DAG 拓扑计算）",
          en: "Maps to DDIA Ch 04 (Numeric Encoding) & Ch 11 (DAG Evaluation)"
        }
      },
      diagramTitle: {
        zh: "零息曲线自举流程、价格-收益率凸性曲率与 Repo 抵押循环图",
        en: "Zero-Curve Bootstrapping, Price-Yield Convexity & Repo Collateral Loop"
      },
      diagramCaption: {
        zh: "左上展示从国库券到长期附息债逐层求解贴现因子 DF(t) 的 Bootstrapping 链路；右上展示债券价格随利率下跌呈上凸曲线（正凸性让涨多跌少，而 MBS 因提前还款呈现负凸性）；底部展示 Repo 交易中「现金 ↔ 债券抵押品」双向拆借结构。",
        en: "Top-left: Bootstrapping discount factors DF(t) from short bills to long coupon bonds. Top-right: Price-yield convexity (positive convexity beats linear duration tangent; callable/MBS bonds exhibit negative convexity). Bottom: Repo cash-vs-collateral financing loop."
      },
      concepts: [
        {
          label: "CLEAN vs DIRTY & YTM",
          title: { zh: "净价、全价与到期收益率（YTM）", en: "Clean vs Dirty Price & Yield to Maturity" },
          desc: {
            zh: "为了不让债券价格在两次付息之间因每日累积利息而呈现锯齿状上升，市场屏幕统一报「净价（Clean）」，但交割付款时必须加上上次付息至今的应计利息（Dirty = Clean + Accrued）。YTM 则是让所有未来现金流现值等于全价的内部收益率。",
            en: "Markets quote Clean Price to remove the sawtooth jump of daily accrued interest, while settlement pays Dirty Price = Clean + Accrued. YTM is the single IRR equating discounted cash flows to the Dirty Price."
          },
          sweNote: {
            zh: "注意：YTM 假设所有中间票息都能按同一个 YTM 再投资，真实曲线并非平坦，因此需要零息曲线（Zero Curve）。",
            en: "Caveat: YTM assumes flat reinvestment at the exact same yield—real curves aren't flat, hence Zero Curves."
          }
        },
        {
          label: "DURATION & CONVEXITY",
          title: { zh: "久期、DV01 与凸性（Taylor 二阶展开）", en: "Duration, DV01 & Convexity" },
          desc: {
            zh: "对于软件工程师来说，久期和凸性就是价格函数 P(y) 对收益率 y 的一阶导数和二阶导数！DV01（基点价值）表示利率上升 1bp（0.01%）时债券跌多少钱，是对冲利率风险的通用单位。",
            en: "To an engineer, Duration and Convexity are simply the 1st and 2nd derivatives of Price P(y) with respect to yield y. DV01 measures exact dollar loss per 1 bp (0.01%) yield hike—the standard hedging unit."
          },
          sweNote: {
            zh: "公式：ΔP/P ≈ -D_mod · Δy + ½ · Convexity · (Δy)²；两只债券 DV01 相等才算「久期中性（Duration-Neutral）」。",
            en: "Taylor: ΔP/P ≈ -D_mod·Δy + 0.5·Conv·(Δy)². Match DV01 (not notional!) for duration-neutral trades."
          }
        },
        {
          label: "REPO & CTD BASIS",
          title: { zh: "回购融资（Repo）与最便宜可交割券（CTD）", en: "Repo Financing & Cheapest-to-Deliver (CTD)" },
          desc: {
            zh: "交易台买债券通常不掏全款，而是用刚买的债券作抵押做隔夜 Repo 借入现金（加杠杆）。国债期货允许空头从一篮子合资格债券中挑最划算的一只交割（CTD），多头隐含卖出了这个交割选择权。",
            en: "Bond desks finance longs via Repo (pledging the bond as collateral for cheap cash). Bond futures give shorts the option to deliver whichever eligible bond is Cheapest-to-Deliver (CTD) using fixed conversion factors."
          },
          sweNote: {
            zh: "CTD ≈ 寻找 argmin_i (DirtyPrice_i - FuturesPrice × CF_i)；利率大幅变动时会触发 CTD 切换（Switching Risk）。",
            en: "CTD ≈ argmin_i (Price_i - F * CF_i). Big yield moves flip which bond is CTD (switching convexity)."
          }
        },
        {
          label: "CURVE PCA & RELATIVE VALUE",
          title: { zh: "曲线三因子（水平/斜率/曲率）与利差交易", en: "Level, Slope, Curvature & Curve PCA" },
          desc: {
            zh: "对几十个期限的国债收益率做主成分分析（PCA），会发现超过 95% 的波动由前三个正交因子解释：平行移动（Level）、陡峭化/平坦化（Slope，如 2s10s）与蝶式弯曲（Curvature，如 2s5s10s）。",
            en: "Running PCA on treasury yields reveals >95% of variance comes from 3 orthogonal modes: parallel Level shifts, Slope twists (2s10s), and Curvature butterflies (2s5s10s)."
          },
          sweNote: {
            zh: "工程化：用前 3 个 PCA 特征向量可以对冲整个利率组合，比单看久期稳健得多。",
            en: "PCA hedging neutralizes PC1/PC2/PC3 exposures across an entire rates book in 3 linear equations."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "做曲线利差交易时按「面值等额（Cash-Neutral）」而非「DV01 等额（Duration-Neutral）」", en: "Sizing Curve Trades Cash-Neutral Instead of DV01-Neutral" },
          desc: {
            zh: "买 1000 万 2 年期国债同时空 1000 万 10 年期国债并不是对冲了利率！10 年期久期是 2 年期的约 4.5 倍，你实际上暴露在巨大的单边久期风险下。做 2s10s 陡峭交易必须使两边 DV01 相等。",
            en: "Long $10M of 2Y vs Short $10M of 10Y is NOT market-neutral—the 10Y has ~4.5x the DV01! Always match DV01 (not par notional) unless explicitly expressing a cash-neutral view."
          }
        },
        {
          title: { zh: "把 MBS 当成普通高息企业债，低估「负凸性」杀伤力", en: "Treating MBS Like Plain Bonds and Ignoring Negative Convexity" },
          desc: {
            zh: "利率大降时，房贷借款人会提前再融资还清贷款，导致 MBS 投资者本金提前回来只能低息再投资，上涨封顶；利率大升时借款人死不提前还，久期拉长跌得更惨——两边挨打。",
            en: "When rates drop, homeowners refinance early (capping MBS upside); when rates spike, prepayments halt and duration extends (accelerating losses). Standard analytical duration breaks completely—use Effective Duration & OAS."
          }
        },
        {
          title: { zh: "计息惯例（Day Count Conventions）差一天引发巨额对账偏差", en: "Ignoring Day-Count Conventions (ACT/360 vs 30/360 vs ACT/ACT)" },
          desc: {
            zh: "SOFR 货币市场按 ACT/360，美国公司债按 30/360，美国国债按 ACT/ACT。代码里写死 `/ 365.0` 会在百亿级利率台子里制造每天数万美元的幽灵 PnL 差异。",
            en: "Treasury uses ACT/ACT, corporates 30/360, SOFR money markets ACT/360. Hardcoding `/ 365` in a pricing engine causes instant multi-thousand-dollar P&L mismatches."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：用一阶导数和二阶导数的直觉，解释为什么「相同久期的两只债券，凸性更大的那只通常更贵」，以及为什么房贷支持证券（MBS）反而有负凸性？",
          en: "Feynman Check: Using calculus intuition, explain why higher convexity is valuable for two bonds of equal duration, and why Mortgage-Backed Securities (MBS) suffer from negative convexity."
        },
        guide: {
          zh: "参考表达：久期是价格-利率曲线在当前点的切线斜率。普通债券价格曲线像碗一样向上弯曲（正凸性）：当利率跌时，实际涨得比切线预测的多；利率涨时，跌得比切线预测的少，因此正凸性相当于白送一份波动率红利。而 MBS 相当于你持有一张普通债券的同时，免费送给了房主一个「利率下跌就提前按面值还钱」的看涨期权，利率越跌越涨不动，曲线向下弯曲（负凸性）。",
          en: "Reference: Duration is the tangent line to the Price-Yield curve. A bullet bond curves upward (positive convexity): you gain more when yields drop and lose less when yields rise than the tangent predicts. An MBS is a bond minus a homeowner's prepayment call option: when yields drop, borrowers refinance at par, capping your upside and bending the curve downward (negative convexity)."
        }
      },
      topics: [
        { id: "s02-01", en: "Bond Pricing and Accrued Interest", zh: "债券定价与应计利息", tier: "Foundational", startHere: true, gloss: { zh: "现金流贴现得全价（Dirty），减去累积票息得屏幕报价的净价（Clean）。", en: "Present value of cash flows gives Dirty Price; subtracting accrued coupon gives quoted Clean Price." } },
        { id: "s02-02", en: "Repo and Reverse Repo", zh: "正回购与逆回购融资", tier: "Foundational", startHere: true, gloss: { zh: "以债券作抵押借入短期现金的金融管道，是固定收益杠杆与融券的基础。", en: "Collateralized short-term borrowing (sell bond + agree to buy back); the plumbing of bond leverage." } },
        { id: "s02-03", en: "Yield to Maturity", zh: "到期收益率（YTM）", tier: "Foundational", startHere: true, gloss: { zh: "令所有未来票息与本金现值等于当前全价的唯一内部折现率。", en: "The single internal rate of return discounting all bond cash flows to match its Dirty Price." } },
        { id: "s02-04", en: "Bootstrapping the Zero Curve", zh: "零息收益率曲线自举法（Bootstrapping）", tier: "Core", startHere: true, gloss: { zh: "从短端零息券到长端附息债逐层求解无套利贴现因子的数值剥离算法。", en: "Sequential forward-substitution extracting arbitrage-free zero rates from short bills out to long coupons." } },
        { id: "s02-05", en: "Duration-Neutral vs Cash-Neutral Curve Trades", zh: "久期中性与现金中性曲线交易", tier: "Core", startHere: true, gloss: { zh: "曲线利差交易必须对齐两边 DV01（久期中性），而非对齐面值（现金中性）。", en: "Steepeners/flatteners match DV01 across legs to neutralize parallel level shocks, unlike par-matched trades." } },
        { id: "s02-06", en: "Effective Duration for Bonds With Embedded Options", zh: "含权债券的有效久期", tier: "Core", startHere: true, gloss: { zh: "当利率变化会改变现金流时（如可赎回债/MBS），只能通过有限差分重定价求久期。", en: "Finite-difference numerical duration required when cash flows themselves depend on yield levels." } },
        { id: "s02-07", en: "Emerging Market Hard vs Local Currency Debt", zh: "新兴市场硬通货债与本币债", tier: "Core", startHere: true, gloss: { zh: "美元计价主权债主要承担信用违约风险，本币债额外叠加上汇率与本地通胀风险。", en: "USD EM debt prices sovereign credit spread; local-currency debt adds FX and domestic inflation risk." } },
        { id: "s02-08", en: "Mortgage-Backed Securities", zh: "住房抵押贷款支持证券（MBS）", tier: "Core", startHere: true, gloss: { zh: "打包房贷现金流，核心痛点是借款人再融资导致的提前还款与负凸性风险。", en: "Pooled mortgage cash flows dominated by borrower prepayment optionality and negative convexity." } },
        { id: "s02-09", en: "Rich-Cheap Analysis From Fitted Curve Residuals", zh: "基于拟合曲线残差的债券相对价值分析", tier: "Core", startHere: true, gloss: { zh: "将个券实际收益率减去平滑拟合曲线（如样条），正残差偏便宜、负残差偏贵。", en: "Measuring idiosyncratic bond cheapness/richness as yield residuals off a smoothed spline curve." } },
        { id: "s02-10", en: "SOFR Compounding in Arrears Conventions", zh: "SOFR 后置复利计息惯例", tier: "Core", startHere: true, gloss: { zh: "后 LIBOR 时代，隔夜利率每日复利直到计息期末才确定最终应付利息。", en: "Post-LIBOR floating benchmarks compound daily overnight SOFR rates across the observation period." } },
        { id: "s02-11", en: "Spot, Par and Forward Curve Relationships", zh: "即期、平价与远期曲线数学关系", tier: "Core", startHere: true, gloss: { zh: "三条曲线携带完全等价的无套利信息，任意一条可由另外两条精确推导。", en: "Three mathematically equivalent projections of the same discount factor curve." } },
        { id: "s02-12", en: "The Expectations Hypothesis and Term Premium", zh: "预期假说与期限溢价", tier: "Core", startHere: true, gloss: { zh: "长期利率 = 未来短期利率市场预期均值 + 补偿久期波动的期限溢价。", en: "Long yields equal expected future short rates plus a risk-compensating term premium." } },
        { id: "s02-13", en: "Treasury Auction Mechanics and Bidding", zh: "国债一级市场拍卖机制与投标", tier: "Core", startHere: true, gloss: { zh: "荷兰式单一价格拍卖下，竞争性与非竞争性投标共同决定发行清算收益率。", en: "Single-price Dutch auctions clear competitive and non-competitive bids to set new issue yields." } },
        { id: "s02-14", en: "Affine Term Structure Models", zh: "仿射期限结构模型", tier: "Advanced", startHere: true, gloss: { zh: "令零息债对数价格为状态变量的线性函数，实现快速解析求解与动态拟合。", en: "Models where log bond prices are linear functions of latent factors, yielding closed-form curve dynamics." } },
        { id: "s02-15", en: "Bond Market Liquidity and Dealer Balance Sheets", zh: "债券市场流动性与做市商资产负债表约束", tier: "Advanced", startHere: true, gloss: { zh: "场外债券依赖做市商承接库存；受巴塞尔杠杆率（SLR）限制，危机时流动性骤降。", en: "OTC bond liquidity relies on dealer balance-sheet capacity; regulatory leverage ratios choke intermediation in stress." } },
        { id: "s02-16", en: "Bond Risk Premia and Return Predictability", zh: "债券风险溢价与收益可预测性", tier: "Advanced", startHere: true, gloss: { zh: "斜率较陡或远期利差偏高时，持有长债的超额回报在统计上显著高于短债滚存。", en: "Steep yield curves predict positive excess bond returns, contradicting pure expectations hypothesis." } },
        { id: "s02-17", en: "PCA Hedging of a Rates Book", zh: "利率账簿的 PCA 主成分对冲", tier: "Advanced", startHere: true, gloss: { zh: "对收益率曲线做正交分解，仅用 3 只代表性国债对冲全账簿 95%+ 波动。", en: "Orthogonalizing yield moves into Level/Slope/Curvature to hedge an entire rates book with 3 instruments." } },
        { id: "s02-18", en: "The Implied Repo Rate and Net Basis", zh: "隐含回购利率（IRR）与净基差", tier: "Advanced", startHere: true, gloss: { zh: "买入现货同时卖出期货的等效无风险融资回报，最高的券即成为 CTD。", en: "Annualized return of buying cash bond vs shorting future; highest IRR identifies the CTD bond." } },
        { id: "s02-19", en: "How the Treasury Market Works", zh: "美国国债市场运行全貌", tier: "Foundational", startHere: false },
        { id: "s02-20", en: "Agency and Supranational Bonds", zh: "机构债与超国家主权债", tier: "Core", startHere: false },
        { id: "s02-21", en: "Bond Amortization and Yield Accretion", zh: "债券溢折价摊销与收益增值", tier: "Core", startHere: false },
        { id: "s02-22", en: "Bond Carry and Rolldown", zh: "债券持有收益（Carry）与骑乘效应（Rolldown）", tier: "Core", startHere: false },
        { id: "s02-23", en: "Bond ETF Creation, Redemption and the NAV Basis", zh: "债券 ETF 申赎与净值基差", tier: "Core", startHere: false },
        { id: "s02-24", en: "Bond Future Rolls and Calendar Spreads", zh: "国债期货展期与跨期价差", tier: "Core", startHere: false },
        { id: "s02-25", en: "Bond Futures and the Cheapest to Deliver", zh: "国债期货与最便宜可交割券（CTD）", tier: "Core", startHere: false },
        { id: "s02-26", en: "Bond Portfolio Benchmarking and Index Tracking", zh: "债券组合基准与指数跟踪", tier: "Core", startHere: false },
        { id: "s02-27", en: "Bond Tender Offers and Liability Management", zh: "债券要约回购与负债管理", tier: "Core", startHere: false },
        { id: "s02-28", en: "Breakeven Analysis for Rates Trades", zh: "利率交易的盈亏平衡分析", tier: "Core", startHere: false },
        { id: "s02-29", en: "Breakeven Inflation and Real Yields", zh: "盈亏平衡通胀率与实际利率", tier: "Core", startHere: false },
        { id: "s02-30", en: "Callable and Putable Bonds", zh: "可赎回债与可回售债", tier: "Core", startHere: false },
        { id: "s02-31", en: "Campbell-Shiller Yield Curve Regressions", zh: "Campbell-Shiller 收益率曲线回归", tier: "Core", startHere: false },
        { id: "s02-32", en: "Caps, Floors and Collars", zh: "利率上限（Cap）、下限（Floor）与领口组合", tier: "Core", startHere: false },
        { id: "s02-33", en: "Compounding Frequency and Yield Conversions", zh: "复利频率与收益率换算", tier: "Core", startHere: false },
        { id: "s02-34", en: "Conversion Factors and the Invoice Price", zh: "转换因子（CF）与交割发票价格", tier: "Core", startHere: false },
        { id: "s02-35", en: "Covered Bonds", zh: "资产担保债券（Covered Bonds）", tier: "Core", startHere: false },
        { id: "s02-36", en: "Cross-Market Bond Spread Trades", zh: "跨国债市场利差交易", tier: "Core", startHere: false },
        { id: "s02-37", en: "Cubic Spline vs Piecewise Linear Curve Fitting", zh: "三次样条 vs 分段线性曲线拟合", tier: "Core", startHere: false },
        { id: "s02-38", en: "Discount Factors and Curve Interpolation", zh: "贴现因子与曲线插值算法", tier: "Core", startHere: false },
        { id: "s02-39", en: "Discount Margin for Floating Rate Notes", zh: "浮息债（FRN）的贴现利差", tier: "Core", startHere: false },
        { id: "s02-40", en: "DV01 and PV01", zh: "DV01 与 PV01 基点价值", tier: "Core", startHere: false },
        { id: "s02-41", en: "Electronic Bond Trading and RFQ Protocols", zh: "电子债券交易与询价（RFQ）协议", tier: "Core", startHere: false },
        { id: "s02-42", en: "Empirical Duration vs Analytical Duration", zh: "经验久期与解析久期", tier: "Core", startHere: false },
        { id: "s02-43", en: "Forward Rates and Implied Forwards", zh: "远期利率与隐含远期曲线", tier: "Core", startHere: false },
        { id: "s02-44", en: "General Collateral vs Special Repo", zh: "一般抵押（GC）与指定券（Special）回购", tier: "Core", startHere: false },
        { id: "s02-45", en: "Green and Sustainability-Linked Bonds", zh: "绿色债券与可持续发展挂钩债", tier: "Core", startHere: false },
        { id: "s02-46", en: "Haircuts and Collateral Management", zh: "抵押折扣率（Haircut）与抵押品管理", tier: "Core", startHere: false },
        { id: "s02-47", en: "Immunization and Duration Matching", zh: "免疫策略与久期匹配", tier: "Core", startHere: false },
        { id: "s02-48", en: "Inflation-Linked Bonds and TIPS", zh: "通胀挂钩债券与美国 TIPS", tier: "Core", startHere: false },
        { id: "s02-49", en: "Key Rate Durations", zh: "关键期限久期（KRD）", tier: "Core", startHere: false },
        { id: "s02-50", en: "Level, Slope and Curvature of the Curve", zh: "曲线的水平、斜率与曲率", tier: "Core", startHere: false },
        { id: "s02-51", en: "Liquidity Preference and Preferred Habitat", zh: "流动性偏好与市场分割/偏好栖息地理论", tier: "Core", startHere: false },
        { id: "s02-52", en: "Make-Whole Call Provisions", zh: "补偿性提前赎回条款（Make-Whole Call）", tier: "Core", startHere: false },
        { id: "s02-53", en: "Municipal Bonds and Tax-Exempt Yields", zh: "美国市政债与免税等效收益率", tier: "Core", startHere: false },
        { id: "s02-54", en: "Nelson-Siegel and Svensson Curve Fitting", zh: "Nelson-Siegel 与 Svensson 参数化曲线拟合", tier: "Core", startHere: false },
        { id: "s02-55", en: "OIS Discounting and Multi-Curve Frameworks", zh: "OIS 无风险贴现与后危机多曲线框架", tier: "Core", startHere: false },
        { id: "s02-56", en: "Option-Adjusted Spread", zh: "期权调整利差（OAS）", tier: "Core", startHere: false },
        { id: "s02-57", en: "Par Yield Curve Construction", zh: "平价收益率曲线构造", tier: "Core", startHere: false },
        { id: "s02-58", en: "Portfolio Duration and Risk Aggregation", zh: "组合久期与风险汇总", tier: "Core", startHere: false },
        { id: "s02-59", en: "Premium and Discount Bonds and Pull to Par", zh: "溢价/折价债与回归面值效应（Pull to Par）", tier: "Core", startHere: false },
        { id: "s02-60", en: "Prepayment Risk and CPR", zh: "提前还款风险与条件提前还款率（CPR）", tier: "Core", startHere: false },
        { id: "s02-61", en: "Primary Dealers and Market-Making Obligations", zh: "一级交易商制度与做市义务", tier: "Core", startHere: false },
        { id: "s02-62", en: "PVBP Hedge Ratios Between Bonds", zh: "跨债券 PVBP 对冲比率", tier: "Core", startHere: false },
        { id: "s02-63", en: "Real Yield Duration and Inflation Beta", zh: "实际利率久期与通胀 Beta", tier: "Core", startHere: false },
        { id: "s02-64", en: "Short Rate Models: Vasicek and CIR", zh: "短期利率模型：Vasicek 与 CIR", tier: "Core", startHere: false },
        { id: "s02-65", en: "Short-Term Interest Rate Futures", zh: "短期利率期货（STIR）", tier: "Core", startHere: false },
        { id: "s02-66", en: "SOFR and Risk-Free Rate Benchmarks", zh: "SOFR 与无风险利率基准", tier: "Core", startHere: false },
        { id: "s02-67", en: "Steepeners and Flatteners", zh: "变陡交易与变平交易", tier: "Core", startHere: false },
        { id: "s02-68", en: "Swap Spreads", zh: "利率互换利差（Swap Spread）", tier: "Core", startHere: false },
        { id: "s02-69", en: "Term Premium Estimation With the ACM Model", zh: "使用 ACM 模型估算期限溢价", tier: "Core", startHere: false },
        { id: "s02-70", en: "Term SOFR and Credit-Sensitive Benchmarks", zh: "期限 SOFR 与信用敏感基准利率", tier: "Core", startHere: false },
        { id: "s02-71", en: "The Cash-Futures Basis Trade", zh: "国债现券-期货基差交易", tier: "Core", startHere: false },
        { id: "s02-72", en: "The Duration of a Floating Rate Note", zh: "浮息债（FRN）的极短久期原理", tier: "Core", startHere: false },
        { id: "s02-73", en: "The Government Curve vs the Swap Curve as Benchmark", zh: "国债曲线 vs 互换曲线作为定价基准", tier: "Core", startHere: false },
        { id: "s02-74", en: "The Issuance Calendar and Supply Effects", zh: "国债发行日历与供给冲击效应", tier: "Core", startHere: false },
        { id: "s02-75", en: "The TIPS Index Ratio and Auction Mechanics", zh: "TIPS 通胀指数比率与拍卖机制", tier: "Core", startHere: false },
        { id: "s02-76", en: "The Ultimate Forward Rate and Curve Extrapolation", zh: "终极远期利率（UFR）与长端曲线外推", tier: "Core", startHere: false },
        { id: "s02-77", en: "Total Return Attribution for Bond Portfolios", zh: "债券组合的总收益归因拆解", tier: "Core", startHere: false },
        { id: "s02-78", en: "Treasury Buybacks and Debt Management", zh: "财政部国债回购与债务管理", tier: "Core", startHere: false },
        { id: "s02-79", en: "When-Issued Trading", zh: "国债发行前（When-Issued）交易", tier: "Core", startHere: false },
        { id: "s02-80", en: "Yield to Call and Yield to Worst", zh: "赎回收益率（YTC）与最差收益率（YTW）", tier: "Core", startHere: false },
        { id: "s02-81", en: "Breakeven Trades and Linker Relative Value", zh: "盈亏平衡通胀交易与通胀债相对价值", tier: "Advanced", startHere: false },
        { id: "s02-82", en: "CTD Switching and Delivery Basket Risk", zh: "CTD 切换与可交割篮子期权风险", tier: "Advanced", startHere: false },
        { id: "s02-83", en: "Dollar Convexity and Second-Order Hedging", zh: "美元凸性与二阶对冲", tier: "Advanced", startHere: false },
        { id: "s02-84", en: "Inflation Carry and Seasonality in Linkers", zh: "通胀债的持有收益与 CPI 季节性", tier: "Advanced", startHere: false },
        { id: "s02-85", en: "Invoice Spread Trades", zh: "发票利差交易（Invoice Spread）", tier: "Advanced", startHere: false },
        { id: "s02-86", en: "Negative Convexity and MBS Hedging", zh: "负凸性与 MBS 动态对冲冲击", tier: "Advanced", startHere: false },
        { id: "s02-87", en: "Shadow Rate Models at the Zero Lower Bound", zh: "零利率下限（ZLB）下的影子利率模型", tier: "Advanced", startHere: false },
        { id: "s02-88", en: "The Delivery Option and the Wildcard Play", zh: "国债期货交割期权与百搭牌策略", tier: "Advanced", startHere: false },
        { id: "s02-89", en: "The Swap Spread Curve and Box Trades", zh: "互换利差曲线与盒子利差交易", tier: "Advanced", startHere: false },
        { id: "s02-90", en: "Unspanned Macro Risk in the Yield Curve", zh: "收益率曲线中的未张成宏观风险", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 03: FOREIGN EXCHANGE ===================== */
    {
      id: "s03",
      num: 3,
      phase: "phase1",
      diagramKey: "s03",
      title: { zh: "外汇市场", en: "Foreign Exchange" },
      subtitle: {
        zh: "报价惯例、交叉汇率三角套利、抛补利率平价（CIP）与交叉货币基差",
        en: "Quoting conventions, triangular arbitrage, Covered Interest Parity (CIP), and cross-currency basis"
      },
      thesis: {
        zh: "远期汇率不是对未来汇率的预测，而是两国利率之差的确定性无套利结果；外汇市场是全球去中心化场外（OTC）流动性的典型代表。",
        en: "An FX forward rate is not a forecast of the future spot rate—it is locked down purely by the interest rate differential between two currencies under Covered Interest Parity."
      },
      sweAnalogy: {
        headline: {
          zh: "外汇货币对 = 有向类型转换运算符 Base/Quote；抛补利率平价 = 跨币种编译期恒等式",
          en: "FX Pairs = Typed Currency Casts (Base/Quote); CIP = Arbitrage-Free Type Conservation"
        },
        body: {
          zh: "EURUSD = 1.0800 读作「1 单位 Base(EUR) 兑换 1.0800 单位 Quote(USD)」，就像强类型系统里的 `USD_per_EUR`。当你手握美元却想买日元资产并锁死汇率风险时，通过 FX Swap 借日元的同时存美元，这个转换管道的成本完全由美日利差决定——唯一的真实市场摩擦是危机时美元融资荒导致的 Cross-Currency Basis。",
          en: "EURUSD = 1.0800 means 1 Base unit (EUR) = 1.0800 Quote units (USD). Locking forward FX via an FX Swap is algebraically identical to borrowing one currency and lending the other; any residual deviation from rate parity is the Cross-Currency Basis, reflecting real-world USD funding scarcity."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 06（多地域跨区节点）与 Ch 08（原子跨账本结算 CLS）",
          en: "Maps to DDIA Ch 06 (Multi-Region Nodes) & Ch 08 (Atomic Cross-Ledger CLS)"
        }
      },
      diagramTitle: {
        zh: "抛补利率平价（CIP）矩形闭环与交叉货币基差图解",
        en: "Covered Interest Parity (CIP) Box & Cross-Currency Basis Wedge"
      },
      diagramCaption: {
        zh: "两条等价路径从今天 1 单位本币出发到达 T 年后的外币：路径 A 先存本币再按远期汇率 F 换汇；路径 B 先按即期汇率 S 换外币再存外币利率。无套利要求两条路径终点金额完全相等；偏离部分即为交叉货币基差 b。",
        en: "Two equivalent paths from domestic cash today to foreign cash at T: Path A invests domestically then converts at forward F; Path B converts at spot S now and invests at foreign rate. Non-zero difference equals the Cross-Currency Basis."
      },
      concepts: [
        {
          label: "BASE / QUOTE & PIPS",
          title: { zh: "报价惯例：EURUSD vs USDJPY 与 Pip", en: "Quoting Conventions: Base/Quote & Pips" },
          desc: {
            zh: "左侧货币永远是 Base（1 单位），右侧是 Quote（标价货币）。由于历史惯例，EUR/GBP/AUD 在前，而 USDJPY/USDCNH 中美元在前。绝大多数货币对 1 Pip = 0.0001，日元货币对 1 Pip = 0.01。",
            en: "Left currency is always 1 Base unit; right is Quote currency. Conventions follow a strict hierarchy (EUR > GBP > AUD > USD > CAD > JPY). A Pip is 0.0001 for most pairs, 0.01 for JPY pairs."
          },
          sweNote: {
            zh: "代码避坑：求反向汇率倒数时，Bid 和 Ask 也必须对调：Ask(USD/EUR) = 1 / Bid(EUR/USD)！",
            en: "Code check: inverting a quote flips bid & ask too: Ask(Quote/Base) = 1 / Bid(Base/Quote)."
          }
        },
        {
          label: "COVERED INTEREST PARITY",
          title: { zh: "抛补利率平价（CIP）与远期掉期点", en: "Covered Interest Parity & Forward Points" },
          desc: {
            zh: "高息货币在远期必定相对贴水（贬值），低息货币在远期升水——否则任何人都能借低息币、换成高息币存银行再用远期锁汇白赚无风险利差。",
            en: "Higher-interest currencies MUST trade at a forward discount, otherwise you could borrow the low-rate currency, convert spot, invest at the high rate, and lock the forward for riskless profit."
          },
          sweNote: {
            zh: "公式：F = S · (1 + r_quote · T) / (1 + r_base · T)；Forward Points = (F − S) × 10,000（注意是点而不是利率本身）。",
            en: "Formula: F = S · (1 + r_quote·T) / (1 + r_base·T). High-rate currency has negative forward points when it is the Base."
          }
        },
        {
          label: "CIP BASIS & DOLLAR SQUEEZE",
          title: { zh: "交叉货币基差与美元流动性荒", en: "Cross-Currency Basis & USD Squeezes" },
          desc: {
            zh: "2008 年后，由于银行资产负债表受监管限制，全球机构在危机或季末疯狂通过 FX Swap 借美元，导致利用 Swap 隐含的美元利率远高于美国本土货币市场利率，产生显著负基差。",
            en: "Post-2008 dealer balance-sheet constraints mean global demand to borrow USD via FX swaps drives swap-implied USD rates above cash USD rates, leaving a persistent negative cross-currency basis."
          },
          sweNote: {
            zh: "直觉：日本寿险拿日元换美元买美债时必须做 FX Swap 对冲，挤爆了美元融资管道。",
            en: "Example: Japanese insurers swapping JPY for USD to buy hedged Treasuries create persistent USD/JPY basis."
          }
        },
        {
          label: "CLS & HERSTATT RISK",
          title: { zh: "FX 交割风险与 CLS 同步交割（PvP）", en: "Herstatt Settlement Risk & CLS PvP" },
          desc: {
            zh: "不同国家央行营业时间在地球两端不重叠。如果上午把日元汇给对方、下午对方银行破产没把美元汇过来，本金全额损失（赫斯塔特风险）。CLS 银行充当多边 PvP 协调者原子交换双边资金。",
            en: "Because Tokyo and New York banks settle in non-overlapping timezones, paying JPY first exposes you to losing principal if the counterparty fails before NY opens (Herstatt risk). CLS enforces atomic Payment-vs-Payment."
          },
          sweNote: {
            zh: "类比：CLS 就是跨时区分布式事务的 2PC 协调器，确保「要么双边交割成功，要么都不划款」。",
            en: "Analogy: CLS is an atomic cross-ledger PvP coordinator preventing half-committed settlements."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "把「Uncovered（UIP）」当「Covered（CIP）」来用", en: "Confusing Covered (CIP) with Uncovered Interest Parity (UIP)" },
          desc: {
            zh: "CIP 是锁死远期汇率的无套利恒等式（几乎严格成立）；UIP 猜高息货币未来即期会贬值抹平利差，但在真实世界长期失效，这正是 Carry Trade（套息交易）能赚钱的根源。",
            en: "CIP is a locked arbitrage identity that holds tightly. UIP predicts high-rate currencies depreciate spot—empirically it fails for years, which is why the FX Carry Trade makes money until crash events."
          }
        },
        {
          title: { zh: "混淆 Spot 的 P&L Currency 与 Margin Currency", en: "Miscalculating PnL Currency on Cross Pairs" },
          desc: {
            zh: "做多 100 万 EURJPY 时，你的盈亏是以 Quote 货币「日元（JPY）」计价的，而不是美元或欧元！报表系统如果忘了用即期 USDJPY 折算回本位币 USD，风险敞口会瞬间错 150 倍。",
            en: "PnL on EURJPY is denominated in JPY (the quote currency), NOT EUR or USD. Forgetting to convert quote-currency PnL back to your USD book currency causes a 150x scaling bug."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：如果美元利率 5%、日元利率 0%，为什么你把美元换成日元存银行买不到便宜，而做空日元（借日元买美元）的套息交易却常常在暴跌时瞬间回吐？",
          en: "Feynman Check: If USD yields 5% and JPY yields 0%, why doesn't Covered Interest Parity let you print free money, while an unhedged FX Carry Trade makes steady yield until crashing?"
        },
        guide: {
          zh: "参考表达：如果你借 0% 日元换成美元存 5%，同时用远期合约锁死未来换回日元的汇率，远期日元一定会刚好升水 5%，把利差吃得一干二净（这就是 CIP 无套利）。而套息交易（Carry）是故意不买远期锁汇，白白拿这 5% 利差；平时汇率为平稳，但一旦全球避险情绪爆发，所有人同步平仓买回日元偿还债务，导致日元短时间暴涨（踩踏），一两周就能跌光几年的利差收益。",
          en: "Reference: Under CIP, if you borrow 0% JPY, convert to 5% USD, and lock the forward exchange rate, JPY trades 5% stronger in the forward—cancelling out the rate differential. Carry traders intentionally leave the FX leg unhedged to harvest the 5% spread, taking crash risk: when risk-off hits, crowded carry positions unwind simultaneously, driving violent JPY spikes that wipe out years of carry."
        }
      },
      topics: [
        { id: "s03-01", en: "Cross Rates and Vehicle Currencies", zh: "交叉汇率与媒介货币（美元枢纽）", tier: "Foundational", startHere: true, gloss: { zh: "冷门货币间直接交易流动性差，做市商通常经由 USD 两次兑换合成交叉汇率。", en: "Illiquid pairs route through USD as a vehicle currency to synthesize cross quotes." } },
        { id: "s03-02", en: "FX Quoting Conventions", zh: "外汇报价惯例与优先级", tier: "Foundational", startHere: true, gloss: { zh: "Base/Quote 货币排列层级、Pip 位数与买卖价倒数翻转规则。", en: "Currency pair ordering hierarchy, pip sizes, and bid/ask inversion mechanics." } },
        { id: "s03-03", en: "Central Bank Swap Lines and Dollar Backstops", zh: "央行货币互换额度与美元流动性兜底", tier: "Core", startHere: true, gloss: { zh: "美联储向他国央行提供美元流动性以防止离岸美元融资冻结的危机工具。", en: "Fed liquidity bridges preventing offshore USD funding squeezes during global crises." } },
        { id: "s03-04", en: "Covered Interest Parity", zh: "抛补利率平价（CIP）", tier: "Core", startHere: true, gloss: { zh: "远期汇率与即期汇率之比必须等于两国无风险贴现率之比的无套利铁律。", en: "No-arbitrage identity linking FX forward-spot ratio to the interest rate differential." } },
        { id: "s03-05", en: "Currency Basket Pegs and Crawling Bands", zh: "一篮子货币盯住制与爬行区间", tier: "Core", startHere: true, gloss: { zh: "央行盯住贸易加权货币篮子（如新加坡 SGD）并在窄带内干预。", en: "Central bank regimes managing an exchange rate within a band around a trade-weighted basket." } },
        { id: "s03-06", en: "FX Forwards and Forward Points", zh: "外汇远期合约与掉期点（Forward Points）", tier: "Core", startHere: true, gloss: { zh: "约定未来固定汇率交割的场外合约，市场习惯只报 F−S 的点差。", en: "OTC contracts locking future FX rates, quoted as forward points (F - S) driven by rate spreads." } },
        { id: "s03-07", en: "FX-Swap-Implied Yields and Synthetic Funding", zh: "FX Swap 隐含收益率与合成融资", tier: "Core", startHere: true, gloss: { zh: "通过外币现金 + 外汇掉期合成另一种货币的融资成本，常用于套利跨市场利差。", en: "Synthesizing funding in one currency via domestic cash plus an FX swap." } },
        { id: "s03-08", en: "Currency Pairs and FX Market Structure", zh: "货币对与全球外汇市场分层结构", tier: "Foundational", startHere: false },
        { id: "s03-09", en: "Currency Pegs and Managed Floats", zh: "固定汇率制与有管理浮动", tier: "Foundational", startHere: false },
        { id: "s03-10", en: "Purchasing Power Parity", zh: "购买力平价（PPP）", tier: "Foundational", startHere: false },
        { id: "s03-11", en: "Triangular Arbitrage", zh: "三角套利", tier: "Foundational", startHere: false },
        { id: "s03-12", en: "Central Bank FX Intervention", zh: "央行外汇市场干预", tier: "Core", startHere: false },
        { id: "s03-13", en: "Currency Board Arrangements", zh: "货币局制度（如港元联系汇率）", tier: "Core", startHere: false },
        { id: "s03-14", en: "Currency Hedging for Global Portfolios", zh: "全球资产组合的汇率对冲", tier: "Core", startHere: false },
        { id: "s03-15", en: "Currency Overlay Mandates", zh: "独立汇率管理委托（Currency Overlay）", tier: "Core", startHere: false },
        { id: "s03-16", en: "Currency Value and Momentum", zh: "外汇价值因子与动量因子", tier: "Core", startHere: false },
        { id: "s03-17", en: "Dollar Funding Squeezes and Basis Blowouts", zh: "美元融资荒与基差飙升", tier: "Core", startHere: false },
        { id: "s03-18", en: "Dollarization and Currency Substitution", zh: "美元化与货币替代", tier: "Core", startHere: false },
        { id: "s03-19", en: "Exchange Rate Pass-Through to Inflation", zh: "汇率向通胀的传导效应", tier: "Core", startHere: false },
        { id: "s03-20", en: "FX Fixings and Benchmark Rates", zh: "外汇定盘价（如 WM/Refinitiv 4pm Fix）", tier: "Core", startHere: false },
        { id: "s03-21", en: "FX Liquidity Aggregation and Client Tiering", zh: "外汇流动性聚合与客户分层报价", tier: "Core", startHere: false },
        { id: "s03-22", en: "FX Option Quoting Conventions", zh: "外汇期权报价惯例（Delta 与 Vol）", tier: "Core", startHere: false },
        { id: "s03-23", en: "FX Order Flow and Price Discovery", zh: "外汇订单流与价格发现", tier: "Core", startHere: false },
        { id: "s03-24", en: "FX Reserve Adequacy Metrics", zh: "外汇储备充足率指标", tier: "Core", startHere: false },
        { id: "s03-25", en: "FX Settlement Risk and CLS", zh: "外汇结算风险与 CLS 银行", tier: "Core", startHere: false },
        { id: "s03-26", en: "FX Swaps", zh: "外汇掉期（即期+反向远期）", tier: "Core", startHere: false },
        { id: "s03-27", en: "FX Volatility Surface Construction", zh: "外汇波动率曲面构建", tier: "Core", startHere: false },
        { id: "s03-28", en: "Sterilized vs Unsterilized Intervention", zh: "冲销式与非冲销式外汇干预", tier: "Core", startHere: false },
        { id: "s03-29", en: "The Cross-Currency Basis", zh: "交叉货币基差", tier: "Core", startHere: false },
        { id: "s03-30", en: "The Deliverable vs Non-Deliverable Pricing Wedge", zh: "可交割远期与无本金交割远期（NDF）价差", tier: "Core", startHere: false },
        { id: "s03-31", en: "The FX Carry Trade", zh: "外汇套息交易（Carry Trade）", tier: "Core", startHere: false },
        { id: "s03-32", en: "Tom-Next Rolls and Overnight FX Financing", zh: "Tom/Next 隔夜展期与融资成本", tier: "Core", startHere: false },
        { id: "s03-33", en: "Uncovered Interest Parity", zh: "无抛补利率平价（UIP）", tier: "Core", startHere: false },
        { id: "s03-34", en: "Currency Crises and Speculative Attacks", zh: "货币危机与投机性攻击", tier: "Advanced", startHere: false },
        { id: "s03-35", en: "Minimum-Variance Currency Hedge Ratios", zh: "最小方差外汇对冲比率", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 04: MARKET CONVENTIONS & DATA ===================== */
    {
      id: "s04",
      num: 4,
      phase: "phase1",
      diagramKey: "s04",
      title: { zh: "市场惯例与数据工程", en: "Market Conventions & Data" },
      subtitle: {
        zh: "证券唯一标识体系、官方收盘价 vs 末笔成交、日历滚动规则、黄金源与数据血缘",
        en: "Security identifiers (ISIN/CUSIP/FIGI), official close vs last trade, session boundaries, and golden source"
      },
      thesis: {
        zh: "80% 的量化生产事故不是数学公式写错，而是股票代码复用、时区切换、盘前盘后脏成交污染 OHLC、以及未做 Point-in-Time（PIT）对齐造成的前视偏差。",
        en: "80% of quant production bugs stem from recycled tickers, timezone/session boundary errors, odd-lot print noise in OHLC bars, and look-ahead bias from non-Point-in-Time reference data."
      },
      sweAnalogy: {
        headline: {
          zh: "证券主数据 = 带双时态（Bi-Temporal）主键的 Schema Registry",
          en: "Security Master = Bi-Temporal Primary Key & Schema Registry"
        },
        body: {
          zh: "软件工程师最爱拿 `Ticker`（如 `FB` / `META`）当数据库主键——这是金融数据第一大坑！Ticker 会更名、退市后被别的公司复用，同一家公司还同时在纽交所、港交所和暗池挂牌。你必须像 DDIA 里设计衍生数据管道一样：以永久唯一的内部 `SecurityID` 作主键，并用 Valid-Time 与 Known-Time（Bi-temporal）维护参考数据血缘（Golden Source）。",
          en: "Using `ticker` as a primary key is fatal: tickers get renamed (`FB` → `META`) and recycled after delisting. Like a DDIA Golden Source pipeline, your Security Master must assign immutable internal surrogate IDs mapped across time via Bi-Temporal intervals (valid_from/to vs known_from/to) to eliminate look-ahead bias."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 01（记录系统 vs 衍生数据）与 Ch 09（时间与边界）",
          en: "Maps to DDIA Ch 01 (System of Record) & Ch 09 (Clocks & Boundaries)"
        }
      },
      diagramTitle: {
        zh: "量化市场数据 ETL 血缘管道：从多交易所原始 Feed 到黄金源与 PIT 特征",
        en: "Market Data ETL Lineage: Raw Venue Feeds → Golden Source → Point-in-Time Bars"
      },
      diagramCaption: {
        zh: "展示原始逐笔成交（区分常规交易、集合竞价 Official Close 与不计入 OHLC 的零股/错单标识）如何与公司行为表、假日日历表在双时态 Security Master 中 Join，最终产出严格无前视偏差（Point-in-Time）的回测与实盘统一特征。",
        en: "Raw multi-venue prints (filtered by trade condition flags for official auction close vs odd-lot prints) join with bi-temporal Security Master, corporate actions, and exchange calendars to produce leak-free Point-in-Time bars."
      },
      concepts: [
        {
          label: "IDENTIFIERS HIERARCHY",
          title: { zh: "Issuer → Instrument → Listing 三级层次", en: "Issuer, Instrument & Listing Hierarchy" },
          desc: {
            zh: "苹果公司（Issuer）发行普通股（Instrument，对应 ISIN/CUSIP），该股票在纳斯达克、法兰克福、墨西哥分别挂牌交易（Listing，对应不同 MIC 交易所代码与本地 Ticker）。",
            en: "One Issuer (Apple) issues an Instrument (ISIN/CUSIP), which trades on multiple Venues/Listings (MIC codes + local tickers). Merging them breaks currency and holiday logic."
          },
          sweNote: {
            zh: "主键原则：永远不要用 Ticker 做主键！ISIN 跨国通用（12位），CUSIP 用于北美，SEDOL 用于英国，FIGI 免费开源且唯一。",
            en: "Schema rule: NEVER key on ticker! Use immutable internal ID mapped to ISIN / CUSIP / SEDOL / OpenFIGI + MIC."
          }
        },
        {
          label: "OFFICIAL CLOSE vs LAST",
          title: { zh: "官方收盘价 vs 最后一笔成交价", en: "Official Closing Price vs Last Trade" },
          desc: {
            zh: "下午 4:00:00 的最后连续撮合成交价，往往与 4:00:05 公布的交易所收盘集合竞价（Closing Auction）价格相差数个基点！基金净值、指数点位与 ETF 估值全部以 Official Close 为准。",
            en: "The last continuous-book print at 16:00:00 often differs by several bps from the Official Closing Auction print published moments later. Mutual fund NAVs and indices mark strictly to Official Close."
          },
          sweNote: {
            zh: "清洗规则：必须解析行情消息里的 Sale Condition Flag，剔除 Odd-lot（零股）、Out-of-Sequence 补报单与盘后单，否则 K 线高低点全是假毛刺。",
            en: "Filter rule: inspect Sale Condition flags to exclude odd-lots, out-of-sequence, and extended-hours prints from regular OHLC bars."
          }
        },
        {
          label: "QUOTING DIMENSIONS",
          title: { zh: "价格、收益率与利差：不同资产的报价单位", en: "Price, Yield & Spread Quoting" },
          desc: {
            zh: "股票报每股价格（$182.50），国债常报收益率或 1/32 进制净价（如 99-16+ 代表 99 + 16.5/32），信用债常报相对国债曲线的利差（Spread bps），期权则报隐含波动率（Vol）。",
            en: "Equities quote in dollars/cents, US Treasuries in 32nds (99-16+ = 99 + 16.5/32), credit in spread bps over Treasuries, and options in implied volatility."
          },
          sweNote: {
            zh: "工程设计：订单路由引擎（OMS）必须统一抽象 `QuoteValue + QuoteConvention`，避免把 32 进制小数当成十进制解析。",
            en: "Design: OMS must wrap price + convention enum; parsing '99-16' as decimal 99.16 is a classic rookie outage."
          }
        },
        {
          label: "BI-TEMPORAL & GOLDEN SOURCE",
          title: { zh: "黄金源（Golden Source）与双时态防泄漏", en: "Golden Source & Bi-Temporal Lineage" },
          desc: {
            zh: "财务重述、指数成分历史回溯、供应商修正历史错误都会悄悄改写「昨天的数据」。必须区分事实生效时间（Valid Time）与系统知晓时间（As-Of / Known Time），回测严格按当时已知数据快照读取。",
            en: "Earnings restatements and vendor backfills rewrite history. Bi-temporal tables store both Valid Time (when the event occurred) and Known Time (when the market/pipeline actually observed it)."
          },
          sweNote: {
            zh: "SQl 模板：`WHERE valid_at <= T AND known_at <= T` —— 少了 `known_at <= T` 就是隐蔽的前视偏差（Look-Ahead Bias）。",
            en: "Query invariant: `WHERE valid_at <= T AND known_at <= T` eliminates look-ahead bias and survivorship bias."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "拿「连续交易时段最后成交」直接作为策略信号收盘价", en: "Using Continuous Last Trade as Official Close in Daily Signals" },
          desc: {
            zh: "在流动性差的股票上，盘前盘后或 15:59:59 的零股成交与官方收盘竞价价格偏差极大，回测看似能在收盘价成交的收益实盘根本吃不到。",
            en: "Extended-hours or late odd-lot prints can diverge wildly from the official closing auction, creating phantom mean-reversion alpha in daily backtests."
          }
        },
        {
          title: { zh: "跨资产混合时忘记「交易日边界（Trading Day Boundary）」", en: "Assuming Midnight UTC Is the Universal Trading Day Boundary" },
          desc: {
            zh: "美股 16:00 ET 收盘、期货在 17:00 ET 重新开盘、外汇 17:00 NY 滚息、加密市场 00:00 UTC 结算。按本地服务器午夜切分 K 线会把一个交易时段撕成两半。",
            en: "Equities close 16:00 ET, CME futures roll at 17:00 CT, FX rolls at 17:00 NY, crypto at 00:00 UTC. Slicing bars by server midnight corrupts cross-asset alignment."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释为什么在量化数据库里绝对不能用股票代码（Ticker）作为主键，以及什么叫「双时态（Bi-Temporal）数据模型」？",
          en: "Feynman Check: Explain why a stock Ticker must never be a primary key in a quant database, and how Bi-Temporal modeling prevents backtest look-ahead bias."
        },
        guide: {
          zh: "参考表达：股票代码就像人的昵称，公司可以改名（Facebook 改 META），破产退市后代码还会被新公司回收复用；如果拿 Ticker 当主键，历史数据就会张冠李戴。此外，数据供应商会事后补录或修正财报、行业分类，如果直接原地覆盖（UPDATE），你在做 2020 年的历史回测时就相当于偷看了 2024 年才知道的修正答案。双时态通过同时记录「事件发生时间」和「我们收到这条数据的时间」，保证回测站在当时那一天只能看到当时已经公布的数据。",
          en: "Reference: Tickers are mutable aliases—companies rename or delist, and exchanges recycle old tickers onto completely new firms. Meanwhile, updating restated earnings in-place leaks future knowledge into past backtests. Bi-temporal storage separates 'when the fact happened' from 'when our system first knew it', letting backtests replay exact historical point-in-time knowledge."
        }
      },
      topics: [
        { id: "s04-01", en: "ISIN, CUSIP, SEDOL and Tickers", zh: "ISIN、CUSIP、SEDOL 与股票代码", tier: "Foundational", startHere: true, gloss: { zh: "全球、北美、英国证券识别码体系，以及为何绝不能拿可复用的 Ticker 当主键。", en: "Global/regional security ID standards and why mutable tickers fail as primary keys." } },
        { id: "s04-02", en: "Official Closing Price vs Last Trade", zh: "官方收盘价 vs 末笔成交价", tier: "Foundational", startHere: true, gloss: { zh: "收盘集合竞价产生的官方估值基准，与普通连续撮合末笔成交的关键差异。", en: "Closing auction official mark used by funds/indices vs the noisy last continuous trade." } },
        { id: "s04-03", en: "Price, Yield and Spread: How Different Assets Are Quoted", zh: "价格、收益率与利差：跨资产报价法", tier: "Foundational", startHere: true, gloss: { zh: "股票报价格、债券常报 1/32 净价或 YTM、信用债报利差、期权报隐含波动率。", en: "Equities quote price, rates quote yield/32nds, credit quotes spread bps, options quote vol." } },
        { id: "s04-04", en: "The Corporate Action Event-Type Taxonomy", zh: "公司行为事件分类体系", tier: "Foundational", startHere: true, gloss: { zh: "现金分红、拆合股、配股、并购换股、分拆等影响价格连续性的事件标准分类。", en: "Standardized taxonomy of dividends, splits, rights issues, mergers, and spin-offs." } },
        { id: "s04-05", en: "Accrual Conventions for Financing and Borrow Fees", zh: "融资与借券费的日计息惯例", tier: "Foundational", startHere: false },
        { id: "s04-06", en: "Bid, Ask, Mid and Last: Quoting Conventions", zh: "买一、卖一、中间价与最新价惯例", tier: "Foundational", startHere: false },
        { id: "s04-07", en: "Board Lots and Minimum Tradable Quantities", zh: "整手数量（Board Lot）与最小交易单位", tier: "Foundational", startHere: false },
        { id: "s04-08", en: "Building a Total Return Series from Prices", zh: "从价格与分红构建全收益（Total Return）序列", tier: "Foundational", startHere: false },
        { id: "s04-09", en: "Business Day Conventions and Date Rolling", zh: "营业日惯例与日期滚动规则", tier: "Foundational", startHere: false },
        { id: "s04-10", en: "Closing Benchmarks and Fixing Windows", zh: "收盘基准与定盘时间窗口", tier: "Foundational", startHere: false },
        { id: "s04-11", en: "Consolidated vs Primary Exchange Prices", zh: "综合行情带（SIP）与主交易所原始行情", tier: "Foundational", startHere: false },
        { id: "s04-12", en: "Contract Multipliers and Point Values", zh: "期货/期权合约乘数与点值", tier: "Foundational", startHere: false },
        { id: "s04-13", en: "Fractional Shares and Notional Orders", zh: "碎股与按名义金额下单", tier: "Foundational", startHere: false },
        { id: "s04-14", en: "Golden Source and Reference Data Lineage", zh: "黄金源（Golden Source）与参考数据血缘", tier: "Foundational", startHere: false },
        { id: "s04-15", en: "How an OHLC Bar Is Actually Built", zh: "一根 K 线（OHLC Bar）到底如何清洗构建", tier: "Foundational", startHere: false },
        { id: "s04-16", en: "Instrument, Issuer and Listing Hierarchies", zh: "发行人、工具与挂牌上市三级层次", tier: "Foundational", startHere: false },
        { id: "s04-17", en: "MIC Codes and Venue Identification", zh: "ISO 10383 MIC 交易场所识别码", tier: "Foundational", startHere: false },
        { id: "s04-18", en: "Pre-Market, Regular and After-Hours Sessions", zh: "盘前、常规与盘后交易时段", tier: "Foundational", startHere: false },
        { id: "s04-19", en: "Primary Listing vs Composite Tickers", zh: "主挂牌代码与综合行情代码", tier: "Foundational", startHere: false },
        { id: "s04-20", en: "Settlement Cycles Across Asset Classes", zh: "跨资产类别的结算周期差异", tier: "Foundational", startHere: false },
        { id: "s04-21", en: "Settlement Prices and Daily Marking Conventions", zh: "期货每日结算价与逐日盯市（MTM）", tier: "Foundational", startHere: false },
        { id: "s04-22", en: "Share Class Mapping and Line Selection", zh: "多类别股份映射与主交易线选择", tier: "Foundational", startHere: false },
        { id: "s04-23", en: "The Trading Day Boundary and Session Timestamps", zh: "交易日边界与跨时区时间戳", tier: "Foundational", startHere: false },
        { id: "s04-24", en: "Tick-Size Regimes and the MiFID II Tick Table", zh: "最小报价单位（Tick Size）制度", tier: "Foundational", startHere: false },
        { id: "s04-25", en: "Ticker Changes and Symbol Recycling", zh: "代码变更与退市代码回收复用", tier: "Foundational", startHere: false }
      ]
    },

    /* ===================== STAGE 05: MARKET INSTITUTIONS ===================== */
    {
      id: "s05",
      num: 5,
      phase: "phase1",
      diagramKey: "s05",
      title: { zh: "市场基础设施与机构", en: "Market Institutions" },
      subtitle: {
        zh: "交易全生命周期、中央对手方（CCP）合约更替、主经纪商（Prime Broker）与监管版图",
        en: "Trade lifecycle, CCP novation & netting, custodians vs prime brokers, and regulatory boundaries"
      },
      thesis: {
        zh: "下单成交（Execution）只是交易生命周期的 10%；其余 90% 的工程壁垒在于多边净额清算、保证金瀑布风控、DvP 交割以及主经纪商的融资与多空托管账本。",
        en: "Execution is only 10% of a trade's lifecycle; the other 90% lives in CCP novation, multilateral netting, DvP settlement, custodian safekeeping, and prime broker margin financing."
      },
      sweAnalogy: {
        headline: {
          zh: "CCP = 消除 O(N²) 网状耦合的星型消息总线；DvP = 券款两阶段原子提交",
          en: "CCP = Star Topology Message Hub Replacing O(N²) Mesh; DvP = Atomic Swap"
        },
        body: {
          zh: "如果没有中央对手方（CCP），N 家做市商之间两两产生 O(N²) 条信用敞口边，任意一家倒闭就会引发多米诺违约。CCP 通过「合约更替（Novation）」把自己插在买卖双方中间（变成买方的唯一卖方、卖方的唯一买方），将风险图谱压缩为 O(N) 星型结构，再配合每日变差保证金（VM）与多边轧差大幅释放占用资金。",
          en: "Without a CCP, N dealers form an O(N²) mesh of bilateral credit exposures where one default cascades everywhere. A CCP inserts itself via Novation—becoming buyer to every seller and seller to every buyer—collapsing risk into an O(N) star hub with multilateral netting."
        },
        ddiaLink: {
          zh: "关联 DDIA Ch 08（两阶段提交 2PC / 原子性）与 Ch 13（单一真相事件账本）",
          en: "Maps to DDIA Ch 08 (Atomic Commit) & Ch 13 (Canonical Event Ledger)"
        }
      },
      diagramTitle: {
        zh: "交易全生命周期：从 O(N²) 双方网格到 O(N) CCP 清算与 DvP 交割",
        en: "Trade Lifecycle: O(N²) Bilateral Mesh → O(N) CCP Novation & DvP Settlement"
      },
      diagramCaption: {
        zh: "左图对比双边网状敞口与 CCP 中央对手方多边净额轧差（Netting）的效率跃迁；右图展示标准交易从 OMS 下单、交易所撮合、CCP Novation 收取初始/变差保证金，到 CSD 中央存管与支付系统完成货银对付（DvP）交割的全链路。",
        en: "Left: CCP novation collapses an O(N²) bilateral counterparty graph into an O(N) hub with multilateral netting. Right: End-to-end flow from OMS order → Exchange match → CCP Novation (IM/VM) → CSD & Cash DvP."
      },
      concepts: [
        {
          label: "CCP NOVATION & NETTING",
          title: { zh: "中央对手方合约更替（Novation）与多边净额", en: "CCP Novation & Multilateral Netting" },
          desc: {
            zh: "撮合成交瞬间，原买卖双方合同被「更替」为两份分别与 CCP 签署的合同。如果你上午向 A 买 100 股、下午卖给 B 80 股，经 CCP 多边轧差后，月底/T+1 只需要交割净额 20 股！",
            en: "Upon trade match, the bilateral contract is novated into two contracts facing the CCP. Buy 100 from A and sell 80 to B nets down to settling just +20 shares with the CCP."
          },
          sweNote: {
            zh: "拓扑优化：双边连接从 N(N-1)/2 降至 N，且 CCP 的违约瀑布（Default Waterfall）包含违约方保证金、Skin-in-the-Game 与清算会员共同基金。",
            en: "Topology: edge count drops from N(N-1)/2 to N; CCP waterfall layers IM → default fund → CCP skin-in-the-game."
          }
        },
        {
          label: "PRIME BROKER vs CUSTODIAN",
          title: { zh: "主经纪商（PB）vs 托管银行（Custodian）", en: "Prime Broker vs Custodian" },
          desc: {
            zh: "公募基金/养老金把资产放进「托管行（如 State Street/BNY）」只图绝对安全隔离防挪用；对冲基金需要加杠杆、借券做空、跨资产统一保证金，所以把资产放在「主经纪商（如高盛/摩根士丹利 PB）」，代代价是 PB 可以把你的抵押品再质押（Rehypothecation）来融资。",
            en: "Long-only pensions use Custodians strictly for segregated safekeeping. Hedge funds need margin leverage, stock-loan locates, and consolidated reporting—provided by Prime Brokers in exchange for financing fees and rehypothecation rights."
          },
          sweNote: {
            zh: "风控启示：2008 年雷曼破产时，将资产放在未设隔离限制的 PB 里的基金遭遇了长达数年的资金冻结——现代大型基金普遍采用 Multi-Prime 分散。",
            en: "Lesson from Lehman 2008: Multi-Prime setups prevent single-counterparty freeze risk."
          }
        },
        {
          label: "EXCHANGE & DATA MOATS",
          title: { zh: "交易所的真实印钞机：数据费、机柜托管与撮合", en: "How Exchanges Make Money: Data, Colo & Fees" },
          desc: {
            zh: "现代交易所早就不是单纯收交易手续费的场所：出售低延迟直连市场数据（Proprietary Feeds）、机房机柜托管（Colocation）与指数品牌授权（Index Licensing）往往占其利润半壁江山且极度抗周期。",
            en: "Modern exchanges earn steady high-margin recurring revenue from proprietary low-latency data feeds, colocation racks, and index licensing—often rivaling raw matching fees."
          },
          sweNote: {
            zh: "工程成本：订阅全市场 L3 原始行行情与交易所合规审计（Market Data Audits）是量化团队固定开销的大头。",
            en: "Ops reality: proprietary data licensing & vendor audits are top fixed costs for quant teams."
          }
        },
        {
          label: "DVP & STREET NAME",
          title: { zh: "货银对付（DvP）与名义持有人制度", en: "Delivery Versus Payment & Street Name" },
          desc: {
            zh: "现代股票早就无纸化锁在中央证券存管处（如美国 DTCC/Cede & Co.）地库里（Immobilisation），个人和机构通过券商以「Street Name」间接登记持有；交割通过 DvP 确保券权划转与资金划转同时发生。",
            en: "Physical share certificates are immobilized at CSDs (e.g., DTCC); investors hold beneficial title in 'Street Name'. DvP guarantees securities transfer if and only if cash settles simultaneously."
          },
          sweNote: {
            zh: "类比：CSD 是底层不可变存储引擎，券商账本是二级索引视图，DvP 是跨券/款双账本的原子事务。",
            en: "Analogy: CSD is the canonical root ledger; broker accounts are sub-ledgers; DvP is atomic commit."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "忽略 Initial Margin（初始保证金）与 Variation Margin（变动保证金）的现金流冲击", en: "Forgetting Variation Margin Cash Drains in Backtests" },
          desc: {
            zh: "期货和清算互换每天都会逐日盯市（MTM）划转现金变差保证金（VM）。即使你的多空套利组合到期必赚，如果中间波动导致保证金现金耗尽（Margin Call），你会在黎明前被强平出局。",
            en: "Cleared derivatives drain cash daily via Variation Margin. Even a riskless convergence trade can go bust mid-flight if interim spread widening triggers a margin call you cannot fund."
          }
        },
        {
          title: { zh: "以为「全市场统一行情（SIP）」和交易所直连 Feed 是一回事", en: "Treating Consolidated SIP Data as Real-Time Exchange Truth" },
          desc: {
            zh: "在美股中，SIP（Consolidated Tape）合并全市场报价供大众展示，但比直连交易所专有行情（Direct Feed）慢微秒至毫秒级。拿 SIP 延迟时间戳做高频特征会看到虚假的「跨市场套利」。",
            en: "The US consolidated SIP lags proprietary exchange direct feeds by microseconds to milliseconds. Backtesting latency-sensitive signals on SIP timestamps produces phantom arbitrage."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么现代金融系统要引入中央对手方（CCP）」，以及对冲基金为什么要找主经纪商（Prime Broker）而不是只用普通零售券商？",
          en: "Feynman Check: Explain why financial markets route trades through a CCP via novation, and why hedge funds rely on Prime Brokers rather than simple custodians."
        },
        guide: {
          zh: "参考表达：如果 100 家机构直接互相交易，彼此都要评估另外 99 家的违约风险，且买 A 卖 B 没法互相抵消。CCP 作为中央枢纽通过「合约更替」站在所有交易正中间，把网状信用风险变成仅针对 CCP 的星型结构，并把全天买卖净额抵消后只交割差额。而对冲基金既需要托管安全，更需要找主经纪商借钱加杠杆、借股票做空，并把股票、期货、期权保证金打通计算（Cross-Margining），这正是 PB 的核心价值。",
          en: "Reference: Bilateral trading among 100 firms creates 4,950 pairwise credit exposures that can't easily offset. A CCP novates every trade so everyone only faces the CCP, enabling multilateral netting and standardized margining. Hedge funds use Prime Brokers because unlike passive custodians, PBs bundle leveraged cash financing, short-sale stock lending, and cross-asset portfolio margining under one roof."
        }
      },
      topics: [
        { id: "s05-01", en: "Central Counterparties and Novation", zh: "中央对手方（CCP）与合约更替", tier: "Foundational", startHere: true, gloss: { zh: "CCP 在成交后取代原交易对手成为买方的卖方和卖方的买方，消除双边信用链条。", en: "Clearinghouse steps between buyer and seller post-trade, collapsing bilateral default chains." } },
        { id: "s05-02", en: "Index Providers and Their Business Model", zh: "指数编制商（MSCI/S&P）的商业模式", tier: "Foundational", startHere: true, gloss: { zh: "以品牌基准、ETF 规模抽成（bps）和成分股数据订阅构成的高毛利垄断生意。", en: "High-margin recurring revenue from ETF AUM licensing fees and institutional data feeds." } },
        { id: "s05-03", en: "The Life of a Trade: Order to Settlement", zh: "一笔交易的一生：从下单到交割", tier: "Foundational", startHere: true, gloss: { zh: "策略生成 → OMS 风控 → EMS 路由 → 交易所撮合 → 清算更替 → CSD 券款交割。", en: "End-to-end pipeline: Alpha → OMS → EMS → Matching Engine → Clearing/Novation → CSD DvP." } },
        { id: "s05-04", en: "What a Custodian Does", zh: "托管银行（Custodian）的核心职责", tier: "Foundational", startHere: true, gloss: { zh: "提供破产隔离的资产保管、分红公司行为处理与基金净值核算核对。", en: "Segregated safekeeping of assets, corporate action processing, and settlement servicing." } },
        { id: "s05-05", en: "What a Prime Broker Actually Does", zh: "主经纪商（Prime Broker）到底做什么", tier: "Foundational", startHere: true, gloss: { zh: "为对冲基金打包提供杠杆融资、融券出借、统一清算报告与交叉保证金。", en: "One-stop hedge fund service bundling margin leverage, stock loan locates, and consolidated clearing." } },
        { id: "s05-06", en: "Who Regulates What: SEC, CFTC, FCA, ESMA", zh: "全球主要金融监管版图划分", tier: "Foundational", startHere: true, gloss: { zh: "美国 SEC 管证券、CFTC 管期货衍生品；英国 FCA 与欧盟 ESMA 的分工格局。", en: "Jurisdictional split: SEC (securities) vs CFTC (futures/swaps) in the US; FCA & ESMA in Europe." } },
        { id: "s05-07", en: "CCP Recovery, Resolution and Skin in the Game", zh: "CCP 违约处置瀑布与自留风险资本", tier: "Core", startHere: true, gloss: { zh: "极端行情下清算会员违约时，保证金 → 自留资本 → 共同基金的损失吸收顺序。", en: "Loss-absorption waterfall ordering member IM, CCP equity skin-in-the-game, and mutualized default funds." } },
        { id: "s05-08", en: "How Exchanges Make Money", zh: "现代交易所如何赚钱", tier: "Foundational", startHere: false },
        { id: "s05-09", en: "Sell Side vs Buy Side", zh: "卖方（投行/做市商）vs 买方（基金/资管）", tier: "Foundational", startHere: false },
        { id: "s05-10", en: "Street Name Registration and Beneficial Ownership", zh: "名义持有人登记与最终受益权", tier: "Foundational", startHere: false },
        { id: "s05-11", en: "Asset Owners: Pensions, Endowments and Sovereign Funds", zh: "终端资产所有者：养老金、捐赠基金与主权基金", tier: "Core", startHere: false },
        { id: "s05-12", en: "Central Securities Depositories and Immobilisation", zh: "中央证券存管处（CSD）与证券非移动化", tier: "Core", startHere: false },
        { id: "s05-13", en: "Clearing Members and Client Clearing", zh: "结算会员与客户代理清算模式", tier: "Core", startHere: false },
        { id: "s05-14", en: "Delivery Versus Payment", zh: "货银对付（DvP）原子交割", tier: "Core", startHere: false },
        { id: "s05-15", en: "Exchange Listing Standards and Market Tiers", zh: "交易所上市标准与市场分层", tier: "Core", startHere: false },
        { id: "s05-16", en: "Exchange Market Data Licensing and Audits", zh: "交易所行情数据授权与合规审计", tier: "Core", startHere: false },
        { id: "s05-17", en: "Fund Administrators and NAV Oversight", zh: "基金行政管理人与第三方净值复核", tier: "Core", startHere: false },
        { id: "s05-18", en: "Index Methodology Consultations and Changes", zh: "指数编制方法征询与规则变更", tier: "Core", startHere: false },
        { id: "s05-19", en: "Initial Margin and Variation Margin at a CCP", zh: "CCP 初始保证金（IM）与变动保证金（VM）", tier: "Core", startHere: false },
        { id: "s05-20", en: "Interdealer Brokers", zh: "交易商间经纪商（IDB）", tier: "Core", startHere: false },
        { id: "s05-21", en: "Market Data Vendors and Terminal Economics", zh: "行情数据商与彭博/路透终端商业逻辑", tier: "Core", startHere: false },
        { id: "s05-22", en: "Multi-Prime and Counterparty Diversification", zh: "多主经纪商架构与对手方分散", tier: "Core", startHere: false },
        { id: "s05-23", en: "Multilateral Netting and Its Benefits", zh: "多边净额轧差及其资金效率", tier: "Core", startHere: false },
        { id: "s05-24", en: "Omnibus vs Segregated Client Accounts", zh: "综合账户（Omnibus）vs 独立隔离账户", tier: "Core", startHere: false },
        { id: "s05-25", en: "Payment Systems and the Cash Leg", zh: "大额支付系统（Fedwire/CHIPS）与资金端结算", tier: "Core", startHere: false },
        { id: "s05-26", en: "Prime Broker Financing and Margin Terms", zh: "PB 融资条款与保证金锁定期（Lock-up）", tier: "Core", startHere: false },
        { id: "s05-27", en: "Rating Agencies and the Issuer-Pays Model", zh: "信用评级机构与发行人付费模式冲突", tier: "Core", startHere: false },
        { id: "s05-28", en: "Securities Lending Agents and Intermediaries", zh: "证券借贷代理与中介机构", tier: "Core", startHere: false },
        { id: "s05-29", en: "Self-Regulatory Organisations and FINRA", zh: "自律监管组织与美国 FINRA", tier: "Core", startHere: false },
        { id: "s05-30", en: "Sell-Side Research and Analyst Ratings", zh: "卖方研究报告与分析师评级生态", tier: "Core", startHere: false },
        { id: "s05-31", en: "Underwriting Syndicates and League Tables", zh: "承销银团与投行排行榜", tier: "Core", startHere: false }
      ]
    },

    /* ===================== STAGE 06: OPTIONS THEORY ===================== */
    {
      id: "s06",
      num: 6,
      phase: "phase2",
      diagramKey: "s06",
      title: { zh: "期权定价理论", en: "Options Theory" },
      subtitle: {
        zh: "无套利边界、买卖权平价（Put-Call Parity）、动态复制与风险中性定价基本定理",
        en: "No-arbitrage bounds, Put-Call Parity, dynamic replication, and risk-neutral pricing density"
      },
      thesis: {
        zh: "期权之所以能在不依赖标的资产「真实预期收益率 μ」的前提下被唯一定价，是因为只要能用标的+现金动态复制出相同到期收益，价格就必须等于复制成本。",
        en: "Options are priced WITHOUT knowing the stock's true expected drift μ—because if you can dynamically replicate the payoff using stock and cash, no-arbitrage forces price to equal replication cost."
      },
      sweAnalogy: {
        headline: {
          zh: "期权组合 = 分段线性基函数编译器；风险中性测度 Q = 无套利统一坐标系",
          en: "Option Payoffs = Piecewise-Linear Basis Functions; Risk-Neutral Q = Arbitrage-Free Coordinate Transform"
        },
        body: {
          zh: "在程序里，任何一个连续函数都能用分段线性折线逼近；而看涨期权 `max(S - K, 0)` 正是一组基础 ReLU 激活函数！买卖多个不同行权价 K 的蝴蝶价差（Butterfly）等于构造脉冲函数，从而直接从市场报价反推出市场隐含的概率密度（Breeden-Litzenberger）。而风险中性定价不是说投资者不怕风险，而是做了个数学换元：在测度 Q 下所有资产贴现后都是鞅（Martingale）。",
          en: "Call payoffs `max(S - K, 0)` are literally ReLU basis functions! Combining calls across strikes constructs any payoff curve, and narrow Butterflies act like Dirac delta probes extracting the market's implied probability density (Breeden-Litzenberger). Risk-neutral measure Q isn't an assumption that humans love risk—it's a change of variables ensuring zero arbitrage."
        },
        ddiaLink: {
          zh: "关联思想：坐标变换（Change of Representation）化简不可约计算",
          en: "Analogy: Coordinate transform turning subjective expectations into invariant replication cost"
        }
      },
      diagramTitle: {
        zh: "期权到期收益函数、Put-Call 合成等价性与隐含风险中性密度",
        en: "Option Payoff ReLU Basis, Put-Call Parity Equivalence & Breeden-Litzenberger Density"
      },
      diagramCaption: {
        zh: "左上展示看涨/看跌期权与蝶式价差（Butterfly）作为分段线性基函数的构建方式；左下展示 Put-Call Parity（C − P = S − K·e^-rT）合成远期的无套利关系；右侧展示期权价格对行权价 K 的二阶导数 ∂²C/∂K² 如何直接给出风险中性概率密度 f_Q(S_T)。",
        en: "Top-left: Calls/Puts and Butterflies as piecewise-linear ReLU/tent basis functions. Bottom-left: Put-Call Parity synthesizing a forward (C - P = PV(F - K)). Right: Second derivative ∂²C/∂K² yielding risk-neutral density."
      },
      concepts: [
        {
          label: "PUT-CALL PARITY & BOUNDS",
          title: { zh: "无套利边界与买卖权平价公式", en: "No-Arbitrage Bounds & Put-Call Parity" },
          desc: {
            zh: "同一个行权价 K 和到期日 T 的欧式看涨期权 C 与看跌期权 P 并不是两个独立资产：买入 1 份 Call 并卖出 1 份 Put，无论到期股价涨跌，你都会在 T 时刻精确收到 S_T − K（即一份远期合约）。",
            en: "European Calls and Puts with the same strike K and expiry T are locked together: Long 1 Call + Short 1 Put pays exact (S_T - K) in EVERY state of the world—identical to a Forward contract."
          },
          sweNote: {
            zh: "恒等式：C − P = S·e^(-qT) − K·e^(-rT)；且期权价格关于 K 必须是单调递减且下凸的，否则 Butterfly 出现负价格即存在静态无风险套利。",
            en: "Identity: C - P = S·e^(-qT) - K·e^(-rT). Convexity in K is mandatory; negative butterfly price = instant static arb."
          }
        },
        {
          label: "DYNAMIC REPLICATION",
          title: { zh: "动态复制与自融资组合", en: "Dynamic Replication & Self-Financing" },
          desc: {
            zh: "在无摩擦连续市场中，卖出一张期权后，只要你按每秒钟更新的 Delta 持有对应数量的股票并用现金账户借贷平衡（自融资，不额外掏钱也不抽钱），到期时组合价值将严格等于期权赔付。",
            en: "Sell an option, hold Delta shares dynamically rebalanced using a cash bank account (self-financing: zero external cash injection/withdrawal), and at expiry your hedge matches the option payoff with zero variance."
          },
          sweNote: {
            zh: "这就是为什么 Black-Scholes 公式里根本没有股票真实年化收益率 μ 的位置！",
            en: "Punchline: This replication proof is WHY the stock's real drift μ drops out of option pricing!"
          }
        },
        {
          label: "FTAP & RISK-NEUTRAL Q",
          title: { zh: "资产定价基本定理（FTAP）与测度 Q", en: "Fundamental Theorem of Asset Pricing" },
          desc: {
            zh: "第一定理：市场无套利 ⟺ 存在至少一个等价鞅测度 Q，使得任何资产价格等于未来现金流在 Q 下的期望贴现；第二定理：市场完备（所有衍生品可被复制） ⟺ 该测度 Q 唯一。",
            en: "FTAP 1: No arbitrage ⟺ an Equivalent Martingale Measure Q exists where discounted prices are martingales. FTAP 2: Complete markets ⟺ Q is unique."
          },
          sweNote: {
            zh: "工程师避坑：真实世界测度 P 用于估计风险/VaR/Alpha，风险中性测度 Q 仅用于衍生品插值定价！两者千万别混用。",
            en: "Crucial split: Real-world P is for risk/VaR/alpha; Risk-neutral Q is purely a pricing/hedging interpolation tool."
          }
        },
        {
          label: "BREEDEN-LITZENBERGER",
          title: { zh: "Breeden-Litzenberger 公式：从价格反推概率分布", en: "Breeden-Litzenberger Implied Density" },
          desc: {
            zh: "只要市场挂出了连续行权价 K 的看涨期权价格 C(K)，对 K 求一阶导数得到数字期权（过 K 概率），求二阶导数 ∂²C/∂K² 乘以 e^(rT) 就直接读出了市场隐含的到期股价概率密度分布！",
            en: "Differentiating Call price C(K) once wrt K gives digital probability; differentiating twice (e^(rT) · ∂²C/∂K²) directly recovers the market-implied risk-neutral PDF."
          },
          sweNote: {
            zh: "实战应用：通过观察财报日前后期权价格曲线的二阶差分，做市商能算出市场预期股价跳空的双峰分布。",
            en: "Use case: extracting bimodal earnings-jump probabilities directly from option butterfly prices."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "拿真实历史波动率或真实预期收益 μ 去计算期权理论价格", en: "Plugging Real-World Expected Drift μ Into Option Pricing" },
          desc: {
            zh: "很多软件工程师初学时直觉认为：「我觉得英伟达明年会涨 40%，所以看涨期权应该更贵」。错！因为买期权的同时别人可以通过卖空英伟达现货对冲掉方向风险，μ 在复制方程中被彻底消掉了。",
            en: "Intuition says 'bullish stock = pricier call'. Wrong! Because dealers delta-hedge with the underlying, the true expected return μ cancels out completely—only volatility and funding rates matter."
          }
        },
        {
          title: { zh: "忽视美式期权在除息日与高利率下的「提前行权」边界", en: "Forgetting Early Exercise on American Calls (Dividends) & Puts (Rates)" },
          desc: {
            zh: "无分红美式看涨期权永远不值得提前行权（Alive worth more than dead），但遇到大额分红前一天往往必须行权拿股息；而深度实值美式看跌期权在高利率环境下也值得提前行权早拿现金生息。",
            en: "Never exercise a non-dividend American Call early, EXCEPT right before an ex-dividend date when dividend > remaining time value. Deep ITM American Puts can also exercise early when interest rates are high."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：如果两家机构对某只股票未来一年的涨跌预测完全相反（一家看涨 30%，一家看跌 20%），为什么他们算出来的欧式看涨期权理论价格却应当是一模一样的？",
          en: "Feynman Check: If two quant desks strongly disagree on whether a stock will rise +30% or fall -20%, why should they still agree on the fair price of an option (given the same volatility)?"
        },
        guide: {
          zh: "参考表达：因为期权定价不是靠「猜方向算期望」，而是靠「复制成本」。不管看涨还是看跌，只要两家承认相同的波动率（即对冲路径的抖动剧烈程度），他们就可以通过不断买卖现货和现金借贷，完美复制出期权到期的收益。在复制过程中，标的自身的涨跌趋势（Drift μ）每一瞬间都被空头现货头寸抵消了。如果期权卖得比复制成本贵，看跌和看涨的人都会去卖期权并做动态复制套利。",
          en: "Reference: Because option pricing is replication cost, not directional forecasting. Both desks hedge out directional exposure continuously via dynamic Delta hedging. As long as they agree on volatility (path roughness), their self-financing replication portfolio costs the exact same amount—the stock's drift μ cancels at every step. Any price away from replication cost creates a guaranteed arbitrage."
        }
      },
      topics: [
        { id: "s06-01", en: "No-Arbitrage Bounds On Option Prices", zh: "期权价格的无套利边界条件", tier: "Core", startHere: true, gloss: { zh: "期权价格必须满足上下界、对行权价单调性以及蝶式凸性约束。", en: "Price bounds, strike monotonicity, and butterfly convexity required to prevent static arbitrage." } },
        { id: "s06-02", en: "Breeden-Litzenberger Formula", zh: "Breeden-Litzenberger 隐含密度公式", tier: "Advanced", startHere: true, gloss: { zh: "欧式看涨期权价格对行权价的二阶偏导直接给出到期风险中性概率密度。", en: "Second derivative of call price wrt strike equals discounted risk-neutral PDF." } },
        { id: "s06-03", en: "Dynamic Replication And Self-Financing Portfolios", zh: "动态复制与自融资投资组合", tier: "Advanced", startHere: true, gloss: { zh: "仅靠初始资本在标的与无风险现金间连续调仓即可精确复现衍生品到期赔付。", en: "Continuously rebalancing underlying + cash with zero external cashflow to match an option payoff." } },
        { id: "s06-04", en: "Fundamental Theorem Of Asset Pricing", zh: "资产定价基本定理（FTAP）", tier: "Advanced", startHere: true, gloss: { zh: "将「无套利」与「完备性」严格等价于风险中性鞅测度 Q 的存在性与唯一性。", en: "Equivalence between no-arbitrage/completeness and existence/uniqueness of martingale measure Q." } },
        { id: "s06-05", en: "Covered Call Overwriting", zh: "备兑看涨期权增强策略（Covered Call）", tier: "Foundational", startHere: false },
        { id: "s06-06", en: "Protective Puts", zh: "保护性看跌期权（尾部保险）", tier: "Foundational", startHere: false },
        { id: "s06-07", en: "Box Spread", zh: "箱型价差（Box Spread 合成借贷利率）", tier: "Core", startHere: false },
        { id: "s06-08", en: "Butterfly Spreads", zh: "蝶式价差组合", tier: "Core", startHere: false },
        { id: "s06-09", en: "Dividend Risk In Options", zh: "期权中的分红预期风险", tier: "Core", startHere: false },
        { id: "s06-10", en: "Moneyness Conventions", zh: "价值状态惯例（Spot vs Forward Moneyness & Delta）", tier: "Core", startHere: false },
        { id: "s06-11", en: "Options On Futures", zh: "期货期权（Futures Options）", tier: "Core", startHere: false },
        { id: "s06-12", en: "Pin Risk At Expiry", zh: "到期钉住风险（Pin Risk）", tier: "Core", startHere: false },
        { id: "s06-13", en: "Probability of Exercise and Dual Delta", zh: "行权概率与对偶 Delta（∂C/∂K）", tier: "Core", startHere: false },
        { id: "s06-14", en: "Ratio Spreads And Backspreads", zh: "比率价差与反向比率价差", tier: "Core", startHere: false },
        { id: "s06-15", en: "Risk Reversals And Collars", zh: "风险逆转（偏度交易）与领口期权", tier: "Core", startHere: false },
        { id: "s06-16", en: "Synthetic Option Positions", zh: "合成期权与合成现货头寸", tier: "Core", startHere: false },
        { id: "s06-17", en: "Zero-DTE And Weekly Options", zh: "末日期权（0DTE）与周期权 Gamma 风暴", tier: "Core", startHere: false },
        { id: "s06-18", en: "Change Of Numeraire", zh: "计价单位变换（Change of Numeraire）", tier: "Advanced", startHere: false },
        { id: "s06-19", en: "Complete And Incomplete Markets", zh: "完备市场与不完备市场", tier: "Advanced", startHere: false },
        { id: "s06-20", en: "Convexity Of Option Prices In Strike", zh: "期权价格关于行权价的凸性", tier: "Advanced", startHere: false },
        { id: "s06-21", en: "Risk-Neutral Vs Real-World Density", zh: "风险中性分布 Q vs 真实世界分布 P", tier: "Advanced", startHere: false },
        { id: "s06-22", en: "Static Replication Of Payoffs", zh: "奇异收益的静态复制方法", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 07: GREEKS & HEDGING ===================== */
    {
      id: "s07",
      num: 7,
      phase: "phase2",
      diagramKey: "s07",
      title: { zh: "希腊字母与动态对冲", en: "Greeks & Hedging" },
      subtitle: {
        zh: "Gamma-Theta 交易权衡、离散再平衡误差、交易成本下的 Leland 模型与交叉二阶 Greeks",
        en: "Gamma-Theta PnL tradeoff, discrete hedging variance, Leland transaction-cost vol, and Vanna/Charm"
      },
      thesis: {
        zh: "做市与衍生品交易台每天追踪的不是单张合约盈亏，而是将整个账簿的 PnL 按 Taylor 级数归因到 Delta、Gamma、Theta、Vega 与高阶交叉导数（Vanna/Charm）。",
        en: "Options desks manage risk by Taylor-expanding portfolio PnL into Delta, Gamma, Theta, Vega, and cross-Greeks (Vanna/Charm)—trading off realized Gamma swings against daily Theta decay."
      },
      sweAnalogy: {
        headline: {
          zh: "Greeks = 雅可比/海森矩阵；AAD（伴随自动微分）= PyTorch 反向传播移植到金融引擎",
          en: "Greeks = Jacobian & Hessian Sensitivities; AAD = Backpropagation for Risk Engines"
        },
        body: {
          zh: "做蒙特卡洛定价时，如果要算对 500 个市场参数的敏感度，传统「逐个扰动+重跑（Bump-and-Revalue）」需要跑 501 次模拟！金融工程引入了机器学习里一模一样的逆向自动微分（Adjoint Algorithmic Differentiation, AAD）：只需一次前向计算 + 一次反向传播计算图，就能在 O(1) 额外代价下同时拿到几百个 Greeks。",
          en: "Computing 500 Greeks via Bump-and-Revalue requires 501 Monte Carlo runs. Adjoint Algorithmic Differentiation (AAD) is literally PyTorch backpropagation on the pricing computation graph—getting ALL 500 sensitivities in one forward + one backward pass."
        },
        ddiaLink: {
          zh: "关联工程思维：数值稳定性、计算图反转（Backprop）与离散采样误差",
          en: "Engineering link: Computation-graph differentiation (AAD) & discretization error"
        }
      },
      diagramTitle: {
        zh: "Delta 对冲闭环：Gamma 波动收益 vs Theta 时间损耗与再平衡成本权衡",
        en: "Dynamic Delta-Hedging Loop: Gamma PnL vs Theta Decay & Rebalancing Cost"
      },
      diagramCaption: {
        zh: "展示做多期权（Long Gamma）通过「下跌买入现货、上涨卖出现货」不断捕获已实现波动率（½·Γ·ΔS²），以抵消每天必然流逝的时间价值（Θ·Δt）；对冲频率越密则离散误差越小但手续费越高（Leland 修正波动率）。",
        en: "Long Gamma earns ½·Γ·ΔS² by systematically buying low and selling high when re-hedging Delta, racing against daily Theta decay (Θ·Δt). Tighter rebalance thresholds reduce hedging variance at the cost of higher spread/fee drag."
      },
      concepts: [
        {
          label: "GAMMA-THETA TRADEOFF",
          title: { zh: "Gamma 与 Theta 的永恒等价交换", en: "The Gamma–Theta Tradeoff" },
          desc: {
            zh: "在 Black-Scholes PDE 里，Delta 中性组合的每日盈亏近似等于 `½ · Γ · S² · (σ_realized² − σ_implied²) · Δt`。买入期权（Long Gamma）等于赌市场实际抖动比隐含波动率大，为此每天支付 Theta 租金。",
            en: "For a Delta-hedged option book, daily PnL ≈ ½·Γ·S²·(σ_realized² − σ_implied²)·Δt. Long Gamma bets realized volatility beats the implied volatility you paid for via daily Theta decay."
          },
          sweNote: {
            zh: "直觉：买期权做 Delta 对冲 = 做多「已实现波动率 vs 隐含波动率」的方差互换。",
            en: "Core identity: Delta-hedged option PnL isolates (Realized Var − Implied Var) weighted by Dollar Gamma."
          }
        },
        {
          label: "DISCRETE HEDGING & LELAND",
          title: { zh: "离散对冲误差与交易成本（Leland 模型）", en: "Discrete Hedging Error & Leland's Model" },
          desc: {
            zh: "理论假设每毫秒连续对冲且零手续费。现实中如果每跳 1 分钱都调仓，买卖价差会吞噬全部利润；如果每周才调仓一次，离散路径方差会暴增。Leland 证明加了比例交易成本后，卖方要用更大的修正波动率来定价。",
            en: "Continuous zero-cost hedging is fiction. Rebalancing every tick bleeds spread; rebalancing monthly leaves huge variance. Leland showed proportional transaction costs shift effective pricing volatility upward for option sellers."
          },
          sweNote: {
            zh: "工程决策：生产环境常设固定 Delta 带（如 |Δ_book| > threshold 再对冲）或基于效用函数的带宽最优控制。",
            en: "Prod rule: hedge only when net Delta breaches a cost-aware tolerance band (Whalley-Wilmott)."
          }
        },
        {
          label: "CROSS GREEKS: VANNA & CHARM",
          title: { zh: "高阶交叉导数：Vanna 与 Charm", en: "Higher-Order Cross Greeks: Vanna & Charm" },
          desc: {
            zh: "Vanna（∂Δ/∂σ = ∂Vega/∂S）刻画波动率变化时 Delta 如何漂移；Charm（∂Δ/∂t）刻画时间流逝一天导致 Delta 自动漂移多少（临近到期日的 0DTE 期权尤为剧烈）。",
            en: "Vanna (∂Δ/∂σ) measures how your Delta shifts when implied vol moves; Charm (∂Δ/∂t) measures Delta bleed as expiry approaches—explosive in weekly/0DTE options."
          },
          sweNote: {
            zh: "实战效应：市场大跌时隐含波动率（VIX）飙升，通过做市商的 Vanna 敞口放大其被迫卖出现货的压力。",
            en: "Market effect: spot drops → IV spikes → Vanna forces dealer Delta-hedging flows."
          }
        },
        {
          label: "DOLLAR GREEKS & VEGA BUCKETS",
          title: { zh: "美元 Greeks 聚合与分期限 Vega", en: "Dollar Greeks & Vega Term Buckets" },
          desc: {
            zh: "不能把茅台和苹果的每股 Delta 直接相加，也不能把明天到期的 Vega 和两年后到期的 Vega 混为一谈——因为短期波动率变动幅度远大于长期。台子必须按美元敞口和期限桶（Tenor Buckets）分层监控。",
            en: "Never add raw share Deltas across stocks or raw Vegas across expiries—1M vol moves far more than 2Y vol. Aggregate in Dollar Greeks and bucket Vega across term-structure tenors."
          },
          sweNote: {
            zh: "单位统一：Dollar Delta = Δ · S · Qty；Dollar Gamma = ½ · Γ · S² · (1%)²。",
            en: "Normalize: Dollar Delta = Δ·S·N; 1% Dollar Gamma = 0.5·Γ·S²·(0.01)²."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "在实盘期权做市系统里忽视「Gamma Pin」与 Charm 加速", en: "Ignoring Expiry-Day Gamma & Charm Discontinuities" },
          desc: {
            zh: "平值期权临近收盘最后两小时，Gamma 和 Charm 趋向无穷大。标的在行权价上下震荡 0.1%，Delta 会在 0 和 1 之间剧烈跳变，传统按小时运行的风控批量作业会彻底失明。",
            en: "Near-ATM options in the final hours before expiry have exploding Gamma and Charm. Tiny spot ticks flip Delta from 0 to 1—hourly batch risk engines miss the cliff completely."
          }
        },
        {
          title: { zh: "假设所有期限的波动率会同幅平行移动（Flat Vega）", en: "Managing Portfolio Vega as One Scalar Instead of Term Buckets" },
          desc: {
            zh: "做了「空 1 周 Vega + 多 1 年 Vega」的日历价差后，账面总 Vega 可能显示为 0，但一旦突发新闻引爆近月波动率翻倍而远月纹丝不动，你会巨额亏损。",
            en: "A calendar spread (short 1W vol, long 1Y vol) might show zero net scalar Vega, yet blow up when an event spikes 1W vol while 1Y barely budges."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：用「波动率赌局」的语言解释为什么一个只做 Delta 对冲的期权买方，每天必须与 Theta 赛跑？",
          en: "Feynman Check: Explain in plain language how a Delta-hedged option buyer actually makes or loses money, and what role Theta plays."
        },
        guide: {
          zh: "参考表达：当你买入看涨期权并立刻卖空对应 Delta 的股票时，你把「涨跌方向」锁掉了，但因为期权有正的曲率（Long Gamma），每次股价跌了，你的 Delta 变小导致之前空单空多了，你自动低位买回；股价涨了，Delta 变大，你自动高位加空。只要股价足够上下折腾（已实现波动率高），这种「低买高卖」不断收割现金；但每天早上醒来，期权寿命缩短一天就会损失固定的时间价值（Theta）。赚还是亏，完全看你来回对冲割到的波动率收益能不能覆盖每天交的 Theta 房租。",
          en: "Reference: By buying an option and delta-hedging, you neutralize first-order direction and isolate curvature (Gamma). Whenever the stock drops, your Delta shrinks so you buy shares back low; whenever it rises, Delta grows so you sell shares high. You harvest cash from choppy moves—while paying daily time-decay rent (Theta). Profit depends purely on whether realized choppiness outpaces the implied vol priced into your Theta."
        }
      },
      topics: [
        { id: "s07-01", en: "Delta Hedging Frequency And Costs", zh: "Delta 对冲频率与交易成本平衡", tier: "Advanced", startHere: true, gloss: { zh: "对冲过密吃掉价差、过疏放大路径方差，最优策略是在无交易带宽内忍受小幅漂移。", en: "Balancing hedging variance (too infrequent) vs spread burn (too frequent) via optimal no-trade bands." } },
        { id: "s07-02", en: "Dynamic vs Static Hedging", zh: "动态对冲 vs 静态对冲", tier: "Advanced", startHere: true, gloss: { zh: "靠连续微调现货对冲路径风险，对比用一篮子香草期权一次锁定非线性赔付。", en: "Continuous underlying rebalancing vs locking nonlinear payoffs upfront with vanilla option strips." } },
        { id: "s07-03", en: "Option Book PnL Attribution", zh: "期权账簿盈亏归因（PnL Explain）", tier: "Advanced", startHere: true, gloss: { zh: "把每日总盈亏拆解为 Theta、Gamma、Vega、Charm/Vanna 与高阶未解释残差。", en: "Decomposing daily book PnL into Theta, Gamma, Vega, cross-Greeks, and unexplained residual." } },
        { id: "s07-04", en: "Aggregating Greeks Across A Portfolio", zh: "全组合多维度 Greeks 聚合", tier: "Core", startHere: false },
        { id: "s07-05", en: "Dealer Gamma Exposure", zh: "做市商净 Gamma 敞口（GEX）与市场反馈", tier: "Core", startHere: false },
        { id: "s07-06", en: "Dollar Greeks And Position Scaling", zh: "美元化 Greeks 与跨标的仓位缩放", tier: "Core", startHere: false },
        { id: "s07-07", en: "Rho And Interest Rate Sensitivity", zh: "Rho 与利率敏感度", tier: "Core", startHere: false },
        { id: "s07-08", en: "Adjoint Algorithmic Differentiation", zh: "伴随自动微分（AAD）高速计算 Greeks", tier: "Advanced", startHere: false },
        { id: "s07-09", en: "Discrete Hedging Error", zh: "离散时间对冲误差分布", tier: "Advanced", startHere: false },
        { id: "s07-10", en: "Gamma Hedging With Options", zh: "用其他期权对冲 Gamma 曲率风险", tier: "Advanced", startHere: false },
        { id: "s07-11", en: "Leland's Model For Hedging With Costs", zh: "考虑交易成本的 Leland 修正波动率模型", tier: "Advanced", startHere: false },
        { id: "s07-12", en: "Minimum Variance Delta", zh: "考虑微笑斜率的最小方差 Delta（MV Delta）", tier: "Advanced", startHere: false },
        { id: "s07-13", en: "Monte Carlo Greeks: Pathwise And Likelihood Ratio", zh: "蒙特卡洛 Greeks：路径微分与似然比法", tier: "Advanced", startHere: false },
        { id: "s07-14", en: "Skew Risk And Smile Hedging", zh: "偏度风险（Skew）与波动率微笑对冲", tier: "Advanced", startHere: false },
        { id: "s07-15", en: "Vanna And Charm", zh: "Vanna（波动率-价格交叉）与 Charm（时间-Delta）", tier: "Advanced", startHere: false },
        { id: "s07-16", en: "Vega Bucketing And Term Structure Hedging", zh: "Vega 期限分桶与期限结构对冲", tier: "Advanced", startHere: false }
      ]
    },

    /* ===================== STAGE 08: PRICING MODELS ===================== */
    {
      id: "s08",
      num: 8,
      phase: "phase2",
      diagramKey: "s08",
      title: { zh: "衍生品定价与数值模型", en: "Pricing Models" },
      subtitle: {
        zh: "Black-Scholes PDE、隐含波动率求根、二叉树/PDE/蒙特卡洛方差缩减、美式 LSM 与模型校准",
        en: "Black-Scholes PDE, IV inversion, trees/Monte Carlo/FFT, Longstaff-Schwartz American MC, and calibration"
      },
      thesis: {
        zh: "交易员用模型不是为了算出「市场错了」，而是把市场上一组离散报价校准（Calibrate）成平滑一致的参数曲面，再用数值方法给非标奇异合约插值定价与风控。",
        en: "Quants don't build pricing models to declare liquid vanilla markets 'wrong'—they calibrate models to liquid quotes so they can consistently price and hedge illiquid or exotic contracts."
      },
      sweAnalogy: {
        headline: {
          zh: "IV 曲面校准 = 反向工程参数拟合；数值引擎选型 = 时空复杂度与维度的工程权衡",
          en: "Calibration = Inverse Optimization; Pricing Engines = Compute/Dimension Tradeoff"
        },
        body: {
          zh: "软件工程师一眼就能看懂四种数值算法的分工：1) 解析解/FFT（O(1) / O(N log N)，极快但仅限特定假设模型）；2) 二叉树/有限差分 PDE（低维 1D–2D 极快且天然支持美式提前行权，但维数一高指数爆炸）；3) 蒙特卡洛（O(M) 免疫维度灾难、易支持路径依赖，靠 Sobol 准随机与控制变量提速，再用 Longstaff-Schwartz 最小二乘回归解美式期权）。",
          en: "Numerical pricing mirrors CS algorithm tradeoffs: Closed-form/Carr-Madan FFT is O(1)/O(N log N) for vanilla; Finite-Difference PDEs/Trees handle 1D–2D American boundaries fast but suffer curse of dimensionality; Monte Carlo scales linearly in dimension for path-dependent payoffs, accelerated by Sobol QMC, Control Variates, and Longstaff-Schwartz regression for early exercise."
        },
        ddiaLink: {
          zh: "关联工程思维：数值求根收敛（Brent/Newton）、缓存预热与 GPU 并行",
          en: "Engineering link: Root-finding convergence, numerical stability & SIMD/GPU MC"
        }
      },
      diagramTitle: {
        zh: "衍生品定价数值引擎矩阵与市场隐含波动率校准闭环",
        en: "Pricing Engine Tradeoffs (PDE / Tree / MC / FFT) & Market Calibration Loop"
      },
      diagramCaption: {
        zh: "左侧展示从香草期权市场报价 → 反解隐含波动率（Brent/Newton 求根）→ 正则化拟合随机波动率/局部波动率模型（Calibration）的逆向循环；右侧按维度、路径依赖与提前行权特性对比四大数值引擎。",
        en: "Left: Market quotes → Implied Vol inversion → Regularized model calibration feedback loop. Right: Comparing Closed-Form/FFT, Trees/PDE, and Variance-Reduced Monte Carlo across dimension and path-dependency."
      },
      concepts: [
        {
          label: "IMPLIED VOLATILITY INVERSION",
          title: { zh: "隐含波动率（IV）与高效求根算法", en: "Implied Volatility Inversion Algorithms" },
          desc: {
            zh: "Black-Scholes 把 σ 映射成价格 C(σ) 有解析公式，但反过来把市场成交价映射回 σ 却没有闭式解！由于期权价格关于 σ 严格单调递增（Vega > 0），实际交易用 Newton-Raphson + Brent/Jäckel 保障在极度虚值区依然稳定收敛。",
            en: "BS maps σ → Price in closed form, but inverting Market Price → Implied Vol σ has no closed formula. Since Vega > 0 globally, production engines pair Newton-Raphson with safe bracketing (Brent) or Peter Jäckel's 'Let's Be Rational' method."
          },
          sweNote: {
            zh: "数值坑：在深度实值/虚值区 Vega 趋近于 0，纯 Newton 步长会除以接近零的数字直接爆炸 NaN！",
            en: "Numerical bug: pure Newton-Raphson divides by tiny Vega near deep ITM/OTM wings and overflows."
          }
        },
        {
          label: "CALIBRATION & REGULARIZATION",
          title: { zh: "模型校准（Calibration）与过拟合正则化", en: "Model Calibration & Regularization" },
          desc: {
            zh: "校准就是跑最小二乘优化，让模型输出的一组期权价尽可能贴近市场成交价。但市场报价本身含买卖价差噪声，如果不加正则项约束参数平滑性，明天市场微动一点，校准出的参数就会剧烈跳变（Calibration Instability），导致对冲比率大乱。",
            en: "Calibration solves an inverse optimization matching model prices to market quotes. Unregularized fits overfit bid-ask noise—causing unstable parameters that jump wildly next day and generate phantom hedge turnover."
          },
          sweNote: {
            zh: "类比 ML：就像给神经网络加 L2 正则化，惩罚参数偏离昨日先验值，换取 Greeks 稳定。",
            en: "ML parallel: Tikhonov / L2 prior regularization stabilizes Greeks across daily recalibrations."
          }
        },
        {
          label: "MONTE CARLO ACCELERATION",
          title: { zh: "蒙特卡洛方差缩减与准随机数（QMC）", en: "Monte Carlo Variance Reduction & Sobol QMC" },
          desc: {
            zh: "朴素 MC 误差按 1/√N 缓慢收敛（精度翻 10 倍需要算力翻 100 倍）。工程上必用四板斧：1) 对偶变量（Antithetic +Z/-Z）；2) 控制变量（用已知解析解做残差纠偏）；3) 重要抽样；4) Sobol 低差异序列使收敛提速到接近 1/N。",
            en: "Naive MC converges at O(1/√N)—10x accuracy costs 100x compute. Production quant MC stacks Antithetic variates, Control Variates (known BS benchmark), Brownian Bridge, and Sobol Quasi-MC approaching O(1/N) convergence."
          },
          sweNote: {
            zh: "Longstaff-Schwartz (LSM)：用横截面最小二乘回归估算「继续持有价值」，解决 MC 本来不能向后倒推美式提前行权的难题。",
            en: "LSM algorithm uses cross-sectional least squares across simulated paths to price American early exercise."
          }
        },
        {
          label: "MODEL RISK & BS FAILURES",
          title: { zh: "Black-Scholes 失败模式与模型风险", en: "Black-Scholes Failure Modes & Model Risk" },
          desc: {
            zh: "BS 假设对数正态恒定波动率与连续无跳空，但现实存在波动率微笑（Smile/Skew）、肥尾跳空（Lévy/Jump-Diffusion）与随机波动率（Heston/SABR）。对于结构化奇异品，两个都能完美拟合香草曲面的模型，给出的奇异价差可能天差地别——这就是模型风险。",
            en: "BS fails on fat tails, jumps, and volatility skew. Crucially, two advanced models (e.g., Local Vol vs Stochastic Vol) can calibrate identically to every vanilla option yet give radically different exotic barrier prices—pure Model Risk."
          },
          sweNote: {
            zh: "风控实践：交易台对奇异衍生品计提 Model Risk Reserve，并对多个竞品模型取包络区间。",
            en: "Desk practice: mark exotic books against multiple calibrated models and reserve the dispersion."
          }
        }
      ],
      gotchas: [
        {
          title: { zh: "在蒙特卡洛里用简单 Euler 离散化步长处理有边界/高曲率随机过程", en: "Naive Euler Discretization Causing Negative Variance in CIR/Heston" },
          desc: {
            zh: "例如 Heston 随机波动率里的 CIR 平方根过程，理论上方差永远非负，但粗步长 Euler 模拟很容易在一步之内撞成负数导致 `Math.sqrt(negative)` 崩溃。必须采用 Milstein、对数变换或 QE（Quadratic Exponential）精确格式。",
            en: "Even though continuous CIR/Heston variance stays positive under Feller condition, naive Euler steps frequently go negative and trigger `sqrt(neg)` NaNs—use Andersen QE or Milstein schemes."
          }
        },
        {
          title: { zh: "只看期权拟合误差低，却忘了检查校准曲面的「日历与蝶式无套利条件」", en: "Calibrating a Smooth Vol Surface That Violates Static Arbitrage" },
          desc: {
            zh: "用多项式或神经网络拟合波动率微笑曲线时，一旦在翅膀（Wings）部分出现轻微下凹或不同到期日总方差交叉，后续蒙特卡洛或 PDE 网格就会直接产生负概率密度导致解算器发散。",
            en: "Fitting IV with splines/neural nets without enforcing non-negative butterfly/calendar density creates negative local variances and explodes PDE/local-vol solvers."
          }
        }
      ],
      feynman: {
        prompt: {
          zh: "费曼检验：既然大家都知道 Black-Scholes 假定波动率恒定是错的，为什么全世界的期权交易员至今仍然天天在用 Black-Scholes 公式？",
          en: "Feynman Check: If everyone knows Black-Scholes' constant-volatility assumption is empirically false, why does every options desk still run Black-Scholes every second?"
        },
        guide: {
          zh: "参考表达：Black-Scholes 早已不再被当成「预测真理的模型」，而是被当作一个全行业统一的「报价单位转换器（Translation Protocol）」！交易员在市场上直接报不同的隐含波动率（不同行权价对应不同 σ，即波动率微笑），然后把它塞进 Black-Scholes 公式转换成具体的美元价格。就像不管文件真实压缩率如何，大家统一用 UTF-8 字节编码协议通信一样，BS 公式就是期权价格与波动率之间的通用编解码器。",
          en: "Reference: Desks no longer treat Black-Scholes as a literal model of reality—they use it as the market's universal encoding protocol! Traders quote Implied Volatility per strike/expiry (forming the volatility smile) and feed each point into BS to convert between 'vol units' and 'dollar price units', like a lossless codec everyone agrees on."
        }
      },
      topics: [
        { id: "s08-01", en: "Calibrating A Model To Market Prices", zh: "将定价模型校准至市场报价", tier: "Advanced", startHere: true, gloss: { zh: "通过正则化数值优化反推模型参数，使其无套利地复现全市场液态期权报价。", en: "Regularized inverse optimization tuning model parameters to match liquid vanilla option prices." } },
        { id: "s08-02", en: "Deriving The Black-Scholes PDE", zh: "推导 Black-Scholes 偏微分方程", tier: "Advanced", startHere: true, gloss: { zh: "用伊藤引理展开衍生品价值并构建 Delta 中性无风险组合，得到热传导型 PDE。", en: "Applying Itô's lemma and continuous delta-hedging to eliminate Brownian risk and obtain the BS PDE." } },
        { id: "s08-03", en: "Implied Volatility Inversion Algorithms", zh: "隐含波动率反解求根算法", tier: "Advanced", startHere: true, gloss: { zh: "在深度实/虚值 Vega 极小区域仍保持机器精度收敛的求根算法（如 Jäckel 法）。", en: "Numerically stable root-finders (Brent / Rational approximations) preventing div-by-zero in wings." } },
        { id: "s08-04", en: "Longstaff-Schwartz American Monte Carlo", zh: "Longstaff-Schwartz 美式期权蒙特卡洛（LSM）", tier: "Advanced", startHere: true, gloss: { zh: "结合前向路径模拟与后向截面最小二乘回归近似继续持有价值，破解美式行权难题。", en: "Backward least-squares regression over forward simulated paths to estimate continuation values." } },
        { id: "s08-05", en: "Model Risk In Derivatives", zh: "衍生品定价中的模型风险", tier: "Advanced", startHere: true, gloss: { zh: "不同模型虽能给出相同香草价，但在障碍/路径依赖奇异品上产生巨大分歧的风险。", en: "Pricing & hedging divergence across models that match identical vanillas on path-dependent exotics." } },
        { id: "s08-06", en: "Variance Reduction in Monte Carlo Pricing", zh: "蒙特卡洛定价中的方差缩减技术", tier: "Advanced", startHere: true, gloss: { zh: "利用对偶路径、控制变量与分层抽样在不增算力下成倍压低估算标准误。", en: "Antithetic variates, control variates, and stratification cutting simulation error at fixed compute." } },
        { id: "s08-07", en: "Bachelier Normal Model", zh: "Bachelier 正态分布定价模型（支持负利率/负油价）", tier: "Core", startHere: false },
        { id: "s08-08", en: "Black-76 Model", zh: "Black-76 期货/远期期权模型", tier: "Core", startHere: false },
        { id: "s08-09", en: "Black-Scholes Assumptions And Failure Modes", zh: "Black-Scholes 核心假设与现实失效模式", tier: "Core", startHere: false },
        { id: "s08-10", en: "Control Variates In Option Pricing", zh: "期权定价中的控制变量技巧", tier: "Core", startHere: false },
        { id: "s08-11", en: "CRR And Jarrow-Rudd Tree Parameters", zh: "CRR 与 Jarrow-Rudd 二叉树参数化", tier: "Core", startHere: false },
        { id: "s08-12", en: "Euler And Milstein Schemes", zh: "随机微分方程 Euler 与 Milstein 离散格式", tier: "Core", startHere: false },
        { id: "s08-13", en: "Garman-Kohlhagen FX Option Model", zh: "Garman-Kohlhagen 外汇期权模型", tier: "Core", startHere: false },
        { id: "s08-14", en: "Trinomial Tree Pricing", zh: "三叉树数值定价模型", tier: "Core", startHere: false },
        { id: "s08-15", en: "Affine Jump-Diffusion Models", zh: "仿射跳跃扩散模型（Bates/Duffie-Pan-Singleton）", tier: "Advanced", startHere: false },
        { id: "s08-16", en: "Brownian Bridge And Stratified Sampling", zh: "布朗桥（Brownian Bridge）与分层抽样", tier: "Advanced", startHere: false },
        { id: "s08-17", en: "Calibration Stability And Regularization", zh: "校准稳定性与正则化防抖", tier: "Advanced", startHere: false },
        { id: "s08-18", en: "Carr-Madan FFT Pricing", zh: "Carr-Madan 快速傅里叶变换定价（FFT）", tier: "Advanced", startHere: false },
        { id: "s08-19", en: "Characteristic Function Pricing", zh: "基于特征函数的期权定价", tier: "Advanced", startHere: false },
        { id: "s08-20", en: "Constant Elasticity Of Variance Model", zh: "常弹性方差模型（CEV）", tier: "Advanced", startHere: false },
        { id: "s08-21", en: "Levy Processes In Option Pricing", zh: "Lévy 跳跃过程在定价中的应用", tier: "Advanced", startHere: false },
        { id: "s08-22", en: "Neural Network Option Pricing", zh: "神经网络代理期权定价与校准加速", tier: "Advanced", startHere: false },
        { id: "s08-23", en: "Quasi-Monte Carlo And Sobol Sequences", zh: "准蒙特卡洛（QMC）与 Sobol 低差异序列", tier: "Advanced", startHere: false },
        { id: "s08-24", en: "Variance Gamma Model", zh: "方差伽马模型（Variance Gamma）", tier: "Advanced", startHere: false }
      ]
    }
  ]
};
