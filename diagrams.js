/* ============================================================
   DDIA 2nd Edition — 15 Bespoke Architectural & Flow Diagrams (SVG)
   Theme-aware semantic classes + unique per-diagram arrow markers
   ============================================================ */

(function () {
  function arrowDefs(p) {
    return `
      <defs>
        <marker id="a-${p}-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#64748B"/>
        </marker>
        <marker id="a-${p}-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#2563EB"/>
        </marker>
        <marker id="a-${p}-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#D97706"/>
        </marker>
        <marker id="a-${p}-t" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#0D9488"/>
        </marker>
        <marker id="a-${p}-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#DC2626"/>
        </marker>
      </defs>`;
  }

  window.DDIA_ARROW_DEFS = arrowDefs;

  window.DDIA_DIAGRAMS = {
    /* ==================== BOOK PANORAMA MAP ==================== */
    panorama: `
      <svg viewBox="0 0 920 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DDIA 第二版全书三层架构全景图">
        ${arrowDefs("pano")}
        <rect class="svg-bg" x="0" y="0" width="920" height="420" rx="12"/>

        <!-- Vertical Left Spine: Progression -->
        <rect class="svg-subcard" x="16" y="18" width="44" height="384" rx="10"/>
        <text class="svg-muted" x="38" y="210" font-size="11.5" font-weight="700" text-anchor="middle" transform="rotate(-90 38 210)">自底向上：单机基石  →  分布式集群  →  系统集成与社会</text>

        <!-- PART III (Top Layer) -->
        <rect class="svg-teal-box" x="76" y="18" width="828" height="114" rx="12"/>
        <text class="svg-teal-ink svg-mono" x="94" y="39" font-size="11" font-weight="700">PART III · 衍生数据（系统集成与流式哲学）</text>
        <text class="svg-muted" x="888" y="39" font-size="11" text-anchor="end">多系统协同 · 数据流应用 · 伦理</text>

        <g class="pano-node" data-jump="ch11">
          <rect class="svg-card" x="94" y="50" width="184" height="68" rx="9"/>
          <text class="svg-teal-ink svg-mono" x="106" y="69" font-size="10.5" font-weight="700">CH 11</text>
          <text class="svg-title" x="106" y="88" font-size="13">批处理</text>
          <text class="svg-muted" x="106" y="106" font-size="10.5">对象存储 · DAG · Shuffle</text>
        </g>
        <line class="svg-line-teal" x1="278" y1="84" x2="300" y2="84" marker-end="url(#a-pano-t)"/>
        <g class="pano-node" data-jump="ch12">
          <rect class="svg-card" x="302" y="50" width="184" height="68" rx="9"/>
          <text class="svg-teal-ink svg-mono" x="314" y="69" font-size="10.5" font-weight="700">CH 12</text>
          <text class="svg-title" x="314" y="88" font-size="13">流处理</text>
          <text class="svg-muted" x="314" y="106" font-size="10.5">日志代理 · CDC · 事件时间</text>
        </g>
        <line class="svg-line-teal" x1="486" y1="84" x2="508" y2="84" marker-end="url(#a-pano-t)"/>
        <g class="pano-node" data-jump="ch13">
          <rect class="svg-card" x="510" y="50" width="184" height="68" rx="9"/>
          <text class="svg-teal-ink svg-mono" x="522" y="69" font-size="10.5" font-weight="700">CH 13</text>
          <text class="svg-title" x="522" y="88" font-size="13">流式系统的哲学</text>
          <text class="svg-muted" x="522" y="106" font-size="10.5">分拆数据库 · 端到端正确性</text>
        </g>
        <line class="svg-line-teal" x1="694" y1="84" x2="716" y2="84" marker-end="url(#a-pano-t)"/>
        <g class="pano-node" data-jump="ch14">
          <rect class="svg-card" x="718" y="50" width="170" height="68" rx="9"/>
          <text class="svg-teal-ink svg-mono" x="730" y="69" font-size="10.5" font-weight="700">CH 14</text>
          <text class="svg-title" x="730" y="88" font-size="13">做正确的事情</text>
          <text class="svg-muted" x="730" y="106" font-size="10.5">算法偏见 · 隐私与尊严</text>
        </g>

        <!-- Connector Part II -> Part III -->
        <line class="svg-line" x1="250" y1="152" x2="250" y2="135" marker-end="url(#a-pano-s)"/>
        <line class="svg-line" x1="490" y1="152" x2="490" y2="135" marker-end="url(#a-pano-s)"/>
        <line class="svg-line" x1="730" y1="152" x2="730" y2="135" marker-end="url(#a-pano-s)"/>

        <!-- PART II (Middle Layer) -->
        <rect class="svg-amber-box" x="76" y="153" width="828" height="114" rx="12"/>
        <text class="svg-amber-ink svg-mono" x="94" y="174" font-size="11" font-weight="700">PART II · 分布式数据（多机扩展、容错与一致性）</text>
        <text class="svg-muted" x="888" y="174" font-size="11" text-anchor="end">多节点协作 · 驯服部分失效</text>

        <g class="pano-node" data-jump="ch06">
          <rect class="svg-card" x="94" y="185" width="146" height="68" rx="9"/>
          <text class="svg-amber-ink svg-mono" x="106" y="204" font-size="10.5" font-weight="700">CH 06</text>
          <text class="svg-title" x="106" y="223" font-size="13">复制</text>
          <text class="svg-muted" x="106" y="241" font-size="10">单主 / 多主 / 无主</text>
        </g>
        <line class="svg-line-amber" x1="240" y1="219" x2="258" y2="219" marker-end="url(#a-pano-a)"/>
        <g class="pano-node" data-jump="ch07">
          <rect class="svg-card" x="260" y="185" width="146" height="68" rx="9"/>
          <text class="svg-amber-ink svg-mono" x="272" y="204" font-size="10.5" font-weight="700">CH 07</text>
          <text class="svg-title" x="272" y="223" font-size="13">分片</text>
          <text class="svg-muted" x="272" y="241" font-size="10">范围 / 哈希 / 二级索引</text>
        </g>
        <line class="svg-line-amber" x1="406" y1="219" x2="424" y2="219" marker-end="url(#a-pano-a)"/>
        <g class="pano-node" data-jump="ch08">
          <rect class="svg-card" x="426" y="185" width="146" height="68" rx="9"/>
          <text class="svg-amber-ink svg-mono" x="438" y="204" font-size="10.5" font-weight="700">CH 08</text>
          <text class="svg-title" x="438" y="223" font-size="13">事务</text>
          <text class="svg-muted" x="438" y="241" font-size="10">隔离级别 / SSI / 2PC</text>
        </g>
        <line class="svg-line-amber" x1="572" y1="219" x2="590" y2="219" marker-end="url(#a-pano-a)"/>
        <g class="pano-node" data-jump="ch09">
          <rect class="svg-card" x="592" y="185" width="146" height="68" rx="9"/>
          <text class="svg-amber-ink svg-mono" x="604" y="204" font-size="10.5" font-weight="700">CH 09</text>
          <text class="svg-title" x="604" y="223" font-size="13">分布式的麻烦</text>
          <text class="svg-muted" x="604" y="241" font-size="10">网络 / 时钟 / 进程暂停</text>
        </g>
        <line class="svg-line-amber" x1="738" y1="219" x2="756" y2="219" marker-end="url(#a-pano-a)"/>
        <g class="pano-node" data-jump="ch10">
          <rect class="svg-card" x="758" y="185" width="130" height="68" rx="9"/>
          <text class="svg-amber-ink svg-mono" x="770" y="204" font-size="10.5" font-weight="700">CH 10</text>
          <text class="svg-title" x="770" y="223" font-size="13">一致性与共识</text>
          <text class="svg-muted" x="770" y="241" font-size="10">线性一致 / Raft</text>
        </g>

        <!-- Connector Part I -> Part II -->
        <line class="svg-line" x1="250" y1="287" x2="250" y2="270" marker-end="url(#a-pano-s)"/>
        <line class="svg-line" x1="490" y1="287" x2="490" y2="270" marker-end="url(#a-pano-s)"/>
        <line class="svg-line" x1="730" y1="287" x2="730" y2="270" marker-end="url(#a-pano-s)"/>

        <!-- PART I (Foundation Layer) -->
        <rect class="svg-blue-box" x="76" y="288" width="828" height="114" rx="12"/>
        <text class="svg-blue-ink svg-mono" x="94" y="309" font-size="11" font-weight="700">PART I · 数据系统基础（单机与底层基石）</text>
        <text class="svg-muted" x="888" y="309" font-size="11" text-anchor="end">架构权衡 · 模型 · 引擎 · 演化</text>

        <g class="pano-node" data-jump="ch01">
          <rect class="svg-card" x="94" y="320" width="146" height="68" rx="9"/>
          <text class="svg-blue-ink svg-mono" x="106" y="339" font-size="10.5" font-weight="700">CH 01</text>
          <text class="svg-title" x="106" y="358" font-size="13">架构中的权衡</text>
          <text class="svg-muted" x="106" y="376" font-size="10">OLTP/OLAP · 云原生</text>
        </g>
        <line class="svg-line-blue" x1="240" y1="354" x2="258" y2="354" marker-end="url(#a-pano-b)"/>
        <g class="pano-node" data-jump="ch02">
          <rect class="svg-card" x="260" y="320" width="146" height="68" rx="9"/>
          <text class="svg-blue-ink svg-mono" x="272" y="339" font-size="10.5" font-weight="700">CH 02</text>
          <text class="svg-title" x="272" y="358" font-size="13">非功能性需求</text>
          <text class="svg-muted" x="272" y="376" font-size="10">p99 · 容错 · 伸缩维护</text>
        </g>
        <line class="svg-line-blue" x1="406" y1="354" x2="424" y2="354" marker-end="url(#a-pano-b)"/>
        <g class="pano-node" data-jump="ch03">
          <rect class="svg-card" x="426" y="320" width="146" height="68" rx="9"/>
          <text class="svg-blue-ink svg-mono" x="438" y="339" font-size="10.5" font-weight="700">CH 03</text>
          <text class="svg-title" x="438" y="358" font-size="13">数据模型与查询</text>
          <text class="svg-muted" x="438" y="376" font-size="10">关系/文档/图/CQRS</text>
        </g>
        <line class="svg-line-blue" x1="572" y1="354" x2="590" y2="354" marker-end="url(#a-pano-b)"/>
        <g class="pano-node" data-jump="ch04">
          <rect class="svg-card" x="592" y="320" width="146" height="68" rx="9"/>
          <text class="svg-blue-ink svg-mono" x="604" y="339" font-size="10.5" font-weight="700">CH 04</text>
          <text class="svg-title" x="604" y="358" font-size="13">存储与检索</text>
          <text class="svg-muted" x="604" y="376" font-size="10">LSM/B-Tree/列存/向量</text>
        </g>
        <line class="svg-line-blue" x1="738" y1="354" x2="756" y2="354" marker-end="url(#a-pano-b)"/>
        <g class="pano-node" data-jump="ch05">
          <rect class="svg-card" x="758" y="320" width="130" height="68" rx="9"/>
          <text class="svg-blue-ink svg-mono" x="770" y="339" font-size="10.5" font-weight="700">CH 05</text>
          <text class="svg-title" x="770" y="358" font-size="13">编码与演化</text>
          <text class="svg-muted" x="770" y="376" font-size="10">兼容 · Proto/Avro</text>
        </g>
      </svg>`,

    /* ==================== CH 01: ARCHITECTURE TRADE-OFFS ==================== */
    ch01: `
      <svg viewBox="0 0 920 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OLTP/OLAP 分流与云原生存算分离架构图">
        ${arrowDefs("c1")}
        <rect class="svg-bg" x="0" y="0" width="920" height="400" rx="12"/>

        <!-- Top Left: OLTP Domain -->
        <rect class="svg-blue-box" x="20" y="20" width="320" height="218" rx="12"/>
        <text class="svg-blue-ink svg-mono" x="36" y="42" font-size="11" font-weight="700">OLTP · 事务型系统（记录系统 / 唯一真源）</text>

        <rect class="svg-card" x="42" y="58" width="110" height="58" rx="8"/>
        <text class="svg-title" x="97" y="82" font-size="12.5" text-anchor="middle">终端用户</text>
        <text class="svg-muted" x="97" y="101" font-size="10.5" text-anchor="middle">Web / App 交互</text>

        <line class="svg-line-blue" x1="152" y1="87" x2="184" y2="87" marker-end="url(#a-c1-b)"/>

        <rect class="svg-card" x="188" y="58" width="134" height="58" rx="8"/>
        <text class="svg-title" x="255" y="82" font-size="12.5" text-anchor="middle">OLTP 数据库</text>
        <text class="svg-muted" x="255" y="101" font-size="10.5" text-anchor="middle">行存 · B-Tree / LSM</text>

        <rect class="svg-subcard" x="42" y="132" width="280" height="90" rx="8"/>
        <text class="svg-title" x="56" y="154" font-size="11.5">核心特征：</text>
        <text class="svg-text" x="56" y="174" font-size="11">• 高并发小读写，毫秒级低延迟响应</text>
        <text class="svg-text" x="56" y="193" font-size="11">• 按主键/索引点查，每次只触及少量记录</text>
        <text class="svg-text" x="56" y="212" font-size="11">• 瓶颈：磁盘随机寻道、锁争用与可用性</text>

        <!-- Middle Bridge: ETL / CDC -->
        <rect class="svg-amber-box" x="366" y="76" width="118" height="86" rx="10"/>
        <text class="svg-amber-ink svg-mono" x="425" y="102" font-size="11.5" font-weight="700" text-anchor="middle">ETL / CDC</text>
        <text class="svg-title" x="425" y="122" font-size="12" text-anchor="middle">异步抽取转换</text>
        <text class="svg-muted" x="425" y="142" font-size="10.5" text-anchor="middle">避免拖垮在线库</text>

        <line class="svg-line-amber" x1="340" y1="119" x2="364" y2="119" marker-end="url(#a-c1-a)"/>
        <line class="svg-line-teal" x1="484" y1="119" x2="508" y2="119" marker-end="url(#a-c1-t)"/>

        <!-- Top Right: Cloud-Native OLAP -->
        <rect class="svg-teal-box" x="510" y="20" width="390" height="218" rx="12"/>
        <text class="svg-teal-ink svg-mono" x="526" y="42" font-size="11" font-weight="700">OLAP · 云原生存算分离分析系统（衍生数据）</text>

        <!-- Compute Layer -->
        <rect class="svg-card" x="528" y="58" width="234" height="58" rx="8"/>
        <text class="svg-title" x="645" y="78" font-size="12" text-anchor="middle">弹性无状态计算层（按需扩缩）</text>
        <rect class="svg-teal-box" x="542" y="86" width="60" height="22" rx="5"/>
        <text class="svg-teal-ink svg-mono" x="572" y="101" font-size="10" text-anchor="middle">Worker 1</text>
        <rect class="svg-teal-box" x="614" y="86" width="60" height="22" rx="5"/>
        <text class="svg-teal-ink svg-mono" x="644" y="101" font-size="10" text-anchor="middle">Worker 2</text>
        <rect class="svg-teal-box" x="686" y="86" width="60" height="22" rx="5"/>
        <text class="svg-teal-ink svg-mono" x="716" y="101" font-size="10" text-anchor="middle">Worker N</text>

        <!-- Storage Layer -->
        <line class="svg-line-teal" x1="645" y1="116" x2="645" y2="146" marker-start="url(#a-c1-t)" marker-end="url(#a-c1-t)"/>
        <text class="svg-muted" x="656" y="135" font-size="10">高速内网读/写列存块</text>

        <rect class="svg-card" x="528" y="150" width="234" height="72" rx="8"/>
        <text class="svg-title" x="645" y="172" font-size="12.5" text-anchor="middle">共享云对象存储（数据湖 / S3）</text>
        <text class="svg-muted" x="645" y="191" font-size="10.5" text-anchor="middle">列式压缩（Parquet）+ 开放表格式（Iceberg）</text>
        <text class="svg-teal-ink" x="645" y="210" font-size="10.5" text-anchor="middle">低成本 · 多副本高耐久 · 存算解耦</text>

        <!-- Analysts -->
        <line class="svg-line-teal" x1="762" y1="87" x2="786" y2="87" marker-end="url(#a-c1-t)"/>
        <rect class="svg-card" x="790" y="58" width="94" height="164" rx="8"/>
        <text class="svg-title" x="837" y="116" font-size="12.5" text-anchor="middle">分析师</text>
        <text class="svg-title" x="837" y="135" font-size="12.5" text-anchor="middle">&amp; BI / AI</text>
        <text class="svg-muted" x="837" y="162" font-size="10" text-anchor="middle">大扫描聚合</text>
        <text class="svg-muted" x="837" y="179" font-size="10" text-anchor="middle">特征训练</text>

        <!-- Bottom Strip: Three Architecture Trade-off Axes -->
        <rect class="svg-card" x="20" y="258" width="880" height="122" rx="12"/>
        <text class="svg-title" x="38" y="282" font-size="12.5">全书架构权衡三大主轴（没有银弹，唯有匹配当前约束）：</text>

        <rect class="svg-subcard" x="38" y="296" width="270" height="68" rx="8"/>
        <text class="svg-blue-ink" x="52" y="317" font-size="12" font-weight="700">1. 单节点  ⇄  分布式</text>
        <text class="svg-text" x="52" y="336" font-size="10.8">单机简单、低延迟、无网络故障；</text>
        <text class="svg-text" x="52" y="353" font-size="10.8">仅在容量/可用性/地域逼迫时分布式化。</text>

        <rect class="svg-subcard" x="325" y="296" width="270" height="68" rx="8"/>
        <text class="svg-amber-ink" x="339" y="317" font-size="12" font-weight="700">2. 自托管  ⇄  云托管服务</text>
        <text class="svg-text" x="339" y="336" font-size="10.8">自托管控制力强且大规模常更省钱；</text>
        <text class="svg-text" x="339" y="353" font-size="10.8">云托管免运维、弹性快但需防厂商锁定。</text>

        <rect class="svg-subcard" x="612" y="296" width="270" height="68" rx="8"/>
        <text class="svg-teal-ink" x="626" y="317" font-size="12" font-weight="700">3. 商业效率  ⇄  隐私法规与社会</text>
        <text class="svg-text" x="626" y="336" font-size="10.8">GDPR 被遗忘权、数据驻留、AI 合规</text>
        <text class="svg-text" x="626" y="353" font-size="10.8">直接约束复制拓扑与备份删除机制。</text>
      </svg>`,

    /* ==================== CH 02: NONFUNCTIONAL REQUIREMENTS ==================== */
    ch02: `
      <svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="社交网络时间线混合读写策略与尾延迟分位数曲线图">
        ${arrowDefs("c2")}
        <rect class="svg-bg" x="0" y="0" width="920" height="410" rx="12"/>

        <!-- LEFT PANEL: Social Timeline Hybrid Fan-out -->
        <rect class="svg-card" x="20" y="20" width="465" height="370" rx="12"/>
        <text class="svg-blue-ink svg-mono" x="38" y="43" font-size="11" font-weight="700">CASE STUDY · 社交时间线混合读写架构</text>
        <text class="svg-title" x="38" y="64" font-size="13.5">破解「亿粉大 V」热点：普通写扇出 + 名人读合并</text>

        <!-- Regular User Path (Push / Fan-out on Write) -->
        <rect class="svg-blue-box" x="38" y="82" width="110" height="64" rx="8"/>
        <text class="svg-blue-ink" x="93" y="108" font-size="12" font-weight="700" text-anchor="middle">普通用户发帖</text>
        <text class="svg-muted" x="93" y="128" font-size="10.5" text-anchor="middle">粉丝 ~200 人</text>

        <line class="svg-line-blue" x1="148" y1="114" x2="196" y2="114" marker-end="url(#a-c2-b)"/>
        <text class="svg-blue-ink" x="172" y="105" font-size="10" text-anchor="middle">写时扇出</text>

        <rect class="svg-subcard" x="200" y="78" width="128" height="72" rx="8"/>
        <text class="svg-title" x="264" y="100" font-size="11.5" text-anchor="middle">粉丝时间线邮箱</text>
        <text class="svg-text" x="264" y="118" font-size="10.2" text-anchor="middle">预物化缓存列表</text>
        <text class="svg-emerald-ink" x="264" y="136" font-size="10" text-anchor="middle">读极其快速 O(1)</text>

        <!-- Celebrity Path (Pull / Fan-out on Read) -->
        <rect class="svg-amber-box" x="38" y="182" width="110" height="64" rx="8"/>
        <text class="svg-amber-ink" x="93" y="208" font-size="12" font-weight="700" text-anchor="middle">超级大 V 发帖</text>
        <text class="svg-muted" x="93" y="228" font-size="10.5" text-anchor="middle">粉丝 > 1 亿人</text>

        <line class="svg-line-amber" x1="148" y1="214" x2="196" y2="214" marker-end="url(#a-c2-a)"/>
        <text class="svg-amber-ink" x="172" y="205" font-size="10" text-anchor="middle">不扇出!</text>

        <rect class="svg-subcard" x="200" y="182" width="128" height="64" rx="8"/>
        <text class="svg-title" x="264" y="206" font-size="11.5" text-anchor="middle">大 V 独立帖子池</text>
        <text class="svg-text" x="264" y="226" font-size="10.2" text-anchor="middle">只写 1 次，避免写爆</text>

        <!-- Merge at Read Time -->
        <path class="svg-line-blue" d="M 328 114 L 352 114 L 352 152 L 372 152" marker-end="url(#a-c2-b)"/>
        <path class="svg-line-amber" d="M 328 214 L 352 214 L 352 174 L 372 174" marker-end="url(#a-c2-a)"/>

        <rect class="svg-emerald-box" x="376" y="122" width="92" height="84" rx="10"/>
        <text class="svg-emerald-ink" x="422" y="150" font-size="12" font-weight="700" text-anchor="middle">读时合并</text>
        <text class="svg-text" x="422" y="170" font-size="10.2" text-anchor="middle">按时间排序</text>
        <text class="svg-text" x="422" y="188" font-size="10.2" text-anchor="middle">呈现首页流</text>

        <!-- Bottom Reliability Callout inside left panel -->
        <rect class="svg-subcard" x="38" y="274" width="430" height="98" rx="9"/>
        <text class="svg-title" x="54" y="297" font-size="12">系统三大非功能性支柱对比：</text>
        <text class="svg-text" x="54" y="318" font-size="11">• <tspan class="svg-blue-ink" font-weight="700">可靠性</tspan>：硬件坏靠冗余，软件相关性 Bug 靠隔离，人为失误靠防呆+无责复盘</text>
        <text class="svg-text" x="54" y="338" font-size="11">• <tspan class="svg-amber-ink" font-weight="700">可伸缩性</tspan>：先精确定义「负载参数」（如扇出分布），再拆解无共享独立任务</text>
        <text class="svg-text" x="54" y="358" font-size="11">• <tspan class="svg-teal-ink" font-weight="700">可维护性</tspan>：可运维性（易观测）+ 简单性（好抽象）+ 可演化性（易变更）</text>

        <!-- RIGHT PANEL: Right-Skewed Percentile Latency Curve -->
        <rect class="svg-card" x="502" y="20" width="398" height="370" rx="12"/>
        <text class="svg-rose-ink svg-mono" x="520" y="43" font-size="11" font-weight="700">PERFORMANCE · 为什么平均值会骗人？</text>
        <text class="svg-title" x="520" y="64" font-size="13.5">响应时间右偏分布与尾延迟放大</text>

        <!-- Axes -->
        <line class="svg-line" x1="538" y1="242" x2="878" y2="242" marker-end="url(#a-c2-s)"/>
        <line class="svg-line" x1="538" y1="242" x2="538" y2="92" marker-end="url(#a-c2-s)"/>
        <text class="svg-muted" x="546" y="102" font-size="10">请求数量</text>
        <text class="svg-muted" x="880" y="232" font-size="9.5" text-anchor="end">响应时间 (ms) →</text>

        <!-- Right-skewed distribution path -->
        <path d="M 540 241 Q 560 112 586 112 Q 618 112 652 192 Q 705 232 864 239 L 864 241 Z" fill="rgba(37, 99, 235, 0.14)" stroke="#2563EB" stroke-width="2"/>
        <!-- Tail highlight area -->
        <path d="M 756 232 Q 805 237 864 239 L 864 241 L 756 241 Z" fill="rgba(220, 38, 38, 0.35)"/>

        <!-- p50 marker -->
        <line stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" x1="596" y1="115" x2="596" y2="242"/>
        <text class="svg-emerald-ink svg-mono" x="596" y="106" font-size="10.5" font-weight="700" text-anchor="middle">p50</text>
        <text class="svg-muted" x="596" y="257" font-size="9.5" text-anchor="middle">中位数 20ms</text>

        <!-- Mean marker -->
        <line stroke="#D97706" stroke-width="1.6" stroke-dasharray="4 3" x1="654" y1="158" x2="654" y2="242"/>
        <text class="svg-amber-ink" x="654" y="150" font-size="10.5" font-weight="700" text-anchor="middle">均值 (易误导)</text>

        <!-- p95 marker -->
        <line stroke="#2563EB" stroke-width="1.6" stroke-dasharray="4 3" x1="744" y1="194" x2="744" y2="242"/>
        <text class="svg-blue-ink svg-mono" x="744" y="186" font-size="10.5" font-weight="700" text-anchor="middle">p95</text>

        <!-- p99 marker -->
        <line stroke="#DC2626" stroke-width="2" x1="818" y1="176" x2="818" y2="242"/>
        <text class="svg-rose-ink svg-mono" x="818" y="166" font-size="11" font-weight="700" text-anchor="middle">p99 尾延迟</text>
        <text class="svg-rose-ink" x="818" y="257" font-size="9.5" text-anchor="middle">900ms+</text>

        <!-- Tail Latency Amplification Box -->
        <rect class="svg-rose-box" x="520" y="274" width="362" height="98" rx="9"/>
        <text class="svg-rose-ink" x="536" y="296" font-size="12" font-weight="700">⚠ 微服务扇出导致「尾延迟放大」</text>
        <text class="svg-text" x="536" y="317" font-size="11">单次页面渲染需等待最慢的那个并行后端调用：</text>
        <text class="svg-title svg-mono" x="536" y="339" font-size="11.5">并行 20 个调用 × 1% 慢概率 → 1 − 0.99²⁰ ≈ 18.2% 变慢!</text>
        <text class="svg-muted" x="536" y="360" font-size="10.5">因此 SLA 必须约定 p95/p99，并控制排队与队头阻塞。</text>
      </svg>`,

    /* ==================== CH 03: DATA MODELS & QUERY LANGUAGES ==================== */
    ch03: `
      <svg viewBox="0 0 920 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大主流数据模型对比与事件溯源 CQRS 架构图">
        ${arrowDefs("c3")}
        <rect class="svg-bg" x="0" y="0" width="920" height="420" rx="12"/>

        <!-- TOP: 4 Data Models Grid -->
        <!-- 1. Relational -->
        <rect class="svg-blue-box" x="20" y="20" width="206" height="206" rx="11"/>
        <text class="svg-blue-ink svg-mono" x="34" y="42" font-size="10.5" font-weight="700">01 · RELATIONAL</text>
        <text class="svg-title" x="34" y="62" font-size="13.5">关系模型（SQL）</text>
        <rect class="svg-card" x="34" y="74" width="80" height="54" rx="6"/>
        <text class="svg-title" x="74" y="92" font-size="10.5" text-anchor="middle">Users 表</text>
        <line class="svg-line" x1="38" y1="98" x2="110" y2="98"/>
        <text class="svg-muted svg-mono" x="74" y="114" font-size="9.5" text-anchor="middle">id | region_id</text>
        <rect class="svg-card" x="132" y="74" width="80" height="54" rx="6"/>
        <text class="svg-title" x="172" y="92" font-size="10.5" text-anchor="middle">Regions 表</text>
        <line class="svg-line" x1="136" y1="98" x2="208" y2="98"/>
        <text class="svg-muted svg-mono" x="172" y="114" font-size="9.5" text-anchor="middle">id | name</text>
        <line class="svg-line-blue" x1="114" y1="104" x2="130" y2="104" marker-end="url(#a-c3-b)"/>
        <text class="svg-text" x="34" y="152" font-size="11">✓ 强 JOIN 与多对多关联</text>
        <text class="svg-text" x="34" y="171" font-size="11">✓ 写时模式，减少数据冗余</text>
        <text class="svg-muted" x="34" y="208" font-size="10.2">主场：交易系统 / 星型数仓</text>

        <!-- 2. Document -->
        <rect class="svg-amber-box" x="244" y="20" width="206" height="206" rx="11"/>
        <text class="svg-amber-ink svg-mono" x="258" y="42" font-size="10.5" font-weight="700">02 · DOCUMENT</text>
        <text class="svg-title" x="258" y="62" font-size="13.5">文档模型（JSON）</text>
        <rect class="svg-card" x="258" y="74" width="178" height="60" rx="6"/>
        <text class="svg-amber-ink svg-mono" x="268" y="92" font-size="10">{ "user": "Bill",</text>
        <text class="svg-text svg-mono" x="268" y="107" font-size="10">  "jobs": [{...},{...}],</text>
        <text class="svg-amber-ink svg-mono" x="268" y="122" font-size="10">  "edu":  [{...}] }</text>
        <text class="svg-text" x="258" y="156" font-size="11">✓ 树状结构局部性极佳</text>
        <text class="svg-text" x="258" y="175" font-size="11">✓ 读时模式，迭代灵活</text>
        <text class="svg-muted" x="258" y="208" font-size="10.2">主场：自包含树 / 简历配置</text>

        <!-- 3. Graph -->
        <rect class="svg-teal-box" x="468" y="20" width="206" height="206" rx="11"/>
        <text class="svg-teal-ink svg-mono" x="482" y="42" font-size="10.5" font-weight="700">03 · GRAPH</text>
        <text class="svg-title" x="482" y="62" font-size="13.5">图模型（Cypher）</text>
        <rect class="svg-card" x="482" y="74" width="178" height="60" rx="6"/>
        <circle class="svg-teal-box" cx="514" cy="104" r="14"/>
        <text class="svg-teal-ink" x="514" y="108" font-size="10" text-anchor="middle">人</text>
        <circle class="svg-teal-box" cx="574" cy="92" r="13"/>
        <text class="svg-teal-ink" x="574" y="96" font-size="9.5" text-anchor="middle">城</text>
        <circle class="svg-teal-box" cx="632" cy="112" r="14"/>
        <text class="svg-teal-ink" x="632" y="116" font-size="10" text-anchor="middle">国</text>
        <line class="svg-line-teal" x1="528" y1="101" x2="559" y2="94" marker-end="url(#a-c3-t)"/>
        <line class="svg-line-teal" x1="587" y1="96" x2="616" y2="107" marker-end="url(#a-c3-t)"/>
        <text class="svg-text" x="482" y="156" font-size="11">✓ 任意多跳递归路径查询</text>
        <text class="svg-text" x="482" y="175" font-size="11">✓ 表达万物互联复杂关系</text>
        <text class="svg-muted" x="482" y="208" font-size="10.2">主场：反欺诈 / 知识图谱</text>

        <!-- 4. DataFrames & Matrices (2nd Edition Highlight) -->
        <rect class="svg-indigo-box" x="692" y="20" width="208" height="206" rx="11"/>
        <text class="svg-indigo-ink svg-mono" x="706" y="42" font-size="10.5" font-weight="700">04 · DATAFRAME (2e 新)</text>
        <text class="svg-title" x="706" y="62" font-size="13.5">数据框 / 矩阵数组</text>
        <rect class="svg-card" x="706" y="74" width="180" height="60" rx="6"/>
        <rect class="svg-indigo-box" x="716" y="82" width="32" height="44" rx="4"/>
        <rect class="svg-indigo-box" x="756" y="82" width="32" height="44" rx="4"/>
        <rect class="svg-indigo-box" x="796" y="82" width="32" height="44" rx="4"/>
        <rect class="svg-indigo-box" x="836" y="82" width="38" height="44" rx="4"/>
        <text class="svg-indigo-ink svg-mono" x="732" y="108" font-size="9.5" text-anchor="middle">f1</text>
        <text class="svg-indigo-ink svg-mono" x="772" y="108" font-size="9.5" text-anchor="middle">f2</text>
        <text class="svg-indigo-ink svg-mono" x="812" y="108" font-size="9.5" text-anchor="middle">f3</text>
        <text class="svg-indigo-ink svg-mono" x="855" y="108" font-size="9.5" text-anchor="middle">Tensor</text>
        <text class="svg-text" x="706" y="156" font-size="11">✓ 超宽特征列 + 向量运算</text>
        <text class="svg-text" x="706" y="175" font-size="11">✓ 连接数据库与科学计算</text>
        <text class="svg-muted" x="706" y="208" font-size="10.2">主场：DuckDB / Polars / ML</text>

        <!-- BOTTOM: Event Sourcing & CQRS Architecture -->
        <rect class="svg-card" x="20" y="246" width="880" height="154" rx="12"/>
        <text class="svg-emerald-ink svg-mono" x="38" y="270" font-size="11" font-weight="700">EVENT SOURCING &amp; CQRS · 写模型与读模型彻底解耦（第二版核心范式）</text>

        <rect class="svg-blue-box" x="38" y="288" width="124" height="88" rx="9"/>
        <text class="svg-blue-ink" x="100" y="318" font-size="12.5" font-weight="700" text-anchor="middle">业务命令写入</text>
        <text class="svg-muted" x="100" y="338" font-size="10.2" text-anchor="middle">下单 / 取消 / 付款</text>
        <text class="svg-muted" x="100" y="356" font-size="10" text-anchor="middle">校验并转事实事件</text>

        <line class="svg-line-blue" x1="162" y1="332" x2="196" y2="332" marker-end="url(#a-c3-b)"/>

        <rect class="svg-emerald-box" x="200" y="284" width="290" height="96" rx="10"/>
        <text class="svg-emerald-ink" x="345" y="306" font-size="12" font-weight="700" text-anchor="middle">不可变仅追加事件日志（事件溯源真源）</text>
        <rect class="svg-card" x="214" y="318" width="60" height="44" rx="5"/>
        <text class="svg-title svg-mono" x="244" y="338" font-size="10" text-anchor="middle">E1</text>
        <text class="svg-muted" x="244" y="353" font-size="9" text-anchor="middle">加购</text>
        <rect class="svg-card" x="282" y="318" width="60" height="44" rx="5"/>
        <text class="svg-title svg-mono" x="312" y="338" font-size="10" text-anchor="middle">E2</text>
        <text class="svg-muted" x="312" y="353" font-size="9" text-anchor="middle">改量</text>
        <rect class="svg-card" x="350" y="318" width="60" height="44" rx="5"/>
        <text class="svg-title svg-mono" x="380" y="338" font-size="10" text-anchor="middle">E3</text>
        <text class="svg-muted" x="380" y="353" font-size="9" text-anchor="middle">支付</text>
        <rect class="svg-card" x="418" y="318" width="60" height="44" rx="5"/>
        <text class="svg-title svg-mono" x="448" y="338" font-size="10" text-anchor="middle">E4…</text>
        <text class="svg-muted" x="448" y="353" font-size="9" text-anchor="middle">追加</text>

        <!-- Fan-out to Read Views -->
        <path class="svg-line-teal" d="M 490 314 L 548 296" marker-end="url(#a-c3-t)"/>
        <path class="svg-line-teal" d="M 490 332 L 548 332" marker-end="url(#a-c3-t)"/>
        <path class="svg-line-teal" d="M 490 350 L 548 368" marker-end="url(#a-c3-t)"/>
        <text class="svg-teal-ink" x="518" y="324" font-size="9.5" text-anchor="middle">异步投影</text>

        <rect class="svg-subcard" x="554" y="282" width="174" height="28" rx="6"/>
        <text class="svg-title" x="641" y="300" font-size="11" text-anchor="middle">订单详情视图（文档/KV）</text>
        <rect class="svg-subcard" x="554" y="318" width="174" height="28" rx="6"/>
        <text class="svg-title" x="641" y="336" font-size="11" text-anchor="middle">全文搜索索引（倒排）</text>
        <rect class="svg-subcard" x="554" y="354" width="174" height="28" rx="6"/>
        <text class="svg-title" x="641" y="372" font-size="11" text-anchor="middle">弃单分析报表（列存）</text>

        <line class="svg-line-teal" x1="728" y1="332" x2="758" y2="332" marker-end="url(#a-c3-t)"/>
        <rect class="svg-teal-box" x="762" y="294" width="120" height="76" rx="9"/>
        <text class="svg-teal-ink" x="822" y="324" font-size="12" font-weight="700" text-anchor="middle">高速读查询</text>
        <text class="svg-muted" x="822" y="344" font-size="10.2" text-anchor="middle">按需塑形物化</text>
        <text class="svg-muted" x="822" y="360" font-size="10" text-anchor="middle">互不干扰</text>
      </svg>`,

    /* ==================== CH 04: STORAGE AND RETRIEVAL ==================== */
    ch04: `
      <svg viewBox="0 0 920 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LSM-Tree 与 B-Tree 存储引擎对比及列存向量索引剖面图">
        ${arrowDefs("c4")}
        <rect class="svg-bg" x="0" y="0" width="920" height="430" rx="12"/>

        <!-- COLUMN 1: LSM-Tree -->
        <rect class="svg-blue-box" x="18" y="18" width="290" height="394" rx="12"/>
        <text class="svg-blue-ink svg-mono" x="34" y="40" font-size="10.5" font-weight="700">OLTP 流派 A · 日志结构（写优化）</text>
        <text class="svg-title" x="34" y="60" font-size="13.5">LSM-Tree / SSTable</text>

        <rect class="svg-card" x="34" y="74" width="118" height="42" rx="7"/>
        <text class="svg-title" x="93" y="92" font-size="11.5" text-anchor="middle">内存 MemTable</text>
        <text class="svg-muted" x="93" y="108" font-size="9.5" text-anchor="middle">红黑树/跳表排序</text>

        <rect class="svg-amber-box" x="174" y="74" width="118" height="42" rx="7"/>
        <text class="svg-amber-ink" x="233" y="92" font-size="11.5" font-weight="700" text-anchor="middle">磁盘 WAL 日志</text>
        <text class="svg-muted" x="233" y="108" font-size="9.5" text-anchor="middle">顺序追加防宕机</text>
        <line class="svg-line-amber" x1="152" y1="95" x2="172" y2="95" marker-end="url(#a-c4-a)"/>

        <line class="svg-line-blue" x1="93" y1="116" x2="93" y2="146" marker-end="url(#a-c4-b)"/>
        <text class="svg-blue-ink" x="104" y="135" font-size="9.8">写满后顺序刷盘（只追加）</text>

        <rect class="svg-card" x="34" y="150" width="258" height="132" rx="8"/>
        <text class="svg-title" x="48" y="170" font-size="11.2">不可变有序段（SSTable 分层）</text>
        <rect class="svg-blue-box" x="48" y="180" width="70" height="24" rx="4"/>
        <text class="svg-blue-ink svg-mono" x="83" y="196" font-size="9.5" text-anchor="middle">L0 Seg1</text>
        <rect class="svg-blue-box" x="128" y="180" width="70" height="24" rx="4"/>
        <text class="svg-blue-ink svg-mono" x="163" y="196" font-size="9.5" text-anchor="middle">L0 Seg2</text>
        <rect class="svg-slate-box" x="208" y="180" width="72" height="24" rx="4"/>
        <text class="svg-text" x="244" y="196" font-size="9.5" text-anchor="middle">布隆过滤</text>

        <line class="svg-line-blue" x1="124" y1="204" x2="124" y2="226" marker-end="url(#a-c4-b)"/>
        <text class="svg-muted" x="134" y="219" font-size="9.5">后台压实合并（Compaction 去重）</text>

        <rect class="svg-blue-box" x="48" y="230" width="232" height="38" rx="5"/>
        <text class="svg-blue-ink svg-mono" x="164" y="247" font-size="10.2" font-weight="700" text-anchor="middle">L1 / L2 有序大文件（按 Key 归并）</text>
        <text class="svg-muted" x="164" y="262" font-size="9.2" text-anchor="middle">RocksDB · Cassandra · ScyllaDB</text>

        <rect class="svg-subcard" x="34" y="296" width="258" height="100" rx="8"/>
        <text class="svg-emerald-ink" x="46" y="317" font-size="11" font-weight="700">✓ 优势：顺序写吞吐极高、磁盘压缩紧凑</text>
        <text class="svg-rose-ink" x="46" y="338" font-size="11" font-weight="700">✗ 代价：读需查多层、压实引发尾延迟尖刺</text>
        <text class="svg-text" x="46" y="360" font-size="10.5">优化：用 Bloom Filter 快速跳过不存在的 Key</text>
        <text class="svg-muted" x="46" y="381" font-size="10">适用：高写吞吐日志、时序、KV 存储</text>

        <!-- COLUMN 2: B-Tree -->
        <rect class="svg-amber-box" x="322" y="18" width="290" height="394" rx="12"/>
        <text class="svg-amber-ink svg-mono" x="338" y="40" font-size="10.5" font-weight="700">OLTP 流派 B · 就地更新（读稳定）</text>
        <text class="svg-title" x="338" y="60" font-size="13.5">B-Tree 固定页索引</text>

        <rect class="svg-card" x="338" y="74" width="258" height="208" rx="8"/>
        <!-- Root Page -->
        <rect class="svg-amber-box" x="412" y="88" width="110" height="30" rx="5"/>
        <text class="svg-amber-ink svg-mono" x="467" y="107" font-size="10.5" font-weight="700" text-anchor="middle">Root: 100 | 300</text>
        <!-- Lines to Branch -->
        <line class="svg-line-amber" x1="440" y1="118" x2="394" y2="146" marker-end="url(#a-c4-a)"/>
        <line class="svg-line-amber" x1="494" y1="118" x2="540" y2="146" marker-end="url(#a-c4-a)"/>
        <!-- Branch Pages -->
        <rect class="svg-subcard" x="350" y="149" width="96" height="28" rx="5"/>
        <text class="svg-title svg-mono" x="398" y="167" font-size="10" text-anchor="middle">10..99 (4KB)</text>
        <rect class="svg-subcard" x="488" y="149" width="96" height="28" rx="5"/>
        <text class="svg-title svg-mono" x="536" y="167" font-size="10" text-anchor="middle">300..500</text>
        <!-- Lines to Leaf -->
        <line class="svg-line-amber" x1="382" y1="177" x2="374" y2="206" marker-end="url(#a-c4-a)"/>
        <line class="svg-line-amber" x1="414" y1="177" x2="454" y2="206" marker-end="url(#a-c4-a)"/>
        <line class="svg-line-amber" x1="536" y1="177" x2="544" y2="206" marker-end="url(#a-c4-a)"/>
        <!-- Leaf Pages -->
        <rect class="svg-emerald-box" x="348" y="209" width="68" height="30" rx="5"/>
        <text class="svg-emerald-ink svg-mono" x="382" y="228" font-size="9.5" text-anchor="middle">页 #12</text>
        <rect class="svg-emerald-box" x="430" y="209" width="74" height="30" rx="5"/>
        <text class="svg-emerald-ink svg-mono" x="467" y="228" font-size="9.5" text-anchor="middle">原地覆写</text>
        <rect class="svg-emerald-box" x="518" y="209" width="68" height="30" rx="5"/>
        <text class="svg-emerald-ink svg-mono" x="552" y="228" font-size="9.5" text-anchor="middle">页 #48</text>
        <text class="svg-muted" x="467" y="264" font-size="10" text-anchor="middle">树高仅 3~4 层 · 配合 WAL 保崩溃原子性</text>

        <rect class="svg-subcard" x="338" y="296" width="258" height="100" rx="8"/>
        <text class="svg-emerald-ink" x="350" y="317" font-size="11" font-weight="700">✓ 优势：每个键唯一位置、读延迟极可预测</text>
        <text class="svg-rose-ink" x="350" y="338" font-size="11" font-weight="700">✗ 代价：随机页覆写、页分裂造成写放大</text>
        <text class="svg-text" x="350" y="360" font-size="10.5">强项：天然易加页/行级锁，支撑强 ACID 事务</text>
        <text class="svg-muted" x="350" y="381" font-size="10">代表：PostgreSQL · MySQL InnoDB</text>

        <!-- COLUMN 3: Columnar OLAP + Vector HNSW -->
        <rect class="svg-teal-box" x="626" y="18" width="276" height="200" rx="12"/>
        <text class="svg-teal-ink svg-mono" x="642" y="40" font-size="10.5" font-weight="700">OLAP · 列式存储与压缩</text>
        <text class="svg-title" x="642" y="60" font-size="13">Parquet 列存 + 向量化执行</text>

        <rect class="svg-card" x="642" y="72" width="244" height="84" rx="7"/>
        <rect class="svg-teal-box" x="654" y="84" width="62" height="58" rx="5"/>
        <text class="svg-teal-ink" x="685" y="104" font-size="10" font-weight="700" text-anchor="middle">日期列</text>
        <text class="svg-muted svg-mono" x="685" y="122" font-size="9" text-anchor="middle">RLE压缩</text>
        <rect class="svg-teal-box" x="728" y="84" width="62" height="58" rx="5"/>
        <text class="svg-teal-ink" x="759" y="104" font-size="10" font-weight="700" text-anchor="middle">金额列</text>
        <text class="svg-muted svg-mono" x="759" y="122" font-size="9" text-anchor="middle">SIMD求和</text>
        <rect class="svg-slate-box" x="802" y="84" width="72" height="58" rx="5"/>
        <text class="svg-muted" x="838" y="106" font-size="10" text-anchor="middle">其余98列</text>
        <text class="svg-rose-ink" x="838" y="124" font-size="9.5" text-anchor="middle">直接跳过!</text>

        <text class="svg-text" x="642" y="176" font-size="10.8">• 只读查询涉及的列，磁盘 I/O 锐减</text>
        <text class="svg-text" x="642" y="196" font-size="10.8">• 同列值相邻：字典/位图/游程高压缩</text>

        <!-- Bottom Right: Vector HNSW & Full-Text -->
        <rect class="svg-indigo-box" x="626" y="232" width="276" height="180" rx="12"/>
        <text class="svg-indigo-ink svg-mono" x="642" y="254" font-size="10.5" font-weight="700">MULTI-DIM &amp; AI (2e 新焦点)</text>
        <text class="svg-title" x="642" y="274" font-size="13">全文倒排 &amp; 向量 HNSW 图索引</text>

        <rect class="svg-card" x="642" y="286" width="244" height="68" rx="7"/>
        <!-- HNSW layered graph visual -->
        <line class="svg-line" x1="658" y1="304" x2="870" y2="304" stroke-dasharray="3 3"/>
        <line class="svg-line" x1="658" y1="336" x2="870" y2="336" stroke-dasharray="3 3"/>
        <circle fill="#4F46E5" cx="680" cy="304" r="5"/>
        <circle fill="#4F46E5" cx="810" cy="304" r="5"/>
        <line stroke="#4F46E5" stroke-width="1.6" x1="685" y1="304" x2="805" y2="304"/>
        <line stroke="#4F46E5" stroke-width="1.4" stroke-dasharray="3 2" x1="810" y1="309" x2="810" y2="331"/>
        <circle fill="#0D9488" cx="725" cy="336" r="5"/>
        <circle fill="#0D9488" cx="810" cy="336" r="5"/>
        <circle fill="#DC2626" cx="848" cy="336" r="6"/>
        <line stroke="#0D9488" stroke-width="1.5" x1="730" y1="336" x2="842" y2="336"/>
        <text class="svg-muted" x="660" y="298" font-size="8.8">高层快跳</text>
        <text class="svg-muted" x="660" y="349" font-size="8.8">底层精搜最近邻</text>
        <text class="svg-rose-ink" x="850" y="325" font-size="9" text-anchor="middle">目标</text>

        <text class="svg-text" x="642" y="375" font-size="10.5">• 全文检索：倒排索引（词项 → 文档列表）</text>
        <text class="svg-text" x="642" y="395" font-size="10.5">• 向量检索：高维语义嵌入 + ANN 近似近邻</text>
      </svg>`,

    /* ==================== CH 05: ENCODING AND EVOLUTION ==================== */
    ch05: `
      <svg viewBox="0 0 920 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="滚动升级双向兼容性与四大跨进程数据流模式图">
        ${arrowDefs("c5")}
        <rect class="svg-bg" x="0" y="0" width="920" height="400" rx="12"/>

        <!-- TOP PANEL: Rolling Upgrade Compatibility + Binary Tag Encoding -->
        <rect class="svg-card" x="20" y="20" width="880" height="202" rx="12"/>
        <text class="svg-blue-ink svg-mono" x="38" y="42" font-size="11" font-weight="700">ROLLING UPGRADE · 零停机滚动发布时的双向兼容机制</text>

        <!-- Old Node v1 -->
        <rect class="svg-slate-box" x="42" y="64" width="166" height="114" rx="10"/>
        <text class="svg-title" x="125" y="88" font-size="13" text-anchor="middle">旧版代码 (v1)</text>
        <text class="svg-muted svg-mono" x="125" y="110" font-size="10.5" text-anchor="middle">tag 1: user_name</text>
        <text class="svg-muted svg-mono" x="125" y="128" font-size="10.5" text-anchor="middle">tag 2: fav_num</text>
        <text class="svg-amber-ink" x="125" y="156" font-size="10.5" text-anchor="middle">不认识 tag 3 → 安全跳过!</text>

        <!-- Center Wire Payload -->
        <rect class="svg-blue-box" x="310" y="60" width="300" height="122" rx="10"/>
        <text class="svg-blue-ink" x="460" y="82" font-size="12" font-weight="700" text-anchor="middle">Schema 驱动二进制字节流（Protobuf / Avro）</text>
        <rect class="svg-card" x="326" y="94" width="82" height="36" rx="5"/>
        <text class="svg-blue-ink svg-mono" x="367" y="110" font-size="10" font-weight="700" text-anchor="middle">#1 String</text>
        <text class="svg-muted" x="367" y="124" font-size="9.2" text-anchor="middle">"Martin"</text>
        <rect class="svg-card" x="418" y="94" width="82" height="36" rx="5"/>
        <text class="svg-blue-ink svg-mono" x="459" y="110" font-size="10" font-weight="700" text-anchor="middle">#2 Varint</text>
        <text class="svg-muted" x="459" y="124" font-size="9.2" text-anchor="middle">1337</text>
        <rect class="svg-emerald-box" x="510" y="94" width="86" height="36" rx="5"/>
        <text class="svg-emerald-ink svg-mono" x="553" y="110" font-size="10" font-weight="700" text-anchor="middle">#3 Optional</text>
        <text class="svg-muted" x="553" y="124" font-size="9.2" text-anchor="middle">v2 新增字段</text>
        <text class="svg-text" x="460" y="154" font-size="10.5" text-anchor="middle">用紧凑字段号替代长文本键名 · 绝不复用已删除 Tag</text>
        <text class="svg-muted" x="460" y="171" font-size="10" text-anchor="middle">新增字段必须可选或带默认值，删字段只能删可选字段</text>

        <!-- New Node v2 -->
        <rect class="svg-emerald-box" x="712" y="64" width="166" height="114" rx="10"/>
        <text class="svg-emerald-ink" x="795" y="88" font-size="13" font-weight="700" text-anchor="middle">新版代码 (v2)</text>
        <text class="svg-text svg-mono" x="795" y="110" font-size="10.5" text-anchor="middle">tag 1: user_name</text>
        <text class="svg-text svg-mono" x="795" y="128" font-size="10.5" text-anchor="middle">tag 2: fav_num</text>
        <text class="svg-emerald-ink svg-mono" x="795" y="146" font-size="10.5" font-weight="700" text-anchor="middle">+ tag 3: email?</text>
        <text class="svg-muted" x="795" y="166" font-size="10" text-anchor="middle">缺 tag 3 时用默认值</text>

        <!-- Arrows: Backward & Forward -->
        <line class="svg-line-blue" x1="208" y1="96" x2="306" y2="96" marker-end="url(#a-c5-b)"/>
        <line class="svg-line-blue" x1="610" y1="96" x2="708" y2="96" marker-end="url(#a-c5-b)"/>
        <text class="svg-blue-ink" x="257" y="88" font-size="10" font-weight="700" text-anchor="middle">v1 写入</text>
        <text class="svg-blue-ink" x="659" y="88" font-size="10" font-weight="700" text-anchor="middle">向后兼容 (新读旧)</text>

        <line class="svg-line-amber" x1="712" y1="146" x2="614" y2="146" marker-end="url(#a-c5-a)"/>
        <line class="svg-line-amber" x1="310" y1="146" x2="212" y2="146" marker-end="url(#a-c5-a)"/>
        <text class="svg-amber-ink" x="661" y="164" font-size="10" font-weight="700" text-anchor="middle">v2 写入</text>
        <text class="svg-amber-ink" x="257" y="164" font-size="10" font-weight="700" text-anchor="middle">向前兼容 (旧读新)</text>

        <text class="svg-rose-ink" x="460" y="206" font-size="10.8" text-anchor="middle">⚠ 注意：若旧代码读出 v2 数据修改后原样写回数据库，须保留未知字段以免把新字段悄悄抹掉！</text>

        <!-- BOTTOM PANEL: 4 Modes of Dataflow -->
        <text class="svg-title" x="24" y="248" font-size="13">数据跨越进程流动的四种核心模式（第二版新增「持久化执行工作流」）：</text>

        <rect class="svg-blue-box" x="20" y="262" width="206" height="118" rx="10"/>
        <text class="svg-blue-ink svg-mono" x="34" y="284" font-size="10.5" font-weight="700">MODE 1 · DATABASE</text>
        <text class="svg-title" x="34" y="304" font-size="13">经由数据库流动</text>
        <text class="svg-text" x="34" y="325" font-size="10.8">写给未来自己的消息；</text>
        <text class="svg-text" x="34" y="344" font-size="10.8">数据寿命远超代码版本，</text>
        <text class="svg-muted" x="34" y="364" font-size="10.2">须警惕旧代码覆写丢字段。</text>

        <rect class="svg-amber-box" x="244" y="262" width="206" height="118" rx="10"/>
        <text class="svg-amber-ink svg-mono" x="258" y="284" font-size="10.5" font-weight="700">MODE 2 · REST &amp; RPC</text>
        <text class="svg-title" x="258" y="304" font-size="13">经由服务同步调用</text>
        <text class="svg-text" x="258" y="325" font-size="10.8">服务端先升级、客户端滞后；</text>
        <text class="svg-text" x="258" y="344" font-size="10.8">切忌把 RPC 伪装成本地函数，</text>
        <text class="svg-muted" x="258" y="364" font-size="10.2">必配超时、幂等与接口版本。</text>

        <rect class="svg-indigo-box" x="468" y="262" width="206" height="118" rx="10"/>
        <text class="svg-indigo-ink svg-mono" x="482" y="284" font-size="10.5" font-weight="700">MODE 3 · WORKFLOW (2e)</text>
        <text class="svg-title" x="482" y="304" font-size="13">持久化执行工作流</text>
        <text class="svg-text" x="482" y="325" font-size="10.8">如 Temporal 将步骤落日志，</text>
        <text class="svg-text" x="482" y="344" font-size="10.8">宕机重启自动从断点恢复，</text>
        <text class="svg-muted" x="482" y="364" font-size="10.2">掌控跨数天长周期业务编排。</text>

        <rect class="svg-teal-box" x="692" y="262" width="208" height="118" rx="10"/>
        <text class="svg-teal-ink svg-mono" x="706" y="284" font-size="10.5" font-weight="700">MODE 4 · ASYNC MQ</text>
        <text class="svg-title" x="706" y="304" font-size="13">事件驱动消息代理</text>
        <text class="svg-text" x="706" y="325" font-size="10.8">发送方与接收方彻底解耦，</text>
        <text class="svg-text" x="706" y="344" font-size="10.8">天然缓冲削峰与一对多扇出，</text>
        <text class="svg-muted" x="706" y="364" font-size="10.2">支持消费端独立滚动升级。</text>
      </svg>`
  };
})();

