/* ============================================================
   System Design Studio (Part 1: Playbook sd00, Patterns sd01 & Cases sd02-sd06)
   Grounded in office-ratio-miniapp KB (Offer Playbook, 9 Caching Failure Modes,
   H1/H2 Agent Systems, 10 Typical High-Freq Cases)
   Strict 4-Stage Structure: Preparation -> Thinking -> Solution -> Drills
   ============================================================ */

window.SYSDESIGN_DATA_P1 = {
  phases: [
    {
      id: "patterns",
      roman: "STAGE I",
      title: { zh: "核心底座：缓存九大故障与分布式基元", en: "Core Building Blocks: 9 Caching Failures & Patterns" }
    },
    {
      id: "classic",
      roman: "STAGE II",
      title: { zh: "高并发经典架构 (Cases 01–05)", en: "High-Scale Core Systems (Cases 01–05)" }
    },
    {
      id: "advanced",
      roman: "STAGE III",
      title: { zh: "搜索、千万 QPS、实时风控与 AI Agent (Cases 06–10)", en: "Search, 10M QPS Flash Sale, Risk & AI Agents (Cases 06–10)" }
    }
  ],

  introModule: {
    id: "sd00",
    title: { zh: "45 分钟 Offer 级系统设计总纲与容量估算速算", en: "45-Minute Offer-Level Playbook & Capacity Math" },
    subtitle: {
      zh: "四步节奏控制 (Clarify 5' → Prep & Math 8' → Thinking & Evolve 15' → Staff Deep Dive 17') + 3 道热身题",
      en: "4-Phase Pacing Rubric (Clarify 5m → Capacity 8m → Evolve 15m → Deep Dive 17m) + 3 Warm-Ups"
    },
    hook: {
      heading: {
        zh: "为什么背了大厂架构图直接往上画，Staff 面试依然很容易挂掉？",
        en: "Why Jumping Straight to a Final Diagram Fails Staff+ System Design Loops"
      },
      body: {
        zh: "源自 KB《System Design Playbook》核心共识：系统设计面试考察的不是「你会不会背微服务盒子」，而是你在模糊需求下能否建立明确的系统边界。高分策略永远遵循四步推进：**1. Preparation（功能边界 + 非功能 SLO + 容量估算 + API/Schema）→ 2. Thinking（先画极简单体 V1，指出第一个会被打爆的瓶颈，再演进成 V2/V3 与清晰 Trade-off）→ 3. Production Solution（端到端读写流、核心算法、故障隔离与可观测）→ 4. Deep Dive（主动拆穿面试官最想问的那两个坑）。**",
        en: "From the KB System Design Playbook: Staff+ rubrics don't reward memorizing boxed microservices; they evaluate how you reason from ambiguity to concrete engineering trade-offs. Always drive in 4 stages: (1) Preparation (scope, SLOs, back-of-the-envelope math, APIs & Schema), (2) Thinking (V1 MVP → identify bottleneck → V2/V3 evolution + explicit trade-offs), (3) Production Solution (end-to-end read/write paths & failure modes), and (4) Deep Dives."
      }
    },
    cheatsheetNumbers: [
      { label: { zh: "日请求转 QPS", en: "Requests/Day → QPS" }, val: "100M / day ≈ 1,150 QPS", sub: { zh: "Peak ≈ 3×–5× Avg；1天 ≈ 86,400s ≈ 10^5s", en: "Peak ≈ 3×–5× Avg (1 day ≈ 86,400s ≈ 10^5s)" } },
      { label: { zh: "单机吞吐估算", en: "Single-Node Throughput" }, val: "Web ~5k · Redis ~100k · PG Write ~5k", sub: { zh: "内存查 100ns · SSD 读 100us · 同区网络 0.5ms", en: "RAM 100ns · NVMe 100us · Intra-AZ RPC 0.5ms" } },
      { label: { zh: "可用性 SLA 停机", en: "Availability Downtime" }, val: "99.9% (8.7h/y) · 99.99% (52m/y)", sub: { zh: "核心支付/限流网关目标 99.99%", en: "Tier-1 payment/gateway target: 99.99%" } },
      { label: { zh: "存储单位锚点", en: "Storage Anchor" }, val: "1M × 1KB = 1 GB · 1B × 1KB = 1 TB", sub: { zh: "单张压缩图 ~200KB；推文元数据 ~500B", en: "Compressed image ~200KB; tweet row ~500B" } }
    ],
    warmups: [
      {
        id: "sdw-1",
        question: {
          zh: "热身 1（容量估算法则）：某系统每日活跃用户 1000 万，每人每天平均发 20 次读请求，读写比 100:1，且晚高峰流量是平均值的 4 倍。峰值读 QPS 大约是多少？",
          en: "Warm-Up 1 (Capacity Math): A service has 10M DAU, 20 reads/user/day (100:1 read:write), and peak factor 4x. Roughly what is Peak Read QPS?"
        },
        options: {
          zh: ["约 90 QPS", "约 2,300 QPS", "约 9,200 QPS", "约 92,000 QPS"],
          en: ["~90 QPS", "~2,300 QPS", "~9,200 QPS", "~92,000 QPS"]
        },
        answer: 2,
        explanation: {
          zh: "总读量 = 10M × 20 = 200M/天；除以 86,400 ≈ 2,315 Avg QPS；乘以 Peak=4 ≈ 9,260 Peak Read QPS（写 QPS ≈ 93）。",
          en: "Daily reads = 200M; / 86,400 ≈ 2,315 Avg QPS; × 4 peak factor ≈ 9,260 Peak Read QPS (Write Peak ≈ 93 QPS)."
        }
      },
      {
        id: "sdw-2",
        question: {
          zh: "热身 2（演进思维）：设计 1 万 QPS 的短链生成服务，为什么第一版就上 Kafka + Flink + 16 个微服务往往被判低分？",
          en: "Warm-Up 2 (Thinking Evolution): Why does opening with Kafka + Flink + 16 microservices for a 10k-QPS URL shortener hurt your rubric?"
        },
        options: {
          zh: [
            "违背了「从最小可行架构 (PG + Redis Read-Through) 演进，随真实瓶颈拆分」的原则，过度设计引入运维复杂性与延迟",
            "Kafka 不支持短链字符",
            "Redis 不能缓存字符串",
            "短链系统不允许使用微服务"
          ],
          en: [
            "Over-engineering before proving any bottleneck violates MVP evolution and adds latency/operational blast radius",
            "Kafka rejects short ASCII strings",
            "Redis cannot cache URLs",
            "URL shorteners prohibit microservices"
          ]
        },
        answer: 0,
        explanation: {
          zh: "单台 PostgreSQL + Redis 已能稳稳承载 1 万读 QPS；只有当写入规模、跨区多活或实时归因分析超出单库容量时才引入分片/异步流。",
          en: "Start with Monolith + PG + Redis, measure headroom, then introduce sharding/Kafka analytics strictly where numbers demand it."
        }
      },
      {
        id: "sdw-3",
        type: "cloze",
        promptBefore: { zh: "金融与电商系统（Payment / Expedia 订票 / 秒杀库存）绝不能仅靠最终一致队列异步处理核心账务，因为一旦发生网络分区或超时重放需要依托 ", en: "Payment ledgers and ticket booking cannot trust bare best-effort queues alone—duplicate retries demand a " },
        promptAfter: { zh: " 与数据库原子状态机来杜绝重复扣款或超卖。", en: " paired with atomic DB state transitions to guarantee zero double charges or overselling." },
        chips: [
          { zh: "幂等键 (Idempotency Key)", en: "Idempotency Key" },
          { zh: "一致性哈希环", en: "Consistent Hashing Ring" },
          { zh: "随机过期抖动 (Jitter)", en: "TTL Jitter" },
          { zh: "WebSocket 长连接心跳", en: "WebSocket Heartbeat" }
        ],
        answerIdx: 0,
        explanation: {
          zh: "资金与库存场景，外层网关幂等键 + 库内条件更新 (`WHERE stock >= qty` / 复式记账唯一约束) 是不可逾越的底线。",
          en: "Combine an API Idempotency Key with DB atomic conditional updates (`WHERE stock >= qty`) and unique ledger references."
        }
      }
    ]
  },

  modules: [
    /* ===================== sd01: 9 CACHING FAILURE MODES & PATTERNS ===================== */
    {
      id: "sd01",
      num: 1,
      phase: "patterns",
      diagramKey: "sd01",
      caseBadge: "FOUNDATIONS",
      title: { zh: "高频基石：KB 缓存九大故障模式与一致性哈希", en: "Core Patterns: 9 KB Caching Failure Modes & Sharding" },
      subtitle: {
        zh: "Penetration / Breakdown / Avalanche / Hot Key / Large Value / Hot Key Split / Singleflight / Prewarm / Logical TTL",
        en: "Penetration, Breakdown, Avalanche, Hot Key, Large Value, Key Splitting, Coalescing, Prewarming & Logical Expiry"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：为任意读多写少核心系统提供亚毫秒级读延迟（命中率 >98%），同时保护底层数据库免于被异常流量击垮。",
            "非功能性：容忍单 Redis 节点宕机无雪崩；大促零点/突发事件不触发惊群穿透；控制热 Key 单分片 NIC 带宽不打满。"
          ],
          en: [
            "Functional: Sub-ms reads (>98% hit ratio) shielding stateful SQL/NoSQL stores from read amplification.",
            "Non-Functional: Survive shard loss or flash events without thundering herds, hot-shard NIC saturation, or stale data leaks."
          ]
        },
        capacityMath: [
          { label: { zh: "热点分片安全线", en: "Single Redis Shard Safe Limit" }, value: "~80k–100k QPS", formula: { zh: "单核事件循环 + NIC 带宽阈值", en: "Single-thread loop + 10Gbps NIC budget" } },
          { label: { zh: "大 Value 危险红线", en: "Large Value Threshold" }, value: "> 100 KB / Key", formula: { zh: "100KB × 50k QPS = 5GB/s 打满网卡", en: "100KB × 50k QPS = 5GB/s NIC saturates" } },
          { label: { zh: "布隆过滤器省内存", en: "Bloom Filter Footprint" }, value: "~1.2 GB / 1B keys", formula: { zh: "1% 误判率 ≈ 9.6 bits/element", en: "1% FP ≈ 9.6 bits per element" } }
        ],
        apiAndSchema: [
          {
            lang: "9 Failure Modes Checklist",
            code: `1. Cache Penetration   -> Absent keys hit DB every time -> Fix: Validation + Bloom Filter + Null Cache(TTL=60s)
2. Cache Breakdown     -> Single hot key expires at burst -> Fix: Singleflight / Mutex / Logical Expiration
3. Cache Avalanche     -> Mass expiry or cluster crash    -> Fix: Random TTL Jitter + L1 Local Cache + Circuit Breaker
4. Hot Key Overload    -> 500k QPS on 1 shard key       -> Fix: L1 Local Cache + Hot Key Split (key_#0..#N)
5. Large Value Overh.  -> 500KB JSON stalls event loop  -> Fix: Compress + Split hashes + Keep BigKeys out of hot path
6. Hot Key Splitting   -> Shard scatter fan-out         -> Fix: Append hash suffix % N; read picks random shard
7. Request Coalescing  -> 10k misses rebuild same row   -> Fix: Go singleflight / Java CompletableFuture cache
8. Cache Prewarming    -> Cold launch after failover    -> Fix: Async replay top-K hot keys before shifting DNS/LB
9. Logical Expiration  -> Soft-TTL avoids foreground wait -> Fix: Return slightly stale payload while 1 worker refreshes`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "第一反应只加一层最朴素的 Cache-Aside (`GET redis -> miss -> SELECT DB -> SET EX 3600`)，对所有 Key 设统一整点 TTL、不做空值占位、不限流单 Key 重建，也从不检查 Value 体积与单分片热斜率。",
          en: "Naive V1 puts uniform `SETEX 3600` Cache-Aside in front of PostgreSQL with no null caching, no singleflight mutex, no L1 copy, and no hot-key awareness."
        },
        bottlenecks: {
          zh: "恶意扫描不存在 ID 触发 Penetration；凌晨批量预热的商品同一秒到期触发 Avalanche；某个顶流热搜 Key 过期瞬间 5 万请求同时落库导致 Breakdown（或者即便命中，300k QPS 也会打死单个 Redis 分片！）。",
          en: "Invalid IDs trigger Penetration; aligned TTLs expire simultaneously causing Avalanche; hot key expiry triggers Breakdown, and even hot cache hits at 300k QPS choke one Redis shard's NIC."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Defend Misses)",
            desc: { zh: "增加输入拦截 + 布隆过滤器 + 空值缓存防穿透；TTL 加 0–20% 随机抖动防雪崩；应用内接入 Singleflight 合并同 Key 回源请求。", en: "Add Bloom filter + short NULL TTLs (Penetration), randomized TTL jitter (Avalanche), and in-process Singleflight coalescing (Breakdown)." }
          },
          {
            stage: "V2 → V3 (Defend Hot Shards & BigKeys)",
            desc: { zh: "探测到超热 Key（如 >10k QPS）自动下发 L1 进程内局部缓存（短 TTL 2–5s）并执行 Hot Key Split（suffix `_0.._15` 分散到多台 Redis 分片）；高实时热 Key 改用 Logical Expiration 后台异步续期，实现零前台阻塞。", en: "Promote ultra-hot keys into short-TTL L1 local cache + Hot Key Splitting (`key_0..key_N` across shards); swap blocking mutex rebuilds for Logical Expiration background refreshes." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["防御模式", "核心收益", "代价与权衡"], en: ["Defense Pattern", "Primary Gain", "Cost / Trade-Off"] },
          rows: [
            { zh: ["Singleflight 互斥回源", "把 10,000 次回源合并成 1 次 DB 查询", "仅限单进程内合并；等待期间尾部延迟略增，须配 timeout"], en: ["Request Coalescing (Singleflight)", "Collapses 10,000 DB misses into 1", "In-process scope; waiting callers stall briefly without logical expiry"] },
            { zh: ["Logical Expiration 逻辑过期", "前台永远立刻返回，零等待尖刺", "短暂容忍秒级旧数据，需额外维护异步刷新线程池与分布式防重锁"], en: ["Logical Expiration", "Zero foreground wait during rebuild", "Serves slightly stale data during async background refresh"] },
            { zh: ["Hot Key Split + L1 Cache", "突破单 Redis 分片 100k QPS 天花板", "写入/失效需扇出更新 N 个拆分副本或接受几秒 L1 不一致"], en: ["Hot Key Split + L1 Cache", "Bypasses single Redis shard bottleneck", "Writes/evictions must invalidate N split keys or tolerate brief L1 staleness"] }
          ],
          caption: { zh: "表 1：源自 KB《9 Caching Failure Modes》的缓存架构选型权衡矩阵。", en: "Table 1: Trade-offs across the KB 9 Caching Failure Modes defenses." }
        }
      },
      solution: {
        readPath: {
          zh: "1) 参数校验 & L1 本地缓存 (Caffeine/Ristretto) 命中直接 0.05ms 返回；2) 未命中则查 Redis（热 Key 自动路由至 `hash(req) % N` 拆分后缀）；3) 命中且 `logical_expire > now` 直接返回；若已逻辑过期则异步抢锁触发后台线程回源刷新；4) 若硬缺失，先过 Bloom Filter 拦不存在 Key，再通过 Singleflight 合并查库回填。",
          en: "1) Check in-process L1 cache (sub-ms). 2) On miss, query Redis (if flagged Hot Key, scatter suffix `% N`). 3) If found with `logical_expire > now`, return immediately; if stale, asynchronously spawn one background refresh. 4) On full miss, pass Bloom Filter → Singleflight DB query → write Redis with TTL jitter."
        },
        writePath: {
          zh: "遵循 Cache-Aside 先写 PostgreSQL 提交事务，再删除 Redis Key；高一致场景由 Debezium 监听 WAL Outbox 事件异步补偿重删，并在热点商品变更时广播 Redis Pub/Sub 主动驱逐所有应用实例 L1 本地缓存。",
          en: "Update authoritative SQL row first, commit, then DELETE Redis key (backed by CDC/Binlog retry delete for race conditions) and broadcast Redis Pub/Sub invalidation to drop L1 local caches across app pods."
        },
        deepDives: [
          { title: { zh: "一致性哈希与虚拟节点 (Consistent Hashing)", en: "Consistent Hashing & Virtual Nodes" }, body: { zh: "普通 `hash(k) % N` 在扩容 Redis 节点时导致几乎 100% 缓存失效引发瞬间雪崩；一致性哈希把节点与 Key 映射到 `[0, 2^32-1]` 环上，并为每台物理机挂载 150–300 个虚拟节点解决数据倾斜，扩容仅迁移 `1/N` 相邻数据。", en: "Naive `% N` remaps nearly 100% of keys on scaling. Consistent hashing with 150–300 virtual nodes per physical server keeps data balanced and migrates only `~1/N` keys on topology change." } },
          { title: { zh: "大 Value (Large Value) 拆分与压缩", en: "Large Value Containment" }, body: { zh: "单个超过 100KB 的对象序列化/网络传输会堵塞 Redis 单线程让其他正常 1ms 请求集体超标。压缩 (LZ4/Zstd) 或拆成 `meta` + 分页 Hash/List，绝不把大列表整块塞进一个 String Key。", en: "Payloads >100KB stall Redis's single-threaded network loop. Compress with Zstd/LZ4 or split large blobs into paginated hashes/streams." } }
        ],
        failureModes: {
          zh: "Redis Cluster 单机故障主从切换有短暂几秒不可写 & 异步复制丢极少量最近写；通过多副本跨 AZ 部署 + 熔断降级开关（只放行核心 SKU 查库限流保护 PostgreSQL）确保全站不崩。",
          en: "Multi-AZ replicas + Sentinel/Cluster failover handle shard loss; add a DB rate-limiter/circuit breaker so sudden cache cold-starts shed load gracefully instead of crashing SQL."
        },
        followUps: [
          { q: { zh: "先删缓存再更库 vs 先更库再删缓存分别在什么极端并发下会出现脏数据？", en: "What exact concurrency interleaving causes stale data in delete-first vs DB-first?" }, a: { zh: "先删缓存会因为并发读 miss 抢在写事务提交前把旧值重新塞回缓存（概率高）；先更库再删缓存仅在「读 miss 在更库前读到旧值且网络卡慢于更库+删缓存之后才写回缓存」时发生（极罕见，可用短暂延迟双删或 CDC 兜底）。", en: "Delete-first easily lets a concurrent read refill stale data before DB commit. DB-first+delete is safer—only rare slow read refills require CDC retry invalidation or short cache TTLs." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "当单一爆款热 Key 的并发读取达到 400k QPS 远超单台 Redis 分片 100k 上限时，最有效的分散策略是开启进程内 L1 缓存或采用 ", en: "When a single celebrity key hits 400k QPS (exceeding one Redis shard's ~100k limit), pair in-process L1 caching with " },
        promptAfter: { zh: " （即把 `key` 散列成 `key#0`..`key#15` 分散到多个节点），消除单点网卡瓶颈。", en: " (storing replicated copies at `key#0..#15` across shards) to eliminate single-shard NIC saturation." },
        chips: [
          { zh: "Hot Key Splitting (热 Key 拆分)", en: "Hot Key Splitting" },
          { zh: "写回模式 (Write-Back)", en: "Write-Back" },
          { zh: "表级排他锁", en: "Exclusive Table Lock" },
          { zh: "全量 KEYS * 扫描", en: "KEYS * Scan" }
        ],
        answerIdx: 0,
        explanation: { zh: "通过后缀哈希把单 Key 拆为多个物理 Key 分摊到集群不同槽位，读取端随机挑一个后缀读取即可突破单机限。", en: "Appending deterministic shard suffixes (`% N`) hashes the replicas to different Redis slots so reads spread across the entire cluster." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将 KB 缓存故障现象匹配至精准根治武器", en: "Matching: Map Cache Failure Modes to Canonical Mitigations" },
        pairs: [
          { left: { zh: "Penetration (大量请求根本不存在的 ID)", en: "Cache Penetration (nonexistent keys)" }, right: { zh: "布隆过滤器拦截 + 短 TTL 空值缓存", en: "Bloom Filter + short NULL cache" } },
          { left: { zh: "Breakdown (单热点过期瞬间万箭齐发)", en: "Cache Breakdown (single hot expiry)" }, right: { zh: "Singleflight 合并回源或逻辑过期", en: "Singleflight coalescing or Logical TTL" } },
          { left: { zh: "Avalanche (大批 Key 同秒失效)", en: "Cache Avalanche (mass expiry)" }, right: { zh: "TTL 随机抖动 + 多级缓存 + 限流降级", en: "Random TTL jitter + L1 + Shedding" } },
          { left: { zh: "Large Value (>200KB JSON 卡死主线程)", en: "Large Value Blobs" }, right: { zh: "LZ4 压缩 + 业务字段拆分按需加载", en: "Compress + split into granular fields" } }
        ],
        explanation: { zh: "这 4 个对子在面试中被直接问到原型的概率接近 100%。", en: "These 4 exact mappings appear in nearly every caching system design probe." }
      },
      feynman: {
        prompt: { zh: "用 45 秒说清为什么「逻辑过期 + 异步刷新」能彻底解决 Singleflight 等待尖刺？代价是什么？", en: "Explain in 45s why Logical Expiration eliminates tail stalls compared to mutex/Singleflight blocking, and state the trade-off." },
        guide: { zh: "Mutex/Singleflight 虽然保护了数据库，但其余 999 个同时到达的请求仍需干等这唯一回源线程查库完毕才能返回，P99 依然出现毛刺；逻辑过期直接在 Redis 值内部嵌套 `expire_at`，过期时先立刻把稍微旧一点的数据返回给用户（延迟始终 1ms），仅由一个异步线程拿到锁在后台默默更新，代价是需容忍短暂 1–2 秒数据微滞后。", en: "Singleflight blocks waiting callers behind the one DB query, spiking P99. Logical expiration embeds a soft timestamp inside the value—stale callers get an instant cached response while one background worker refreshes asynchronously (trade-off: brief eventual staleness)." }
      }
    },

    /* ===================== sd02: DISTRIBUTED RATE LIMITER ===================== */
    {
      id: "sd02",
      num: 2,
      phase: "classic",
      diagramKey: "sd02",
      caseBadge: "CASE 01",
      title: { zh: "Case 01 · 分布式高并发限流器 (API Gateway Rate Limiter)", en: "Case 01 · Distributed Rate Limiter (100k+ QPS Gateway)" },
      subtitle: {
        zh: "令牌桶 vs 滑动窗口日志/计数器、Redis Lua 原子脚本、热点突发与本地令牌批预取",
        en: "Token Bucket vs Sliding Window Counter, Atomic Redis Lua Scripts & Local Batch Token Prefetching"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：支持按 user_id / IP / API Path / Tier 配置多种限流维度（例如 100 req/min + 允许突发 Burst=20），被限流返回 `HTTP 429` 及 `X-RateLimit-*` / `Retry-After` 头。",
            "非功能性：极低额外延迟（P99 < 2ms）、高吞吐（500k+ QPS）、限流中心故障时 Fail-Open 不拖死主站（可回退本地兜底限流）。"
          ],
          en: [
            "Functional: Multi-dimension limits (user/IP/endpoint/tier) supporting burstiness; reject with `HTTP 429` + `Retry-After` headers.",
            "Non-Functional: <2ms gateway overhead at 500k+ QPS; Fail-Open or local fallback if Redis tier degrades."
          ]
        },
        capacityMath: [
          { label: { zh: "内存估算 (Token Bucket)", en: "Memory per 10M Active Users" }, value: "~1.0–1.5 GB RAM", formula: { zh: "每用户 Redis Hash ~100B (tokens, last_ts + key 开销)", en: "~100 bytes/user × 10M active keys" } },
          { label: { zh: "限流耗时预算", en: "Gateway Latency Budget" }, value: "< 1.5 ms (L3+Lua)", formula: { zh: "单次同 AZ Redis EvalSha RTT ~0.5ms", en: "1 intra-AZ Redis EvalSha RTT ≈ 0.5ms" } },
          { label: { zh: "极致本地批取优化", en: "Local Batch Allowance" }, value: "减 90% Redis RPC", formula: { zh: "每次向 Redis 批量申请 10 个令牌缓存本地", en: "Prefetch batch of N tokens per gateway pod" } }
        ],
        apiAndSchema: [
          {
            lang: "Redis Lua (Token Bucket)",
            code: `-- KEYS[1] = "rl:"..rule..":"..subject
-- ARGV = {capacity, refill_per_ms, now_ms, requested}
local data = redis.call("HMGET", KEYS[1], "tokens", "ts")
local tokens = tonumber(data[1]) or tonumber(ARGV[1])
local last_ts = tonumber(data[2]) or tonumber(ARGV[3])
local delta = math.max(0, tonumber(ARGV[3]) - last_ts)
tokens = math.min(tonumber(ARGV[1]), tokens + delta * tonumber(ARGV[2]))
if tokens < tonumber(ARGV[4]) then
  redis.call("HMSET", KEYS[1], "tokens", tokens, "ts", ARGV[3])
  redis.call("PEXPIRE", KEYS[1], 60000)
  return {0, math.floor(tokens)} -- 429 Rejected
end
tokens = tokens - tonumber(ARGV[4])
redis.call("HMSET", KEYS[1], "tokens", tokens, "ts", ARGV[3])
redis.call("PEXPIRE", KEYS[1], 60000)
return {1, math.floor(tokens)} -- Allowed`
          },
          {
            lang: "HTTP Response Headers",
            code: `HTTP/1.1 429 Too Many Requests
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1733371260
Retry-After: 4
Content-Type: application/problem+json`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "直接在单台网关 JVM 内存中放 ConcurrentHashMap 计数，或用数据库事务加减计数；或在应用里先 `redis.GET` 再判定再 `redis.DECR`。",
          en: "Naive V1 tracks counts in each API pod's local memory (fails load balancing) or runs read-modify-write Redis `GET + SET` without Lua atomicity (race conditions lose counts)."
        },
        bottlenecks: {
          zh: "1) 本地内存遇到多副本负载均衡立刻允许 N 倍流量通过；2) 非原子 `GET+INCR` 在高并发下严重超放（Race Condition）；3) 普通「固定时间窗口（Fixed Window）」在 00:59 和 01:00 跨分钟边界允许 **2 倍突发流量穿透**。",
          en: "1) Local state bypasses limits across N pods; 2) Non-atomic GET+INCR leaks bursts under concurrency; 3) Fixed Windows let 2× quota slip across minute boundaries (00:59 + 01:00)."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Centralized Atomic Lua)",
            desc: { zh: "迁移至 Redis Cluster，将检查+补令牌+扣减打包为单一 `EVALSHA` Lua 脚本，依靠 Redis 单线程串行保证无竞态并发，同时采用 Token Bucket 或 Sliding Window Counter 消除边界双倍突破。", en: "Move state to Redis Cluster behind an atomic `EVALSHA` Lua script using Token Bucket (supports bursts) or Sliding Window Counter (stops boundary spikes)." }
          },
          {
            stage: "V2 → V3 (Edge L1 Sharding + Fail-Open)",
            desc: { zh: "对于 1M+ QPS 超大规模网关，每次全走跨机房 Redis 太慢：让网关 Pod 向 Redis 批量预取 Token（每次拿 10–50 个）本地无锁 `AtomicLong` 扣减；并发突发时异步后台续领；如 Redis 超时自动降级本地限流（Fail-Open with local cap）保可用。", en: "At 1M+ QPS, add local token batch prefetching (`AtomicLong` refills in chunks of K from Redis) + async rule hot-reload via etcd/ZooKeeper + local fallback cap if Redis fails." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["限流算法", "内存占用", "突发与精度特征", "适用场景"], en: ["Algorithm", "Memory", "Burst & Precision", "Best Use Case"] },
          rows: [
            { zh: ["Token Bucket (令牌桶)", "极小 (2 fields/key)", "允许可控 Burst 突发，平滑长期速率", "通用 API 网关 (Stripe/AWS API GW)"], en: ["Token Bucket", "O(1) 2 fields/key", "Permits controlled bursts, smooth average", "Public API Gateways (Stripe / AWS)"] },
            { zh: ["Leaky Bucket (漏桶)", "固定队列", "恒定速率流出，严格削峰填谷，无突发", "保护脆弱下游固定速率写库/队列"], en: ["Leaky Bucket", "Fixed queue", "Strict constant outflow, no burst", "Traffic shaping / smoothing downstream"] },
            { zh: ["Sliding Window Log (ZSET)", "高 (存每条请求时间戳)", "100% 精确滑动，但高 QPS ZSET 内存极大", "低频极高敏规则（如每小时最多发3次短信）"], en: ["Sliding Window Log", "High (every timestamp)", "100% exact, heavy RAM footprint", "Low-QPS strict rules (e.g. 3 OTP/hour)"] },
            { zh: ["Sliding Window Counter", "极小 (2 integers)", "用前一窗权重近似估算，误差 <0.003% 极省内存", "Cloudflare 级千万级 QPS 高性价比限流"], en: ["Sliding Window Counter", "O(1) 2 ints", "Weighted overlap (<0.003% error), tiny RAM", "Ultra-high-scale edge throttling"] }
          ],
          caption: { zh: "表 2：限流四大经典算法在内存、精度与突发处理上的工程权衡。", en: "Table 2: Rate limiting algorithms memory vs accuracy trade-offs." }
        }
      },
      solution: {
        readPath: {
          zh: "网关 Filter 从本地规则缓存（etcd/Nacos 推送 + 本地内存毫秒级读取）匹配限流策略 → 若命中高频大流量配额，直接本地原子扣减批领令牌 → 常规策略发送 1 次异步 Pipeline/Lua `EVALSHA` 至就近 Redis 分片。",
          en: "Gateway filters match rules from an in-memory snapshot pushed via etcd/ConfigMap, consume prefetched local tokens when enabled, or execute one `EVALSHA` Redis call (pipelined if multi-rule)."
        },
        writePath: {
          zh: "限流状态不落盘慢数据库，仅存带 `PEXPIRE` TTL 自动回收的 Redis Hash；被拒绝（429）与规则命中采样打入 Kafka → Prometheus/ClickHouse 绘制实时限流热图供 SRE 动态调整规则。",
          en: "Counters live strictly in TTL-expiring Redis keys; rejected `429` telemetry streams asynchronously to Prometheus & Kafka analytics for SRE tuning."
        },
        deepDives: [
          { title: { zh: "分布式时钟偏移问题 (`now_ms` 放哪生成？)", en: "Clock Skew Across Gateway Nodes" }, body: { zh: "不同网关主机可能存在数十毫秒 NTP 漂移。最佳实践是直接在 Redis Lua 脚本内部调用 `redis.call('TIME')` 或由网关传入近似毫秒配合单调保护 `math.max(0, now - last_ts)`（确保不会算出负增量），在保证可复现 Lua 执行的同时消除节点时钟混乱。", en: "Avoid gateway clock skew by calling `redis.call('TIME')` safely inside Redis Lua (with single-shard execution) or clamping `math.max(0, now - last_ts)` if deterministic replication is used." } },
          { title: { zh: "Fail-Open vs Fail-Close 降级抉择", en: "Fail-Open vs Fail-Close Degradation" }, body: { zh: "若 Redis 限流集群不可达，对核心登录/下单网关绝不能 Fail-Close 把全站合法用户全拒之门外；应 Fail-Open 放行流量但立即激活网关 Pod 本地的应急兜底限流器（例如全局 QPS 上限 / N Pods），既不误杀又保底线。", en: "Never Fail-Close a checkout API because a rate-limiter Redis shard hiccupped: Fail-Open into a per-pod local safety cap while paging SRE." } }
        ],
        failureModes: {
          zh: "单一黑客 IP 刷某个高消耗规则引发 Redis 单分片倾斜：在网关层前置边缘防火墙 (WAF/Cloudflare) 与本地短期黑名单屏蔽器，先在进程内存拦截已知恶意源再谈 Redis。",
          en: "Mitigate abusive bots saturating a single Redis shard by short-circuiting known bad IPs in local gateway/WAF memory before touching Redis."
        },
        followUps: [
          { q: { zh: "限流规则更新如何秒级下发到 1000 台网关？", en: "How do rule updates propagate to 1,000 gateway pods in <1s?" }, a: { zh: "Control Plane 将配置写入 Postgres + 推送 etcd Watch 长连接 / gRPC Streaming，网关本地原子替换不可变快照，无需重启且无读取锁竞争。", en: "Control plane persists to DB and pushes deltas via etcd Watch / xDS gRPC streaming, hot-swapping immutable in-memory rule snapshots." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "固定时间窗口 (Fixed Window) 算法最大的边界漏洞在于：在分钟交界处（例如 00:59 突发 100 次紧接着 01:00 再突发 100 次），窗口将在 2 秒内允许 ", en: "Fixed Window counters suffer from a boundary burst flaw: sending full quota at 00:59 and again at 01:00 lets " },
        promptAfter: { zh: " 流量穿透，而 Token Bucket 或 Sliding Window Counter 可以平滑消除该边界突破。", en: " pass through inside a single 2-second burst." },
        chips: [
          { zh: "2 倍于配额的突发", en: "2× the configured quota" },
          { zh: "完全 0 并发死锁", en: "Zero traffic deadlock" },
          { zh: "TCP SYN 半连接溢洪", en: "SYN flood" },
          { zh: "Redis RDB Fork 卡顿", en: "RDB Fork stall" }
        ],
        answerIdx: 0,
        explanation: { zh: "每分钟限 100 次，若前分钟末 1 秒打满 100，下一分钟初 1 秒再打 100，实际上在连续 2 秒内放行了 200 次（2× 配额）。", en: "200 requests inside 2 adjacent seconds across two separate fixed-minute buckets double the intended burst rate." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：网关收到 HTTP 请求时经过分布式限流器的标准检查链路", en: "Ordering: Request path through a scalable Gateway Rate Limiter" },
        items: [
          { zh: "1. 在 Gateway 本地内存黑名单与 WAF 检查是否已知恶意源，命中直接丢弃", en: "1. Check in-memory abusive-IP blacklist / WAF before network I/O" },
          { zh: "2. 从本地实时同步的配置快照 (etcd Watch) 匹配出对应限流规则与维度 Key", en: "2. Match route policy & composite key from in-memory rule snapshot" },
          { zh: "3. 对高频规则优先扣减本地预取批令牌，否则通过 Redis EvalSha 原子 Lua 脚本判定", en: "3. Consume local prefetched tokens or run atomic Redis EvalSha Lua script" },
          { zh: "4. 若超额则返回 HTTP 429 + Retry-After；若 Redis 异常则 Fail-Open 并切本地保底", en: "4. Return 429 + Retry-After on reject (or Fail-Open to local guard on Redis fault)" }
        ],
        explanation: { zh: "本地先行拦截 + 内存规则匹配 + 原子 Lua/批预取 + Fail-Open 保底，保证了亚毫秒开销与高可用。", en: "Edge filtering + zero-RPC rule lookup + atomic Lua/batching + Fail-Open resilience ensure sub-ms latency." }
      },
      feynman: {
        prompt: { zh: "面试官追问：「Redis 挂了一半节点或者网络抖动耗时 200ms 时，你的限流器怎么防止把全站网关一起拖死？」", en: "Interviewer asks: 'If Redis spikes to 200ms latency, how do you stop your rate limiter from cascading and hanging the API gateway?'" },
        guide: { zh: "三层保险：1) 调用 Redis 严格设置极短超时（例如 5ms）+ 熔断器（Resilience4j/Hystrix），一旦失败率超阈值立刻开路不等待；2) 开启 Fail-Open 模式，熔断期间自动退化为网关 Pod 本地的轻量内存令牌桶（按单机均摊配额放行），保证正常请求依然秒级通行；3) 高 QPS 规则平时就已启用本地批取令牌，短暂失联丝毫无感。", en: "Three defenses: 1) Ultra-tight Redis timeout (~5ms) + circuit breaker; 2) Fail-Open into per-pod local Token Bucket caps during open circuit so healthy traffic flows; 3) Batch token prefetching insulates top routes from short Redis blips." }
      }
    },

    /* ===================== sd03: URL SHORTENER & REDIRECT ENGINE ===================== */
    {
      id: "sd03",
      num: 3,
      phase: "classic",
      diagramKey: "sd03",
      caseBadge: "CASE 02",
      title: { zh: "Case 02 · 高并发短链系统 (TinyURL · 100:1 Read-Heavy)", en: "Case 02 · High-Scale URL Shortener & Redirect Engine" },
      subtitle: {
        zh: "Base62 无冲突发号器 vs Hash 碰撞、301 永久 vs 302 临时跳转权衡、分片缓存与点击分析",
        en: "Base62 Snowflake/Range ID Gen vs Hash Collision, 301 vs 302 Trade-offs, Edge Caching & Async Click Analytics"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：`POST /v1/urls` 生成 7 位短码（支持可选自定义别名 `customAlias` 与过期时间 `expiresAt`）；`GET /{code}` 重定向至原始长链；支持点击量实时统计。",
            "非功能性：极其典型的读多写少（100:1 或 1000:1）；重定向 P99 < 15ms；保证极高写入可用性与短码永不撞车；5 年不重复（3.5 万亿容量）。"
          ],
          en: [
            "Functional: `POST /v1/urls` yields 7-char codes (optional custom alias & TTL); `GET /{code}` redirects; track click analytics.",
            "Non-Functional: 100:1–1000:1 read:write ratio; <15ms redirect P99; guaranteed collision-free codes across 5+ years (~3.5T combinations)."
          ]
        },
        capacityMath: [
          { label: { zh: "短码字符空间", en: "7-Char Base62 Space" }, value: "62^7 ≈ 3.52 万亿", formula: { zh: "每秒写 1,000 条 × 100 年才耗尽约 3.1 万亿", en: "1k writes/s × 100 yrs = ~3.15T (< 3.52T)" } },
          { label: { zh: "写入 vs 读取 QPS", en: "Write vs Redirect QPS" }, value: "1k W / 100k Read", formula: { zh: "100M/日生成 ≈ 1.15k W/s；100:1 读峰 ≈ 100k R/s", en: "100M creates/day ≈ 1.15k W/s; 100:1 → 100k+ R/s" } },
          { label: { zh: "5 年存储估算", en: "5-Year DB Footprint" }, value: "~91 TB (182B rows)", formula: { zh: "100M/天 × 365 × 5 × 500B/行 ≈ 91.2 TB", en: "182.5B rows × 500B avg URL row ≈ 91 TB" } }
        ],
        apiAndSchema: [
          {
            lang: "PostgreSQL / DynamoDB Schema",
            code: `-- 按 short_code 哈希分片 (极快主键点查，支持海量数据扩展)
CREATE TABLE short_urls (
    short_code  VARCHAR(16) PRIMARY KEY, -- Base62 encoded unique ID / custom alias
    long_url    TEXT NOT NULL,
    user_id     BIGINT,
    expires_at  TIMESTAMPTZ,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- 注意：若要支持「同一 long_url 复用同一 short_code」，需额外维护 url_hash 索引，
-- 但在大规模自定义短链与统计隔离场景通常直接分配新码更无锁快速！`
          },
          {
            lang: "REST API",
            code: `POST /api/v1/urls
Body: { "longUrl": "https://example.com/very/long/path", "customAlias": "promo26", "ttlDays": 365 }
-> 201 Created: { "shortUrl": "https://sho.rt/2bX9kLm", "shortCode": "2bX9kLm" }

GET /2bX9kLm
-> 302 Found   Location: https://example.com/very/long/path`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "用 `MD5(long_url)` 取前 7 个字符作为短码直接插数据库，遇到哈希冲突则后缀加盐重试；且每次跳转在同库同步执行 `UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?`。",
          en: "Naive V1 takes `MD5(long_url)[:7]`, checks DB for collision and retries with salt; on every redirect it also synchronously runs `UPDATE clicks = clicks + 1` in SQL."
        },
        bottlenecks: {
          zh: "1) 随着数据量增大到百亿级，MD5 截断冲突概率激增，每次写入都需要额外 DB `SELECT` 探测严重拖慢并发写；2) 在高频读接口 `GET /{code}` 上同步写 SQL `clicks + 1` 会让 10 万 QPS 热点短链行锁直接打死数据库！",
          en: "1) Truncated MD5 suffers growing collisions requiring read-before-write SQL probes; 2) Synchronously updating `clicks + 1` on a hot redirect causes massive row-lock contention on the DB."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Collision-Free Range IDs + Base62)",
            desc: { zh: "放弃 Hash 碰撞，改为基于 ZooKeeper/etcd/DB 号段分配器（Token Range Service）：每台写应用节点一次领取 100 万个自增 ID 号段在本地 `AtomicLong` 无锁发号并转为 Base62（混淆位打乱避免被遍历爬虫猜出业务量），实现 0 碰撞、零网络发号与单次写入。", en: "Replace hashing with an etcd/DB-backed Ticket Range Allocator: app servers lease disjoint 1M-ID batches locally in memory (`AtomicLong` → shuffled Base62) for 0 collisions and zero per-request DB roundtrips." }
          },
          {
            stage: "V2 → V3 (Edge Cache + Async Kafka Analytics)",
            desc: { zh: "热门 20% 短链承担 80% 流量：在 CDN Edge / Redis 缓存短链映射，配合 Bloom Filter 拦截无效随机短码爬虫（防 Penetration）；跳转绝对不碰统计写库，而是异步向 Kafka 发送 `ClickEvent`，由 Flink/ClickHouse 消费聚合。", en: "Serve hot redirects from CDN Edge + Redis backed by a Bloom Filter for invalid slugs; fire-and-forget click events to Kafka → ClickHouse so redirects stay read-only and sub-15ms." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["决策点", "选项 A", "选项 B", "推荐选择与理由"], en: ["Decision", "Option A", "Option B", "Recommendation"] },
          rows: [
            { zh: ["HTTP 重定向状态码", "301 Moved Permanently", "302 Found (Temporary)", "需统计点击量或改目标必选 **302**（301 会被浏览器本地死缓存绕过服务器！）；纯粹静态降成本用 301"], en: ["HTTP Redirect Status", "301 Permanent", "302 Found (Temp)", "Use **302** if analytics, A/B, or edits matter (browsers cache 301 and skip your servers!); use 301 only to cut server load"] },
            { zh: ["短码生成机制", "Hash(URL) 截断 + 冲突查重", "号段递增 + 位混淆 Base62", "**号段递增**（0 碰撞、单次 INSERT）；可用 Feistel 网络或异或打乱单调趋势防竞品窥探销量"], en: ["ID Generation", "Hash(URL) truncate + probe", "Ticket Range + Base62", "**Ticket Range** eliminates read-before-write collision probes; obfuscate bits via Feistel/XOR to hide growth numbers"] },
            { zh: ["存储分片键", "按自增数字范围 Range", "按 `short_code` 一致性哈希", "**Hash(`short_code`)** 保证所有读重定向负载均衡在所有分片，无热尾部问题"], en: ["Sharding Key", "Range by numeric ID", "Hash(short_code)", "**Hash(`short_code`)** spreads random redirects evenly instead of slamming the newest range shard"] }
          ],
          caption: { zh: "表 3：短链系统最受面试官追问的三大设计决策对比。", en: "Table 3: Key TinyURL design trade-offs (301 vs 302, ID gen, sharding)." }
        }
      },
      solution: {
        readPath: {
          zh: "`GET /2bX9kLm` → CDN Edge（若静态短链/边缘 KV 命中直接 302）→ Gateway → 本地 L1 LRU / Redis 集群命中直接返回 302（同时异步推 Kafka 点击事件）→ 若未命中且过 Bloom Filter，回源分片 DB 读取并回填 Redis 缓存（若已过期或不存在则缓存短暂 404 空值占位防穿）。",
          en: "`GET /2bX9kLm` checks CDN Edge/Redis; on miss, passes invalid-code Bloom Filter → reads shard DB (`short_code` hash key) → caches mapping (or short 404 null entry) and returns HTTP 302 while emitting click telemetry asynchronously to Kafka."
        },
        writePath: {
          zh: "`POST /v1/urls` → 无自定义 alias 时从本机预取号段 `AtomicLong++` 经位混淆转 7 位 Base62（如含自定义 alias 则校验 `[a-zA-Z0-9_-]` 并走 DB 唯一约束防抢占）→ 异步/同步写入分片存储 → 写入 Bloom Filter & 预热写入 Redis（高概率生成后立刻被分享访问）。",
          en: "`POST /v1/urls` pulls next ID from local leased range → Feistel/XOR shuffle → Base62 (or validates unique custom alias) → inserts to sharded store → updates Bloom Filter & warms Redis."
        },
        deepDives: [
          { title: { zh: "单调自增短码会暴露业务量，怎么优雅解决？", en: "Preventing Competitors from Scraping Business Volume" }, body: { zh: "绝不直接暴露自增数字的 Base62 编码！最经典解法是用 42-bit 轻量化 **Feistel Cipher（可逆双射置换）** 或预洗牌随机偏移表把自增号打成看似完全随机的 7 位字符——**数学上严格 1-to-1 双射**（绝对不冲突）且外界完全看不出生成规律。", en: "Pass the sequential ticket ID through a reversible 42-bit **Feistel cipher / bijective bit permutation** before Base62 encoding: 100% mathematically collision-free while looking completely random." } },
          { title: { zh: "如何防恶意用不存在的随机短码压垮数据库？", en: "Defending 404 Redirect Floods" }, body: { zh: "所有已生成 `short_code` 同步注册进分布式布隆过滤器，且只允许合法 Base62/长度匹配字符放行；对不存在的 code 在 Redis 中写入 60s 短期空值 (`__404__`)，轻松抵御爬虫扫描。", en: "Validate slug regex + check Bloom Filter before touching DB, and negative-cache 404 lookups briefly in Redis." } }
        ],
        failureModes: {
          zh: "某个号段发号节点崩溃：最多浪费该节点内存里未用完的剩余号段（比如几千个 ID），由于空间有 3.5 万亿且可重启后向 Coordinate 服务新领一段，彻底无锁无冲突、零单点故障。",
          en: "If an app node crashes, its unused in-memory ticket slice is simply discarded (negligible out of 3.5 trillion); failover nodes immediately request a fresh range with zero lock contention."
        },
        followUps: [
          { q: { zh: "如果同一个用户贴同一个超长 URL 两次，是否要返回同一个短码？", en: "Should posting the exact same longUrl twice return the same shortCode?" }, a: { zh: "不建议强制全网去重！因为不同用户需要独立隐私过期时间、独立点击报表和自定义域名权属；通常各发各的唯独码，仅按需为同一用户提供幂等建链。", en: "Avoid global deduplication—separate users need independent analytics, TTLs, and deletion rights. Generate unique codes cleanly without global URL hash index bottlenecks." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "如果短链产品需要提供「分区域/分时段点击实时统计仪表盘」，HTTP 重定向必须返回状态码 ", en: "When a URL shortener needs accurate click analytics or editable destinations, it must return HTTP status " },
        promptAfter: { zh: " 而不是 301，避免浏览器跳过我们的重定向服务器直接本地缓存跳转。", en: " instead of 301, so browsers don't bypass the redirect service on repeat clicks." },
        chips: [
          { zh: "302 Found", en: "302 Found" },
          { zh: "301 Moved Permanently", en: "301 Moved Permanently" },
          { zh: "204 No Content", en: "204 No Content" },
          { zh: "409 Conflict", en: "409 Conflict" }
        ],
        answerIdx: 0,
        explanation: { zh: "301 会指示客户端与中间代理永久缓存目标 URL，后续访问不再打到服务端，导致所有实时统计与修改目标彻底失灵。", en: "301 instructs browsers to cache permanently, blinding click counters and breaking future destination edits." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将短链核心组件匹配到正确的工程职责", en: "Matching: Connect TinyURL Components to Their Exact Role" },
        pairs: [
          { left: { zh: "Range Ticket + Feistel Base62", en: "Ticket Range + Feistel Base62" }, right: { zh: "零碰撞、无写前查重、且隐藏真实自增产量", en: "0-collision ID gen without read-before-write & obfuscated sequence" } },
          { left: { zh: "HTTP 302 + Kafka Stream", en: "HTTP 302 + Kafka Stream" }, right: { zh: "保证每次点击都过网关并异步无锁统计 PV", en: "Captures every click without adding DB row-lock contention" } },
          { left: { zh: "Bloom Filter + Null Cache", en: "Bloom Filter + Null Cache" }, right: { zh: "拦截海量不存在短码的恶意 404 穿库请求", en: "Blocks random slug scanners from hitting sharded SQL" } },
          { left: { zh: "Hash(short_code) 分片", en: "Hash(short_code) Sharding" }, right: { zh: "打散读重定向流量避免新号段单分片过热", en: "Prevents hot-spot writes/reads on the newest shard" } }
        ],
        explanation: { zh: "这 4 块基石构成了满分 TinyURL 答案。", en: "These 4 pillars form a bulletproof URL shortener architecture." }
      },
      feynman: {
        prompt: { zh: "用自己的话解释为什么高并发短链宁可采用「号段 + Feistel 位混淆 + Base62」也不推荐「MD5 截断防碰撞」？", en: "Explain why Range Tickets + Feistel Permutation beats MD5 Truncation at multi-billion URL scale." },
        guide: { zh: "MD5 截断 7 位在本质上属于概率碰撞：数据达到几百亿后，每次写都要查库确认没撞车、撞了还要加盐重试，写入吞吐被索引读拖垮；而号段分配把全局 ID 段预先切给每个节点，节点内部 `AtomicLong` 自增在物理上严格唯一，再通过可逆 Feistel 双射混淆打乱视觉顺序，兼顾 0 冲突、单次无锁写入与商业数据保密。", en: "MD5 truncation forces a slow read-before-write uniqueness check and retries as the keyspace fills. Ticket ranges partitioned across app nodes guarantee 0 collisions strictly in memory (`AtomicLong`), while a reversible Feistel permutation hides sequential growth cleanly." }
      }
    },

    /* ===================== sd04: REAL-TIME CHAT & PRESENCE ===================== */
    {
      id: "sd04",
      num: 4,
      phase: "classic",
      diagramKey: "sd04",
      caseBadge: "CASE 03",
      title: { zh: "Case 03 · 实时聊天与在线状态系统 (WhatsApp / Slack Scale)", en: "Case 03 · Real-Time Chat, Ordering & Presence System" },
      subtitle: {
        zh: "WebSocket 有状态网关寻址、群聊写扩散上限、Seq ID 乱序防丢、离线推送与在线心跳风暴",
        en: "Stateful WebSocket Gateways, Group Fan-Out Caps, Per-Channel Ordering & Heartbeat Storms"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：1-on-1 私聊、最多 500–5000 人的群聊、消息已达/已读回执 (`Sent/Delivered/Read`)、多端历史同步与好友在线状态 (`Online/Last Seen`)。",
            "非功能性：端到端投递 P99 < 150ms；严格单会话消息保序 + 不丢消息（持久化留存）；支持 50M DAU 与千万级长连接并发。"
          ],
          en: [
            "Functional: 1-on-1 & group chats (up to 500+ members), delivery/read receipts, multi-device sync, online presence.",
            "Non-Functional: <150ms P99 real-time delivery, strict per-conversation message ordering, zero message loss, 10M+ concurrent WebSockets."
          ]
        },
        capacityMath: [
          { label: { zh: "并发长连接网关数", en: "WebSocket Gateway Nodes" }, value: "~200–250 Pods", formula: { zh: "10M 同时在线 ÷ 单机 50k–100k WebSockets (Epoll/kqueue)", en: "10M concurrent ÷ ~50k conns/node ≈ 200 nodes" } },
          { label: { zh: "消息写入带宽", en: "Daily Message Storage" }, value: "~5 TB / 天", formula: { zh: "50M DAU × 40 msgs/day × 2.5KB (不含多媒体) ≈ 5 TB/d", en: "2B msgs/day × 2.5KB ≈ 5 TB/day (text + metadata)" } },
          { label: { zh: "群聊扇出保护线", en: "Small vs Huge Group Split" }, value: "500人写扩散 / 万人拉取", formula: { zh: "小群同步推 Inbox；超大型频道写主日志再主动 notify 拉取", en: "Fan-out inbox for <=500; pointer log + pull for huge channels" } }
        ],
        apiAndSchema: [
          {
            lang: "Cassandra / ScyllaDB Chat Message Table",
            code: `-- 按 (channel_id) 分区, message_id (Snowflake / Per-Channel Monotonic Seq) 聚簇倒序
-- 完美契合 "加载最近 N 条消息" 的顺读访问局部性！
CREATE TABLE messages (
    channel_id    BIGINT,
    bucket        INT,          -- 时间分桶 (如 202612) 防止大群单分区突破 100MB 上限!
    message_id    BIGINT,       -- 客户端可用于去重 + 局部排序
    sender_id     BIGINT,
    client_msg_id UUID,         -- 客户端重试去重 ID!
    payload       TEXT,
    created_at    TIMESTAMP,
    PRIMARY KEY ((channel_id, bucket), message_id)
) WITH CLUSTERING ORDER BY (message_id DESC);`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "用 HTTP 短轮询（每秒扫 MySQL），或者把所有 WebSocket 存在单台服务器内存中，把群聊发消息做成同步循环 HTTP 逐个找好友。同时只要用户在线每秒群发一次在线状态给所有好友。",
          en: "Naive V1 polls SQL every second over HTTP, assumes sticky single-server WebSockets, and broadcasts every heartbeat pulse immediately to all 500 friends."
        },
        bottlenecks: {
          zh: "1) HTTP 轮询导致 99% 无效空查询打死 DB；2) WebSocket 是**有状态 TCP 长连接**——A 连在 GW-1、B 连在 GW-2，A 发消息时 GW-1 怎么精准路由到 GW-2？3) 5000 万用户如果每 5 秒发一次「我在线」且立刻向 300 个好友广播状态，将产生 `30亿 QPS` 状态广播风暴！",
          en: "1) HTTP polling creates 99% empty DB load; 2) Stateful WebSockets break cross-node routing (GW-1 must reach B's socket on GW-2); 3) Heartbeats broadcasting to 300 friends trigger billion-QPS presence storms."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Connection Registry + Per-Channel Store)",
            desc: { zh: "引入轻量无状态**路由表 (Session Registry in Redis)**: `user_id:device_id -> {gw_host, conn_id}`。消息落盘 Cassandra/ScyllaDB（带 Time Bucket 分桶避免超级群单分区爆炸）再按目标在线网关推送，离线转 APNs/FCM。", en: "Keep WebSockets at stateful Edge Gateways registered in Redis (`user:device -> gw_node`); persist messages first to time-bucketed Cassandra `(channel_id, bucket)` then push over internal gRPC/Redis PubSub to recipient's gateway (or APNs/FCM if offline)." }
          },
          {
            stage: "V2 → V3 (Multi-Device Sync Cursor + Debounced Presence)",
            desc: { zh: "为每个 `(user_id, device_id)` 维护已同步水位 `last_ack_msg_id` 解决手机/电脑双端同步；**Presence 防风暴**：客户端仅心跳上报 Redis 30s TTL，且只有进入聊天框的**当前屏幕好友**才按需拉取/订阅状态变更并设置防抖节流窗口。", en: "Track per-device `last_ack_msg_id` cursors for multi-device catchup; tame Presence storms by storing 30s TTL heartbeats privately and only pushing/fetching presence lazily for currently visible contacts + debouncing rapid flaps." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["关键机制", "方案对比", "最终选择与核心原因"], en: ["Mechanism", "Options Compared", "Choice & Why"] },
          rows: [
            { zh: ["消息存储引擎", "PostgreSQL 分库分表 vs ScyllaDB/Cassandra", "海量时序追加写 + `channel_id` 分区范围倒序读极适合 **ScyllaDB/Cassandra** (LSM-Tree 写吞吐极高)"], en: ["Message Store", "Sharded PG vs ScyllaDB/Cassandra", "**Cassandra/ScyllaDB** LSM-tree excels at append-heavy chat writes and partitioned clustering scans"] },
            { zh: ["消息 ID 与排序", "客户端时间戳 vs 全局递增 / 会话单调 Seq", "拒绝客户端时间（会乱调！）；使用 **Snowflake + 客户端 `client_msg_id` 幂等去重**，强严格顺序场景为同会话配 Redis `INCR` Seq"], en: ["Ordering ID", "Client Timestamp vs Snowflake / Seq", "Never trust client clocks! Combine **Snowflake/Per-Channel Seq** with `client_msg_id` idempotency"] },
            { zh: ["在线状态广播", "登录即全量推送给 500 好友 vs 懒加载订阅 + 防抖", "**懒加载拉取 + 当前列表局部订阅 + 30s 退避防抖**（防止弱网断连闪断刷屏）"], en: ["Presence Fan-Out", "Eager push to all friends vs Lazy + Debounced", "**Lazy pull + active-screen subscription + debounce window** prevents reconnection storms"] }
          ],
          caption: { zh: "表 4：实时聊天系统在存储、时序与状态风暴上的架构抉择。", en: "Table 4: Messaging system trade-offs (Storage, IDs, Presence)." }
        }
      },
      solution: {
        readPath: {
          zh: "客户端重连上行汇报本地 `last_msg_id` → 网关从 Sync Service 增量拉取新于该 ID 的消息（按 `(channel_id, bucket)` 游标分批分页）；同时通过客户端本地 SQLite 缓存秒开历史聊天。",
          en: "On reconnect, devices send `last_ack_msg_id` → Sync Service streams newer messages from Cassandra `(channel_id, bucket)` cursor → devices keep local SQLite encrypted history for instant render."
        },
        writePath: {
          zh: "1) 客户端带 `client_msg_id` (UUID) 通过 WebSocket 发往相连 GW-1；2) GW-1 发至 Chat Service **先校验幂等并持久化进 ScyllaDB**（保障不丢消息才回复 `Sent` ACK）；3) Chat Service 投递 Kafka/Fanout Worker；4) 查在线路由表：`Online` 走内部 gRPC/PubSub 打给对方所在的 GW-2 立即下行推送，`Offline` 进离线推送队列触发 APNs/FCM。",
          en: "Client sends `{channel_id, client_msg_id, body}` over WS to GW-1 → Chat Service deduplicates by `client_msg_id` & persists to ScyllaDB FIRST (acks `Sent` back to sender) → Fanout worker checks Redis Session Registry: pushes live via recipient's GW-2 over internal gRPC, or triggers APNs/FCM if offline."
        },
        deepDives: [
          { title: { zh: "WebSocket 网关发版重启如何做到不把千万用户同时踢下线导致惊群重连？", en: "Draining WebSocket Gateways Without Thundering-Herd Reconnects" }, body: { zh: "发布时先从 LB 摘流，然后网关以**分批速率限制（例如每 100ms 关闭 500 个连接）**主动发送 WebSocket Graceful Close + Jitter 指导客户端错峰重连新 Pod，避免 5 万连接在同一毫秒重连打死认证和 Redis。", en: "Drain LB first, then close WebSockets in paced jittered waves (e.g. 500 conns/100ms) with client exponential jitter backoff so 50k users don't stampede auth + Redis at once." } },
          { title: { zh: "未读小红点数字 (Unread Count) 怎么做最快？", en: "Fast Multi-Device Unread Counters" }, body: { zh: "不用 `SELECT COUNT(*)` 扫历史表！为 `(user_id, channel_id)` 存一条轻量快照 `last_read_seq`；总未读 = `latest_channel_seq - last_read_seq`（或 Redis Hash `HINCRBY` 实时累加、`HSET 0` 清零）。", en: "Never `COUNT(*)` message rows! Maintain `unread = latest_channel_seq - user_last_read_seq` in Redis Hash / lightweight counter state." } }
        ],
        failureModes: {
          zh: "某台 WebSocket 网关意外进程崩溃：该机器上的用户心跳在几秒后收不到 Pong 立即带随机抖动重新拨号连接健康节点并更新 Redis 路由表，未 ACK 消息凭 `last_ack_msg_id` 自动无损补发。",
          en: "If a GW node crashes, client pings miss Pong, reconnect with jitter backoff to healthy gateways, re-register in Redis, and fetch missed messages strictly past `last_ack_msg_id`."
        },
        followUps: [
          { q: { zh: "超级大群（10万人 Discord/Telegram 频道）发一条消息怎么办？", en: "How do 100k-member channels avoid writing 100k Inbox rows per message?" }, a: { zh: "不写用户 Inbox！10 万人共用一个主频道消息表 `(channel_id, bucket)` 写一次即可；仅由在线订阅分发器通知在线成员，其余人打开时各自拉取。", en: "Store the message ONCE in the shared `(channel_id, bucket)` partition and push lightweight signal alerts only to currently active subscribers; everyone else syncs on open." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "为了防止大群聊天记录在 ScyllaDB/Cassandra 中无限制增长突破单分区 100MB 推荐红线，主键设计中必须在 `channel_id` 之后引入按月或按周划分的 ", en: "To prevent active chat partitions in Cassandra/ScyllaDB from growing past the 100MB wide-partition limit, partition keys combine `channel_id` with a time-based " },
        promptAfter: { zh: " 构成复合分区键 `((channel_id, bucket), message_id)`。", en: " forming `PRIMARY KEY ((channel_id, bucket), message_id)`." },
        chips: [
          { zh: "时间分桶 (Time Bucket)", en: "Time Bucket" },
          { zh: "外键级联删除", en: "Cascade Foreign Key" },
          { zh: "全局两阶段提交", en: "2PC Coordinator" },
          { zh: "布隆过滤器分片", en: "Bloom Filter Shard" }
        ],
        answerIdx: 0,
        explanation: { zh: "加入月份/周次 `bucket` 后每个分区的体量有明确上界，查询最近消息时先查当前 `bucket` 即可满足绝大部分滑屏需求。", en: "Composite `((channel_id, bucket))` bounds partition size while keeping recent reads localized to the latest bucket." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：用户 A 向不在线的用户 B 发送一条可靠不丢消息的标准写路径", en: "Ordering: Reliable message delivery flow when Recipient B is offline" },
        items: [
          { zh: "1. 用户 A 带幂等 `client_msg_id` 通过 WebSocket 发送至网关 GW-1", en: "1. Client A sends payload + `client_msg_id` over WS to GW-1" },
          { zh: "2. Chat Service 分配单调消息 ID 并在 ScyllaDB 持久化落盘成功后返回 `Sent` ACK", en: "2. Chat Service deduplicates, generates ID, persists in ScyllaDB, and ACKs `Sent`" },
          { zh: "3. 异步扇出 Worker 查询 Redis Session 路由表，发现用户 B 无在线长连接", en: "3. Fan-out worker checks Redis Session Registry and finds User B offline" },
          { zh: "4. 投递离线推送队列触发 APNs/FCM 唤醒通知；B 上线重连时凭游标增量拉取", en: "4. Push via APNs/FCM; User B fetches missed messages cleanly on reconnect via sync cursor" }
        ],
        explanation: { zh: "持久化先于推送通知（Persist-Before-Notify）保证了即便推送超时或崩溃，B 回来后依然 100% 拉得到消息。", en: "Persisting first guarantees zero message loss regardless of gateway or push notification outages." }
      },
      feynman: {
        prompt: { zh: "面试官追问：「为什么 WhatsApp/Slack 允许用户断网重连甚至切端后消息依然不重不漏、顺序井然？」", en: "Interviewer asks: 'How do you guarantee exact ordering and zero duplicate/lost messages across disconnects?'" },
        guide: { zh: "依靠端到端三条契约：1) 发送幂等性（弱网重发带着相同的 `client_msg_id`，服务端去重绝不发两遍）；2) 服务端单调顺序 ID（拒绝客户端本地时间，每条消息拿到持久化递增 ID 排序）；3) 接收游标同步（客户端记录已安全存入本地 SQLite 的 `last_ack_msg_id`，每次重连向服务端拉取所有 `>` 该游标的增量消息）。", en: "Three invariants: 1) Sender idempotency via `client_msg_id`; 2) Server-assigned monotonic/Snowflake IDs (ignoring skewed device clocks); 3) Receiver sync cursors (`last_ack_msg_id`) fetching any gap on reconnect." }
      }
    },

    /* ===================== sd05: NEWS FEED & TIMELINE (FANOUT HYBRID) ===================== */
    {
      id: "sd05",
      num: 5,
      phase: "classic",
      diagramKey: "sd05",
      caseBadge: "CASE 04",
      title: { zh: "Case 04 · 社交信息流与时间线 (Twitter/IG News Feed)", en: "Case 04 · Social News Feed & Hybrid Fan-Out Engine" },
      subtitle: {
        zh: "Push 写扩散 vs Pull 读扩散混合架构、超级大 V 千万粉丝问题与 Redis ZSET 时间线缓存",
        en: "Hybrid Fan-Out (Push for Normals, Pull for Celebrities), Hot Celebrity Keys & Redis ZSET Timelines"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：发图文推文 (`POST /v1/posts`)、关注/取关用户、拉取首页时间线 (`GET /v1/feed`) 按最新时间或排名得分展示关注人动态。",
            "非功能性：极高读并发（300k+ Feed Reads/s），首屏刷新 P99 < 150ms；大 V 发帖（5000 万粉丝）不能拖垮普通人写体验与全集群延迟。"
          ],
          en: [
            "Functional: Publish posts, follow/unfollow users, retrieve personalized Home Timeline sorted chronologically or ranked.",
            "Non-Functional: 300k+ Feed Read QPS at <150ms P99; 50M-follower celebrities must not stall regular users' timelines."
          ]
        },
        capacityMath: [
          { label: { zh: "读刷新 vs 发帖写比例", en: "Feed Reads vs Post Writes" }, value: "300k R / 5k W", formula: { zh: "200M DAU × 15次刷新/天 ÷ 86400 × 4 Peak ≈ 140k–300k QPS", en: "200M DAU × 15 pulls/day × peak factor ≈ 150k–300k R/s" } },
          { label: { zh: "大 V 写放大灾难", en: "Celebrity Fan-Out Amplification" }, value: "1 Post → 50M Writes!", formula: { zh: "5000万粉丝全写扩散 ≈ 单个帖子产生 5000万次 Redis ZADD!", en: "50M followers × Push fan-out = 50M Redis ZADDs for 1 post!" } },
          { label: { zh: "轻量化时间线内存", en: "Timeline ZSET Memory" }, value: "~32 GB / 100M Active", formula: { zh: "只存 `(post_id:8B, timestamp:8B)` 最近 200 条 ≈ 3.2KB/人", en: "Store ONLY IDs (post_id, ts) capped at ~200 entries per active user" } }
        ],
        apiAndSchema: [
          {
            lang: "Redis ZSET Timeline + Post Cache",
            code: `# 每位活跃用户的 Home Timeline 在 Redis 中只存「ID 指针集合」，不存全文!
ZADD  timeline:{user_id}  1733371500123  "post_998123456"
ZREMRANGEBYRANK timeline:{user_id} 0 -201   # 只保留最新 200 条以严格封顶内存!

# 帖子正文对象池 (全局唯一共享一份！)
HSET post:{post_id} author_id 42 text "..." media_url "..."`
          },
          {
            lang: "Cursor Pagination API",
            code: `GET /api/v1/feed?cursor=1733371500123&limit=20
-> 200 OK
{
  "items": [ { "postId": "998123456", "author": {...}, "content": "..." } ],
  "nextCursor": "1733368200411"
}`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "纯粹用 Pull 模式：每次刷首页执行 `SELECT * FROM posts WHERE author_id IN (SELECT followee_id FROM follows WHERE follower_id = ?) ORDER BY created_at DESC LIMIT 20`。",
          en: "Naive V1 (Pure Pull) queries SQL at read time with `WHERE author_id IN (followed_ids) ORDER BY created_at DESC LIMIT 20` for all 300k feed requests/sec."
        },
        bottlenecks: {
          zh: "一个关注了 800 人的用户每次下拉都要扫 800 个作者的索引并做多路归并排序，在 30 万 QPS 下直接把数据库 CPU 打到 100%；而如果全改成写扩散（Fan-out on Write），遇上关注千万粉丝的顶流大 V 发一条推文，消息队列瞬间涌入 5000 万个写入任务导致所有用户延迟数小时才收到！",
          en: "Pure Pull fans out 800 SQL lookups per feed load and melts DBs at 300k QPS; switching blindly to Pure Push means 1 celebrity tweet triggers 50M Redis ZSET inserts, clogging async queues for minutes or hours."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Push-Only Timeline Caches)",
            desc: { zh: "拆出只存 `(post_id, ts)` 指针的 Redis Timeline ZSET，普通用户发帖通过 Kafka 异步写扩散给几百个活跃粉丝，读取首页只需 1 次 O(1) `ZREVRANGE` + 批量 `MGET post:{id}`（亚毫秒出片）。", en: "Cache thin `(post_id, ts)` Redis ZSET timelines; normal posts fan out asynchronously via Kafka to followers' ZSETs so feed reads become fast `ZREVRANGE` + batched `MGET`." }
          },
          {
            stage: "V2 → V3 (Hybrid Fan-Out + Inactive User Pruning)",
            desc: { zh: "设置粉丝阈值（如 > 50,000 粉丝标记为 `is_celebrity`）：普通用户发帖依然 Push 进粉丝信箱，而大 V 发帖仅写自己独立的高热 `outbox_timeline:{celeb_id}` 不写扩散！读取首页时：1) 取本地已推好 ZSET + 2) **读时顺便从他关注的少数大 V `outbox` 拉取最新并内存 K-路归并**。同时只为最近 30 天活跃粉丝预存 Redis Timeline（休眠用户上线再懒加载），省 80% 内存。", en: "Adopt **Hybrid Fan-Out**: flag accounts >50k followers as celebrities. Regular authors Push to active followers; celebrities write ONLY to their own `outbox:{celeb_id}`! Feed reads execute `ZREVRANGE` on user inbox + merge top slices from followed celebrities in memory. Prune Redis timelines for >30-day inactive users." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["扩散模式", "写延迟 (发帖)", "读延迟 (刷首页)", "缺陷与适用"], en: ["Strategy", "Write Cost", "Read Cost", "Trap / Scope"] },
          rows: [
            { zh: ["Pull (读扩散)", "极低 O(1)", "高 O(关注人数)", "适合极少数大 V Outbox，不适合普通人全量"], en: ["Pull (Fan-Out on Read)", "O(1)", "High O(following)", "Best for Celebrity outboxes"] },
            { zh: ["Push (写扩散)", "O(粉丝数) 极易写放大", "极快 O(1)", "适合粉丝数 < 5万 普通人，刷屏最快"], en: ["Push (Fan-Out on Write)", "O(followers) risk", "O(1) instant", "Best for normal accounts (<50k)"] },
            { zh: ["Hybrid (混合推送+拉大V)", "有界可控 O(常态粉丝)", "快 (1次Inbox+少数大V归并)", "**Twitter/Meta 工业界标准架构**"], en: ["Hybrid (Push + Celeb Pull)", "Bounded", "Fast K-way merge", "**Production Standard (X/Meta)**"] }
          ],
          caption: { zh: "表 5：Feed 流扩散模型的经典写放大 vs 读放大权衡。", en: "Table 5: Home Timeline Fan-out Push vs Pull vs Hybrid trade-offs." }
        }
      },
      solution: {
        readPath: {
          zh: "`GET /v1/feed?cursor=...` → 若用户近期未登录导致 Redis Inbox 未预热，触发一次性按需回填重建；否则读用户个人 `timeline:{uid}` 取前 20 条 `post_id` + 并行拉取其关注的大 V 列表 `celeb_timeline:{cid}` 在应用内存进行最小堆 K-路归并（或交由 Ranker 打分重排）→ `MGET post:{id}` 补充正文 + 用户昵称头像缓存 + 媒体 CDN 链接。",
          en: "1) Fetch top IDs from user's Redis ZSET inbox (lazy-rebuild if cold/inactive); 2) Parallel fetch followed celebrities' outboxes; 3) K-way merge (+ ML ranker if ranked feed); 4) Hydration via batched `MGET post:{id}` + User profile cache."
        },
        writePath: {
          zh: "`POST /v1/posts` → 落库 PostgreSQL/DynamoDB 写主表 & 写 `post:{id}` 缓存 & 写入作者自己 `outbox:{uid}` → 发消息至 Kafka `post_created` → Fanout Worker 分辨作者粉丝数：若 `< 50k` 则分批读取最近 30 天活跃粉丝 ID 并 Pipeline `ZADD` 写入其 `timeline:{fid}`；若 `>= 50k` 直接结束跳过扩散！",
          en: "Write post to primary store + `post:{id}` cache + author outbox → emit Kafka `post_created` → Fanout worker skips if `is_celebrity`, otherwise batches active followers (active <=30d) and pipelines `ZADD` into their timelines."
        },
        deepDives: [
          { title: { zh: "取关或删帖时如何干净移除已推送卡片？", en: "Handling Deletes & Unfollows Cleanly" }, body: { zh: "绝不要为了删一条旧帖去反向扫 10 万粉丝的 Redis ZSET！直接删除 `post:{post_id}` 实体缓存并在 DB 标 `deleted_at`。当读取时 `MGET` 发现某个 ID 对应实体返回 nil/deleted（或作者已被拉黑/取关校验），直接在 Hydration 过滤掉即可。", en: "Don't scan 100k follower ZSETs on delete or unfollow! Tombstone/delete `post:{post_id}` and filter deleted/unfollowed IDs cleanly during the Hydration `MGET` step." } },
          { title: { zh: "Ranker 排序流 (Algorithmic Feed) 如何融入？", en: "Supporting ML-Ranked Feeds" }, body: { zh: "在归并出近几百条候选 ID 后，把特征（互动率、亲密度、时效性）并发喂给轻量 Ranking Service 打分重排（Recall 400 -> Rank Top 20），且可用 cursor 加密当前页最后一条分数或服务端缓存当次推荐序列防翻页跳变。", en: "Fetch ~400 candidate IDs from Hybrid Fan-out + Out-of-Network retrieval, batch-score via Ranking Service, return Top 20, and track seen post IDs in a short-lived Redis Bloom/Set." } }
        ],
        failureModes: {
          zh: "某个百万粉丝中等大 V 漏标 `is_celebrity` 引发 Fanout 队列积压：在 Kafka 建立普通通道与优先通道隔离（高粉丝账号独立低优先 Queue 或自动阈值晋级检测），绝不让一个大号的传播延迟阻塞全网普通人。",
          en: "Isolate Kafka fan-out topics/priorities and dynamically auto-promote accounts exceeding follower/velocity thresholds into the Celebrity Pull tier."
        },
        followUps: [
          { q: { zh: "为什么 `timeline:{uid}` 只存 `post_id` 而不把整个 JSON 全文放进去？", en: "Why store only `post_id` in user timelines instead of full JSON?" }, a: { zh: "因为一条爆款帖如果冗余存 100 万份 1KB 正文将消耗 1GB 内存且点赞/编辑文案无法同步生效；只存 8B ID 只耗 8MB，且共享同一 `post:{id}` 副本，更新热度数字天然一致！", en: "Storing only 8-byte `post_id`s shrinks RAM by ~100x and keeps mutable stats (like counts, edits, deletes) automatically consistent via one shared `post:{id}` object." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "Twitter / Instagram 等海量社交平台破解大 V 发帖写放大瘫痪的标准答案是采用 ", en: "To prevent a 50M-follower celebrity post from overwhelming message queues while keeping feed reads instant, major social networks adopt " },
        promptAfter: { zh: "：普通用户动态异步写推送到活跃粉丝信箱，而大 V 动态仅写入自身 Outbox 并在读时动态拉取合并。", en: ": pushing regular users' posts into followers' ZSETs while pulling celebrities' outboxes at read time." },
        chips: [
          { zh: "混合扩散架构 (Hybrid Fan-Out)", en: "Hybrid Fan-Out" },
          { zh: "两阶段强一致锁", en: "2PC Locking" },
          { zh: "全局全量 PULL", en: "Pure Pull-Only" },
          { zh: "关系表 JOIN 查询", en: "Cross-Shard SQL JOIN" }
        ],
        answerIdx: 0,
        explanation: { zh: "混合模型同时兼顾了绝大部分用户毫秒级读时间线（Push）与极少数超高粉丝账号的零写放大（Pull）。", en: "Hybrid Fan-Out merges fast Push reads for 99.9% of accounts with zero write amplification for the top 0.1% celebrities." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将社交 Feed 优化手段匹配至对应解决的痛点", en: "Matching: Connect Timeline Optimizations to Their Bottleneck" },
        pairs: [
          { left: { zh: "大 V `outbox` + 读时归并", en: "Celebrity Outbox + Read Merge" }, right: { zh: "避免单条推文触发 5000 万次 Redis 写堵塞队列", en: "Prevents 50M ZSET writes from one celebrity tweet" } },
          { left: { zh: "Redis ZSET 仅存 8B `post_id`", en: "ID-Only ZSET + MGET Hydration" }, right: { zh: "百倍节省内存，且删帖/修改点赞全员立刻生效", en: "Cuts memory 100x and keeps edits/deletes immediately consistent" } },
          { left: { zh: "剔除 30 天未登录休眠粉丝", en: "Prune >30d Inactive Followers" }, right: { zh: "避免为僵尸号浪费大量内存与写扩散 CPU", en: "Avoids maintaining dead Redis timelines for dormant users" } },
          { left: { zh: "Keyset Cursor 分页", en: "Keyset Cursor Pagination" }, right: { zh: "彻底解决刷新新帖后下拉翻页出现重复动态问题", en: "Stops duplicate posts shifting between page 1 and page 2" } }
        ],
        explanation: { zh: "这四项组合拳决定了你是中级开发者还是 Staff Feed 架构师。", en: "These four optimizations cleanly distinguish Staff-level social feed designs." }
      },
      feynman: {
        prompt: { zh: "面试官追问：「如果某普通用户本来只有 4 万粉（走 Push），突然一夜爆红涨粉到 500 万，你的系统怎么无缝过渡？」", en: "Interviewer asks: 'How does your system handle a regular creator going viral overnight from 40k to 5M followers?'" },
        guide: { zh: "系统基于关注数 `follower_count` 与活跃发布频次实时判定阈值（>50k 自动打标 `is_celebrity = true`）。变更为大 V 后：1) 新发布的帖子立即停止向粉丝写扩散，只落自身 Outbox；2) 对其粉丝端由于读逻辑在 Hydrate 时已经会从自己关注的 `celebrity_ids` 集合拉取 Outbox 并根据 `post_id` 去重合并，旧关注关系平滑无缝切换到拉取模式，Zero Downtime。", en: "Maintain a dynamic `is_celebrity` flag flipped once `follower_count` crosses 50k. New posts route exclusively to their `outbox:{uid}`, and feed readers automatically query followed celebrity IDs and deduplicate by `post_id` during the K-way merge—transitioning seamlessly with zero migration downtime." }
      }
    },

    /* ===================== sd06: PAYMENT & DOUBLE-ENTRY LEDGER ===================== */
    {
      id: "sd06",
      num: 6,
      phase: "classic",
      diagramKey: "sd06",
      caseBadge: "CASE 05",
      title: { zh: "Case 05 · 支付系统与复式记账不可变账本 (Stripe Scale)", en: "Case 05 · Idempotent Payment Gateway & Double-Entry Ledger" },
      subtitle: {
        zh: "幂等键防重、复式记账 (Debit = Credit)、Outbox 可靠派单、状态机与每日三方对账",
        en: "Idempotency Keys, Immutable Double-Entry Ledgers, Outbox Events, State Machines & Reconciliation"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：`POST /v1/payments` 发起扣款并对接外部卡组织/PSP；支持全额/部分退款；展示准确商户可用余额；每日自动化对账 (Reconciliation)。",
            "非功能性：**零丢钱、零重复扣款、零负余额**；严格可审计（不可 `UPDATE` 涂改历史金额，只可红冲追加）；强一致事务优先（ACID > 纯吞吐）。"
          ],
          en: [
            "Functional: Pay-in execution via external PSPs, full/partial refunds, accurate merchant balance, automated daily reconciliation.",
            "Non-Functional: **Zero lost money, zero double charges, immutable audit trail** (never overwrite ledger rows in-place); ACID correctness over raw speed."
          ]
        },
        capacityMath: [
          { label: { zh: "峰值支付吞吐", en: "Peak Payment TPS" }, value: "5k–20k TPS", formula: { zh: "每日 1亿笔 ÷ 86400 × Peak ≈ 5k–10k TPS (远高于多数 SaaS 但低于社交媒体读)", en: "100M tx/day × peak factor ≈ 5k–10k TPS (ACID write-focused)" } },
          { label: { zh: "复式账本行数放大", en: "Ledger Row Multiplier" }, value: "2–4 Rows / Payment", formula: { zh: "每次转账生成至少借方 (Debit) + 贷方 (Credit) 成对分录", en: "Every transfer appends balanced Debit + Credit entries" } },
          { label: { zh: "对账差异容忍度", en: "Reconciliation Tolerance" }, value: "0 分钱差异", formula: { zh: "T+1 对账单与内部 Ledger 必须 100% 平账", en: "T+1 PSP settlement files must match ledger to the exact cent" } }
        ],
        apiAndSchema: [
          {
            lang: "PostgreSQL Immutable Double-Entry Ledger + Outbox",
            code: `-- 1. 支付单状态机表 (附唯一幂等键与载荷哈希!)
CREATE TABLE payments (
    payment_id       UUID PRIMARY KEY,
    idempotency_key  VARCHAR(128) NOT NULL UNIQUE,
    request_hash     CHAR(64) NOT NULL,
    amount_minor     BIGINT NOT NULL CHECK (amount_minor > 0), -- 严禁用 float/double! 用整数分
    currency         CHAR(3) NOT NULL,
    status           VARCHAR(24) NOT NULL, -- CREATED -> PENDING -> SUCCEEDED / FAILED
    version          INT NOT NULL DEFAULT 0 -- 乐观锁版本号防状态乱跳
);

-- 2. 复式不可变记账分录表 (Append-Only! 任何事务内 SUM(delta) 必等于 0!)
CREATE TABLE ledger_entries (
    entry_id         BIGSERIAL PRIMARY KEY,
    journal_id       UUID NOT NULL,
    account_id       BIGINT NOT NULL,
    direction        SMALLINT NOT NULL CHECK (direction IN (-1, 1)), -- -1 Debit, +1 Credit
    amount_minor     BIGINT NOT NULL CHECK (amount_minor > 0)
);`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "用浮点数 `double` 存金额，在数据库表 `accounts` 里直接 `UPDATE accounts SET balance = balance - 10.5 WHERE id = ?`，接着同步在同一个 `@Transactional` 事务里调用第三方银行 HTTP API 等待结果，如果网断了就让客户端自己重新发起一次请求。",
          en: "Naive V1 stores money as `FLOAT`, updates `balance = balance - amount` in place, holds a DB transaction lock open across a 2-second external Visa HTTP call, and omits `Idempotency-Key`."
        },
        bottlenecks: {
          zh: "四个灾难级 Bug：1) `float` 精度丢失导致几分钱长期错账；2) **在 DB 事务锁中调外部 HTTP API** 瞬间打爆全库连接池并产生长期行锁死锁；3) 无幂等键导致客户端/重试循环重复扣款；4) 直接覆盖余额无分录流水，出事完全无法溯源对账。",
          en: "Four catastrophic bugs: 1) IEEE-754 float drift; 2) **holding SQL transactions open across external PSP HTTP calls** exhausts pools and causes deadlocks; 3) retries double-charge customers; 4) updating balances in-place destroys auditability."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Integer Minor Units + Outbox Decoupling)",
            desc: { zh: "全部金额强制整型最小货币单位（如美分 `BIGINT`）；拆出短事务：**短 TX 1** 校验 `Idempotency-Key` 插入 `PENDING` 支付单与冻结余额、写 Outbox 立刻提交释放 DB 连接 → 无事务调用外部 PSP（携带同一 Key）→ **短 TX 2** 凭乐观锁状态机 (`WHERE status='PENDING'`) 转 `SUCCEEDED` 并记入双边平衡分录。", en: "Store amounts strictly in `BIGINT` minor units (cents). Split the external RPC out of DB locks: **Short TX 1** persists `Idempotency-Key` + `PENDING` order + Outbox and commits; call external PSP **outside** any DB lock; **Short TX 2** conditionally transitions `PENDING → SUCCEEDED` & appends balanced Ledger entries." }
          },
          {
            stage: "V2 → V3 (Double-Entry Append-Only + Automated Recon)",
            desc: { zh: "升级严格复式记账（借方出、贷方入，每组 `journal_id` 求和永远严格为 0；退款时追加一笔反向红冲流水而不改原行）；上线异步对账平台每天拉取 PSP Settlement File 与内部 `ledger_entries` 核对，任何超时悬挂 `PENDING` 单主动反查 PSP 状态收口。", en: "Enforce immutable Double-Entry Ledger (`SUM(direction * amount) == 0` per journal; refunds append reversing entries) + async Sweeper Worker to resolve stuck `PENDING` orders via PSP status queries + daily T+1 Reconciliation pipeline." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["金融设计要素", "正确实现原则", "常见反模式与危害"], en: ["Financial Rule", "Canonical Implementation", "Fatal Anti-Pattern"] },
          rows: [
            { zh: ["货币数值类型", "`BIGINT` 最小货币单位 (分/Satoshi) + 货币代码", "`FLOAT / DOUBLE` 出现 `0.1+0.2=0.30000000000000004`"], en: ["Currency Type", "`BIGINT` minor units (cents) + ISO code", "`FLOAT / DOUBLE` precision rounding drift"] },
            { zh: ["外部 PSP 调用时机", "完全独立于 DB 事务之外；靠状态机 `PENDING` 过渡", "在 `@Transactional` 内调外部银行 HTTP API 拖垮连接池"], en: ["External PSP Call", "Outside DB transaction; `PENDING` state bridge", "Calling slow bank HTTP inside SQL lock"] },
            { zh: ["纠错与退款记账", "Append-Only 不可变：追加一条相反符号的红冲分录", "直接 SQL `UPDATE ledger SET amount = 0` 或 `DELETE`"], en: ["Refunds / Adjustments", "Append-Only reversing entry (`journal_id` links old)", "Mutating or deleting historical rows"] }
          ],
          caption: { zh: "表 6：Stripe/Alipay 级支付架构必须严守的三条财务红线。", en: "Table 6: Non-negotiable invariants for Stripe-grade payment systems." }
        }
      },
      solution: {
        readPath: {
          zh: "商户查询实时余额直接读取维护好增量快照的 `account_balances` 物化表（或定时折叠快照 + 最近分录增量求和），确保 `O(1)` 返回同时背后通过定期校验整张不可变分录表验证平衡。",
          en: "Serve account balances in `O(1)` from a materialized balance snapshot updated atomically alongside `ledger_entries`, periodically audited against `SUM(ledger_entries)`."
        },
        writePath: {
          zh: "1) 客户端携带 UUID `Idempotency-Key` 提交支付；2) 服务端校验 `request_hash`（冲突返回 `409`，已完成直接重放原响应）；3) TX1 插入 `status=PENDING` 并锁定/预扣资金后释放连接；4) 调外卡 PSP 路由器（熔断+多通道切换）；5) TX2 在状态机校验下更新 `SUCCEEDED` 并在同一 ACID 事务内写出借贷双边分录与 `outbox_events` 推送风控/通知；若 webhook 先到达同样靠状态机 CAS (`WHERE status='PENDING'`) 确保与同步返回零冲突。",
          en: "1) Validate `Idempotency-Key` + `request_hash` (`409` on mismatch). 2) TX1 records `PENDING` payment & releases SQL lock. 3) Invoke external PSP (with retry/circuit breaker using PSP idempotency key). 4) TX2 CAS-updates `PENDING → SUCCEEDED`, writes balanced Debit/Credit `ledger_entries`, and inserts `outbox_events` atomically—handling concurrent sync responses & async webhooks cleanly."
        },
        deepDives: [
          { title: { zh: "超级热户（如平台手续费总账 / 星巴克旗舰店）单行余额锁冲突怎么破？", en: "Solving Hot Account Row Lock Contention" }, body: { zh: "若全平台几万 TPS 都去 `UPDATE account_balances WHERE id = PLATFORM_FEE_ACCOUNT`，这一行锁直接把并发降成串行。极佳解法是 **账务子账户分片 (Account Sharding)**：把大账户拆成 `fee_account_0..63` 共 64 个分片行随机选一个累加，查总余额时把这 64 行相加即可将锁吞吐扩大 64 倍！", en: "Split hot accounts (like `platform_fee_account`) into N=64 sub-buckets (`fee_#0..#63`), pick `tx_id % 64` at write time for 64x row-lock concurrency, and sum the 64 rows when reading total balance." } },
          { title: { zh: "既收到了同步返回、又收到了 PSP 异步 Webhook，会记两遍账吗？", en: "Concurrent Sync Response & Async PSP Webhook Race" }, body: { zh: "绝不会！因为双边记账逻辑放在状态流转校验之后，依靠 `UPDATE payments SET status='SUCCEEDED', version=version+1 WHERE payment_id=? AND status='PENDING'`；抢先成功影响 `1 row` 的那一方写入 `ledger_entries`，另一方拿到 `0 rows affected` 直接退出，天然零重复记账。", en: "State transitions guard ledger appends via conditional SQL `UPDATE ... WHERE status='PENDING'`: whichever thread (sync API or async webhook) transitions `1 row` writes the ledger; the loser sees `0 rows` and exits." } }
        ],
        failureModes: {
          zh: "若在调用外卡扣款成功瞬间自己应用 Pod 断电导致 TX2 没执行，支付单永远卡在 `PENDING`：后台定时 Sweeper 任务扫描创建超过 2 分钟仍处于 `PENDING` 的订单，主动向 PSP 查单接口核实最终态并补完 TX2 记账。",
          en: "If our server crashes right after the PSP captures funds (before TX2), a background Sweeper worker polls `PENDING` orders >2 minutes old against the PSP's status API and completes TX2 deterministically."
        },
        followUps: [
          { q: { zh: "为什么大厂支付网关一定要做多 PSP 智能路由 + 熔断降级？", en: "Why implement Multi-PSP Routing & Circuit Breakers?" }, a: { zh: "外部卡组织或银行渠道每年都会出现几次区域性超时；当监控发现 PSP-A 成功率从 99.8% 跌破 95% 时，路由引擎自动按配置比例把新流量切给备用 PSP-B，保住交易转化率。", en: "External banks suffer periodic stalls. Real-time success-rate monitors automatically fail new checkouts over from degraded PSP-A to PSP-B to protect checkout conversion." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "在财务系统账本中，为了彻底杜绝历史修改黑盒与确保审计可追溯，一旦发生退款或调账绝对不能修改原账目，而是新增一条反向记录且保证每个记账批次的 ", en: "To enforce a tamper-evident audit trail, financial ledgers are strictly append-only (never overwriting historical rows), and every journal batch satisfies the Double-Entry invariant that " },
        promptAfter: { zh: " ，确保系统里没有任何凭空多出或消失的资金。", en: " , ensuring money is never created or destroyed." },
        chips: [
          { zh: "所有借方与贷方金额代数和严格等于 0", en: "SUM(Debit + Credit) == 0" },
          { zh: "所有数据库必须全靠内存运行", en: "Memory-only persistence" },
          { zh: "关闭数据库唯一约束", en: "Disable UNIQUE indexes" },
          { zh: "跳过幂等键检查", en: "Skip Idempotency-Key" }
        ],
        answerIdx: 0,
        explanation: { zh: "复式记账核心铁律：每一笔会计凭证 `journal_id` 名下借出 (-1) 与贷入 (+1) 的总和必须严格等于 0。", en: "Every `journal_id` must balance debits (-1) and credits (+1) to an exact net sum of zero." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：高可靠支付链路中规避 DB 长锁与重复扣款的正确执行次序", en: "Ordering: Correct ACID & Idempotent Payment Execution Pipeline" },
        items: [
          { zh: "1. 校验请求携带的 `Idempotency-Key` 及 `request_hash`（不匹配返回 409）", en: "1. Validate `Idempotency-Key` + `request_hash` (409 on payload mismatch)" },
          { zh: "2. 开启短事务 TX1 写入 `PENDING` 支付记录后立即提交，彻底释放数据库锁", en: "2. Commit short TX1 recording `PENDING` payment and release DB locks" },
          { zh: "3. 在无数据库事务包裹下调用外部银行/PSP 扣款接口（传递稳定幂等键）", en: "3. Call external PSP API outside any DB transaction lock (with idempotency key)" },
          { zh: "4. 开启短事务 TX2：CAS 更新 `PENDING → SUCCEEDED` 并写入平衡的借贷分录与 Outbox", en: "4. Commit short TX2: CAS-update state + append balanced Debit/Credit ledger + Outbox" }
        ],
        explanation: { zh: "绝对不把慢网络外部 HTTP 调用放进 DB 长事务内，这是支付/交易类架构最核心的反脆弱习惯。", en: "Keeping external PSP network calls strictly outside SQL transactions prevents connection pool exhaustion under bank latency spikes." }
      },
      feynman: {
        prompt: { zh: "用 45 秒讲透：怎么解决星巴克或者平台总账户这种「每秒上万笔手续费都要往同一个 `account_id` 累加」的热点行锁 bottleneck？", en: "Explain in 45 seconds how Account Sharding solves massive SQL row-lock contention on a single platform fee account." },
        guide: { zh: "如果所有交易都更新同一条平台利润表记录，PostgreSQL/MySQL 必须对该行拿排他锁排队，每秒顶多扛几千笔就会拥堵超时。做法是给热账户做「分桶子账本」，比如拆成 64 个子账户 `fee_0` 到 `fee_63`，每笔手续费随机或按订单哈希落到其中 1 个子账户里更新，竞争立刻缩减为 1/64；需要看总利润时把这 64 行求和汇总即可。", en: "Updating a single hot `balance` row serializes every concurrent payment behind one exclusive lock. Sharding that hot account into 64 sub-accounts (`fee_0..63`) distributes row locks across 64 rows for 64x write concurrency, and reading total balance simply sums the 64 slices." }
      }
    }
  ]
};
