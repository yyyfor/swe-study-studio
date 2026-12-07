// Cobalt-blue KnowPi diagrams for Senior System Design Studio (sd01-sd12 + Panorama)
window.SYSDESIGN_DIAGRAMS = {
  render(key, lang = "zh") {
    const t = (zh, en) => (lang === "en" ? en : zh);
    const wrap = (viewBox, inner) =>
      `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" style="width:100%;height:auto;display:block;font-family:'Space Grotesk','PingFang SC','Noto Sans SC',system-ui,sans-serif">
        <defs>
          <marker id="arrS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#7DD3FC"/>
          </marker>
          <marker id="arrSGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#34D399"/>
          </marker>
          <marker id="arrSAmb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#FBBF24"/>
          </marker>
          <marker id="arrSRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#FB7185"/>
          </marker>
        </defs>
        <rect width="100%" height="100%" rx="12" fill="#1D3FA3"/>
        ${inner}
      </svg>`;

    const box = (x, y, w, h, title, sub, stroke = "#7DD3FC", fill = "#2449B8") => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
      <text x="${x + w / 2}" y="${y + (sub ? 22 : h / 2 + 5)}" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">${title}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" fill="#CBE1FF" font-size="11">${sub}</text>` : ""}`;

    switch (key) {
      case "panorama": {
        const cols = [
          {
            x: 24, color: "#38BDF8",
            title: t("I. 底座与高频基元", "I. Playbook & Core"),
            items: [
              { id: "sd00", l: t("sd00 · 45m 总纲与容量速算", "sd00 · 45m Rubric & Math") },
              { id: "sd01", l: t("sd01 · 缓存9大故障与哈希", "sd01 · 9 Cache Failures & Hash") },
              { id: "sd12", l: t("sd12 · 12维权衡矩阵收官", "sd12 · 12-Dim Trade-Off Matrix") }
            ]
          },
          {
            x: 344, color: "#34D399",
            title: t("II. 经典高并发架构 (01–05)", "II. Core Systems (01–05)"),
            items: [
              { id: "sd02", l: t("sd02 · 分布式限流器 Lua", "sd02 · Distributed Rate Limiter") },
              { id: "sd03", l: t("sd03 · 100:1 高频短链", "sd03 · TinyURL 100:1 Redirect") },
              { id: "sd04", l: t("sd04 · 实时聊天 WS & 状态", "sd04 · Real-Time Chat & Presence") },
              { id: "sd05", l: t("sd05 · 信息流混合扩散", "sd05 · Hybrid News Feed") },
              { id: "sd06", l: t("sd06 · 支付与复式不可变账", "sd06 · Payment & Ledger") }
            ]
          },
          {
            x: 664, color: "#FBBF24",
            title: t("III. 搜索/秒杀/实时风控/AI (06–10)", "III. High-Scale & AI (06–10)"),
            items: [
              { id: "sd07", l: t("sd07 · 分级高可靠通知中心", "sd07 · Multi-Channel Alerts") },
              { id: "sd08", l: t("sd08 · 全文检索与联想 Trie", "sd08 · Search & Typeahead") },
              { id: "sd09", l: t("sd09 · Expedia 订票与 10M 秒杀", "sd09 · Expedia & 10M Flash Sale") },
              { id: "sd10", l: t("sd10 · 实时行情与 Flink 风控", "sd10 · Crypto Feed & Risk") },
              { id: "sd11", l: t("sd11 · KB H1/H2 AI RAG & Agent", "sd11 · KB H1/H2 AI Agent") }
            ]
          }
        ];
        return wrap("0 0 996 340", `
          <text x="498" y="34" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">${t("Senior & Staff System Design 全景地图 (点击任意案例直达四阶段拆解)", "System Design Studio Architecture Map (Click any case)")}</text>
          <text x="498" y="54" text-anchor="middle" fill="#CBE1FF" font-size="11">${t("每道题均按 Preparation (SLO+数学+DDL) → Thinking (V1→V3演化) → Solution (读写全貌图) → Drills 拆解", "Every Case Breaks Down: Preparation → Thinking (V1→V3) → Production Solution → Drills")}</text>
          ${cols.map((c) => `
            <rect x="${c.x}" y="72" width="308" height="248" rx="10" fill="#142D7A" stroke="${c.color}" stroke-width="1.5"/>
            <rect x="${c.x}" y="72" width="308" height="32" rx="10" fill="${c.color}" opacity="0.18"/>
            <text x="${c.x + 154}" y="93" text-anchor="middle" fill="${c.color}" font-size="12.5" font-weight="700">${c.title}</text>
            ${c.items.map((it, idx) => `
              <g class="pano-node" data-jump="${it.id}" style="cursor:pointer">
                <rect x="${c.x + 14}" y="${116 + idx * 39}" width="280" height="31" rx="7" fill="#2449B8" stroke="${c.color}" stroke-opacity="0.7" stroke-width="1"/>
                <text x="${c.x + 24}" y="${136 + idx * 39}" fill="#FFFFFF" font-size="11.5" font-weight="600">${it.l}</text>
              </g>
            `).join("")}
          `).join("")}
        `);
      }

      case "sd01":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("KB 缓存九大故障纵深防线：L1 + Hot Key Split + Bloom + Singleflight + 逻辑过期", "9 KB Caching Defenses: L1 + Hot Key Split + Bloom + Singleflight + Logical TTL")}</text>
          ${box(28, 66, 165, 74, t("L1 本地缓存 (2s)", "L1 Local Cache (2s)"), t("Caffeine/Ristretto 挡 90%\n热 Key 流量免碰网卡", "Absorbs ultra-hot keys\nin process RAM"), "#38BDF8")}
          ${box(225, 66, 185, 74, t("Bloom Filter 门卫", "Bloom Filter Gate"), t("拦截不存在 ID (-999)\n根治 Penetration 穿透", "Blocks nonexistent keys\n(Defeats Penetration)"), "#FB7185", "#431D3A")}
          ${box(442, 66, 215, 74, t("Redis Cluster (分片+TTL抖动)", "Redis Cluster + Split Keys"), t("Hot Key Split (_0.._15)\n+ Logical Exp 零阻塞刷新", "Hot Key Split + Logical\nTTL async background refresh"), "#34D399")}
          ${box(689, 66, 200, 74, t("Singleflight → SQL", "Singleflight → SQL"), t("1万并发 Miss 合并为 1 次\nDB 查 + Outbox CDC 重删", "Coalesces 10k misses to 1;\nCDC retries cache delete"), "#FBBF24")}
          <line x1="193" y1="103" x2="220" y2="103" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="410" y1="103" x2="437" y2="103" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <line x1="657" y1="103" x2="684" y2="103" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
          <rect x="28" y="166" width="861" height="102" rx="10" fill="#142D7A" stroke="#38BDF8" stroke-width="1.2"/>
          <text x="48" y="192" fill="#38BDF8" font-size="12.5" font-weight="700">${t("全链路防线核对表", "Defense Summary")}</text>
          <text x="48" y="216" fill="#E2EEFF" font-size="12">• ${t("Penetration → Bloom+空值 | Breakdown → Singleflight / Logical Exp | Avalanche → 随机 TTL + 熔断降级", "Penetration → Bloom+NULL | Breakdown → Singleflight / Logical TTL | Avalanche → Jittered TTL + Circuit Breaker")}</text>
          <text x="48" y="238" fill="#E2EEFF" font-size="12">• ${t("Large Value (>100KB) → Zstd 压缩并拆成 Hash 避免堵死单线程；Consistently Hashing (150 虚节点) 保扩容仅移 1/N。", "Large Values (>100KB) → Compress/split; Consistent Hashing (150 vnodes) limits resize misses to 1/N.")}</text>
        `);

      case "sd02":
        return wrap("0 0 920 290", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 01 · 分布式限流器架构：本地预取批令牌 + Redis Lua 原子执行 + Fail-Open 保底", "Case 01 · Distributed Rate Limiter: Edge Batching + Atomic Redis Lua + Fail-Open")}</text>
          ${box(28, 66, 175, 82, t("Gateway Pod", "API Gateway Pod"), t("1. 本地 WAF 黑名单检查\n2. 匹配 etcd 内存规则树", "1. Local bad-IP drop\n2. Watch etcd rules snapshot"), "#38BDF8")}
          ${box(240, 66, 225, 82, t("本地批取令牌桶 / 熔断门", "Local Token Batch / Guard"), t("高频规则批取 N=20 本地扣减\nRedis 超时 >5ms 秒切 Fail-Open", "Hot routes prefetch 20 tokens;\n5ms timeout → local fallback"), "#FBBF24")}
          ${box(505, 66, 200, 82, t("Redis Cluster (Lua)", "Redis Cluster (EVALSHA)"), t("单线程原子执行 Token Bucket\n返回 {allow, remaining}", "Atomic EVALSHA script:\nrefill + deduct + PEXPIRE"), "#34D399")}
          ${box(735, 66, 155, 82, t("上游微服务", "Backend APIs"), t("放行 (200) 或\n返回 HTTP 429 拦截", "Pass allowed traffic;\nReject excess w/ 429"), "#C4B5FD")}
          <line x1="203" y1="107" x2="235" y2="107" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="465" y1="107" x2="500" y2="107" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <line x1="705" y1="107" x2="730" y2="107" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
          <rect x="28" y="176" width="862" height="86" rx="10" fill="#142D7A" stroke="#7DD3FC" stroke-width="1.2"/>
          <text x="48" y="202" fill="#7DD3FC" font-size="12.5" font-weight="700">${t("算法抉择要诀", "Algorithm Key")}</text>
          <text x="48" y="226" fill="#E2EEFF" font-size="12">• ${t("禁用朴素 Fixed Window（00:59 + 01:00 允许 2× 突发突破）；通用网关首选 Token Bucket，省内存极高并发选 Sliding Window Counter。", "Never use naive Fixed Window (2x boundary burst). Pick Token Bucket for general gateways; Sliding Window Counter at huge scale.")}</text>
        `);

      case "sd03":
        return wrap("0 0 920 290", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 02 · 短链 100:1 架构：号段+Feistel 无碰撞发号 & 302 异步流点击统计", "Case 02 · TinyURL: Range + Feistel Collision-Free IDs & 302 Async Click Stream")}</text>
          ${box(28, 56, 420, 108, t("写路径 POST /v1/urls (1k W/s)", "Write Path POST /v1/urls (1k W/s)"), t("Range Server (etcd) 按批领号段 → 本机 AtomicLong++\n→ 可逆 Feistel 位混淆防爬 → Base62 (62^7 ≈ 3.5万亿)\n写入 Hash(short_code) 分片库 + 预热 Redis & Bloom", "Leased Ticket Range → AtomicLong++ → Feistel shuffle → Base62\nInsert into Hash(short_code) shard DB → warm Redis & Bloom"), "#34D399", "#142D7A")}
          ${box(472, 56, 420, 108, t("读重定向 GET /{code} (100k+ R/s)", "Read Path GET /{code} (100k+ R/s)"), t("CDN Edge / Redis 缓存命中直返 HTTP 302 Found\nMiss 时过 Bloom Filter 防 404 恶意穿透再查 DB\n绝对禁止同步写 clicks+1，异步推 Kafka ClickEvent → CH", "CDN / Redis cache hit returns HTTP 302 Found immediately;\nMiss passes Bloom Filter before SQL; async Kafka ClickEvent → CH"), "#38BDF8", "#142D7A")}
          <rect x="28" y="182" width="864" height="86" rx="10" fill="#142D7A" stroke="#FBBF24" stroke-width="1.2"/>
          <text x="48" y="208" fill="#FBBF24" font-size="12.5" font-weight="700">${t("两大必考对比", "Two Classic Probes")}</text>
          <text x="48" y="232" fill="#E2EEFF" font-size="12">1. 302 Found (${t("要实时统计点击与随时改目标网址必选 302；301 会被浏览器死缓存绕过我方服务器", "Required for live analytics & URL edits; 301 gets browser-cached")})</text>
          <text x="48" y="252" fill="#E2EEFF" font-size="12">2. ${t("Feistel 双射混淆比截断 MD5 强在「绝对 0 碰撞（免读前查库）且不可逆推每日真实单量」。", "Bijective Feistel hides growth volume with 0 collisions and zero read-before-write probes.")}</text>
        `);

      case "sd04":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 03 · 实时聊天路由与存储：Persist-Before-Notify + Session Registry + 懒加载状态", "Case 03 · Real-Time Chat: Stateful WS Gateways, Time-Bucket Store & Debounced Presence")}</text>
          ${box(28, 60, 165, 84, t("Sender A (WS)", "Sender A (WS)"), t("带 client_msg_id 幂等\n连接至 GW-1 (50k/Pod)", "Sends client_msg_id\nconnected to GW-1"), "#38BDF8")}
          ${box(225, 60, 215, 84, t("Chat Svc + ScyllaDB", "Chat Svc + ScyllaDB"), t("1. 赋单调/Snowflake ID\n2. 落盘 (chan,bucket) 先回 Sent!", "1. Server monotonic ID\n2. Persist BEFORE notify!"), "#34D399")}
          ${box(472, 60, 200, 84, t("Redis Session 路由", "Redis Session Lookup"), t("查 user_b 挂载的 GW-2\n若离线转 APNs/FCM 推", "Looks up User B's GW-2;\nfalls back to APNs/FCM"), "#FBBF24")}
          ${box(704, 60, 188, 84, t("GW-2 → Recipient B", "GW-2 → Recipient B"), t("内部 gRPC 下行实时送达\n多端按 last_ack 游标同步", "Internal gRPC push to B;\nsync devices by cursor"), "#C4B5FD")}
          <line x1="193" y1="102" x2="220" y2="102" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="440" y1="102" x2="467" y2="102" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <line x1="672" y1="102" x2="699" y2="102" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
          <rect x="28" y="172" width="864" height="96" rx="10" fill="#142D7A" stroke="#FB7185" stroke-width="1.2"/>
          <text x="48" y="198" fill="#FB7185" font-size="12.5" font-weight="700">${t("三大风暴防线 (Presence Storm / Supergroup / Rolling Reboot)", "Anti-Storm Defenses")}</text>
          <text x="48" y="222" fill="#E2EEFF" font-size="12">• Presence: ${t("拒绝对 500 好友每秒广播心跳！改为 30s TTL + 只对当前屏幕可见联系人懒加载订阅 + 防抖窗。", "No broadcast storms! Store 30s heartbeat privately + lazy pull/subscribe visible contacts + debounce.")}</text>
          <text x="48" y="244" fill="#E2EEFF" font-size="12">• Rolling Reboot: ${t("GW 发版加速率限制波浪断开 + 客户端指数随机 Jitter 重连，防止全网重连踩踏！", "Drain WebSockets in jittered waves + client exponential backoff so 50k users don't stampede Redis.")}</text>
        `);

      case "sd05":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 04 · 社交信息流混合扩散：普通写扩散 Inbox + 大 V Outbox 读时归并 (Hybrid Fan-Out)", "Case 04 · Hybrid News Feed: Push Regular Users to ZSETs + Pull Celebrity Outboxes")}</text>
          ${box(28, 56, 200, 94, t("作者发帖写服务", "Post Service Write"), t("存 DB + post:{id} 正文池\n按粉丝阈值判定 >50k?", "Save DB + shared post:{id}\nRoute by follower count"), "#38BDF8")}
          ${box(260, 56, 290, 94, t("普通作者 (<50k): Push Kafka", "Normal (<50k): Async Push"), t("只给最近 30 天活跃粉丝的\ntimeline:{uid} ZSET 写 8B ID", "Pipeline 8B post_ids to\nactive followers' ZSETs"), "#34D399")}
          ${box(260, 174, 290, 94, t("大 V (>50k): 停写扩散!", "Celebrity (>50k): Outbox Only!"), t("只写自身 outbox:{celeb_id}\n免除 5000 万次写放大灾害", "Write ONLY celeb outbox;\nzero 50M-row queue stall"), "#FBBF24")}
          ${box(585, 56, 305, 212, t("读首页 K-路归并 & Hydration", "Read Feed Merge & Hydrate"), t("1. 取本人 ZSET inbox top-200 ID\n2. 并行读关注少数大 V outbox\n3. 内存最小堆归并 (+ Ranker)\n4. 批量 MGET post:{id} 填全文\n   (顺带过滤已删帖/已取关)", "1. Fetch user inbox ZSET IDs\n2. Fetch followed celeb outboxes\n3. K-way heap merge (+ Rank)\n4. MGET post:{id} hydration\n   (filter deletes cleanly!)"), "#C4B5FD", "#142D7A")}
          <line x1="228" y1="98" x2="255" y2="98" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <line x1="228" y1="120" x2="255" y2="210" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
          <line x1="550" y1="102" x2="580" y2="120" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="550" y1="220" x2="580" y2="195" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
        `);

      case "sd06":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 05 · 支付网关与不可变复式账本：DB 外 PSP 调用 + 状态机 CAS + 热账户分片", "Case 05 · Payment Gateway: Non-Tx PSP Call, CAS Ledger Appends & Hot Account Sharding")}</text>
          ${box(28, 60, 175, 84, t("1. 幂等校验网关", "1. Idempotency Gate"), t("验证 key + req_hash\n冲突或进行中 → 409", "Verify key + req_hash;\nmismatch / flight → 409"), "#38BDF8")}
          ${box(232, 60, 185, 84, t("2. TX1 短事务 PENDING", "2. Short TX1 PENDING"), t("写 payment PENDING 后\n立刻 Commit 释放行锁", "Commit PENDING row & \nrelease SQL locks NOW"), "#FBBF24")}
          ${box(446, 60, 200, 84, t("3. 无锁外呼 PSP 路由", "3. Non-Tx PSP Call"), t("在事务之外调用 Stripe/\nVisa; 超时进 Sweeper", "Call Visa/PSP outside DB;\ncircuit break & fallback"), "#FB7185", "#431D3A")}
          ${box(675, 60, 215, 84, t("4. TX2 复式记账+Outbox", "4. TX2 Ledger + Outbox"), t("WHERE status='PENDING'\nAppend Debit+Credit=0", "CAS PENDING→SUCCEEDED\nAppend Debit+Credit=0"), "#34D399")}
          <line x1="203" y1="102" x2="227" y2="102" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="417" y1="102" x2="441" y2="102" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
          <line x1="646" y1="102" x2="670" y2="102" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <rect x="28" y="172" width="862" height="96" rx="10" fill="#142D7A" stroke="#34D399" stroke-width="1.2"/>
          <text x="48" y="198" fill="#34D399" font-size="12.5" font-weight="700">${t("金融架构三条铁律", "Three Ledger Invariants")}</text>
          <text x="48" y="222" fill="#E2EEFF" font-size="12">• ${t("金额一律 BIGINT 最小单位 (分)，绝禁 float/double；退款仅允许追加反向分录 (Append-Only) 并 T+1 对账。", "Use BIGINT cents; Append-Only reversals for refunds; daily T+1 PSP settlement reconciliation.")}</text>
          <text x="48" y="244" fill="#E2EEFF" font-size="12">• ${t("热户分桶 (Account Sharding): 将平台手续费账号拆成 64 个子账户行随机累加，查总余额再求和，并发提升 64 倍！", "Hot platform accounts shard into 64 sub-buckets (`fee_#0..63`) for 64x write lock throughput.")}</text>
        `);

      case "sd07":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 06 · 通知中台：P0/P1/P2 队列隔离 + 免打扰延迟轮 + Vendor Token Bucket", "Case 06 · Notification Hub: Priority Topic Isolation, Quiet Hours & Vendor Rate Guard")}</text>
          ${box(28, 60, 195, 92, t("Notify Gateway", "Notification API"), t("1. event_id SET NX 去重\n2. 按优先级分流 P0/P1/P2\n   10ms 返回 202 Accepted", "1. Dedup by event_id\n2. Route to P0/P1/P2 topics\n   return 202 immediately"), "#38BDF8")}
          ${box(256, 56, 200, 44, "Kafka P0 · Critical OTP (<2s)", "", "#FB7185", "#431D3A")}
          ${box(256, 110, 200, 44, "Kafka P1 · Txn & Orders", "", "#FBBF24", "#3B2810")}
          ${box(256, 164, 200, 44, "Kafka P2 · Bulk Promo (M+)", "", "#34D399", "#143F34")}
          ${box(490, 56, 205, 152, t("Worker 三道守门员", "Worker Safety Gates"), t("1. 重验退订偏好 + 时区\n   免打扰转 Redis ZSET 延迟\n2. 营销频控 (Cap<=3/天)\n3. 模板渲染 + Vendor 令牌桶", "1. Re-verify opt-out & TZ\n   Quiet Hours → delay ZSET\n2. Promo cap (<=3/24h)\n3. Per-Vendor Token Bucket"), "#C4B5FD", "#142D7A")}
          ${box(728, 60, 164, 144, t("多渠道与 DLQ 清洗", "Providers + DLQ"), t("Twilio ↔ Vonage 切流\nAPNs/FCM 410 自动废除\n无效僵尸 Device Token", "Auto-failover vendors;\nPurge 410 Unregistered\ntokens permanently"), "#34D399")}
          <line x1="223" y1="80" x2="251" y2="78" stroke="#FB7185" stroke-width="2" marker-end="url(#arrSRose)"/>
          <line x1="223" y1="106" x2="251" y2="132" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
          <line x1="223" y1="130" x2="251" y2="186" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <line x1="456" y1="132" x2="485" y2="132" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="695" y1="132" x2="723" y2="132" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <text x="460" y="254" text-anchor="middle" fill="#CBE1FF" font-size="12">${t("黄金保证：5000 万促销推送爆满 P2 时，登录 2FA 验证码依然稳定在 2 秒内经 P0 通道弹出。", "Invariant: 50M promotional blasts filling P2 NEVER delay P0 login OTPs past 2 seconds.")}</text>
        `);

      case "sd08":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 07 · 智能联想与混合搜索：预计算 Top-K Trie (<15ms) + BM25/HNSW RRF", "Case 07 · Typeahead Precomputed Trie (<15ms) + Hybrid BM25/Vector RRF Search")}</text>
          ${box(28, 56, 415, 112, t("Typeahead 实时补全路径 (<15ms)", "Typeahead Autocomplete (<15ms)"), t("Debounce 150ms → 按首字母分片路由内存 Trie Pod\n每个 Trie 节点直接预存 Top-10 榜单 → O(prefix_len)!\n后台 Flink 统计热词构建新快照并 RCU/双缓冲原子指针切换", "150ms debounce → Prefix-sharded Trie reads cached Top-10\nin strict O(L) with zero runtime sorting; Double-buffered swaps"), "#38BDF8", "#142D7A")}
          ${box(475, 56, 415, 112, t("Full Search 混合检索管道 (BM25 + Vector)", "Hybrid Search (BM25 + HNSW + RRF)"), t("Coordinating 并发 Scatter 至 ES 分片 (text 搜 + keyword 滤)\n与 HNSW 语义向量各取 Top-200 → 应用 RRF 1/(60+rank)\n翻页统一用 search_after + PIT 禁止深翻 from+size!", "Parallel Scatter BM25 + HNSW Vector → merge via RRF 1/(60+r)\nExact filters use keyword; paginate via search_after + PIT"), "#34D399", "#142D7A")}
          <rect x="28" y="186" width="862" height="84" rx="10" fill="#142D7A" stroke="#FBBF24" stroke-width="1.2"/>
          <text x="48" y="212" fill="#FBBF24" font-size="12.5" font-weight="700">${t("增量写管道与 RRF 核心意义", "Indexing & RRF Key")}</text>
          <text x="48" y="236" fill="#E2EEFF" font-size="12">• ${t("商品/文档变更走 Debezium CDC → Kafka → ES _bulk 批写入 (refresh_interval 调 5s 减轻 Lucene Segment 合并负载)。", "Writes stream via Debezium CDC → batched ES _bulk with tuned refresh_interval to limit segment merges.")}</text>
          <text x="48" y="256" fill="#A7F3D0" font-size="11.5">• ${t("BM25 保证精准报错码/SKU 命中，Vector 保证语义召回，RRF 免去量纲调权难题。", "BM25 nails exact SKUs/codes while Vector covers semantics; RRF blends ranks cleanly.")}</text>
        `);

      case "sd09":
        return wrap("0 0 920 300", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 08 · KB 10M QPS 四层漏斗削峰与 Expedia 两阶段防超卖模型", "Case 08 · 10M QPS Flash-Sale Funnel + Expedia Two-Step Inventory Hold")}</text>
          ${box(24, 62, 196, 86, t("L1: CDN 边缘拦截", "L1: CDN Static + PoW"), t("10M → 2M QPS\n倒计时/详情页全静态化\n验证码挡 80% 机器人", "10M → 2M QPS\nFull static pages + Edge\nCAPTCHA drops 80% bots"), "#38BDF8")}
          ${box(246, 62, 206, 86, t("L2: 网关内存熔断关闸", "L2: Gateway Kill-Switch"), t("2M → 200k QPS\nlocal_sold_out 变 true 时\n99% 流量内存直接返回售罄", "2M → 200k QPS\nIn-RAM `local_sold_out`\nblocks rest at 0 network cost"), "#FB7185", "#431D3A")}
          ${box(478, 62, 206, 86, t("L3: 分片 Redis Lua", "L3: Sharded Redis Lua"), t("200k → 10k 胜出资格\nstock_0..15 分散热片\nLua 原子校验一人一单+减库", "200k → 10k Winners\n16 stock shards + atomic Lua\nuser dedup & stock DECR"), "#FBBF24")}
          ${box(710, 62, 186, 86, t("L4: Kafka → PG 守门", "L4: Kafka → PG ACID"), t("仅胜出的 10k 订单平流落库\n最终守门 WHERE stock>=qty\n+ Expedia 15m Hold TTL", "Smooth winners via Kafka;\nFinal SQL WHERE stock>=qty\n+ Expedia 15m Hold TTL"), "#34D399")}
          <line x1="220" y1="105" x2="241" y2="105" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="452" y1="105" x2="473" y2="105" stroke="#FB7185" stroke-width="2" marker-end="url(#arrSRose)"/>
          <line x1="684" y1="105" x2="705" y2="105" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <rect x="24" y="172" width="872" height="98" rx="10" fill="#142D7A" stroke="#34D399" stroke-width="1.2"/>
          <text x="44" y="198" fill="#34D399" font-size="12.5" font-weight="700">${t("Expedia 机酒预订额外考量：外部供应商实时校验与超时释放", "Expedia External Partner Check & Expiry Sweeper")}</text>
          <text x="44" y="222" fill="#E2EEFF" font-size="12">• ${t("点击支付前必须发一次外部 GDS/酒店真实房态 Lock RPC，防止缓存 5 秒滞后导致多台抢同一最后一间房。", "Run a synchronous GDS/hotel Hold check at checkout to prevent stale-cache double booking.")}</text>
          <text x="44" y="244" fill="#E2EEFF" font-size="12">• ${t("若 15 分钟 Hold 未支付，延迟 Sweeper 原子归还库存；秒杀则配 3–5 分钟短 Hold 并限单账号最多 1 个未付占座。", "Sweeper reclaims unpaid holds past 15m TTL (3–5m for flash sales); cap unpaid holds to 1/user.")}</text>
        `);

      case "sd10":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 09 · KB 实时行情与 Flink 风控引擎：Event-Time + 两阶段加盐 + Edge 合帧", "Case 09 · KB Crypto Price Feed & Risk Engine: Event-Time, Salted Aggs & Edge Conflation")}</text>
          ${box(28, 60, 175, 92, t("多交易所 Feed", "Multi-Venue Feeds"), t("多所指数中位数过滤\n剔除 >3s 断流或异常针", "Median index drops stale\n>3s or >5% outlier feeds"), "#38BDF8")}
          ${box(232, 60, 185, 92, t("Kafka (By Symbol)", "Kafka (By Symbol)"), t("毫秒级原始 Tick 流\nReplay 重放 100% 确定", "Symbol-partitioned stream\nfor deterministic replay"), "#C4B5FD")}
          ${box(446, 60, 222, 92, t("Flink Risk & OHLCV", "Flink Risk + OHLCV"), t("Event-Time + 2s Watermark\nRocksDB 增量 S3 Checkpoint\n热大户加盐 两阶段局部预聚合", "Event-Time + RocksDB S3;\nTwo-phase salt for hot keys"), "#FBBF24")}
          ${box(698, 60, 194, 92, t("SSE/WS Edge 1M 连接", "SSE Edge (1M Conns)"), t("100ms 行情合帧 Conflation\n单 Socket 1 槽位最新覆盖旧帧", "100ms delta conflation;\n1-slot overwrite protects OOM"), "#34D399")}
          <line x1="203" y1="106" x2="227" y2="106" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="417" y1="106" x2="441" y2="106" stroke="#C4B5FD" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="668" y1="106" x2="693" y2="106" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <rect x="28" y="178" width="864" height="88" rx="10" fill="#142D7A" stroke="#7DD3FC" stroke-width="1.2"/>
          <text x="48" y="204" fill="#7DD3FC" font-size="12.5" font-weight="700">${t("实时系统三大关键细节", "Three Streaming Critical Details")}</text>
          <text x="48" y="228" fill="#E2EEFF" font-size="12">1. ${t("纯行情看盘面板优先轻量 SSE (自动带 Last-Event-ID 断线续传)，双向快速交易委托走 WebSocket。", "Use lightweight SSE (`Last-Event-ID`) for read-only tickers; reserve WebSocket for interactive trading.")}</text>
          <text x="48" y="250" fill="#E2EEFF" font-size="12">2. ${t("遇到背压卡死 Checkpoint 时开启 Unaligned Checkpoints，并用 rand%16 加盐破除单个巨鲸账户倾斜。", "Use Unaligned Checkpoints + `rand%16` two-phase local-global aggregation to beat backpressure.")}</text>
        `);

      case "sd11":
        return wrap("0 0 920 300", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Case 10 · KB H1 & H2：Pre-Retrieval ACL 混合 RAG + 安全可控自主退款 Agent", "Case 10 · KB H1 & H2: ACL-Filtered Hybrid RRF + Guarded Tool-Calling Refund Agent")}</text>
          ${box(28, 56, 200, 102, t("安全与语义网关", "Security & ACL Cache"), t("1. PII & 提示注入过滤\n2. Semantic Cache 严格带\n   tenant_id+acl_hash 分桶", "1. Injection & PII check\n2. Semantic cache keyed by\n   (tenant_id, acl_hash)"), "#FB7185", "#431D3A")}
          ${box(258, 56, 225, 102, t("KB H2: ACL 前置混合检索", "KB H2: Pre-ACL Hybrid Search"), t("Query Filter 硬限制 principals!\nBM25 + HNSW 向量各召回\n经 RRF 1/(60+rank) + Rerank", "Storage-level ACL filter!\nBM25 + HNSW merged via RRF\n+ Cross-Encoder Rerank"), "#38BDF8")}
          ${box(513, 56, 210, 102, t("KB H1: 有界 Agent 执行 loop", "KB H1: Bounded Tool Loop"), t("max_steps<=6 · 确定性算账!\n退款 >$50 暂停入人工审批\n带 Idempotency-Key 执行", "max_steps<=6 · Code arithmetic!\nApproval gate >$50;\nIdempotency-Key payout"), "#FBBF24")}
          ${box(752, 56, 140, 102, t("可信引用 + OTel", "Citations & Eval"), t("[Doc#Chunk] 引文\nRecall@K / MRR\nCI 回归护城河", "Verbatim citations\nRecall@K / MRR\nCI gating & OTel"), "#34D399")}
          <line x1="228" y1="107" x2="253" y2="107" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="483" y1="107" x2="508" y2="107" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrSAmb)"/>
          <line x1="723" y1="107" x2="747" y2="107" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <rect x="28" y="180" width="864" height="92" rx="10" fill="#142D7A" stroke="#34D399" stroke-width="1.2"/>
          <text x="48" y="206" fill="#34D399" font-size="12.5" font-weight="700">${t("KB AI 系统不可逾越的 4 条工业底线", "4 Non-Negotiable Production AI Rules")}</text>
          <text x="48" y="230" fill="#E2EEFF" font-size="12">1. ${t("严禁靠 System Prompt 保护隐私：ACL 必须下推检索过滤。 2. 财务折扣算账与状态机判定用代码函数，不让 LLM 口算！", "1. Enforce ACLs at retrieval DB layer, NOT in prompts. 2. Compute refunds in deterministic code, never LLM math.")}</text>
          <text x="48" y="252" fill="#E2EEFF" font-size="12">3. ${t("低于相关度门槛主动拒答免造谣。 4. 每次改 Prompt/分块必跑黄金集 Recall@K / MRR / Faithfulness 回归。", "3. Abstain below rerank threshold. 4. Gate prompt/chunk deploys on offline Recall@K, MRR & faithfulness.")}</text>
        `);

      case "sd12":
        return wrap("0 0 920 290", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("45 分钟 Staff 面试闭环自检清单 (Preparation → Thinking → Solution → Audit)", "45-Minute Staff System Design Loop: Prep → Think → Solve → Audit")}</text>
          ${box(28, 60, 198, 96, "1. Preparation (12m)", t("功能边界 + SLO 指标\nQPS/RAM/存储速算\nAPI 契约 + 核心 DDL/主键", "Scope MVP + SLOs\nQPS/RAM/Disk math\nREST APIs + Core Schema"), "#38BDF8")}
          ${box(252, 60, 198, 96, "2. Thinking (10m)", t("画最简 V1 → 指出第一个\n单点/性能瓶颈 → 迭代 V2/V3\n明说代价与 Trade-Off 表", "Sketch MVP V1 → identify\nfirst bottleneck → evolve V2/V3\nOwn every Trade-Off"), "#FBBF24")}
          ${box(476, 60, 198, 96, "3. Solution (13m)", t("分清 Read Path / Write Path\n拆 2 个 Staff 深挖难点\n(如热 Key / 幂等 / 分桶锁)", "Trace Read & Write paths\nDrive 2 Staff deep dives\n(Hot Keys, Ledgers, ACL)"), "#34D399")}
          ${box(700, 60, 192, 96, "4. Audit & Fallbacks (10m)", t("主动找 10× 扩容断点\n预埋 Load-Shedding 开关\n列出 3 个核心告警 SLI", "Self-audit 10× breakages\nDesign Load-Shedding flags\nName Top-3 alerting SLIs"), "#C4B5FD")}
          <line x1="226" y1="108" x2="247" y2="108" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrS)"/>
          <line x1="450" y1="108" x2="471" y2="108" stroke="#34D399" stroke-width="2" marker-end="url(#arrSGrn)"/>
          <line x1="674" y1="108" x2="695" y2="108" stroke="#C4B5FD" stroke-width="2" marker-end="url(#arrS)"/>
          <rect x="28" y="182" width="864" height="84" rx="10" fill="#143F34" stroke="#34D399" stroke-width="1.2"/>
          <text x="48" y="210" fill="#34D399" font-size="13" font-weight="700">${t("记住高分口诀", "Staff Mantra")}:</text>
          <text x="48" y="236" fill="#E2EEFF" font-size="12.5">${t("「没有完美的组件，只有针对当前工作负载（Read:Write 比、一致性级别、热倾斜度）最匹配的权衡解！」", "“There is no universally optimal stack — only explicit trade-offs calibrated to your read:write ratio, consistency, and skew.”")}</text>
        `);

      default:
        return wrap("0 0 800 180", `<text x="400" y="95" text-anchor="middle" fill="#FFFFFF" font-size="16">Diagram ${key}</text>`);
    }
  }
};