/* ==================== CH 06 & CH 07 ==================== */
(function () {
  var arrowDefs = window.DDIA_ARROW_DEFS;

  window.DDIA_DIAGRAMS.ch06 = `
    <svg viewBox="0 0 920 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="单主、多主、无主复制拓扑与读己之写异常图">
      ${arrowDefs("c6")}
      <rect class="svg-bg" x="0" y="0" width="920" height="430" rx="12"/>

      <!-- 1. Single-Leader -->
      <rect class="svg-blue-box" x="18" y="18" width="286" height="218" rx="11"/>
      <text class="svg-blue-ink svg-mono" x="34" y="40" font-size="10.5" font-weight="700">1 · SINGLE-LEADER</text>
      <text class="svg-title" x="34" y="60" font-size="13.5">单主复制（最主流）</text>

      <rect class="svg-card" x="108" y="74" width="106" height="34" rx="7"/>
      <text class="svg-blue-ink" x="161" y="95" font-size="11.5" font-weight="700" text-anchor="middle">Leader (主库)</text>
      <line class="svg-line-blue" x1="138" y1="108" x2="88" y2="144" marker-end="url(#a-c6-b)"/>
      <line class="svg-line-blue svg-line-dash" x1="184" y1="108" x2="234" y2="144" marker-end="url(#a-c6-b)"/>
      <text class="svg-blue-ink" x="92" y="128" font-size="9.5">同步</text>
      <text class="svg-muted" x="220" y="128" font-size="9.5">异步</text>

      <rect class="svg-subcard" x="36" y="146" width="100" height="30" rx="6"/>
      <text class="svg-text" x="86" y="165" font-size="10.5" text-anchor="middle">Follower 1 (读)</text>
      <rect class="svg-subcard" x="186" y="146" width="100" height="30" rx="6"/>
      <text class="svg-text" x="236" y="165" font-size="10.5" text-anchor="middle">Follower 2 (读)</text>

      <text class="svg-emerald-ink" x="34" y="200" font-size="10.5">✓ 写无冲突、架构易理解</text>
      <text class="svg-rose-ink" x="34" y="219" font-size="10.5">✗ 主库单点故障切换易丢数/脑裂</text>

      <!-- 2. Multi-Leader -->
      <rect class="svg-amber-box" x="318" y="18" width="286" height="218" rx="11"/>
      <text class="svg-amber-ink svg-mono" x="334" y="40" font-size="10.5" font-weight="700">2 · MULTI-LEADER</text>
      <text class="svg-title" x="334" y="60" font-size="13.5">多主复制（跨洲/离线协同）</text>

      <rect class="svg-card" x="336" y="84" width="100" height="38" rx="7"/>
      <text class="svg-amber-ink" x="386" y="101" font-size="11" font-weight="700" text-anchor="middle">Leader A</text>
      <text class="svg-muted" x="386" y="116" font-size="9.2" text-anchor="middle">美西 / 手机端</text>

      <rect class="svg-card" x="486" y="84" width="100" height="38" rx="7"/>
      <text class="svg-amber-ink" x="536" y="101" font-size="11" font-weight="700" text-anchor="middle">Leader B</text>
      <text class="svg-muted" x="536" y="116" font-size="9.2" text-anchor="middle">亚太 / 电脑端</text>

      <line class="svg-line-amber svg-line-dash" x1="436" y1="98" x2="484" y2="98" marker-end="url(#a-c6-a)"/>
      <line class="svg-line-amber svg-line-dash" x1="486" y1="108" x2="438" y2="108" marker-end="url(#a-c6-a)"/>

      <rect class="svg-rose-box" x="372" y="138" width="178" height="38" rx="7"/>
      <text class="svg-rose-ink" x="461" y="155" font-size="10.5" font-weight="700" text-anchor="middle">⚡ 并发写入冲突解决</text>
      <text class="svg-muted" x="461" y="170" font-size="9.5" text-anchor="middle">CRDT 自动合并 / 避免脆弱 LWW</text>

      <text class="svg-emerald-ink" x="334" y="200" font-size="10.5">✓ 就近低延迟写入、支持离线本地优先</text>
      <text class="svg-rose-ink" x="334" y="219" font-size="10.5">✗ 冲突解决极其棘手、唯一约束失效</text>

      <!-- 3. Leaderless -->
      <rect class="svg-teal-box" x="618" y="18" width="284" height="218" rx="11"/>
      <text class="svg-teal-ink svg-mono" x="634" y="40" font-size="10.5" font-weight="700">3 · LEADERLESS (DYNAMO)</text>
      <text class="svg-title" x="634" y="60" font-size="13.5">无主复制（Quorum 仲裁）</text>

      <rect class="svg-card" x="636" y="96" width="76" height="44" rx="7"/>
      <text class="svg-title" x="674" y="116" font-size="11" text-anchor="middle">Client</text>
      <text class="svg-muted" x="674" y="132" font-size="9.2" text-anchor="middle">并发读写</text>

      <rect class="svg-subcard" x="786" y="72" width="98" height="26" rx="5"/>
      <text class="svg-emerald-ink svg-mono" x="835" y="89" font-size="10" text-anchor="middle">Replica 1 (v7)</text>
      <rect class="svg-subcard" x="786" y="106" width="98" height="26" rx="5"/>
      <text class="svg-emerald-ink svg-mono" x="835" y="123" font-size="10" text-anchor="middle">Replica 2 (v7)</text>
      <rect class="svg-rose-box" x="786" y="140" width="98" height="26" rx="5"/>
      <text class="svg-rose-ink svg-mono" x="835" y="157" font-size="10" text-anchor="middle">Replica 3 (v6 断)</text>

      <line class="svg-line-teal" x1="712" y1="108" x2="783" y2="85" marker-end="url(#a-c6-t)"/>
      <line class="svg-line-teal" x1="712" y1="118" x2="783" y2="118" marker-end="url(#a-c6-t)"/>
      <line class="svg-line-rose svg-line-dash" x1="712" y1="128" x2="783" y2="152"/>

      <text class="svg-teal-ink svg-mono" x="634" y="185" font-size="10.8" font-weight="700">法定人数: w + r &gt; n (如 2+2 &gt; 3)</text>
      <text class="svg-emerald-ink" x="634" y="203" font-size="10.5">✓ 容忍节点宕机、无需故障切主</text>
      <text class="svg-rose-ink" x="634" y="221" font-size="10.5">✗ 宽松仲裁/并发下仍可能读陈旧值</text>

      <!-- BOTTOM: Replication Lag Anomaly Timeline -->
      <rect class="svg-card" x="18" y="252" width="884" height="160" rx="12"/>
      <text class="svg-rose-ink svg-mono" x="36" y="275" font-size="11" font-weight="700">REPLICATION LAG ANOMALY · 异步复制延迟如何破坏「读己之写」一致性</text>

      <!-- Swimlane Labels -->
      <text class="svg-title" x="36" y="308" font-size="11.5">用户浏览器</text>
      <text class="svg-blue-ink" x="36" y="346" font-size="11.5" font-weight="700">主库 Leader</text>
      <text class="svg-amber-ink" x="36" y="384" font-size="11.5" font-weight="700">异步从库 Follower</text>

      <!-- Swimlines -->
      <line class="svg-line" x1="146" y1="304" x2="880" y2="304"/>
      <line class="svg-line-blue" x1="146" y1="342" x2="880" y2="342"/>
      <line class="svg-line-amber" x1="146" y1="380" x2="880" y2="380"/>

      <!-- Step 1: Write -->
      <line class="svg-line-blue" x1="200" y1="304" x2="245" y2="338" marker-end="url(#a-c6-b)"/>
      <text class="svg-blue-ink" x="255" y="324" font-size="10.5" font-weight="700">① 写入新评论 (成功)</text>

      <!-- Async Replication Slow -->
      <line class="svg-line-amber svg-line-dash" x1="260" y1="344" x2="640" y2="378" marker-end="url(#a-c6-a)"/>
      <rect class="svg-card" x="454" y="346" width="186" height="20" rx="4"/>
      <text class="svg-amber-ink" x="547" y="360" font-size="9.8" font-weight="700" text-anchor="middle">异步复制传输中（延迟 800ms…）</text>

      <!-- Step 2: Immediate Read from Follower -->
      <line class="svg-line-rose" x1="360" y1="304" x2="405" y2="376" marker-end="url(#a-c6-r)"/>
      <line class="svg-line-rose" x1="435" y1="378" x2="480" y2="308" marker-end="url(#a-c6-r)"/>

      <rect class="svg-rose-box" x="492" y="284" width="212" height="36" rx="7"/>
      <text class="svg-rose-ink" x="598" y="306" font-size="11" font-weight="700" text-anchor="middle">② 刷新竟查不到刚发的评论!</text>

      <!-- Fix Box -->
      <rect class="svg-emerald-box" x="716" y="274" width="174" height="128" rx="9"/>
      <text class="svg-emerald-ink" x="803" y="295" font-size="11.5" font-weight="700" text-anchor="middle">工程解法</text>
      <text class="svg-text" x="728" y="316" font-size="10">• 本人修改内容走主库读</text>
      <text class="svg-text" x="728" y="335" font-size="10">• 写后短窗口内走主库读</text>
      <text class="svg-text" x="728" y="354" font-size="10">• 客户端携带 LSN 位点</text>
      <text class="svg-text" x="728" y="373" font-size="10">  等从库追平后再返回</text>
      <text class="svg-muted" x="728" y="392" font-size="9.5">守住「写后读」用户体验</text>
    </svg>`;

  window.DDIA_DIAGRAMS.ch07 = `
    <svg viewBox="0 0 920 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="键范围分片与哈希分片及本地全局二级索引路由架构图">
      ${arrowDefs("c7")}
      <rect class="svg-bg" x="0" y="0" width="920" height="430" rx="12"/>

      <!-- TOP LEFT: Range Sharding -->
      <rect class="svg-amber-box" x="18" y="18" width="432" height="186" rx="11"/>
      <text class="svg-amber-ink svg-mono" x="34" y="40" font-size="10.5" font-weight="700">STRATEGY A · 按键范围分片（Range Sharding）</text>

      <rect class="svg-card" x="34" y="54" width="92" height="48" rx="6"/>
      <text class="svg-title svg-mono" x="80" y="75" font-size="10.5" text-anchor="middle">Shard 1</text>
      <text class="svg-muted svg-mono" x="80" y="92" font-size="9.5" text-anchor="middle">2023-01..06</text>

      <rect class="svg-card" x="136" y="54" width="92" height="48" rx="6"/>
      <text class="svg-title svg-mono" x="182" y="75" font-size="10.5" text-anchor="middle">Shard 2</text>
      <text class="svg-muted svg-mono" x="182" y="92" font-size="9.5" text-anchor="middle">2023-07..12</text>

      <rect class="svg-card" x="238" y="54" width="92" height="48" rx="6"/>
      <text class="svg-title svg-mono" x="284" y="75" font-size="10.5" text-anchor="middle">Shard 3</text>
      <text class="svg-muted svg-mono" x="284" y="92" font-size="9.5" text-anchor="middle">2024-01..12</text>

      <rect class="svg-rose-box" x="340" y="54" width="96" height="48" rx="6"/>
      <text class="svg-rose-ink svg-mono" x="388" y="74" font-size="10.5" font-weight="700" text-anchor="middle">Shard 4 🔥</text>
      <text class="svg-rose-ink" x="388" y="92" font-size="9.5" text-anchor="middle">今日全部新写!</text>

      <text class="svg-emerald-ink" x="34" y="128" font-size="11">✓ 分片内键天然有序，时间/字典序范围扫描极快</text>
      <text class="svg-rose-ink" x="34" y="149" font-size="11">✗ 按时间戳作主键时，全部新写入扎堆打死末尾分片（热点）</text>
      <text class="svg-muted" x="34" y="170" font-size="10.5">再平衡：分片过大时自动沿中间键动态分裂成两个子范围</text>
      <text class="svg-muted" x="34" y="188" font-size="10.5">技巧：复合键前缀加传感器/租户 ID 避免按时间全落单片</text>

      <!-- TOP RIGHT: Hash Sharding + Compound Key -->
      <rect class="svg-blue-box" x="468" y="18" width="434" height="186" rx="11"/>
      <text class="svg-blue-ink svg-mono" x="484" y="40" font-size="10.5" font-weight="700">STRATEGY B · 哈希分片 + 复合主键（黄金组合）</text>

      <rect class="svg-card" x="484" y="54" width="136" height="48" rx="6"/>
      <text class="svg-blue-ink svg-mono" x="552" y="74" font-size="10.5" font-weight="700" text-anchor="middle">(user_id, ts)</text>
      <text class="svg-muted" x="552" y="92" font-size="9.5" text-anchor="middle">哈希分区键 + 排序键</text>

      <line class="svg-line-blue" x1="620" y1="78" x2="656" y2="78" marker-end="url(#a-c7-b)"/>

      <rect class="svg-emerald-box" x="660" y="54" width="226" height="48" rx="6"/>
      <text class="svg-emerald-ink" x="773" y="74" font-size="11" font-weight="700" text-anchor="middle">hash(user_id) 均匀打散到固定分片</text>
      <text class="svg-text" x="773" y="92" font-size="9.8" text-anchor="middle">分片内部按 ts 严格排序 → 单用户范围查极快!</text>

      <text class="svg-emerald-ink" x="484" y="128" font-size="11">✓ 彻底打破顺序聚集，读写流量均匀摊派到各节点</text>
      <text class="svg-rose-ink" x="484" y="149" font-size="11">✗ 跨分区键范围查询变慢；超级爆款单 Key 仍需「加盐」拆分</text>
      <text class="svg-muted" x="484" y="170" font-size="10.5">再平衡禁忌：绝不用 hash % N！须预先划分超额固定分片数</text>
      <text class="svg-muted" x="484" y="188" font-size="10.5">运维建议：避免全自动再平衡误判慢节点引发雪崩迁移</text>

      <!-- BOTTOM LEFT: Local Secondary Index (Scatter/Gather) -->
      <rect class="svg-card" x="18" y="222" width="432" height="190" rx="11"/>
      <text class="svg-amber-ink svg-mono" x="34" y="244" font-size="10.5" font-weight="700">SECONDARY INDEX 1 · 本地二级索引（按文档分片）</text>

      <rect class="svg-subcard" x="34" y="264" width="116" height="44" rx="7"/>
      <text class="svg-title" x="92" y="284" font-size="11" text-anchor="middle">查: color=红</text>
      <text class="svg-rose-ink" x="92" y="300" font-size="9.5" text-anchor="middle">必须散射查全部!</text>

      <line class="svg-line-rose" x1="150" y1="278" x2="210" y2="266" marker-end="url(#a-c7-r)"/>
      <line class="svg-line-rose" x1="150" y1="286" x2="210" y2="296" marker-end="url(#a-c7-r)"/>
      <line class="svg-line-rose" x1="150" y1="296" x2="210" y2="328" marker-end="url(#a-c7-r)"/>

      <rect class="svg-subcard" x="214" y="252" width="218" height="26" rx="5"/>
      <text class="svg-text svg-mono" x="224" y="269" font-size="9.8">Shard 0: [本地索引 red→id:1,9]</text>
      <rect class="svg-subcard" x="214" y="284" width="218" height="26" rx="5"/>
      <text class="svg-text svg-mono" x="224" y="301" font-size="9.8">Shard 1: [本地索引 red→id:42]</text>
      <rect class="svg-subcard" x="214" y="316" width="218" height="26" rx="5"/>
      <text class="svg-text svg-mono" x="224" y="333" font-size="9.8">Shard 2: [本地索引 red→id:88]</text>

      <text class="svg-emerald-ink" x="34" y="370" font-size="10.8">✓ 写入只需改本分片，速度快、强一致</text>
      <text class="svg-rose-ink" x="34" y="391" font-size="10.8">✗ 读取触发 Scatter/Gather 扇出，受最慢分片尾延迟拖累</text>

      <!-- BOTTOM RIGHT: Global Secondary Index + Routing Tier -->
      <rect class="svg-card" x="468" y="222" width="434" height="190" rx="11"/>
      <text class="svg-teal-ink svg-mono" x="484" y="244" font-size="10.5" font-weight="700">SECONDARY INDEX 2 · 全局二级索引 + 路由协调层</text>

      <rect class="svg-teal-box" x="484" y="264" width="114" height="54" rx="7"/>
      <text class="svg-teal-ink" x="541" y="286" font-size="11" font-weight="700" text-anchor="middle">路由层 / 协调</text>
      <text class="svg-muted" x="541" y="304" font-size="9.5" text-anchor="middle">etcd / ZK 拓扑</text>

      <line class="svg-line-teal" x1="598" y1="284" x2="650" y2="274" marker-end="url(#a-c7-t)"/>
      <text class="svg-teal-ink" x="624" y="268" font-size="9" text-anchor="middle">只查1片</text>

      <rect class="svg-blue-box" x="654" y="254" width="232" height="40" rx="6"/>
      <text class="svg-blue-ink svg-mono" x="770" y="272" font-size="10" font-weight="700" text-anchor="middle">索引分片 (a–r): color=red</text>
      <text class="svg-muted svg-mono" x="770" y="287" font-size="9.5" text-anchor="middle">→ 指向 [S0:1, S0:9, S1:42, S2:88]</text>

      <rect class="svg-amber-box" x="654" y="304" width="232" height="36" rx="6"/>
      <text class="svg-amber-ink" x="770" y="326" font-size="10.2" text-anchor="middle">写入记录须跨多个索引分片（通常异步更新）</text>

      <text class="svg-emerald-ink" x="484" y="370" font-size="10.8">✓ 按二级索引查找只需直达对应索引分片，读效率高</text>
      <text class="svg-rose-ink" x="484" y="391" font-size="10.8">✗ 单次写入涉及多片更新，往往只能最终一致（DynamoDB GSI）</text>
    </svg>`;
})();

