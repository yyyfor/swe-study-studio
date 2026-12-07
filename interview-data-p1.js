/* ============================================================
   Technical Interview Studio (Part 1: Pillars, Intro & Modules i01-i06)
   Grounded in office-ratio-miniapp KB + Senior SWE 2025/2026 Loops
   Java · Python · Kotlin · DSA · Cloud · High-Frequency Middleware
   ============================================================ */

window.INTERVIEW_DATA_P1 = {
  pillars: [
    {
      id: "lang",
      roman: "PILLAR I",
      title: { zh: "核心语言与运行时：Java / Python / Kotlin", en: "Languages & Runtimes: Java / Python / Kotlin" },
      desc: {
        zh: "超越语法背诵，直击 JVM 并发/ZGC/虚拟线程、CPython GIL 与 asyncio 事件循环阻塞、Kotlin 结构化并发与 Flow 背压的底层机制。",
        en: "Beyond syntax trivia: JVM concurrency, ZGC & Virtual Threads, CPython GIL & asyncio traps, Kotlin structured concurrency & Flow backpressure."
      }
    },
    {
      id: "dsa",
      roman: "PILLAR II",
      title: { zh: "数据结构、高频算法与实战编码", en: "Data Structures, Algorithms & Practical Coding" },
      desc: {
        zh: "基于 KB Coding Interview Playbook 的五步解题法（澄清→建模→暴力→优化→防守），覆盖高频模式与 LRU/Jitter Retry/RRF 工程手写题。",
        en: "KB 5-step playbook (Clarify → Model → Brute Force → Optimize → Defend) spanning classic LeetCode patterns & practical engineering coding."
      }
    },
    {
      id: "middleware",
      roman: "PILLAR III",
      title: { zh: "高频中间件与持久化：PG / Redis / Kafka / ES / gRPC", en: "High-Frequency Middleware: PG / Redis / Kafka / ES / gRPC" },
      desc: {
        zh: "吃透 PostgreSQL MVCC 与低停机 DDL、Redis 缓存三大故障与 Redlock Fencing Token、Kafka 惊群与死信队列、ES OOM 与 gRPC HTTP/2。",
        en: "PostgreSQL MVCC & online DDL, Redis cache failures & fencing tokens, Kafka rebalances & DLQ, Elasticsearch doc values, and gRPC over HTTP/2."
      }
    },
    {
      id: "cloud",
      roman: "PILLAR IV",
      title: { zh: "云原生、Kubernetes/AWS 与生产韧性", en: "Cloud-Native K8s/AWS, API Evolution & Observability" },
      desc: {
        zh: "从 kubectl apply 到 etcd/PLEG、K8s CFS CPU 限流、AWS EKS Karpenter 扩缩、API Expand-Contract 与跨 Kafka OpenTelemetry 链路追踪。",
        en: "K8s control plane & PLEG, CFS CPU throttling, EKS Karpenter vs IPAM limits, Expand-Contract APIs, circuit breakers, and OTel tracing."
      }
    }
  ],

  introModule: {
    id: "i00",
    title: { zh: "开始准备：高级工程师面试答题总框架", en: "Start Here: Senior SWE Interview Playbook" },
    subtitle: {
      zh: "机制 → 权衡 → 故障模式 → 可观测性四步答法 + 3 道摸底热身题",
      en: "4-part answer rubric (Mechanism → Trade-Off → Failure Mode → Observability) + 3 warm-ups"
    },
    hook: {
      heading: {
        zh: "为什么背了 200 道八股文，遇到 Senior 面试官追问线上故障还是会卡壳？",
        en: "Why Memorizing Textbook Definitions Fails When Senior Interviewers Probe Production Failures"
      },
      body: {
        zh: "来自知识库《Java Interview Questions》与《Coding Interview Playbook》的核心结论：高级面试官从来不靠「ConcurrentHashMap 是什么」打分，而是通过追问机制边界、生产故障模式与排障证据来区分高中级工程师。回答任何技术题遵循四段式：**1) 解决什么问题与底层机制；2) 关键权衡（Trade-off）；3) 高并发/故障下的失效边界；4) 线上如何监控与排查。** 而手写算法题则严格按 **Clarify → Model → Brute Force → Optimize → Defend** 稳定推进。",
        en: "From the KB playbooks: senior loops don't grade memorized definitions. They probe internal mechanics, concurrency edge cases, and production failure modes. Answer every technical question in 4 beats: (1) Mechanism & problem solved, (2) Trade-offs, (3) Failure modes & boundaries, (4) Production observability. And run every coding problem through Clarify → Model → Brute Force → Optimize → Defend."
      }
    },
    roadmapBullets: {
      zh: [
        "模块 01–04（语言运行时）：Java 并发/Virtual Threads、JVM ZGC & Spring 事务坑、Python GIL/asyncio、Kotlin Coroutines & Flow。",
        "模块 05–07（算法与实战编码）：滑窗/单调栈/二分、树图/Dijkstra/并查集/Trie、DP/回溯 + LRU/退避重试/RRF/Top-K 工程手写。",
        "模块 08–10（数据库与高频中间件）：PostgreSQL MVCC/在线迁移、Redis 穿透击穿雪崩与分布式锁、Kafka/ES/gRPC 深挖。",
        "模块 11–12（云原生与韧性）：Kubernetes 控制面/CFS 限流/AWS EKS Karpenter、API 幂等演进/熔断器/OTel 异步追踪。",
        "内置 60 道大厂高频原声问答 + 多语言可切换代码模板 + 36 道场景测试题 + 12 题综合模拟面试。"
      ],
      en: [
        "Modules 01–04 (Runtimes): Java Concurrency/Virtual Threads, JVM ZGC & Spring traps, Python GIL/asyncio, Kotlin Coroutines & Flow.",
        "Modules 05–07 (DSA & Practical): Sliding Window/Monotonic Stack/Binary Search, Graphs/Dijkstra/UF, DP + LRU/Retry/RRF/Top-K.",
        "Modules 08–10 (DB & Middleware): PG MVCC & zero-downtime DDL, Redis cache failures & locks, Kafka/ES/gRPC deep dives.",
        "Modules 11–12 (Cloud & Resilience): K8s control plane/CFS throttling/AWS Karpenter, API idempotency, circuit breakers & OTel.",
        "Includes 60 Offer-level Q&As, multi-language Java/Python/Kotlin templates, 36 scenario MCQs & a 12-question Mock Interview."
      ]
    },
    calibration: [
      {
        id: "ical-1",
        question: { zh: "你主力面试的技术栈与目标重点是？（不计分，帮助聚焦）", en: "Which runtime stack is your primary interview target? (Ungraded)" },
        options: {
          zh: ["Java / Kotlin 后端（Spring Boot / Ktor + JVM 高并发）", "Python 后端 / 数据与 AI 服务（FastAPI / Asyncio）", "多语言全栈或平台架构（Java + Python + K8s/Middleware）", "偏算法 + 分布式基础底座冲刺"],
          en: ["Java / Kotlin Backend (Spring Boot / Ktor + JVM)", "Python Backend / Data & AI Infra (FastAPI / Asyncio)", "Polyglot Platform / Infra (Java + Python + K8s/Middleware)", "Algorithms + Core Distributed Systems Focus"]
        }
      },
      {
        id: "ical-2",
        question: { zh: "你在过往面试中最容易丢分的环节是？", en: "Which interview stage trips you up most often?" },
        options: {
          zh: ["中间件线上深挖（Kafka 重平衡、Redis 热点与雪崩、PG 锁等待）", "语言并发底层追问（JMM/Virtual Threads、GIL/Asyncio、Flow 背压）", "算法写得出暴力解但卡在优化建模或边界/复杂度防守", "云原生排障（K8s Pod 限流、OOMKilled、gRPC 负载均衡倾斜）"],
          en: ["Middleware failure deep dives (Kafka lag, Redis hot keys, PG locks)", "Runtime concurrency internals (JMM, GIL/asyncio, Kotlin Flow)", "Coding optimization, edge cases, and complexity defense", "Cloud debugging (K8s CFS throttling, OOMKilled, gRPC LB skew)"]
        }
      }
    ],
    warmups: [
      {
        id: "iw-1",
        question: {
          zh: "热身题 1（Java 并发与数据库）：Java 21 上线虚拟线程（Virtual Threads）后，团队把 Tomcat 线程池换成了虚拟线程，但压测发现 PostgreSQL 依然报连接超时甚至打挂。为什么？",
          en: "Warm-Up 1 (Java + DB): After migrating a blocking Tomcat API to Java 21 Virtual Threads, load testing still saturates and crashes PostgreSQL. Why?"
        },
        options: {
          zh: [
            "虚拟线程能低成本承载更多阻塞等待，但并不会增加数据库连接池上限（如 HikariCP max=20），反而可能把并发打满下游且若存在 synchronized 阻塞会固定载体线程",
            "虚拟线程不支持 JDBC 协议",
            "虚拟线程会把 Heap 内存全部移入 Metaspace",
            "Java 21 虚拟线程只支持 CPU 密集型计算"
          ],
          en: [
            "Virtual Threads scale concurrent waiting cheaply, NOT downstream DB pool capacity—and synchronized blocks in JDK 21 can pin carrier threads",
            "Virtual Threads cannot run JDBC sockets",
            "Virtual Threads move all Heap objects into Metaspace",
            "Virtual Threads only accelerate CPU-bound math"
          ]
        },
        answer: 0,
        explanation: {
          zh: "源自 KB《Java 并发与轻量服务实践》：虚拟线程不增加数据库容量！必须配合 Semaphore 限制下游并发、超时和背压。",
          en: "From KB Java guide: Virtual Threads don't expand DB pool capacity—pair them with Semaphore concurrency limits and timeouts."
        }
      },
      {
        id: "iw-2",
        question: {
          zh: "热身题 2（Redis 分布式锁）：客户端用 `SET lock_key token NX PX 10000` 拿到锁后发生长达 15 秒的 JVM Stop-the-World GC 停顿，醒来后直接覆盖写入下游数据库破坏数据。仅靠 Redis 续期看门狗不够，最终极防线是什么？",
          en: "Warm-Up 2 (Redis Lock): A worker holds a 10s Redis lease (`SET NX PX 10000`), pauses for 15s in STW GC, wakes up, and corrupts the DB. What is the canonical safety defense?"
        },
        options: {
          zh: [
            "把 Redis TTL 调成 24 小时",
            "每次发锁附带单调递增的 Fencing Token，并由下游存储引擎校验拒绝旧令牌的写入请求",
            "改用 Python 多线程消除 GC",
            "禁用 Redis 持久化即可解决"
          ],
          en: [
            "Increase Redis lock TTL to 24 hours",
            "Issue a monotonically increasing Fencing Token with each lock and enforce token rejection at the storage layer",
            "Rewrite the worker in multithreaded Python",
            "Disable Redis RDB snapshots"
          ]
        },
        answer: 1,
        explanation: {
          zh: "锁服务本身无法阻止客户端醒来后「自以为还持有锁」的僵尸写入，必须靠存储端校验单调递增 Fencing Token 兜底（同 DDIA Ch 09）。",
          en: "Watchdogs help liveness, NOT absolute safety; only storage-validated monotonic Fencing Tokens reject zombie writes (DDIA Ch 09)."
        }
      },
      {
        id: "iw-3",
        type: "cloze",
        promptBefore: { zh: "编码实战守则：在调用支付接口时，仅仅加上带指数退避和随机抖动（Jitter）的重试循环是不安全的；必须同时传入唯一的 ", en: "Practical coding rule: wrapping a payment API call in exponential backoff + jitter retry is ONLY safe when paired with a stable " },
        promptAfter: { zh: " 并在服务端建立唯一约束，才能避免超时重试造成重复扣款。", en: " enforced by a server-side unique constraint to prevent double charges." },
        chips: [
          { zh: "幂等键 (Idempotency-Key)", en: "Idempotency-Key" },
          { zh: "游标偏移量 (Cursor Offset)", en: "Cursor Offset" },
          { zh: "布隆过滤器 (Bloom Filter)", en: "Bloom Filter" },
          { zh: "静态成员 ID (Instance ID)", en: "group.instance.id" }
        ],
        answerIdx: 0,
        explanation: {
          zh: "源自 KB《面试实验室：编码练习 J4》：对写操作（特别是支付），重试必须与服务端持久化 Idempotency-Key 去重成对出现。",
          en: "From KB Coding Lab J4: retries on mutating endpoints require persistent server-side Idempotency-Key deduplication."
        }
      }
    ]
  },

  modules: [
    /* ===================== i01: JAVA CORE, COLLECTIONS & CONCURRENCY ===================== */
    {
      id: "i01",
      num: 1,
      pillar: "lang",
      diagramKey: "i01",
      title: { zh: "Java 核心、集合与现代并发", en: "Java Core, Collections & Modern Concurrency" },
      subtitle: {
        zh: "record/sealed 建模、HashMap/ConcurrentHashMap 内部桶锁、JMM volatile、线程池与 Java 21/24 虚拟线程",
        en: "record/sealed modeling, ConcurrentHashMap CAS+bins, JMM volatile, ThreadPool backpressure & Virtual Threads"
      },
      thesis: {
        zh: "Java 并发面试的核心不是背诵 API，而是理解内存可见性（happens-before）、锁粒度缩小（CAS + 头节点 synchronized），以及虚拟线程只能优化 I/O 等待吞吐却无法凭空扩大下游数据库容量的资源边界。",
        en: "Java concurrency interviews test memory visibility (happens-before), lock-striping granularity (CAS + bin-head locks), and why Virtual Threads scale waiting I/O without expanding downstream DB pool capacity."
      },
      mentalModel: {
        zh: "把 `ConcurrentHashMap` 看作把整张哈希表拆成桶数组的分片锁；把 `volatile` 看作禁止指令重排与强制刷回主存的内存屏障（但并不给 `count++` 加原子事务）；把 Virtual Thread 看作 JVM 用户态维护的 M:N 轻量协程池。",
        en: "View ConcurrentHashMap as per-bucket sharded locking; volatile as a visibility/ordering barrier (NOT read-modify-write atomicity); and Virtual Threads as JVM-managed M:N continuations parked cleanly on blocking I/O."
      },
      codeTabs: [
        {
          lang: "Java 21+",
          code: `// 1. Sealed + Record 状态建模 (注意 List.copyOf 浅层防御)
sealed interface OrderState permits Pending, Paid, Failed {}
record Pending(String id, List<String> items) implements OrderState {
    Pending { items = List.copyOf(items); }
}

// 2. Virtual Threads + Semaphore 限制下游并发 (防打爆 DB)
try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
    Semaphore dbGate = new Semaphore(32); // 显式保护 DB 连接池
    exec.submit(() -> {
        dbGate.acquire();
        try { return queryDb(); } finally { dbGate.release(); }
    });
}`
        },
        {
          lang: "ThreadPool Guard",
          code: `// 生产线程池禁止使用 Executors.newFixedThreadPool (无界队列易 OOM!)
var pool = new ThreadPoolExecutor(
    8, 16, 60L, TimeUnit.SECONDS,
    new ArrayBlockingQueue<>(500),       // 有界队列控制内存上限
    Thread.ofPlatform().name("biz-", 0).factory(),
    new ThreadPoolExecutor.CallerRunsPolicy() // 背压反压调用方
);`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "HashMap / ConcurrentHashMap 复杂度与临界阈值", en: "HashMap / ConcurrentHashMap Thresholds" },
        expr: "Lookup O(1) avg → O(log N) Red-Black Tree (TREEIFY_THRESHOLD = 8, MIN_TREEIFY_CAPACITY = 64)",
        boundary: {
          zh: "边界警示：ConcurrentHashMap 保证单次 `put/get` 线程安全，但 `if (!map.containsKey(k)) map.put(k, v)` 这类跨两步的复合不变量依然存在竞态！必须使用 `computeIfAbsent` 或显式锁；此外 JDK 21 虚拟线程在 `synchronized` 块内执行阻塞 I/O 会「Pin 住」载体平台线程（JDK 24 JEP 491 才彻底修复）。",
          en: "Boundary: ConcurrentHashMap is thread-safe per operation, NOT across compound check-then-act (`containsKey` + `put`)—use `computeIfAbsent`. Also, JDK 21 Virtual Threads pin their carrier OS thread inside `synchronized` blocking calls (fixed in JDK 24 JEP 491)."
        }
      },
      comparisonTable: {
        headers: { zh: ["并发原语", "核心保障", "最常踩的生产陷阱"], en: ["Primitive", "Guarantee", "Common Production Trap"] },
        rows: [
          { zh: ["volatile", "写后读可见性 + 禁止指令重排 (happens-before)", "不保证 `count++` 等复合操作原子性"], en: ["volatile", "Cross-thread visibility & ordering barrier", "Does NOT make `count++` atomic"] },
          { zh: ["synchronized vs ReentrantLock", "互斥锁；后者支持 tryLock/超时/公平/多 Condition", "JDK 21 虚拟线程里用 synchronized 易导致载体线程固定"], en: ["synchronized vs ReentrantLock", "Mutual exclusion; Lock adds tryLock/Condition", "synchronized pins JDK 21 virtual threads during I/O"] },
          { zh: ["Platform vs Virtual Thread", "OS 1:1 调度 (~1MB 栈) vs JVM M:N 挂载 (~KB 级)", "以为换虚拟线程就能扛无限并发，忽视 DB 连接池打爆"], en: ["Platform vs Virtual", "1:1 OS thread (~1MB) vs M:N JVM continuation", "Assuming virtual threads scale DB pool capacity"] }
        ],
        caption: { zh: "表 1：Java 高频并发原语的核心能力与边界对照（对齐 KB《Java 并发与轻量服务实践》）。", en: "Table 1: Core Java concurrency guarantees and production caveats." }
      },
      gotchas: [
        {
          title: { zh: "使用 `Executors.newFixedThreadPool` 或 `newCachedThreadPool` 导致线上 OOM", en: "Using Default `Executors` Factories With Unbounded Queues or Threads" },
          desc: {
            zh: "`newFixedThreadPool` 默认使用无界 `LinkedBlockingQueue`（任务堆积爆堆内存）；`newCachedThreadPool` 最大线程数 `Integer.MAX_VALUE`（瞬时流量暴涨创建数万 OS 线程爆原生内存）。必须显式用 `ThreadPoolExecutor` + 有界队列 + 拒绝策略。",
            en: "`newFixedThreadPool` uses an unbounded queue (heap OOM); `newCachedThreadPool` spawns up to MAX_VALUE threads (native OOM). Always configure bounded queues + CallerRuns/Abort policies."
          }
        },
        {
          title: { zh: "认为 Java `record` 是深不可变（Deeply Immutable）", en: "Assuming Java `record` Provides Deep Immutability" },
          desc: {
            zh: "`record` 只是浅层不可变（字段引用为 `final`），如果字段持有一个外部传入的 `ArrayList`，调用方依然可以从外部 `.add()` 篡改内部状态！构造器中必须做 `List.copyOf()` 防御性拷贝。",
            en: "Records are shallowly immutable: final references can still point to mutable Lists unless defensively copied in the compact constructor via `List.copyOf()`."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "在 JDK 8+ 的 ConcurrentHashMap 中，写入空桶时直接使用无锁 ", en: "In JDK 8+ ConcurrentHashMap, inserting into an empty bucket uses lock-free " },
        promptAfter: { zh: " 原子指令尝试落位，而发生哈希冲突时仅对该桶的链表/红黑树头节点加 `synchronized` 锁，从而极大提高并发写入吞吐。", en: " , while hash collisions lock only the single bucket head node via `synchronized`." },
        chips: [
          { zh: "CAS (Compare-And-Swap)", en: "CAS (Compare-And-Swap)" },
          { zh: "Segment 分段大锁", en: "Segment Lock" },
          { zh: "ReentrantReadWriteLock", en: "ReentrantReadWriteLock" },
          { zh: "ThreadLocal 本地副本", en: "ThreadLocal Copy" }
        ],
        answerIdx: 0,
        explanation: { zh: "JDK 8 废弃了 JDK 7 的 16 分段锁，改为 Node 数组 + CAS 写空桶 + synchronized 锁单个桶头节点，锁粒度精细到单桶。", en: "JDK 8 replaced Segment locks with CAS on empty bins and fine-grained synchronized locks on individual bin heads." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将 Java 并发与语言机制匹配到其真实行为边界", en: "Matching: Connect Java Concurrency Primitives to Their True Boundaries" },
        pairs: [
          { left: { zh: "Virtual Threads (Java 21)", en: "Virtual Threads (Java 21)" }, right: { zh: "高并发阻塞 I/O 利器，须用 Semaphore 护住下游 DB 连接池", en: "Scales blocking I/O cheaply; pair with Semaphore to protect DBs" } },
          { left: { zh: "volatile 关键字", en: "volatile keyword" }, right: { zh: "保证读写内存可见性与防重排，不保证递增操作原子性", en: "Visibility + ordering barrier; NOT atomic for read-modify-write" } },
          { left: { zh: "HashMap 树化条件", en: "HashMap Treeification" }, right: { zh: "桶链表长度 ≥ 8 且总容量 ≥ 64 时转为红黑树防 O(N) 退化", en: "Converts bin ≥ 8 to Red-Black Tree once table size ≥ 64" } },
          { left: { zh: "sealed + record", en: "sealed + record" }, right: { zh: "有限状态枚举建模 + 浅层不可变载体，配合 switch 穷举检查", en: "Closed state hierarchies + shallowly immutable DTOs" } }
        ],
        explanation: { zh: "吃透这四组边界就能稳稳答出 90% 的 Senior Java Core/Concurrency 追问。", en: "Mastering these 4 boundaries covers the vast majority of Senior Java core & concurrency probes." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：向团队解释「为什么用了 Java 21 虚拟线程后，仍然建议把重度 `synchronized` 换成 `ReentrantLock`，并且仍需要 Semaphore 限流」？",
          en: "Feynman Check: Explain to your team why JDK 21 Virtual Threads still benefit from replacing blocking `synchronized` blocks with `ReentrantLock` and gating DB calls with a `Semaphore`."
        },
        guide: {
          zh: "参考表达：虚拟线程像轻量化协程，在遇到 socket/sleep 阻塞时会被 JVM 卸载并让出底层平台线程。但在 Java 21 中，如果阻塞发生在 `synchronized` 内部或 JNI 里，虚拟线程会被「钉死（Pinned）」在平台线程上无法让出，导致载体线程池枯竭（JDK 24 JEP 491 才解决）。同时，过去大家靠平台线程池大小（比如 200）间接充当了下游限流器；换成能开十万个虚拟线程后，这层天然限流没了，必须用 Semaphore 限制并发请求数，防止同时把数据库连接池打爆。",
          en: "Reference: Virtual threads unmount from OS carrier threads on I/O waits, EXCEPT inside `synchronized` blocks in JDK 21 (carrier pinning, resolved in JDK 24 JEP 491), where `ReentrantLock` prevents starvation. Moreover, moving from 200 platform threads to 100k virtual threads removes accidental concurrency throttling—you must add a `Semaphore` or bounded pool so downstream DBs aren't overwhelmed."
        }
      },
      qaBank: [
        {
          id: "qa-i01-1", diff: "Core",
          question: { zh: "HashMap 和 ConcurrentHashMap 在 JDK 8 中的底层结构与线程安全实现有什么本质区别？", en: "How do HashMap and ConcurrentHashMap work internally in JDK 8+, and where does ConcurrentHashMap still fail atomicity?" },
          offerAnswer: {
            zh: "两者底层均是 Node 数组 + 链表 + 红黑树（链表长度≥8 且容量≥64 树化）。并发安全方面，JDK 8 的 ConcurrentHashMap 放弃了 Segment 分段锁，对空桶插入用 CAS 无锁写入，发生冲突时只对桶头节点加 `synchronized`，`size()` 则采用类似 LongAdder 的分散计数 `CounterCell`。",
            en: "Both use Node array + linked list + Red-Black tree (threshold 8, min capacity 64). JDK 8 ConcurrentHashMap drops Segment locks in favor of lock-free CAS for empty bins, synchronized locks on individual bin heads on collision, and LongAdder-style CounterCells for size()."
          },
          followUp: { zh: "追问陷阱：ConcurrentHashMap 的 `get` 为什么不用加锁？(Node.val 和 next 均用 volatile 修饰保证可见性)；跨多个 key 或两步复合操作仍需 `compute` 或锁。", en: "Follow-up: Why is `get()` lock-free? Node `val` and `next` are `volatile`. Compound check-then-act across steps still requires `compute()` or external locking." }
        },
        {
          id: "qa-i01-2", diff: "Senior",
          question: { zh: "Java 21 虚拟线程（Virtual Threads）如何改变后端服务并发设计？什么时候依然不如 WebFlux 响应式架构？", en: "How do Java 21 Virtual Threads change backend concurrency, and when would you still prefer reactive Netty/WebFlux?" },
          offerAnswer: {
            zh: "虚拟线程让开发者回归直观的「每请求一线程」同步编程模型且具备高并发阻塞 I/O 扩展性（KB 级栈按需伸缩）。但若业务需要复杂流控/背压组合（如多路流合并限速、SSE 背压）、或运行在 JDK 21 且第三方库内部重度使用 `synchronized` 阻塞（尚未升级 JDK 24 JEP 491）时，Netty 事件循环仍更具确定性。",
            en: "Virtual threads restore readable imperative code for blocking I/O at ~KB stack cost. Prefer Netty/WebFlux when you need rich reactive backpressure/stream operators or when legacy libraries in JDK 21 heavily block inside `synchronized` (pre-JEP 491)."
          },
          followUp: { zh: "追问陷阱：不要把巨大的缓存对象放进每个虚拟线程的 `ThreadLocal`（十万个虚拟线程会直接内存爆炸），优先使用 JDK Scoped Values。", en: "Follow-up: Never store large objects in `ThreadLocal` across 100k virtual threads—use Scoped Values instead." }
        },
        {
          id: "qa-i01-3", diff: "Core",
          question: { zh: "`equals` 和 `hashCode` 为什么必须同时重写？只重写一个在 HashMap/HashSet 里会发生什么灾难？", en: "Why must `equals` and `hashCode` always be overridden together, and what breaks in HashMap if you violate the contract?" },
          offerAnswer: {
            zh: "契约规定：两个对象 `equals` 为 true 时 `hashCode` 必须相等。若只重写 `equals` 不重写 `hashCode`，两个逻辑相等的新对象会算出不同内存哈希落入不同桶里，导致在 HashMap 里用新构造的同值 Key `get()` 返回 `null`、HashSet 存进两份重复元素。",
            en: "Contract: equal objects MUST produce identical `hashCode`. Overriding only `equals` hashes equal instances into different buckets—`map.get(newKey)` returns `null` and `HashSet` stores logical duplicates."
          },
          followUp: { zh: "追问陷阱：把可变对象（如未重写固定属性的 DTO）放进 HashMap 当 Key 后再修改字段，会导致对象再也无法被查找甚至无法被 `remove()` 引起内存泄漏！", en: "Follow-up: Mutating a field used in `hashCode` while the object is a HashMap key strands it in the wrong bucket forever (memory leak!)." }
        },
        {
          id: "qa-i01-4", diff: "Senior",
          question: { zh: "说清 Java 内存模型（JMM）里的 `volatile` 底层如何实现，以及双重检查锁定（DCL）单例为什么必须加 `volatile`？", en: "How does `volatile` work in the JMM, and why is it mandatory in Double-Checked Locking (DCL) singletons?" },
          offerAnswer: {
            zh: "`volatile` 在字节码和 CPU 层通过插入 Load/Store 内存屏障（x86 上对应 `lock` 前缀指令使缓存行写回并失效他核缓存），确保可见性与禁止指令重排序。DCL 中 `instance = new Singleton()` 分三步：分配内存、初始化对象、将引用指向内存。没有 `volatile` 时第 2、3 步可能被重排，导致另一线程拿到未初始化完的半成品对象！",
            en: "`volatile` emits memory barriers preventing instruction reordering and flushing CPU store buffers. In `instance = new Singleton()`, allocation, constructor init, and pointer assignment can reorder without `volatile`—exposing a half-constructed object to another thread."
          },
          followUp: { zh: "追问陷阱：有没有比 `volatile` DCL 更简洁的线程安全懒汉单例？（静态内部类 Holder 模式或 Enum 单例，由类加载初始化锁保证一次执行）。", en: "Follow-up: Static inner holder class or single-element `enum` achieves lazy thread-safe init via JVM class-loading guarantees." }
        },
        {
          id: "qa-i01-5", diff: "Core",
          question: { zh: "设计线上高并发任务的 `ThreadPoolExecutor` 时，核心参数怎么定，以及 `CallerRunsPolicy` 在极端场景有什么副作用？", en: "How do you size `ThreadPoolExecutor` parameters in production, and what is the risk of `CallerRunsPolicy`?" },
          offerAnswer: {
            zh: "CPU 密集型核心线程数 ≈ `N_cpu + 1`；I/O 密集型可结合等待比例设大或使用虚拟线程，务必使用**有界队列**防 OOM 并命名线程方便排查。`CallerRunsPolicy` 在队列满时把任务退回给调用线程（如 Tomcat HTTP 工作线程或 Netty I/O 线程）同步执行，能提供天然背压，但若退回的是 Netty EventLoop 线程，执行慢任务会直接卡死整个网络接收！",
            en: "Use CPU+1 for compute-bound, bounded queues to cap heap, and named thread factories. `CallerRunsPolicy` gives natural backpressure by running rejected tasks on the submitter thread—WARNING: never let it run slow blocking work on a Netty EventLoop thread!"
          },
          followUp: { zh: "追问陷阱：线程池异常如果用 `submit()` 提交而不是 `execute()` 会怎样？（Future 会吞掉异常直到调用 `.get()`，生产需配置 UncaughtExceptionHandler 或统一包装 Runnable）。", en: "Follow-up: `submit()` swallows exceptions inside the `Future` until `.get()` is called—always log or catch inside task wrappers." }
        }
      ]
    },

    /* ===================== i02: JVM, GC TUNING & SPRING PRODUCTION ===================== */
    {
      id: "i02",
      num: 2,
      pillar: "lang",
      diagramKey: "i02",
      title: { zh: "JVM 调优、GC 与 Spring 生产实战", en: "JVM, GC Tuning & Spring Production Traps" },
      subtitle: {
        zh: "堆/元空间/直接内存排障、G1 vs ZGC 抉择、CPU 飙高与 OOM 排查链路、Spring AOP 代理与事务失效",
        en: "Heap/Metaspace/Direct memory, G1 vs ZGC, CPU/OOM runbooks, Spring Bean lifecycle & @Transactional traps"
      },
      thesis: {
        zh: "高级工程师面对 JVM 性能抖动或 Spring 生产事故时，不靠盲猜调 `-Xmx`，而是先用 `jstack`/`async-profiler`/`jcmd`/GC 日志定位瓶颈在分配速率还是堆泄漏，并用动态代理视角一眼看穿 `@Transactional` 自调用失效。",
        en: "Senior engineers don't blindly tweak `-Xmx`: they diagnose GC stalls via allocation rate vs heap leaks using GC logs/async-profiler, and spot Spring `@Transactional` self-invocation bugs by tracing AOP proxy boundaries."
      },
      mentalModel: {
        zh: "JVM 内存排查像查服务器资源账单（Heap 只是其一，DirectBuffer/Metaspace/线程栈同样吃掉容器 RSS）；而 Spring AOP 本质上是在真实 Bean 外面包了一层代理壳——内部 `this.method()` 直接绕过了代理壳，注解自然全部失灵。",
        en: "Container OOMKilled often stems from off-heap DirectMemory/Metaspace/Thread stacks rather than JVM Heap. Meanwhile, Spring AOP wraps your bean in an outer proxy—calling `this.innerMethod()` bypasses the proxy completely."
      },
      codeTabs: [
        {
          lang: "Spring AOP Trap",
          code: `@Service
public class OrderService {
    public void createOrder() {
        // ⚠ 自调用！直接走 this，绕过了 Spring AOP 事务代理！
        this.saveWithTx(); 
    }

    @Transactional(rollbackFor = Exception.class) // 默认只回滚 RuntimeException!
    public void saveWithTx() {
        // 正确解：拆出独立 Service，或注入自身代理 / TransactionTemplate
    }
}`
        },
        {
          lang: "JVM Runbook",
          code: `# 1. 线上容器 CPU 飙高 4 步定位法
top -Hp <pid>                  # 找到飙高线程 tid
printf "%x\\n" <tid>            # 转 16 进制 nid
jstack <pid> | grep -A 30 nid  # 确认死循环/锁竞争/GC线程
# 更推荐: async-profiler 生成 CPU & Allocation 火焰图

# 2. 低延迟 GC 启动对比 (JDK 21 Generational ZGC)
java -Xms8g -Xmx8g -XX:+UseZGC -XX:+ZGenerational \\
     -XX:+HeapDumpOnOutOfMemoryError -Xlog:gc*:file=gc.log`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "GC 核心权衡三角与容器内存预算", en: "GC Trilemma & Container RSS Budget" },
        expr: "Container_RSS ≈ Heap(-Xmx) + Metaspace + DirectMemory + (Threads × StackSize) + CodeCache",
        boundary: {
          zh: "边界警示：很多团队在 4GB K8s Pod 里设 `-Xmx3.8g`，结果立刻被 OOMKilled——因为 Metaspace、Netty 堆外直接内存与线程栈占用了超过 400MB！通常 `-Xmx` 不超过容器限制的 70%–75%（或使用 `-XX:MaxRAMPercentage=75.0`）。",
          en: "Boundary: Setting `-Xmx3.8g` in a 4GB K8s Pod triggers Linux OOMKilled because Metaspace, Netty DirectMemory, and thread stacks overflow the remaining 200MB. Cap heap at ~70%–75% of container RAM."
        }
      },
      comparisonTable: {
        headers: { zh: ["GC 收集器", "停顿时间特征", "适用场景与代价"], en: ["Garbage Collector", "Pause Behavior", "Best Fit & Cost"] },
        rows: [
          { zh: ["G1 GC (JDK 9+ 默认)", "可控目标停顿 (默认 200ms，通常 10–50ms)", "吞吐与延迟平衡，4GB–64GB 通用微服务首选"], en: ["G1 GC (Default)", "Bounded target pauses (~10–50ms)", "Balanced throughput/latency for 4–64GB services"] },
          { zh: ["Generational ZGC (JDK 21+)", "亚毫秒级 (<1ms) STW 停顿，与堆大小无关", "低延迟 p99 敏感服务（金融交易/网关），略耗额外 CPU/内存屏障"], en: ["Generational ZGC", "Sub-millisecond (<1ms) pauses regardless of heap size", "Ultra-low p99 latency; slightly higher CPU/barrier overhead"] },
          { zh: ["Parallel GC", "毫秒至秒级 STW，无并发标记开销", "离线批处理、计算吞吐最大化、不在乎单次停顿"], en: ["Parallel GC", "Longer STW pauses, minimal barrier overhead", "Offline batch jobs optimizing pure throughput"] }
        ],
        caption: { zh: "表 2：JVM 主流垃圾收集器选型权衡（按实际负载延迟与吞吐测试决定）。", en: "Table 2: Choosing between G1, Generational ZGC, and Parallel GC." }
      },
      gotchas: [
        {
          title: { zh: "Spring `@Transactional` 六大经典失效场景", en: "Top Spring `@Transactional` Silent Failure Modes" },
          desc: {
            zh: "1) 同类内部 `this.` 自调用绕过代理；2) 作用在非 `public` 方法；3) 抛出受检异常（Checked Exception）但未写 `rollbackFor = Exception.class`；4) 在方法内自己 `try-catch` 吞掉异常未重新抛出；5) 异常发在异步新线程；6) 数据库引擎不支持事务。",
            en: "Silent no-ops happen on: internal `this.` self-calls, non-public methods, checked exceptions without `rollbackFor=Exception.class`, swallowed try/catch blocks, or spawning async threads inside a tx."
          }
        },
        {
          title: { zh: "在业务高峰期把服务设置「不限制 Direct Memory」或开启过多动态类生成", en: "Ignoring Off-Heap Leaks (Netty DirectBuffer / Metaspace Classloader Leaks)" },
          desc: {
            zh: "堆内存占用很低却持续涨 RSS 直至 Pod 被杀，往往是 Netty ByteBuf 忘记 `release()`、JNI 本地内存泄漏，或动态代理（CGLIB/Groovy 脚本编译）反复加载类把 Metaspace 打爆。",
            en: "Low JVM heap usage paired with climbing RSS signals Netty DirectBuffer leaks (missing `release()`) or dynamic classloading exhausting Metaspace."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "在 Spring 中，若在同一个 Service 类里让普通方法直接通过 `this.save()` 调用带 `@Transactional` 的方法会导致事务失效，根本原因是绕过了外层的 ", en: "Calling a `@Transactional` method via `this.save()` inside the same Spring Service fails because it bypasses the " },
        promptAfter: { zh: " ，无法织入开启和提交事务的拦截逻辑。", en: " that intercepts calls to begin and commit transactions." },
        chips: [
          { zh: "Spring AOP 动态代理对象 (JDK/CGLIB Proxy)", en: "Spring AOP Proxy (JDK/CGLIB)" },
          { zh: "类加载双亲委派模型", en: "Parent-Delegation ClassLoader" },
          { zh: "ZGC 染色指针屏障", en: "ZGC Colored Pointer Barrier" },
          { zh: "ThreadPoolExecutor 拒绝策略", en: "Rejection Policy" }
        ],
        answerIdx: 0,
        explanation: { zh: "Spring 事务基于 AOP 代理实现，只有从外部通过代理对象发起的调用才会经过 TransactionInterceptor。", en: "Spring transactions are proxy-based; self-invocation on `this` skips the TransactionInterceptor entirely." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：生产环境遭遇「Java 服务 CPU 飙升至 100% 且响应卡死」时的标准排障流水线", en: "Ordering: Production runbook for a 100% CPU / frozen Java service" },
        items: [
          { zh: "1. 用 `top -Hp <pid>` 找到占用 CPU 最高的线程 ID，并转成十六进制 `nid`", en: "1. Run `top -Hp <pid>` to identify hot thread TID and convert to hex `nid`" },
          { zh: "2. 通过 `jstack <pid>` 或 `async-profiler` 抓取线程栈与 CPU 火焰图定位是业务死循环、正则回溯还是 GC 狂转", en: "2. Capture `jstack` / `async-profiler` flamegraph to distinguish spin-loop vs GC thrashing" },
          { zh: "3. 若确认为频繁 Full GC 拖垮 CPU，进一步用 `jstat -gcutil` 与 GC 日志检查晋升失败或内存泄漏", en: "3. If GC threads dominate CPU, inspect `jstat -gcutil` & GC logs for allocation/leak spikes" },
          { zh: "4. 摘除故障实例保留现场 Dump（`jmap` 仅在隔离实例后执行），切回健康副本并修复上线", en: "4. Drain traffic first, capture heap dump safely on isolated pod, then patch & roll out" }
        ],
        explanation: { zh: "先隔离保可用、定位线程与火焰图，再查 GC/堆对象；严禁在承载线上大流量的主实例上直接执行阻塞性 `jmap -dump:live`！", en: "Never run STW `jmap -dump:live` on a live traffic-serving pod—isolate/drain first, profile with `async-profiler`, then dump." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：向初级工程师解释「为什么在微服务容器化时代，堆内存设置正常也可能触发 Kubernetes OOMKilled，以及为什么 G1 在大堆低延迟场景会被 Generational ZGC 取代」？",
          en: "Feynman Check: Explain how a Java Pod can get OOMKilled with plenty of free JVM Heap, and why Generational ZGC slashes p99 tail pauses vs G1."
        },
        guide: {
          zh: "参考表达：Linux 内核杀容器看的是整个进程总物理内存（RSS），而 JVM 堆（Heap）只是其中一部分，元空间、线程栈、Netty 堆外直接内存以及 JVM 自身 C++ 内存全算在内，所以 `-Xmx` 必须留出 25%–30% 安全余量。至于 GC，G1 虽然能控制停顿，但转移存活对象时仍需要 Stop-The-World 暂停所有业务线程；而分代 ZGC 利用染色指针和读屏障，连最耗时的对象并发压缩转移都和业务线程并发完成，因此停顿永远保持在 1 毫秒以内。",
          en: "Reference: K8s OOMKills on total cgroup RSS, not just Heap—Metaspace, thread stacks, and Netty off-heap DirectBuffers can push total RSS past container limits. For pauses, G1 still stops application threads to evacuate/compact live regions, whereas Generational ZGC uses colored pointers & load barriers to relocate objects concurrently—keeping STW pauses sub-millisecond regardless of heap size."
        }
      },
      qaBank: [
        {
          id: "qa-i02-1", diff: "Senior",
          question: { zh: "线上 Java 服务周期性出现 300ms 延迟毛刺（疑似 GC 停顿），如何诊断是「对象分配率过高」还是「内存泄漏」，何时该切换到 ZGC？", en: "Your low-latency Java service hits periodic 300ms stalls. How do you diagnose allocation rate vs heap leak, and when do you switch from G1 to ZGC?" },
          offerAnswer: {
            zh: "开启 `-Xlog:gc*` 观察每次 GC 后老年代存活基底（Live Set）走势：若每次 Full/Mixed GC 后存活堆锯齿状持续单调爬升直到触顶，则是内存泄漏（隔离实例后用 MAT 分析支配树 Dominator Tree）；若存活基线平稳但 Young GC/Humongous 分配极频繁，则是短期大对象分配率过高（结合 async-profiler alloc 火焰图优化）。若 p99 要求 <10ms 且堆较大、CPU 富余（~10% 开销可接受），切换到 JDK 21+ 分代 ZGC。",
            en: "Check `-Xlog:gc*`: rising post-GC live set baseline indicates a memory leak (inspect Dominator Tree in MAT after draining pod); flat baseline with rapid Young/Humongous cycles indicates high allocation rate (profile with async-profiler alloc mode). Switch to Generational ZGC (JDK 21+) when strict <10ms p99 matters and you have ~10% CPU headroom."
          },
          followUp: { zh: "追问陷阱：G1 中的 Humongous Objects（大于单个 Region 一半的大对象，如超大 byte[]）直接进老年代，极易提前触发并发标记或碎片化。", en: "Follow-up: G1 Humongous objects (>50% region size) allocate directly into Old Gen, causing premature mixed GCs." }
        },
        {
          id: "qa-i02-2", diff: "Core",
          question: { zh: "讲清楚 Spring Bean 的完整生命周期（从实例化到销毁），以及它如何解决循环依赖？", en: "Walk through the Spring Bean lifecycle and explain how Spring's 3-level cache resolves circular dependencies." },
          offerAnswer: {
            zh: "生命周期：Instantiation（实例化）→ Populate Properties（属性注入）→ Aware 接口回调 → `BeanPostProcessor.postProcessBeforeInitialization` → `@PostConstruct` / `InitializingBean` → `postProcessAfterInitialization`（AOP 代理在此生成！）→ 使用 → `@PreDestroy` / `DisposableBean`。\n循环依赖靠三级缓存解决：一级存成品单例，二级存半成品早期引用，三级存 `ObjectFactory`（允许在需要提前暴露且被 AOP 拦截时先织入代理对象）。",
            en: "Instantiate → Populate fields → Aware callbacks → BeanPostProcessor.before → `@PostConstruct`/`afterPropertiesSet` → BeanPostProcessor.after (where AOP proxies wrap!) → Ready → `@PreDestroy`. Setter/field circular dependencies work via 3 caches (singletonObjects, earlySingletonObjects, singletonFactories ObjectFactory supporting early AOP proxy creation)."
          },
          followUp: { zh: "追问陷阱：为什么构造器注入（Constructor Injection）的循环依赖无法靠三级缓存解决？（实例化完成前根本无法创建早期引用，在 Spring Boot 2.6+ 默认彻底禁止循环依赖）。", en: "Follow-up: Constructor circular dependencies cannot be broken by the 3-level cache because the object isn't instantiated yet—refactor by extracting a 3rd service or events." }
        },
        {
          id: "qa-i02-3", diff: "Core",
          question: { zh: "Spring Boot 自动装配（Auto-Configuration）原理是什么？手写轻量组装（Composition Root）与 Spring Boot 该如何权衡？", en: "How does Spring Boot Auto-Configuration work, and when would you choose a framework-light Composition Root instead?" },
          offerAnswer: {
            zh: "`@SpringBootApplication` 包含 `@EnableAutoConfiguration`，在 Boot 2.7/3.x 中通过读取 `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`，结合 `@ConditionalOnClass / @ConditionalOnMissingBean` 按类路径和用户配置按需装配 Bean。大型复杂企业应用适合 Spring Boot 标准化生态；超低延迟引擎、极简 Serverless 或需极致透明启动控制的服务可用轻量组装（显式 `main` 函数注入依赖，减少黑盒反射扫描，配合 JUnit 无容器秒级单测）。",
            en: "`@EnableAutoConfiguration` loads `AutoConfiguration.imports` gated by `@ConditionalOnClass`/`@ConditionalOnMissingBean`. Spring Boot speeds enterprise delivery via standard starters; a framework-light Composition Root (explicit constructor wiring in `main`) removes reflection magic for ultra-low-latency engines or fast cold-start services."
          },
          followUp: { zh: "追问陷阱：KB 提醒不要宣称「不用框架必然省固定多少内存」，必须基于真实压测比较开发成本、可观测性与维护代价。", en: "Follow-up: Never cite unmeasured memory numbers—benchmark startup, RSS, and maintenance tradeoffs under real load." }
        },
        {
          id: "qa-i02-4", diff: "Core",
          question: { zh: "为什么在线上千万不要直接把 HTTP 接口暴露的 `RuntimeException` 原样打回给前端，Spring Boot 全局异常处理最佳实践是什么？", en: "How do you architect Spring Boot global exception handling cleanly for machine-readable APIs?" },
          offerAnswer: {
            zh: "使用 `@RestControllerAdvice` + `@ExceptionHandler` 统一拦截，输出符合 **RFC 9457 Problem Details** 的结构化 JSON（包含稳定 `type` URI、HTTP 状态码、机器可读错误码、`traceId`），严禁泄漏 SQL 堆栈或敏感内部路径。",
            en: "Centralize with `@RestControllerAdvice` returning RFC 9457 Problem Details (`type`, `status`, `errorCode`, `traceId`), hiding internal stack traces and SQL details."
          },
          followUp: { zh: "追问陷阱：Servlet Filter（如认证过滤器）抛出的异常到不了 `@RestControllerAdvice`，必须在 Filter 层单独捕捉或转交 `HandlerExceptionResolver`。", en: "Follow-up: Exceptions thrown inside Servlet Filters bypass `@RestControllerAdvice`—delegate them via `HandlerExceptionResolver`." }
        },
        {
          id: "qa-i02-5", diff: "Senior",
          question: { zh: "发现两个 Java 线程发生死锁（Deadlock）导致接口卡死，如何最快确认并设计彻底预防手段？", en: "How do you diagnose a Java thread deadlock in production and systematically prevent deadlocks?" },
          offerAnswer: {
            zh: "用 `jstack <pid>` 或 `jcmd <pid> Thread.print` 直接拉到最底部，JVM 会明确打印 `Found 1 Java-level deadlock` 及相互等待的锁地址。预防核心：1) 所有涉及多资源加锁按全局唯一键字典序/ID 严格顺序加锁（Lock Ordering）；2) 改用 `ReentrantLock.tryLock(timeout)` 失败自动回退释放；3) 尽量缩小锁粒度或改为无锁并发数据结构。",
            en: "Run `jstack <pid>` / `jcmd Thread.print`: the bottom explicitly reports `Found 1 Java-level deadlock` with monitor addresses. Prevent via strict global lock ordering (by resource ID), timed `tryLock(timeout)` with backoff, or lock-free structures."
          },
          followUp: { zh: "追问陷阱：数据库死锁与 JVM 线程死锁类似——统一多行 UPDATE 的主键锁定顺序能大幅降低死锁率，但应用层依然必须做好死锁重试。", en: "Follow-up: Same applies to SQL multi-row updates—sort primary keys before locking, and handle deadlock retries cleanly." }
        }
      ]
    },

    /* ===================== i03: PYTHON INTERNALS, GIL & ASYNCIO ===================== */
    {
      id: "i03",
      num: 3,
      pillar: "lang",
      diagramKey: "i03",
      title: { zh: "Python 底层机制、GIL 与 Asyncio", en: "Python Internals, GIL & Asyncio Concurrency" },
      subtitle: {
        zh: "CPython 引用计数与分代 GC、GIL 对 CPU/IO 的真实影响、PEP 703、asyncio 事件循环阻塞与描述符",
        en: "CPython refcounting + cyclic GC, GIL CPU vs IO impact, PEP 703, asyncio event-loop traps & descriptors"
      },
      thesis: {
        zh: "Python 并发面试最考对运行时边界的清醒认知：多线程在 CPU 密集型下因 GIL 反而比单线程更慢；单线程 `asyncio` 一旦混入同步阻塞调用或纯 CPU 重循环，整个事件循环瞬间全站卡死。",
        en: "Python interviews test runtime discipline: multithreading hurts CPU-bound code under the GIL, while mixing a single synchronous I/O call or heavy CPU loop into `asyncio` freezes the entire event loop."
      },
      mentalModel: {
        zh: "把 GIL 想象成保护 CPython 非线程安全引用计数器的一把全局互斥大锁（做网络 I/O 时会主动释放，算纯 Python 字节码时死死攥着）；把 `asyncio` 看作完全协作式的单线程 Redis/Node 事件循环。",
        en: "Think of the GIL as a single mutex protecting CPython's non-thread-safe reference counts (released around C/socket I/O, held during Python bytecode); think of `asyncio` as a single-threaded cooperative loop like Node/Redis."
      },
      codeTabs: [
        {
          lang: "Python Asyncio",
          code: `import asyncio, time
from concurrent.futures import ProcessPoolExecutor

# ⚠ 反例：在协程里调同步 requests.get 或 time.sleep 会冻住整个 event loop!
# 正解：CPU 密集扔进程池 (绕开 GIL)，遗留同步 IO 扔 asyncio.to_thread
async def handle_request(payload: list[float], pool: ProcessPoolExecutor):
    loop = asyncio.get_running_loop()
    # 1. IO 阻塞放线程池 (释放 GIL)
    meta = await asyncio.to_thread(legacy_sync_db_call)
    # 2. 重度 CPU 放多进程池 (真多核并行)
    score = await loop.run_in_executor(pool, heavy_cpu_compute, payload)
    return {"meta": meta, "score": score}`
        },
        {
          lang: "Descriptor & Slots",
          code: `# 1. Descriptor 协议 (__get__, __set__): Pydantic / Django ORM 底层核心
class PositiveFloat:
    def __set_name__(self, owner, name): self.priv = f"_{name}"
    def __get__(self, inst, owner): return getattr(inst, self.priv) if inst else self
    def __set__(self, inst, val):
        if val <= 0: raise ValueError("must be positive")
        setattr(inst, self.priv, float(val))

# 2. __slots__ 消除每个实例的 __dict__ 哈希表，海量对象省 ~50% 内存
class OrderTick:
    __slots__ = ("symbol", "price", "qty")
    def __init__(self, symbol, price, qty):
        self.symbol, self.price, self.qty = symbol, price, qty`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "CPython 内存回收：引用计数 O(1) + 三代循环 GC", en: "CPython Memory: Refcount O(1) + 3-Gen Cyclic GC" },
        expr: "Memory = RefCount(immediate free at 0)  +  Generational_GC(breaks reference cycles a↔b)",
        boundary: {
          zh: "边界警示：1) 循环引用（如 `a.next = b; b.prev = a`）导致引用计数永不为 0，必须依赖三代分代 `gc` 扫描容器对象才能回收；2) 虽然 PEP 703（Python 3.13+ 实验性 free-threaded 模式）正在推进无 GIL 构建，但在当前主流 CPython 生产环境与 C 扩展生态下仍必须按有 GIL 架构设计（多进程 / NumPy C 扩展释放 GIL）。",
          en: "Boundary: Reference counting cannot reclaim cyclic graphs (`a.next=b; b.prev=a`)—that's why CPython needs the 3-generation cyclic `gc`. And while PEP 703 introduces experimental free-threaded builds in Python 3.13+, standard production CPython & C extensions still assume the GIL."
        }
      },
      comparisonTable: {
        headers: { zh: ["Python 并发方案", "适用负载", "为何选它 / 常见死穴"], en: ["Concurrency Model", "Best Workload", "Why / Classic Pitfall"] },
        rows: [
          { zh: ["threading", "阻塞型磁盘/网络 I/O（老旧同步库）", "I/O 等待时释放 GIL；CPU 密集反而因上下文切换更慢"], en: ["threading", "Legacy blocking socket/file I/O", "Releases GIL during syscalls; slower than 1 thread on CPU loops"] },
          { zh: ["asyncio", "高并发网络网关、FastAPI、SSE/WS、LLM 流式编排", "极低内存万级连接；严禁内部调用 `time.sleep` 或同步库"], en: ["asyncio", "High-concurrency I/O (FastAPI, WS, LLM calls)", "Tiny per-task overhead; one sync call blocks entire loop"] },
          { zh: ["multiprocessing / C-ext", "纯 Python 重算、解析、模型预处理", "绕开 GIL 真多核；进程间序列化（Pickle）开销较大"], en: ["multiprocessing / C-ext", "CPU-heavy math, parsing, ML", "True multi-core parallelism; watch IPC/Pickle overhead"] }
        ],
        caption: { zh: "表 3：Python 三大并发范式的工程边界对照。", en: "Table 3: Selecting threading vs asyncio vs multiprocessing in Python services." }
      },
      gotchas: [
        {
          title: { zh: "在 `async def` 接口中混用同步库（如 `requests` / 同步 `psycopg2`）", en: "Calling Blocking `requests` or Sync DB Drivers Inside `async def`" },
          desc: {
            zh: "FastAPI / uvicorn 若在 `async def` 路由里直接调用同步 `requests.get()`，不会报任何编译错误，但整个单线程事件循环会卡死等待这一条 HTTP 返回，并发能力从 10,000 QPS 瞬间暴跌到 5 QPS！应换用 `httpx.AsyncClient` / `asyncpg` 或包裹在 `asyncio.to_thread`。",
            en: "Calling sync `requests.get()` inside an `async def` FastAPI route silently freezes the entire event loop, collapsing throughput from 10k QPS to single digits! Use `httpx.AsyncClient` or `asyncio.to_thread`."
          }
        },
        {
          title: { zh: "函数默认参数使用可变对象（如 `def append(item, buf=[])`）", en: "Mutable Default Arguments Sharing State Across Requests" },
          desc: {
            zh: "Python 的默认参数只在函数 `def` 编译定义时求值一次，而不是每次调用重新创建！把 `=[]` 或 `={}` 写成默认参数会导致全站所有用户跨请求串数据。",
            en: "Default argument expressions evaluate ONCE at function definition time (`def`), not per call—mutating `buf=[]` leaks user state across requests!"
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "CPython 引入全局解释器锁（GIL）的最根本工程原因，是保护内部极其核心却非线程安全的 ", en: "The primary reason CPython introduced the GIL is to protect its non-thread-safe internal " },
        promptAfter: { zh: " 机制，避免多线程并发增减对象计数时发生内存提前释放或泄漏。", en: " mechanism from data races across threads without sprinkling per-object atomic locks everywhere." },
        chips: [
          { zh: "引用计数 (Reference Counting)", en: "Reference Counting" },
          { zh: "协程事件循环 (Event Loop)", en: "Asyncio Event Loop" },
          { zh: "描述符协议 (Descriptor)", en: "Descriptor Protocol" },
          { zh: "全局动态字节码缓存", en: "Bytecode Cache" }
        ],
        answerIdx: 0,
        explanation: { zh: "没有 GIL 保护时，每次对象赋值都要原子增减引用计数（如 atomic `Py_INCREF`），在单线程场景下代价极高（PEP 703 引入了偏置引用计数来解决这一瓶颈）。", en: "Protecting every `Py_INCREF`/`Py_DECREF` with atomics slowed single-threaded code badly; PEP 703 uses biased refcounting to remove the GIL safely." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将 Python 底层机制匹配到其真实工程用途或行为", en: "Matching: Connect Python Internals to Their Engineering Roles" },
        pairs: [
          { left: { zh: "Data Descriptor (__get__ + __set__)", en: "Data Descriptor (__get__/__set__)" }, right: { zh: "拦截属性读写，驱动 @property 与 Pydantic/ORM 字段校验", en: "Intercepts attribute lookup/mutation powering @property & ORMs" } },
          { left: { zh: "__slots__ 类属性", en: "__slots__" }, right: { zh: "消除每个实例的动态 __dict__ 哈希表，海量实体内存直降一半", en: "Drops per-instance __dict__, cutting RAM ~50% for millions of objects" } },
          { left: { zh: "Generational GC (三代垃圾回收)", en: "3-Gen Cyclic GC" }, right: { zh: "专治引用计数无法解决的容器循环引用（如双向链表孤岛）", en: "Finds & reclaims isolated container reference cycles" } },
          { left: { zh: "asyncio.to_thread()", en: "asyncio.to_thread()" }, right: { zh: "把遗留同步阻塞 I/O 安全卸载到工作线程池，不阻塞事件循环", en: "Offloads legacy blocking I/O to worker threads without stalling the loop" } }
        ],
        explanation: { zh: "描述符控制属性协议、__slots__ 压缩对象头、分代 GC 清理循环引用、to_thread 隔离阻塞调用。", en: "Descriptors power attribute hooks, `__slots__` trims per-object dicts, cyclic GC breaks loops, and `to_thread` keeps event loops non-blocking." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么在 Python 里开 8 个线程跑纯数值循环比单线程还慢，但开 1 个 `asyncio` 协程事件循环却能同时优雅处理上万个 HTTP/LLM 请求」？",
          en: "Feynman Check: Explain why 8 Python threads computing math run slower than 1 thread, yet a single `asyncio` thread handles 10,000 concurrent API calls smoothly."
        },
        guide: {
          zh: "参考表达：8 个线程跑纯 Python 数学计算时，由于同一时刻只能有 1 个线程拿到 GIL 执行字节码，另外 7 个线程都在排队等锁，白白多出了频繁线程切换和争夺 GIL 的开销，因此比单线程更慢（要多核计算得用多进程或 NumPy C 扩展）。而处理 10,000 个网络/LLM 请求时，99% 的时间 CPU 根本没在算，而是在等网卡回包！`asyncio` 让单个线程在发出请求后通过操作系统 epoll/kqueue 挂起当前协程去服务其他请求，几乎零切换开销就能把所有等待重叠在一起。",
          en: "Reference: Under the GIL, 8 CPU-bound Python threads serialize onto 1 core while paying OS context-switch and lock-contention overhead—making them slower than 1 thread. By contrast, 10,000 network/LLM calls spend 99% of their time waiting on sockets; `asyncio` multiplexes all those waits cooperatively on one thread via epoll/kqueue with near-zero context-switch overhead."
        }
      },
      qaBank: [
        {
          id: "qa-i03-1", diff: "Core",
          question: { zh: "解释 CPython GIL 到底保护什么？PEP 703 去掉 GIL 之后为什么不能简单「删掉那把锁」？", en: "What does the GIL protect in CPython, and why couldn't Python just delete the mutex before PEP 703?" },
          offerAnswer: {
            zh: "GIL 保护 CPython 内部引用计数（Refcounting）与全局对象状态不被多线程破坏。如果简单删锁，不仅要为全语言对象加上昂贵的原子 CAS 操作（拉低单线程性能 30%+），还会破坏底层 `dict`/`list` 并发安全以及依赖单线程假设的数万个 C 扩展。PEP 703 通过引入「偏置引用计数（Biased Refcounting）」、immortal 永生对象与 mimalloc 线程安全分配器才得以解决。",
            en: "The GIL guards non-thread-safe reference counting and container structures. Simply removing it forces costly atomic refcounts everywhere (slowing single-threaded code) and breaks C extensions. PEP 703 introduces biased refcounting, immortal objects, and thread-safe mimalloc heaps."
          },
          followUp: { zh: "追问陷阱：NumPy / PyTorch 矩阵运算为什么在 Python 多线程下也能吃满多核？（C 扩展在进入底层 C/BLAS 计算前显式调用 `Py_BEGIN_ALLOW_THREADS` 主动释放 GIL）。", en: "Follow-up: NumPy/PyTorch scale across cores in threads because C extensions release the GIL via `Py_BEGIN_ALLOW_THREADS`." }
        },
        {
          id: "qa-i03-2", diff: "Senior",
          question: { zh: "线上基于 `asyncio` / FastAPI 的微服务突然出现全接口偶发 P99 超时毛刺，如何排查是否被事件循环阻塞？", en: "An `asyncio` FastAPI microservice suffers random P99 spikes across all routes. How do you detect event-loop blocking?" },
          offerAnswer: {
            zh: "开启 `PYTHONASYNCIODEBUG=1`（或设置 `loop.slow_callback_duration = 0.05`）以及监控一个周期性 Heartbeat 协程的实际唤醒延迟（Event Loop Lag）。一旦发现某次心跳延迟 300ms，用 `py-spy` 抓取 CPU 火焰图，揪出在 `async def` 中误调的同步 DB/HTTP 阻塞库、大 JSON `json.loads` 或无 `yield` 的重计算循环。",
            en: "Monitor event-loop lag with a lightweight periodic timer coroutine + `PYTHONASYNCIODEBUG=1` (`slow_callback_duration`), and capture a `py-spy` flamegraph to spot accidental sync I/O, huge JSON parsing, or blocking CPU loops."
          },
          followUp: { zh: "追问陷阱：FastAPI 中用普通 `def route()` 还是 `async def route()`？（FastAPI 会自动把普通 `def` 放进 AnyIO 线程池跑，反而不容易卡死主循环；而 `async def` 必须全链路非阻塞！）。", en: "Follow-up: FastAPI automatically runs plain `def` endpoints in a threadpool, whereas `async def` runs directly on the event loop." }
        },
        {
          id: "qa-i03-3", diff: "Core",
          question: { zh: "高频解析百万级 JSON 行数据的 Python 服务内存不断暴涨，除了泄漏外有哪些 Python 运行时内存优化手段？", en: "A Python service parsing millions of JSON payloads balloons in RAM. How do you slash memory footprint without switching languages?" },
          offerAnswer: {
            zh: "1) 为海量数据对象定义 `__slots__` 或 `@dataclass(slots=True)` 消除每实例 `__dict__`；2) 用 `orjson` / `msgspec` 替代标准库 `json` 减少中间字典创建；3) 用生成器流式处理（Generator `yield`）替代一次性构造大列表；4) 警惕 glibc `malloc` 内存碎片（不归还 OS），可切换 `jemalloc`。",
            en: "Use `@dataclass(slots=True)` / `__slots__` to drop `__dict__`, swap `json` for `orjson`/`msgspec`, stream with generators instead of materializing huge lists, and check allocator fragmentation (`jemalloc`)."
          },
          followUp: { zh: "追问陷阱：Python 进程释放大列表后 `top` 看内存为什么没降？（Python pymalloc 和 OS malloc 常保留空闲 Arena 供后续复用）。", en: "Follow-up: Releasing objects returns blocks to pymalloc pools, not immediately back to the OS." }
        },
        {
          id: "qa-i03-4", diff: "Core",
          question: { zh: "什么是 Python 描述符（Descriptor）？区分 Data Descriptor 与 Non-Data Descriptor 的属性查找优先级！", en: "What is a Python Descriptor, and what is the attribute lookup precedence between Data vs Non-Data Descriptors?" },
          offerAnswer: {
            zh: "实现 `__get__`、`__set__` 或 `__delete__` 的对象即描述符。查找链严格遵循：**Data Descriptor（实现了 `__set__` 或 `__delete__`）> 实例自身 `__dict__` > Non-Data Descriptor（仅实现 `__get__`，如普通方法/cached_property）> 类属性**。这就是为什么 `@property` 无法被实例 `__dict__` 覆盖，而普通方法可以被实例同名属性遮蔽。",
            en: "Lookup precedence: Data Descriptors (`__set__`/`__delete__`) > instance `__dict__` > Non-Data Descriptors (`__get__` only, like methods) > class attributes. That's why `@property` intercepts instance access while methods can be shadowed."
          },
          followUp: { zh: "追问陷阱：`functools.cached_property` 故意只实现 `__get__`（Non-Data Descriptor），从而首次计算后把值写入实例 `__dict__`，下次直接 O(1) 读取不再经过描述符！", en: "Follow-up: `cached_property` is intentionally a non-data descriptor so writing the computed result into `instance.__dict__` bypasses it on subsequent reads!" }
        },
        {
          id: "qa-i03-5", diff: "Senior",
          question: { zh: "说明装饰器在运行时的执行时机，以及手写生产级带参数的异步重试装饰器要注意哪两个细节？", en: "When do Python decorators execute, and what two bugs must you avoid when writing an async parameterized decorator?" },
          offerAnswer: {
            zh: "装饰器在模块导入（函数定义）时立即执行一次而非调用时执行。写带参异步装饰器必须：1) 用 `@functools.wraps(func)` 保留原函数名、签名与文档字符串（否则 FastAPI/OpenAPI 路由解析失效）；2) 内部包装函数必须为 `async def` 并正确 `await func(*args, **kwargs)`，且所有可变状态（如计数/退避）放进 wrapper 每次调用局部变量而非装饰器外层闭包。",
            en: "Decorators run once at function-definition/import time. Always apply `@functools.wraps(fn)` (critical for FastAPI/pytest inspection), define an `async def wrapper` awaiting `fn`, and keep per-call retry state inside `wrapper`, never in the outer factory."
          },
          followUp: { zh: "追问陷阱：类方法装饰器与多装饰器叠加的执行顺序（从下往上包装，从上往下调用）。", en: "Follow-up: Stacked decorators wrap bottom-up and execute top-down." }
        }
      ]
    }
,

    /* ===================== i04: KOTLIN BACKEND, COROUTINES & FLOW ===================== */
    {
      id: "i04",
      num: 4,
      pillar: "lang",
      diagramKey: "i04",
      title: { zh: "Kotlin 后端、协程与 Flow 响应式流", en: "Kotlin Backend, Coroutines & Flow" },
      subtitle: {
        zh: "结构化并发、launch vs async 异常传播、SupervisorJob、Cold/Hot Flow 背压、sealed 与 inline reified",
        en: "Structured concurrency, launch vs async exceptions, SupervisorJob, Cold vs Hot Flow, sealed & inline reified"
      },
      thesis: {
        zh: "Kotlin 协程的核心价值不是「轻量线程语法糖」，而是结构化并发（Structured Concurrency）：父作用域取消自动级联清理所有子任务，彻底杜绝后端长尾请求的孤儿协程内存泄漏。",
        en: "Kotlin coroutines aren't just lightweight threads—their true superpower is Structured Concurrency, tying child lifetimes to parent scopes so canceled HTTP requests automatically abort leaked background work."
      },
      mentalModel: {
        zh: "把 `CoroutineScope` 想象成任务树（Job Tree）：普通 `Job` 像连坐制（一个子协程崩了父与所有兄弟全被取消）；`SupervisorJob` 像隔离舱（一个子协程失败不影响其他兄弟）；`inline + reified` 则是编译器在调用点把泛型类型直接展开擦除限制。",
        en: "Think of a `CoroutineScope` as a strict task tree: a normal `Job` enforces mutual fate (one child crash cancels parent & siblings), `SupervisorJob` isolates sibling failures, and `inline + reified` stamps concrete types at call sites to bypass JVM type erasure."
      },
      codeTabs: [
        {
          lang: "Kotlin Coroutines",
          code: `// 结构化并发 + SupervisorScope 隔离失败 + 取消协作
suspend fun fetchDashboard(userId: String): Dashboard = supervisorScope {
    val profileDeferred = async(Dispatchers.IO) { userRepo.getProfile(userId) }
    val recDeferred = async(Dispatchers.IO) {
        runCatching { recService.fetch(userId) }.getOrElse { emptyList() }
    }
    // 绝不要吃掉 CancellationException!
    Dashboard(profile = profileDeferred.await(), recs = recDeferred.await())
}`
        },
        {
          lang: "Flow & Inline",
          code: `// 1. Cold Flow 背压缓冲 vs 丢弃旧状态 (conflate)
fun streamMetrics(): Flow<Metric> = flow {
    while (currentCoroutineContext().isActive) { emit(sampleMetric()); delay(50) }
}.buffer(64) // 生产与消费并发解耦，或用 .conflate() 只留最新

// 2. inline + reified 绕开 JVM 类型擦除 (常用于 Jackson/Ktor 反序列化)
inline fun <reified T> String.parseJson(mapper: ObjectMapper): T =
    mapper.readValue(this, T::class.java)`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "协程状态机（CPS 变换）与 Dispatcher 线程调度", en: "Coroutine CPS State Machine & Dispatcher Pools" },
        expr: "suspend fun foo() → JVM Continuation State Machine (O(1) stackless)  |  Default(CPU=cores) vs IO(64+ shared)",
        boundary: {
          zh: "边界警示：在 `suspend` 函数中绝对不能用 `catch (e: Exception)` 无脑吞掉异常——这会把 `CancellationException` 也一并吞掉，破坏结构化并发的父子取消信号！必须显式 `if (e is CancellationException) throw e` 或用具体业务异常。",
          en: "Boundary: Catching broad `Exception` inside `suspend` blocks silently swallows `CancellationException`, breaking structured cancellation! Always rethrow `CancellationException`."
        }
      },
      comparisonTable: {
        headers: { zh: ["Kotlin 机制", "核心行为特征", "后端工程选型建议"], en: ["Kotlin Construct", "Core Semantics", "Backend Guidance"] },
        rows: [
          { zh: ["launch vs async", "launch 抛异常立即冒泡取消树；async 延后到 `.await()` 抛出", "无返回值用 launch，并发拉多路结果用 async + await"], en: ["launch vs async", "launch propagates immediately; async defers until `.await()`", "Fire-and-forget via launch; parallel fan-out via async"] },
          { zh: ["Dispatchers.Default vs IO", "Default 限死 CPU 核心数；IO 允许 64+ 线程共池调度", "重 CPU 计算切 Default；JDBC/文件阻塞切 IO"], en: ["Default vs IO", "Default capped at CPU cores; IO scales to 64+ threads", "CPU math on Default; blocking I/O on IO"] },
          { zh: ["Cold Flow vs StateFlow", "Cold 每次 collect 独立惰性执行；StateFlow 热广播且保留最新状态", "DB 流/分页查询用 Cold Flow；配置热更新/内存缓存用 StateFlow"], en: ["Cold vs StateFlow", "Cold is lazy per collector; StateFlow broadcasts latest value", "DB cursors as Cold Flow; live config/state as StateFlow"] }
        ],
        caption: { zh: "表 4：Kotlin 后端高频并发原语对比与选型原则。", en: "Table 4: Production tradeoffs in Kotlin Coroutines and Flow." }
      },
      gotchas: [
        {
          title: { zh: "捕获 `Exception` 时误吞 `CancellationException` 导致僵尸协程", en: "Swallowing `CancellationException` Inside Generic `try/catch (e: Exception)`" },
          desc: {
            zh: "HTTP 请求超时取消协程时，JVM 会抛出 `CancellationException`。如果业务代码写了 `catch (e: Exception) { log.warn(e) }` 把它吃掉并继续循环，该请求对应的后台协程将变成彻底关不掉的僵尸！",
            en: "Coroutine cancellation works by throwing `CancellationException`. Catching `Exception` generically inside loops eats the cancellation signal and leaks zombie tasks."
          }
        },
        {
          title: { zh: "对大函数或高频嵌套 Lambda 滥用 `inline` 导致字节码膨胀", en: "Overusing `inline` on Large Functions Causing Bytecode Bloat" },
          desc: {
            zh: "`inline` 会把整个函数体与 Lambda 字节码复制到每一个调用点。仅对高阶短小函数或需要 `reified` 泛型实化的工具方法使用 `inline`；大函数加 `inline` 会撑大 JAR 包并降低 CPU 指令缓存（I-Cache）命中率。",
            en: "`inline` copies function + lambda bytecode into every call site. Keep it for tiny higher-order helpers or `reified` type APIs; inlining large functions bloats bytecode and hurts CPU instruction cache."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "在 Kotlin 中，普通 `flow { ... }` 是惰性的（Cold），而始终存活、向所有当前订阅者热广播并保留最后一条状态值的 ", en: "Unlike lazy Cold `flow { ... }`, a Hot flow that stays active and replays the single latest conflated value to every new subscriber is " },
        promptAfter: { zh: " 非常适合在 Spring/Ktor 后端充当动态配置或实时缓存总线。", en: " , ideal for backend live config caches." },
        chips: [
          { zh: "StateFlow", en: "StateFlow" },
          { zh: "Sequence", en: "Sequence" },
          { zh: "Deferred", en: "Deferred" },
          { zh: "ChannelFlow", en: "ChannelFlow" }
        ],
        answerIdx: 0,
        explanation: { zh: "StateFlow 自带初始值与最新状态重放（等同于 conflated SharedFlow(replay=1)），新旧订阅者都能立刻读取当前最新快照。", en: "StateFlow holds an initial value and replays the latest state (`replay=1`, conflated) to all collectors." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将 Kotlin 语言特性与后台工程解决的问题匹配", en: "Matching: Connect Kotlin Features to Backend Engineering Problems" },
        pairs: [
          { left: { zh: "sealed interface", en: "sealed interface" }, right: { zh: "跨类层次实现多态领域事件，且编译器强制 when 穷举检查", en: "Cross-hierarchy domain events with compile-time exhaustive `when`" } },
          { left: { zh: "SupervisorJob", en: "SupervisorJob" }, right: { zh: "一个子任务失败时不连带取消其他并行的兄弟协程", en: "Isolates child coroutine failures from cancelling sibling jobs" } },
          { left: { zh: "inline + reified", en: "inline + reified" }, right: { zh: "在调用处内联具体泛型类型，实现 `is T` 与 `T::class`", en: "Preserves generic type T at call sites to allow `T::class`" } },
          { left: { zh: "Flow.conflate()", en: "Flow.conflate()" }, right: { zh: "消费端处理慢时自动丢弃中间积压值，只处理最新到达数据", en: "Drops stale intermediate emissions under slow-consumer backpressure" } }
        ],
        explanation: { zh: "四组高频 Kotlin 后端特性：密封接口穷举、监督隔离失败、内联实化泛型、Flow 背压策略。", en: "Exhaustive sealed types, isolated SupervisorJob trees, reified generics, and conflated backpressure." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：用后端架构师的语言解释「为什么 Kotlin 的 `Flow` 加上挂起函数能够比传统阻塞集合或 RxJava 更自然地处理背压（Backpressure）」？",
          en: "Feynman Check: Explain how Kotlin Cold `Flow` handles backpressure cleanly using simple `suspend` calls compared to RxJava or blocking streams."
        },
        guide: {
          zh: "参考表达：在 Cold Flow 里，生产方每 `emit(value)` 一次，其实就是在挂起调用消费方的收集 lambda；如果消费方正在把这条数据慢吞吞写入数据库，`emit()` 就会自动挂起等待，不往下继续读下一行，也不需要额外开辟队列缓冲，也不阻塞操作系统线程！只有当你显式需要生产和消费解耦提速时，才按需加上 `.buffer(N)` 或 `.conflate()`（只留最新值）。",
          en: "Reference: In a Cold Flow, `emit(value)` is literally a `suspend` call directly into the collector block. If the collector takes 100ms to persist a row, the producer automatically suspends without blocking an OS thread or overflowing a buffer! Only when you explicitly want concurrent producer/consumer overlap do you add `.buffer(N)` or `.conflate()`."
        }
      },
      qaBank: [
        {
          id: "qa-i04-1", diff: "Senior",
          question: { zh: "在 Kotlin 结构化并发里，子协程用 `launch` 和 `async` 抛出异常时的传播行为有什么关键差异？", en: "How does exception propagation differ between `launch` and `async` inside a structured `CoroutineScope`?" },
          offerAnswer: {
            zh: "`launch` 属于射后不理，子协程一旦抛未捕获异常会立刻向上传播，默认导致父 Job 取消并连坐取消所有兄弟协程；而 `async` 把异常封装在返回的 `Deferred` 对象里，直到调用 `.await()` 时才重新抛出（但在普通非 supervisor 作用域中，未捕获异常仍会先向父协程报告触发取消，除非包在 `supervisorScope` 里调用 `.await()`）。",
            en: "`launch` propagates uncaught exceptions immediately up the job tree, canceling parent and siblings. `async` encapsulates the exception inside the `Deferred` until `.await()`—though inside a standard scope it still cancels the parent unless wrapped in `supervisorScope`."
          },
          followUp: { zh: "追问陷阱：如果用 `runCatching` 包裹挂起代码，要记得单独放行 `CancellationException`！", en: "Follow-up: `runCatching` catches `CancellationException` too—rethrow it explicitly to preserve structured cancellation." }
        },
        {
          id: "qa-i04-2", diff: "Core",
          question: { zh: "`Dispatchers.IO` 和 `Dispatchers.Default` 底层是如何共享线程的？为什么用 `withContext(Dispatchers.IO)` 切上下文成本很低？", en: "How do `Dispatchers.Default` and `Dispatchers.IO` share threads under the hood, and why is `withContext` cheap?" },
          offerAnswer: {
            zh: "在 `kotlinx.coroutines` 中，`Default` 与 `IO` 底层共享同一个弹性线程池！`Default` 将并发上限设为 CPU 核心数（至少 2），适合纯 CPU 运算避免频繁线程上下文切换；`IO` 则允许把并发配额扩展到默认 64（或核心数更大值）承载阻塞 I/O。正因为共享同一池，从 `Default` 切到 `IO` 时很多情况下根本不需要跨物理线程切换（Zero thread-hop）。",
            en: "Both share the same underlying elastic scheduler pool! `Default` caps concurrency at CPU cores for compute efficiency, while `IO` allows 64+ threads for blocking I/O. Because they share workers, `withContext(Dispatchers.IO)` often avoids an actual OS thread context switch."
          },
          followUp: { zh: "追问陷阱：需要隔离一个慢速外部第三方库防止占满全局 64 个 IO 线程时怎么做？（使用 `Dispatchers.IO.limitedParallelism(8)` 划分独立隔离视图）。", en: "Follow-up: Isolate noisy blocking dependencies using `Dispatchers.IO.limitedParallelism(n)`." }
        },
        {
          id: "qa-i04-3", diff: "Core",
          question: { zh: "Cold Flow 与 Hot Flow（`StateFlow` / `SharedFlow`）的核心区别是什么？高吞吐流消费如何选背压算子？", en: "Compare Cold Flow vs Hot Flow (`StateFlow` / `SharedFlow`) and backpressure operators (`buffer`, `conflate`, `collectLatest`)." },
          offerAnswer: {
            zh: "Cold Flow（`flow { ... }`）在没有 collector 时不执行，每个订阅者拿到独立流；Hot Flow（`SharedFlow`/`StateFlow`）无论有无订阅者都可发射，并广播给所有订阅者（`StateFlow` 总是重放最新 1 个去重状态）。背压算子：`.buffer(N)` 解耦生产消费并发；`.conflate()` 丢弃来不及处理的中间值只看最新；`.collectLatest` 新值到达直接取消上一条未算完的收集挂起块。",
            en: "Cold Flows start lazily per collector; Hot Flows (`SharedFlow`/`StateFlow`) broadcast regardless of collectors (`StateFlow` replays latest conflated value). Operators: `buffer(N)` queues concurrently, `conflate()` skips intermediate values, and `collectLatest` cancels prior in-flight work."
          },
          followUp: { zh: "追问陷阱：`StateFlow` 会用 `equals()` 对连续相同的值去重（Equality-based conflation），而 `SharedFlow` 默认不去重、适合一次性事件（如通知/告警）。", en: "Follow-up: `StateFlow` conflates equal consecutive values; use `SharedFlow` for one-off events." }
        },
        {
          id: "qa-i04-4", diff: "Core",
          question: { zh: "什么时候选 `sealed class`，什么时候选 `sealed interface` 来建模后端领域状态或错误？", en: "When should you prefer `sealed interface` over `sealed class` for backend domain states and errors?" },
          offerAnswer: {
            zh: "需要所有子类型共享公共带状态字段或构造逻辑（如公共 `val createdAt`）时选 `sealed class`；如果子类型同时需要继承其他基类，或一个类需要属于多个密封域模型（多重继承接口能力，例如某错误既是 `RetryableError` 又是 `PaymentError`），选 `sealed interface`。两者都享有编译期 `when` 穷举校验。",
            en: "Use `sealed class` when subclasses share constructor state; use `sealed interface` when types cross class hierarchies or need multiple sealed markers (e.g., `RetryableError` + `PaymentError`). Both enforce exhaustive `when` checks."
          },
          followUp: { zh: "追问陷阱：Java 17+ 也有了 `sealed`，但 Kotlin 在同一模块不同包下（同 Gradle 编译单元）的密封子类型约束与 `when` 表达力在生态中更成熟。", en: "Follow-up: Sealed hierarchies allow all subtypes within the same module/package at compile time." }
        },
        {
          id: "qa-i04-5", diff: "Senior",
          question: { zh: "Kotlin 的 `inline` 函数与 `reified` 泛型底层如何编译为 JVM 字节码？有哪三个不能或不应 `inline` 的场景？", en: "How do `inline` and `reified` compile to JVM bytecode, and when should you avoid `inline`?" },
          offerAnswer: {
            zh: "编译器把 `inline` 函数体与传入的 Lambda 直接内联拷贝到每个调用点字节码中，消除匿名内部类/Function 对象分配，并让 `reified` 类型参数以真实 `Class` 常量写入调用处从而绕过 JVM 类型擦除。避坑场景：1) 函数体过大导致字节码膨胀与 I-Cache 抖动；2) 需要把传递进来的 Lambda 存进成员变量（除非标 `noinline`）；3) 内联函数内部直接访问类的 `private` 成员。",
            en: "The compiler inlines function + lambda bytecode into every call site, eliminating Function allocations and substituting concrete types for `reified T`. Avoid inlining large functions (code bloat), stored lambdas (use `noinline`), or private-member accessors."
          },
          followUp: { zh: "追问陷阱：`crossinline` 干什么用？（禁止传入的 Lambda 使用非局部 `return` 直接退出外层调用函数，常用于把 Lambda 包进另一个异步对象/回调中）。", en: "Follow-up: `crossinline` forbids non-local `return` from an inlined lambda when invoked inside another execution context/Runnable." }
        }
      ]
    },

    /* ===================== i05: DSA I (ARRAYS, SLIDING WINDOW, BINARY SEARCH, STACK) ===================== */
    {
      id: "i05",
      num: 5,
      pillar: "dsa",
      diagramKey: "i05",
      title: { zh: "高频算法 I：哈希、滑窗、二分与单调栈", en: "DSA I: Hashing, Sliding Window, Binary Search & Stack" },
      subtitle: {
        zh: "基于 KB 面试五步法：Two Sum / 无重复最长子串 / 答案空间二分 / 单调栈 / 区间合并（Java/Py/Kt 模板）",
        en: "KB 5-step playbook: Hashing, Sliding Window, Binary Search on Answer, Monotonic Stack & Intervals"
      },
      thesis: {
        zh: "90% 的数组与字符串高频题本质只有四大武器：哈希表空间换时间 O(1)、满足单调性的双指针滑窗 O(N)、对「答案空间」而非仅有序数组做二分 O(N log R)、以及寻找下一个更大/更小元素的单调栈 O(N)。",
        en: "90% of array/string interview problems reduce to 4 patterns: O(1) Hashing, monotonic Sliding Window O(N), Binary Search on Answer O(N log R), and O(N) Monotonic Stack for next-greater/smaller bounds."
      },
      mentalModel: {
        zh: "严格遵守 KB《Coding Interview Playbook》节奏：1) Clarify 问清类型/重复/空值/数据范围；2) Model 识别单调性或子结构；3) Brute Force 一句话说清 O(N²)；4) Optimize 落到 O(N) 或 O(N log N)；5) Defend 走查极端用例并接住 Follow-up。",
        en: "Follow the KB 5-step cadence: (1) Clarify constraints & nulls, (2) Model monotonicity/invariants, (3) State O(N²) brute force briefly, (4) Optimize cleanly, (5) Defend with edge cases & space-tradeoff follow-ups."
      },
      codeTabs: [
        {
          lang: "Java",
          code: `// 1. 滑动窗口模版 (无重复最长子串 O(N) time / O(min(N, Σ)) space)
int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastIdx = new HashMap<>();
    int left = 0, best = 0;
    for (int r = 0; r < s.length(); r++) {
        char c = s.charAt(r);
        if (lastIdx.containsKey(c)) {
            left = Math.max(left, lastIdx.get(c) + 1); // 只前进不倒退!
        }
        lastIdx.put(c, r);
        best = Math.max(best, r - left + 1);
    }
    return best;
}`
        },
        {
          lang: "Python",
          code: `# 2. 单调递减栈 (每日温度 / 下一个更大元素 O(N)) + 区间合并 O(N log N)
def daily_temperatures(temps: list[int]) -> list[int]:
    ans, stack = [0] * len(temps), []  # stack 存下标, 保持温度单调递减
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans

def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    res = []
    for s, e in intervals:
        if not res or res[-1][1] < s: res.append([s, e])
        else: res[-1][1] = max(res[-1][1], e)
    return res`
        },
        {
          lang: "Kotlin",
          code: `// 3. 答案空间二分 (如 Koko 吃香蕉 / 货物最小运载能力 O(N log(sum)))
fun shipWithinDays(weights: IntArray, days: Int): Int {
    var lo = weights.max()
    var hi = weights.sum()
    while (lo < hi) {
        val mid = lo + (hi - lo) / 2
        if (canShip(weights, days, mid)) hi = mid else lo = mid + 1
    }
    return lo
}
fun canShip(w: IntArray, days: Int, cap: Int): Boolean {
    var used = 1; var cur = 0
    for (x in w) {
        if (cur + x > cap) { used++; cur = 0 }
        cur += x
    }
    return used <= days
}`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "四大基础高频模式时间/空间复杂度坐标", en: "Core Pattern Time & Space Complexities" },
        expr: "Sliding Window: O(N)  |  Monotonic Stack: O(N) amortized  |  Binary Search Answer: O(N · log(Max−Min))  |  Intervals: O(N log N)",
        boundary: {
          zh: "边界警示：1) 滑动窗口更新 `left` 时必须取 `Math.max(left, lastIdx + 1)`，否则窗口左边界遇到旧字符会向左倒退产生错误！2) 滑动窗口求最长有效子串的前提是「窗口条件具备单调性」（有负数导致前缀和不单调时，不能用双指针，必须改用「前缀和 + 哈希表 / 单调双端队列」）。",
          en: "Boundary: In Sliding Window, `left = max(left, lastIdx + 1)` prevents moving backward on stale duplicates! Also, standard two-pointer windows fail if negative numbers break monotonicity—switch to Prefix Sum + HashMap or a Monotonic Deque."
        }
      },
      comparisonTable: {
        headers: { zh: ["高频题型信号词", "识别出的核心算法模式", "易错边界用例"], en: ["Problem Signal", "Target Pattern", "Edge Case Trap"] },
        rows: [
          { zh: ["「连续子数组」「最长/最短」「全正数」", "Sliding Window 双指针", "空串、单元素、左边界 `max()` 回退"], en: ["Contiguous subarray + positive monotonicity", "Sliding Window", "Empty input, `left = max(left, ...)`"] },
          { zh: ["「下一个更大/更小」「直方图最大矩形」", "Monotonic Stack 单调栈", "栈存下标而非值、循环数组取模 `2N`"], en: ["Next greater/smaller / Histogram area", "Monotonic Stack", "Store indices not values; leftover elements"] },
          { zh: ["「求最小化最大值 / 最大化最小值」「给定天数/容量」", "Binary Search on Answer", "防溢出 `lo + (hi - lo)/2`、闭区间死循环"], en: ["Minimize maximum / Maximize minimum", "Binary Search on Answer", "Integer overflow & `lo < hi` boundary"] }
        ],
        caption: { zh: "表 5：从题目语言信号到算法模型的快速映射表（对齐 KB Coding Playbook）。", en: "Table 5: Rapid signal-to-pattern mapping from the KB Coding Playbook." }
      },
      gotchas: [
        {
          title: { zh: "面对含「负数」的子数组和等于 K 问题强行套用滑动窗口", en: "Applying Sliding Window to Subarray Sum = K When Negatives Exist" },
          desc: {
            zh: "数组中有负数时，右移 `r` 可能使和变小、左移 `l` 可能使和变大，不再满足单调性！正确解法是维护 `prefixSum` 并用 `HashMap<prefixSum, count/firstIdx>`（O(N) 一次遍历）。",
            en: "With negative values, expanding/shrinking a window isn't monotonic! Use `PrefixSum + HashMap<sum, count>` in O(N) instead."
          }
        },
        {
          title: { zh: "二分查找写成 `(lo + hi) / 2` 且 `lo = mid` 引发溢出或死循环", en: "Mid Overflow `(lo + hi) / 2` & Infinite Loop on `lo = mid`" },
          desc: {
            zh: "在 Java/Kotlin 中 `lo + hi` 可能溢出 `Int.MAX_VALUE`，务必写 `lo + (hi - lo) / 2`；且当 `lo = mid` 时 `mid` 必须向上取整 `(lo + hi + 1) / 2`，否则在相邻两个元素 `hi = lo + 1` 时死循环。",
            en: "Always compute `lo + (hi - lo) / 2` to avoid 32-bit overflow, and round `mid` up when shrinking with `lo = mid` to avoid a 2-element infinite loop."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "在「寻找含负数的连续子数组之和等于目标 K 的个数」一题中，因为负数破坏了滑动窗口的单调性，标准 O(N) 解法是维护 ", en: "Because negative integers break Sliding Window monotonicity in 'Subarray Sum Equals K', the standard O(N) approach tracks " },
        promptAfter: { zh: " 并查找 `curSum − K` 在哈希表中已经出现过的次数。", en: " and looks up `curSum - K` frequencies in a HashMap." },
        chips: [
          { zh: "前缀和 (Prefix Sum)", en: "Prefix Sum" },
          { zh: "单调递增栈", en: "Monotonic Increasing Stack" },
          { zh: "并查集路径压缩", en: "Union-Find" },
          { zh: "二分答案区间", en: "Binary Search on Answer" }
        ],
        answerIdx: 0,
        explanation: { zh: "`sum(i..j) == K` 等价于 `prefix[j] - prefix[i-1] == K`，用哈希表以 O(1) 统计过往 `prefix - K` 出现次数即可。", en: "`sum(i..j) == K` iff `prefix[j] - prefix[i-1] == K`, turning the nested search into O(1) HashMap lookups." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：按照 KB《Coding Interview Playbook》执行一道陌生算法题的五步高分流程", en: "Ordering: Put the KB 5-Step Coding Interview Flow in exact order" },
        items: [
          { zh: "1. Clarify：复述题意并问清数据类型、数据量 N、允许重复/负数与空输入约定", en: "1. Clarify inputs, scale N, duplicates/negatives, and edge cases" },
          { zh: "2. Model & Brute Force：给出简单正确的 O(N²) 暴力基线，建立安全垫并指出瓶颈", en: "2. Model problem & state a correct brute-force baseline + its bottleneck" },
          { zh: "3. Optimize & Code：选定目标结构（如滑窗/单调栈），边写边解释核心循环不变式", en: "3. Pick optimal structure (e.g. stack/window) and code cleanly while narrating invariants" },
          { zh: "4. Defend：手走正常与极端用例，主动报出时间/空间复杂度并接住 Follow-up 追问", en: "4. Dry-run normal + edge cases, state Big-O, and handle follow-up constraints" }
        ],
        explanation: { zh: "千万不要一听到题就埋头敲键盘！前 3 分钟的澄清、暴力基线与复杂度预告最能体现 Senior 工程成熟度。", en: "Never dive straight into typing—clarifying constraints, anchoring a baseline, and defending edge cases are what separate Senior offers." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：向面试官解释「为什么单调栈虽然在 `for` 循环里嵌套了一个 `while` 弹栈循环，总时间复杂度依然是 O(N) 而不是 O(N²)」？",
          en: "Feynman Check: Explain clearly to an interviewer why a Monotonic Stack has O(N) time complexity despite having a nested `while` loop inside a `for` loop."
        },
        guide: {
          zh: "参考表达：我们看每个元素一生经历的操作次数（摊还分析 Amortized Analysis）：数组中的每个元素在整个算法执行过程中，最多只会被 `push` 进栈 1 次，也最多只会被 `pop` 出栈 1 次，绝不会二次入栈！因此内层 `while` 循环在全局所有迭代中的弹栈总次数上限严格为 N，总操作次数 ≤ 2N，均摊复杂度精确为 O(N)。",
          en: "Reference: By amortized analysis, each element in the array is pushed onto the stack at most ONCE and popped off at most ONCE over the entire run. Thus total inner `while` iterations across all `N` outer steps sum to at most `N`, giving strict O(N) time."
        }
      },
      qaBank: [
        {
          id: "qa-i05-1", diff: "Core",
          question: { zh: "Two Sum 如果内存受限且允许修改数组或需要去重输出所有不重复三元组（3Sum），思路如何演进？", en: "How does Two Sum evolve when output must list unique 3Sum triplets or when streaming memory is constrained?" },
          offerAnswer: {
            zh: "基础 Two Sum 用 HashMap 实现 O(N) 时间 O(N) 空间；若是 3Sum（输出不重复值组合），先排序 O(N log N)，外层枚举 `i` 跳过相同值，内层用首尾双指针逼近 `target` 并左右跳过重复元素，实现 O(N²) 时间 O(1) 额外空间。若流式海量大数组放不下内存，可先按哈希值分片落盘或外部排序。",
            en: "Basic Two Sum uses an O(N) HashMap. For unique 3Sum, sort O(N log N), fix `i` (skipping duplicates), and run two-pointer convergence in O(N²) time with O(1) extra space."
          },
          followUp: { zh: "追问陷阱：如果题目要求返回「原始下标」就不能直接排序打乱下标（除非存 `(val, origIdx)` 对）。", en: "Follow-up: If original indices are required, pair `(val, idx)` before sorting or stick to HashMap." }
        },
        {
          id: "qa-i05-2", diff: "Core",
          question: { zh: "如何用 O(1) 额外空间解决「数组中的最长山脉 / 接雨水（Trapping Rain Water）」？为什么双指针比单调栈更省空间？", en: "Compare Monotonic Stack vs Two Pointers for 'Trapping Rain Water'—why do two pointers drop space to O(1)?" },
          offerAnswer: {
            zh: "单调栈按「行」横着蓄水，需 O(N) 栈空间；双指针按「列」竖着蓄水：每个位置能接多少水取决于 `min(leftMax, rightMax) − height[i]`。如果 `height[left] < height[right]`，那么左侧 `leftMax` 必定小于右侧全局真 `rightMax`（至少不小于当前的 `height[right]`），因此可以当场安全结算 `left` 列，仅用两个指针 + 两个最大值变量实现 O(N) 时间 O(1) 空间。",
            en: "Monotonic Stack computes water horizontally in O(N) space. Two Pointers compute vertically: `water[i] = min(leftMax, rightMax) - h[i]`. Whenever `h[left] < h[right]`, `leftMax` is guaranteed to be the smaller bottleneck, allowing immediate O(1)-space settlement!"
          },
          followUp: { zh: "追问陷阱：如果面试官改成「带漏水孔」或者二维接雨水（Trapping Rain Water II）怎么办？（二维必须从外围一圈入最小堆做 Dijkstra 式边界灌水 O(MN log(MN))）。", en: "Follow-up: 2D Trapping Rain Water uses a Min-Heap starting from the outer perimeter (`O(MN log MN)`)." }
        },
        {
          id: "qa-i05-3", diff: "Senior",
          question: { zh: "怎么用「答案空间二分（Binary Search on Answer）」解决「在 D 天内送达包裹的最小运载能力」或「分割数组的最大值」？", en: "How do you recognize and prove Binary Search on Answer (e.g., Ship Packages Within D Days / Split Array Largest Sum)?" },
          offerAnswer: {
            zh: "特征：题目求「最小化某个容量上限（使可行）」或「最大化某个最小间隔」，且只要容量 `C` 可行，那么任何更大容量 `C' > C` 也必然可行（呈现完美的单调布尔函数 `F, F, ..., F, T, T, ...`）。因此只需在 `[max(w), sum(w)]` 区间二分枚举容量 `mid`，再用 O(N) 贪心模拟检查是否能在 D 天内运完，总复杂度 O(N log(sum(w)))。",
            en: "Signal: 'minimize the maximum capacity' where feasibility is monotonic (`False...False, True...True`). Binary search the answer range `[max(w), sum(w)]` and validate each candidate greedily in O(N) for total `O(N log Sum)`."
          },
          followUp: { zh: "追问陷阱：明确区分下界 `lo` 为什么不能从 `0` 开始——如果 `cap < max(weights)` 单个最重包裹就永远运不走，直接破坏单调检查。", en: "Follow-up: Lower bound MUST start at `max(weights)`, not 0, or `canShip` breaks on oversized items." }
        },
        {
          id: "qa-i05-4", diff: "Core",
          question: { zh: "如果输入规模大到有重复数字的旋转排序数组（Search in Rotated Sorted Array II），最坏时间复杂度为什么退化到 O(N)？", en: "Why does binary search in a rotated sorted array with duplicates degrade from O(log N) to O(N) worst-case?" },
          offerAnswer: {
            zh: "当出现 `nums[lo] == nums[mid] == nums[hi]`（例如 `[1,0,1,1,1]` 与 `[1,1,1,0,1]`）时，根本无法判断哪一半有序，只能做 `lo++` 和 `hi--` 缩小区间。如果数组全是一堆重复数字里藏一个目标值，就会逐一退化为 O(N) 线性扫描。",
            en: "When `nums[lo] == nums[mid] == nums[hi]` (e.g., `[1,0,1,1,1]`), you cannot determine which half is sorted—forcing `lo++`, `hi--`, which degrades to O(N) when duplicates dominate."
          },
          followUp: { zh: "追问陷阱：面试主动把平均 O(log N) 与最坏 O(N) 分开说明，往往立刻加分。", en: "Follow-up: Always explicitly state O(log N) average vs O(N) worst case with duplicates." }
        },
        {
          id: "qa-i05-5", diff: "Senior",
          question: { zh: "合并区间（Merge Intervals）和会议室调度（Meeting Rooms II）在排序规则和扫描线思路上有什么联系？", en: "Compare Merge Intervals vs Meeting Rooms II—how does Sweep Line unify interval overlap problems?" },
          offerAnswer: {
            zh: "Merge Intervals 按起点升序排序后线性合并重叠右边界 `max(end)`。Meeting Rooms II 求最大同时重叠房间数，有两种标准解法：1) 按起点排序 + 最小堆维护当前最先结束的会议时间；2) 扫描线（Sweep Line）：把每个区间拆成 `(start, +1)` 和 `(end, -1)` 事件排序累加，峰值即所需最少会议室数（注：同时间点先处理 `-1` 退房再处理 `+1` 入住）。",
            en: "Merge Intervals sorts by start and extends `end`. Meeting Rooms II finds max concurrent overlap via either a Min-Heap of end times OR Sweep Line events `(start, +1)` / `(end, -1)` (process `-1` before `+1` on ties)."
          },
          followUp: { zh: "追问陷阱：如果会议时间范围跨度很小（比如 0–1440 分钟）怎么做？（可以用差分数组桶排序达到纯 O(N + T)！）。", en: "Follow-up: Bounded integer timestamps allow a difference array in O(N + T) without sorting." }
        }
      ]
    },

    /* ===================== i06: DSA II (TREES, GRAPHS, DIJKSTRA, UNION-FIND, TRIE, HEAP) ===================== */
    {
      id: "i06",
      num: 6,
      pillar: "dsa",
      diagramKey: "i06",
      title: { zh: "高频算法 II：树图、Dijkstra、并查集与堆", en: "DSA II: Trees, Graphs, Dijkstra, Union-Find & Heaps" },
      subtitle: {
        zh: "BFS/DFS 递归与迭代、拓扑排序 Kahn 算法、Dijkstra 最短路径、并查集路径压缩、Trie 与 Top-K 堆",
        en: "BFS/DFS, Kahn Topological Sort, Dijkstra Priority Queue, Union-Find, Trie & Top-K Min-Heap"
      },
      thesis: {
        zh: "树与图题的关键在于先定性「边权与环」：无权图最短路用 BFS；有向无环依赖调度用 Kahn 拓扑排序；非负加权图用 Dijkstra 最小堆；动态连通分量用带路径压缩的并查集；流式 Top-K 用大小 K 的最小堆。",
        en: "Pick graph algorithms by edge weights and cycles: unweighted shortest path → BFS; DAG dependencies → Kahn Topological Sort; non-negative weighted graph → Dijkstra; dynamic connectivity → Union-Find; streaming Top-K → size-K Min-Heap."
      },
      mentalModel: {
        zh: "把 Dijkstra 看作「带贪心距离优先级的升级版 BFS」；把并查集看作不断把子树扁平化直接挂到老祖宗节点上的 O(α(N)) ≈ O(1) 俱乐部；把 Top-K 最小堆看作「只保留当前前 K 强的淘汰赛守门员」。",
        en: "Think of Dijkstra as BFS upgraded with a Min-Heap priority queue; Union-Find as a club flattening member trees straight to the root in ~O(1); and a size-K Min-Heap as a gatekeeper evicting the weakest candidate."
      },
      codeTabs: [
        {
          lang: "Java",
          code: `// 1. Dijkstra 非负权最短路 O((V + E) log V)
int[] dijkstra(int n, List<int[]>[] adj, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    pq.offer(new int[]{0, src});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int d = cur[0], u = cur[1];
        if (d > dist[u]) continue; // ⚠ 懒删除：跳过已过时的堆条目!
        for (int[] e : adj[u]) {
            if (d + e[1] < dist[e[0]]) {
                dist[e[0]] = d + e[1];
                pq.offer(new int[]{dist[e[0]], e[0]});
            }
        }
    }
    return dist;
}`
        },
        {
          lang: "Python",
          code: `# 2. Union-Find (路径压缩 + 按秩合并) & Kahn 拓扑排序
class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n
    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]
    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb: return False
        if self.rank[ra] < self.rank[rb]: ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]: self.rank[ra] += 1
        return True`
        },
        {
          lang: "Kotlin",
          code: `// 3. 流式 Top-K 最大元素 (大小 K 的最小堆 O(N log K)) + Trie 节点
fun topKFrequent(nums: IntArray, k: Int): IntArray {
    val freq = HashMap<Int, Int>()
    for (x in nums) freq[x] = (freq[x] ?: 0) + 1
    val pq = PriorityQueue<Int>(compareBy { freq[it]!! }) // Min-Heap by frequency
    for (key in freq.keys) {
        pq.offer(key)
        if (pq.size > k) pq.poll() // 淘汰频率最小的守门员
    }
    return IntArray(k) { pq.poll() }
}`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "经典图与树结构复杂度对照", en: "Graph, Tree, Union-Find & Heap Complexities" },
        expr: "Dijkstra: O((V + E) log V)  |  Kahn Topo: O(V + E)  |  Union-Find: O(α(N)) ≈ O(1)  |  Top-K Heap: O(N log K)",
        boundary: {
          zh: "边界警示：1) Dijkstra 绝对禁止用于含**负权边**的图（一旦弹出出堆就假定已最优，无法被后面负边纠正），含负权需用 Bellman-Ford O(VE)；2) Dijkstra 用语言内置堆时记得写 `if (d > dist[u]) continue;` 懒过滤过时记录，否则复杂稠密图性能大跌。",
          en: "Boundary: Dijkstra FAILS on negative-weight edges (use Bellman-Ford O(VE) instead). Always include `if (d > dist[u]) continue;` for lazy-deletion in heap-based Dijkstra!"
        }
      },
      comparisonTable: {
        headers: { zh: ["问题模型", "最优算法选型", "关键边界检查"], en: ["Graph / Tree Problem", "Optimal Algorithm", "Critical Check"] },
        rows: [
          { zh: ["无权图最少步数 / 迷宫", "BFS 队列层序扩散 O(V + E)", "入队瞬间标记 `visited` 而非出队才标，防重复爆队列"], en: ["Unweighted shortest path", "BFS O(V + E)", "Mark `visited` on ENQUEUE, not dequeue!"] },
          { zh: ["课程依赖 / 任务调度判环", "Kahn 入度表 BFS 拓扑排序 O(V + E)", "最终输出节点数 `< N` 即证明存在有向环"], en: ["Dependency schedule / DAG cycle", "Kahn BFS Topo Sort", "If sorted count < N, graph has a cycle"] },
          { zh: ["前缀自动补全 / 词频匹配", "Trie 字典树 (或压缩 Radix Tree)", "注意字符集大小（ASCII 26 vs 通用 UTF-8 HashMap）"], en: ["Prefix autocomplete / lookup", "Trie / Radix Tree", "Size children by alphabet (arr[26] vs HashMap)"] }
        ],
        caption: { zh: "表 6：树、图与字符串索引高频模型的算法与防守清单。", en: "Table 6: Choosing and defending Tree/Graph/Trie algorithms." }
      },
      gotchas: [
        {
          title: { zh: "写 BFS 时等「从队列弹出（Pop）」才标记 `visited` 导致指数级重复入队", en: "Marking Nodes `visited` on Queue Pop Instead of Push in BFS" },
          desc: {
            zh: "网格图或稠密图中多个邻居同时连向同一个尚未出队的节点。如果只在 `poll()` 时标记 visited，同一节点会被塞进队列成千上万次导致 TLE/OOM！必须在 `offer()` 入队那一刻立刻标为已访问。",
            en: "In grids/dense graphs, marking `visited` on `pop()` lets dozens of neighbors push the same node repeatedly. Always mark `visited` immediately on `push()`!"
          }
        },
        {
          title: { zh: "求 Top-K 最大的元素时误建「最大堆」或直接全排序", en: "Using a Max-Heap (O(N log N)) Instead of a Size-K Min-Heap for Top-K Largest" },
          desc: {
            zh: "把 N 个数全塞进最大堆复杂度仍是 `O(N log N)` 且爆内存！流式求 Top-K 最大值，必须维护一个**大小仅为 K 的最小堆**——堆顶是第 K 大的门神，新元素比堆顶大才踢掉堆顶入堆（时间 `O(N log K)`，空间 `O(K)`）。",
            en: "Pushing all N items into a Max-Heap takes O(N) space and O(N log N) time. Streaming Top-K Largest requires a **size-K Min-Heap** keeping the Kth-largest threshold at the root (`O(N log K)` time, `O(K)` space)."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "Dijkstra 算法能够通过贪心优先队列一次确定最短距离的核心前提是所有边权均非负；若图中存在负权边但无负环，则必须改用 ", en: "Dijkstra's greedy relaxation requires non-negative edge weights; if negative-weight edges exist (without negative cycles), you must switch to " },
        promptAfter: { zh: " 进行最多 V−1 轮松弛。", en: " performing up to V-1 relaxation passes." },
        chips: [
          { zh: "Bellman-Ford 算法 (O(V·E))", en: "Bellman-Ford (O(V·E))" },
          { zh: "Kahn 拓扑排序", en: "Kahn Topological Sort" },
          { zh: "Union-Find 并查集", en: "Union-Find" },
          { zh: "Trie 前缀树", en: "Trie" }
        ],
        answerIdx: 0,
        explanation: { zh: "Bellman-Ford 允许负权边并在第 V 轮还能松弛时直接探测出负权环（也可扩展为求 K 步以内最短路径，如 Cheap Flights Within K Stops）。", en: "Bellman-Ford handles negative edges, detects negative cycles on pass V, and adapts naturally to K-stop constraints." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将高频图/树工程场景匹配到正确的数据结构与算法", en: "Matching: Connect Graph/Tree Interview Scenarios to Optimal Algorithms" },
        pairs: [
          { left: { zh: "百万级动态合并社交圈/岛屿连通性查询", en: "Dynamic connected components / islands" }, right: { zh: "并查集 (路径压缩 + 按秩合并, ~O(1))", en: "Union-Find (path compression + rank)" } },
          { left: { zh: "任务编排 DAG 依赖解析与循环依赖检测", en: "DAG task ordering & cycle detection" }, right: { zh: "Kahn 入度队列拓扑排序 O(V + E)", en: "Kahn in-degree BFS topological sort" } },
          { left: { zh: "十亿级日志流里实时保留最大的 100 条延迟", en: "Streaming Top-100 latencies over 1B events" }, right: { zh: "大小为 100 的最小堆 Min-Heap O(N log K)", en: "Size-100 Min-Heap O(N log K) time, O(K) RAM" } },
          { left: { zh: "带不同正权重路费的城市间最省钱路线", en: "Shortest path with positive edge costs" }, right: { zh: "Dijkstra + 懒删除优先队列 O((V+E) log V)", en: "Dijkstra + lazy-pop PriorityQueue" } }
        ],
        explanation: { zh: "连通性选并查集、有向依赖选拓扑排序、Top-K 选反向小根堆、正权最短路选 Dijkstra。", en: "Union-Find for connectivity, Kahn for DAGs, Min-Heap for Top-K largest, Dijkstra for non-negative shortest paths." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么流式查找 Top-K 最大元素要反直觉地用『最小堆』，以及什么时候桶排序（Bucket Sort）比堆更快」？",
          en: "Feynman Check: Explain why finding the Top-K LARGEST elements uses a MIN-heap, and when Bucket Sort beats a heap at O(N)."
        },
        guide: {
          zh: "参考表达：想象你在守一个只有 K 个席位的 VIP 榜单。要想高效决定一个新来的人能不能进榜，你不需要知道榜首第一名有多强，你只需要瞬间看到榜单里**目前最弱的那个人（第 K 名）**有多强！最小堆把这第 K 名放在堆顶 O(1) 可看：只要新人比门神强，就踢掉门神把新人放进来重新调整（O(log K)），这样内存中永远只存 K 个人。如果像 Top-K 高频词那样频次绝对不可能超过总数 N，直接开一个长度为 N+1 的桶数组按频次倒序收集，就能做到纯 O(N) 连 log K 都省了！",
          en: "Reference: Imagine guarding an exclusive K-seat VIP list. To admit or reject a newcomer in O(1), you only need to compare against the WEAKEST member currently inside (the Kth largest)—which sits at the root of a size-K Min-Heap! Whenever a larger item arrives, pop the gatekeeper and push in O(log K). And when values/frequencies are bounded in `[0, N]` (like Top-K Frequent Elements), Bucket Sort drops complexity all the way to O(N)!"
        }
      },
      qaBank: [
        {
          id: "qa-i06-1", diff: "Core",
          question: { zh: "写非递归版二叉树中序遍历与判断是否为合法二叉搜索树（Validate BST）最容易写错哪里？", en: "What is the classic mistake in 'Validate Binary Search Tree' and iterative inorder traversal?" },
          offerAnswer: {
            zh: "经典错误是只检查 `left.val < root.val < right.val`！BST 要求左子树**所有**节点都严格小于当前根、右子树**所有**节点都严格大于当前根。正确做法要么递归传递 `(minBound, maxBound)` 上下界（用 `Long.MIN/MAX` 防 `Integer.MIN_VALUE` 边界坑），要么做中序遍历验证序列严格递增。",
            en: "Checking only immediate children (`left < root < right`) fails on deep subtrees! Pass strict `(min, max)` bounds down recursion (using 64-bit bounds to avoid `INT_MIN/MAX` traps) or verify strictly increasing inorder traversal."
          },
          followUp: { zh: "追问陷阱：如果树极深（退化成链表 N=10^5）递归会 StackOverflow，怎么办？（使用显式 Stack 做迭代中序遍历，或 Morris O(1) 线索遍历）。", en: "Follow-up: Skewed trees (N=10^5) overflow the call stack—use an explicit iterative stack." }
        },
        {
          id: "qa-i06-2", diff: "Core",
          question: { zh: "二叉树的最近公共祖先（LCA）如果扩展到「节点不一定在树中」或「有父指针」，如何修改算法？", en: "How does Lowest Common Ancestor (LCA) change if nodes might be absent or if each node has a `parent` pointer?" },
          offerAnswer: {
            zh: "标准递归在单边命中且假设两节点必存在时提前返回；若节点可能缺失，必须遍历整棵树并用计数器/标记确认 `p` 和 `q` 均被找到才返回非空 LCA。若节点自带 `parent` 指针，问题瞬间等价于「找两个相交链表的第一个交点」——双指针 A 走完跳 B 头、B 走完跳 A 头，实现 O(H) 时间 O(1) 空间！",
            en: "If nodes may be absent, traverse the full tree and verify both `p` and `q` were seen before returning a match. With `parent` pointers, LCA becomes 'Intersection of Two Linked Lists' using two pointers in O(H) time, O(1) space."
          },
          followUp: { zh: "追问陷阱：如果是二叉搜索树（BST）的 LCA？（直接利用数值大小比较分叉点 O(H) 时间 O(1) 空间）。", en: "Follow-up: In a BST, simply walk down until `p` and `q` split on opposite sides of `cur.val`." }
        },
        {
          id: "qa-i06-3", diff: "Senior",
          question: { zh: "Top-K 高频元素（Top K Frequent Elements）：对比最小堆 `O(N log K)`、桶排序 `O(N)` 与 Quickselect `O(N)` 平均的取舍？", en: "Compare Min-Heap (`O(N log K)`), Bucket Sort (`O(N)`), and Quickselect (`O(N)` avg) for Top-K Frequent Elements." },
          offerAnswer: {
            zh: "最小堆最适合海量流式数据且仅需 `O(K)` 额外空间；桶排序因为频次范围严格落在 `[1, N]` 之间达到绝对 `O(N)` 最坏时间，但需要 `O(N)` 桶空间且不适合值域无界的浮点数 Top-K；Quickselect 平均 `O(N)` 空间 `O(1)` 原地修改，但最坏退化到 `O(N²)`（需随机化选枢轴且不适合在线流式数据）。",
            en: "Min-Heap shines for unbounded streams with `O(K)` memory; Bucket Sort guarantees `O(N)` worst-case time because frequencies ≤ N (needs `O(N)` buckets); Quickselect gives `O(N)` average in-place, yet has `O(N²)` worst-case and needs all items in RAM."
          },
          followUp: { zh: "追问陷阱：如何在分布式集群（100 台机器各存 10 亿条日志）求全局 Top-100 热词？（先按 Hash 分片聚合计数，每台本地算局部 Top-100，再由协调节点用最小堆归并 100×100 条得出全局 Top-100）。", en: "Follow-up: Distributed Top-K hashes keys across shards, computes local Top-K per shard, and merges shard Top-Ks on a coordinator." }
        },
        {
          id: "qa-i06-4", diff: "Senior",
          question: { zh: "Kahn 拓扑排序（BFS 入度）与三色标记 DFS 判环各自适合什么场景？需要输出字典序最小拓扑序列怎么办？", en: "Compare Kahn BFS vs 3-color DFS for cycle detection, and how do you output the lexicographically smallest topological order?" },
          offerAnswer: {
            zh: "两者均为 `O(V + E)`。三色 DFS（0 未访、1 访问中在栈上、2 已完成）写判环极简洁；而 Kahn 算法（维护 `inDegree[]` 为 0 的队列）直观映射真实任务调度就绪队列。若要求输出字典序最小，只需把 Kahn 里的普通 `Queue` 换成最小堆 `PriorityQueue` 即可（O((V+E) log V)）。",
            en: "Both are `O(V + E)`. 3-color DFS (`0/1/2`) cleanly detects back-edges; Kahn BFS tracks zero-indegree ready tasks naturally. Replacing Kahn's FIFO Queue with a Min-Heap yields the lexicographically smallest order."
          },
          followUp: { zh: "追问陷阱：如果任务可以并行执行且各自有耗时，怎么算整个 DAG 最短完成总时间？（在拓扑序上做关键路径 DP：`finish[v] = dur[v] + max(finish[u])`）。", en: "Follow-up: Minimum DAG completion time with parallel execution runs critical-path DP along topological order." }
        },
        {
          id: "qa-i06-5", diff: "Core",
          question: { zh: "如果需要在 Trie（前缀树）中支持通配符 `.` 模糊匹配或实时返回热度最高的前 3 条搜索建议，结构如何改造？", en: "How do you extend a Trie to support wildcard `.` matching or Top-3 hottest autocomplete suggestions in O(prefixLen)?" },
          offerAnswer: {
            zh: "支持 `.` 通配符时，遇到 `.` 枚举当前节点所有非空子节点递归分支（DFS 回溯）；为了支持 O(L) 极速返回 Top-3 自动补全而不每次遍历整棵子树，直接把按热度排好序的「Top-3 候选列表」缓存预存在 Trie 从根到词尾路径的每一个节点上（以空间换时间）。",
            en: "Wildcard `.` branches recursively across all existing children. For O(L) Top-3 autocomplete, pre-cache a sorted Top-3 list directly on every Trie node along each word's path (space-for-latency tradeoff)."
          },
          followUp: { zh: "追问陷阱：Trie 节点字符稀疏时，用固定 `Node[26]` 还是 `HashMap<Character, Node>`？（全英文小写用数组最快，支持任意 Unicode/内存受限用 HashMap 或压缩前缀树 Radix Tree）。", en: "Follow-up: Use `Node[26]` for lowercase ASCII speed; use `HashMap` or Radix Tree compression for sparse/Unicode alphabets." }
        }
      ]
    }

  ]
};
