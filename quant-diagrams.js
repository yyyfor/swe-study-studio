/* ============================================================
   KnowPi Cobalt-Blue Vector Diagrams (17 Bilingual SVGs)
   Exposes window.QUANT_DIAGRAMS.render(key, lang)
   ============================================================ */

(function () {
  function defs(p) {
    return `
      <defs>
        <marker id="kp-${p}-w" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#E2E8F0"/>
        </marker>
        <marker id="kp-${p}-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38BDF8"/>
        </marker>
        <marker id="kp-${p}-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#FBBF24"/>
        </marker>
        <marker id="kp-${p}-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#34D399"/>
        </marker>
        <marker id="kp-${p}-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#FB7185"/>
        </marker>
      </defs>`;
  }

  function box(x, y, w, h, fill, stroke, rx) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 10}" fill="${fill}" stroke="${stroke || "rgba(255,255,255,0.22)"}" stroke-width="1.3"/>`;
  }

  function txt(x, y, text, opts) {
    const o = opts || {};
    const anchor = o.anchor ? ` text-anchor="${o.anchor}"` : "";
    const weight = o.weight || "700";
    const size = o.size || "12";
    const fill = o.fill || "#FFFFFF";
    const cls = o.mono ? ` font-family="JetBrains Mono, SF Mono, Menlo, monospace"` : ` font-family="PingFang SC, -apple-system, sans-serif"`;
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}"${anchor}${cls}>${text}</text>`;
  }

  const BUILDERS = {
    /* ==================== PANORAMA: 4-PHASE 16-STAGE ROADMAP ==================== */
    panorama(t) {
      const phases = [
        {
          y: 22, label: t("PHASE I · 资产类别、数据惯例与清算机构", "PHASE I · ASSETS, DATA CONVENTIONS & INSTITUTIONS"),
          bg: "#2347B2", accent: "#38BDF8",
          nodes: [
            { id: "s01", n: "01", zh: "股票市场", en: "Equities", sub: t("ETF套利 · 融券", "ETF Arb · Loan") },
            { id: "s02", n: "02", zh: "固定收益", en: "Fixed Income", sub: t("零息曲线 · DV01", "Zero Curve · DV01") },
            { id: "s03", n: "03", zh: "外汇市场", en: "Foreign Exch.", sub: t("CIP平价 · 基差", "CIP · Basis") },
            { id: "s04", n: "04", zh: "数据惯例", en: "Market Data", sub: t("双时态 · 复权", "Bi-Temp · PIT") },
            { id: "s05", n: "05", zh: "清算机构", en: "Institutions", sub: t("CCP · PB · DvP", "CCP · PB · DvP") }
          ]
        },
        {
          y: 132, label: t("PHASE II · 衍生品定价、动态复制与敏感度", "PHASE II · DERIVATIVES PRICING & GREEKS"),
          bg: "#2347B2", accent: "#FBBF24",
          nodes: [
            { id: "s06", n: "06", zh: "期权理论", en: "Options Theory", sub: t("Put-Call · 测度Q", "Parity · Q-Meas") },
            { id: "s07", n: "07", zh: "Greeks 对冲", en: "Greeks & Hedge", sub: t("Gamma/Theta · AAD", "Γ/Θ · AAD") },
            { id: "s08", n: "08", zh: "定价模型", en: "Pricing Models", sub: t("BS · MC · 校准", "BS · QMC · Calib") }
          ]
        },
        {
          y: 242, label: t("PHASE III · 微观结构、做市控制与执行调度", "PHASE III · ORDER BOOKS, MARKET MAKING & EXECUTION"),
          bg: "#2347B2", accent: "#34D399",
          nodes: [
            { id: "s09", n: "09", zh: "限价订单簿", en: "Order Books", sub: t("FIFO · L3 · Micro", "FIFO · L3 · Micro") },
            { id: "s10", n: "10", zh: "做市策略", en: "Market Making", sub: t("Markout · 偏斜", "Markout · Skew") },
            { id: "s11", n: "11", zh: "交易成本", en: "Trans. Costs", sub: t("冲击 · IS 缺口", "Impact · IS") },
            { id: "s12", n: "12", zh: "执行算法", en: "Execution Algos", sub: t("Almgren · 暗池", "AC · Dark Pool") }
          ]
        },
        {
          y: 352, label: t("PHASE IV · 组合优化、尾部风控、因子与职业图谱", "PHASE IV · PORTFOLIO, RISK, FACTORS & INDUSTRY"),
          bg: "#2347B2", accent: "#C4B5FD",
          nodes: [
            { id: "s13", n: "13", zh: "组合构建", en: "Portfolio Const.", sub: t("收缩 · HRP · 凯利", "Shrink · HRP · Kelly") },
            { id: "s14", n: "14", zh: "风险度量", en: "Risk Measures", sub: t("VaR · ES · 极值", "VaR · ES · EVT") },
            { id: "s15", n: "15", zh: "因子模型", en: "Factor Models", sub: t("Barra · 中性化", "Barra · Neutral") },
            { id: "s16", n: "16", zh: "机构与角色", en: "Firms & Roles", sub: t("Pod · Prop · QD", "Pod · Prop · QD") }
          ]
        }
      ];

      let rowsSvg = "";
      phases.forEach((ph) => {
        rowsSvg += box(24, ph.y, 872, 94, ph.bg, "rgba(255,255,255,0.2)", 12);
        rowsSvg += txt(40, ph.y + 21, ph.label, { size: "11", fill: ph.accent, mono: true });
        const count = ph.nodes.length;
        const gap = 12;
        const usableW = 840;
        const cardW = Math.floor((usableW - gap * (count - 1)) / count);
        ph.nodes.forEach((nd, idx) => {
          const nx = 40 + idx * (cardW + gap);
          const ny = ph.y + 30;
          rowsSvg += `<g class="pano-node" data-jump="${nd.id}" style="cursor:pointer">`;
          rowsSvg += box(nx, ny, cardW, 54, "#163185", ph.accent, 9);
          rowsSvg += txt(nx + 10, ny + 18, `${nd.n}`, { size: "10", fill: ph.accent, mono: true });
          rowsSvg += txt(nx + 30, ny + 18, t(nd.zh, nd.en), { size: "12.5", fill: "#FFFFFF" });
          rowsSvg += txt(nx + 10, ny + 38, nd.sub, { size: "10.5", fill: "#CBD5E1", weight: "500" });
          rowsSvg += `</g>`;
        });
      });

      return `
        <svg viewBox="0 0 920 468" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QuantMemo Route 03 Architecture Map">
          ${defs("qpano")}
          <rect x="0" y="0" width="920" height="468" rx="14" fill="#1D3FA3"/>
          ${rowsSvg}
          <line x1="460" y1="116" x2="460" y2="130" stroke="#93C5FD" stroke-width="1.8" marker-end="url(#kp-qpano-c)"/>
          <line x1="460" y1="226" x2="460" y2="240" stroke="#93C5FD" stroke-width="1.8" marker-end="url(#kp-qpano-c)"/>
          <line x1="460" y1="336" x2="460" y2="350" stroke="#93C5FD" stroke-width="1.8" marker-end="url(#kp-qpano-c)"/>
        </svg>`;
    },

    /* ==================== STAGE 01: EQUITIES ==================== */
    s01(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs01")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 408, 296, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("ETF 一二级市场申赎套利闭环", "ETF Creation / Redemption Arbitrage"), { size: "13", fill: "#38BDF8" })}
          ${box(44, 72, 162, 64, "#142D7A", "#38BDF8", 10)}
          ${txt(125, 98, t("一篮子成分股 (NAV)", "Underlying Basket"), { anchor: "middle", size: "12" })}
          ${txt(125, 118, t("如 SPY 500 只股票", "500 S&P Constituents"), { anchor: "middle", size: "10.5", fill: "#BAE6FD", weight: "500" })}
          ${box(246, 72, 162, 64, "#142D7A", "#34D399", 10)}
          ${txt(327, 98, t("授权参与人 (AP)", "Authorized Part. (AP)"), { anchor: "middle", size: "12" })}
          ${txt(327, 118, t("监测 P_ETF > NAV", "Detects P_ETF > NAV"), { anchor: "middle", size: "10.5", fill: "#A7F3D0", weight: "500" })}
          ${box(126, 200, 202, 74, "#142D7A", "#FBBF24", 10)}
          ${txt(227, 226, t("二级市场卖出 ETF 份额", "Sell Minted ETF Shares"), { anchor: "middle", size: "12" })}
          ${txt(227, 246, t("溢价收敛至套利成本内", "Premium Collapses to NAV"), { anchor: "middle", size: "10.5", fill: "#FDE68A", weight: "500" })}
          <line x1="206" y1="104" x2="244" y2="104" stroke="#38BDF8" stroke-width="2" marker-end="url(#kp-qs01-c)"/>
          <line x1="327" y1="136" x2="275" y2="198" stroke="#34D399" stroke-width="2" marker-end="url(#kp-qs01-g)"/>
          <line x1="175" y1="198" x2="125" y2="138" stroke="#FBBF24" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#kp-qs01-a)"/>
          ${txt(84, 174, t("实物申购/赎回", "Create / Redeem"), { size: "10.5", fill: "#FDE68A" })}

          ${box(450, 22, 408, 296, "#2449B8", "rgba(251,113,133,0.45)", 12)}
          ${txt(466, 46, t("融券做空与 Special 高息借券机制", "Stock Loan & Short-Selling Flow"), { size: "13", fill: "#FDA4AF" })}
          ${box(474, 74, 165, 64, "#142D7A", "#C4B5FD", 10)}
          ${txt(556, 98, t("托管行 / 长仓出借人", "Custodian Lender"), { anchor: "middle", size: "12" })}
          ${txt(556, 118, t("GC 费率低 · Special 高", "GC Cheap vs Special"), { anchor: "middle", size: "10.5", fill: "#DDD6FE", weight: "500" })}
          ${box(670, 74, 165, 64, "#142D7A", "#FB7185", 10)}
          ${txt(752, 98, t("对冲基金空头 (Short)", "Short Seller"), { anchor: "middle", size: "12" })}
          ${txt(752, 118, t("先拿 Locate 再卖出", "Locate → Sell → Rebate"), { anchor: "middle", size: "10.5", fill: "#FECDD3", weight: "500" })}
          ${box(492, 196, 326, 86, "#142D7A", "#93C5FD", 10)}
          ${txt(655, 222, t("现金抵押品账户 (Prime Broker)", "Cash Collateral Account (PB)"), { anchor: "middle", size: "12" })}
          ${txt(655, 244, t("GC: 收取正 Rebate 利息 | Special: 负 Rebate 倒贴费率", "GC: Positive Rebate | Special: Negative Rebate Fee"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", weight: "500" })}
          ${txt(655, 264, t("⚠ 除息日须赔付替代股息 · 随时面临 Recall 强制平仓", "⚠ Pays Manufactured Div + Risk of Sudden Recall"), { anchor: "middle", size: "10.5", fill: "#FBBF24", weight: "600" })}
          <line x1="639" y1="106" x2="668" y2="106" stroke="#FB7185" stroke-width="2" marker-end="url(#kp-qs01-r)"/>
          <line x1="752" y1="138" x2="752" y2="194" stroke="#38BDF8" stroke-width="2" marker-end="url(#kp-qs01-c)"/>
        </svg>`;
    },

    /* ==================== STAGE 02: FIXED INCOME ==================== */
    s02(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs02")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 410, 180, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("零息曲线自举剥离 (Bootstrapping)", "Zero-Curve Bootstrapping DAG"), { size: "12.5", fill: "#38BDF8" })}
          ${box(38, 72, 108, 60, "#142D7A", "#38BDF8", 9)}
          ${txt(92, 97, "3M / 6M Bill", { anchor: "middle", size: "11.5", mono: true })}
          ${txt(92, 116, "→ DF(0.5y)", { anchor: "middle", size: "10.5", fill: "#7DD3FC", mono: true })}
          ${box(172, 72, 108, 60, "#142D7A", "#34D399", 9)}
          ${txt(226, 97, "1Y / 2Y Note", { anchor: "middle", size: "11.5", mono: true })}
          ${txt(226, 116, "→ DF(2y)", { anchor: "middle", size: "10.5", fill: "#6EE7B7", mono: true })}
          ${box(306, 72, 110, 60, "#142D7A", "#FBBF24", 9)}
          ${txt(361, 97, "10Y / 30Y", { anchor: "middle", size: "11.5", mono: true })}
          ${txt(361, 116, "→ DF(10y)", { anchor: "middle", size: "10.5", fill: "#FDE68A", mono: true })}
          <line x1="146" y1="102" x2="170" y2="102" stroke="#38BDF8" stroke-width="2" marker-end="url(#kp-qs02-c)"/>
          <line x1="280" y1="102" x2="304" y2="102" stroke="#34D399" stroke-width="2" marker-end="url(#kp-qs02-g)"/>
          ${txt(38, 165, t("逐层前向代入求解 DF(t)，用于全市场无套利贴现", "Forward substitution extracts arbitrage-free DF(t)"), { size: "10.5", fill: "#CBD5E1", weight: "500" })}

          ${box(450, 22, 408, 180, "#2449B8", "rgba(251,191,36,0.45)", 12)}
          ${txt(466, 46, t("价格-收益率曲线：正凸性 vs MBS 负凸性", "Price-Yield: Positive vs MBS Negative Convexity"), { size: "12.5", fill: "#FBBF24" })}
          <line x1="485" y1="170" x2="820" y2="170" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="485" y1="62" x2="485" y2="170" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <path d="M 505 72 Q 620 142 805 162" fill="none" stroke="#34D399" stroke-width="2.6"/>
          <path d="M 505 102 Q 610 104 795 164" fill="none" stroke="#FB7185" stroke-width="2.4" stroke-dasharray="5 3"/>
          <line x1="510" y1="84" x2="770" y2="162" stroke="#93C5FD" stroke-width="1.3" stroke-dasharray="3 3"/>
          ${txt(558, 76, t("普通国债 (正凸性)", "Bullet Bond (+Convexity)"), { size: "10.5", fill: "#6EE7B7" })}
          ${txt(635, 114, t("MBS (提前还款封顶)", "MBS (Negative Convexity)"), { size: "10.5", fill: "#FDA4AF" })}
          ${txt(818, 186, t("Yield y →", "Yield y →"), { anchor: "end", size: "10", fill: "#CBD5E1", mono: true })}

          ${box(22, 218, 836, 100, "#2449B8", "rgba(196,181,253,0.45)", 12)}
          ${txt(38, 244, t("Repo 隔夜抵押融资管道 & 2s10s 久期中性对冲", "Repo Financing Pipe & DV01-Neutral Curve Sizing"), { size: "12.5", fill: "#C4B5FD" })}
          ${box(40, 258, 220, 44, "#142D7A", "#38BDF8", 8)}
          ${txt(150, 284, t("抵押国债 ↔ 融入现金 (Repo)", "Pledge Bond ↔ Borrow Cash"), { anchor: "middle", size: "11.5" })}
          ${box(294, 258, 260, 44, "#142D7A", "#34D399", 8)}
          ${txt(424, 284, t("2s10s 交易必须对齐 DV01", "Match DV01 (Not Par Notional!)"), { anchor: "middle", size: "11.5" })}
          ${box(588, 258, 250, 44, "#142D7A", "#FBBF24", 8)}
          ${txt(713, 284, t("期货交割选最便宜券 (CTD)", "Short Picks CTD via CF"), { anchor: "middle", size: "11.5" })}
          <line x1="260" y1="280" x2="292" y2="280" stroke="#E2E8F0" stroke-width="1.8" marker-end="url(#kp-qs02-w)"/>
          <line x1="554" y1="280" x2="586" y2="280" stroke="#E2E8F0" stroke-width="1.8" marker-end="url(#kp-qs02-w)"/>
        </svg>`;
    },

    /* ==================== STAGE 03: FOREIGN EXCHANGE ==================== */
    s03(t) {
      return `
        <svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs03")}
          <rect x="0" y="0" width="880" height="320" rx="14" fill="#1D3FA3"/>
          ${txt(32, 38, t("抛补利率平价 (CIP) 矩形无套利闭环与交叉货币基差", "Covered Interest Parity (CIP) Box & Cross-Currency Basis"), { size: "13", fill: "#38BDF8" })}
          ${box(48, 72, 240, 70, "#142D7A", "#38BDF8", 10)}
          ${txt(168, 102, t("t = 0：1 单位 本币 (USD)", "t = 0: 1 Unit Domestic (USD)"), { anchor: "middle", size: "12.5" })}
          ${txt(168, 123, t("即期汇率 S = EURUSD", "Spot Rate S"), { anchor: "middle", size: "10.5", fill: "#BAE6FD", mono: true })}

          ${box(560, 72, 270, 70, "#142D7A", "#34D399", 10)}
          ${txt(695, 102, t("t = T：本币利息回报", "t = T: Domestic Deposit"), { anchor: "middle", size: "12.5" })}
          ${txt(695, 123, "1 · (1 + r_USD · T)", { anchor: "middle", size: "11", fill: "#A7F3D0", mono: true })}

          ${box(48, 210, 240, 70, "#142D7A", "#C4B5FD", 10)}
          ${txt(168, 240, t("t = 0：按 S 换外币 (EUR)", "t = 0: Convert Spot to EUR"), { anchor: "middle", size: "12.5" })}
          ${txt(168, 261, "1 / S  EUR", { anchor: "middle", size: "11", fill: "#DDD6FE", mono: true })}

          ${box(560, 210, 270, 70, "#142D7A", "#FBBF24", 10)}
          ${txt(695, 240, t("t = T：外币生息并按远期 F 锁回", "t = T: Invest EUR + Lock Forward F"), { anchor: "middle", size: "12" })}
          ${txt(695, 261, "(F / S) · (1 + r_EUR + b)", { anchor: "middle", size: "11", fill: "#FDE68A", mono: true })}

          <line x1="288" y1="107" x2="556" y2="107" stroke="#34D399" stroke-width="2.2" marker-end="url(#kp-qs03-g)"/>
          ${txt(422, 95, t("路径 A：直接存美元利率 r_USD", "Path A: Invest Domestic r_USD"), { anchor: "middle", size: "11", fill: "#A7F3D0" })}

          <line x1="168" y1="142" x2="168" y2="206" stroke="#38BDF8" stroke-width="2.2" marker-end="url(#kp-qs03-c)"/>
          ${txt(182, 178, t("即期换汇 S", "Spot S"), { size: "11", fill: "#BAE6FD" })}

          <line x1="288" y1="245" x2="556" y2="245" stroke="#FBBF24" stroke-width="2.2" marker-end="url(#kp-qs03-a)"/>
          ${txt(422, 233, t("路径 B：存外币利率 r_EUR 并签远期 F", "Path B: Invest Foreign + Forward F"), { anchor: "middle", size: "11", fill: "#FDE68A" })}

          <line x1="695" y1="142" x2="695" y2="206" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#kp-qs03-r)" marker-start="url(#kp-qs03-r)"/>
          ${txt(708, 178, t("偏离 = 交叉基差 b", "Wedge = X-Ccy Basis b"), { size: "11", fill: "#FDA4AF" })}
        </svg>`;
    },

    /* ==================== STAGE 04: MARKET DATA ==================== */
    s04(t) {
      return `
        <svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs04")}
          <rect x="0" y="0" width="880" height="320" rx="14" fill="#1D3FA3"/>
          ${txt(30, 38, t("黄金源 (Golden Source) 双时态行情清洗管道", "Bi-Temporal Golden Source Market Data Pipeline"), { size: "13", fill: "#38BDF8" })}

          ${box(30, 68, 185, 100, "#142D7A", "#FB7185", 10)}
          ${txt(122, 92, t("多交易所原始行情", "Raw Venue Feeds"), { anchor: "middle", size: "12" })}
          ${txt(122, 114, t("含零股 / 盘后 / 错单", "Odd-lots / Extended"), { anchor: "middle", size: "10.5", fill: "#FDA4AF", weight: "500" })}
          ${txt(122, 134, t("MIC + Ticker (易变)", "Mutable Ticker + MIC"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", mono: true })}

          ${box(252, 68, 196, 100, "#142D7A", "#FBBF24", 10)}
          ${txt(350, 92, t("双时态 Security Master", "Bi-Temp Security Master"), { anchor: "middle", size: "12" })}
          ${txt(350, 114, "Immutable SecurityID", { anchor: "middle", size: "10.5", fill: "#FDE68A", mono: true })}
          ${txt(350, 134, "valid_at ≤ T ∧ known_at ≤ T", { anchor: "middle", size: "10", fill: "#CBD5E1", mono: true })}

          ${box(485, 68, 185, 100, "#142D7A", "#C4B5FD", 10)}
          ${txt(577, 92, t("公司行为与复权引擎", "Corp Action Engine"), { anchor: "middle", size: "12" })}
          ${txt(577, 114, t("拆股 / 分红 / 退市", "Splits / Divs / Delist"), { anchor: "middle", size: "10.5", fill: "#DDD6FE", weight: "500" })}
          ${txt(577, 134, t("区分 Official Close", "Auction Official Close"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", weight: "500" })}

          ${box(706, 68, 146, 100, "#142D7A", "#34D399", 10)}
          ${txt(779, 95, t("PIT 干净特征", "Leak-Free PIT"), { anchor: "middle", size: "12" })}
          ${txt(779, 116, t("Total Return 序列", "Total Return Bars"), { anchor: "middle", size: "10.5", fill: "#A7F3D0", weight: "500" })}
          ${txt(779, 136, t("研究≡实盘一致", "Zero Skew"), { anchor: "middle", size: "10.5", fill: "#6EE7B7", weight: "600" })}

          <line x1="215" y1="118" x2="249" y2="118" stroke="#38BDF8" stroke-width="2" marker-end="url(#kp-qs04-c)"/>
          <line x1="448" y1="118" x2="482" y2="118" stroke="#FBBF24" stroke-width="2" marker-end="url(#kp-qs04-a)"/>
          <line x1="670" y1="118" x2="703" y2="118" stroke="#34D399" stroke-width="2" marker-end="url(#kp-qs04-g)"/>

          ${box(30, 198, 822, 92, "#2449B8", "rgba(255,255,255,0.2)", 12)}
          ${txt(48, 224, t("严禁混用两类价格：", "Two Separate Price Pipelines:"), { size: "12", fill: "#FBBF24" })}
          ${txt(48, 248, t("1) 信号与收益率计算 → 使用向后复权全收益序列 (Total Return Adjusted)", "1) Alpha & Return Signals → Use Total-Return Adjusted Series"), { size: "11.5", fill: "#FFFFFF", weight: "500" })}
          ${txt(48, 270, t("2) 下单股数、Tick Size 与佣金 → 必须使用当天未复权原始价格 (Raw Unadjusted)", "2) Share Sizing, Tick Rounding & Fees → Use Raw Unadjusted Trade Price"), { size: "11.5", fill: "#BAE6FD", weight: "500" })}
        </svg>`;
    },

    /* ==================== STAGE 05: MARKET INSTITUTIONS ==================== */
    s05(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs05")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${box(24, 24, 340, 290, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(42, 48, t("CCP 合约更替：O(N²) 网状 → O(N) 星型", "CCP Novation: O(N²) Mesh → O(N) Star"), { size: "12.5", fill: "#38BDF8" })}
          <circle cx="194" cy="180" r="38" fill="#142D7A" stroke="#34D399" stroke-width="2.2"/>
          ${txt(194, 176, "CCP", { anchor: "middle", size: "13", fill: "#34D399", mono: true })}
          ${txt(194, 193, t("多边净额", "Netting"), { anchor: "middle", size: "10", fill: "#A7F3D0" })}
          <circle cx="80" cy="110" r="22" fill="#142D7A" stroke="#38BDF8" stroke-width="1.5"/>
          ${txt(80, 114, "Bank A", { anchor: "middle", size: "10", mono: true })}
          <circle cx="308" cy="110" r="22" fill="#142D7A" stroke="#38BDF8" stroke-width="1.5"/>
          ${txt(308, 114, "Fund B", { anchor: "middle", size: "10", mono: true })}
          <circle cx="80" cy="250" r="22" fill="#142D7A" stroke="#38BDF8" stroke-width="1.5"/>
          ${txt(80, 254, "MM C", { anchor: "middle", size: "10", mono: true })}
          <circle cx="308" cy="250" r="22" fill="#142D7A" stroke="#38BDF8" stroke-width="1.5"/>
          ${txt(308, 254, "PB D", { anchor: "middle", size: "10", mono: true })}
          <line x1="100" y1="122" x2="160" y2="158" stroke="#34D399" stroke-width="2"/>
          <line x1="288" y1="122" x2="228" y2="158" stroke="#34D399" stroke-width="2"/>
          <line x1="100" y1="238" x2="160" y2="202" stroke="#34D399" stroke-width="2"/>
          <line x1="288" y1="238" x2="228" y2="202" stroke="#34D399" stroke-width="2"/>
          ${txt(194, 294, t("IM 初始保证金 + VM 逐日盯市 + 违约瀑布", "IM + Daily VM + Default Waterfall"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", weight: "500" })}

          ${box(384, 24, 472, 290, "#2449B8", "rgba(251,191,36,0.45)", 12)}
          ${txt(402, 48, t("交易全生命周期 (Order → T+1 DvP Settlement)", "End-to-End Trade Lifecycle"), { size: "12.5", fill: "#FBBF24" })}
          ${box(406, 74, 198, 56, "#142D7A", "#38BDF8", 9)}
          ${txt(505, 98, t("1. OMS / EMS 风控路由", "1. OMS / EMS Routing"), { anchor: "middle", size: "11.5" })}
          ${txt(505, 116, t("Locate + 限额校验", "Locate & Risk Pre-Check"), { anchor: "middle", size: "10", fill: "#BAE6FD", weight: "500" })}
          ${box(636, 74, 198, 56, "#142D7A", "#34D399", 9)}
          ${txt(735, 98, t("2. 交易所撮合 (T+0)", "2. Exchange Match (T+0)"), { anchor: "middle", size: "11.5" })}
          ${txt(735, 116, t("成交确认回传", "Execution Fill Confirmed"), { anchor: "middle", size: "10", fill: "#A7F3D0", weight: "500" })}
          ${box(636, 162, 198, 56, "#142D7A", "#C4B5FD", 9)}
          ${txt(735, 186, t("3. CCP 清算与轧差", "3. CCP Novation & Net"), { anchor: "middle", size: "11.5" })}
          ${txt(735, 204, t("净额交割指令生成", "Multilateral Netting"), { anchor: "middle", size: "10", fill: "#DDD6FE", weight: "500" })}
          ${box(406, 162, 198, 56, "#142D7A", "#FBBF24", 9)}
          ${txt(505, 186, t("4. CSD + 现金 DvP (T+1)", "4. CSD Atomic DvP (T+1)"), { anchor: "middle", size: "11.5" })}
          ${txt(505, 204, t("PB / 托管行入账", "Prime Broker / Custodian"), { anchor: "middle", size: "10", fill: "#FDE68A", weight: "500" })}
          <line x1="604" y1="102" x2="634" y2="102" stroke="#E2E8F0" stroke-width="2" marker-end="url(#kp-qs05-w)"/>
          <line x1="735" y1="130" x2="735" y2="160" stroke="#E2E8F0" stroke-width="2" marker-end="url(#kp-qs05-w)"/>
          <line x1="636" y1="190" x2="606" y2="190" stroke="#E2E8F0" stroke-width="2" marker-end="url(#kp-qs05-w)"/>
          ${box(406, 236, 428, 58, "#142D7A", "rgba(255,255,255,0.2)", 9)}
          ${txt(620, 260, t("Custodian = 绝对安全隔离 | Prime Broker = 杠杆+借券+Rehypothecation", "Custodian = Pure Safekeeping | PB = Margin + Stock Loan + Rehypothecation"), { anchor: "middle", size: "10.8", fill: "#CBD5E1", weight: "500" })}
          ${txt(620, 280, t("Multi-Prime 分散避免单一机构破产冻结", "Multi-Prime diversifies counterparty freeze risk"), { anchor: "middle", size: "10.5", fill: "#FBBF24", weight: "600" })}
        </svg>`;
    },

    /* ==================== STAGE 06: OPTIONS THEORY ==================== */
    s06(t) {
      return `
        <svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs06")}
          <rect x="0" y="0" width="880" height="320" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 410, 276, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("Put-Call 平价与 ReLU 期权基函数", "Put-Call Parity & ReLU Payoff Basis"), { size: "12.5", fill: "#38BDF8" })}
          <line x1="56" y1="176" x2="402" y2="176" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="220" y1="74" x2="220" y2="236" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <polyline points="70,176 220,176 376,82" fill="none" stroke="#34D399" stroke-width="2.8"/>
          <polyline points="70,224 220,176 376,176" fill="none" stroke="#FB7185" stroke-width="2.4" stroke-dasharray="5 3"/>
          ${txt(220, 250, "K", { anchor: "middle", size: "11", fill: "#CBD5E1", mono: true })}
          ${txt(372, 74, "+Call", { anchor: "end", size: "11", fill: "#6EE7B7", mono: true })}
          ${txt(74, 240, "-Put", { size: "11", fill: "#FDA4AF", mono: true })}
          ${txt(227, 276, t("C − P = S·e⁻qᵀ − K·e⁻ʳᵀ (无套利合成远期)", "C − P = PV(F − K) Synthetic Forward"), { anchor: "middle", size: "11", fill: "#FDE68A" })}

          ${box(450, 22, 408, 276, "#2449B8", "rgba(196,181,253,0.45)", 12)}
          ${txt(466, 46, t("Breeden-Litzenberger：∂²C/∂K² → 隐含密度 Q", "Breeden-Litzenberger: ∂²C/∂K² → Density Q"), { size: "12.5", fill: "#C4B5FD" })}
          <line x1="484" y1="196" x2="826" y2="196" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <path d="M 494 195 Q 560 190 610 118 Q 655 58 696 122 Q 748 190 818 195" fill="rgba(167,139,250,0.3)" stroke="#C4B5FD" stroke-width="2.5"/>
          <polygon points="626,195 655,146 684,195" fill="rgba(52,211,153,0.38)" stroke="#34D399" stroke-width="1.8"/>
          ${txt(655, 84, t("风险中性密度 f_Q(S_T)", "Implied PDF f_Q(S_T)"), { anchor: "middle", size: "11", fill: "#DDD6FE" })}
          ${txt(655, 214, t("窄蝶式 (Butterfly) 近似脉冲", "Butterfly Probes Local PDF"), { anchor: "middle", size: "10.5", fill: "#6EE7B7" })}
          ${box(470, 232, 368, 48, "#142D7A", "#FBBF24", 9)}
          ${txt(654, 260, t("动态复制消除了真实预期回报 μ：仅依赖 σ 与利率", "Dynamic Replication Eliminates Drift μ!"), { anchor: "middle", size: "11.5", fill: "#FDE68A" })}
        </svg>`;
    },

    /* ==================== STAGE 07: GREEKS & HEDGING ==================== */
    s07(t) {
      return `
        <svg viewBox="0 0 880 320" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs07")}
          <rect x="0" y="0" width="880" height="320" rx="14" fill="#1D3FA3"/>
          ${txt(30, 38, t("Delta 动态对冲闭环：Gamma 波动收益 vs Theta 时间损耗", "Dynamic Delta-Hedging Loop: Gamma Profit vs Theta Decay"), { size: "13", fill: "#38BDF8" })}

          ${box(32, 66, 240, 100, "#142D7A", "#34D399", 10)}
          ${txt(152, 92, t("Long Gamma 凸性收益", "Long Gamma Curvature"), { anchor: "middle", size: "12.5", fill: "#6EE7B7" })}
          ${txt(152, 118, "+ ½ · Γ · S² · σ_realized² · Δt", { anchor: "middle", size: "11.5", mono: true })}
          ${txt(152, 142, t("下跌自动买回 · 上涨高位加空", "Buys dips & sells rallies"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", weight: "500" })}

          ${box(320, 66, 240, 100, "#142D7A", "#FB7185", 10)}
          ${txt(440, 92, t("Theta 时间损耗 + 成本", "Theta Rent + Hedge Cost"), { anchor: "middle", size: "12.5", fill: "#FDA4AF" })}
          ${txt(440, 118, "− ½ · Γ · S² · σ_implied² · Δt − TC", { anchor: "middle", size: "11", mono: true })}
          ${txt(440, 142, t("Leland: 过密调仓会烧光价差", "Over-hedging bleeds spread"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", weight: "500" })}

          ${box(608, 66, 240, 100, "#142D7A", "#FBBF24", 10)}
          ${txt(728, 92, t("净结果：方差交易", "Net: Variance Bet"), { anchor: "middle", size: "12.5", fill: "#FDE68A" })}
          ${txt(728, 118, "∝ (σ_real² − σ_imp²)", { anchor: "middle", size: "12", mono: true })}
          ${txt(728, 142, t("只看真实震荡是否跑赢隐含", "Realized vs Implied Vol"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", weight: "500" })}

          <line x1="272" y1="116" x2="317" y2="116" stroke="#E2E8F0" stroke-width="2" marker-end="url(#kp-qs07-w)"/>
          <line x1="560" y1="116" x2="605" y2="116" stroke="#FBBF24" stroke-width="2" marker-end="url(#kp-qs07-a)"/>

          ${box(32, 192, 816, 100, "#2449B8", "rgba(196,181,253,0.45)", 12)}
          ${txt(50, 218, t("工程进阶：AAD 反向传播 + 二阶交叉 Greeks", "Engineering Upgrades: AAD Backprop & Cross-Greeks"), { size: "12", fill: "#C4B5FD" })}
          ${txt(50, 242, t("• AAD (伴随自动微分)：1 次前向 + 1 次反向计算图同时输出 500+ Greeks，替代 O(K) 次重跑", "• AAD (Adjoint Algorithmic Diff): computes 500+ Greeks in O(1) backward pass instead of K bumps"), { size: "11", fill: "#FFFFFF", weight: "500" })}
          ${txt(50, 266, t("• Vanna (∂Δ/∂σ) & Charm (∂Δ/∂t)：在 0DTE 临近到期与波动率跳升时主导做市商强平流", "• Vanna & Charm: drive forced dealer hedging flows during vol spikes and 0DTE expiry cliffs"), { size: "11", fill: "#BAE6FD", weight: "500" })}
        </svg>`;
    },

    /* ==================== STAGE 08: PRICING MODELS ==================== */
    s08(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs08")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 410, 296, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("市场隐含波动率反解与模型正则化校准闭环", "IV Inversion & Regularized Calibration Loop"), { size: "12.5", fill: "#38BDF8" })}
          ${box(44, 72, 165, 60, "#142D7A", "#38BDF8", 9)}
          ${txt(126, 98, t("市场香草报价", "Vanilla Market Quotes"), { anchor: "middle", size: "12" })}
          ${txt(126, 117, "C(K, T) Bid / Ask", { anchor: "middle", size: "10.5", fill: "#BAE6FD", mono: true })}
          ${box(246, 72, 165, 60, "#142D7A", "#34D399", 9)}
          ${txt(328, 98, t("Brent / Jäckel 求根", "IV Inversion"), { anchor: "middle", size: "12" })}
          ${txt(328, 117, t("生成 IV 微笑曲面", "Builds IV Smile Surface"), { anchor: "middle", size: "10.5", fill: "#A7F3D0", weight: "500" })}
          ${box(44, 188, 367, 108, "#142D7A", "#FBBF24", 9)}
          ${txt(227, 214, t("模型校准优化器 (Heston / SABR / Local Vol)", "Model Calibrator + L2 Prior Regularization"), { anchor: "middle", size: "11.5", fill: "#FDE68A" })}
          ${txt(227, 238, "min_θ  Σ w_i · (Model_i(θ) − Mkt_i)²  +  λ||θ − θ_prev||²", { anchor: "middle", size: "10.5", mono: true })}
          ${txt(227, 266, t("⚠ 未正则化会过拟合买卖价差噪点导致 Greeks 跳变", "⚠ Unregularized fits overfit bid-ask noise & destabilize Greeks"), { anchor: "middle", size: "10", fill: "#FDA4AF", weight: "500" })}
          <line x1="209" y1="102" x2="244" y2="102" stroke="#38BDF8" stroke-width="2" marker-end="url(#kp-qs08-c)"/>
          <line x1="328" y1="132" x2="328" y2="186" stroke="#34D399" stroke-width="2" marker-end="url(#kp-qs08-g)"/>

          ${box(450, 22, 408, 296, "#2449B8", "rgba(196,181,253,0.45)", 12)}
          ${txt(466, 46, t("四大数值定价引擎与维度/复杂度权衡", "Numerical Pricing Stack Tradeoffs"), { size: "12.5", fill: "#C4B5FD" })}
          ${box(470, 68, 368, 52, "#142D7A", "#38BDF8", 8)}
          ${txt(484, 90, t("1. 解析解 & Carr-Madan FFT", "1. Closed-Form & Carr-Madan FFT"), { size: "11.5" })}
          ${txt(484, 109, t("O(1) / O(N log N) · 香草批量校准主力", "O(1) / O(N log N) · Fast vanilla calibration"), { size: "10", fill: "#BAE6FD", weight: "500" })}
          ${box(470, 130, 368, 52, "#142D7A", "#34D399", 8)}
          ${txt(484, 152, t("2. 二叉树 & 有限差分 PDE", "2. Binomial Trees & Finite-Diff PDE"), { size: "11.5" })}
          ${txt(484, 171, t("精准处理 1D–2D 美式行权与障碍边界", "Exact 1D–2D American & barrier boundaries"), { size: "10", fill: "#A7F3D0", weight: "500" })}
          ${box(470, 192, 368, 52, "#142D7A", "#FBBF24", 8)}
          ${txt(484, 214, t("3. 蒙特卡洛 + Sobol QMC + 控制变量", "3. Monte Carlo + Sobol QMC + Control Variate"), { size: "11.5" })}
          ${txt(484, 233, t("高维一篮子 & 路径依赖；误差从 1/√N 加速至 ~1/N", "Scales to high dimensions; variance reduction boosts speed"), { size: "10", fill: "#FDE68A", weight: "500" })}
          ${box(470, 254, 368, 50, "#142D7A", "#C4B5FD", 8)}
          ${txt(484, 276, t("4. Longstaff-Schwartz (LSM) 美式回归", "4. Longstaff-Schwartz (LSM) American MC"), { size: "11.5" })}
          ${txt(484, 294, t("截面最小二乘倒推估计提前行权继续价值", "Cross-sectional least squares for continuation value"), { size: "10", fill: "#DDD6FE", weight: "500" })}
        </svg>`;
    }
,

    /* ==================== STAGE 09: ORDER BOOKS & MECHANICS ==================== */
    s09(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs09")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 412, 296, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("限价订单簿 (LOB) 价格-时间 FIFO 队列内核", "Limit Order Book: Price-Time FIFO Queues"), { size: "12.5", fill: "#38BDF8" })}
          ${box(40, 68, 376, 56, "#142D7A", "#FB7185", 8)}
          ${txt(52, 92, "ASK $100.02", { size: "11.5", fill: "#FDA4AF", mono: true })}
          ${txt(160, 92, "[Ord#9: 100] → [Ord#12: 300]", { size: "11", fill: "#CBD5E1", mono: true })}
          ${txt(52, 112, "ASK $100.01", { size: "11.5", fill: "#FB7185", mono: true })}
          ${txt(160, 112, "[Ord#7: 200] (Best Ask)", { size: "11", fill: "#FFFFFF", mono: true })}

          ${txt(228, 146, t("── 买卖价差 Spread = $0.01 (1 Tick) ──", "── Bid-Ask Spread = $0.01 (1 Tick) ──"), { anchor: "middle", size: "11", fill: "#FBBF24", mono: true })}

          ${box(40, 162, 376, 62, "#142D7A", "#34D399", 8)}
          ${txt(52, 186, "BID $100.00", { size: "11.5", fill: "#34D399", mono: true })}
          ${txt(160, 186, "[#1: 1500] → [#3: 2700] → [YOU: 200]", { size: "10.8", fill: "#FFFFFF", mono: true })}
          ${txt(52, 208, "BID $99.99", { size: "11.5", fill: "#6EE7B7", mono: true })}
          ${txt(160, 208, "[#2: 800] → [#5: 1200]", { size: "11", fill: "#CBD5E1", mono: true })}

          ${box(40, 238, 376, 64, "#142D7A", "#38BDF8", 8)}
          ${txt(228, 260, t("O(1) HashMap<OrderId, Node*> + 双向链表", "O(1) Cancel via HashMap + Intrusive Deque"), { anchor: "middle", size: "11.5", fill: "#BAE6FD" })}
          ${txt(228, 282, t("⚠ 改大数量重置时间优先权，被迫退回队尾！", "⚠ Size-up Reset Boots Order to Queue Tail!"), { anchor: "middle", size: "10.5", fill: "#FBBF24" })}

          ${box(454, 22, 404, 296, "#2449B8", "rgba(52,211,153,0.45)", 12)}
          ${txt(470, 46, t("L3 事件重建流 & Microprice 队列失衡信号", "L3 WAL Feed & Microprice Imbalance"), { size: "12.5", fill: "#34D399" })}
          ${box(474, 72, 364, 76, "#142D7A", "#C4B5FD", 9)}
          ${txt(488, 96, t("L3 逐笔事件字母表 (Market-By-Order):", "L3 Event Alphabet (MBO):"), { size: "11.5", fill: "#DDD6FE" })}
          ${txt(488, 118, "Seq#10421: ADD(Bid $100, 500) → CANCEL → EXEC", { size: "10.5", fill: "#FFFFFF", mono: true })}
          ${txt(488, 136, t("丢包必查 Seq Gap 并向快照服务重放修复", "Detect UDP Seq Gaps → Replay Snapshot"), { size: "10", fill: "#CBD5E1", weight: "500" })}

          ${box(474, 166, 364, 134, "#142D7A", "#FBBF24", 9)}
          ${txt(656, 192, t("买一远厚于卖一 (4,200 vs 200)", "Heavy Bid (4,200) vs Thin Ask (200)"), { anchor: "middle", size: "11.5", fill: "#FDE68A" })}
          ${txt(656, 218, "Mid = $100.005  |  Microprice = $100.0095", { anchor: "middle", size: "11.5", fill: "#FFFFFF", mono: true })}
          ${txt(656, 246, t("Microprice 向上偏斜 → 预示买盘即将吃穿卖一", "Skewed Microprice Signals Imminent Up-Tick"), { anchor: "middle", size: "11", fill: "#6EE7B7" })}
          ${txt(656, 274, t("队尾被动单极易遭遇逆向选择（成交即跌）", "Back-of-Queue Fills Suffer Adverse Selection"), { anchor: "middle", size: "10.5", fill: "#FDA4AF" })}
        </svg>`;
    },

    /* ==================== STAGE 10: MARKET MAKING ==================== */
    s10(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs10")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 410, 296, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("库存偏斜控制环 (Inventory Skewing)", "Inventory-Skewing Control Loop"), { size: "12.5", fill: "#38BDF8" })}
          ${box(46, 74, 362, 74, "#142D7A", "#38BDF8", 9)}
          ${txt(227, 98, t("q = 0 (零库存)：围绕公允价 s 对称报价", "q = 0 (Flat): Symmetric Quotes Around Fair Value s"), { anchor: "middle", size: "11.2" })}
          ${txt(227, 126, "Bid $99.99  ◄──  s = $100.00  ──►  Ask $100.01", { anchor: "middle", size: "11.5", fill: "#BAE6FD", mono: true })}

          ${box(46, 174, 362, 118, "#142D7A", "#FBBF24", 9)}
          ${txt(227, 198, t("q > 0 (买单成交积压过多)：下调保留价 r(s, q)", "q > 0 (Excess Long Inventory): Shift r(s, q) Down"), { anchor: "middle", size: "11.2", fill: "#FDE68A" })}
          ${txt(227, 224, "r(s, q) = s − γ · σ² · q · (T − t) = $99.985", { anchor: "middle", size: "11", fill: "#FFFFFF", mono: true })}
          ${txt(227, 250, "Bid $99.975  ◄──  r = $99.985  ──►  Ask $99.995", { anchor: "middle", size: "11", fill: "#34D399", mono: true })}
          ${txt(227, 274, t("卖单更有吸引力以去库存，买单降低成交概率", "Attracts buyers to unload stock passively"), { anchor: "middle", size: "10.5", fill: "#CBD5E1", weight: "500" })}
          <line x1="227" y1="148" x2="227" y2="172" stroke="#FBBF24" stroke-width="2" marker-end="url(#kp-qs10-a)"/>

          ${box(450, 22, 408, 296, "#2449B8", "rgba(251,113,133,0.45)", 12)}
          ${txt(466, 46, t("Markout 事后漂移诊断：散户流 vs 知情流", "Post-Trade Markout Curves: Benign vs Toxic Flow"), { size: "12.5", fill: "#FDA4AF" })}
          <line x1="488" y1="154" x2="824" y2="154" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="488" y1="74" x2="488" y2="250" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <path d="M 488 106 L 560 108 L 650 112 L 806 114" fill="none" stroke="#34D399" stroke-width="2.6"/>
          <path d="M 488 106 Q 545 162 630 206 T 806 238" fill="none" stroke="#FB7185" stroke-width="2.8"/>
          ${txt(495, 96, t("+Half Spread (成交瞬间)", "+Half Spread (t=0)"), { size: "10", fill: "#A7F3D0", mono: true })}
          ${txt(808, 104, t("无信息散户流 (保住价差)", "Uninformed Flow (Flat)"), { anchor: "end", size: "10.5", fill: "#6EE7B7" })}
          ${txt(808, 226, t("有毒知情流 (瞬间亏穿价差)", "Toxic Informed Flow (Bleeds)"), { anchor: "end", size: "10.5", fill: "#FDA4AF" })}
          ${txt(495, 168, "PnL = 0", { size: "9.5", fill: "#CBD5E1", mono: true })}
          ${txt(650, 266, t("时间横轴：+10ms → +100ms → +1s → +10s", "Post-Fill Horizon: +10ms → +100ms → +1s → +10s"), { anchor: "middle", size: "10.5", fill: "#CBD5E1" })}
          ${txt(650, 294, t("⚠ 成交率异常偏高往往意味着报价过时被狙击！", "⚠ Too-High Fill Ratio = Stale Quotes Getting Sniped!"), { anchor: "middle", size: "10.8", fill: "#FBBF24" })}
        </svg>`;
    },

    /* ==================== STAGE 11: TRANSACTION COSTS ==================== */
    s11(t) {
      return `
        <svg viewBox="0 0 880 330" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs11")}
          <rect x="0" y="0" width="880" height="330" rx="14" fill="#1D3FA3"/>
          ${txt(30, 38, t("Perold 执行缺口 (Implementation Shortfall) 与永久/临时冲击路径", "Implementation Shortfall: Delay, Temporary & Permanent Price Impact"), { size: "13", fill: "#38BDF8" })}
          <line x1="64" y1="248" x2="820" y2="248" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="64" y1="68" x2="64" y2="248" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="64" y1="210" x2="810" y2="210" stroke="rgba(255,255,255,0.28)" stroke-dasharray="4 4"/>
          ${txt(74, 202, t("PM 决策价 Decision = $125.00", "Decision Price = $125.00"), { size: "10.5", fill: "#BAE6FD", mono: true })}

          <path d="M 80 210 L 180 186 Q 320 96 470 84 Q 580 144 680 154 L 800 154" fill="none" stroke="#FBBF24" stroke-width="3"/>
          <line x1="180" y1="186" x2="810" y2="186" stroke="rgba(56,189,248,0.4)" stroke-dasharray="3 3"/>
          <line x1="680" y1="154" x2="810" y2="154" stroke="#34D399" stroke-dasharray="3 3"/>

          <circle cx="80" cy="210" r="5" fill="#38BDF8"/>
          <circle cx="180" cy="186" r="5" fill="#38BDF8"/>
          <circle cx="470" cy="84" r="5.5" fill="#FB7185"/>
          <circle cx="680" cy="154" r="5" fill="#34D399"/>

          ${txt(140, 174, t("延迟成本", "Delay Drift"), { anchor: "middle", size: "10.5", fill: "#BAE6FD" })}
          ${txt(470, 72, t("执行峰值：临时冲击 + 永久冲击", "Peak = Temporary + Permanent Impact"), { anchor: "middle", size: "11", fill: "#FDA4AF" })}
          ${txt(740, 118, t("临时冲击回吐", "Temp Reversion"), { anchor: "middle", size: "10.5", fill: "#FDE68A" })}
          ${txt(740, 173, t("永久信息冲击", "Permanent Impact"), { anchor: "middle", size: "10.5", fill: "#6EE7B7" })}

          ${box(64, 266, 756, 44, "#142D7A", "#38BDF8", 8)}
          ${txt(442, 293, t("IS 总成本 = 显性佣金 + 延迟漂移 + 价差/冲击滑点 + 未成交踏空机会成本  |  Impact ≈ Y·σ·√(Q/ADV)", "IS = Explicit Fees + Delay + Spread/Impact + Unfilled Opportunity Cost  |  Impact ≈ Y·σ·√(Q/ADV)"), { anchor: "middle", size: "11", fill: "#FFFFFF", mono: true })}
        </svg>`;
    },

    /* ==================== STAGE 12: EXECUTION ALGORITHMS ==================== */
    s12(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs12")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 400, 296, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("Almgren-Chriss 执行前沿：紧迫度 λ 轨迹", "Almgren-Chriss Trajectories Across Urgency λ"), { size: "12.5", fill: "#38BDF8" })}
          <line x1="60" y1="242" x2="394" y2="242" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="60" y1="74" x2="60" y2="242" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="60" y1="84" x2="386" y2="242" stroke="#38BDF8" stroke-width="2.4" stroke-dasharray="5 4"/>
          <path d="M 60 84 Q 130 198 386 242" fill="none" stroke="#FBBF24" stroke-width="2.8"/>
          <path d="M 60 84 Q 88 228 386 242" fill="none" stroke="#FB7185" stroke-width="2.4"/>
          ${txt(250, 146, t("λ = 0 (TWAP 匀速降冲击)", "λ = 0 (TWAP Uniform)"), { size: "10.5", fill: "#BAE6FD" })}
          ${txt(155, 198, t("中等 λ (IS 平衡)", "Medium λ (IS)"), { size: "10.5", fill: "#FDE68A" })}
          ${txt(95, 225, t("高 λ (防信号衰减)", "High λ (Urgent)"), { size: "10.5", fill: "#FDA4AF" })}
          ${txt(227, 266, t("纵轴：剩余未成交母单 %  |  横轴：时间 t → T", "Y: Remaining Parent Inventory %  |  X: Time t → T"), { anchor: "middle", size: "10.5", fill: "#CBD5E1" })}
          ${txt(227, 292, t("Obizhaeva-Wang 弹性盘口呈现首尾 U 型爆发", "Obizhaeva-Wang resilience yields U-shaped bursts"), { anchor: "middle", size: "10.5", fill: "#6EE7B7" })}

          ${box(442, 22, 416, 296, "#2449B8", "rgba(52,211,153,0.45)", 12)}
          ${txt(458, 46, t("智能路由 (SOR) 与防捕食逻辑 (Anti-Gaming)", "Smart Order Router (SOR) & Anti-Gaming"), { size: "12.5", fill: "#34D399" })}
          ${box(464, 70, 372, 54, "#142D7A", "#C4B5FD", 9)}
          ${txt(650, 93, t("母单调度器 + 组合多空对齐 (Coupled List)", "Macro Scheduler + Coupled Long/Short Balance"), { anchor: "middle", size: "11.2" })}
          ${txt(650, 112, t("随机抖动发单间隔与手数 · 消除周期指纹", "Randomizes timing/size jitter to block HFT sniffers"), { anchor: "middle", size: "10", fill: "#DDD6FE", weight: "500" })}

          ${box(464, 150, 174, 72, "#142D7A", "#38BDF8", 9)}
          ${txt(551, 176, t("1. 暗池 Dark Pools", "1. Dark Midpoint"), { anchor: "middle", size: "11.5", fill: "#BAE6FD" })}
          ${txt(551, 196, t("隐身中间价撮合", "Silent Midpoint Fills"), { anchor: "middle", size: "10", fill: "#CBD5E1", weight: "500" })}
          ${txt(551, 212, t("Markout 剔除毒池", "Blacklist Leaky Pools"), { anchor: "middle", size: "9.8", fill: "#FBBF24" })}

          ${box(662, 150, 174, 72, "#142D7A", "#34D399", 9)}
          ${txt(749, 176, t("2. 明池 Lit Venues", "2. Lit Exchanges"), { anchor: "middle", size: "11.5", fill: "#A7F3D0" })}
          ${txt(749, 196, t("Microprice 决定", "Microprice-Guided"), { anchor: "middle", size: "10", fill: "#CBD5E1", weight: "500" })}
          ${txt(749, 212, t("被动排队 ↔ 主动扫单", "Passive ↔ Aggressive"), { anchor: "middle", size: "9.8", fill: "#6EE7B7" })}

          <line x1="590" y1="124" x2="555" y2="148" stroke="#38BDF8" stroke-width="2" marker-end="url(#kp-qs12-c)"/>
          <line x1="710" y1="124" x2="745" y2="148" stroke="#34D399" stroke-width="2" marker-end="url(#kp-qs12-g)"/>
          ${box(464, 240, 372, 54, "#142D7A", "#FBBF24", 9)}
          ${txt(650, 271, t("发现价格异常抢跑时主动退缩，严防信息泄漏", "Back off automatically when adverse drift detects leakage"), { anchor: "middle", size: "11", fill: "#FDE68A" })}
        </svg>`;
    },

    /* ==================== STAGE 13: PORTFOLIO CONSTRUCTION ==================== */
    s13(t) {
      return `
        <svg viewBox="0 0 880 330" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs13")}
          <rect x="0" y="0" width="880" height="330" rx="14" fill="#1D3FA3"/>
          ${box(22, 22, 412, 286, "#2449B8", "rgba(56,189,248,0.45)", 12)}
          ${txt(38, 46, t("马科维茨有效前沿 & 资本市场线 (CML)", "Efficient Frontier & Tangency Portfolio"), { size: "12.5", fill: "#38BDF8" })}
          <line x1="64" y1="258" x2="396" y2="258" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <line x1="64" y1="74" x2="64" y2="258" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
          <path d="M 140 220 Q 112 162 210 112 Q 290 82 375 74" fill="none" stroke="#34D399" stroke-width="2.8"/>
          <line x1="64" y1="224" x2="375" y2="74" stroke="#FBBF24" stroke-width="2" stroke-dasharray="5 4"/>
          <circle cx="204" cy="156" r="6" fill="#FBBF24"/>
          <circle cx="132" cy="186" r="5" fill="#38BDF8"/>
          ${txt(214, 154, t("切线组合 (Max Sharpe)", "Tangency (Max Sharpe)"), { size: "10.5", fill: "#FDE68A" })}
          ${txt(144, 195, t("最小方差 (GMVP)", "Min Variance"), { size: "10", fill: "#BAE6FD" })}
          ${txt(74, 218, "R_f", { size: "10.5", fill: "#CBD5E1", mono: true })}
          ${txt(394, 276, t("波动率 Risk σ →", "Volatility σ →"), { anchor: "end", size: "10", fill: "#CBD5E1" })}

          ${box(452, 22, 406, 286, "#2449B8", "rgba(196,181,253,0.45)", 12)}
          ${txt(468, 46, t("工业界防「MVO 误差最大化」四重防线", "4 Defenses Against MVO Error Maximization"), { size: "12.5", fill: "#C4B5FD" })}
          ${box(472, 68, 366, 48, "#142D7A", "#FB7185", 8)}
          ${txt(486, 90, t("问题：原始 Σ⁻¹μ 放大采样噪声输出 +500%/-490%", "Trap: Raw Σ⁻¹μ amplifies noise into +500%/-490%"), { size: "10.8", fill: "#FDA4AF" })}
          ${txt(486, 108, t("且当资产数 N > 天数 T 时，样本矩阵 Σ 不可逆！", "And when N > T days, sample Σ is singular!"), { size: "10", fill: "#CBD5E1", weight: "500" })}

          ${box(472, 128, 366, 48, "#142D7A", "#38BDF8", 8)}
          ${txt(486, 150, t("1. Ledoit-Wolf 收缩：Σ_shrunk = δF + (1−δ)S", "1. Ledoit-Wolf Shrinkage: δF + (1−δ)S"), { size: "11", fill: "#BAE6FD" })}
          ${txt(486, 168, t("2. HRP 层次聚类二分风险分配（彻底绕开 Σ⁻¹）", "2. HRP: Hierarchical clustering avoids Σ⁻¹ completely"), { size: "10", fill: "#CBD5E1", weight: "500" })}

          ${box(472, 188, 366, 48, "#142D7A", "#34D399", 8)}
          ${txt(486, 210, t("3. 交易成本 L1 惩罚：− c·||w − w_prev||₁", "3. TC-Aware L1 Penalty: − c·||w − w_prev||₁"), { size: "11", fill: "#A7F3D0" })}
          ${txt(486, 228, t("4. 半凯利缩放 + Vol Targeting 控杠杆与回撤", "4. Fractional Kelly + Vol Targeting caps leverage"), { size: "10", fill: "#CBD5E1", weight: "500" })}

          ${box(472, 248, 366, 44, "#142D7A", "#FBBF24", 8)}
          ${txt(655, 275, t("目标函数：max wᵀα − (γ/2)wᵀΣw − TC", "QP: max wᵀα − (γ/2)wᵀΣw − TC"), { anchor: "middle", size: "11.5", fill: "#FDE68A", mono: true })}
        </svg>`;
    },

    /* ==================== STAGE 14: RISK MEASURES ==================== */
    s14(t) {
      return `
        <svg viewBox="0 0 880 330" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs14")}
          <rect x="0" y="0" width="880" height="330" rx="14" fill="#1D3FA3"/>
          ${txt(30, 38, t("肥尾分布下的风控演化：99% VaR 门槛 vs Expected Shortfall (ES) 尾部均值", "Fat-Tailed Risk: VaR Quantile Cutoff vs Coherent Expected Shortfall (ES)"), { size: "13", fill: "#38BDF8" })}
          <line x1="60" y1="234" x2="820" y2="234" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>

          <!-- Thin Gaussian Dashed -->
          <path d="M 180 234 Q 320 230 390 130 Q 440 62 490 130 Q 560 230 700 234" fill="none" stroke="#93C5FD" stroke-width="2" stroke-dasharray="5 4"/>
          <!-- Fat-tailed Loss Distribution (Loss increases to the right OR left; let's show Left Tail Loss cleanly) -->
          <path d="M 75 234 Q 175 224 260 212 Q 350 185 405 112 Q 445 58 485 112 Q 550 205 740 234" fill="rgba(56,189,248,0.16)" stroke="#FFFFFF" stroke-width="2.5"/>
          <!-- Highlighted Left Tail (Worst 1%-2.5%) -->
          <path d="M 75 234 Q 175 224 240 215 L 240 234 Z" fill="rgba(251,113,133,0.55)" stroke="#FB7185" stroke-width="1.5"/>

          <line x1="240" y1="110" x2="240" y2="246" stroke="#FBBF24" stroke-width="2.4"/>
          ${txt(240, 98, t("VaR 99% 分位截断点", "VaR Cutoff (Blind to Depth)"), { anchor: "middle", size: "11", fill: "#FBBF24" })}
          <line x1="158" y1="148" x2="158" y2="234" stroke="#FB7185" stroke-width="2.2" stroke-dasharray="3 3"/>
          ${txt(158, 138, t("ES / CVaR (尾部平均亏损)", "Expected Shortfall (Tail Mean)"), { anchor: "middle", size: "11", fill: "#FDA4AF" })}
          ${txt(595, 118, t("虚线：正态假设严重低估肥尾", "Dashed: Gaussian Underestimates Tails"), { size: "10.5", fill: "#BAE6FD" })}

          ${box(60, 256, 760, 56, "#142D7A", "#34D399", 9)}
          ${txt(440, 279, t("危机定律：平时 ρ=0.2 危机瞬间变 ρ=0.92 | √T 法则失效 → 用 FHS + EVT (GPD) + 欧拉风控分摊", "Crisis Rule: ρ jumps 0.2→0.92 | √T Fails → Use FHS + EVT (GPD) + Euler Risk Allocation"), { anchor: "middle", size: "11", fill: "#FFFFFF" })}
          ${txt(440, 299, t("Kupiec 回测检验 250 天 VaR 穿透次数：0–4 绿区 · 5–9 黄区 · ≥10 模型失效红区", "Kupiec Test (250d, 99% VaR): 0–4 Green · 5–9 Amber · 10+ Red"), { anchor: "middle", size: "10.2", fill: "#A7F3D0" })}
        </svg>`;
    },

    /* ==================== STAGE 15: FACTOR MODELS ==================== */
    s15(t) {
      return `
        <svg viewBox="0 0 880 330" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs15")}
          <rect x="0" y="0" width="880" height="330" rx="14" fill="#1D3FA3"/>
          ${txt(30, 38, t("Barra 多因子协方差降维 (Σ = XFXᵀ + Δ) 与因子中性化投影", "Barra Factor Decomposition (Σ = XFXᵀ + Δ) & Orthogonal Neutralization"), { size: "13", fill: "#38BDF8" })}

          ${box(30, 64, 175, 118, "#142D7A", "#38BDF8", 9)}
          ${txt(117, 94, t("股票收益向量 r", "Asset Returns r"), { anchor: "middle", size: "12" })}
          ${txt(117, 118, "(N × 1)", { anchor: "middle", size: "11", fill: "#BAE6FD", mono: true })}
          ${txt(117, 146, t("N = 3,000 只股票", "N = 3,000 Stocks"), { anchor: "middle", size: "10.5", fill: "#CBD5E1" })}

          ${txt(222, 128, "=", { anchor: "middle", size: "22", fill: "#FFFFFF" })}

          ${box(240, 64, 210, 118, "#142D7A", "#C4B5FD", 9)}
          ${txt(345, 94, t("因子暴露矩阵 X", "Factor Loadings X"), { anchor: "middle", size: "12", fill: "#DDD6FE" })}
          ${txt(345, 116, "(N × K, K ≈ 40)", { anchor: "middle", size: "11", mono: true })}
          ${txt(345, 140, t("Beta · 市值 · 估值 · 动量", "Beta · Size · Value · Mom"), { anchor: "middle", size: "10", fill: "#CBD5E1" })}
          ${txt(345, 160, t("+ GICS 行业哑变量", "+ Industry Dummies"), { anchor: "middle", size: "10", fill: "#CBD5E1" })}

          ${txt(466, 128, "×", { anchor: "middle", size: "20", fill: "#FFFFFF" })}

          ${box(484, 64, 154, 118, "#142D7A", "#FBBF24", 9)}
          ${txt(561, 94, t("公共因子收益 f", "Factor Returns f"), { anchor: "middle", size: "12", fill: "#FDE68A" })}
          ${txt(561, 116, "(K × 1)", { anchor: "middle", size: "11", mono: true })}
          ${txt(561, 144, t("每日截面 WLS 估计", "Daily WLS Fit"), { anchor: "middle", size: "10.5", fill: "#CBD5E1" })}

          ${txt(655, 128, "+", { anchor: "middle", size: "22", fill: "#FFFFFF" })}

          ${box(674, 64, 176, 118, "#142D7A", "#34D399", 9)}
          ${txt(762, 94, t("特质残差 ε", "Specific Alpha ε"), { anchor: "middle", size: "12", fill: "#6EE7B7" })}
          ${txt(762, 116, "(N × 1, 对角阵 Δ)", { anchor: "middle", size: "11", mono: true })}
          ${txt(762, 144, t("纯选股 Alpha 所在地！", "Pure Stock Alpha!"), { anchor: "middle", size: "10.5", fill: "#A7F3D0" })}

          ${box(30, 206, 820, 100, "#2449B8", "rgba(255,255,255,0.22)", 12)}
          ${txt(48, 232, t("为什么 Pod Shop 禁止只有 Dollar Neutral？", "Why Dollar Neutrality ≠ Factor Neutrality:"), { size: "12", fill: "#FBBF24" })}
          ${txt(48, 256, t("• 协方差参数从 450 万 (N×N) 降至几千个，必然正定可逆；Alpha 向量投影到 X 的零空间即彻底剥离 Beta/风格敞口", "• Shrinks 4.5M pairs to thousands + ensures positive-definite Σ; orthogonal projection strips hidden Beta/Style bets"), { size: "11", fill: "#FFFFFF", weight: "500" })}
          ${txt(48, 280, t("• 警惕 Factor Zoo (t > 3 才抗 p-hacking) & 截面回归前必做 3×MAD 缩尾防极端财报比率拽偏斜率", "• Guard against Factor Zoo p-hacking (t > 3 hurdle) & always 3×MAD winsorize exposures before OLS"), { size: "11", fill: "#BAE6FD", weight: "500" })}
        </svg>`;
    },

    /* ==================== STAGE 16: FIRMS & ROLES ==================== */
    s16(t) {
      return `
        <svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg" role="img">
          ${defs("qs16")}
          <rect x="0" y="0" width="880" height="340" rx="14" fill="#1D3FA3"/>
          ${txt(30, 36, t("量化机构四大版图 & QR / QD / QT / Risk Quant 生产协作闭环", "Quant Industry Quadrants & QR / QD / QT / Risk Quant Workflow"), { size: "12.5", fill: "#38BDF8" })}

          ${box(24, 52, 198, 126, "#2449B8", "#34D399", 10)}
          ${txt(123, 78, t("自营高频做市商", "Prop / HFT Makers"), { anchor: "middle", size: "12", fill: "#6EE7B7" })}
          ${txt(123, 98, "Jane Street · Optiver · HRT", { anchor: "middle", size: "10", fill: "#CBD5E1", mono: true })}
          ${txt(123, 122, t("纯自有资本 · 无外部客户", "Proprietary Equity Only"), { anchor: "middle", size: "10.5", fill: "#FFFFFF" })}
          ${txt(123, 144, t("极速 C++/Rust/FPGA", "µs/ns Systems = Alpha"), { anchor: "middle", size: "10.5", fill: "#A7F3D0" })}

          ${box(236, 52, 204, 126, "#2449B8", "#C4B5FD", 10)}
          ${txt(338, 78, t("多经理 Pod 对冲平台", "Multi-Manager Pod Shops"), { anchor: "middle", size: "12", fill: "#DDD6FE" })}
          ${txt(338, 98, "Citadel · Millennium · Point72", { anchor: "middle", size: "10", fill: "#CBD5E1", mono: true })}
          ${txt(338, 122, t("共享中央底座 + 独立 Pod", "Central Infra + Siloed Pods"), { anchor: "middle", size: "10.5", fill: "#FFFFFF" })}
          ${txt(338, 144, t("5–10x 杠杆 · 严酷回撤止损", "5–10x Lev · Strict Stop-Outs"), { anchor: "middle", size: "10.5", fill: "#FDA4AF" })}

          ${box(454, 52, 198, 126, "#2449B8", "#38BDF8", 10)}
          ${txt(553, 78, t("卖方投行交易台", "Sell-Side Bank Desks"), { anchor: "middle", size: "12", fill: "#BAE6FD" })}
          ${txt(553, 98, "Goldman · JPMorgan · MS", { anchor: "middle", size: "10", fill: "#CBD5E1", mono: true })}
          ${txt(553, 122, t("服务机构报价 & 结构化对冲", "Client Flow & OTC Structuring"), { anchor: "middle", size: "10.5", fill: "#FFFFFF" })}
          ${txt(553, 144, t("重定价引擎与巴塞尔风控", "Pricing Libs & FRTB Regs"), { anchor: "middle", size: "10.5", fill: "#CBD5E1" })}

          ${box(666, 52, 190, 126, "#2449B8", "#FBBF24", 10)}
          ${txt(761, 78, t("传统长仓资管", "Long-Only Managers"), { anchor: "middle", size: "12", fill: "#FDE68A" })}
          ${txt(761, 98, "BlackRock · Vanguard", { anchor: "middle", size: "10", fill: "#CBD5E1", mono: true })}
          ${txt(761, 122, t("万亿规模 · 低 bps 管理费", "Trillions · Low Fee bps"), { anchor: "middle", size: "10.5", fill: "#FFFFFF" })}
          ${txt(761, 144, t("基准跟踪误差与容量优化", "Benchmark TE & Scale Ops"), { anchor: "middle", size: "10.5", fill: "#CBD5E1" })}

          ${box(24, 198, 832, 122, "#142D7A", "rgba(255,255,255,0.22)", 12)}
          ${txt(42, 224, t("日常生产闭环分工：Research-Production Parity 是高级工程师核心杠杆", "Daily Collaboration Loop: Research-Prod Parity Is Your Senior SWE Superpower"), { size: "12", fill: "#FBBF24" })}
          ${box(42, 240, 180, 62, "#2449B8", "#38BDF8", 8)}
          ${txt(132, 265, "QR (Researcher)", { anchor: "middle", size: "11.5" })}
          ${txt(132, 286, t("挖掘统计因子与定价模型", "Alphas & Pricing Math"), { anchor: "middle", size: "10", fill: "#BAE6FD" })}
          ${box(246, 240, 190, 62, "#2449B8", "#34D399", 8)}
          ${txt(341, 265, "QD (Quant Dev)", { anchor: "middle", size: "11.5", fill: "#6EE7B7" })}
          ${txt(341, 286, t("PIT 数据 / 零偏差引擎", "PIT Data & Zero-Skew Engine"), { anchor: "middle", size: "10", fill: "#A7F3D0" })}
          ${box(460, 240, 180, 62, "#2449B8", "#C4B5FD", 8)}
          ${txt(550, 265, "QT (Quant Trader)", { anchor: "middle", size: "11.5" })}
          ${txt(550, 286, t("实时调参 / 监控 Markout", "Live Execution & Markouts"), { anchor: "middle", size: "10", fill: "#DDD6FE" })}
          ${box(664, 240, 174, 62, "#2449B8", "#FB7185", 8)}
          ${txt(751, 265, "Risk Quant", { anchor: "middle", size: "11.5", fill: "#FDA4AF" })}
          ${txt(751, 286, t("Barra / 97.5% ES 熔断", "Barra / ES & Kill-Switch"), { anchor: "middle", size: "10", fill: "#FECDD3" })}
          <line x1="222" y1="271" x2="244" y2="271" stroke="#E2E8F0" stroke-width="1.8" marker-end="url(#kp-qs16-w)"/>
          <line x1="436" y1="271" x2="458" y2="271" stroke="#E2E8F0" stroke-width="1.8" marker-end="url(#kp-qs16-w)"/>
          <line x1="640" y1="271" x2="662" y2="271" stroke="#E2E8F0" stroke-width="1.8" marker-end="url(#kp-qs16-w)"/>
        </svg>`;
    }
  };

  window.QUANT_DIAGRAMS = {
    render(key, lang) {
      const fn = BUILDERS[key];
      if (!fn) return "";
      const t = (zh, en) => (lang === "en" ? en : zh);
      return fn(t);
    }
  };
})();