/* ==================== CH 08 & CH 09 ==================== */
(function () {
  var arrowDefs = window.DDIA_ARROW_DEFS;

  window.DDIA_DIAGRAMS.ch08 = `
    <svg viewBox="0 0 920 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="事务隔离级别防护矩阵与两阶段提交阻塞风险时序图">
      ${arrowDefs("c8")}
      <rect class="svg-bg" x="0" y="0" width="920" height="430" rx="12"/>

      <!-- LEFT: Isolation Level Protection Matrix -->
      <rect class="svg-card" x="18" y="18" width="510" height="394" rx="12"/>
      <text class="svg-blue-ink svg-mono" x="36" y="42" font-size="11" font-weight="700">ISOLATION MATRIX · 隔离级别究竟能防住哪些并发异常？</text>

      <!-- Table Header -->
      <rect class="svg-subcard" x="34" y="56" width="478" height="32" rx="6"/>
      <text class="svg-title" x="112" y="76" font-size="11" text-anchor="middle">并发竞态异常</text>
      <text class="svg-title" x="234" y="76" font-size="10.8" text-anchor="middle">读已提交</text>
      <text class="svg-title" x="330" y="76" font-size="10.8" text-anchor="middle">快照隔离(MVCC)</text>
      <text class="svg-blue-ink" x="446" y="76" font-size="10.8" font-weight="700" text-anchor="middle">可串行化(SSI/2PL)</text>

      <!-- Row 1: Dirty Read / Dirty Write -->
      <rect class="svg-subcard" x="34" y="96" width="478" height="42" rx="6"/>
      <text class="svg-title" x="46" y="114" font-size="11">脏读 / 脏写</text>
      <text class="svg-muted" x="46" y="130" font-size="9.2">读到未提交或覆写并发事务</text>
      <text class="svg-emerald-ink" x="234" y="121" font-size="11.5" font-weight="700" text-anchor="middle">✓ 防护</text>
      <text class="svg-emerald-ink" x="330" y="121" font-size="11.5" font-weight="700" text-anchor="middle">✓ 防护</text>
      <text class="svg-emerald-ink" x="446" y="121" font-size="11.5" font-weight="700" text-anchor="middle">✓ 防护</text>

      <!-- Row 2: Read Skew -->
      <rect class="svg-subcard" x="34" y="144" width="478" height="42" rx="6"/>
      <text class="svg-title" x="46" y="162" font-size="11">读偏差 (不可重复读)</text>
      <text class="svg-muted" x="46" y="178" font-size="9.2">转账途中读到总额凭空少钱</text>
      <text class="svg-rose-ink" x="234" y="169" font-size="11.5" font-weight="700" text-anchor="middle">✗ 漏洞</text>
      <text class="svg-emerald-ink" x="330" y="169" font-size="11.5" font-weight="700" text-anchor="middle">✓ 防护</text>
      <text class="svg-emerald-ink" x="446" y="169" font-size="11.5" font-weight="700" text-anchor="middle">✓ 防护</text>

      <!-- Row 3: Lost Update -->
      <rect class="svg-subcard" x="34" y="192" width="478" height="42" rx="6"/>
      <text class="svg-title" x="46" y="210" font-size="11">丢失更新 (同对象)</text>
      <text class="svg-muted" x="46" y="226" font-size="9.2">两个读-改-写互相覆盖计数</text>
      <text class="svg-rose-ink" x="234" y="217" font-size="11.5" font-weight="700" text-anchor="middle">✗ 漏洞</text>
      <text class="svg-amber-ink" x="330" y="217" font-size="10.8" font-weight="700" text-anchor="middle">△ 视库而定</text>
      <text class="svg-emerald-ink" x="446" y="217" font-size="11.5" font-weight="700" text-anchor="middle">✓ 防护</text>

      <!-- Row 4: Write Skew & Phantoms -->
      <rect class="svg-rose-box" x="34" y="240" width="478" height="46" rx="6"/>
      <text class="svg-rose-ink" x="46" y="259" font-size="11.2" font-weight="700">写偏差 &amp; 幻读 (多行)</text>
      <text class="svg-text" x="46" y="276" font-size="9.3">两医生同查“有2人值班”并各自请假</text>
      <text class="svg-rose-ink" x="234" y="267" font-size="11.5" font-weight="700" text-anchor="middle">✗ 漏洞</text>
      <text class="svg-rose-ink" x="330" y="267" font-size="11.5" font-weight="700" text-anchor="middle">✗ 挡不住!</text>
      <text class="svg-emerald-ink" x="446" y="267" font-size="11.5" font-weight="700" text-anchor="middle">✓ 彻底防护</text>

      <!-- Serializable 3 Approaches Strip -->
      <rect class="svg-blue-box" x="34" y="302" width="478" height="94" rx="9"/>
      <text class="svg-blue-ink" x="48" y="324" font-size="11.5" font-weight="700">实现真正「可串行化」的三种路径：</text>
      <text class="svg-text" x="48" y="345" font-size="10.6">1. <tspan font-weight="700">实际串行执行</tspan>（Redis / VoltDB）：单线程内存跑存储过程，零锁开销</text>
      <text class="svg-text" x="48" y="365" font-size="10.6">2. <tspan font-weight="700">两阶段锁定 2PL</tspan>：悲观锁（读阻塞写、写阻塞读），高并发易死锁抖动</text>
      <text class="svg-text" x="48" y="385" font-size="10.6">3. <tspan class="svg-blue-ink" font-weight="700">可串行化快照隔离 SSI</tspan>：乐观基于 MVCC，提交前检测过期前提并中止重试</text>

      <!-- RIGHT: 2PC Blocking Protocol -->
      <rect class="svg-card" x="546" y="18" width="356" height="394" rx="12"/>
      <text class="svg-amber-ink svg-mono" x="564" y="42" font-size="11" font-weight="700">DISTRIBUTED TX · 两阶段提交 (2PC)</text>
      <text class="svg-title" x="564" y="62" font-size="13">为何跨异构系统的 XA 2PC 危机四伏？</text>

      <!-- Actors -->
      <rect class="svg-amber-box" x="564" y="78" width="92" height="32" rx="6"/>
      <text class="svg-amber-ink" x="610" y="98" font-size="11" font-weight="700" text-anchor="middle">协调者</text>
      <rect class="svg-blue-box" x="678" y="78" width="92" height="32" rx="6"/>
      <text class="svg-blue-ink" x="724" y="98" font-size="11" font-weight="700" text-anchor="middle">DB 节点 A</text>
      <rect class="svg-teal-box" x="792" y="78" width="92" height="32" rx="6"/>
      <text class="svg-teal-ink" x="838" y="98" font-size="11" font-weight="700" text-anchor="middle">DB 节点 B</text>

      <!-- Lifelines -->
      <line class="svg-line-amber" x1="610" y1="110" x2="610" y2="334"/>
      <line class="svg-line-blue" x1="724" y1="110" x2="724" y2="334"/>
      <line class="svg-line-teal" x1="838" y1="110" x2="838" y2="334"/>

      <!-- Phase 1 -->
      <rect class="svg-card" x="558" y="116" width="76" height="18" rx="4"/>
      <text class="svg-blue-ink svg-mono" x="596" y="129" font-size="9.2" font-weight="700" text-anchor="middle">阶段 1: 准备</text>
      <line class="svg-line-blue" x1="612" y1="144" x2="720" y2="144" marker-end="url(#a-c8-b)"/>
      <line class="svg-line-teal" x1="612" y1="154" x2="834" y2="154" marker-end="url(#a-c8-t)"/>
      <rect class="svg-card" x="734" y="124" width="66" height="17" rx="4"/>
      <text class="svg-blue-ink svg-mono" x="767" y="136" font-size="9.2" font-weight="700" text-anchor="middle">Prepare?</text>

      <line class="svg-line-blue svg-line-dash" x1="720" y1="184" x2="614" y2="184" marker-end="url(#a-c8-b)"/>
      <line class="svg-line-teal svg-line-dash" x1="834" y1="194" x2="614" y2="194" marker-end="url(#a-c8-t)"/>
      <rect class="svg-card" x="688" y="162" width="176" height="18" rx="4"/>
      <text class="svg-emerald-ink" x="776" y="175" font-size="9.2" font-weight="700" text-anchor="middle">Vote YES（持锁不可反悔!）</text>

      <!-- Crash Point -->
      <rect class="svg-rose-box" x="560" y="208" width="104" height="44" rx="7"/>
      <text class="svg-rose-ink" x="612" y="227" font-size="10.8" font-weight="700" text-anchor="middle">💥 协调者宕机!</text>
      <text class="svg-rose-ink" x="612" y="243" font-size="9.2" text-anchor="middle">未发出 Commit</text>

      <!-- In-Doubt Blocked Box -->
      <rect class="svg-rose-box" x="684" y="208" width="198" height="62" rx="7"/>
      <text class="svg-rose-ink" x="783" y="228" font-size="10.8" font-weight="700" text-anchor="middle">🔒 节点 A / B 陷入「存疑」</text>
      <text class="svg-text" x="783" y="246" font-size="9.6" text-anchor="middle">既不敢提交也不敢回滚，</text>
      <text class="svg-text" x="783" y="261" font-size="9.6" text-anchor="middle">长期死锁行记录直至协调者复活!</text>

      <!-- Phase 2 (Normal) -->
      <rect class="svg-card" x="558" y="280" width="76" height="18" rx="4"/>
      <text class="svg-emerald-ink svg-mono" x="596" y="293" font-size="9.2" font-weight="700" text-anchor="middle">阶段 2: 提交</text>
      <line class="svg-line-blue" x1="612" y1="312" x2="720" y2="312" marker-end="url(#a-c8-b)"/>
      <line class="svg-line-teal" x1="612" y1="322" x2="834" y2="322" marker-end="url(#a-c8-t)"/>
      <rect class="svg-card" x="698" y="290" width="150" height="18" rx="4"/>
      <text class="svg-emerald-ink" x="773" y="303" font-size="9.2" font-weight="700" text-anchor="middle">Commit (必须无限重试)</text>

      <rect class="svg-subcard" x="562" y="346" width="322" height="50" rx="8"/>
      <text class="svg-title" x="574" y="366" font-size="10.5">工程建议：同构库内部 2PC 可用；跨异构系统</text>
      <text class="svg-teal-ink" x="574" y="384" font-size="10.5" font-weight="700">请用「异步事件日志 + 端到端幂等」替代 XA!</text>
    </svg>`;

  window.DDIA_DIAGRAMS.ch09 = `
    <svg viewBox="0 0 920 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="异步网络超时模糊性与 GC 停顿及 Fencing Token 防护时序图">
      ${arrowDefs("c9")}
      <rect class="svg-bg" x="0" y="0" width="920" height="440" rx="12"/>

      <!-- TOP PANEL: Why Timeout Is Ambiguous (6 Failure Points) -->
      <rect class="svg-card" x="18" y="18" width="884" height="148" rx="12"/>
      <text class="svg-amber-ink svg-mono" x="36" y="40" font-size="11" font-weight="700">ASYNCHRONOUS NETWORK · 一次「请求超时」背后 6 种无法区分的真相</text>

      <rect class="svg-blue-box" x="36" y="64" width="110" height="66" rx="8"/>
      <text class="svg-blue-ink" x="91" y="92" font-size="12" font-weight="700" text-anchor="middle">客户端</text>
      <text class="svg-rose-ink" x="91" y="112" font-size="10.2" text-anchor="middle">等待超时 ⏱</text>

      <!-- Request arrow -->
      <line class="svg-line-blue" x1="146" y1="80" x2="758" y2="80" marker-end="url(#a-c9-b)"/>
      <!-- Response arrow -->
      <line class="svg-line-amber svg-line-dash" x1="762" y1="116" x2="150" y2="116" marker-end="url(#a-c9-a)"/>

      <!-- 6 Failure Markers -->
      <rect class="svg-rose-box" x="196" y="62" width="132" height="28" rx="5"/>
      <text class="svg-rose-ink" x="262" y="80" font-size="10" font-weight="700" text-anchor="middle">① 请求丢包</text>

      <rect class="svg-rose-box" x="374" y="62" width="144" height="28" rx="5"/>
      <text class="svg-rose-ink" x="446" y="80" font-size="10" font-weight="700" text-anchor="middle">② 交换机队列堵死</text>

      <rect class="svg-rose-box" x="564" y="62" width="150" height="28" rx="5"/>
      <text class="svg-rose-ink" x="639" y="80" font-size="10" font-weight="700" text-anchor="middle">③ 节点死掉 / 跛行</text>

      <rect class="svg-amber-box" x="564" y="102" width="150" height="28" rx="5"/>
      <text class="svg-amber-ink" x="639" y="120" font-size="10" font-weight="700" text-anchor="middle">④ 执行后暂停 (GC)</text>

      <rect class="svg-amber-box" x="374" y="102" width="144" height="28" rx="5"/>
      <text class="svg-amber-ink" x="446" y="120" font-size="10" font-weight="700" text-anchor="middle">⑤ 响应在回程丢包</text>

      <rect class="svg-amber-box" x="196" y="102" width="132" height="28" rx="5"/>
      <text class="svg-amber-ink" x="262" y="120" font-size="10" font-weight="700" text-anchor="middle">⑥ 响应严重延迟</text>

      <rect class="svg-slate-box" x="762" y="64" width="122" height="66" rx="8"/>
      <text class="svg-title" x="823" y="92" font-size="12" text-anchor="middle">远程服务端</text>
      <text class="svg-muted" x="823" y="112" font-size="10" text-anchor="middle">到底执行了吗？</text>

      <text class="svg-muted" x="460" y="153" font-size="10.5" text-anchor="middle">结论：客户端只看超时永远无法得知对方是否已落盘，因此重试必须配合「幂等设计」；且日历时钟会因 NTP 跳变回拨，测超时只能用单调时钟。</text>

      <!-- BOTTOM PANEL: Classic DDIA GC Pause + Fencing Token Diagram -->
      <rect class="svg-card" x="18" y="182" width="884" height="240" rx="12"/>
      <text class="svg-emerald-ink svg-mono" x="36" y="205" font-size="11" font-weight="700">FENCING TOKEN · 如何防止「GC 停顿复活的旧持锁者」写坏共享存储？</text>

      <!-- Horizontal Timelines (Left -> Right Time Flow) -->
      <text class="svg-blue-ink" x="36" y="246" font-size="11.5" font-weight="700">Client 1</text>
      <text class="svg-amber-ink" x="36" y="294" font-size="11.5" font-weight="700">锁服务 (共识)</text>
      <text class="svg-teal-ink" x="36" y="342" font-size="11.5" font-weight="700">Client 2</text>
      <text class="svg-title" x="36" y="392" font-size="11.5">存储服务器</text>

      <line class="svg-line-blue" x1="128" y1="242" x2="882" y2="242"/>
      <line class="svg-line-amber" x1="128" y1="290" x2="882" y2="290"/>
      <line class="svg-line-teal" x1="128" y1="338" x2="882" y2="338"/>
      <line class="svg-line" x1="128" y1="388" x2="882" y2="388"/>

      <!-- Step 1: Client 1 gets Token 33 -->
      <line class="svg-line-blue" x1="168" y1="290" x2="195" y2="246" marker-end="url(#a-c9-b)"/>
      <rect class="svg-blue-box" x="148" y="218" width="124" height="24" rx="5"/>
      <text class="svg-blue-ink svg-mono" x="210" y="234" font-size="10" font-weight="700" text-anchor="middle">获得租约 Token=33</text>

      <!-- Step 2: Client 1 GC Pause! -->
      <rect class="svg-rose-box" x="292" y="224" width="290" height="36" rx="7"/>
      <text class="svg-rose-ink" x="437" y="240" font-size="10.8" font-weight="700" text-anchor="middle">⏸ Client 1 发生长时间 GC 停顿!</text>
      <text class="svg-muted" x="437" y="254" font-size="9.3" text-anchor="middle">期间租约早已过期，但 Client 1 浑然不知</text>

      <!-- Lease Expires on Lock Service -->
      <rect class="svg-amber-box" x="358" y="276" width="106" height="26" rx="5"/>
      <text class="svg-amber-ink" x="411" y="293" font-size="10" font-weight="700" text-anchor="middle">租约 #33 过期</text>

      <!-- Step 3: Client 2 gets Token 34 and writes -->
      <line class="svg-line-teal" x1="484" y1="292" x2="508" y2="334" marker-end="url(#a-c9-t)"/>
      <rect class="svg-teal-box" x="488" y="324" width="126" height="26" rx="5"/>
      <text class="svg-teal-ink svg-mono" x="551" y="341" font-size="10" font-weight="700" text-anchor="middle">获得租约 Token=34</text>

      <line class="svg-line-teal" x1="590" y1="350" x2="620" y2="384" marker-end="url(#a-c9-t)"/>
      <rect class="svg-emerald-box" x="564" y="374" width="136" height="30" rx="6"/>
      <text class="svg-emerald-ink svg-mono" x="632" y="393" font-size="10" font-weight="700" text-anchor="middle">✓ 写入成功 (max=34)</text>

      <!-- Step 4: Client 1 wakes up and writes with stale Token 33 -> REJECTED! -->
      <line class="svg-line-rose" x1="650" y1="244" x2="742" y2="368" marker-end="url(#a-c9-r)"/>
      <rect class="svg-card" x="700" y="254" width="166" height="24" rx="5"/>
      <text class="svg-rose-ink svg-mono" x="783" y="270" font-size="9.8" font-weight="700" text-anchor="middle">苏醒后携 Token=33 写入!</text>

      <rect class="svg-rose-box" x="720" y="370" width="166" height="36" rx="6"/>
      <text class="svg-rose-ink" x="803" y="386" font-size="10.2" font-weight="700" text-anchor="middle">🛡 存储拦截拒绝!</text>
      <text class="svg-rose-ink svg-mono" x="803" y="400" font-size="9.5" text-anchor="middle">33 &lt; 已见最大 34</text>
    </svg>`;
})();

