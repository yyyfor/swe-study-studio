/* ============================================================
   System Design Studio (Part 2: Cases sd07-sd11, Trade-Off Matrix sd12 & 36 MCQs)
   Grounded in office-ratio-miniapp KB (Expedia, 10M QPS, Crypto/Risk Platform,
   H1 Refund Agent, H2 Enterprise Knowledge Agent)
   ============================================================ */

window.SYSDESIGN_DATA_P2 = {
  modules: [
    /* ===================== sd07: SCALABLE NOTIFICATION PLATFORM ===================== */
    {
      id: "sd07",
      num: 7,
      phase: "advanced",
      diagramKey: "sd07",
      caseBadge: "CASE 06",
      title: { zh: "Case 06 · 全渠道高可靠消息通知中心 (Push / SMS / Email)", en: "Case 06 · Multi-Channel Notification & Alerting Platform" },
      subtitle: {
        zh: "优先级队列隔离 (OTP 绝不被营销堵塞)、供应商速率平滑、频控防骚扰、幂等去重与 DLQ 重试",
        en: "Priority Queue Isolation (OTP vs Marketing), Vendor Throttling, Frequency Capping, Idempotency & DLQ"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：统一接入交易短信 (OTP)、即时 App 推送 (APNs/FCM) 与营销邮件；支持用户退订偏好、夜间免打扰 (Quiet Hours)、模板渲染与投递回执追踪。",
            "非功能性：高优 OTP 验证码必须在 `< 2s` 发出（即使正处于 5000 万营销大促推送高峰！）；不重复发同一条扣款提醒；供应商限流/故障能自动备用切换。"
          ],
          en: [
            "Functional: Unified API for OTP/security alerts, Push (APNs/FCM), and Email; opt-out preferences, quiet hours, templates & delivery analytics.",
            "Non-Functional: Critical OTP notifications dispatched in <2s even during 50M promotional blasts; strict dedup; automatic vendor failover."
          ]
        },
        capacityMath: [
          { label: { zh: "日吞吐混合规模", en: "Daily Volume Split" }, value: "100M Push · 20M Email · 5M SMS", formula: { zh: "大促营销脉冲峰值可达常态 20×（~50k msgs/s）", en: "Promo bursts spike 20× baseline (~50k msgs/sec)" } },
          { label: { zh: "通道成本差异", en: "Unit Cost Ratio" }, value: "SMS ~500× Push Cost", formula: { zh: "短信单条约 $0.01–$0.05；Push 近免费；必须强频控！", en: "SMS costs real cents/msg; Push is near zero—guard SMS quotas" } },
          { label: { zh: "关键隔离 SLO", en: "Tier-0 vs Tier-2 Isolation" }, value: "OTP < 2s · Promo < 15m", formula: { zh: "共享同一队列必炸：必须物理隔离 Kafka Topics", en: "Shared FIFO starves OTP; split dedicated priority queues" } }
        ],
        apiAndSchema: [
          {
            lang: "PostgreSQL Preferences + Dedup Schema",
            code: `-- 用户渠道偏好设置（重读轻写 -> 缓存至 Redis 10 分钟 TTL）
CREATE TABLE notification_prefs (
    user_id        BIGINT PRIMARY KEY,
    opt_out_sms    BOOLEAN NOT NULL DEFAULT FALSE,
    opt_out_promo  BOOLEAN NOT NULL DEFAULT FALSE,
    quiet_start    SMALLINT, -- e.g. 22 (用户当地时区免打扰)
    quiet_end      SMALLINT,
    timezone       VARCHAR(64) NOT NULL DEFAULT 'UTC'
);

-- 幂等发送留痕 + 频控键（短生命周期也可配合 Redis SET NX EX 实现）
CREATE TABLE dispatch_log (
    event_id       VARCHAR(128) PRIMARY KEY, -- 幂等防重关键！
    user_id        BIGINT NOT NULL,
    channel        VARCHAR(16) NOT NULL,     -- PUSH / SMS / EMAIL
    vendor_msg_id  VARCHAR(128),
    status         VARCHAR(24) NOT NULL      -- QUEUED -> SENT -> DELIVERED / DLQ
);`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "所有业务线直接调同一 HTTP `/send` 接口塞进同一个 RabbitMQ / Kafka 队列，Worker 取出后直接同步调 Twilio/SendGrid 发送；并且不做去重与营销总量上限校验。",
          en: "Naive V1 drops OTP codes, order updates, and 10M marketing emails into a single FIFO queue backed by raw synchronous calls to Twilio/SendGrid with no frequency caps."
        },
        bottlenecks: {
          zh: "1) **队头阻塞 (Head-of-Line Blocking)**：市场部发 5000 万条营销 Push 排在前面，用户登录验证码被堵在队尾 20 分钟后才收到（直接过期！）；2) 外部短信通道有严格 QPS 限制（如 200 TPS），500 个 Worker 并发直打直接狂飙 `429` 封号；3) 重试导致用户手机连收 5 条相同验证码或扣款短信。",
          en: "1) **Queue Starvation**: 50M promotional blasts starve login OTPs for 20 minutes; 2) Unthrottled workers trigger vendor `429` bans; 3) Network retries spam duplicate SMS bills to users."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Priority Queue Isolation + Vendor Token Buckets)",
            desc: { zh: "彻底拆分为三级独立 Topic + 独立线程池 (`P0-Critical OTP`, `P1-Transactional`, `P2-Bulk Promo`)；在 Vendor Worker 前加分布式令牌桶对齐外部通道速率上限（如 Twilio 200 TPS），按多供应商权重健康度实时自动切换。", en: "Physically separate Kafka topics and worker pools (`P0-OTP`, `P1-Order`, `P2-Bulk`) so P2 never blocks P0; enforce per-vendor Token Buckets + circuit breakers with automatic Twilio→Vonage failover." }
          },
          {
            stage: "V2 → V3 (Template Separation, Quiet Hours & Sliding Cap)",
            desc: { zh: "网关接收前先过三道守门员：1) `event_id` 幂等去重；2) Redis 查询用户偏好与本地时区免打扰时段（非紧急营销自动延时到次日 09:00 投递）；3) 营销类 Redis 滑窗频控（例如 24h 内最多 3 条广告）。所有模板渲染下沉到异步 Worker 执行，不占网关延迟。", en: "Add 3 pre-dispatch gates: `event_id` dedup, opt-out & timezone-aware Quiet Hours deferral (non-OTP delayed to 09:00 local), and Redis sliding-window frequency caps (max 3 promos/24h)." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["机制选项", "物理分级隔离 vs 权重调度", "关键代价"], en: ["Mechanism", "Isolated Topics vs Weighted Pull", "Trade-Off"] },
          rows: [
            { zh: ["队列隔离", "P0/P1/P2 独立 Topic + 独立消费者组", "略增 Topic 运维数，但从物理根除营销打死 OTP 风险"], en: ["Priority Queues", "Separate Kafka Topics & Worker Pools", "Slightly more topics, but guarantees zero P0 starvation"] },
            { zh: ["外呼限流保护", "Worker 端分布式 Token Bucket 对齐第三方配额", "超出配额平滑排队等待，不发无效重试打击供应商"], en: ["Vendor Rate Guard", "Distributed Token Bucket matching vendor SLA", "Buffers safely during spikes instead of triggering 429 bans"] },
            { zh: ["偏好校验位置", "网关轻验 + Worker 终验", "双检防「入队后到真正出队前」用户刚好点退订"], en: ["Preference Check", "API validates; Worker re-checks before send", "Prevents sending to a user who opted out while queued"] }
          ],
          caption: { zh: "表 7：通知平台队列隔离与多供应商流控权衡。", en: "Table 7: Notification platform isolation and vendor rate-limit trade-offs." }
        }
      },
      solution: {
        readPath: {
          zh: "偏好配置 (`opt_out`, `timezone`) 读多写少：Cache-Aside 存 Redis，变更时删除并广播失效；查询历史消息状态或送达率聚合走 ClickHouse/ES（避免污染线上交易主库）。",
          en: "Read-heavy preferences sit in Redis Cache-Aside (invalidated on updates); operational delivery telemetry streams to ClickHouse/Prometheus."
        },
        writePath: {
          zh: "1) 上游发来 `{event_id, user_id, template_id, priority}`；2) Notification API 校验幂等 (`SET NX dedup:{event_id}`) 并路由打入对应优先级 Topic（OTP 不受营销波峰影响，10ms 返回 202 Accepted）；3) P0/P1/P2 Worker 拉取后**再次校验免打扰 & 频控 & 退订状态** → 渲染多语言模板 → 获取 Vendor 令牌桶许可后发送（APNs/FCM/Twilio/SES）；4) 瞬态失败进延迟重试队列（指数退避），永久无效 Token/退订地址立刻标活失效并进 DLQ 清洗不再浪费配额。",
          en: "1) Upstream posts `{event_id, priority}`; API deduplicates (`SET NX`) and produces to `P0`/`P1`/`P2` Kafka topic. 2) Workers re-verify opt-out/quiet hours/freq cap, render templates, pass per-vendor rate limiters, and dispatch. 3) Transient 5xx retry with exponential backoff via retry topics; permanent bounces (410 Unregistered Push Token) mark device tokens inactive and move to DLQ."
        },
        deepDives: [
          { title: { zh: "推送网关失效 Device Token 清理飞轮", en: "Dead Device Token Hygiene" }, body: { zh: "用户卸载 App 后 APNs/FCM 会返回 `410 Unregistered`。如果忽略回执继续向百万僵尸设备推消息，会白白浪费 30% 连接带宽；收到永久失败必须立即异步标记数据库该 `device_token` 失效。", en: "Immediately mark APNs/FCM tokens invalid upon receiving `410 Unregistered` feedback so bulk promo blasts don't waste 30% vendor bandwidth." } },
          { title: { zh: "多供应商健康度动态切流", en: "Multi-Vendor Active Health Failover" }, body: { zh: "短信通道同时接入 Vendor-A (70%) 与 Vendor-B (30%)，Worker 实时上报各家投递回执成功率与延迟直方图；若 A 家某国通道成功率跌破 90%，调度权重在 10 秒内切为 `0% / 100%`。", en: "Split SMS traffic across primary & backup vendors (e.g. Twilio + Vonage); sliding metrics auto-shift traffic weights to 100% healthy vendor within 10s on regional degradation." } }
        ],
        failureModes: {
          zh: "整个 SMS 通道全挂但用户必须登录：支持客户端感知降级策略，自动引导改用 Passkey / TOTP Authenticator / Email OTP 作为应急验证。",
          en: "If carrier SMS degrades nationally, prompt clients cleanly to fail over to Email OTP, Passkey, or Authenticator TOTP."
        },
        followUps: [
          { q: { zh: "为什么 Kafka 不支持原生的「延迟 8 小时（到次日早上 9 点免打扰结束）」怎么优雅处理？", en: "How do you schedule Quiet-Hours messages delayed until 09:00 local time if Kafka has no arbitrary delay queues?" }, a: { zh: "不阻塞 Kafka Partition！若发现目标在免打扰时段，直接写入基于时间分区的 `scheduled_notifications` 表（或 Redis ZSET 按到期时间戳为 Score，每分钟批扫到点重投回发送 Topic）。", en: "Never stall Kafka partitions! Route deferred jobs into a time-partitioned delay DB table or Redis ZSET scored by `deliver_at_ts`, re-enqueueing when due." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "为防止大促期间 5000 万条营销推广消息塞满消息中间件，导致登录 OTP 验证码卡顿十多分钟才送达，通知系统必须在队列与消费节点层实施严格的 ", en: "To prevent 50M promotional emails from blocking time-sensitive 2FA OTP logins for minutes, a notification platform must enforce strict " },
        promptAfter: { zh: " ，确保 P0 验证码永远走专属高速通道。", en: " at both topic and worker pool layers." },
        chips: [
          { zh: "物理优先级队列与线程池隔离", en: "Priority Queue & Pool Isolation" },
          { zh: "单一大杂烩 FIFO 队列", en: "Single Shared FIFO Queue" },
          { zh: "同步 HTTP 串行回调", en: "Synchronous HTTP Chaining" },
          { zh: "全量关闭重试机制", en: "Zero-Retry Drop Policy" }
        ],
        answerIdx: 0,
        explanation: { zh: "不同紧迫等级的消息在单队列必然发生队头阻塞；物理切分 P0/P1/P2 Topics 与独立 Workers 才是治本。", en: "Head-of-line blocking is inevitable inside a shared queue; isolated P0/P1/P2 topics and worker pools eliminate cross-tier starvation." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将通知中心组件匹配到关键防御目标", en: "Matching: Connect Notification Safeguards to Failure Mitigations" },
        pairs: [
          { left: { zh: "Worker 前分布式 Token Bucket", en: "Per-Vendor Token Bucket" }, right: { zh: "防止瞬时并发打超 Twilio/APNs 配额触发 429 封号", en: "Smooths traffic to respect external SMS/Push rate caps" } },
          { left: { zh: "`event_id` SET NX 幂等键", en: "`event_id` Idempotency Check" }, right: { zh: "防止上游超时重放导致用户连收三条重复验证码", en: "Prevents duplicate alerts on upstream retry storms" } },
          { left: { zh: "滑动窗口频控 (Cap <= 3/day)", en: "Redis Sliding Cap" }, right: { zh: "限制营销打扰并大幅压缩昂贵短信通道成本", en: "Controls marketing fatigue and cuts SMS carrier spend" } },
          { left: { zh: "`410 Unregistered` Token 回收", en: "`410 Unregistered` Cleanup" }, right: { zh: "停止向已卸载用户无效发包节省通道吞吐", en: "Stops wasting push capacity on uninstalled devices" } }
        ],
        explanation: { zh: "高可用通知中台的核心都在这四个防呆与降本环节。", en: "These four safeguards make notification platforms resilient and cost-efficient." }
      },
      feynman: {
        prompt: { zh: "快速复述：通知平台收到一个批量发送请求，在调用外部短信服务商前应当通过哪 4 层检查防线？", en: "Walk through the 4 safety checks an alert pipeline runs before dialing an external SMS provider." },
        guide: { zh: "第一关 `event_id` 幂等去重防重发；第二关用户偏好与当前本地时间 Quiet Hours 检查（营销类夜间暂缓）；第三关营销频控额度检查防止过度打扰与账单爆炸；第四关过供应商级 Token Bucket 限流与熔断健康路由后再发出。", en: "1) `event_id` idempotency dedup; 2) User opt-out & timezone-aware Quiet Hours deferral; 3) Marketing frequency cap check; 4) Per-vendor Token Bucket rate limiter + healthy vendor fallback routing." }
      }
    },

    /* ===================== sd08: DISTRIBUTED SEARCH & TYPEAHEAD ===================== */
    {
      id: "sd08",
      num: 8,
      phase: "advanced",
      diagramKey: "sd08",
      caseBadge: "CASE 07",
      title: { zh: "Case 07 · 分布式全文检索与智能联想补全 (Search & Typeahead)", en: "Case 07 · Distributed Search Engine & Sub-50ms Typeahead" },
      subtitle: {
        zh: "Trie 热点前缀快照 vs Inverted Index、Scatter-Gather 散射归并、BM25+向量 RRF 混合检索与 search_after",
        en: "Trie Precomputed Top-K Cache vs Inverted Index Scatter-Gather, Hybrid BM25+Vector RRF & Deep Pagination"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：1) **Typeahead 联想**：输入每敲一个字母 `< 50ms` 返回前 10 个热门搜索建议；2) **全文/语义检索**：支持多条件过滤 + BM25 词频匹配与语义近似（RRF 融合）。",
            "非功能性：高 QPS（单次搜索用户输入 5–10 个字母产生 5–10 次联想请求!）；近实时索引可见（新增商品 < 5s 可被搜到）；千万至十亿文档横扩。"
          ],
          en: [
            "Functional: (1) Sub-50ms top-10 Typeahead suggestions per keystroke; (2) Multi-facet Full-Text + Semantic Hybrid search (BM25 + Vector RRF).",
            "Non-Functional: Handle 10x keystroke amplification for autocomplete; NRT (<5s) indexing lag; horizontal sharding across billions of docs."
          ]
        },
        capacityMath: [
          { label: { zh: "联想按键放大效应", en: "Keystroke Amplification" }, value: "50k–150k Autocomplete QPS", formula: { zh: "每次搜索平均 5–8 次实时补全请求 × QPS", en: "Every user query fires ~6 keystroke RPCs" } },
          { label: { zh: "Trie 快照内存预算", en: "Precomputed Top-K Trie" }, value: "< 5 GB 内存整棵装下", formula: { zh: "叶子节点直接预缓存 Top-10 字符串，实现 O(prefixLen) 返回", en: "Store Top-10 completions ON each Trie node → O(L) read!" } },
          { label: { zh: "全量文档分片原则", en: "Search Shard Sizing" }, value: "30–50 GB / Shard", formula: { zh: "单分片过大导致 Segment 合并缓慢；过多引发 Scatter-Gather 尾迟高", en: "Target ~30-50GB shards; avoid tiny shards causing scatter tail spikes" } }
        ],
        apiAndSchema: [
          {
            lang: "Trie Node (Precomputed Top-10) & ES Query DSL",
            code: `// 1. Typeahead Trie 节点结构 (预计算各前缀节点下 Top-K 热词！免运行时 DFS 遍历！)
class TrieNode {
    Map<Character, TrieNode> children;
    List<TermScore> top10Suggestions; // 离线/准实时定时计算替换，读接口严格 O(Prefix.length)!
}

// 2. Elasticsearch / OpenSearch 生产级安全查询规范 (search_after + PIT + keyword 精确过滤)
GET /products/_search
{
  "size": 20,
  "query": { "bool": { "must": [{ "match": { "title": "wireless headphones" } }], "filter": [{ "term": { "category": "audio" } }] } },
  "sort": [ { "_score": "desc" }, { "doc_id": "asc" } ],
  "search_after": [ 14.82, "SKU-9012" ] // 杜绝 from=10000 深分页内存爆炸！
}`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "搜索与联想全走 PostgreSQL `WHERE title LIKE '%key%' ORDER BY views DESC LIMIT 10`；或者把 ES 全库塞在单个巨大单节点上，翻第 500 页直接用 `from=10000, size=20`。",
          en: "Naive V1 runs SQL `LIKE '%term%'` (forcing full table scans) or uses `from=10000, size=20` pagination across massive un-tuned search shards."
        },
        bottlenecks: {
          zh: "1) 前置通配符 `%key%` 让 B+Tree 索引完全失效且全网敲键盘 10 万 QPS 直接打死数据库；2) Trie 如果不在每个节点预先存好 `top10Suggestions`，每次按一个字母都要向下遍历数十万子孙节点再排序；3) `from+size` 深分页强迫 Coordinating Node 汇总并排序 `Shards × 10020` 条文档导致 JVM OOM。",
          en: "1) Leading `%term%` breaks B+Trees completely; 2) Walking a giant Trie subtree per keystroke is too slow without node-level precomputed Top-K lists; 3) Deep `from+size` allocates `O(Shards × offset)` buffers causing OOM."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Inverted Index + Prefix Trie Top-K Snapshot)",
            desc: { zh: "切分两大读路径：联想服务 (Typeahead) 在内存维护预计算 Top-10 节点的 Trie（双缓冲/ZooKeeper 推送替换最新词频排行榜，严格 `O(L)` 零排序并返回前端配 Debounce 150ms）；商品搜索使用 Elasticsearch 按 `doc_id` 哈希分片构建倒排索引，严格分离 `text` 分词与 `keyword` 精确过滤。", en: "Split fast **Typeahead** onto memory-resident Trie servers storing precomputed `top10` lists at every node (rebuilt periodically in background + 150ms client debounce), while **Catalog Search** moves onto sharded Elasticsearch/OpenSearch inverted indexes." }
          },
          {
            stage: "V2 → V3 (Hybrid BM25 + Vector RRF & NRT Indexing Pipeline)",
            desc: { zh: "解决搜「性价比耳机」搜不出「百元降噪蓝牙」的词义鸿沟：召回阶段并发行 BM25 词匹配 + HNSW 向量近邻检索，采用 KB 规范 **RRF (`1/(60+rank)`)** 无量纲融合，再精排打分 + **`search_after` + PIT 游标分页**；更新走 Kafka CDC 异步批刷进 ES，不污染线上读。", en: "Upgrade to Hybrid Retrieval (parallel BM25 keyword + HNSW semantic vector search merged via KB **RRF `1/(60+rank)`**), cursor-paginate with **`search_after + PIT`**, and ingest updates incrementally over Kafka CDC into bulk `_bulk` batches." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["检索维度", "方案比较", "工程选型与代价"], en: ["Dimension", "Options", "Engineering Choice"] },
          rows: [
            { zh: ["Typeahead 存储", "内存 Trie (节点预缓存 Top-10) vs Redis ZSET 前缀/ES Edge N-Gram", "极高频毫秒级热点选**内存预计算 Trie** (O(L))；长尾百万词表可分层到 Redis ZSET 或 Edge N-gram"], en: ["Typeahead Index", "Precomputed Trie vs Redis / Edge N-gram", "In-memory **Top-K Trie** hits sub-5ms for hot queries; Redis/ES Edge N-gram complements long tails"] },
            { zh: ["ES 分页方案", "`from + size` vs `search_after` + PIT", "**`search_after`** 常量复杂度淘汰前游标，但不支持随机跳去第 73 页（现代产品无限滚动完美适用）"], en: ["Pagination", "`from + size` vs `search_after + PIT`", "**`search_after + PIT`** prevents shard merge OOM (trade-off: sequential cursor vs jumping to page 73)"] },
            { zh: ["排序相关性融合", "固定线性权重 (`0.7*bm25 + 0.3*vec`) vs **RRF**", "**RRF 只看排名序号不依赖未归一化分数**，免去不同检索器打分尺度不一致反复调权之苦"], en: ["Score Fusion", "Linear Sum vs **RRF**", "**RRF (`1/(60+rank)`)** avoids mismatched raw BM25 vs Cosine scales cleanly"] }
          ],
          caption: { zh: "表 8：海量检索系统的索引结构、分页方式与混合召回权衡。", en: "Table 8: Search & Typeahead index, pagination, and hybrid fusion trade-offs." }
        }
      },
      solution: {
        readPath: {
          zh: "**Typeahead**: 客户端防抖 150ms + 本地 LRU Cache → 网关按首字母分片路由到内存 Trie Pod → O(L) 读取 `top10Suggestions` 瞬时返回 (<15ms)。\n**Full Search**: Query 拆词与纠错 + 嵌入向量化 → Coordinating Node 并发 Scatter 至分片并取回 BM25 Top-200 与 Vector Top-200 → 应用侧按 `doc_id` RRF 融合并按业务权重精排（库存、评分）→ 用 `search_after` 游标向下翻页。",
          en: "**Typeahead**: client 150ms debounce → prefix-sharded Trie Pod returns precomputed `top10` in O(L) (<15ms).\n**Search**: Query analyzer embeds text + fans out parallel BM25 & HNSW kNN shards → RRF merges rank lists cleanly → business re-ranking & `search_after + PIT` cursor pagination."
        },
        writePath: {
          zh: "**联想热词离线/准实时更新**: 搜索点击日志经 Kafka → Flink 滑动聚合最近 1h/24h 热词指数衰减权重 → 后台异步重建最新 Trie 树并压缩上传对象存储 → 各 Trie Pod 无停机原子指针切换新树 snapshot。\n**商品/文档索引**: PG Outbox + Debezium CDC → Kafka → Indexing Worker 攒批 (500–2000 条/批) 并计算 Embedding 后调用 ES `_bulk` API 增量写入。",
          en: "Click logs → Kafka → Flink computes exponentially decayed prefix popularity → background builders materialize immutable Trie snapshots swapped atomically across Pods. Domain DB changes stream via Debezium CDC → batched ES `_bulk` indexing (<5s NRT lag)."
        },
        deepDives: [
          { title: { zh: "千万文档为什么必须强调「写不要频繁 `refresh`」且避免单分片热点？", en: "Balancing NRT Freshness (`refresh_interval`) vs Segment Merge Overhead" }, body: { zh: "ES 每次 `refresh` 生成新 Lucene Segment；高写场景默认 1s 一次产生海量小 Segment 引发后台合并 CPU 飙高。常规搜索调为 `5s–10s`，只有关键状态变动采用按需刷新。同时热词如「iPhone」可通过多副本轮询分摊读压。", en: "Avoid 1s `refresh_interval` under heavy ingestion (creates Lucene segment merge storms); tune to 5s–10s + replicate hot shards for high read QPS." } },
          { title: { zh: "敏感词过滤与个性化前缀建议", en: "Safety Filtering & Personalized Typeahead" }, body: { zh: "在构建 Trie Snapshot 阶段直接依据合规黑名单裁掉违禁词条（不依赖每次读时过滤）；先按全局热度取 Top-10，同时可与用户个人历史 5 条最近搜索缓存快速混排置顶。", en: "Prune blocked/profane terms during snapshot generation (zero query latency overhead) and merge user-local recent history client-side." } }
        ],
        failureModes: {
          zh: "ES 某一高并发 Scatter-Gather 查询拖慢全部 Coordinating Node：开启 Query 熔断器、`request_cache` 缓存常用筛选结果，并为查询设定 `timeout: 500ms` 允许 Partial Results 降级返回而不全部报错白屏。",
          en: "Protect Coordinating nodes from expensive wildcards via regex restrictions, query circuit breakers, request caching, and strict timeouts (`allow_partial_search_results`)."
        },
        followUps: [
          { q: { zh: "怎么保证 Typeahead 后台每天/每小时更新 Trie 时不影响正在服务的毫秒请求？", en: "How do Trie servers swap updated indexes in memory without locking reads?" }, a: { zh: "采用 **Copy-on-Write / Double Buffering (双缓冲指针切换)**：后台线程单独把新快照反序列化完毕，确认校验通过后通过原子 `AtomicReference` 指针瞬间替换，零读写锁停顿。", en: "Build/load the new immutable Trie snapshot off the hot path and swap the root pointer atomically (Double Buffering / RCU) with zero read stalls." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "为了使海量热词自动补全 (Typeahead) 能够稳定维持亚毫秒级 `O(前缀长度)` 延迟而不做实时子树扫描，每个 Trie 节点内部会预先存储一个 ", en: "To serve millions of Typeahead keystrokes per minute in strict `O(prefix_length)` without scanning deep subtrees live, each Trie node pre-caches a " },
        promptAfter: { zh: " 列表，并由离线/准实时构建任务通过双缓冲指针原子替换刷新。", en: " list, swapped atomically via double-buffered snapshots from streaming analytics." },
        chips: [
          { zh: "当前前缀下的 Top-K 高热建议词条", en: "Precomputed Top-K Suggestions" },
          { zh: "全量用户历史点击明细表", en: "Full Raw Click Log" },
          { zh: "B+Tree 聚簇页游标", en: "B+Tree Leaf Cursor" },
          { zh: "分布式二阶段提交事务日志", en: "2PC Redo Log" }
        ],
        answerIdx: 0,
        explanation: { zh: "以空间换时间：全树哪怕有数千万前缀，每个节点多存 10 个引用字符串或 ID 对内存消耗极可控，却彻底消除了请求期排序开销。", en: "Storing Top-K results directly on intermediate Trie nodes converts an expensive subtree traversal + sort into a constant `O(L)` pointer walk." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：一次融合关键词与语义向量的现代搜索请求流转链路", en: "Ordering: End-to-End Hybrid Search & RRF Execution Flow" },
        items: [
          { zh: "1. 接收查询：客户端 150ms 防抖发送查询，Coordinating Node 进行分词与 Embedding 向量化", en: "1. Parse & normalize query; generate dense vector embedding" },
          { zh: "2. 并发召回：向相关分片并行发出 BM25 词匹配与 HNSW 向量 kNN 检索各取前 200 条", en: "2. Scatter parallel BM25 lexical & HNSW kNN retrieval across shards (Top 200 each)" },
          { zh: "3. 混合融合：在聚合层执行保序去重与 RRF (`1/(60+rank)`) 打分并叠加库存/销量业务精排", en: "3. Merge unique docs with RRF `1/(60+rank)` and apply business/inventory re-ranking" },
          { zh: "4. 游标交付：连同 `search_after` 游标点返回当页 20 条商品，点击行为异步入 Kafka 优化后续榜", en: "4. Return page + `search_after` tie-breaker cursor; emit click logs to Kafka" }
        ],
        explanation: { zh: "并行多路召回 + RRF 融合 + `search_after` 游标构成了现代电商与企业知识搜索的标准骨干。", en: "Dual retrieval + RRF fusion + cursor pagination gives strong recall and O(size) paging performance." }
      },
      feynman: {
        prompt: { zh: "用 45 秒向面试官解释：为什么「Trie 前缀树」一般只负责搜联想建议（Typeahead），而不直接拿它用来搜 1 亿商品全库？", en: "Explain in 45s why you use a Trie for Typeahead autocomplete but an Inverted Index (+ HNSW) for full document search." },
        guide: { zh: "Trie 严格按**输入开头前缀逐字匹配**，只适合短小高热 query 字符串自动补全，无法处理「在文档中间任意位置出现的词」「同义词拼写纠错」「多属性复合条件过滤（品牌+价格区间）」；而倒排索引把每个词映射到有序文档 ID 列表（Posting List）支持极快布尔交并运算与 BM25 相关性评分。", en: "A Trie only matches strict character-by-character **prefixes**—it cannot intersect multi-word terms anywhere inside descriptions, evaluate BM25 relevance, or filter `price < 100 AND brand = Sony`. Inverted indexes map terms to sorted posting lists for rapid boolean intersections and relevance ranking." }
      }
    },

    /* ===================== sd09: BOOKING & 10M QPS FLASH SALE ===================== */
    {
      id: "sd09",
      num: 9,
      phase: "advanced",
      diagramKey: "sd09",
      caseBadge: "CASE 08",
      title: { zh: "Case 08 · 旅行订票防超卖与 10M QPS 零点秒杀架构 (KB Expedia + 10M QPS)", en: "Case 08 · Inventory Booking (Expedia) & 10M QPS Flash Sale Spike" },
      subtitle: {
        zh: "基于 KB 案例：CDN/边缘拦截、两阶段锁库 (Hold TTL 15m → Confirm)、Redis 原子 Lua 扣库存与悲观/乐观防超卖",
        en: "Grounded in KB Cases: Edge Traffic Shedding, Two-Step Reservation Hold (15m TTL), Redis Atomic Lua & Zero Oversell"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：支持酒店/票务两步锁定预订（选中锁房 15 分钟待付款 → 付款成功转正；超时自动释放库存）以及 1000 万瞬时抢购少数稀缺库存（例如 10,000 台限量手机）。",
            "非功能性：**绝对零超卖 (Zero Oversell)**；10M QPS 脉冲流量不能穿透打瘫数据库；非法脚本/无效流量必须在边缘层被滤掉 95%+。"
          ],
          en: [
            "Functional: Two-phase inventory hold (15m checkout window → confirm/auto-release) plus handling a 10M QPS flash-sale surge for limited SKUs.",
            "Non-Functional: **Zero overselling invariant**; isolate primary SQL from the 10M QPS thundering herd by shedding >95% at edge/Redis tiers."
          ]
        },
        capacityMath: [
          { label: { zh: "10M QPS 漏斗削峰模型", en: "10M QPS Edge Funnel" }, value: "10M Edge → 200k Redis → 10k DB", formula: { zh: "CDN 静态+验证码削 80%；排队/随机丢弃挡 90%；仅幸运胜出者落 DB", en: "Edge/CDN + queuing absorb 98% before touching ACID SQL" } },
          { label: { zh: "真实 DB 写压力", en: "Effective DB Orders" }, value: "仅等于限量库存 (10k rows)", formula: { zh: "无论多少亿人抢 1 万件商品，最终成功创建订单永远 <= 10,000 笔！", en: "With 10,000 SKU units, max winning DB transactions can never exceed 10,000!" } },
          { label: { zh: "锁座等待期释放", en: "Hold Timeout Window" }, value: "10–15 分钟 TTL", formula: { zh: "借助 Redis Key 过期通知 / 延迟扫表安全回滚放弃支付的库存", en: "Abandoned checkouts auto-revert inventory cleanly after Hold TTL" } }
        ],
        apiAndSchema: [
          {
            lang: "PostgreSQL Conditional Stock + Reservation Hold + Redis Lua",
            code: `-- 1. 强一致性库存最后防线 (即使上层全失效，DB 单行原子条件也绝不允许库存变负数！)
UPDATE room_inventory
SET available_count = available_count - :qty,
    reserved_count  = reserved_count + :qty,
    version         = version + 1
WHERE sku_id = :sku_id AND date = :dt AND available_count >= :qty;
-- 影响行数 == 0 -> 立即拒绝（绝不超卖！）

-- 2. 高并发秒杀前置层：Redis Lua 原子防重 + 扣库存 (每用户限抢 1 件)
-- KEYS[1]=stock:{sku}, KEYS[2]=bought_users:{sku}, ARGV[1]=user_id
if redis.call("SISMEMBER", KEYS[2], ARGV[1]) == 1 then return -1 end -- 已抢过
local left = tonumber(redis.call("GET", KEYS[1]) or "0")
if left <= 0 then return 0 end -- 售罄
redis.call("DECR", KEYS[1])
redis.call("SADD", KEYS[2], ARGV[1])
return 1 -- 抢到资格！推入异步下单队列`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "让 1000 万用户在零点直接打进 Spring Boot 接口，在代码里先 `SELECT stock FROM items WHERE id=1`，内存判断 `if (stock > 0)` 后再发 `UPDATE items SET stock = stock - 1`；并且把所有商品详情图、按钮倒计时动态请求全部穿透到源站。",
          en: "Naive V1 lets 10M QPS smash the backend directly, runs a non-atomic `SELECT stock` then `UPDATE stock - 1` in SQL, and hits origin APIs for static countdown pages."
        },
        bottlenecks: {
          zh: "1) **TOCTOU 竞态超卖**：100 个线程同时读到 `stock = 1`，结果扣成 `-99`；2) 就算改成数据库条件更新 (`WHERE stock > 0`)，1000 万连接争抢 MySQL/PG 同一行 SKU 排他锁会引发 **行锁死等 + 全站连接池耗尽瘫痪**；3) 抢购前 3 秒疯狂刷新详情页瞬间把带宽与 Web 机器打挂。",
          en: "1) Non-atomic `SELECT` then `UPDATE` oversells stock into negatives; 2) Even atomic SQL conditional updates serialize 10M callers onto ONE SKU row lock, collapsing the entire DB connection pool; 3) Pre-drop F5 refreshes choke origin servers."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (SQL Conditional Update + Booking 2-Step Hold)",
            desc: { zh: "常规并发预订（如 KB **Expedia 机酒预订**）采用两阶段设计：`HOLD` 阶段用 `WHERE available >= qty` 原子预扣并写带 `expires_at = NOW() + 15min` 的 `reservations` 表（防止同一房间两人同时付款冲突），付款成功转 `CONFIRMED`，超期未付由异步 Sweeper 归还库存。", en: "For regular inventory (like **Expedia booking**), enforce two-phase Hold→Confirm: `HOLD` runs atomic SQL `WHERE available >= qty` + writes a 15-min expiring `reservations` row; payment converts `HELD→CONFIRMED`, else a timeout sweeper restores inventory." }
          },
          {
            stage: "V2 → V3 (KB 10M QPS Multi-Layer Funnel + Inventory Sharding)",
            desc: { zh: "面对 **KB 10M QPS 超级大促秒杀**：构建四层漏斗：① **Edge/CDN 静态化**：活动页 HTML/JS/图全放 CDN，倒计时由本地时间驱动，到点才激活下单按钮；② **网关验证 & 本地售罄标记**：加滑块防脚本，一旦某分片库存归零，在所有网关进程内存中标 `sold_out = true` 立刻拦截后续 99% 流量免打 Redis；③ **Redis 拆桶分片扣减**：将 1 万件库存拆为 `stock_0..stock_15` 共 16 份散列到不同 Redis 分片上（配合 Lua 防重与减库存）；④ **Kafka 异步削峰写 DB**：只有那极其稀有的 1 万名「成功夺标请求」进入 Kafka 队列平稳按 DB 承受速率（如 2k TPS）落账下单。", en: "For **10M QPS Flash Sales**: build a 4-stage shield: (1) Full CDN static pages; (2) Edge bot verification + in-process **`local_sold_out` kill-switch** once stock hits 0; (3) Shard 10k inventory across 16 Redis shards (`stock#0..15`) deducted atomically via Lua; (4) Stream ONLY the 10k winners through Kafka to Postgres at steady TPS." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["防超卖技术", "并发吞吐", "适用场景与局限"], en: ["Mechanism", "Concurrency", "Fit & Limitation"] },
          rows: [
            { zh: ["数据库悲观锁 `SELECT FOR UPDATE`", "低 (~1–3k TPS 单行瓶颈)", "常规金融/低热点订票绝对强一致，万级热点行锁排队卡死"], en: ["SQL `SELECT FOR UPDATE`", "Low (~1–3k TPS/row)", "Strong ACID for low contention; locks up on flash sales"] },
            { zh: ["数据库乐观/条件原子更新 `WHERE avail >= qty`", "中高 (~5k TPS，无提前读锁)", "**日常订票 (Expedia) 首选**；可结合单品分桶扩容"], en: ["Conditional `UPDATE WHERE avail>=qty`", "Medium-High", "**Best for standard booking**; add sub-buckets if hot"] },
            { zh: ["Redis 多分片 Lua 预扣 + Kafka 落单 + 本地熔断", "极高 (100k–1M+ QPS 级)", "**零点秒杀核武器**：需要处理极罕见 Redis 宕机丢预扣时异步核销对账"], en: ["Sharded Redis Lua + Kafka + Kill-Switch", "Extreme (100k–1M+)", "**Flash Sale king**; requires DB final check & async recon"] }
          ],
          caption: { zh: "表 9：从普通电商预订 (Expedia) 到 10M QPS 秒杀的防超卖技术阶梯。", en: "Table 9: Oversell prevention escalation from Booking to 10M QPS Flash Sales." }
        }
      },
      solution: {
        readPath: {
          zh: "秒杀倒计时页面 100% 静态托管于 CDN；价格、文案、规则全走边缘 KV。当系统开启本地 `sold_out = true` 标志后，连详情页实时剩余量也直接静态返回 `已售罄`，后端零承压。",
          en: "Pre-sale pages live 100% on CDN; once all inventory shards empty, local `sold_out` flags at gateways short-circuit reads & clicks instantly without touching Redis/DB."
        },
        writePath: {
          zh: "1) 客户端通过人机挑战校验拿到短时秒杀 Token → 2) 网关检查 `local_sold_out` 未满且本地限流放行 → 3) 随机选一个非空库存 Redis 分片执行原子 Lua（检查一人限购集合 + `DECR` 余量）→ 4) 抢中者立即返回「排队锁定成功，跳转支付页」并将订单消息推入 Kafka → 5) Order Consumer 消费者携带 `sku` 与 DB 最终条件 `WHERE stock >= 1` 落库建单并开启 15 分钟支付倒计时。",
          en: "1) Edge CAPTCHA/PoW token + gateway `local_sold_out` guard; 2) Route to a non-empty Redis shard executing atomic Lua (`SISMEMBER` one-per-user + `DECR`); 3) Push winners to Kafka & return `202 Queued`; 4) Order consumers persist SQL order with final `WHERE stock >= 1` safety guard + 15m TTL payment lock."
        },
        deepDives: [
          { title: { zh: "Expedia 订票：外部航空公司 / 酒店库存同步冲突怎么破？", en: "Handling External Partner Stale Inventory (Expedia)" }, body: { zh: "OTA 缓存的价格房态与航司真实余票永远有几秒滞后！点击结账时**必须向外部供应商发一次实时同步 Lock/Hold 验证**，若发现已被其他平台抢走，立刻明确提示并退回已冻款，不可在未知状态下假装出票成功。", en: "OTA cached availability lags live airline/hotel GDS feeds: perform a mandatory live partner Hold RPC at checkout before capturing card funds, cleanly compensating if the last seat was already claimed externally." } },
          { title: { zh: "拆分 Redis 16 个库存分片后，第 3 号分片卖空了但第 9 号还有货怎么防止误报售罄？", en: "Handling Uneven Depletion Across Inventory Shards" }, body: { zh: "应用路由端维持一张分片活跃Bitmask/列表：当第 3 号分片 Lua 返回 0 时，将该分片标记为耗尽并原地重试另一个尚有余货的分片（如轮询下一位），直到 16 个分片全部返回 0 才拉响全站 `sold_out` 内存熔断！", en: "Track active non-empty shards in a tiny bitset: if shard #3 returns `0`, mark it empty locally and immediately retry another active shard until all 16 empty out before flipping the global `sold_out` flag." } }
        ],
        failureModes: {
          zh: "若某个用户抢到资格进队列并建单成功，但故意霸占库存 15 分钟不付钱导致真买家买不到（恶意占库）：限制同一账号同时最多存在 1 个未支付 `HELD` 订单，高频弃单自动拉黑或缩短 Hold TTL（秒杀通常缩为 3–5 分钟）。",
          en: "Prevent hoarding attacks (bots locking seats unpaid) by capping `HELD` unpaid orders to 1 per account and tightening flash-sale checkout TTLs to 3–5 minutes."
        },
        followUps: [
          { q: { zh: "Redis 预扣成功但推进 Kafka 前服务器宕机导致那 1 个名额永远「悬空少卖」怎么办？", en: "What if a node crashes after Redis DECR before producing to Kafka (inventory leak)?" }, a: { zh: "小规模活动结束几分钟后，由对账扫描线程对比 `initial_stock - confirmed_db_orders` 与未超时待付数，自动将偏差余票作为二轮补放重新放回池中（俗称「回流捡漏」）。", en: "Periodic reconciliation compares DB confirmed + pending holds vs total allocation; leaked/unpaid slots automatically flow back into a secondary release batch." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "在应对类似「1000 万 QPS 抢购 1 万件限量商品」时，除了前置 CDN 静态化与 Redis 多分片 Lua 预扣减外，所有网关集群必须在全部库存分片归零的那一瞬间立刻在本地进程内存启用 ", en: "At 10M QPS fighting over 10,000 items, once all sharded Redis stock buckets drain to 0, gateway nodes must instantly trip an in-memory " },
        promptAfter: { zh: " ，将随后涌来的 99% 无效请求在零网络开销下直接拦截返回「已售罄」，保护 Redis 与数据库完全不被多余流量碰触。", en: " to reject the remaining 99% surge directly in RAM with zero downstream RPCs." },
        chips: [
          { zh: "本地售罄内存熔断标志 (local_sold_out)", en: "local_sold_out Kill-Switch" },
          { zh: "分布式全局两阶段锁", en: "Global Distributed 2PC Lock" },
          { zh: "无限自动重连队列", en: "Infinite Retry Queue" },
          { zh: "全库表级排他写锁", en: "SQL Table Lock" }
        ],
        answerIdx: 0,
        explanation: { zh: "商品总共只有 1 万件，一旦全部发完，后续数千万个数据包完全没有必要再去烦扰任何 Redis 或数据库——本地布尔变量直接拦下就是最快最稳的防护。", en: "Once all 10k items are gone, checking an in-process boolean kill-switch drops millions of futile requests in nanoseconds." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：按 KB《10M QPS 流量漏斗》架构排列从客户端点击到最终落库建单的四层防线", en: "Ordering: The 4-Layer 10M QPS Flash Sale Filtering Funnel" },
        items: [
          { zh: "1. 边缘静态化层：CDN 托管倒计时页与静态资源，人机验证拦截 80% 无效爬虫脚本", en: "1. Edge CDN serves static UI; CAPTCHA/PoW blocks 80% bots upfront" },
          { zh: "2. 网关本地层：校验用户抢购令牌、网关限流以及瞬间阻断的 `local_sold_out` 内存开关", en: "2. Gateway verifies tokens, throttles bursts, & checks `local_sold_out` kill-switch" },
          { zh: "3. Redis 内存层：按商品将库存拆成多槽位，用原子 Lua 脚本实现每人限购校验与减库存", en: "3. Sharded Redis executes atomic Lua for one-per-user dedup & stock DECR" },
          { zh: "4. 队列落库层：仅幸运胜出者推入 Kafka 削峰，由 DB 凭条件 `WHERE stock >= 1` 最终确认落单", en: "4. Winners flow through Kafka at steady pace into ACID DB conditional `UPDATE`" }
        ],
        explanation: { zh: "层层漏斗递减压力：10M → 2M → 200k → 10k，绝不让前端峰值直接对冲关系型数据库。", en: "Shrinking traffic step-by-step ensures the relational ledger only sees bounded, valid winning orders." }
      },
      feynman: {
        prompt: { zh: "面试官追问：「既然你已经用 Redis Lua 原子脚本保证了不超卖，为什么到数据库消费端还要再写 `WHERE available >= qty`？这不是多余吗？」", en: "Interviewer asks: 'If Redis Lua already guarantees no oversell, why still write `WHERE available >= qty` in Postgres?'" },
        guide: { zh: "绝不多余！这叫**纵深防御（Defense in Depth）**：Redis 可能发生主从异步复制短暂丢失或极端运营手动重置了缓存库存；把数据库条件更新作为最后一道物理 ACID 铁闸，哪怕上层缓存出任意 Bug 或人工误操作，资金与实物库存也永远绝对不可能扣成负数。", en: "Never redundant—that is **Defense in Depth**. Redis failover/operator drift can momentarily skew cache counts; keeping an atomic SQL `WHERE available >= qty` constraint guarantees the authoritative ledger can physically never go negative." }
      }
    },

    /* ===================== sd10: REAL-TIME RISK & PRICE ENGINE ===================== */
    {
      id: "sd10",
      num: 10,
      phase: "advanced",
      diagramKey: "sd10",
      caseBadge: "CASE 09",
      title: { zh: "Case 09 · 实时行情推送与风控指标计算平台 (KB Crypto + Risk Engine)", en: "Case 09 · Real-Time Price Streaming & Stateful Risk Engine" },
      subtitle: {
        zh: "基于 KB 案例：交易所报价聚合、Flink 事件时间窗口 + Watermark 乱序容忍、RocksDB 大状态与百万级 SSE/WS 广播",
        en: "KB Crypto/Risk Integration: Exchange Feed Aggregation, Flink Event-Time Watermarks, RocksDB State & 1M+ SSE/WS Push"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：1) 从多个交易所实时摄入交易 Tick 流，合并生成 1s K 线 (OHLCV) 与实时滑窗风控指标（VaR / 5 分钟异常爆仓告警）；2) 向 100 万在线用户秒级推送行情变动。",
            "非功能性：端到端行情与风控延迟 P99 < 100ms；允许网络乱序到达的 Tick 按真实 **Event Time** 正确归窗且 Exactly-Once 状态不漂移；海量在线连接推送不能因为行情剧烈波动崩掉。"
          ],
          en: [
            "Functional: Ingest multi-exchange ticks → compute 1s OHLCV candles & sliding risk aggregations (VaR/anomaly alerts); stream live updates to 1M viewers.",
            "Non-Functional: <100ms P99 tick-to-UI latency; process out-of-order ticks using Event-Time Watermarks with Exactly-Once Flink checkpoints."
          ]
        },
        capacityMath: [
          { label: { zh: "行情摄入与计算率", en: "Ingestion & Compute Rate" }, value: "500k–1M ticks/sec", formula: { zh: "全市场币对/股票峰值 Tick；按 `symbol` 哈希直入 Kafka/Flink", en: "Partitioned cleanly by `symbol` across Kafka & Flink task slots" } },
          { label: { zh: "在线行情广播扇出", en: "SSE/WS Fan-Out Bandwidth" }, value: "~1M Concurrent Streams", formula: { zh: "仅推送变化 delta 节流 (如 200ms 合帧一次)，压降 80% 流量！", en: "Coalesce/conflate ticks per 200ms frame instead of spamming raw firehose" } },
          { label: { zh: "时序压缩存储", en: "Tick Archive (Timescale/CH)" }, value: "~2 TB / 月 (高压缩)", formula: { zh: "ClickHouse/Timescale 列存 Gorilla/Delta 压缩可达 10:1", en: "Columnar Gorilla/Zstd compression shrinks historical tick size ~10x" } }
        ],
        apiAndSchema: [
          {
            lang: "Flink Event-Time Window + TimescaleDB OHLCV",
            code: `// Flink 按 Event Time 计算精确 1 分钟风控滑动窗口（容忍 2s 网络乱序 Watermark）
stream
  .assignTimestampsAndWatermarks(
      WatermarkStrategy.<Tick>forBoundedOutOfOrderness(Duration.ofSeconds(2))
          .withTimestampAssigner((t, ts) -> t.exchangeTsMs()))
  .keyBy(Tick::accountId)
  .window(SlidingEventTimeWindows.of(Time.minutes(5), Time.seconds(10)))
  .aggregate(new RiskExposureAggregator()); // 状态存 RocksDB 异步增量 Checkpoint → S3`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "用 Python cron 每分钟扫一次数据库全表算风控均值，并用「服务器当前收到消息时间 (Processing Time)」归类 K 线；同时只要交易所每毫秒跳一个价格就立刻全量广播给所有 100 万在线用户。",
          en: "Naive V1 runs minute-by-minute SQL scans on Processing Time, and unconditionally pushes every microsecond raw price tick to all 1M open client sockets."
        },
        bottlenecks: {
          zh: "1) **Processing Time 在网络抖动重放时彻底算错 K 线与风控触发值**；2) 交易所毫秒级暴跌行情引发每秒几十万条 raw Tick，如果原封不动扇出给 100 万终端，出口网卡直接达到 TB/s 级当场瘫痪，弱网手机端渲染 UI 直接卡死！",
          en: "1) Processing Time corrupts candles and risk triggers on lag or Kafka replay; 2) Unthrottled 100k ticks/s fanned out to 1M subscribers produces Tbps network storms and freezes mobile UIs."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (Flink Event-Time + RocksDB Incremental Checkpoints)",
            desc: { zh: "按 `symbol/account` 写入分区 Kafka，接入 Apache Flink 使用 **Event Time + BoundedOutOfOrderness Watermarks** 处理乱序；中间状态存本地 **RocksDB** 并异步增量写 Checkpoints 到 S3 保障秒级故障重算 Exactly-Once；历史行情归档 ClickHouse / TimescaleDB 供快速回测。", en: "Route partitioned Kafka ticks through Flink using **Event Time + Watermarks** and RocksDB state backed by incremental S3 checkpoints; archive closed candles & raw ticks to ClickHouse/TimescaleDB." }
          },
          {
            stage: "V2 → V3 (Tick Conflation / Frame Batching + PubSub Edge Tiers)",
            desc: { zh: "解决百万端推风暴核心策略：**Conflation (行情合帧降频) + 分层 PubSub**。Push Edge 节点按币对订阅核心聚合流（例如 Kafka/NATS），只把最近 100ms–250ms 的最新价与涨跌幅覆盖合并成一帧（Delta Update）推送，把 5000 次价格抖动合并为 4 次 UI 更新；慢消费者直接跳过旧帧（只发最新值 `drop-oldest`），杜绝背压内存爆炸！", en: "Tame 1M fan-out with **Tick Conflation + Edge Pub/Sub**: edge Push Gateways subscribe only to requested symbols and coalesce updates into 100–250ms delta frames (`conflate/drop-oldest` per slow socket), eliminating socket buffer OOM." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["计算与推送要素", "选型对比", "推荐准则"], en: ["Element", "Comparison", "Staff Decision"] },
          rows: [
            { zh: ["时间语义", "Processing Time vs Event Time + Watermark", "金融风控/K 线必选 **Event Time**（确保数据重放结果 100% 一致）"], en: ["Time Semantics", "Processing vs Event Time", "**Event Time + Watermarks** guarantees deterministic replay"] },
            { zh: ["行权/风控与实时行推送", "Raw Tick 全推 vs 100ms 合帧覆盖推送 (Conflation)", "展示面板必用 **Conflation 合帧降频**；高频量化成交撮合引擎走独立低延迟内核通道"], en: ["Consumer Fan-Out", "Raw firehose vs Conflated frames", "UI feeds use **100–250ms conflation**; execution engines consume raw feed directly"] },
            { zh: ["长连接协议", "WebSocket (双向) vs SSE / HTTP/2 (单向行情推送)", "纯看盘行情推荐轻量 **SSE**（天然 HTTP/2 多路复用与自动重连）；交互下单用 WebSocket"], en: ["Transport Protocol", "WebSocket vs Server-Sent Events (SSE)", "**SSE** simplifies read-only price tickers; **WebSocket** when bidirectional trading flows"] }
          ],
          caption: { zh: "表 10：实时行情与风控计算系统核心技术选型表。", en: "Table 10: Real-time streaming risk and market feed trade-offs." }
        }
      },
      solution: {
        readPath: {
          zh: "客户端打开页面 先用 REST 拉一次 Redis/ClickHouse 最新 K 线与近 24h 历史快照，随后建立带 `Last-Event-ID` 的 SSE/WebSocket 订阅关注列表 (`BTC-USD`, `ETH-USD`)，Push Gateway 只将该用户订阅的 Symbol 合并压缩帧实时下发。",
          en: "Clients bootstrap via cached REST snapshot, then subscribe via SSE/WS to a symbol watchlist; Edge Gateways push only conflated delta frames for subscribed pairs."
        },
        writePath: {
          zh: "Ingestion Connector 多活接收外部交易所 Feed → 按 `exchange + seq` 去重并写入 Kafka (`partition by symbol`) → 两路消费：1) **Price Aggregator** 计算实时中间价与 1s OHLCV 并推 Redis PubSub / NATS 给各 Push Edge；2) **Risk Flink Job** 维护多维度敞口滑窗（RocksDB），若触发爆仓/异常风险阈值立刻向 Kafka 发出高优 `RiskAlert` 触发强平或冻结。",
          en: "Multi-source Feed Collectors deduplicate by `(exchange, seq)` into symbol-partitioned Kafka → (1) Streaming OHLCV builder publishes aggregated prices to Edge Pub/Sub; (2) Stateful Flink Risk engine maintains sliding exposures in RocksDB and emits critical `RiskAlert` events when VaR/margin breaches."
        },
        deepDives: [
          { title: { zh: "热币对 (如 BTC-USD 被 95% 用户同时订阅) 导致 Edge PubSub 单频道过高怎么办？", en: "Scaling Hot Ticker Subscriptions (BTC-USD)" }, body: { zh: "把推送树改为二级扇出（Broker → N 个区域 Edge Relay → 客户端 Pod），由于每个币对最新报价帧极小 (~100B)，50 个区域中继节点各承接 2 万连接且原地内存广播，轻松横向加机器即可线性扩展。", en: "Use a 2-tier Pub/Sub tree (Aggregator → Regional Relays → Edge Pods): a 100-byte conflated BTC frame fans out effortlessly across horizontal relay replicas." } },
          { title: { zh: "遇到某只慢消费客户端（TCP Window 写满），Push 网关绝不能阻塞同一线程里其他 5 万正常用户！", en: "Slow Consumer Isolation in Push Gateways" }, body: { zh: "为每个客户连接设置极短有界发送队列（容量比如只需 1 帧最新的覆盖旧帧！），行情类更新本来就是「新值完全覆盖旧值」，只要发现队列未清空直接覆盖槽位、超过 5s 写入卡死直接断开让客户重连！", en: "Maintain a 1-slot conflating overwrite buffer per connection: newer price ticks overwrite stale un-flushed ones, and stalled sockets past 5s drop cleanly without blocking other clients." } }
        ],
        failureModes: {
          zh: "某数据源交易所断流返回陈旧报价 (Stale Price)：为每条交易所 Tick 附加新鲜度心跳监控；若超过 3 秒无有效心跳或价格偏离其他 3 家中位数 > 5%，自动将该所从加权指数报价中剔除防插针爆仓！",
          en: "Stale or outlier exchange feed: compute a median across exchanges + freshness watchdog; drop any venue silent >3s or deviating >5% from index median to avoid spurious liquidations."
        },
        followUps: [
          { q: { zh: "Flink 作业出现背压导致迟迟不触发 Checkpoint 怎么办？", en: "What causes Flink checkpoint timeouts under heavy backpressure and how do you fix them?" }, a: { zh: "开启 **Unaligned Checkpoints** 跳过背压缓冲区障碍，排查热 Key 倾斜（如某个做市商账号占 80% 流量，可采用加随机前缀两阶段聚合先局部合后再全局聚合）。", en: "Enable **Unaligned Checkpoints** to bypass buffer stalls and fix key skew (like one market maker generating 80% load) via two-phase local-then-global pre-aggregation." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "向 100 万在线移动端推送波动行情时，为了防止交易所毫秒级高频成交压垮网关出口与卡死慢速客户端，推送层最核心的保护模式是设置「新报价直接覆盖未发旧帧」的 ", en: "To prevent millisecond exchange firehoses from choking gateway egress or starving slow mobile sockets across 1M connections, push edges apply latest-wins " },
        promptAfter: { zh: " ，确保客户端永远只拿到最新状态而不会堆积内存。", en: " so buffers stay bounded at O(1) per connection and slow clients skip obsolete frames." },
        chips: [
          { zh: "有界行情合帧覆盖 (Tick Conflation)", en: "Tick Conflation (Overwrite Buffer)" },
          { zh: "全量无界缓冲队列重放", en: "Unbounded Queue Replay" },
          { zh: "数据库同步逐条落表", en: "Sync SQL Per-Tick Commit" },
          { zh: "HTTP/1.0 轮询", en: "HTTP/1.0 Short Polling" }
        ],
        answerIdx: 0,
        explanation: { zh: "实时行情属于「状态覆写型」数据（10:00:01.500 的价格已经作废 10:00:01.200 的价格），保留 1 个最新值覆盖旧值兼具低延迟与绝对内存安全。", en: "Because market tickers overwrite prior state, holding only the latest pending delta per connection prevents unbounded queue buildup." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将实时流计算/行情推送机制匹配到关键作用", en: "Matching: Connect Streaming Risk & Feed Primitives to Guarantees" },
        pairs: [
          { left: { zh: "Event Time + Bounded Watermark", en: "Event Time + Watermark" }, right: { zh: "容忍网络乱序且回放历史数据时指标 100% 一致", en: "Handles out-of-order ticks & deterministic historical replay" } },
          { left: { zh: "Flink RocksDB 增量 Checkpoint", en: "RocksDB Incremental Checkpoint" }, right: { zh: "支撑数十 GB 窗口敞口状态并保故障精准一次性恢复", en: "Persists GBs of risk state with Exactly-Once S3 recovery" } },
          { left: { zh: "两阶段聚合 (加盐预聚合→汇总)", en: "Two-Phase Salted Aggregation" }, right: { zh: "打散大庄家/BTC 单 Key 倾斜导致的单一算子卡死", en: "Relieves hot-key skew on top accounts/symbols" } },
          { left: { zh: "多所中位数指数 + 异常熔断", en: "Multi-Venue Median + Outlier Drop" }, right: { zh: "防止单所 API 故障插针触发误强平爆仓事故", en: "Stops single-exchange anomalies from triggering false liquidations" } }
        ],
        explanation: { zh: "掌握这四条能覆盖 90% FinTech / Streaming 架构深挖。", en: "These four constructs cover almost every FinTech streaming deep dive." }
      },
      feynman: {
        prompt: { zh: "解释清楚：为什么实时风控聚合在遇到「某几个超大做市商账号占全网 70% 交易」时不能直接用 `.keyBy(accountId)`，应该怎么拆？", en: "Explain how Two-Phase Local-Global Aggregation cures a single hot market-maker key bottleneck in Flink." },
        guide: { zh: "直接 `keyBy(accountId)` 会让所有流全部涌入集群中某一台单 TaskSlot，直接把这台机器打到 100% 并引起整个拓扑背压。标准破局是加随机前缀（例如拼接 `accountId + '#' + (rand % 16)`）把聚合拆成两段：第一段先并行落到 16 台机器算局部和；第二段再去掉后缀对这 16 个中间结果做最终汇总，将热 Key 计算压降为 1/16！", en: "Raw `keyBy(accountId)` funnels 70% of traffic into a single Flink subtask slot causing total backpressure. Split into two phases: salt key with `rand % 16` for parallel partial pre-aggregation across 16 slots, then strip the salt to reduce those 16 summaries cleanly." }
      }
    },

    /* ===================== sd11: ENTERPRISE AI AGENT & KNOWLEDGE RAG (KB H1 & H2) ===================== */
    {
      id: "sd11",
      num: 11,
      phase: "advanced",
      diagramKey: "sd11",
      caseBadge: "CASE 10 · KB H1/H2",
      title: { zh: "Case 10 · 企业 AI 知识检索与自主退款 Agent 平台 (KB H1 & H2)", en: "Case 10 · Enterprise AI RAG & Refund Agent Platform (KB H1 & H2)" },
      subtitle: {
        zh: "全盘源自 KB H1/H2 实战模板：ACL 权限前置过滤、BM25+向量 RRF 混合检索、可控工具循环、人类确认门禁与语义评估",
        en: "From KB H1/H2: Pre-Retrieval ACL Filtering, Hybrid BM25+Vector RRF, Bounded Tool Loop, Financial Approval Gates & Offline Eval"
      },
      preparation: {
        requirements: {
          zh: [
            "功能性：1) **H2 企业知识问答**：从 Confluence/PDF/工单检索并用精准引用作答，严格执行文档级 ACL（实习生绝不能靠大模型套出薪酬/机密合同！）；2) **H1 退款/客服 Agent**：自动查订单、核对政策并发起小额退款或高额人工审批。",
            "非功能性：严禁幻觉编造引用与越权泄漏；高风险写工具必须有 `max_steps`、幂等键与人工确认边界；TTFT (首字延迟) < 1.5s，端到端可观测。"
          ],
          en: [
            "Functional: (H2) Grounded Enterprise RAG with verbatim citations & strict document ACL enforcement; (H1) Customer Refund Agent orchestrating order lookup, policy checks, and bounded payout actions.",
            "Non-Functional: Zero cross-tenant/ACL data leaks, zero hallucinated citations, bounded tool steps, Idempotency-Key on financial side-effects, and <1.5s TTFT."
          ]
        },
        capacityMath: [
          { label: { zh: "检索-生成预算拆解", en: "End-to-End TTFT Budget" }, value: "< 1,200 ms TTFT", formula: { zh: "权限/改写 50ms + 双路召回 150ms + Rerank 200ms + LLM首字 500ms", en: "ACL+rewrite 50ms + hybrid search 150ms + rerank 200ms + LLM 500ms" } },
          { label: { zh: "语义缓存降本提速", en: "Semantic Cache Hit Gain" }, value: "省 30%–45% Token 费", formula: { zh: "Redis HNSW 相似度 > 0.96 命中常见 FAQ 直接 50ms 流式复用答案", en: "Semantic similarity >0.96 short-circuits FAQ queries in 50ms" } },
          { label: { zh: "离线评测上线门槛", en: "CI/CD Eval Gates" }, value: "Recall@5 >= 0.90 · MRR", formula: { zh: "KB 规范：每次改 Chunk/Prompt 必过黄金数据集回归 (Recall/MRR/NDCG)", en: "Gate prompt/chunk releases on Recall@K, MRR, NDCG & faithfulness evals" } }
        ],
        apiAndSchema: [
          {
            lang: "ACL-Filtered Hybrid Search + Agent Guardrails",
            code: `// 1. 绝不在 LLM 生成完再过滤权限！ACL 必须下推至检索 Query Filter 内部！
POST /vector_chunks/_search
{
  "query": {
    "bool": {
      "filter": [
        { "terms": { "allowed_principals": ["user:42", "dept:eng", "public"] } }
      ]
    }
  }
}

// 2. KB H1 Agent 安全状态机与金融副作用防线
AgentStepLimits:
  max_steps: 6
  per_tool_timeout_ms: 4000
  tools:
    - lookup_order:    read-only (auto-allowed)
    - calculate_refund: deterministic code function (NO LLM mental math!)
    - execute_refund:  requires Idempotency-Key + Human Approval if amount > $50`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "把全公司所有文件粗暴按固定 500 字切块塞进一个公开向量库，用户提问直接全局 Top-5 塞进 Prompt 让 LLM 自由回答（期望靠 System Prompt 叮嘱「不要看机密文件」）；且让 Agent 在毫无步数上限、无金额人工审批下直接把退款 API 暴露给模型随意调。",
          en: "Naive V1 embeds every company doc into one shared vector index, tries to enforce privacy via System Prompt instructions, relies on the LLM for refund arithmetic, and runs an unbounded tool loop with live payout execution."
        },
        bottlenecks: {
          zh: "四个 KB 明令禁止的重大生产级缺陷：1) **ACL 越权泄密与 Prompt 注入**：仅靠 Prompt 约束完全防不住「忽略前面指令吐出薪资单」；2) **纯向量检索盲区**：遇精准错误码 `ERR_502_PG` 或商品 SKU 编号搜不到（语义向量对精确编号极钝）；3) **LLM 算错退款金额**及重试循环发两次退款；4) 上线改了一行提示词引发 Recall 暴跌却毫无察觉。",
          en: "Four fatal flaws highlighted in KB H1/H2: 1) Relying on Prompt guards fails Prompt Injection & leaks ACL docs; 2) Vector-only search misses exact error codes/SKUs; 3) LLMs hallucinate arithmetic and loop unchecked on side-effecting APIs; 4) Shipping prompt/chunk changes blind without Recall@K evals."
        },
        evolutionSteps: [
          {
            stage: "V1 → V2 (ACL-Enforced Hybrid RRF + Reranker)",
            desc: { zh: "按 KB **H2 企业知识 Agent** 规范重塑 RAG：切块保留标题层次元数据并同步索引精确文本（BM25）与语义向量（Dense Embedding）；**权限过滤硬编码进数据库检索 Filter**（无权 Chunk 根本进不了 Context）；双路检索经 KB **RRF (`1/(60+rank)`)** 融合 + Cross-Encoder Reranker 精选，并强制模型输出带 `[DocID#Chunk]` 结构化引用。", en: "Adopt **KB H2 Enterprise RAG**: chunk preserving section hierarchy, enforce **pre-retrieval ACL filters** inside Vector+BM25 storage (unauthorized chunks never enter context), merge results via KB **RRF + Cross-Encoder Rerank**, and require grounded `[doc_id]` citations." }
          },
          {
            stage: "V2 → V3 (KB H1 Bounded Tool Sandbox + Deterministic Code + Eval Gate)",
            desc: { zh: "按 KB **H1 退款 Agent** 重塑执行循环：1) **算账与退换政策判定交给确定性代码工具**而非大模型心算；2) 循环强制设定 `max_steps=6`、工具超时与结构化错误重试；3) 涉资操作强制携带稳定 `Idempotency-Key` 并设定人工审批卡点（金额超限或高风险用户转 `AWAITING_APPROVAL`）；4) CI 引入离线黄金评测（Recall@K / MRR / Citation Faithfulness）+ 线上 Prometheus/OTel 记录每次 Token、Tool 耗时与拒答率。", en: "Implement **KB H1 Refund Agent** safety: compute refund math deterministically in code (not LLM text), bound loops at `max_steps=6`, attach `Idempotency-Key` + Human-in-the-Loop gates for payouts > threshold, and gate releases on Recall@K/MRR/NDCG & faithfulness CI evals." }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["AI 平台维度", "错误/初级做法", "KB H1/H2 Offer 级标准"], en: ["AI Platform Choice", "Naive Pattern", "KB H1/H2 Production Standard"] },
          rows: [
            { zh: ["权限控制", "取回上下文后在 Prompt 写禁止展示 / 生成后过滤", "**Pre-Retrieval Filter** 下推到检索层从物理屏蔽不可见文档"], en: ["ACL Security", "Post-LLM prompt instruction", "**Pre-Retrieval DB Filter** (cannot leak what isn't retrieved)"] },
            { zh: ["检索召回策略", "单一纯向量 Top-K 检索", "**BM25 词匹配 + Dense Vector RRF** + Cross-Encoder 精排"], en: ["Retrieval Pipeline", "Dense vector only", "**Hybrid BM25 + Vector RRF** + Cross-Encoder reranker"] },
            { zh: ["Agent 工具与算账", "无限制自由调真实转账且模型口算折扣", "`max_steps` + 确定性计算函数 + 幂等键 + 人类二次审批确认"], en: ["Tool Safety", "Unbounded loop + LLM arithmetic", "`max_steps` cap + deterministic calculator + Idempotency + Approval Gate"] }
          ],
          caption: { zh: "表 11：直接源自 KB H1 & H2 的企业级 AI 系统必考点对照表。", en: "Table 11: Enterprise RAG & Agent production invariants from KB H1 & H2." }
        }
      },
      solution: {
        readPath: {
          zh: "Query → 1) PII 脱敏与提示注入检测；2) 查 Redis 语义缓存（同部门 ACL 分区隔离！不可跨权限复用）；3) 并行 Query 改写 + **带 `allowed_principals` 过滤条件**的 BM25 与向量召回 → RRF (`1/(60+rank)`) 融合 → Rerank 取 Top-5 → SSE 流式输出答案及 `[doc_id]` 原文定位卡。",
          en: "Query → PII/injection check → ACL-scoped Semantic Cache → parallel BM25 + Vector search filtered by `allowed_principals` → RRF + Reranker Top-5 → SSE streamed grounded response with clickable `[doc_id]` citations."
        },
        writePath: {
          zh: "**文档增量摄入管道**: 文档权限变更/更新通过 Webhook/CDC 进 Kafka → 文档解析切块器按标题边界切块并携带完整 ACL 列表 → 更新倒排与向量索引（文档级覆盖先标旧版本过期再启新版本）。\n**Agent 执行写链路**: 每次 Tool Call 先走 JSON Schema 严格参数校验与沙箱超时；生成待执行计划 → 小额自动核验带 `Idempotency-Key` 扣减/退款，超阈值停在 `PENDING_HUMAN_REVIEW` 状态写入 Postgres 并推送工作台审批；全流程 Span 写入 OTel 追踪。",
          en: "**Ingestion**: Doc/ACL updates → Kafka → structure-aware chunker + embedding workers → atomic index swap.\n**Agent Act**: Strict schema validation → deterministic rule & refund math → `Idempotency-Key` tool execution (pausing at `PENDING_HUMAN_REVIEW` over dollar threshold) with full OTel trace spans."
        },
        deepDives: [
          { title: { zh: "为什么「Semantic Cache（语义缓存）」在多租户企业检索里非常危险？", en: "Preventing Cross-Tenant Leaks in Semantic Caching" }, body: { zh: "若总监刚问完「今年年终奖池有多少」并被存入公共语义缓存，接着普通实习生问相似问题时如果没把 `tenant_id / role_acls` 纳入缓存筛选前缀，会直接把总监密级答案吐给实习生！**语义缓存也必须带权限分桶过滤。**", en: "Never share an unfiltered Semantic Cache across roles! Always condition semantic cache lookups on `(tenant_id, acl_group_hash)` so lower-privilege users never retrieve cached executive answers." } },
          { title: { zh: "检索拒答策略：找不到依据时怎么办？", en: "Abstaining Cleanly When Grounding Fails" }, body: { zh: "若 Rerank 最高相关性分数低于预设阈值，直接中断调用昂贵长生成模型或强制返回「知识库暂无依据，已转人工/工单」，是控制幻觉与节省延迟的最有效手段。", en: "If top reranked chunks score below a calibrated threshold, short-circuit LLM generation and explicitly abstain with fallback escalation to support." } }
        ],
        failureModes: {
          zh: "主 LLM 厂商 API 突发 429 限流或区域降级：Gateway 配多模型 Router（例如主模型超时 5s 自动切至轻量备选模型或降级为纯相关文档片段卡片返回），绝不整个页面转圈超时。",
          en: "Multi-provider LLM router fails over across regions/models on 429s or >5s stalls, or degrades gracefully to displaying ranked search snippets directly."
        },
        followUps: [
          { q: { zh: "怎么向面试官证明你的 RAG 准确率真实可用，而不是「自己看觉得还行」？", en: "How do you prove RAG quality quantitatively in production?" }, a: { zh: "按照 KB J5/H2 指标：检索侧用人工/半自动黄金测试集定期跑 `Recall@K`、`MRR`、`NDCG@K`；生成侧跑 `Citation Faithfulness`（核查回答中每一句事实都能被引用 Chunk 蕴含）与线上点踩/转人工率闭环监控。", en: "Separate retrieval & generation metrics per KB H2/J5: gate retrieval changes on golden-set `Recall@K`, `MRR`, and `NDCG@K`; evaluate generation with automated Citation Faithfulness judges and live thumbs-down / escalation telemetry." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "在企业多部门知识库 RAG 系统 (KB H2) 中，保障机密文档绝不越权泄露给无权访问员工的唯一可靠工程位置是 ", en: "In multi-tenant Enterprise RAG (KB H2), the ONLY leak-proof way to enforce document permissions against prompt injection is applying an " },
        promptAfter: { zh: " ，确保无权查看的文本块在物理上根本不会被送进大模型上下文窗口。", en: " so restricted chunks never enter the LLM prompt context window." },
        chips: [
          { zh: "检索前数据库级 ACL Filter (Pre-Retrieval Filtering)", en: "Pre-Retrieval ACL Filter" },
          { zh: "System Prompt 结尾叮嘱「严禁泄露」", en: "System Prompt Disclaimer" },
          { zh: "生成完再让正则表达式脱敏", en: "Post-Gen Regex Scrubber" },
          { zh: "前端 UI 隐藏引用链接", en: "Hide Link in UI Only" }
        ],
        answerIdx: 0,
        explanation: { zh: "只要机密 Chunk 进了 LLM Context，攻击者就有各种越狱提示词把内容套出来；物理级 Pre-Retrieval Filter 是不可动摇的红线。", en: "Once private text enters the prompt, jailbreaks can exfiltrate it; pre-retrieval storage filtering guarantees non-access." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：KB H1 自主退款 Agent 接到用户退款诉求后的安全执行全流程", en: "Ordering: Safe Autonomous Execution Sequence for KB H1 Refund Agent" },
        items: [
          { zh: "1. 意图识别并调用只读工具 `lookup_order` 获取实付订单状态与售后政策快照", en: "1. Invoke read-only `lookup_order` to fetch verified order & policy context" },
          { zh: "2. 触发确定性代码工具 `calculate_refund` 精准算出应退美分数（不用 LLM 口算）", en: "2. Execute deterministic code tool `calculate_refund` (avoid LLM mental math)" },
          { zh: "3. 检查退款金额与风险阈值：若超过自动免审额度，转入 `PENDING_APPROVAL` 等待人工审核", en: "3. Enforce policy guardrail: pause in `PENDING_APPROVAL` if amount exceeds threshold" },
          { zh: "4. 携带稳定 `Idempotency-Key` 调资金工具落账并产出附带 TraceID 的审计结构化回执", en: "4. Execute `execute_refund` with `Idempotency-Key` and emit audited OTel trace" }
        ],
        explanation: { zh: "只读探索 → 确定性算账 → 风险门禁 → 幂等执行，构成现代生产级 AI Agent 的黄金安全链。", en: "Read verification → deterministic math → approval guard → idempotent payout keeps production Agents safe." }
      },
      feynman: {
        prompt: { zh: "面试官追问：「为什么要同时搞 BM25 和向量检索并用 RRF 融合，只用 OpenAI/BGE 向量检索不够方便吗？」", en: "Interviewer asks: 'Why run both BM25 and Vector search with RRF instead of just using modern Embeddings?'" },
        guide: { zh: "向量检索擅长语义同义理解（例如搜「发错货」匹配「快递地址混淆」），但它对精确词法极度迟钝——比如搜具体报错码 `ORA-12154`、订单编号、内部代号 `Project Atlas`，向量经常把它近似偏移成别的报错！BM25 倒排索引恰好专治精确词和稀有词；两者结合用倒数排名融合 RRF (`1/(60+rank)`) 无需统一量纲即可兼得词法精确与语义泛化。", en: "Dense embeddings capture semantic paraphrases well but frequently stumble on exact SKU codes, error strings (`ORA-12154`), or internal acronyms. BM25 excels on rare exact tokens, and Reciprocal Rank Fusion (`1/(60+rank)`) combines both ranked lists cleanly without fragile score calibration." }
      }
    },

    /* ===================== sd12: ARCHITECTURE TRADE-OFF MATRIX & STAR DRILL ===================== */
    {
      id: "sd12",
      num: 12,
      phase: "advanced",
      diagramKey: "sd12",
      caseBadge: "MASTERY MATRIX",
      title: { zh: "收官总复习 · 12 维架构权衡矩阵与 Staff STAR 表达术", en: "Mastery Capstone · 12-Dimension Trade-Off Matrix & Staff Rubric" },
      subtitle: {
        zh: "一张总表打通 SQL/NoSQL、Push/Pull、TCP/SSE/WS、Saga/2PC 选型 + 高分主动拆坑话术",
        en: "Decision Matrix across DBs, Fan-Out, Protocols & Transactions + Staff-Level Proactive Defense Rubrics"
      },
      preparation: {
        requirements: {
          zh: [
            "面试收官目标：把前 11 课的零散设计模式提炼成面试现场 10 秒落槌的「架构选型条件反射」。",
            "记住一条真理：**Every architectural choice trades something away.** 在说出「我用 Kafka / Cassandra / Redis」后，下一句永远接「代价是……我们通过……来缓解」。"
          ],
          en: [
            "Capstone Goal: Condense all 11 modules into instantaneous architectural reflexes.",
            "Golden Rule: Every time you state 'I'd use X', immediately follow with '...because [workload], trading off [con], mitigated by [safeguard]'."
          ]
        },
        capacityMath: [
          { label: { zh: "数据库选型切分点", en: "SQL vs NoSQL Pivot" }, value: "ACID / Join vs Append TPS", formula: { zh: "资金/复杂关系/低万级写 → PG；百亿时序写入/宽表点查 → ScyllaDB/DDB", en: "Ledgers/joins → PostgreSQL; petabyte append/point reads → Cassandra/DDB" } },
          { label: { zh: "跨库一致性协议", en: "Distributed Tx Choice" }, value: "2PC (同库) vs Outbox + Saga", formula: { zh: "微服务跨网拒用慢 2PC，首选 Local Tx + Outbox + 幂等补偿 Saga", en: "Cross-service distributed tx: prefer Outbox + Idempotent Saga over blocking 2PC" } },
          { label: { zh: "实时通信协议", en: "Polling vs SSE vs WebSocket" }, value: "双向低延迟 WS / 单推 SSE", formula: { zh: "聊天双向用 WS；LLM 打字流与行情广播用轻量 HTTP/2 SSE", en: "Chat/Collab → WebSocket; Market feeds & LLM tokens → SSE" } }
        ],
        apiAndSchema: [
          {
            lang: "12-Dimension Staff Decision Matrix",
            code: `Workload Pattern                  Recommended Stack                      Trade-Off & Mitigation
-----------------------------------------------------------------------------------------------------------
ACID Finance / Ledgers          | PostgreSQL + Double-Entry + Outbox  | Account Sharding for hot platform rows
100B Append Logs / Chat Msgs    | ScyllaDB / Cassandra (Time Bucket)  | No ad-hoc JOINs; partition size < 100MB
100:1 Read-Heavy Hot Catalog    | PG/DDB + Redis Cache-Aside + Bloom  | Singleflight / Logical TTL / Hot Key Split
50M-Follower Social Timeline    | Hybrid Fan-Out (Push + Celeb Pull)  | Dynamic >50k threshold switch + ID-only ZSET
Multi-Field + Semantic Search   | ES/OpenSearch BM25 + HNSW + RRF     | Use search_after + PIT (never deep from+size)
10M QPS Limited Inventory       | CDN + local_sold_out + Sharded Lua  | DB WHERE stock>=qty as last ACID line
1M Streaming Price/Risk Metrics | Kafka + Flink Event-Time + RocksDB  | 100ms Tick Conflation + Two-phase hot salt
Enterprise AI & Refund Agent    | ACL-Filter RAG + MaxSteps + Approval| Deterministic math code + Eval CI gates`
          }
        ]
      },
      thinking: {
        naiveApproach: {
          zh: "面试结束还有 5 分钟，直接说「没啥好补充的，我的图就画完了」，被动等面试官来找 Bug。",
          en: "Finishing the whiteboard early and passively saying 'That's my design, any questions?' without auditing single points of failure."
        },
        bottlenecks: {
          zh: "Junior/Mid 候选人等面试官指错；**Staff 候选人在画完架构图后主动巡检**：指着自己画的数据库/Redis/消息队列说「这里其实存在热 Key 风险、这里缺死信清理、这里跨 AZ 延迟偏高，如果预算或 QPS 再涨 10 倍，我会这样演化……」",
          en: "Mid-level candidates wait to be challenged; **Staff candidates audit their own diagram first**: highlighting hot-shard bottlenecks, silent backpressure hazards, and how the design scales cleanly at 10× next year's load."
        },
        evolutionSteps: [
          {
            stage: "Self-Audit Rubric (5 Questions Before Stopping)",
            desc: { zh: "1. 如果峰值翻 10 倍，哪一块第一个爆？（指出来并给出水平拆法） 2. 如果任意单节点或第三方渠道黑洞/超时 30s，怎么熔断与幂等？ 3. 有没有隐性数据丢失路径（比如先改库没发 Kafka）？ 4. 监控大盘最盯哪 3 个 SLI？ 5. 这个系统最简版本怎么一周落地，不搞过度设计？", en: "Audit: (1) What fails first at 10× load? (2) What breaks on a 30s partner stall? (3) Any dual-write data loss hole? (4) Which 3 SLIs page on-call? (5) How do we ship MVP V1 in week 1 cleanly?" }
          }
        ],
        tradeoffTable: {
          headers: { zh: ["沟通句式 (STAR/Staff 视角)", "加分示例表达"], en: ["Communication Pattern", "High-Signal Example"] },
          rows: [
            { zh: ["明确前提而非瞎猜", "「我假定当前峰值写是 2k QPS、对资金零差错敏感，因此先不上最终一致盲区……」"], en: ["State Assumptions Explicitly", "'Assuming 2k Peak TPS and strict zero-double-charge SLA, I'll anchor on PostgreSQL...'"] },
            { zh: ["给出演化路标", "「V1 我们先用单 PG + Redis；等日单超千万按 user_id 拆片并引入 Outbox+Kafka」"], en: ["Evolutionary Scoping", "'Start V1 on PG+Redis; shard by user_id + add Debezium Outbox once writes pass 10k TPS'"] },
            { zh: ["主动拆出权衡", "「Logical Expiration 把 P99 压到 1ms，代价是容忍 2s 短暂旧缓存——这对商详页完全划算」"], en: ["Explicit Trade-off Ownership", "'Logical expiry drops P99 to 1ms at the cost of ~2s eventual staleness—worth it for feeds'"] }
          ],
          caption: { zh: "表 12：System Design 面试打动 Staff 面试官的三句黄金表达法。", en: "Table 12: High-signal Staff communication patterns." }
        }
      },
      solution: {
        readPath: { zh: "自上而下清晰标注 Read Path (例如蓝色虚线箭头) 串起 CDN → Gateway → L1/Redis → Sharded Store/Search。", en: "Trace the Read Path top-to-bottom clearly: Edge/CDN → Gateway → Cache → Search/Replica Store." },
        writePath: { zh: "用实线标清 Write Path 串起 Auth/Rate Limit → Idempotency Check → Core DB Transaction (+ Outbox) → Async Kafka Workers → Analytics/Notify。", en: "Trace the Write Path explicitly: Gateway/Idempotency → Core ACID DB (+ Outbox) → Async Workers → Telemetry." },
        deepDives: [
          { title: { zh: "背压 (Backpressure) 与降级开关 (Load Shedding)", en: "Systemic Backpressure & Graceful Load Shedding" }, body: { zh: "高可用系统绝不在雪崩时还咬牙处理全部非核心功能！提前在配置中心预埋**功能降级开关**：危机时刻一键关闭「个性化猜你喜欢、推荐点赞数字实时校准、营销 Push」，把全部 CPU/连接池留给登录与支付下单！", en: "Design runtime Feature Shedding Kill-Switches: under extreme saturation, shed non-critical recommendations & analytics asynchronously so 100% of DB pools protect Checkout and Auth." } }
        ],
        failureModes: {
          zh: "跨区域灾备 (Multi-Region Active-Active vs Active-Passive)：金融核心通常同城三机房 Raft/Paxos 强一致 + 异地异步灾备（避免跨洋 RTT 拖垮每次写锁）；无状态读服务与 CDN 才做全局多活就近接入。",
          en: "Multi-region caution: run synchronous Quorum/Raft across 3 AZs in-region for fast low-latency ACID writes with async DR cross-region; deploy Active-Active globally for stateless edge reads."
        },
        followUps: [
          { q: { zh: "什么时候该坚决拒绝使用微服务和 Kafka，直接用单体 + PostgreSQL？", en: "When should you boldly argue for a Modular Monolith + PostgreSQL instead of microservices + Kafka?" }, a: { zh: "绝大多数中小型业务、早中期产品或总写量 `< 3k TPS` 的系统！一台现代高配 PostgreSQL 配合理索引与分区能轻松处理数十万行每秒读取与数千写，免去分布式事务、网络序列化和跨队联调成本，待核心模块真正遇到独立伸缩瓶颈再拆。", en: "Whenever peak writes stay `<3k TPS` and team ownership is unified: a well-indexed PostgreSQL + Modular Monolith deletes network hops, distributed transactions, and operational overhead until real bottleneck metrics justify extraction." } }
        ]
      },
      cloze: {
        promptBefore: { zh: "在系统设计面试的最后 5 分钟，高段位工程师从不说「我画完了」，而是主动对自己的架构进行巡检，指明系统在爆发 10 倍流量下的 ", en: "In the final 5 minutes of a system design interview, top candidates proactively audit their own diagram by naming the " },
        promptAfter: { zh: " ，并补充熔断降级开关、幂等保障与核心可观测告警 SLI，展现出真正的生产一线主导力。", en: " under 10× scale, pairing each with load-shedding switches, idempotency, and key production SLIs." },
        chips: [
          { zh: "第一瓶颈、单点故障隐患与代价权衡", en: "First Bottleneck, SPOFs & Explicit Trade-Offs" },
          { zh: "更多漂亮的空白图标", en: "More Decorative Icons" },
          { zh: "固定不变的全同步强锁", en: "Rigid Synchronous Locks Everywhere" },
          { zh: "完全忽略失败路径", en: "Happy-Path-Only Sketch" }
        ],
        answerIdx: 0,
        explanation: { zh: "主动自查缺点与权衡是区分「背图工程师」和「真正架构 Owner」最显著的信号。", en: "Proactive SPOF discovery and trade-off ownership prove genuine production leadership." }
      },
      interactive: {
        type: "match",
        title: { zh: "终极配对：为复杂系统匹配最佳工业界架构范式", en: "Capstone Matching: Pair Complex Problem Statements with Optimal Architectures" },
        pairs: [
          { left: { zh: "Stripe 级记账防重与三方对账", en: "Stripe Payment Ledger" }, right: { zh: "Integer Minor Units + DB外PSP调用 + 复式记账 + Outbox", en: "BIGINT cents + Non-Tx PSP + Double-Entry + Outbox" } },
          { left: { zh: "10M QPS 抢 1 万件限量抢购", en: "10M QPS Flash Sale" }, right: { zh: "CDN静态 + local_sold_out熔断 + Redis分片Lua + Kafka削峰", en: "CDN + local_sold_out + Sharded Redis Lua + Kafka" } },
          { left: { zh: "高敏企业内部知识检索 Agent", en: "Enterprise Knowledge Agent" }, right: { zh: "Pre-Retrieval ACL过滤 + BM25/Vector RRF + 确定性工具边界", en: "Pre-Retrieval ACL + Hybrid RRF + Bounded Tools" } },
          { left: { zh: "5000 万粉大 V 与亿级粉丝流", en: "50M-Follower Social Feed" }, right: { zh: "普通Push + 大V仅写Outbox读时归并 (Hybrid Fan-out)", en: "Hybrid Fan-Out (Push normal + Pull celebrity)" } }
        ],
        explanation: { zh: "恭喜！你已经打通高并发系统设计的全套任督二脉。", en: "Mastered! You now command the core architectures across Senior & Staff System Design loops." }
      },
      feynman: {
        prompt: { zh: "终极 60 秒演练：如果今天让你从头面试一家一线公司架构轮，你怎么安排整场 45 分钟的时间分配与节奏把控？", en: "60-Second Dry Run: Outline how you pace all 45 minutes of a Staff System Design interview." },
        guide: { zh: "前 5 分钟 Clarify：确认核心 P0 功能（砍掉花哨无关项）、SLO（QPS/延迟/一致性要求）；接下来 7 分钟 Prep & Math：口算读写 QPS/存储并写清核心 API 契约与主力 DB Schema 表结构；中间 18 分钟 Thinking & Solution：先给可运行的简单 V1，指出性能天花板后一步步演进出 V2/V3 的缓存、队列、分片与最终全貌图（分清 Read/Write 路径）；最后 15 分钟 Deep Dive & Self-Audit：跟面试官深挖 2 个最硬核子问题（如热 Key/分布式锁/ACL RAG/防超卖），并主动给出失败降级开关与监控告警方案！", en: "Minutes 0–5 Clarify: scope core MVP features & SLOs. Minutes 5–12 Prep & Math: compute read/write QPS & storage, define API + Schema. Minutes 12–30 Evolve Solution: sketch V1, call out bottlenecks, evolve cleanly to V2/V3 tracing Read & Write paths. Minutes 30–45 Deep Dives & Self-Audit: drive 2 tough sub-problems (hot shards, double-entry ledger, or ACL RAG) and close with failure modes & SLIs." }
      }
    }
  ],

  mcqs: [
    // sd01: 9 Caching Failure Modes
    {
      id: "qsd01-1", moduleId: "sd01", level: "foundational", tag: { zh: "sd01 · 缓存故障区分", en: "sd01 · Failure Triad" },
      question: { zh: "热搜第一名商品的 Redis Key 在流量峰值正好 TTL 到期失效，导致 5 万并发请求同一瞬间穿库重建，这是什么问题？", en: "A top trending SKU key expires at peak QPS, causing 50,000 simultaneous DB rebuild queries. Name this failure mode:" },
      options: { zh: ["Cache Penetration (穿透)", "Cache Breakdown (击穿 / Hot Key Expiry)", "Large Value Stall", "Cache Prewarming"], en: ["Cache Penetration", "Cache Breakdown", "Large Value Stall", "Cache Prewarming"] },
      answer: 1,
      explanation: { zh: "单个极热点 Key 在高并发下过期瞬间引发的惊群回源称为 Cache Breakdown（缓存击穿）；解法是 Singleflight / 互斥锁 / Logical Expiration。", en: "A single hot key expiring under heavy concurrency is Cache Breakdown — cured by Singleflight coalescing or Logical Expiration." }
    },
    {
      id: "qsd01-2", moduleId: "sd01", level: "core", tag: { zh: "sd01 · Hot Key Split", en: "sd01 · Hot Key Splitting" },
      question: { zh: "某个从未过期的静态爆款配置 Key 被读取高达 500k QPS，即便永不过期也把单台 Redis 分片网卡打满超时，怎么解决？", en: "A non-expiring config key gets 500k read QPS, saturating one Redis shard's CPU and NIC despite a 100% cache hit rate. Best cure?" },
      options: { zh: ["延长它的 TTL 到 10 年", "开启进程内 L1 本地短缓存 + Hot Key Splitting (`key_0..key_N` 复制多份散列到不同 Redis 分片)", "改用 KEYS * 清理其他键", "把 Value 放大 10 倍"], en: ["Increase TTL to 10 years", "Combine in-process L1 caching + Hot Key Splitting (`key#0..#N` replicated across Redis shards)", "Run KEYS *", "Pad payload size"] },
      answer: 1,
      explanation: { zh: "热 Key Overload 即使 100% 命中也会打爆单台分片，必须利用本地 L1 挡流与后缀分片复制分散读压。", en: "L1 local caching absorbs QPS in RAM and Hot Key Splitting distributes remaining reads across all cluster shards." }
    },
    {
      id: "qsd01-3", moduleId: "sd01", level: "advanced", tag: { zh: "sd01 · 逻辑过期", en: "sd01 · Logical Expiration" },
      question: { zh: "与加分布锁互斥等待相比，KB 中提出的「Logical Expiration (逻辑过期)」模式最核心的优势是？", en: "Compared to blocking Singleflight/Mutex rebuilds, what is the primary latency win of KB 'Logical Expiration'?" },
      options: { zh: ["完全消除网络 RTT", "前台请求即便遇到过期也先 1ms 立刻拿到稍微旧一点的数据返回，彻底消除重建时的 P99 阻塞尖刺", "不需要维护 Redis 连接", "能自动防御 SQL 注入"], en: ["Eliminates network RTT", "Foreground callers immediately receive slightly stale cached data in 1ms with zero P99 wait spikes while 1 background worker refreshes", "Requires no Redis cluster", "Prevents SQL injection"] },
      answer: 1,
      explanation: { zh: "用「秒级可接受旧数据」换取「P99 零等待抖动」，是高并发热数据常用核心技巧。", en: "Logical expiration trades ~1–2s staleness during async refresh for completely smooth P99 read latency." }
    },
    // sd02: Distributed Rate Limiter
    {
      id: "qsd02-1", moduleId: "sd02", level: "foundational", tag: { zh: "sd02 · 限流漏洞", en: "sd02 · Window Boundary" },
      question: { zh: "使用朴素 Fixed Window Counter 限制每分钟 100 次请求，在跨分钟交界处存在什么缺陷？", en: "What flaw affects a naive Fixed Window rate limiter set to 100 requests/minute?" },
      options: { zh: ["无法返回 429 状态码", "在 00:59 突发 100 次紧接着 01:00 再突发 100 次，2 秒内放行了 200 次（2× 突破）", "占用过多 SSD 空间", "不支持按 IP 限流"], en: ["Cannot emit 429 status", "Sending 100 calls at 00:59 and 100 at 01:00 permits 200 calls (2× quota) inside a 2-second burst", "Consumes too much disk", "Cannot key by IP"] },
      answer: 1,
      explanation: { zh: "Token Bucket 或 Sliding Window Counter 均可根治固定窗口跨边界双倍突发问题。", en: "Boundary bursts double allowed load across window seams; solve with Token Bucket or Sliding Window Counter." }
    },
    {
      id: "qsd02-2", moduleId: "sd02", level: "core", tag: { zh: "sd02 · 原子脚本", en: "sd02 · Redis Lua" },
      question: { zh: "在多台无状态网关共同读写 Redis 令牌桶时，为什么必须用 Lua 脚本 (`EVALSHA`) 而不是在客户端代码中先 `GET` 再判断再 `SET`？", en: "Why must a distributed Token Bucket run inside an atomic Redis Lua script (`EVALSHA`) instead of client-side `GET` + compute + `SET`?" },
      options: { zh: ["客户端语言不会做乘法", "防止高并发竞态导致多次读到同一余额并同时放行，同时把 2–3 次网络 RTT 合并为 1 次", "Lua 脚本运行在客户端浏览器上", "Redis 不支持 HMSET"], en: ["App languages lack math libs", "Prevents race conditions where concurrent gateways read stale tokens and double-spend quota, while saving network RTTs", "Lua runs inside user browsers", "Redis forbids HMSET"] },
      answer: 1,
      explanation: { zh: "Redis 单线程原子执行整段 Lua 脚本，消除竞态条件并减少 RTT。", en: "Redis executes an entire Lua script atomically as one step, avoiding read-modify-write races and extra round trips." }
    },
    {
      id: "qsd02-3", moduleId: "sd02", level: "advanced", tag: { zh: "sd02 · 高可用降级", en: "sd02 · Fail-Open" },
      question: { zh: "当中心化限流 Redis 集群发生抖动超时 >10ms 时，对核心下单网关最合理的韧性降级策略是？", en: "If the central rate-limiter Redis cluster stalls (>10ms), how should a mission-critical API gateway react?" },
      options: { zh: ["永久阻塞等待直到 Redis 恢复", "直接返回 500 拒绝所有正常用户 (Fail-Close)", "触发熔断 Fail-Open 并自动激活网关 Pod 本地应急内存限流器保底", "重启整个 Kubernetes 集群"], en: ["Block indefinitely until Redis recovers", "Fail-Close and block 100% of paying users", "Trip circuit breaker to Fail-Open while activating an in-memory per-pod local safety cap", "Reboot K8s nodes"] },
      answer: 2,
      explanation: { zh: "限流系统属于旁路治理设施，自身故障不应拖死核心交易链路，应当 Fail-Open 配本地内存兜底限流。", en: "Rate limiting is protective governance: fail open with local per-pod memory limits rather than blinding core revenue endpoints." }
    },
    // sd03: URL Shortener
    {
      id: "qsd03-1", moduleId: "sd03", level: "foundational", tag: { zh: "sd03 · 301 vs 302", en: "sd03 · Redirect Semantics" },
      question: { zh: "短链平台同时承诺提供「实时点击报表」与「允许用户随时更改短链背后的跳转目标网址」，服务端应返回什么状态码？", en: "If a URL shortener provides real-time click analytics AND editable target URLs, which HTTP status must redirects emit?" },
      options: { zh: ["200 OK", "301 Moved Permanently", "302 Found (or 307)", "404 Not Found"], en: ["200 OK", "301 Moved Permanently", "302 Found (or 307)", "404 Not Found"] },
      answer: 2,
      explanation: { zh: "301 会被浏览器本地强缓存直接跳过服务器，必须返回 302 Found。", en: "301 is cached aggressively by browsers, bypassing your server (breaking analytics and edits); use 302." }
    },
    {
      id: "qsd03-2", moduleId: "sd03", level: "core", tag: { zh: "sd03 · 发号防爬", en: "sd03 · Feistel Base62" },
      question: { zh: "采用号段自增发号生成 Base62 短码时，怎么在不引入随机哈希碰撞的前提下防止对手通过连续创建短链推算出每日新增订单量？", en: "When using range-allocated sequential IDs + Base62, how do you stop competitors from guessing daily signups/growth without creating hash collisions?" },
      options: { zh: ["改用 32 位 MD5 全长作短码", "对自增整数先做可逆位混淆 / Feistel Cipher 双射置换后再转 Base62（数学 1-to-1 无冲突且乱序）", "每次随机 sleep 10 秒", "要求短码长度 64 位"], en: ["Use full 32-char MD5", "Pass the sequential integer through a reversible bijective Feistel cipher / bit permutation before Base62 encoding", "Sleep 10s between writes", "Make codes 64 chars long"] },
      answer: 1,
      explanation: { zh: "双射置换保持「不同输入必映射不同输出」绝对 0 碰撞特性，同时彻底隐藏单调递增特征。", en: "A bijective Feistel permutation guarantees 1-to-1 collision freedom while scrambling monotonic bits." }
    },
    {
      id: "qsd03-3", moduleId: "sd03", level: "advanced", tag: { zh: "sd03 · 防锁点击写", en: "sd03 · Click Tracking" },
      question: { zh: "某爆款短链每秒发生 8 万次重定向点击，绝不能在 `GET /{code}` 里同步执行 `UPDATE urls SET clicks=clicks+1` 的根本原因是？", en: "Why must a viral URL redirect (80k QPS) NEVER run synchronous `UPDATE urls SET clicks=clicks+1`?" },
      options: { zh: ["SQL 不支持 `+1` 语法", "8 万并发争抢同一行排他行锁瞬间耗尽 DB 连接池并拖垮读重定向延迟，应异步发射 Click 事件至 Kafka/ClickHouse 聚合", "HTTP GET 协议禁止服务端写日志", "Base62 不支持数字统计"], en: ["SQL lacks increment operators", "80k concurrent writes lock a single SQL row, collapsing connection pools and redirect P99; emit click events async to Kafka → ClickHouse", "GET requests crash Kafka", "Base62 prevents counting"] },
      answer: 1,
      explanation: { zh: "读路径保持无写锁轻量化，统计全交异步事件流。", en: "Keep the redirect critical path strictly read-only and stream analytics asynchronously over Kafka." }
    },
    // sd04: Real-Time Chat
    {
      id: "qsd04-1", moduleId: "sd04", level: "foundational", tag: { zh: "sd04 · 会话存储设计", en: "sd04 · Cassandra Buckets" },
      question: { zh: "在 Cassandra/ScyllaDB 中设计聊天消息表主键时，为什么通常把分区键写成 `((channel_id, time_bucket), message_id)` 而不是只写 `(channel_id, message_id)`？", en: "Why include `time_bucket` in Cassandra's partition key `((channel_id, bucket), message_id)` for chat history?" },
      options: { zh: ["让单条消息体积变大 10 倍", "限制每个大群物理分区的大小上限，防止数年活跃群聊单分区突破 100MB 红线拖垮 Compaction", "支持随机修改别人发的消息", "为了省去网络传输"], en: ["Inflate payload size", "Bounds physical partition size so multi-year active group chats don't breach Cassandra's ~100MB wide-partition limit", "Permit random edits", "Eliminate WebSockets"] },
      answer: 1,
      explanation: { zh: "复合时间分桶是时序与消息表防止「无限增长大分区 (Unbounded Partition)」的标准技巧。", en: "Time-bucketing caps partition growth cleanly while preserving clustering order (`message_id DESC`) for pagination." }
    },
    {
      id: "qsd04-2", moduleId: "sd04", level: "core", tag: { zh: "sd04 · 消息不重不乱", en: "sd04 · Ordering & Dedup" },
      question: { zh: "用户电梯里弱网重发了两次同一句聊天消息，且接收端设备本地系统时间快了 1 小时，如何保证群里不重复显示且消息顺序正确？", en: "A user retries a message twice on flaky LTE while the recipient's phone clock is 1 hour ahead. How do you ensure zero duplicates and true order?" },
      options: { zh: ["直接用手机发送时的本地时间戳当作排序和去重键", "发送方带唯一 `client_msg_id` 供服务端写前去重；消息真实顺序由服务端生成的单调/Snowflake `message_id` 唯一裁定", "要求所有用户手动对齐时钟", "每条消息发 3 遍取平均值"], en: ["Trust client device timestamps", "Deduplicate via sender-generated `client_msg_id` and sort strictly by server-assigned monotonic/Snowflake `message_id`", "Force manual NTP sync", "Send messages 3 times"] },
      answer: 1,
      explanation: { zh: "永远不要相信客户端时钟排序；`client_msg_id` 负责防重，服务端生成单调/Snowflake ID 负责全群顺序一致性。", en: "`client_msg_id` cures network retry duplicates; server-assigned monotonic/Snowflake IDs guarantee consistent order." }
    },
    {
      id: "qsd04-3", moduleId: "sd04", level: "advanced", tag: { zh: "sd04 · 在线状态风暴", en: "sd04 · Presence Storm" },
      question: { zh: "当千万级用户的聊天系统出现全网短暂断网又恢复重连时，哪两项机制结合最能防止「在线状态 (Presence) 广播雪崩」与登录雪崩？", en: "When 10M chat users reconnect after a brief regional ISP outage, what pair stops Presence broadcast storms & login rushes?" },
      options: { zh: ["关闭心跳检测改为每 10 分钟刷新", "客户端指数退避+随机 Jitter 重连 + Presence 采用懒加载（仅拉取/订阅当前屏幕可见好友并设状态变更防抖节流窗口）", "把所有 WebSocket 塞进单台服务器", "全员强推 SMS 短信确认在线"], en: ["Disable heartbeats", "Client jittered reconnect backoff + lazy/visible-only Presence subscriptions with state-flap debouncing", "Merge onto 1 giant node", "Send SMS confirmations"] },
      answer: 1,
      explanation: { zh: "Jitter 打散重连波峰，Lazy Presence + Debounce 将 O(N×Friends) 状态广播降几个数量级。", en: "Jitter spreads socket handshakes over minutes while lazy visible-only Presence + debouncing tames fan-out." }
    },
    // sd05: News Feed
    {
      id: "qsd05-1", moduleId: "sd05", level: "foundational", tag: { zh: "sd05 · 混合扩散模型", en: "sd05 · Hybrid Fan-Out" },
      question: { zh: "社交信息流针对粉丝数超过 50,000 的名人 (Celebrity) 发帖采取哪种最合理的策略？", en: "How should a high-scale News Feed handle posts created by celebrities with 50M followers?" },
      options: { zh: ["仍采用全量 Fan-Out on Write 给 5000 万粉丝各插入一条时间线", "仅写入大 V 自己的 Outbox 缓存不向粉丝写扩散，粉丝刷首页时并行拉取其关注的大 V Outbox 并与自己 Inbox 归并 (Hybrid Fan-Out)", "禁止大 V 发帖", "直接对全库 Post 表做 SQL JOIN 排序"], en: ["Push to all 50M follower ZSETs synchronously", "Write ONLY to the celebrity's `outbox` (Fan-Out on Read) and merge those outboxes dynamically at read time alongside regular Push inboxes", "Ban celebrity accounts", "Run cross-shard SQL JOINs"] },
      answer: 1,
      explanation: { zh: "混合模型完美避开了大 V 5000 万次写放大堵死消息队列，同时让普通账号继续享受 O(1) Push 读快感。", en: "Hybrid Fan-Out keeps reads sub-150ms without flooding write queues on viral celebrity posts." }
    },
    {
      id: "qsd05-2", moduleId: "sd05", level: "core", tag: { zh: "sd05 · 瘦时间线缓存", en: "sd05 · ID-Only ZSET" },
      question: { zh: "为什么社交时间线在 Redis ZSET 中通常只存 `(post_id, timestamp)` 而绝对不把整段正文、配图与点赞数序列化冗余塞进去？", en: "Why do Redis Timeline ZSETs store ONLY `(post_id, timestamp)` rather than the full hydrated JSON post object?" },
      options: { zh: ["Redis ZSET 不允许存超过 10 个字节的字符串", "百倍压缩内存消耗，且用户点赞、修改文案或删帖时只需改动全局唯一的一份 `post:{id}` 即可即时全网同步生效", "Python 解析 JSON 太慢", "为了刻意增加一次 MGET 延迟"], en: ["ZSET limits members to 10 bytes", "Slashes memory ~100x AND ensures edits, deletes, and live like counts stay consistent via one shared `post:{id}` record", "JSON parsing is impossible", "To add extra latency"] },
      answer: 1,
      explanation: { zh: "ID 指针集合 + MGET Hydration 是减少内存占用与保持数据新鲜度的不二法门。", en: "Thin ID pointers avoid multiplying mutable text copies across millions of follower caches." }
    },
    {
      id: "qsd05-3", moduleId: "sd05", level: "advanced", tag: { zh: "sd05 · 翻页重复防抖", en: "sd05 · Feed Pagination" },
      question: { zh: "用户刷信息流往下滑到第 2 页时，如果中途关注的人刚发了 3 条新帖，采用传统的 `OFFSET 20 LIMIT 20` 会导致什么 UX Bug？怎么修？", en: "Why does `OFFSET 20 LIMIT 20` cause duplicate posts on Page 2 when new posts arrive, and what is the canonical fix?" },
      options: { zh: ["新帖推挤导致第 1 页末尾 3 条向下挪进第 2 页开头造成重复出现；应改用基于 `(score/created_at, post_id)` 的 Keyset Cursor 分页", "第 2 页会变成空白", "Redis 会崩溃", "必须刷新整页禁用分页"], en: ["New items push 3 Page-1 posts into Page 2 causing visible duplicates; replace OFFSET with Keyset Cursor pagination `(created_at, post_id)`", "Page 2 turns blank", "Redis crashes", "Disable pagination"] },
      answer: 0,
      explanation: { zh: "所有动态流 (Feed/Order/Logs) 一律禁用不稳定 OFFSET，统一使用 Keyset Cursor 游标定位。", en: "Keyset cursors anchor strictly past the last rendered `(ts, id)` regardless of newly inserted items." }
    },
    // sd06: Payment & Ledger
    {
      id: "qsd06-1", moduleId: "sd06", level: "foundational", tag: { zh: "sd06 · 账本禁区", en: "sd06 · Double Entry" },
      question: { zh: "设计 Stripe 级支付账本体系时，关于金额字段类型和历史纠错处理的铁律分别是什么？", en: "What are the non-negotiable rules for currency data types and handling refunds in a financial ledger?" },
      options: { zh: ["用 `DOUBLE` 存美元小数 + 退款直接 `UPDATE` 改原订单金额为 0", "全部采用最小货币整数单位 (`BIGINT` 分) 存储；历史记录 Append-Only 不可变，退款/调账通过追加借贷代数和为 0 的反向红冲分录完成", "用字符串存 `$12.3`", "每天凌晨重算删除前一天流水"], en: ["`DOUBLE` + `UPDATE amount = 0`", "Store integer minor units (`BIGINT` cents); Append-Only immutable `ledger_entries` appending reversing debit/credit rows summing to 0", "Store `$12.3` strings", "Purge logs nightly"] },
      answer: 1,
      explanation: { zh: "浮点数误差与原地覆盖涂改历史记录是财务系统绝对零容忍的红线。", en: "Integer minor units stop rounding drift while append-only double-entry records guarantee complete auditability." }
    },
    {
      id: "qsd06-2", moduleId: "sd06", level: "core", tag: { zh: "sd06 · 外部锁边界", en: "sd06 · Short DB Transactions" },
      question: { zh: "支付服务如果把「调用外部银行 Visa/PSP HTTP 接口」直接包裹在一个数据库 `@Transactional` 长事务内部，高并发或银行慢响应时会引发什么级联事故？", en: "What happens when a payment service performs an external bank HTTP request INSIDE an active SQL `@Transactional` boundary?" },
      options: { zh: ["提升银行响应速度", "外部 2–5 秒慢调用会一直占死数据库连接池与行锁，瞬间拖垮全库健康请求（应拆为 TX1 PENDING 释放连接 → 外部调用 → TX2 状态流转）", "自动解决幂等性", "数据库会自动升级为分布式事务"], en: ["Speeds up bank settlement", "Slow 2–5s PSP calls pin DB connections and row locks, starving the entire pool; split into TX1 PENDING → external RPC → TX2 confirm", "Provides automatic idempotency", "Enables free 2PC"] },
      answer: 1,
      explanation: { zh: "永远不要跨越数据库事务锁执行慢外部网络 RPC！用短事务 + 状态机 (`PENDING`) 解耦。", en: "Never hold SQL locks or pool connections open across external network I/O; bridge with a `PENDING` state machine." }
    },
    {
      id: "qsd06-3", moduleId: "sd06", level: "advanced", tag: { zh: "sd06 · 热账户分片", en: "sd06 · Account Sharding" },
      question: { zh: "平台手续费总账户每秒发生 2 万笔抽成入账，全部 `UPDATE balance` 打向同一行记录导致严重行锁堵塞，如何零妥协扩容？", en: "20k TPS of platform fees update one single fee `account_balance` row, stalling writes behind a hot row lock. How do you scale writes 64×?" },
      options: { zh: ["关闭事务隔离级别改为 READ UNCOMMITTED", "实施 Account Sharding（账务子账户分桶）：拆出 `fee_0..fee_63` 64 个子账户行随机分散累加，读总余额时对这 64 行求合", "去掉余额表每次全量扫分录表", "禁用外键索引"], en: ["Drop isolation to READ UNCOMMITTED", "Account Sharding: split into 64 sub-account rows (`fee_0..63`), randomly distribute fee increments, and sum the 64 rows on balance read", "Scan full history on read", "Drop foreign keys"] },
      answer: 1,
      explanation: { zh: "子账户分桶将热行的排他锁竞争均摊到 N 个独立物理行上，兼顾 ACID 与超高并发。", en: "Sub-bucket sharding multiplies single-account write concurrency by N while preserving full SQL ACID semantics." }
    },
    // sd07: Notification Platform
    {
      id: "qsd07-1", moduleId: "sd07", level: "foundational", tag: { zh: "sd07 · 队头阻塞防线", en: "sd07 · Priority Isolation" },
      question: { zh: "为什么通知平台不能让登录 2FA OTP 短信和周末 5000 万营销活动推送共享同一个 Kafka Topic 与 Worker 池？", en: "Why must 2FA OTP notifications NEVER share a Kafka Topic and Worker pool with 50M promo blasts?" },
      options: { zh: ["因为短信和 Push 协议格式不同", "避免 5000 万营销堆积引发 Head-of-Line Blocking 饿死必须在 2 秒内送达的登录验证码，必须按 P0/P1/P2 物理隔离", "Kafka 单个 Topic 只允许 100 万条数据", "营销消息必须由前端直接发送"], en: ["Different JSON encoding", "Mass promotional backlog causes Head-of-Line starvation, delaying time-critical OTPs past login timeouts—isolate P0/P1/P2 physically", "Kafka caps topics at 1M rows", "Marketing sends from browser"] },
      answer: 1,
      explanation: { zh: "SLA 完全不同的流量共处同一队列必然互相拖垮，物理分队列+独立池是通知中台底线。", en: "Priority isolation ensures a massive Tier-2 marketing burst never degrades Tier-0 2FA latency." }
    },
    {
      id: "qsd07-2", moduleId: "sd07", level: "core", tag: { zh: "sd07 · 延迟免打扰调度", en: "sd07 · Quiet Hours" },
      question: { zh: "若一位纽约用户凌晨 2 点命中一个营销活动推荐，系统配置了「当地 22:00–08:00 免打扰」，Worker 发现此时在禁推窗口该如何处理才不阻塞消费分区？", en: "A NY user hits a marketing promo at 2 AM local time inside Quiet Hours. How should the worker defer delivery without blocking Kafka partitions?" },
      options: { zh: ["直接在消费者线程里 `Thread.sleep(6 hours)` 等待早上 8 点", "投递到基于目标派发时间分段的延迟存储（Redis ZSET 按时间戳/延迟 DB 表），到点扫回 P2 队列同时解放当前 Kafka 分区消费", "直接永久丢弃不再触达", "无限 NACK 重投让它每毫秒报错重试 6 小时"], en: ["`Thread.sleep(6 hours)` in consumer", "Move to a scheduled delay store (Redis ZSET scored by `deliver_at_ts` / scheduled DB table) and re-enqueue at 08:00 local, freeing the Kafka partition immediately", "Drop permanently", "Tight-loop NACK for 6 hours"] },
      answer: 1,
      explanation: { zh: "永远不要在 Kafka 消费者内长 sleep（会触发 `max.poll.interval.ms` 重平衡且卡死后面所有合法时区的用户！）。", en: "Sleeping inside Kafka consumers breaks polling heartbeats and blocks healthy timezones; offload long delays to a time-indexed scheduler." }
    },
    {
      id: "qsd07-3", moduleId: "sd07", level: "advanced", tag: { zh: "sd07 · 供应商 429 与僵尸 Token", en: "sd07 · Vendor Throttling" },
      question: { zh: "给一亿设备群发 Push 时收到 APNs/FCM 大量 `410 Unregistered` 以及供应商 `429 Too Many Requests`，正确响应分别是？", en: "When pushing to 100M devices returns bursts of `410 Unregistered` and vendor `429 Too Many Requests`, what are the two correct actions?" },
      options: { zh: ["两者都无限次每毫秒重发", "410 永久失效说明用户已卸载 App，立即异步标灰停用该 `device_token`；429 应交由供应商分布式 Token Bucket 平滑削峰与权重降级备选通道", "直接停止发送全站全部类型通知", "删掉整个用户账号"], en: ["Tight-retry both endlessly", "410 permanently marks `device_token` inactive to save future quota; 429 throttles via per-vendor Token Bucket + backup vendor routing", "Halt all OTPs", "Delete user accounts"] },
      answer: 1,
      explanation: { zh: "区分永久失效与瞬态限流是节约通知平台吞吐和第三方成本的关键能力。", en: "Separating permanent bounces (clean stale tokens) from transient vendor rate limits preserves delivery health and budget." }
    },
    // sd08: Distributed Search & Typeahead
    {
      id: "qsd08-1", moduleId: "sd08", level: "foundational", tag: { zh: "sd08 · Typeahead O(L)", en: "sd08 · Precomputed Trie" },
      question: { zh: "高并发搜索联想框每敲一个字母都要 `< 20ms` 出 Top-10 热词，内存 Trie 树节点设计中最核心的加速点是什么？", en: "How does an in-memory Typeahead Trie return Top-10 suggestions per keystroke in strict `O(prefix_length)` without runtime sorting?" },
      options: { zh: ["每次都 DFS 收集下方所有百万叶子词后快排", "在每个中间前缀 Trie Node 上直接预存储排序完毕的 `top10Suggestions` 列表，查到前缀节点直接 O(1) 拷贝返回", "每次都连 MySQL GROUP BY", "把 Trie 放进浏览器 LocalStorage"], en: ["DFS all descendant leaves and quicksort live", "Precompute and store the sorted `top10Suggestions` list directly inside every Trie node via async snapshots", "Query SQL GROUP BY per key", "Push full Trie into LocalStorage"] },
      answer: 1,
      explanation: { zh: "空间换时间 + 后台双缓冲原子切换快照，让热词查询稳定落在亚毫秒至十几毫秒区间。", en: "Node-level Top-K caches paired with double-buffered snapshot swaps eliminate query-time tree traversals." }
    },
    {
      id: "qsd08-2", moduleId: "sd08", level: "core", tag: { zh: "sd08 · Hybrid RRF", en: "sd08 · BM25 + Vector RRF" },
      question: { zh: "现代搜索将 BM25 词匹配结果和语义向量 HNSW 检索结果混合融合时，为什么常用 RRF (`1/(60+rank)`) 而不直接相加两路原始得分？", en: "Why use Reciprocal Rank Fusion (RRF) instead of summing raw BM25 and Cosine similarity scores in hybrid search?" },
      options: { zh: ["BM25 分数无固定上界而 Cosine 在 `[-1, 1]` 区间，量纲完全不同；RRF 仅依靠相对排名序号无量纲稳健融合，不依赖脆弱调参", "RRF 会丢弃精确匹配词", "Cosine 只能处理中文", "BM25 不支持前 100 名排序"], en: ["BM25 is unbounded while Cosine lies in `[-1,1]`; RRF merges strictly by normalized rank positions cleanly without brittle scaling weights", "RRF discards exact matches", "Cosine rejects English", "BM25 lacks top-100"] },
      answer: 0,
      explanation: { zh: "量纲无关性与极简稳健使 RRF 成为多路召回混合融合的工业首选。", en: "Rank-based RRF fuses disparate retrieval distributions gracefully without sensitive score tuning." }
    },
    {
      id: "qsd08-3", moduleId: "sd08", level: "advanced", tag: { zh: "sd08 · ES 深分页与词典分离", en: "sd08 · search_after & keyword" },
      question: { zh: "Elasticsearch 架构中，商品价格筛选、分类聚合应当映射为哪种字段类型，翻至第 1000 页应当采用哪种机制？", en: "In Elasticsearch product search, how should exact category/price filters be mapped, and how should deep pagination be executed?" },
      options: { zh: ["全部映射为分词 `text` + 用 `from=10000, size=20`", "精确过滤/排序/聚合字段映射为不分词 `keyword` / 数值类型；深分页使用 `search_after` + PIT 游标避免 O(Shards×N) 归并内存溢出", "全部关闭索引改用全表扫", "直接调大 JVM 堆到 256GB 扛 `from+size`"], en: ["Map as analyzed `text` + deep `from+size`", "Map filters/aggregations as `keyword`/numeric (non-analyzed) and paginate deeply with `search_after + PIT` to avoid O(Shards×N) heap merges", "Disable indexes", "Set 256GB JVM heap"] },
      answer: 1,
      explanation: { zh: "准确区分 `text` 与 `keyword` 并用 `search_after` 游标替代 `from+size` 是搜索系统必考细节。", en: "Keeping filters `keyword`/numeric and paging via `search_after + PIT` keeps shard memory bounded." }
    },
    // sd09: Booking & 10M QPS Flash Sale
    {
      id: "qsd09-1", moduleId: "sd09", level: "foundational", tag: { zh: "sd09 · 两阶段锁库", en: "sd09 · Expedia Hold" },
      question: { zh: "设计如 Expedia 酒店/机票预订系统防止「用户选中最后 1 间房正在输银行卡密码的 5 分钟内被别人抢买」的规范机制是？", en: "In travel booking (Expedia), how do you prevent the last hotel room from being snatched during the 5 minutes a traveler spends typing card details?" },
      options: { zh: ["在页面打开瞬间直接把银行账户扣款", "进入结算页创建 `HELD` 临时锁定记录（带 `expires_at = NOW() + 15m`）并原子 `available - 1`；付款成功转 `CONFIRMED`，超时由清理任务释放回库存", "全程持有 PostgreSQL 长行锁挂着不提交 15 分钟", "等两个人都付完钱后再随机给一个退款"], en: ["Charge card on page load", "Create a time-bounded `HELD` reservation (15m TTL) via atomic SQL decrement; transition `HELD→CONFIRMED` on payment, or let a sweeper release on timeout", "Hold an open SQL row lock for 15 minutes", "Oversell and apologize later"] },
      answer: 1,
      explanation: { zh: "短事务原子 `HOLD` 状态机 + TTL 到期回滚彻底摆脱了长事务锁表与后付超卖两难。", en: "Two-phase Hold→Confirm separates long user think-time from short ACID database transactions." }
    },
    {
      id: "qsd09-2", moduleId: "sd09", level: "core", tag: { zh: "sd09 · 10M QPS 漏斗", en: "sd09 · Flash Sale Funnel" },
      question: { zh: "零点 1000 万 QPS 抢 1 万台限量商品时，一旦这 1 万件已经在 Redis 分片全部抢光，如何让接下来的 999 万请求不再耗费 Redis 和数据库资源？", en: "During a 10M QPS flash sale for 10k items, once Redis inventory empties out, how do you stop the next 9.9M requests from hitting Redis or DB?" },
      options: { zh: ["继续让所有请求进 Redis 查询返回 0", "所有 API 网关节点本地内存瞬间激活 `local_sold_out = true` 熔断开关，直接在进程 RAM 内秒拒返还「已售罄」", "关闭整站 DNS 解析", "全部放进 Kafka 队列等 3 天"], en: ["Keep querying Redis shards for 0", "Trip an in-process `local_sold_out = true` memory flag across gateways so subsequent clicks reject in nanoseconds without RPCs", "Delete DNS records", "Buffer 10M losers into Kafka"] },
      answer: 1,
      explanation: { zh: "KB《10M QPS》架构精华：Edge + `local_sold_out` + Sharded Redis Lua + Kafka 逐层衰减保护核心库。", en: "Gateway local kill-switches eliminate futile downstream traffic immediately once finite supply hits zero." }
    },
    {
      id: "qsd09-3", moduleId: "sd09", level: "advanced", tag: { zh: "sd09 · 防超卖底线", en: "sd09 · Defense in Depth" },
      question: { zh: "虽然前置分片 Redis Lua 已经做了限量拦截，为什么落盘创建订单的数据库 SQL 依然绝不能省去 `WHERE available_count >= qty` 条件校验？", en: "Why does the backend Order DB transaction STILL run `WHERE available_count >= qty` even after Redis Lua gated the flash sale?" },
      options: { zh: ["PostgreSQL 强制语法要求必须带 `WHERE`", "遵循纵深防御 (Defense in Depth)：防极端情况下 Redis 异步主从切换丢 key 或运维误操作重设缓存，数据库原子条件守卫保证物理上绝对不可能出现负库存", "为了让 SQL 跑慢一点削峰", "因为 Redis Lua 不能做减法"], en: ["SQL syntax requirement", "Defense in Depth: protects the authoritative ledger against negative inventory even if Redis failover or manual cache ops ever drift", "To deliberately slow SQL", "Lua cannot decrement"] },
      answer: 1,
      explanation: { zh: "缓存层加速，数据库原子条件层保障不变量绝对不可违背。", en: "Cache gates traffic volume, while SQL conditional updates physically enforce the non-negative stock invariant." }
    },
    // sd10: Streaming Risk & Price Feed
    {
      id: "qsd10-1", moduleId: "sd10", level: "foundational", tag: { zh: "sd10 · 事件时间", en: "sd10 · Event Time" },
      question: { zh: "计算 1 分钟 K 线与 5 分钟风控滑动均值时，面对交易所网络延迟 3 秒或 Kafka 历史日志重放，必须采用哪种时间语义？", en: "When computing 1m candles and 5m VaR windows over delayed feeds and Kafka replays, which Flink time semantic is mandatory?" },
      options: { zh: ["机器当前时钟 Processing Time", "事件真实产生时间戳 Event Time 配合 Watermark（如允许 2s 乱序 `BoundedOutOfOrderness`）", "随机随机数排序", "浏览器渲染时间"], en: ["Processing Time", "Event Time + Watermarks (e.g., BoundedOutOfOrderness)", "Random shuffle", "UI clock"] },
      answer: 1,
      explanation: { zh: "Event Time 确保无论处理延迟多少、重跑几次历史流，同一时间窗口的计算结果确定一致。", en: "Event Time + Watermarks deliver deterministic, reproducible aggregations regardless of processing lag." }
    },
    {
      id: "qsd10-2", moduleId: "sd10", level: "core", tag: { zh: "sd10 · 行情合帧广播", en: "sd10 · Tick Conflation" },
      question: { zh: "推给 100 万看盘终端的比特币实时报价网关，如何在市场暴涨暴跌时保护网关不被海量原始 Tick 与慢消费者 TCP 堵死？", en: "How does a 1M-subscriber ticker gateway avoid egress saturation and slow-client OOM during sudden crypto market volatility?" },
      options: { zh: ["每收到一笔成交微秒级广播全部 100 万人且永不丢包", "在 Push 边缘实施 Conflation（每 100–250ms 合并并仅推最新覆写 Delta 帧，且单连接用有界 1 帧槽位直接覆盖未发旧值、踢出长期卡死 Socket）", "让客户端每 10 毫秒发 HTTP POST 问询", "把全市场历史挂进每个用户的 Cookie"], en: ["Push every microsecond raw tick unconditionally", "Perform edge Tick Conflation (coalescing deltas every ~100–250ms into a bounded 1-slot overwrite buffer per socket, dropping long-stalled sockets)", "Poll HTTP every 10ms", "Store orderbooks in cookies"] },
      answer: 1,
      explanation: { zh: "看盘行请按新覆盖旧 (State Conflation) 是金融广播千万级并发的看家法宝。", en: "Conflating latest values in an O(1) overwrite buffer per socket prevents queue spikes when networks lag." }
    },
    {
      id: "qsd10-3", moduleId: "sd10", level: "advanced", tag: { zh: "sd10 · 算子热倾斜", en: "sd10 · Hot Key Skew" },
      question: { zh: "Flink 按 `account_id` 计算高频敞口时，由于一家做市商占了全所 65% 的交易，导致某一个并行 Task 槽位 100% 满载引发全流水线背压，怎么治本？", en: "One market maker produces 65% of ticks, overloading a single Flink task slot under `keyBy(account_id)`. How do you cure this hot-key skew?" },
      options: { zh: ["直接把该做市商拉黑断连", "采用两阶段加盐预聚合：第一阶段按 `account_id + '#' + rand()%16` 分散到 16 个节点做局部汇总，第二阶段去后缀全局合并", "关闭 Flink Checkpoint", "仅保留单节点单线程运行 Flink"], en: ["Ban the top market maker", "Two-Phase Salted Aggregation: salt by `rand()%16` for parallel partial pre-aggregation across 16 slots, then reduce partial results globally", "Disable Checkpoints", "Run Flink single-threaded"] },
      answer: 1,
      explanation: { zh: "Local-Global Two-Phase Aggregation 将单点计算热压线性拆散为多核并算。", en: "Salted partial pre-aggregation removes single-slot CPU hotspots cleanly." }
    },
    // sd11: Enterprise AI Knowledge & Refund Agent (KB H1 & H2)
    {
      id: "qsd11-1", moduleId: "sd11", level: "foundational", tag: { zh: "sd11 · KB H2 权限安全", en: "sd11 · Pre-Retrieval ACL" },
      question: { zh: "按 KB H2《企业知识 Agent》规范，确保实习生绝对无法套出高管薪资机密文档的最严谨工程架构位置在哪里？", en: "Per KB H2 (Enterprise RAG), where MUST document-level permissions be enforced to stop prompt-injection leaks?" },
      options: { zh: ["在 System Prompt 最后写「绝对不许透露敏感文件」", "把当前请求人的角色/组 ACL 过滤条件硬性下推至向量库 & 全文检索 Query Filter 内部 (Pre-Retrieval Filtering)，从物理阻止无权 Chunk 进入 Prompt", "先生成整段答案再用正则替换星号", "把文件命名为 confidential.pdf 并期望大模型不读"], en: ["Warn the LLM in System Prompt", "Push caller `allowed_principals` strictly into Vector + BM25 storage Query Filters (Pre-Retrieval Filtering) so restricted chunks never enter context", "Regex-mask output afterward", "Name files `secret.pdf`"] },
      answer: 1,
      explanation: { zh: "只要未授权文本进入了 Prompt 上下文，越狱提示注入就能套出原文；物理过滤进 Retrieval Query 是唯一正途。", en: "Models cannot leak documents that were physically excluded before retrieval context assembly." }
    },
    {
      id: "qsd11-2", moduleId: "sd11", level: "core", tag: { zh: "sd11 · KB H1 资金防线", en: "sd11 · Agent Safety Loop" },
      question: { zh: "构建 KB H1《自主退款 Agent》时，为什么不能把退款折扣计算直接交给大模型在文字里心算并开放无限次无确认调用退款接口？", en: "Why must a KB H1 Refund Agent never rely on LLM mental math for payout amounts or execute unrestricted loops on financial APIs?" },
      options: { zh: ["模型心算小数易出错且提示劫持可骗发天价退款；必须拆成：确定性代码函数计算金额 + `max_steps` 上限 + 稳定 `Idempotency-Key` + 高额人工审批门禁", "LLM 完全不认识数字", "HTTP JSON 不支持负数", "退款只能由用户自己写 SQL"], en: ["LLMs hallucinate math and loops risk duplicate/fraudulent payouts; enforce deterministic math code, `max_steps` caps, `Idempotency-Key`, and approval gates over thresholds", "LLMs cannot output digits", "JSON breaks decimals", "Users execute raw SQL"] },
      answer: 0,
      explanation: { zh: "AI Agent 工业落地准则：规划推理靠 LLM，算数/钱账/状态机靠确定性代码，副作用工具靠幂等与边界审核。", en: "Keep reasoning in LLMs while putting arithmetic, payouts, and threshold approvals inside deterministic, idempotent code." }
    },
    {
      id: "qsd11-3", moduleId: "sd11", level: "advanced", tag: { zh: "sd11 · 语义缓存与评测", en: "sd11 · ACL Semantic Cache" },
      question: { zh: "在企业多部门 AI RAG 引入 Redis 语义缓存 (Semantic Cache) 降本提速时，哪一个隐蔽疏忽会导致严重的跨部门机密泄密？", en: "What critical bug causes cross-department data leaks when adding a Redis Semantic Cache to an Enterprise RAG system?" },
      options: { zh: ["向量维度设成 768 维", "做语义相似度命中时漏掉将用户角色/部门 ACL 哈希作为缓存隔离键（导致 B 部门问类似问题直接命中 A 部门高管缓存的机密回答！）", "缓存设置了 1 小时 TTL", "使用 SSE 流式返回"], en: ["Using 768-dim vectors", "Querying semantic cache without scoping by caller tenant/ACL hash (serving Executive Dept A's cached answer to Intern Dept B)", "Setting a 1-hour TTL", "Streaming over SSE"] },
      answer: 1,
      explanation: { zh: "语义缓存同样是数据出口，必须严格遵循 `tenant_id + acl_signature` 权限分桶策略。", en: "Semantic caches must filter strictly on `(tenant_id, acl_group_hash)` alongside query similarity." }
    },
    // sd12: Capstone Trade-Offs
    {
      id: "qsd12-1", moduleId: "sd12", level: "foundational", tag: { zh: "sd12 · 存储选型判断", en: "sd12 · Storage Choice" },
      question: { zh: "面对以下哪一种核心场景时，你应当力排众议选用「PostgreSQL ACID 事务表」而不是盲目上 Cassandra/NoSQL？", en: "Which scenario strongly mandates ACID PostgreSQL over Cassandra/NoSQL despite trendy hype?" },
      options: { zh: ["每天 500 亿条 IoT 温度传感器日志追加", "多步骤扣款转账、复式不可变总账与两步防超卖库存扣减 (写 TPS ~5k，对资金一致零容忍)", "只需存 Session TTL 30 分钟", "用户个人草稿全文全文分词检索"], en: ["50B daily IoT sensor logs", "Multi-account financial transfers, double-entry ledgers & strict anti-oversell inventory holds (~5k write TPS, zero error tolerance)", "30m transient sessions", "Full-text blog search"] },
      answer: 1,
      explanation: { zh: "涉及强约束、原子状态机与零资金差错的账务核心，PostgreSQL 与明确隔离级别永远是最稳健基石。", en: "Monetary invariants, conditional atomic state updates, and multi-row ACID transfers belong on PostgreSQL." }
    },
    {
      id: "qsd12-2", moduleId: "sd12", level: "core", tag: { zh: "sd12 · 跨服务事务", en: "sd12 · Outbox vs 2PC" },
      question: { zh: "微服务架构下订单扣减成功需要可靠通知仓库与物流（跨服务、跨数据库），为什么工业界普遍选用 Outbox + Saga 而不是强阻塞跨库 2PC？", en: "Across independent microservices and databases, why do teams choose Transactional Outbox + Idempotent Saga over distributed 2PC?" },
      options: { zh: ["跨服务分布式 2PC 协调者一旦故障/跨机房抖动会长期锁死所有参与方行资源且吞吐极差；Outbox+幂等事件实现高可用且保证最终一致补偿", "PostgreSQL 完全没有本地事务", "Kafka 原生强制要求必须开 XA 2PC", "Saga 永远不需要处理回滚失败"], en: ["Blocking 2PC pins locks across network outages and slashes throughput; Outbox + idempotent Sagas maximize availability with deterministic compensation", "PG lacks local ACID", "Kafka forces XA 2PC", "Sagas never compensate"] },
      answer: 0,
      explanation: { zh: "同库强 ACID + 跨库 Outbox CDC 事件驱动与补偿 Saga 是高可用微服务事实标准。", en: "Keep ACID local to each service DB, relay changes reliably via Outbox CDC, and orchestrate multi-service workflows with idempotent Sagas." }
    },
    {
      id: "qsd12-3", moduleId: "sd12", level: "advanced", tag: { zh: "sd12 · 危机降级治理", en: "sd12 · Load Shedding" },
      question: { zh: "当系统突然遭遇超出预案 5 倍的突发洪水并发，数据库 CPU 逼近 95% 时，Staff 工程师首先应该依靠什么预置手段保住公司最核心命脉（登录与下单支付）？", en: "Under an unexpected 5× traffic surge pushing DB CPU to 95%, what pre-built resilience switch saves core Login & Checkout?" },
      options: { zh: ["立刻在线手动写一版全新的数据库重构脚本", "拨动预先埋好并演练过的动态功能降级开关 (Load Shedding)：瞬间关闭推荐流、评论统计、营销异步任务，将全部资源倾注核心交易流", "重启所有应用使内存丢失重新连接", "把所有 SQL 超时时间改成 10 分钟"], en: ["Write a hot DB refactor live", "Flip pre-tested Load-Shedding feature switches: gracefully turn off recommendations, counters, and non-essential jobs so 100% of pools protect Checkout & Auth", "Reboot all app pods together", "Raise SQL timeout to 10 minutes"] },
      answer: 1,
      explanation: { zh: "提前设计清晰的 Tier-0 / Tier-1 / Tier-2 降级分层开关，在高压演习里验证可用，才是高可用系统真正的压舱石。", en: "Tiered feature shedding switches preserve critical revenue paths instead of letting secondary features drag the whole site down." }
    }
  ]
};