/* ==================== CH 10 & CH 11 ==================== */
(function () {
  var arrowDefs = window.DDIA_ARROW_DEFS;

  window.DDIA_DIAGRAMS.ch10 = `
    <svg viewBox="0 0 920 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="线性一致性实时序模型与 Raft 共识多数派架构图">
      ${arrowDefs("c10")}
      <rect class="svg-bg" x="0" y="0" width="920" height="420" rx="12"/>

      <!-- LEFT PANEL: Linearizability Timeline -->
      <rect class="svg-card" x="18" y="18" width="434" height="384" rx="12"/>
      <text class="svg-blue-ink svg-mono" x="36" y="42" font-size="11" font-weight="700">LINEARIZABILITY · 单一副本幻觉（实时序）</text>
      <text class="svg-title" x="36" y="63" font-size="13">一旦新值生效，任何后续读绝不能回退旧值</text>

      <!-- Timeline axis -->
      <line class="svg-line" x1="36" y1="242" x2="432" y2="242" marker-end="url(#a-c10-s)"/>
      <text class="svg-muted" x="430" y="258" font-size="10" text-anchor="end">物理时间 →</text>

      <!-- Linearization Point dashed line drawn behind Reader A box -->
      <line stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4 3" x1="186" y1="112" x2="186" y2="242"/>

      <!-- Write interval -->
      <text class="svg-blue-ink" x="36" y="102" font-size="10.8" font-weight="700">写进程 W</text>
      <rect class="svg-blue-box" x="116" y="84" width="126" height="28" rx="6"/>
      <text class="svg-blue-ink svg-mono" x="179" y="102" font-size="10.2" font-weight="700" text-anchor="middle">write(x = 1)</text>
      <circle fill="#DC2626" cx="186" cy="112" r="4.5"/>

      <!-- Reader A (sees 1) -->
      <text class="svg-emerald-ink" x="36" y="152" font-size="10.8" font-weight="700">读进程 A</text>
      <rect class="svg-emerald-box" x="166" y="134" width="102" height="28" rx="6"/>
      <text class="svg-emerald-ink svg-mono" x="217" y="152" font-size="10.2" font-weight="700" text-anchor="middle">read(x) → 1</text>

      <!-- Reader B (starts after A finishes -> MUST see 1!) -->
      <text class="svg-teal-ink" x="36" y="202" font-size="10.8" font-weight="700">读进程 B</text>
      <rect class="svg-teal-box" x="282" y="184" width="136" height="28" rx="6"/>
      <text class="svg-teal-ink svg-mono" x="350" y="202" font-size="10.2" font-weight="700" text-anchor="middle">read(x) → 必须为 1!</text>
      <line class="svg-line-teal svg-line-dash" x1="268" y1="162" x2="282" y2="184"/>

      <!-- Linearization Point label cleanly positioned below timeline axis -->
      <text class="svg-rose-ink" x="186" y="259" font-size="9.8" font-weight="700" text-anchor="middle">▲ 生效瞬间点</text>

      <!-- Bottom Comparison Box -->
      <rect class="svg-subcard" x="34" y="274" width="402" height="110" rx="9"/>
      <text class="svg-title" x="48" y="296" font-size="11.5">时钟与序的层级对比（从弱到强）：</text>
      <text class="svg-text" x="48" y="317" font-size="10.5">• <tspan font-weight="700">物理时钟 ID (Snowflake)</tspan>：受时钟漂移影响，可能乱序</text>
      <text class="svg-text" x="48" y="337" font-size="10.5">• <tspan class="svg-amber-ink" font-weight="700">逻辑时钟 (Lamport / HLC)</tspan>：保因果序，但不保跨节点实时序</text>
      <text class="svg-text" x="48" y="357" font-size="10.5">• <tspan class="svg-blue-ink" font-weight="700">线性一致 (Linearizable)</tspan>：严格实时全序，但须付多数派网络延迟</text>
      <text class="svg-muted" x="48" y="375" font-size="9.8">注：线性一致 + 事务可串行化 = 严格可串行化（如 Spanner）</text>

      <!-- RIGHT PANEL: Consensus Quorum & Equivalence -->
      <rect class="svg-card" x="468" y="18" width="434" height="384" rx="12"/>
      <text class="svg-amber-ink svg-mono" x="486" y="42" font-size="11" font-weight="700">CONSENSUS · 共识算法（Raft / Paxos）与协调服务</text>
      <text class="svg-title" x="486" y="63" font-size="13">5 节点集群的多数派容错（3/5 确认即可抗 2 节点故障）</text>

      <!-- Quorum Boundary -->
      <rect class="svg-emerald-box" x="486" y="78" width="246" height="148" rx="11" stroke-dasharray="5 3"/>
      <text class="svg-emerald-ink" x="609" y="98" font-size="10.5" font-weight="700" text-anchor="middle">✓ 多数派法定人数 (3/5) · 永不脑裂</text>

      <rect class="svg-blue-box" x="554" y="108" width="110" height="38" rx="7"/>
      <text class="svg-blue-ink" x="609" y="126" font-size="11" font-weight="700" text-anchor="middle">Leader (任期 T5)</text>
      <text class="svg-muted" x="609" y="140" font-size="9.2" text-anchor="middle">全序复制日志</text>

      <line class="svg-line-blue" x1="584" y1="146" x2="546" y2="174" marker-end="url(#a-c10-b)"/>
      <line class="svg-line-blue" x1="634" y1="146" x2="672" y2="174" marker-end="url(#a-c10-b)"/>

      <rect class="svg-card" x="500" y="176" width="96" height="36" rx="6"/>
      <text class="svg-title" x="548" y="198" font-size="10.5" text-anchor="middle">Follower 2 ✓</text>
      <rect class="svg-card" x="622" y="176" width="96" height="36" rx="6"/>
      <text class="svg-title" x="670" y="198" font-size="10.5" text-anchor="middle">Follower 3 ✓</text>

      <!-- Partition Wall -->
      <line stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4" x1="748" y1="80" x2="748" y2="226"/>
      <text class="svg-rose-ink" x="748" y="241" font-size="9.5" font-weight="700" text-anchor="middle">网络分区</text>

      <!-- Minority Partition -->
      <rect class="svg-rose-box" x="764" y="96" width="122" height="50" rx="7"/>
      <text class="svg-rose-ink" x="825" y="118" font-size="10.5" font-weight="700" text-anchor="middle">旧 Leader (T4)</text>
      <text class="svg-muted" x="825" y="136" font-size="9.2" text-anchor="middle">凑不够多数 → 退位</text>

      <rect class="svg-rose-box" x="764" y="160" width="122" height="46" rx="7"/>
      <text class="svg-rose-ink" x="825" y="180" font-size="10.5" font-weight="700" text-anchor="middle">Node 5 (宕机)</text>
      <text class="svg-muted" x="825" y="196" font-size="9.2" text-anchor="middle">恢复后自动追日志</text>

      <!-- Consensus Equivalence & Coordination Services -->
      <rect class="svg-amber-box" x="486" y="256" width="400" height="128" rx="10"/>
      <text class="svg-amber-ink" x="502" y="278" font-size="11.5" font-weight="700">在理论上与「共识」完全等价的四大问题：</text>
      <rect class="svg-card" x="502" y="290" width="178" height="28" rx="5"/>
      <text class="svg-title" x="591" y="308" font-size="10.5" text-anchor="middle">① 全序广播 (Total Order)</text>
      <rect class="svg-card" x="692" y="290" width="178" height="28" rx="5"/>
      <text class="svg-title" x="781" y="308" font-size="10.5" text-anchor="middle">② 自动安全选主与防脑裂</text>
      <rect class="svg-card" x="502" y="326" width="178" height="28" rx="5"/>
      <text class="svg-title" x="591" y="344" font-size="10.5" text-anchor="middle">③ 线性一致 CAS / 唯一约束</text>
      <rect class="svg-card" x="692" y="326" width="178" height="28" rx="5"/>
      <text class="svg-title" x="781" y="344" font-size="10.5" text-anchor="middle">④ 线性一致全局发号器</text>
      <text class="svg-emerald-ink" x="686" y="374" font-size="10.5" font-weight="700" text-anchor="middle">实践：直接托管给 ZooKeeper / etcd 协调服务，切勿手写!</text>
    </svg>`;

  window.DDIA_DIAGRAMS.ch11 = `
    <svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="现代分布式批处理分层架构与 Shuffle 数据流管道图">
      ${arrowDefs("c11")}
      <rect class="svg-bg" x="0" y="0" width="920" height="410" rx="12"/>

      <!-- Top Orchestration Strip -->
      <rect class="svg-indigo-box" x="20" y="18" width="880" height="58" rx="10"/>
      <text class="svg-indigo-ink svg-mono" x="38" y="40" font-size="10.5" font-weight="700">ORCHESTRATION LAYER · 编排与调度层</text>
      <text class="svg-text" x="38" y="61" font-size="11.2">工作流编排器（Airflow / Dagster 管理多作业依赖 DAG）+ 集群作业调度器（Kubernetes / YARN 弹性分配算力与失败重试）</text>

      <!-- Arrows down from Orchestration -->
      <line class="svg-line" x1="210" y1="76" x2="210" y2="100" marker-end="url(#a-c11-s)"/>
      <line class="svg-line" x1="470" y1="76" x2="470" y2="100" marker-end="url(#a-c11-s)"/>
      <line class="svg-line" x1="720" y1="76" x2="720" y2="100" marker-end="url(#a-c11-s)"/>

      <!-- Main Pipeline Flow -->
      <!-- Stage 1: Immutable Bounded Input -->
      <rect class="svg-blue-box" x="20" y="104" width="184" height="196" rx="11"/>
      <text class="svg-blue-ink svg-mono" x="34" y="126" font-size="10.2" font-weight="700">1 · STORAGE LAYER</text>
      <text class="svg-title" x="34" y="146" font-size="13">不可变有界输入</text>
      <rect class="svg-card" x="34" y="160" width="156" height="42" rx="6"/>
      <text class="svg-title" x="112" y="179" font-size="11" text-anchor="middle">云对象存储 (S3/GCS)</text>
      <text class="svg-muted" x="112" y="194" font-size="9.5" text-anchor="middle">或 HDFS 分布式文件块</text>
      <rect class="svg-subcard" x="34" y="212" width="156" height="74" rx="6"/>
      <text class="svg-emerald-ink" x="44" y="232" font-size="10.5" font-weight="700">✓ 绝不原地修改输入</text>
      <text class="svg-text" x="44" y="251" font-size="10">出错只需改代码重跑，</text>
      <text class="svg-text" x="44" y="268" font-size="10">零副作用、天然容错！</text>

      <line class="svg-line-blue" x1="204" y1="202" x2="226" y2="202" marker-end="url(#a-c11-b)"/>

      <!-- Stage 2: Compute Layer (Dataflow Engine + Shuffle) -->
      <rect class="svg-teal-box" x="230" y="104" width="456" height="196" rx="11"/>
      <text class="svg-teal-ink svg-mono" x="246" y="126" font-size="10.2" font-weight="700">2 · COMPUTE LAYER · 数据流引擎（Spark / Flink / SQL 优化器）</text>

      <!-- Map / Filter Operators -->
      <rect class="svg-card" x="246" y="142" width="112" height="42" rx="6"/>
      <text class="svg-title" x="302" y="160" font-size="11" text-anchor="middle">Map / Filter 1</text>
      <text class="svg-muted" x="302" y="175" font-size="9.2" text-anchor="middle">谓词下推 + 预聚合</text>

      <rect class="svg-card" x="246" y="196" width="112" height="42" rx="6"/>
      <text class="svg-title" x="302" y="214" font-size="11" text-anchor="middle">Map / Filter 2</text>
      <text class="svg-muted" x="302" y="229" font-size="9.2" text-anchor="middle">列裁剪减 I/O</text>

      <rect class="svg-card" x="246" y="250" width="112" height="36" rx="6"/>
      <text class="svg-title" x="302" y="272" font-size="10.8" text-anchor="middle">Map / Filter N</text>

      <!-- Shuffle Network Cross-Bar -->
      <rect class="svg-amber-box" x="384" y="146" width="128" height="136" rx="9"/>
      <text class="svg-amber-ink svg-mono" x="448" y="170" font-size="11" font-weight="700" text-anchor="middle">SHUFFLE 混洗</text>
      <text class="svg-title" x="448" y="192" font-size="11" text-anchor="middle">按 Key 分区排序</text>
      <text class="svg-text" x="448" y="212" font-size="9.8" text-anchor="middle">跨节点网络搬运</text>
      <text class="svg-rose-ink" x="448" y="238" font-size="9.8" font-weight="700" text-anchor="middle">⚠ 最大性能瓶颈!</text>
      <text class="svg-muted" x="448" y="258" font-size="9.2" text-anchor="middle">小表用广播连接规避</text>
      <text class="svg-muted" x="448" y="272" font-size="9.2" text-anchor="middle">热点倾斜加盐打散</text>

      <!-- Crossing Lines -->
      <line class="svg-line-teal" x1="358" y1="163" x2="382" y2="178" marker-end="url(#a-c11-t)"/>
      <line class="svg-line-teal" x1="358" y1="217" x2="382" y2="217" marker-end="url(#a-c11-t)"/>
      <line class="svg-line-teal" x1="358" y1="268" x2="382" y2="252" marker-end="url(#a-c11-t)"/>

      <line class="svg-line-amber" x1="512" y1="184" x2="540" y2="174" marker-end="url(#a-c11-a)"/>
      <line class="svg-line-amber" x1="512" y1="240" x2="540" y2="246" marker-end="url(#a-c11-a)"/>

      <!-- Reduce / Join Operators -->
      <rect class="svg-card" x="544" y="148" width="126" height="54" rx="6"/>
      <text class="svg-title" x="607" y="170" font-size="11.2" text-anchor="middle">Reduce / Join 1</text>
      <text class="svg-muted" x="607" y="188" font-size="9.5" text-anchor="middle">内存 DAG 流水线</text>

      <rect class="svg-card" x="544" y="218" width="126" height="54" rx="6"/>
      <text class="svg-title" x="607" y="240" font-size="11.2" text-anchor="middle">Reduce / Join 2</text>
      <text class="svg-muted" x="607" y="258" font-size="9.5" text-anchor="middle">声明式 SQL / DataFrame</text>

      <line class="svg-line-teal" x1="686" y1="202" x2="708" y2="202" marker-end="url(#a-c11-t)"/>

      <!-- Stage 3: Derived Batch Outputs -->
      <rect class="svg-emerald-box" x="712" y="104" width="188" height="196" rx="11"/>
      <text class="svg-emerald-ink svg-mono" x="726" y="126" font-size="10.2" font-weight="700">3 · BATCH OUTPUTS</text>
      <text class="svg-title" x="726" y="146" font-size="13">四大核心衍生用例</text>

      <rect class="svg-card" x="726" y="158" width="160" height="28" rx="5"/>
      <text class="svg-title" x="806" y="176" font-size="10.5" text-anchor="middle">① ETL 清洗转换管道</text>
      <rect class="svg-card" x="726" y="192" width="160" height="28" rx="5"/>
      <text class="svg-title" x="806" y="210" font-size="10.5" text-anchor="middle">② BI 预聚合与即席分析</text>
      <rect class="svg-card" x="726" y="226" width="160" height="28" rx="5"/>
      <text class="svg-title" x="806" y="244" font-size="10.5" text-anchor="middle">③ ML/AI 海量训练数据集</text>
      <rect class="svg-card" x="726" y="260" width="160" height="28" rx="5"/>
      <text class="svg-title" x="806" y="278" font-size="10.5" text-anchor="middle">④ 离线构建索引/KV 快照</text>

      <!-- Bottom Takeaway Strip -->
      <rect class="svg-card" x="20" y="318" width="880" height="74" rx="10"/>
      <text class="svg-title" x="38" y="342" font-size="12">为什么数据流引擎取代了老式 MapReduce？</text>
      <text class="svg-text" x="38" y="364" font-size="11">• MapReduce 每做一步都要把中间结果完整刷回分布式磁盘，造成巨额 I/O 浪费；Spark / Flink 将全流程抽象为 DAG，算子间内存流水线衔接。</text>
      <text class="svg-teal-ink" x="38" y="382" font-size="10.8" font-weight="700">• 向在线服务交付批处理结果时，切忌逐行打爆生产 OLTP 数据库——应离线构建好只读快照文件后原子切换上线！</text>
    </svg>`;
})();

/* ==================== CH 12 & CH 13 ==================== */
(function () {
  var arrowDefs = window.DDIA_ARROW_DEFS;

  window.DDIA_DIAGRAMS.ch12 = `
    <svg viewBox="0 0 920 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日志型消息代理 Kafka、CDC 变更捕获与事件时间窗口流处理架构图">
      ${arrowDefs("c12")}
      <rect class="svg-bg" x="0" y="0" width="920" height="420" rx="12"/>

      <!-- LEFT: Producers & CDC -->
      <rect class="svg-blue-box" x="18" y="18" width="174" height="232" rx="11"/>
      <text class="svg-blue-ink svg-mono" x="32" y="40" font-size="10.2" font-weight="700">1 · EVENT SOURCES</text>
      <text class="svg-title" x="32" y="60" font-size="13">无界事件源与 CDC</text>

      <rect class="svg-card" x="32" y="74" width="146" height="58" rx="7"/>
      <text class="svg-title" x="105" y="96" font-size="11.5" text-anchor="middle">OLTP 主数据库</text>
      <text class="svg-blue-ink" x="105" y="114" font-size="10" font-weight="700" text-anchor="middle">WAL → CDC 捕获变更</text>

      <rect class="svg-card" x="32" y="144" width="146" height="44" rx="7"/>
      <text class="svg-title" x="105" y="164" font-size="11" text-anchor="middle">用户点击 / IoT 传感</text>
      <text class="svg-muted" x="105" y="180" font-size="9.5" text-anchor="middle">持续产生永不终结</text>

      <rect class="svg-rose-box" x="32" y="198" width="146" height="40" rx="6"/>
      <text class="svg-rose-ink" x="105" y="216" font-size="10" font-weight="700" text-anchor="middle">✗ 废除脆弱应用层双写</text>
      <text class="svg-muted" x="105" y="231" font-size="9.2" text-anchor="middle">用单源变更流保序同步</text>

      <line class="svg-line-blue" x1="192" y1="134" x2="218" y2="134" marker-end="url(#a-c12-b)"/>

      <!-- MIDDLE: Log-Based Message Broker (Kafka) -->
      <rect class="svg-teal-box" x="222" y="18" width="286" height="232" rx="11"/>
      <text class="svg-teal-ink svg-mono" x="238" y="40" font-size="10.2" font-weight="700">2 · LOG-BASED BROKER (KAFKA)</text>
      <text class="svg-title" x="238" y="60" font-size="13">分区仅追加日志（支持历史重播）</text>

      <!-- Partition 0 -->
      <text class="svg-muted svg-mono" x="238" y="84" font-size="9.5">Partition 0 (保序)</text>
      <rect class="svg-card" x="238" y="90" width="44" height="26" rx="4"/><text class="svg-title svg-mono" x="260" y="107" font-size="9.5" text-anchor="middle">#101</text>
      <rect class="svg-card" x="286" y="90" width="44" height="26" rx="4"/><text class="svg-title svg-mono" x="308" y="107" font-size="9.5" text-anchor="middle">#102</text>
      <rect class="svg-card" x="334" y="90" width="44" height="26" rx="4"/><text class="svg-title svg-mono" x="356" y="107" font-size="9.5" text-anchor="middle">#103</text>
      <rect class="svg-emerald-box" x="382" y="90" width="44" height="26" rx="4"/><text class="svg-emerald-ink svg-mono" x="404" y="107" font-size="9.5" font-weight="700" text-anchor="middle">#104</text>
      <rect class="svg-blue-box" x="430" y="90" width="64" height="26" rx="4"/><text class="svg-blue-ink svg-mono" x="462" y="107" font-size="9.2" text-anchor="middle">追加 →</text>

      <!-- Partition 1 -->
      <text class="svg-muted svg-mono" x="238" y="138" font-size="9.5">Partition 1 (日志压实: 保留每 Key 最新值)</text>
      <rect class="svg-card" x="238" y="144" width="44" height="26" rx="4"/><text class="svg-title svg-mono" x="260" y="161" font-size="9.5" text-anchor="middle">#201</text>
      <rect class="svg-card" x="286" y="144" width="44" height="26" rx="4"/><text class="svg-title svg-mono" x="308" y="161" font-size="9.5" text-anchor="middle">#202</text>
      <rect class="svg-amber-box" x="334" y="144" width="44" height="26" rx="4"/><text class="svg-amber-ink svg-mono" x="356" y="161" font-size="9.5" font-weight="700" text-anchor="middle">#203</text>
      <rect class="svg-card" x="382" y="144" width="44" height="26" rx="4"/><text class="svg-title svg-mono" x="404" y="161" font-size="9.5" text-anchor="middle">#204</text>
      <rect class="svg-blue-box" x="430" y="144" width="64" height="26" rx="4"/><text class="svg-blue-ink svg-mono" x="462" y="161" font-size="9.2" text-anchor="middle">追加 →</text>

      <!-- Offset Pointer -->
      <text class="svg-emerald-ink" x="238" y="196" font-size="10.5" font-weight="700">✓ 消费不删消息，仅推进 Consumer Offset</text>
      <text class="svg-text" x="238" y="216" font-size="10.2">• 多组消费者互不干扰独立订阅</text>
      <text class="svg-text" x="238" y="234" font-size="10.2">• 随时重置 Offset 从头重放重建新视图</text>

      <line class="svg-line-teal" x1="508" y1="134" x2="534" y2="134" marker-end="url(#a-c12-t)"/>

      <!-- RIGHT: Stream Processor + State + Exactly-Once -->
      <rect class="svg-indigo-box" x="538" y="18" width="364" height="232" rx="11"/>
      <text class="svg-indigo-ink svg-mono" x="554" y="40" font-size="10.2" font-weight="700">3 · STREAM PROCESSOR (FLINK / KAFKA STREAMS)</text>
      <text class="svg-title" x="554" y="60" font-size="13">有状态流计算、流连接与恰好一次容错</text>

      <rect class="svg-card" x="554" y="74" width="158" height="74" rx="7"/>
      <text class="svg-indigo-ink" x="633" y="94" font-size="11" font-weight="700" text-anchor="middle">三类核心流连接</text>
      <text class="svg-text" x="564" y="112" font-size="9.8">• 流-流：窗口内关联行为</text>
      <text class="svg-text" x="564" y="127" font-size="9.8">• 流-表：本地表极速扩维</text>
      <text class="svg-text" x="564" y="142" font-size="9.8">• 表-表：维护物化视图流</text>

      <rect class="svg-card" x="726" y="74" width="160" height="74" rx="7"/>
      <text class="svg-teal-ink" x="806" y="94" font-size="11" font-weight="700" text-anchor="middle">本地内嵌状态存储</text>
      <text class="svg-muted" x="806" y="113" font-size="9.6" text-anchor="middle">RocksDB 存维度快照</text>
      <text class="svg-emerald-ink" x="806" y="132" font-size="9.6" font-weight="700" text-anchor="middle">定期 Checkpoint 持久化</text>

      <rect class="svg-emerald-box" x="554" y="162" width="332" height="74" rx="8"/>
      <text class="svg-emerald-ink" x="720" y="183" font-size="11.2" font-weight="700" text-anchor="middle">「恰好一次（Exactly-Once）」实现公式</text>
      <text class="svg-text" x="720" y="203" font-size="10.4" text-anchor="middle">分布式原子检查点（偏移量 + 算子状态同步快照）</text>
      <text class="svg-text" x="720" y="222" font-size="10.4" text-anchor="middle">+ 下游输出幂等写入 / 事务提交 → 崩溃恢复零重零漏</text>

      <!-- BOTTOM PANEL: Event Time vs Processing Time -->
      <rect class="svg-card" x="18" y="266" width="884" height="136" rx="12"/>
      <text class="svg-amber-ink svg-mono" x="36" y="290" font-size="11" font-weight="700">REASONING ABOUT TIME · 为什么实时统计必须区分「事件时间」与「处理时间」？</text>

      <!-- Time axis -->
      <line class="svg-line" x1="56" y1="354" x2="862" y2="354" marker-end="url(#a-c12-s)"/>
      <text class="svg-muted" x="860" y="372" font-size="10" text-anchor="end">时间轴 →</text>

      <!-- Windows -->
      <rect class="svg-blue-box" x="84" y="310" width="180" height="40" rx="6"/>
      <text class="svg-blue-ink" x="174" y="328" font-size="10.8" font-weight="700" text-anchor="middle">窗口 10:00 – 10:05</text>
      <text class="svg-muted" x="174" y="343" font-size="9.3" text-anchor="middle">事件时间发生于此</text>

      <rect class="svg-teal-box" x="284" y="310" width="180" height="40" rx="6"/>
      <text class="svg-teal-ink" x="374" y="328" font-size="10.8" font-weight="700" text-anchor="middle">窗口 10:05 – 10:10</text>
      <text class="svg-muted" x="374" y="343" font-size="9.3" text-anchor="middle">正常事件持续到达</text>

      <!-- Watermark line -->
      <line stroke="#D97706" stroke-width="2" stroke-dasharray="4 3" x1="494" y1="304" x2="494" y2="366"/>
      <text class="svg-amber-ink" x="494" y="384" font-size="10" font-weight="700" text-anchor="middle">水位线 Watermark</text>

      <!-- Late Event Arc -->
      <path class="svg-line-rose svg-line-dash" d="M 218 310 Q 380 282 560 318" marker-end="url(#a-c12-r)"/>
      <rect class="svg-rose-box" x="546" y="308" width="320" height="42" rx="7"/>
      <text class="svg-rose-ink" x="706" y="326" font-size="10.6" font-weight="700" text-anchor="middle">📱 手机进隧道离线：10:03 事件 10:12 才送达!</text>
      <text class="svg-text" x="706" y="343" font-size="9.6" text-anchor="middle">按「事件时间」归回 10:00 窗发修正值，防虚假流量尖峰</text>
    </svg>`;

  window.DDIA_DIAGRAMS.ch13 = `
    <svg viewBox="0 0 920 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分拆数据库 Unbundling 端到端数据流架构与完整性及时性解耦图">
      ${arrowDefs("c13")}
      <rect class="svg-bg" x="0" y="0" width="920" height="430" rx="12"/>

      <!-- TOP ARCHITECTURE: Unbundling Databases End-to-End Dataflow -->
      <rect class="svg-card" x="18" y="18" width="884" height="252" rx="12"/>
      <text class="svg-teal-ink svg-mono" x="36" y="41" font-size="11" font-weight="700">UNBUNDLING DATABASES · 将异构专用工具用「不可变事件流」编织成统一应用</text>

      <!-- Step 1: Client Write with End-to-End Request ID -->
      <rect class="svg-blue-box" x="36" y="88" width="136" height="106" rx="10"/>
      <text class="svg-blue-ink" x="104" y="114" font-size="12" font-weight="700" text-anchor="middle">用户操作写入</text>
      <rect class="svg-card" x="48" y="128" width="112" height="30" rx="5"/>
      <text class="svg-blue-ink svg-mono" x="104" y="147" font-size="9.5" font-weight="700" text-anchor="middle">req_id = UUID</text>
      <text class="svg-muted" x="104" y="177" font-size="9.5" text-anchor="middle">端到端幂等唯一标识</text>

      <line class="svg-line-blue" x1="172" y1="141" x2="206" y2="141" marker-end="url(#a-c13-b)"/>

      <!-- Step 2: Single System of Record (Event Log) -->
      <rect class="svg-emerald-box" x="210" y="66" width="170" height="150" rx="10"/>
      <text class="svg-emerald-ink svg-mono" x="295" y="90" font-size="10.2" font-weight="700" text-anchor="middle">SYSTEM OF RECORD</text>
      <text class="svg-title" x="295" y="111" font-size="13" text-anchor="middle">唯一权威事件日志</text>
      <rect class="svg-card" x="226" y="124" width="138" height="24" rx="4"/>
      <text class="svg-mono svg-text" x="295" y="140" font-size="9.5" text-anchor="middle">[E1] → [E2] → [E3]</text>
      <text class="svg-text" x="295" y="168" font-size="10" text-anchor="middle">顺序持久化 · 按 req_id 去重</text>
      <text class="svg-emerald-ink" x="295" y="187" font-size="10" font-weight="700" text-anchor="middle">全部衍生视图的单一真源</text>
      <text class="svg-muted" x="295" y="204" font-size="9.2" text-anchor="middle">批流统一：可随时全量重放</text>

      <!-- Fan-out Async Stream Processors -->
      <path class="svg-line-teal" d="M 380 104 L 444 78" marker-end="url(#a-c13-t)"/>
      <path class="svg-line-teal" d="M 380 128 L 444 122" marker-end="url(#a-c13-t)"/>
      <path class="svg-line-teal" d="M 380 152 L 444 166" marker-end="url(#a-c13-t)"/>
      <path class="svg-line-teal" d="M 380 176 L 444 210" marker-end="url(#a-c13-t)"/>
      <text class="svg-teal-ink" x="412" y="236" font-size="9.8" font-weight="700" text-anchor="middle">异步松耦合</text>

      <!-- Step 3: Specialized Derived Systems -->
      <rect class="svg-teal-box" x="450" y="60" width="214" height="36" rx="7"/>
      <text class="svg-teal-ink" x="557" y="82" font-size="11" font-weight="700" text-anchor="middle">🔍 全文搜索索引（Elasticsearch）</text>

      <rect class="svg-teal-box" x="450" y="104" width="214" height="36" rx="7"/>
      <text class="svg-teal-ink" x="557" y="126" font-size="11" font-weight="700" text-anchor="middle">⚡ 读优化物化视图 / Redis 缓存</text>

      <rect class="svg-teal-box" x="450" y="148" width="214" height="36" rx="7"/>
      <text class="svg-teal-ink" x="557" y="170" font-size="11" font-weight="700" text-anchor="middle">📊 数据湖仓 &amp; ML 特征视图</text>

      <rect class="svg-indigo-box" x="450" y="192" width="214" height="36" rx="7"/>
      <text class="svg-indigo-ink" x="557" y="214" font-size="11" font-weight="700" text-anchor="middle">🆕 新版本影子视图（灰度重放）</text>

      <!-- Step 4: Reactive Client UI -->
      <path class="svg-line-teal" d="M 664 122 L 710 132" marker-end="url(#a-c13-t)"/>
      <path class="svg-line-blue" d="M 664 78 L 710 112" marker-end="url(#a-c13-b)"/>

      <rect class="svg-blue-box" x="714" y="82" width="168" height="122" rx="10"/>
      <text class="svg-blue-ink" x="798" y="108" font-size="12" font-weight="700" text-anchor="middle">响应式终端 UI</text>
      <text class="svg-text" x="798" y="130" font-size="10.2" text-anchor="middle">主动订阅状态变更流</text>
      <text class="svg-text" x="798" y="148" font-size="10.2" text-anchor="middle">页面实时动态刷新</text>
      <text class="svg-emerald-ink" x="798" y="170" font-size="10.2" font-weight="700" text-anchor="middle">支持本地缓存离线工作</text>
      <text class="svg-muted" x="798" y="190" font-size="9.5" text-anchor="middle">数据流直达最终用户</text>

      <text class="svg-muted" x="460" y="256" font-size="10.5" text-anchor="middle">核心收益：任意下游视图故障不拖垮上游写入；升级 Schema/索引只需拉起新消费组回放日志并平滑切流！</text>

      <!-- BOTTOM: Correctness Pillars (Integrity vs Timeliness + Auditing) -->
      <rect class="svg-amber-box" x="18" y="288" width="284" height="124" rx="11"/>
      <text class="svg-amber-ink svg-mono" x="34" y="309" font-size="10.5" font-weight="700">PILLAR 1 · 拆分及时性与完整性</text>
      <text class="svg-title" x="34" y="329" font-size="12.5">Integrity ≫ Timeliness</text>
      <text class="svg-text" x="34" y="349" font-size="10.6">• <tspan class="svg-rose-ink" font-weight="700">完整性（不丢不错）</tspan>：神圣不可违背</text>
      <text class="svg-text" x="34" y="368" font-size="10.6">• <tspan class="svg-teal-ink" font-weight="700">及时性（立刻可见）</tspan>：常可异步妥协</text>
      <text class="svg-muted" x="34" y="388" font-size="10">异步检查约束 + 偶发冲突致歉补偿</text>

      <rect class="svg-blue-box" x="318" y="288" width="284" height="124" rx="11"/>
      <text class="svg-blue-ink svg-mono" x="334" y="310" font-size="10.5" font-weight="700">PILLAR 2 · 数据库端到端原则</text>
      <text class="svg-title" x="334" y="331" font-size="12.5">全链路防重必须穿透终端</text>
      <text class="svg-text" x="334" y="352" font-size="10.6">TCP / Kafka / DB 各层的防重互不相通，</text>
      <text class="svg-text" x="334" y="371" font-size="10.6">唯有从前端生成唯一 <tspan class="svg-mono">Request ID</tspan> 贯穿至</text>
      <text class="svg-text" x="334" y="390" font-size="10.6">最终账本去重表，才彻底防重复扣款。</text>

      <rect class="svg-emerald-box" x="618" y="288" width="284" height="124" rx="11"/>
      <text class="svg-emerald-ink svg-mono" x="634" y="310" font-size="10.5" font-weight="700">PILLAR 3 · 信任但验证（审计）</text>
      <text class="svg-title" x="634" y="331" font-size="12.5">端到端自动核对与防篡改</text>
      <text class="svg-text" x="634" y="352" font-size="10.6">硬件静默位翻转与代码 Bug 终会发生；</text>
      <text class="svg-text" x="634" y="371" font-size="10.6">建立独立定期对账、校验和与不可变</text>
      <text class="svg-text" x="634" y="390" font-size="10.6">加密审计日志，主动揪出隐蔽损坏。</text>
    </svg>`;
})();

/* ==================== CH 14: DOING THE RIGHT THING ==================== */
(function () {
  var arrowDefs = window.DDIA_ARROW_DEFS;

  window.DDIA_DIAGRAMS.ch14 = `
    <svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="算法偏见反馈循环与隐私伦理数据工程对比图">
      ${arrowDefs("c14")}
      <rect class="svg-bg" x="0" y="0" width="920" height="410" rx="12"/>

      <!-- LEFT PANEL: Self-Reinforcing Algorithmic Feedback Loop -->
      <rect class="svg-card" x="18" y="18" width="440" height="374" rx="12"/>
      <text class="svg-rose-ink svg-mono" x="36" y="42" font-size="11" font-weight="700">PREDICTIVE ANALYTICS · 自我强化的算法偏见死循环</text>
      <text class="svg-title" x="36" y="63" font-size="13">算法不仅预测未来，更在悄悄制造被扭曲的未来</text>

      <!-- 4 Cycle Nodes arranged cleanly in a wide diamond with roomy center -->
      <rect class="svg-amber-box" x="128" y="84" width="220" height="54" rx="9"/>
      <text class="svg-amber-ink" x="238" y="106" font-size="11.5" font-weight="700" text-anchor="middle">① 含历史偏见的训练数据</text>
      <text class="svg-muted" x="238" y="125" font-size="9.8" text-anchor="middle">将社会既有不公当成「客观事实」</text>

      <rect class="svg-rose-box" x="284" y="176" width="164" height="58" rx="9"/>
      <text class="svg-rose-ink" x="366" y="198" font-size="11" font-weight="700" text-anchor="middle">② 自动化黑盒歧视决策</text>
      <text class="svg-muted" x="366" y="218" font-size="9.4" text-anchor="middle">拒贷 / 降权 · 无处申诉</text>

      <rect class="svg-rose-box" x="128" y="274" width="220" height="54" rx="9"/>
      <text class="svg-rose-ink" x="238" y="296" font-size="11.5" font-weight="700" text-anchor="middle">③ 个体机会被剥夺与恶化</text>
      <text class="svg-muted" x="238" y="315" font-size="9.8" text-anchor="middle">受影响人群更难获得工作与信用</text>

      <rect class="svg-amber-box" x="28" y="176" width="164" height="58" rx="9"/>
      <text class="svg-amber-ink" x="110" y="198" font-size="11" font-weight="700" text-anchor="middle">④ 产出更极端的新数据</text>
      <text class="svg-muted" x="110" y="218" font-size="9.4" text-anchor="middle">反向「证实」既有偏见</text>

      <!-- Cycle Arrows -->
      <path class="svg-line-rose" d="M 348 112 Q 382 132 374 172" marker-end="url(#a-c14-r)"/>
      <path class="svg-line-rose" d="M 374 234 Q 382 272 352 296" marker-end="url(#a-c14-r)"/>
      <path class="svg-line-amber" d="M 128 296 Q 98 272 104 238" marker-end="url(#a-c14-a)"/>
      <path class="svg-line-amber" d="M 104 176 Q 98 134 124 114" marker-end="url(#a-c14-a)"/>

      <!-- Roomy Center Badge -->
      <rect class="svg-rose-box" x="200" y="190" width="76" height="30" rx="15"/>
      <text class="svg-rose-ink" x="238" y="209" font-size="10.8" font-weight="700" text-anchor="middle">恶性放大</text>
      <text class="svg-text" x="238" y="366" font-size="10.6" text-anchor="middle">破局：模型公平性审计 + 可解释依据 + 人工申诉救济通道</text>

      <!-- RIGHT PANEL: Toxic Asset vs Responsible Data Engineering -->
      <rect class="svg-card" x="476" y="18" width="426" height="374" rx="12"/>
      <text class="svg-teal-ink svg-mono" x="494" y="42" font-size="11" font-weight="700">PRIVACY &amp; ETHICS · 隐私、权力与负责任的架构选择</text>
      <text class="svg-title" x="494" y="63" font-size="13">数据不是免费石油：过度囤积是高危「有毒资产」</text>

      <!-- Anti-pattern Box -->
      <rect class="svg-rose-box" x="494" y="82" width="390" height="122" rx="10"/>
      <text class="svg-rose-ink" x="510" y="105" font-size="12" font-weight="700">✗ 无节制监视与囤积模式（高风险负债）</text>
      <text class="svg-text" x="510" y="128" font-size="10.8">• 默认全量追踪行为轨迹，以冗长晦涩条款伪造「用户同意」</text>
      <text class="svg-text" x="510" y="149" font-size="10.8">• 形成巨大权力不对称：平台洞悉个体一切，用户对算法一无所知</text>
      <text class="svg-text" x="510" y="170" font-size="10.8">• 一旦发生数据泄露，生物特征与隐私轨迹永远无法像密码一样重置</text>
      <text class="svg-rose-ink" x="510" y="191" font-size="10.5" font-weight="700">→ 面临天价合规罚单、信任崩塌与深远社会伤害</text>

      <!-- Responsible Engineering Box -->
      <rect class="svg-emerald-box" x="494" y="220" width="390" height="154" rx="10"/>
      <text class="svg-emerald-ink" x="510" y="244" font-size="12" font-weight="700">✓ 负责任的数据工程原则（人的尊严至高无上）</text>

      <rect class="svg-card" x="510" y="258" width="174" height="46" rx="7"/>
      <text class="svg-emerald-ink" x="597" y="278" font-size="11" font-weight="700" text-anchor="middle">1. 数据最小化</text>
      <text class="svg-muted" x="597" y="295" font-size="9.5" text-anchor="middle">不收集就不会被泄露</text>

      <rect class="svg-card" x="696" y="258" width="174" height="46" rx="7"/>
      <text class="svg-emerald-ink" x="783" y="278" font-size="11" font-weight="700" text-anchor="middle">2. 主动过期清理</text>
      <text class="svg-muted" x="783" y="295" font-size="9.5" text-anchor="middle">默认 TTL + 真正彻底删除</text>

      <rect class="svg-card" x="510" y="314" width="174" height="46" rx="7"/>
      <text class="svg-emerald-ink" x="597" y="334" font-size="11" font-weight="700" text-anchor="middle">3. 真实可控与透明</text>
      <text class="svg-muted" x="597" y="351" font-size="9.5" text-anchor="middle">支持自由导出与明确退出</text>

      <rect class="svg-card" x="696" y="314" width="174" height="46" rx="7"/>
      <text class="svg-emerald-ink" x="783" y="334" font-size="11" font-weight="700" text-anchor="middle">4. 工程师职业问责</text>
      <text class="svg-muted" x="783" y="351" font-size="9.5" text-anchor="middle">主动审视系统社会后果</text>
    </svg>`;
})();
