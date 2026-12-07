/* ============================================================
   Technical Interview Studio (Part 2: Modules i07–i12, 36 MCQs & Cheatsheet)
   DSA III · PostgreSQL · Redis · Kafka/ES/gRPC · K8s/AWS · Resilience/OTel
   ============================================================ */

window.INTERVIEW_DATA_P2 = {
  modules: [
    /* ===================== i07: DSA III (DP, BACKTRACKING, GREEDY & PRACTICAL CODING) ===================== */
    {
      id: "i07",
      num: 7,
      pillar: "dsa",
      diagramKey: "i07",
      title: { zh: "高频算法 III：动态规划、回溯与工程手写题", en: "DSA III: DP, Backtracking & Practical Coding" },
      subtitle: {
        zh: "状态定义与滚动数组降维、回溯剪枝、O(1) LRU Cache、指数退避抖动重试与 RRF 融合检索",
        en: "DP state compression, backtracking pruning, O(1) LRU Cache, jittered retry & RRF fusion"
      },
      thesis: {
        zh: "高级工程师除了能写 0-1 背包、编辑距离与排列剪枝外，近年大厂高频「实战编码（Practical Coding）」必考手写 O(1) LRU Cache、带 Jitter 退避重试、RRF 多路排序融合与 Top-K 余弦检索。",
        en: "Beyond classic DP (Knapsack, Edit Distance) and Backtracking, modern Senior loops heavily test Practical Coding: O(1) LRU Cache, exponential backoff + full jitter, Reciprocal Rank Fusion (RRF), and Top-K heap search."
      },
      mentalModel: {
        zh: "动态规划 = 带记忆化缓存的 DAG 状态转移（如果 `dp[i][j]` 只依赖上一行，立刻用逆序滚动一维数组砍掉一维空间）；工程编码题 = 严谨输入校验（非法参数/零向量/空表）+ 核心算法 + 追问幂等性边界。",
        en: "DP is simply memoized transitions over an implicit DAG (compress 2D rows to 1D rolling arrays when dependencies are local). Practical coding pairs clean core logic with defensive edge-case validation and idempotency awareness."
      },
      codeTabs: [
        {
          lang: "Java (LRU O(1))",
          code: `// O(1) 并发/单线程 LRU Cache (HashMap + 双向链表哨兵节点)
class LRUCache {
    static class Node { int k, v; Node prev, next; Node(int k, int v) { this.k=k; this.v=v; } }
    private final int cap;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0), tail = new Node(0, 0);
    public LRUCache(int cap) { this.cap = cap; head.next = tail; tail.prev = head; }
    private void unlink(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void insertFront(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }
    public int get(int k) {
        Node n = map.get(k);
        if (n == null) return -1;
        unlink(n); insertFront(n);
        return n.v;
    }
    public void put(int k, int v) {
        if (map.containsKey(k)) { Node n = map.get(k); n.v = v; unlink(n); insertFront(n); return; }
        if (map.size() == cap) { Node lru = tail.prev; unlink(lru); map.remove(lru.k); }
        Node n = new Node(k, v); map.put(k, n); insertFront(n);
    }
}`
        },
        {
          lang: "Python (KB Labs)",
          code: `# 来自 KB《面试实验室：编码练习》：RRF 融合 + 指数退避抖动重试
import random, time

def reciprocal_rank_fusion(rankings: list[list[str]], smooth: int = 60) -> list[str]:
    if smooth < 0: raise ValueError("smooth must be non-negative")
    scores: dict[str, float] = {}
    for ranking in rankings:
        for rank, doc_id in enumerate(dict.fromkeys(ranking), 1): # 每路先去重!
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (smooth + rank)
    return sorted(scores, key=lambda d: (-scores[d], d))

def with_retry(fn, retries=3, base=0.5, retryable=(TimeoutError, ConnectionError)):
    for attempt in range(retries + 1):
        try: return fn()
        except retryable:
            if attempt == retries: raise
            time.sleep(base * (2 ** attempt) * random.uniform(0.5, 1.5))`
        },
        {
          lang: "Kotlin (DP)",
          code: `// 0-1 背包一维空间压缩 (内层逆序防同一物品重复放入!)
fun canPartition(nums: IntArray): Boolean {
    val total = nums.sum()
    if (total % 2 != 0) return false
    val target = total / 2
    val dp = BooleanArray(target + 1).apply { this[0] = true }
    for (x in nums) {
        for (j in target downTo x) { // ⚠ 0-1 背包必须倒序; 完全背包才正序!
            dp[j] = dp[j] || dp[j - x]
        }
    }
    return dp[target]
}`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "背包遍历方向法则与工程检索复杂度", en: "Knapsack Loop Direction & Practical Search Big-O" },
        expr: "0-1 Knapsack: j = target downTo w[i]  |  Unbounded: j = w[i]..target  |  Top-K Cosine: O(N·d + N log K)",
        boundary: {
          zh: "边界警示：1) 0-1 背包压缩为一维数组时内层必须**倒序**遍历，否则刚更新过的 `dp[j - w]` 会在同一件物品上被重复使用变成完全背包！2) KB RRF 实操细节：每条检索路线内部必须先 `dict.fromkeys()` 去重（同一个文档在单路里重复出现不能加两次分），且 `smooth` 是平滑常数不是 top-k。",
          en: "Boundary: 1D 0-1 Knapsack MUST loop capacity backward (`target downTo w`) or items reuse infinitely. In RRF fusion (KB J2), deduplicate within each ranking list first so duplicate hits never double-score."
        }
      },
      comparisonTable: {
        headers: { zh: ["范式 / 工程题", "核心设计要点", "高频 Follow-up 追问"], en: ["Pattern / Practical", "Core Design", "High-Freq Follow-Up"] },
        rows: [
          { zh: ["动态规划 (DP)", "状态定义无后效性 + Base Case + 状态压缩", "如何还原输出具体决策路径？（记录 parent/choice）"], en: ["Dynamic Programming", "Markov state + base cases + 1D compression", "How to reconstruct the actual chosen path?"] },
          { zh: ["回溯剪枝 (Backtracking)", "排序后 `i > start && nums[i]==nums[i-1]` 去重", "如何避免重复修改同一数组引起的引用污染？（深拷贝结果）"], en: ["Backtracking", "Sort + skip `nums[i]==nums[i-1]` at same depth", "Cloning current path before adding to results"] },
          { zh: ["LRU / LFU Cache", "HashMap + 双向链表（LFU 加频次桶链）做到全 O(1)", "如何扩展为线程安全分片 Sharded LRU + TTL 过期？"], en: ["LRU / LFU Cache", "HashMap + doubly-linked list for O(1) get/put", "Making it thread-safe via lock striping + TTL"] },
          { zh: ["Retry + Backoff + Jitter", "指数退避 + 随机抖动防惊群恢复雪崩", "支付调用能直接重试吗？（必须绑定 Idempotency-Key！）"], en: ["Jittered Retry", "Exponential backoff + jitter stops thundering herd", "Only safe for payments with Idempotency-Key!"] }
        ],
        caption: { zh: "表 7：算法与工程实战编码题的加分防守点。", en: "Table 7: Senior defense points across DP, Backtracking, and Practical Coding." }
      },
      gotchas: [
        {
          title: { zh: "手写 LRU Cache 时不用双向链表哨兵头尾节点导致边界空指针翻车", en: "Omitting Sentinel Head/Tail Nodes in Doubly-Linked LRU Cache" },
          desc: {
            zh: "在面试白板手写双向链表删除/插头节点时，如果没有 dummy `head` 和 `tail` 哨兵节点，光处理空链表、单节点、头尾变更的 `if/else` 就会占掉一半时间且极易 NullPointerException。加一对哨兵节点只需 4 行 `unlink` + `insertFront`。",
            en: "Without dummy `head`/`tail` sentinels, `unlink()` and `insertFront()` explode into error-prone null checks. Dummy sentinels cut pointer bugs to zero."
          }
        },
        {
          title: { zh: "向量检索 / RRF / 退避重试漏掉非法边界校验", en: "Skipping Input Validation on Cosine Search, RRF, and Retry Wrappers" },
          desc: {
            zh: "参考 KB《编码练习》：余弦相似度遇到零向量、长度不等或 `NaN/Inf` 必须显式报错；RRF 对并列分数需加确定性次级排序键（如 doc_id）保证可复现性；重试只能捕获可重试瞬态异常（`TimeoutError`），不能对 `400 Bad Request` 盲目重试。",
            en: "Per KB Coding Lab: reject zero/NaN/mismatched vectors in cosine search, add deterministic tie-breaking on doc_id in RRF, and only retry transient errors (never 400 validation errors)."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "在手写 `O(1)` LRU Cache 时，我们需要通过 Key 在 `O(1)` 时间内直接定位并摘除链表中间的任意节点然后移到头部，因此底层必须组合哈希表与 ", en: "To achieve strict O(1) get and put in an LRU Cache—including deleting an arbitrary middle node and moving it to the front—you must combine a HashMap with a " },
        promptAfter: { zh: " （单向链表删除需遍历找前驱，会退化为 O(N)）。", en: " (a singly-linked list degrades removal to O(N))." },
        chips: [
          { zh: "双向链表 (Doubly-Linked List)", en: "Doubly-Linked List" },
          { zh: "单调递减栈", en: "Monotonic Stack" },
          { zh: "最小优先堆", en: "Min Priority Queue" },
          { zh: "Trie 字典树", en: "Trie" }
        ],
        answerIdx: 0,
        explanation: { zh: "双向链表节点自带 `prev` 与 `next` 指针，配合 HashMap 定位节点后 `unlink` 与 `insertFront` 均为严格 O(1)。", en: "Doubly-linked nodes hold `prev` and `next` pointers so unlinking any node looked up in the HashMap is O(1)." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将 DP/工程编码题匹配到最核心的不变式或技巧", en: "Matching: Connect DP & Practical Coding Problems to Key Invariants" },
        pairs: [
          { left: { zh: "0-1 背包空间压缩", en: "1D 0-1 Knapsack Compression" }, right: { zh: "容量内循环必须从大到小倒序，防止物品重复选用", en: "Iterate capacity backward so each item is used at most once" } },
          { left: { zh: "带全抖动指数退避重试", en: "Exponential Backoff + Jitter" }, right: { zh: "打散重试时间窗防下游刚恢复即被同步雪崩打挂", en: "Spreads retry storms + needs Idempotency-Key for writes" } },
          { left: { zh: "RRF 多路检索融合", en: "Reciprocal Rank Fusion (RRF)" }, right: { zh: "按 1/(60 + rank) 融合名次且每路先去重 + 并列按 ID 稳排", en: "Sums 1/(60+rank) after per-list dedup + tie-break by ID" } },
          { left: { zh: "编辑距离 (Edit Distance)", en: "Edit Distance DP" }, right: { zh: "dp[i][j] 比较替换/删除/插入三方向最小值，可滚成 1D", en: "Min of replace/delete/insert states; compresses to 1D row" } }
        ],
        explanation: { zh: "把经典算法不变式和 KB 实战编码题一起吃透，无论考 LeetCode 还是工程实操都能从容过关。", en: "Pairing classical DP invariants with KB practical engineering patterns covers both algorithm and real-world coding rounds." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么手写带重试的支付客户端函数时，指数退避和随机抖动（Jitter）还不够安全，必须在架构上引入哪些保护」？",
          en: "Feynman Check: Explain why exponential backoff + jitter is STILL unsafe for a payment API client without additional architectural guarantees."
        },
        guide: {
          zh: "参考表达：退避和抖动只能防止海量客户端同一秒重试把支付网关打垮（解决流量拥塞问题），但它无法解决「请求到底有没有成功」的二义性！假设第一次扣款请求其实已经到达银行并扣钱成功，只是响应包在返回路上超时丢了。如果不带全局唯一 `Idempotency-Key`，客户端发起第 2 次重试就会扣用户两笔钱！同时还要限制只在可重试错误（如网络超时/503）上重试，并在业务层给重试设总超时预算（Deadline）。",
          en: "Reference: Backoff + jitter prevent synchronized retry storms, NOT duplicate side effects! If the first charge succeeded at the bank but the HTTP response timed out, a retry without a persistent `Idempotency-Key` double-charges the customer. You also need strict retryable-error filtering (never retry 400s) and an overall request deadline."
        }
      },
      qaBank: [
        {
          id: "qa-i07-1", diff: "Core",
          question: { zh: "如何区别和实现 0-1 背包与完全背包？如果求「组合数（顺序无关）」vs「排列数（顺序有关，如爬楼梯）」循环顺序怎么变？", en: "Distinguish 0-1 vs Unbounded Knapsack, and Combination vs Permutation loop nesting order in 1D DP." },
          offerAnswer: {
            zh: "0-1 背包每件物品至多用一次，1D 容量内层**倒序**；完全背包每件可用无限次，1D 容量内层**正序**。若求组合数（先选物品再选容量，如 Coin Change II：`[1,2]` 和 `[2,1]` 算一种），必须外层遍历物品、内层遍历容量；若求排列数（如 Combination Sum IV：不同顺序算不同方案），必须外层遍历容量、内层遍历物品！",
            en: "0-1 loops capacity backward; Unbounded loops capacity forward. For Combinations (order-independent, Coin Change II), put items in the OUTER loop and capacity INNER. For Permutations (order-sensitive, Combination Sum IV), put capacity OUTER and items INNER."
          },
          followUp: { zh: "追问陷阱：面试直接拿 `[1, 2]` 目标 `3` 手算一遍外层循环，10 秒就能零失误验证循环顺序！", en: "Follow-up: Dry-run `coins=[1,2], target=3` quickly to prove why outer-item gives combinations (2) while outer-sum gives permutations (3)." }
        },
        {
          id: "qa-i07-2", diff: "Senior",
          question: { zh: "手写 LRU Cache 之后，面试官追问：「如何在高并发多线程下把 LRU 改造成低锁竞争且支持过期时间 TTL 的内存缓存？」", en: "Follow-up on LRU Cache: How do you scale an in-memory LRU to high concurrency with TTL expiration?" },
          offerAnswer: {
            zh: "1) `get()` 也会移动链表节点属于写操作，不能用简单读写锁！工程标准是 **Segmented / Sharded LRU**（按 Key Hash 拆成 16 或 64 个独立分片各自加锁，或像 Caffeine/W-TinyLFU 用环形读写缓冲区异步批处理淘汰）；2) 每个节点存 `expireAt` 时间戳，采用惰性删除（读取发现过期当场驱逐）+ 后台定时随机采样/时间轮清理防止冷过期键永久占内存。",
            en: "Because `get()` mutates list order, a single lock bottlenecks. Use Sharded LRU (16–64 hash-partitioned locks) or Caffeine-style read/write ring buffers for async eviction. Support TTL via lazy expiration on read plus periodic background sampling/timing wheels."
          },
          followUp: { zh: "追问陷阱：为什么现代高性能缓存（Caffeine）不用纯 LRU 而用 W-TinyLFU？（纯 LRU 遇到一次性全表扫描冷数据时会被瞬间冲刷污染热缓存，TinyLFU 用 Count-Min Sketch 统计频率准入抵御扫描污染）。", en: "Follow-up: Pure LRU suffers scan pollution—Caffeine's W-TinyLFU uses a Count-Min Sketch frequency admission filter." }
        },
        {
          id: "qa-i07-3", diff: "Core",
          question: { zh: "回溯算法中，「子集/组合去重（Subsets II）」与「全排列去重（Permutations II）」的剪枝条件写起来有什么细微差别？", en: "Compare duplicate-skipping conditions in Backtracking for 'Subsets II' vs 'Permutations II'." },
          offerAnswer: {
            zh: "两者前提都是**先排序**。Subsets/Combination II 按递增起始下标 `start` 搜索，只需写 `if (i > start && nums[i] == nums[i-1]) continue;`（保证同一层不选相同的数）；Permutations II 每次从 `0` 开始配合 `used[]` 数组，需写 `if (i > 0 && nums[i] == nums[i-1] && !used[i-1]) continue;`（保证相同元素在同一树层只允许按顺序被选第一个尚未使用的）。",
            en: "Both require sorting first. Subsets/Combinations II uses `if (i > start && nums[i] == nums[i-1]) continue;`. Permutations II uses `used[]`: `if (i > 0 && nums[i] == nums[i-1] && !used[i-1]) continue;` to prune same-level duplicate branches."
          },
          followUp: { zh: "追问陷阱：`!used[i-1]`（树层去重）vs `used[i-1]`（树枝去重）都能剪掉重复排列，但 `!used[i-1]` 剪枝更早、效率高得多！", en: "Follow-up: `!used[i-1]` prunes at the start of duplicate subtrees, doing far less wasted recursion than `used[i-1]`." }
        },
        {
          id: "qa-i07-4", diff: "Senior",
          question: { zh: "来自 KB《编码练习 J5》：如何高效实现支持 100 万向量、1536 维的 Top-K 余弦相似度检索，复杂度多少，如何加速？", en: "Implement Top-K cosine similarity over 1M 1536-d vectors: what is the exact Big-O, and how do you accelerate it?" },
          offerAnswer: {
            zh: "朴素计算全量点积 `O(N · d)`，若全排序再切片额外 `O(N log N)`；改用大小为 `K` 的最小堆将排序开销从 `N log N` 压到 `O(N log K)`。工程加速：1) 入库时预先 L2 归一化所有文档向量（检索时余弦退化为纯 SIMD/BLAS 点积，省掉开方和除法）；2) 若可接受近似召回，构建 HNSW / IVF-PQ ANN 索引实现亚线性毫秒查询。",
            en: "Naive dot products take `O(N·d)`, and a size-K Min-Heap trims sorting from `O(N log N)` to `O(N log K)`. Speedups: pre-normalize document vectors (turning cosine into pure SIMD dot products) and build HNSW/IVF ANN indices when approximate recall is acceptable."
          },
          followUp: { zh: "追问陷阱：必须校验零向量、NaN/Inf 以及查询与文档的维度/嵌入模型版本一致性。", en: "Follow-up: Reject zero vectors, NaNs, and mismatched embedding dimensions/model versions." }
        },
        {
          id: "qa-i07-5", diff: "Core",
          question: { zh: "如何判断一道最优化问题应该用「贪心（Greedy）」还是「动态规划（DP）」？面试如何快速证明贪心不会翻车？", en: "How do you decide between Greedy and Dynamic Programming, and how do you quickly sanity-check a greedy choice?" },
          offerAnswer: {
            zh: "若当前局部最优选择绝不依赖后续决策且可用「交换论证（Exchange Argument：把任意最优解换成包含当前贪心选择不会变差）」证明，则贪心成立（如跳跃游戏、区间按右端点排序选最多不重叠区间）；若当前选择会影响后续可选空间且无明显单调优（如硬币面额 `[1, 3, 4]` 凑 `6`：贪心给 `4+1+1=3` 枚，DP 给 `3+3=2` 枚），必须用 DP 枚举子状态。",
            en: "Greedy works when an Exchange Argument proves the local choice never hurts global optimality (e.g., Activity Selection sorted by earliest end). If non-uniform tradeoffs exist (e.g., coins `[1,3,4]` for `6`: greedy `4+1+1` vs optimal `3+3`), DP is mandatory."
          },
          followUp: { zh: "追问陷阱：区间问题里按「左端点排序」和按「右端点排序」分别适合哪类贪心？（合并区间按左端点，选最多不重叠区间按右端点！）。", en: "Follow-up: Sort by start time for Merge Intervals; sort by earliest end time for max non-overlapping intervals." }
        }
      ]
    },

    /* ===================== i08: DATABASES (POSTGRESQL & MYSQL INTERNALS) ===================== */
    {
      id: "i08",
      num: 8,
      pillar: "middleware",
      diagramKey: "i08",
      title: { zh: "数据库内核：PostgreSQL & MySQL 调优", en: "Databases: PostgreSQL & MySQL Internals" },
      subtitle: {
        zh: "B+Tree/GIN/BRIN 索引、MVCC 版本与 Vacuum 膨胀、隔离级别写偏差、EXPLAIN BUFFERS 与零停机 DDL 迁移",
        en: "B+Tree/GIN/BRIN, MVCC & Vacuum bloat, isolation/write-skew, EXPLAIN (ANALYZE, BUFFERS) & online DDL"
      },
      thesis: {
        zh: "基于 KB《PostgreSQL 迁移与查询实践》：线上数据库事故往往不是因为不懂 SQL 语法，而是不理解 MVCC 膨胀、长事务阻断 Vacuum、索引建立锁阻塞写流量，以及直接执行破坏性 DDL 无法随应用回滚。",
        en: "Production DB outages come not from bad SQL syntax, but from MVCC bloat, long transactions blocking vacuum, lock-blocking DDL migrations, and destructive schema drops that cannot roll back with app code."
      },
      mentalModel: {
        zh: "把 PostgreSQL MVCC 想象成「只追加版本链（Update = Insert 新版 + 标死旧版）」——所以长事务不关闭就会卡住 Vacuum 清理所有死元组导致表急剧膨胀；把在线 Schema 迁移想成先加可空列 → 兼容双写回填 → 加 `NOT VALID` 约束校验 → 切读 → 最后删旧列的 Expand-Contract 状态机。",
        en: "Think of PostgreSQL MVCC as append-only tuple versions (`UPDATE` inserts a new row version and marks the old one dead)—long open transactions stall Vacuum and cause table bloat. Run DDL via Expand-Contract: nullable add → backfill → `NOT VALID` + `VALIDATE` → cutover → drop old column."
      },
      codeTabs: [
        {
          lang: "PostgreSQL Online DDL",
          code: `-- 低停机非空约束 + 无锁索引 (源自 KB《PostgreSQL 迁移与查询实践》)
SET lock_timeout = '2s';       -- 严禁等锁队列堵死全库连接!
SET statement_timeout = '30s';

-- 1. 不阻塞读写的并发建索引 (注意: 不可放在 BEGIN/COMMIT 事务块内!)
CREATE INDEX CONCURRENTLY idx_orders_user_created ON orders (user_id, created_at DESC);

-- 2. 分两步加 NOT NULL 避免瞬间全表 ACCESS EXCLUSIVE 锁阻塞读写
ALTER TABLE orders ADD CONSTRAINT chk_status_nn CHECK (status IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT chk_status_nn; -- 仅加 SHARE UPDATE EXCLUSIVE 锁!`
        },
        {
          lang: "EXPLAIN & Cursor",
          code: `-- 1. 真正定位慢 SQL 的利器: 看 buffers 命中与估算偏差
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at, amount FROM orders
WHERE tenant_id = 42 AND (created_at, id) < ('2026-12-01T00:00:00Z', 998120)
ORDER BY created_at DESC, id DESC LIMIT 50; -- 游标分页: 用唯一平局键 id 替代大 OFFSET!

-- 2. JSONB 高频查询必建 GIN 索引，但仍需 CHECK 校验类型
CREATE INDEX CONCURRENTLY idx_docs_meta_gin ON docs USING GIN (metadata jsonb_path_ops);`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "数据库索引对比与游标分页复杂度", en: "Index Types & Keyset Pagination Complexity" },
        expr: "OFFSET 1M LIMIT 20: O(1M) scan+discard  vs  Keyset (created_at, id) < (c, id): O(log N)",
        boundary: {
          zh: "边界警示：1) PostgreSQL `CREATE INDEX CONCURRENTLY` 不能放在事务块里，且失败后会留下一个 `INVALID` 幽灵索引（不服务查询却拖慢写入），必须手工 `DROP INDEX CONCURRENTLY` 后重建；2) `Repeatable Read` 在 PG（快照隔离）中仍可能出现**写偏差（Write Skew）**，需要 `SELECT ... FOR UPDATE` 或 `Serializable`（配合应用层序列化失败重试）。",
          en: "Boundary: `CREATE INDEX CONCURRENTLY` cannot run inside a transaction block and leaves an `INVALID` index if it fails (slowing writes without helping reads). Also, PG `Repeatable Read` prevents phantoms yet still allows Write Skew—use `FOR UPDATE` or `Serializable` + retry."
        }
      },
      comparisonTable: {
        headers: { zh: ["索引 / 概念", "适用数据与查询", "常见误用或代价"], en: ["Index / Concept", "Best Fit", "Misuse / Cost"] },
        rows: [
          { zh: ["B-Tree", "等值、范围、前缀 `LIKE 'abc%'`、排序", "对前导通配符 `'%abc'` 失效；多列索引遵循最左前缀"], en: ["B-Tree", "Equality, ranges, prefix LIKE, ORDER BY", "Fails on leading `'%abc'`; leftmost-prefix rule"] },
          { zh: ["GIN (倒排索引)", "PostgreSQL JSONB、数组、全文检索", "写入放大较高，更新频繁的冷热列需谨慎评估"], en: ["GIN", "JSONB, arrays, full-text search", "Higher write amplification & pending-list cleanup"] },
          { zh: ["BRIN (块范围)", "按时间物理递增的亿级日志/时序表", "体积仅为 B-Tree 的 1%；若数据物理乱序则彻底失效"], en: ["BRIN", "Massive append-only time-series tables", "Tiny footprint (~1% of B-Tree); useless if unsorted"] }
        ],
        caption: { zh: "表 8：PostgreSQL 核心索引架构选型对比（对齐 KB《PostgreSQL 迁移与查询实践》）。", en: "Table 8: Choosing B-Tree vs GIN vs BRIN in PostgreSQL." }
      },
      gotchas: [
        {
          title: { zh: "迁移脚本直接 `ALTER TABLE ADD COLUMN ... NOT NULL DEFAULT ...` 或不设 `lock_timeout`", en: "Running Unbounded DDL Without `lock_timeout` on Busy Tables" },
          desc: {
            zh: "哪怕一条只需 1ms 执行的 `ALTER TABLE`，只要在请求 `ACCESS EXCLUSIVE` 锁时前面恰好排了一个运行 10 秒的慢查询，它后面的**所有**业务 `SELECT`/`INSERT` 都会全部堵在队列里拖垮全站！务必先设 `SET lock_timeout = '2s'`。",
            en: "Even a 1ms `ALTER TABLE` waiting behind one slow query queues an `ACCESS EXCLUSIVE` lock that blocks EVERY subsequent `SELECT` and `INSERT`, cascading into site outage. Always set `lock_timeout`!"
          }
        },
        {
          title: { zh: "拿 `EXPLAIN` 的成本估算直接代替 `EXPLAIN (ANALYZE, BUFFERS)` 实测", en: "Trusting `EXPLAIN` Estimates Without `(ANALYZE, BUFFERS)`" },
          desc: {
            zh: "统计信息过期时优化器预估行数可能差上千倍！`EXPLAIN (ANALYZE, BUFFERS)` 会真实执行语句并打印实际循环次数、估算 vs 实际行数以及 Shared Hit/Read 缓冲块（注：排查 `UPDATE/DELETE` 须放在 `BEGIN; ... ROLLBACK;` 里防改坏生产数据）。",
            en: "Stale stats skew planner estimates by 1000x. Inspect actual rows, loops, and buffer I/O with `EXPLAIN (ANALYZE, BUFFERS)` (wrapping writes in `BEGIN ... ROLLBACK`)."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "在 PostgreSQL 中，多版本并发控制（MVCC）在更新一行时会保留旧版本元组供活跃事务读取；如果存在长期未提交的空闲长事务，会阻碍后台 ", en: "In PostgreSQL MVCC, updating rows leaves dead tuple versions behind; a long-running uncommitted transaction blocks background " },
        promptAfter: { zh: " 进程回收死元组，最终引起严重表膨胀（Table Bloat）与事务 ID 回卷风险。", en: " from reclaiming those dead tuples, causing severe table bloat and XID wraparound risk." },
        chips: [
          { zh: "Autovacuum (垃圾清理器)", en: "Autovacuum" },
          { zh: "Redlock 看门狗", en: "Redlock Watchdog" },
          { zh: "B-Tree 页分裂", en: "B-Tree Page Split" },
          { zh: "BRIN 块摘要", en: "BRIN Summary" }
        ],
        answerIdx: 0,
        explanation: { zh: "Autovacuum 只能清理「早于当前最老活跃事务快照」的死元组，因此一个挂起几小时的 `idle in transaction` 会锁死全库的死元组回收。", en: "Autovacuum cannot clean dead tuples visible to any older open snapshot—one `idle in transaction` session stalls cleanup table-wide." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：执行一次「零停机重命名或拆分大表关键列」的安全 Schema 迁移四步曲（Expand-Contract）", en: "Ordering: Zero-downtime Expand-Contract database column migration" },
        items: [
          { zh: "1. Expand：先增加可空新列（带 lock_timeout），发布兼容读写新旧双列但旧列仍为权威值的应用版本", en: "1. Expand: Add nullable new column (with lock_timeout); deploy dual-write app" },
          { zh: "2. Migrate：按主键小批次限流回填历史数据（避免一次大事务撑爆 WAL 与死元组）", en: "2. Migrate: Backfill historical rows in small throttled batches (avoid huge WAL locks)" },
          { zh: "3. Verify：用 NOT VALID + VALIDATE CONSTRAINT 加非空/校验约束，切换读取新列并观测旧读写流量归零", en: "3. Verify: Add CHECK NOT VALID → VALIDATE, switch reads, verify zero legacy traffic" },
          { zh: "4. Contract：确认可安全脱离回滚窗口后，再下线双写并删除旧列", en: "4. Contract: After rollback window clears, stop writing legacy column and drop it" }
        ],
        explanation: { zh: "核心思想是「把数据库结构变更与代码切换解耦」，保证发布过程中任意时刻老代码和新代码都能正常共存。", en: "Decouple schema DDL from code cutover so old and new app versions coexist safely across rolling deploys." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么 PostgreSQL 的 `MVCC` 与 MySQL InnoDB 的 `MVCC` 在更新数据时有完全不同的磁盘整理代价，以及为什么深分页 `OFFSET 100000` 会慢如蜗牛」？",
          en: "Feynman Check: Contrast PostgreSQL's append-tuple MVCC vs MySQL InnoDB's Undo-Log MVCC, and explain why `OFFSET 100000` degrades linearly."
        },
        guide: {
          zh: "参考表达：MySQL InnoDB 采用原地更新聚簇索引最新数据、把旧版本写进独立 Undo Log 链，读老版本才翻 Undo Log；而 PostgreSQL 直接把每次 `UPDATE` 后的新行也追加写进主堆表（Heap），旧行变成死元组留在表里，并需要更新所有二级索引指针，所以 PG 更依赖及时的 Autovacuum 清理和 HOT 更新优化。至于深分页 `OFFSET 100000 LIMIT 20`，数据库必须老老实实扫描排序出前 100,020 条记录再把前 100,000 条扔掉，耗费 O(N) 磁盘读；改用带唯一平局键的游标分页 `WHERE (created_at, id) < (last_ts, last_id) LIMIT 20` 即可借助 B-Tree 索引直接定位到第 100,001 条实现 O(log N)。",
          en: "Reference: InnoDB updates rows in-place and pushes old versions into an Undo Log, whereas PostgreSQL writes new versions directly into the heap table (requiring Autovacuum to reclaim dead tuples). Meanwhile, `OFFSET 100000 LIMIT 20` forces the DB to scan, fetch, and discard 100,000 rows (`O(N)`), whereas Keyset Pagination `(created_at, id) < (c, id)` seeks straight into the B-Tree in `O(log N)`."
        }
      },
      qaBank: [
        {
          id: "qa-i08-1", diff: "Senior",
          question: { zh: "为什么在 PostgreSQL 中直接执行 `ALTER TABLE big_tbl ADD COLUMN c VARCHAR NOT NULL` 很危险，标准低停机写法怎么写？", en: "Why is `ALTER TABLE ... ADD CONSTRAINT ... NOT NULL` dangerous on huge PG tables, and how do you do it safely online?" },
          offerAnswer: {
            zh: "直接加 `NOT NULL` 会申请 `ACCESS EXCLUSIVE` 强锁并全表扫描验证每一行都不为空，期间所有读写彻底阻塞。安全做法：先加 `CHECK (c IS NOT NULL) NOT VALID`（瞬间完成不扫表），再执行 `ALTER TABLE ... VALIDATE CONSTRAINT`（仅拿 `SHARE UPDATE EXCLUSIVE` 锁允许正常读写并发！），验证通过后现代 PG 执行 `SET NOT NULL` 即可瞬间升级元数据完成。",
            en: "Direct `NOT NULL` takes an `ACCESS EXCLUSIVE` lock while scanning the entire table. Instead: add `CHECK (c IS NOT NULL) NOT VALID` (instant), then `VALIDATE CONSTRAINT` under `SHARE UPDATE EXCLUSIVE` (allows concurrent reads/writes!), then `SET NOT NULL`."
          },
          followUp: { zh: "追问陷阱：PG 11+ 对带常量默认值的 `ADD COLUMN ... DEFAULT 0` 已不再全表重写，但带易变表达式如 `DEFAULT random()` 依然会全表重写！", en: "Follow-up: PG 11+ avoids table rewrites for constant defaults, NOT for volatile expressions like `random()`." }
        },
        {
          id: "qa-i08-2", diff: "Core",
          question: { zh: "MySQL InnoDB 的聚簇索引（Clustered Index）与回表（Double Lookup）是什么？为什么推荐用递增主键而非随机 UUIDv4？", en: "Explain InnoDB Clustered Index vs Secondary Index lookup, and why monotonic IDs (UUIDv7/Snowflake) beat random UUIDv4." },
          offerAnswer: {
            zh: "InnoDB 主键 B+Tree 的叶子节点直接存放整行完整数据（聚簇索引）；二级索引叶子节点只存主键值，查询非覆盖列时需拿主键值再去聚簇索引查一遍（回表）。如果主键用完全随机的 UUIDv4，每次 `INSERT` 都会随机插入 B+Tree 中间页，引发剧烈页分裂（Page Split）、随机写 I/O 放大与缓冲池命中率暴跌；而时间有序的 UUIDv7 / Snowflake 顺序追加写入。",
            en: "InnoDB stores full rows in the Primary Key B+Tree leaves; secondary indexes store PKs (requiring a second lookup unless covering). Random UUIDv4 causes random B+Tree insertions, heavy page splits, and buffer-pool thrashing, whereas time-ordered UUIDv7/Snowflake append sequentially."
          },
          followUp: { zh: "追问陷阱：怎么消灭回表？（设计覆盖索引 Covering Index，把 `SELECT` 和 `WHERE` 用到的列全部包含进联合索引中）。", en: "Follow-up: Eliminate secondary-index lookups using a Covering Index containing all selected columns." }
        },
        {
          id: "qa-i08-3", diff: "Senior",
          question: { zh: "对比 Read Committed、Repeatable Read 与 Serializable 隔离级别：什么叫「写偏差（Write Skew）」，在 PG 和 MySQL 里表现一样吗？", en: "Explain Write Skew under Snapshot Isolation / Repeatable Read, and how PostgreSQL vs MySQL differ." },
          offerAnswer: {
            zh: "Write Skew 发生在两个并发事务读取同一份共同前提（例如查到当前至少有 2 名值班医生），然后各自修改**不同**的两行记录（医生 A 请假、医生 B 请假），最终导致破坏全局约束（0 名值班医生）。PG 的 Repeatable Read 是纯粹快照隔离，允许 Write Skew（必须升级 `Serializable` SSI 或用 `SELECT ... FOR UPDATE` 显式加锁）；MySQL Repeatable Read 靠 Next-Key Gap Lock 对当前读加锁也能堵住部分范围幻读，但普通快照 `SELECT` 同样面临类似偏差。",
            en: "Write Skew occurs when two transactions read a shared invariant (>=2 on-call doctors) and update DISJOINT rows, leaving 0 on call. PG `Repeatable Read` (Snapshot Isolation) permits Write Skew—requiring `SELECT FOR UPDATE` or `Serializable` (SSI with retry). In MySQL, plain `SELECT` snapshots also miss it unless locking reads (`FOR UPDATE`) engage Next-Key locks."
          },
          followUp: { zh: "追问陷阱：使用 `Serializable` 隔离级别时，数据库会直接抛出 `40001 serialization_failure` 中止冲突事务，应用层必须包裹幂等重试逻辑！", en: "Follow-up: Using `Serializable` requires application-level retry loops on SQLSTATE `40001` aborts." }
        },
        {
          id: "qa-i08-4", diff: "Core",
          question: { zh: "用 `EXPLAIN (ANALYZE, BUFFERS)` 排查慢 SQL 时，看到 `Seq Scan` 一定代表需要建索引吗？关键看哪几个字段？", en: "When reading `EXPLAIN (ANALYZE, BUFFERS)`, is a `Seq Scan` always bad? Which metrics matter most?" },
          offerAnswer: {
            zh: "不一定！小表或需要返回超过全表 15%–20% 数据时，顺序读（Seq Scan）往往比大量随机回表（Index Scan）快得多。看计划核心关注：1) `actual rows` vs `estimated rows` 差距巨大说明缺 `ANALYZE` 统计信息或数据倾斜；2) `Rows Removed by Filter` 极大说明缺复合索引过滤；3) `Buffers: shared read` 过高说明频繁打穿内存读取磁盘冷页；4) Nested Loop 外层估算错导致循环上万次。",
            en: "No! Sequential scans beat random index lookups on small tables or low-selectivity queries (>15%–20% rows). Focus on: estimated vs actual row mismatch (stale stats), huge `Rows Removed by Filter`, high `shared read` disk pages, and blown-up Nested Loop counts."
          },
          followUp: { zh: "追问陷阱：Index Scan vs Index Only Scan 的区别在于 Visibility Map 是否标记页全可见，从而省去回堆表验证 MVCC 可见性。", en: "Follow-up: Index-Only Scan skips heap checks only when the Visibility Map marks pages all-visible (maintained by Vacuum)." }
        },
        {
          id: "qa-i08-5", diff: "Senior",
          question: { zh: "数据库主从复制延迟（Replication Lag）高时，如何保证用户「刚改完头像/下单刷新立即能看到」？", en: "How do you prevent stale reads ('missing your own post-write update') when read replicas lag behind the primary DB?" },
          offerAnswer: {
            zh: "1) **读己之写路由（Read-Your-Own-Writes）**：用户写操作后把用户 ID（或该实体）在短时间窗口（如 5 秒）内写入会话/Redis 标记，期间该用户的读请求定向路由主库；2) **LSN / GTID 水位线等待**：前端返回写入后的 WAL LSN 版本号，读副本若当前回放进度 `< LSN` 则短暂等待或回退主库读。",
            en: "Either route that specific user's reads to the primary for a short window right after their mutation (Read-Your-Writes), or pass the commit WAL LSN/GTID token so replicas wait until replaying past that version (or fall back to primary)."
          },
          followUp: { zh: "追问陷阱：千万别为了图省事把所有读流量全部打回主库，只需针对「刚写过数据的本人 / 本实体」路由即可。", en: "Follow-up: Scope primary routing strictly to the mutating user/entity so replicas still offload 95%+ of reads." }
        }
      ]
    },

    /* ===================== i09: REDIS & MULTI-LEVEL CACHING FAILURES ===================== */
    {
      id: "i09",
      num: 9,
      pillar: "middleware",
      diagramKey: "i09",
      title: { zh: "Redis 内核与高并发缓存三大故障防御", en: "Redis Internals & Cache Failure Modes" },
      subtitle: {
        zh: "单线程事件循环与 IO 线程、缓存穿透/击穿/雪崩、Hot Key 拆分、Singleflight 与分布式锁 Fencing",
        en: "Single-threaded loop & I/O threads, Penetration/Breakdown/Avalanche, Hot Key Split, Singleflight & Fencing"
      },
      thesis: {
        zh: "Redis 面试不仅考「为什么单线程这么快」，更考系统设计 KB 里的核心缓存故障防御矩阵：穿透（空值/布隆）、击穿（Singleflight/逻辑过期）、雪崩（TTL 随机抖动/预热）、热点 Key 分片与 Redlock GC 暂停危机。",
        en: "Redis interviews go far beyond 'single-threaded speed' into the KB Cache Failure Matrix: Penetration (Bloom/null cache), Breakdown (Singleflight/logical expiry), Avalanche (jittered TTLs/prewarm), Hot-Key splitting, and Fencing Tokens."
      },
      mentalModel: {
        zh: "把 Redis 命令执行看作只有一条单行道的超级收银台（任何 `KEYS *` 或读取 50MB `HGETALL` 大 Key 都会让整条高速公路后面的请求全部超时）；而缓存防线则是给这条单行道和后面脆弱的数据库加上五层护盾。",
        en: "Think of Redis command execution as a single-lane express checkout—one `KEYS *` or 50MB `HGETALL` stalls every microsecond request behind it. Your caching layer needs explicit shields against Penetration, Breakdown, Avalanche, and Hot Keys."
      },
      codeTabs: [
        {
          lang: "Redis Lua (Token/Lock)",
          code: `-- 1. 安全的分布式锁释放 Lua 脚本 (原子对比 owner token 后再 DEL, 防误删别人锁!)
if redis.call("get", KEYS[1]) == ARGV[1] then
    return redis.call("del", KEYS[1])
else
    return 0
end

-- 2. 高并发防超卖 / 限流原子扣减 (单线程无竞态 TOCTOU)
local cur = tonumber(redis.call("get", KEYS[1]) or "0")
if cur >= tonumber(ARGV[1]) then
    return redis.call("decrby", KEYS[1], ARGV[1])
else
    return -1
end`
        },
        {
          lang: "Java (Singleflight + Logical Exp)",
          code: `// 请求合并 (Singleflight) + 逻辑过期防御热点缓存击穿
record CacheBox<T>(T data, long logicExpireAt) {}

public Item getItemWithLogicalExpire(String key) {
    CacheBox<Item> box = redisGet(key);
    if (box != null && box.logicExpireAt() > System.currentTimeMillis()) {
        return box.data(); // 未过期直接毫秒返回
    }
    // 已逻辑过期: 抢互斥锁异步后台刷新, 抢不到锁的线程先返回旧值兜底不打爆 DB!
    if (tryLock("rebuild:" + key)) {
        asyncExecutor.submit(() -> {
            try { redisSet(key, new CacheBox<>(loadFromDb(key), now() + 60_000)); }
            finally { unlock("rebuild:" + key); }
        });
    }
    return box != null ? box.data() : singleFlightLoad(key);
}`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "Redis 集群槽位与大 Key/热点 Key 拆分法则", en: "Redis Cluster Hash Slots & Hot Key Splitting" },
        expr: "CRC16(key) mod 16384  |  Hot Key Split: key#{0..K-1}  (spreads 100k QPS across K shards)",
        boundary: {
          zh: "边界警示：1) `Big Key`（如千万元素 Hash 或 10MB String）不仅阻塞单线程网络发送，用 `DEL` 同步删除更会卡死 Redis 数秒——必须改用 `UNLINK` 异步惰性释放与 `HSCAN` 游标分批读取；2) Redis Cluster 异步主从复制下，Master 刚写完锁还没同步给 Slave 就宕机，Slave 升主后另一客户端会再次拿到同一把锁！",
          en: "Boundary: Synchronous `DEL` on a 10MB Big Key freezes Redis's single thread—always use `UNLINK` (async free) and `SCAN`/`HSCAN`. Also, Redis Master-Replica replication is async: Master failover can lose a freshly acquired `SET NX` lock."
        }
      },
      comparisonTable: {
        headers: { zh: ["缓存故障模式", "真实触发原因", "工业级标准防御（源自 KB）"], en: ["Cache Failure Mode", "Root Cause", "Production Defense (KB)"] },
        rows: [
          { zh: ["缓存穿透 (Penetration)", "恶意/大量查询根本不存在的 ID，穿透缓存直击 DB", "布隆过滤器（Bloom Filter）+ 缓存短 TTL 空对象"], en: ["Cache Penetration", "Queries for non-existent keys bypass cache to DB", "Bloom Filter gate + short-TTL null sentinel"] },
          { zh: ["缓存击穿 (Breakdown)", "某个极热门 Key 突然过期瞬间，万级并发同时回源 DB", "Singleflight 请求合并锁 / 逻辑过期 + 后台异步刷新"], en: ["Cache Breakdown", "Single hot key expires, sending 10k concurrent misses to DB", "Singleflight coalescing or Logical Expiration + async refresh"] },
          { zh: ["缓存雪崩 (Avalanche)", "大量 Key 同一秒集中过期，或整个 Redis 集群宕机", "TTL 加随机抖动 + 多级本地缓存 + 限流熔断 + 高可用哨兵/集群"], en: ["Cache Avalanche", "Mass simultaneous TTL expiry or cluster crash", "Randomized TTL jitter + L1 local cache + circuit breaker"] },
          { zh: ["热点键过载 (Hot Key)", "单一热词/秒杀键打爆单个 Redis Cluster 分片网卡", "Local L1 缓存 + Hot Key Split（后缀拼 0..K-1 随机分片）"], en: ["Hot Key Overload", "One viral key saturates a single cluster shard", "L1 app cache + Hot Key Split (`key#0..K-1`)"] }
        ],
        caption: { zh: "表 9：知识库《Caching Failure Modes》全套高频面试故障与解法矩阵。", en: "Table 9: Complete KB Cache Failure Modes & Mitigations Matrix." }
      },
      gotchas: [
        {
          title: { zh: "先更新数据库、再删除缓存 vs 先删缓存，以及「延迟双删」误区", en: "Cache-Aside Update Race: Deleting Cache First vs Updating DB First" },
          desc: {
            zh: "如果先删缓存再更新 DB，并发读请求会在 DB 写提交前把旧值重新塞回缓存导致永久脏数据！标准 Cache-Aside 应当「先更新 DB，再删缓存」（因为读回源再写缓存远慢于直接写 DB，极少逆序交错），更稳健的强保障需通过 **CDC 监听 DB Binlog/WAL（如 Debezium）异步淘汰缓存**。",
            en: "Deleting cache BEFORE updating DB lets concurrent reads re-populate stale values forever. Use Cache-Aside (`update DB → delete cache`), or better yet, drive cache invalidation asynchronously from DB CDC/WAL (Debezium)."
          }
        },
        {
          title: { zh: "在线上排查问题时顺手敲 `KEYS *` 或 `FLUSHALL`", en: "Running Blocking `KEYS *` on Production Redis" },
          desc: {
            zh: "`KEYS *` 是 O(N) 全键遍历操作，在千万级键库里会阻塞 Redis 单线程长达数秒甚至数十秒，直接引起全站连接雪崩超时！永远用非阻塞增量游标 `SCAN 0 MATCH prefix:* COUNT 200`。",
            en: "`KEYS *` blocks the single-threaded event loop for seconds over millions of keys, triggering cascading timeouts. Always use incremental `SCAN`."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "当极热点 Key 在某一毫秒突然过期导致成千上万个请求同时回源穿透到数据库时，在应用层用内存锁保证同一个 Key 在同一时刻只有一个线程去查数据库、其余线程复用这次结果的模式叫做 ", en: "When a viral hot key expires and 10,000 requests miss simultaneously, collapsing identical concurrent backend fetches into one DB query and sharing the result is called " },
        promptAfter: { zh: " （如 Go 的 singleflight 或本地异步 Future 合并）。", en: " (preventing cache-breakdown stampedes)." },
        chips: [
          { zh: "请求合并 (Request Coalescing / Singleflight)", en: "Request Coalescing (Singleflight)" },
          { zh: "布隆过滤器预过滤 (Bloom Filter)", en: "Bloom Filter Gate" },
          { zh: "一致性哈希虚拟节点", en: "Consistent Hashing VNodes" },
          { zh: "RDB 写时复制快照", en: "RDB Copy-on-Write" }
        ],
        answerIdx: 0,
        explanation: { zh: "Request Coalescing（请求合并 / Singleflight）把 10,000 次回源合并成 1 次，配合逻辑过期（Logical Expiration）可在不阻塞用户的前提下平滑更新热点。", en: "Request Coalescing (Singleflight) collapses N redundant misses into 1 DB read, pairing cleanly with Logical Expiration." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将 Redis 异常场景与最精准的修复方案连接", en: "Matching: Pair Redis Production Incidents With Exact Fixes" },
        pairs: [
          { left: { zh: "黑客狂刷不存在的用户 ID 打挂 DB", en: "Bot scans non-existent IDs hammering DB" }, right: { zh: "布隆过滤器前置拦截 + 缓存短 TTL 空值", en: "Bloom Filter + short-TTL negative cache" } },
          { left: { zh: "单个热销商品把某一分片 Redis CPU 打满", en: "One viral key saturates 1 Redis shard" }, right: { zh: "应用本地 L1 缓存 + Hot Key 拆分多副本", en: "App-local L1 cache + Hot Key Split (`#0..k`)" } },
          { left: { zh: "删除 50MB Big Key 导致主库卡死 3 秒", en: "Deleting a 50MB Big Key stalls Redis 3s" }, right: { zh: "改用 `UNLINK` 异步后台线程释放内存", en: "Use non-blocking `UNLINK` instead of `DEL`" } },
          { left: { zh: "持锁进程长 GC 停顿后锁过期仍写坏数据", en: "GC pause expires lock before DB write finishes" }, right: { zh: "单调递增 Fencing Token + 存储层校验拒旧", en: "Monotonic Fencing Token validated by datastore" } }
        ],
        explanation: { zh: "穿透靠布隆、热点靠 L1+拆分、Big Key 靠 UNLINK、GC 锁超时靠 Fencing Token。", en: "Penetration → Bloom, Hot Key → L1+Split, Big Key → UNLINK, GC Lock race → Fencing Token." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么 Redis 号称单线程却能跑出每秒 10 万+ QPS，但加上 6.0 的多线程 I/O 之后依然坚持命令执行本身是单线程的」？",
          en: "Feynman Check: Explain why single-threaded Redis hits 100k+ QPS, and why Redis 6.0+ added I/O threads for networking while keeping command execution single-threaded."
        },
        guide: {
          zh: "参考表达：Redis 的瓶颈从来不在 CPU 算力（内存操作只是几十纳秒级指针跳转），而在于「锁竞争」与「网络 Socket 读写/协议解析」。纯内存哈希表、跳表配合操作系统 epoll I/O 多路复用，单线程直接省去了所有互斥锁与上下文切换开销就能跑到极高 QPS。随着百G网卡普及，网络包读写和字节序列化开始吃满单核，所以 Redis 6.0+ 把「读 Socket 解析协议与写回响应」交给多个 I/O 线程并行做，而核心的内存数据结构修改依然保持严格单线程串行执行——既吃到了网络多核红利，又保留了零锁、天然原子的编程简洁性！",
          en: "Reference: Redis isn't CPU-bound on hash/skiplist lookups; its true cost is network I/O and lock contention. A single execution thread + epoll eliminates mutexes and context switches. As 100GbE NICs saturated a single thread's socket parsing/writing, Redis 6.0+ offloaded network read/write/parsing to I/O threads while keeping in-memory command execution strictly single-threaded—gaining network parallelism without losing lock-free atomicity!"
        }
      },
      qaBank: [
        {
          id: "qa-i09-1", diff: "Core",
          question: { zh: "对比 Redis 持久化 RDB 与 AOF 的权衡，以及 Redis 4.0+ 混合持久化做了什么优化？", en: "Compare Redis RDB vs AOF persistence tradeoffs, and how Hybrid Persistence (RDB+AOF) solves recovery." },
          offerAnswer: {
            zh: "RDB 是全量二进制快照（文件小、恢复极快，但会丢最后一次快照后数分钟数据，且 `fork` 瞬间父子进程共享页表若遇高并发写入会引发 Copy-On-Write 内存翻倍）；AOF 追加每条写命令（`everysec` 最多丢 1 秒数据，但文件大、重放恢复慢）。混合持久化在 AOF Rewrite 时先把当前全量数据以 RDB 二进制格式写入 AOF 文件前半段，再把重写期间增量写命令以 AOF 格式追加在后半段，兼顾秒级数据安全性与快速重启。",
            en: "RDB creates compact binary snapshots (fast recovery, loses minutes on crash, `fork` CoW memory spikes under heavy writes). AOF logs every write (`appendfsync everysec` loses ≤1s, slower replay). Hybrid Persistence writes an RDB preamble inside the rewritten AOF file followed by incremental AOF commands—getting both fast restarts and ≤1s RPO."
          },
          followUp: { zh: "追问陷阱：`BGSAVE` fork 子进程为什么有时会卡顿 Redis 主线程？（Linux 拷贝父进程庞大的页表 Page Table 瞬间可能卡顿几十到几百毫秒，因此单实例内存通常建议控制在 10GB–20GB 以内）。", en: "Follow-up: `fork()` copying huge page tables on 64GB+ instances can stall the main thread for 100ms+—cap shard RAM at ~10–20GB." }
        },
        {
          id: "qa-i09-2", diff: "Senior",
          question: { zh: "什么是「逻辑过期（Logical Expiration）」？在秒杀或首页热门商品场景它比传统阻塞互斥锁强在哪里？", en: "How does Logical Expiration work, and why does it outperform blocking mutex locks during hot-key expiry?" },
          offerAnswer: {
            zh: "传统互斥锁击穿防御会让未抢到锁的 9,999 个线程自旋休眠等待那个唯一回源线程查完 DB，如果 DB 恰好抖动花了 2 秒，全站接口一起超时！逻辑过期干脆**不给 Redis Key 设物理 TTL**，而是把 `expireTime` 字段包进 JSON/Value 里：当请求发现逻辑过期时，只有抢到锁的 1 个线程丢进后台异步线程池去刷新，而其余 9,999 个请求**立刻拿着稍微陈旧一点的数据零等待返回**，保证极致的 P99 吞吐与可用性。",
            en: "Blocking mutex locks stall 9,999 threads waiting for 1 thread's DB query. Logical Expiration sets NO Redis TTL—instead embedding `expireAt` inside the payload. Upon expiry, 1 worker refreshes asynchronously in the background while the other 9,999 requests return the stale cached value immediately with zero tail-latency spike."
          },
          followUp: { zh: "追问陷阱：如果允许返回短时略旧数据（AP），逻辑过期最佳；如果是强一致性余额/库存，则不能返回旧值而应走 Singleflight。", en: "Follow-up: Only use Logical Expiration when brief stale reads are acceptable; use Singleflight for strict freshness." }
        },
        {
          id: "qa-i09-3", diff: "Senior",
          question: { zh: "为什么简单的 `SETNX` 加 `EXPIRE` 分两步写分布式锁是错的，用单条 `SET NX PX` + Lua 释放之后就绝对安全了吗？", en: "Why is `SETNX` + `EXPIRE` broken, and why isn't single-node `SET NX PX` + Lua unlock still 100% safe?" },
          offerAnswer: {
            zh: "`SETNX` 后进程崩溃没来得及 `EXPIRE` 会导致死锁，必须用单条原子指令 `SET key uuid NX PX 30000`；释放时必须用 Lua 脚本校验 `GET key == uuid` 再 `DEL` 防止超时后误删别人持有的锁。但它依然不是绝对安全的（不满足严格互斥）：1) 持锁进程发生长 GC 停顿超 TTL，醒来仍会损坏下游；2) 主从异步复制切换时锁可能丢失。严格安全需要结合存储端校验的 Fencing Token 或强一致锁服务（etcd/ZooKeeper）。",
            en: "`SETNX` + `EXPIRE` isn't atomic (crash causes deadlock)—use `SET key uuid NX PX 30000` plus Lua check-and-delete. Even then, GC pauses past TTL and async master-replica failover break strict mutual exclusion; true safety requires Fencing Tokens validated by storage (or Raft/etcd)."
          },
          followUp: { zh: "追问陷阱：Redlock 算法通过向 N=5 个独立 Master 半数以上抢锁来抵抗单点宕机，但在长 GC 停顿面前依然需要 Fencing Token。", en: "Follow-up: Even Redlock across 5 independent masters cannot save you from a client GC pause without Fencing Tokens." }
        },
        {
          id: "qa-i09-4", diff: "Core",
          question: { zh: "Redis 内存淘汰策略 `allkeys-lru` vs `allkeys-lfu` 有什么区别，Redis 的 LRU 是精确的吗？", en: "Compare `allkeys-lru` vs `allkeys-lfu`, and explain how Redis approximates LRU without huge pointer overhead." },
          offerAnswer: {
            zh: "LRU 淘汰最久未被访问的键，容易被偶发的批量冷扫描挤掉真正热点；LFU（4.0+）结合访问频率与时间衰减，更能留住长期高频热点。为了不给每个 Key 维护占内存的全局双向链表指针，Redis 采用**近似 LRU**：在全局字典随机采样 `maxmemory-samples` 个键（默认 5 个），直接淘汰其中最老的那个（采样调到 10 已非常接近真 LRU）。",
            en: "LRU evicts least recently used (vulnerable to scan bursts); LFU tracks decaying frequency to keep true hot keys. To avoid global linked-list pointer RAM, Redis uses **approximated LRU**: randomly sampling `maxmemory-samples` (default 5) keys and evicting the oldest."
          },
          followUp: { zh: "追问陷阱：当 Redis 既充当纯缓存又存着不能丢的会话/业务数据时，绝对不能混在同一个实例开 `allkeys-*`，应拆实例或用 `volatile-*` 保护无 TTL 持久键。", en: "Follow-up: Never mix evictable cache and persistent keys under `allkeys-*`—isolate instances or use `volatile-*`." }
        },
        {
          id: "qa-i09-5", diff: "Core",
          question: { zh: "说清 ZSet（有序集合）底层的跳跃表（SkipList）为什么不用红黑树替代？", en: "Why does Redis implement ZSet using a SkipList (+ hash table) instead of a Red-Black Tree?" },
          offerAnswer: {
            zh: "1) 范围查询（`ZRANGEBYSCORE`）极其直观高效：找到起点后直接沿最底层链表顺序往后扫即可，无需像红黑树中序遍历频繁回溯；2) 并发/工程实现更简单且内存可控（平均每个节点指针数可通过概率参数 p=0.25 调优到 ~1.33 个，比红黑树固定 2 个子指针+颜色/父指针更省内存）；3) 配合外层 `dict` 实现按成员名 O(1) 查分数。",
            en: "1) Range scans (`ZRANGEBYSCORE`) simply walk the level-0 linked list without tree-inorder backtracking; 2) Simpler balancing via randomized heights with `p=0.25` averaging ~1.33 pointers/node (leaner than RB-Tree left/right/parent); 3) Paired with a `dict` for O(1) member score lookup."
          },
          followUp: { zh: "追问陷阱：元素较少且字符串较短时，Redis ZSet 底层实际使用紧凑连续内存 `listpack`（旧版 ziplist），达到阈值才升级成 dict + SkipList。", en: "Follow-up: Small ZSets stay in compact `listpack` memory until exceeding entry/byte thresholds." }
        }
      ]
    }
,

    /* ===================== i10: KAFKA, ELASTICSEARCH & gRPC/HTTP2 ===================== */
    {
      id: "i10",
      num: 10,
      pillar: "middleware",
      diagramKey: "i10",
      title: { zh: "Kafka、Elasticsearch 与 gRPC 高并发内核", en: "Kafka, Elasticsearch & gRPC / HTTP2" },
      subtitle: {
        zh: "Kafka 零拷贝/ISR/重平衡风暴与毒丸消息 DLQ、ES DocValues/search_after/32GB OOPs、gRPC HTTP/2 连接倾斜",
        en: "Kafka zero-copy/rebalance storms & DLQ, ES doc values/search_after/32GB OOPs, gRPC HTTP/2 LB pinning"
      },
      thesis: {
        zh: "高吞吐中间件的瓶颈几乎全来自「反模式」：Kafka 消费者卡顿触发重平衡风暴、Elasticsearch 误用 `fielddata` 与深分页 `from+size` 打爆 JVM Heap、以及 gRPC 长连接在 L4/L7 负载均衡后面引发单 Pod 流量倾斜。",
        en: "High-throughput middleware failures stem from predictable anti-patterns: Kafka rebalance storms on slow consumers/poison pills, Elasticsearch OOMs from `fielddata` & deep `from+size`, and gRPC HTTP/2 connection pinning behind L4 load balancers."
      },
      mentalModel: {
        zh: "把 Kafka 分区看作只追加写磁盘的顺序环形日志 + OS PageCache 零拷贝 `sendfile`；把 Elasticsearch 看作面向列式压缩聚合（Doc Values）和游标翻页（`search_after`）的分片倒排引擎；把 gRPC 看作复用一条长 TCP 连接的 HTTP/2 多路二进制信道。",
        en: "Kafka partitions are sequential append-only logs accelerated by OS PageCache `sendfile()`; Elasticsearch relies on disk-backed Doc Values and cursor `search_after`; gRPC multiplexes streams over persistent HTTP/2 TCP connections (needing L7 Envoy or GOAWAY rotation)."
      },
      codeTabs: [
        {
          lang: "Kafka Safe Consumer",
          code: `// 1. Kafka 生产者防丢 + 幂等: acks=all + enable.idempotence=true
// 2. 消费者防 Rebalance 风暴 & 毒丸消息 (Poison Pill) 隔离
while (running) {
    ConsumerRecords<String, byte[]> records = consumer.poll(Duration.ofMillis(200));
    for (var rec : records) {
        try {
            processMessage(rec); // 幂等写入下游 DB
        } catch (DeserializationException | NonRetryableException ex) {
            dlqProducer.send(new ProducerRecord<>("orders.dlq", rec.key(), rec.value()));
            metrics.counter("kafka.dlq.routed").increment();
        }
        offsets.put(new TopicPartition(rec.topic(), rec.partition()),
                    new OffsetAndMetadata(rec.offset() + 1));
    }
    consumer.commitSync(offsets); // 处理完再提交位移 (At-Least-Once + 下游幂等)
}`
        },
        {
          lang: "ES & gRPC Config",
          code: `// 1. Elasticsearch 禁止深分页 from=100000, 改用 search_after + PIT
POST /orders/_search
{
  "size": 50,
  "sort": [{"created_at": "desc"}, {"_id": "asc"}],
  "search_after": ["2026-12-01T10:00:00Z", "ord_9912"]
}

# 2. gRPC Server 解决 HTTP/2 长连接在 L4 LB 后负载不均: 强制定期优雅换连
grpc:
  server:
    max-connection-age: 5m
    max-connection-age-grace: 30s`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "Kafka 可靠性公式与 ES 32GB 压缩指针红线", en: "Kafka Quorum Invariant & ES 32GB OOPs Cap" },
        expr: "acks=all + min.insync.replicas=2 + RF=3  |  ES JVM Heap ≤ 31GB (Compressed OOPs threshold)",
        boundary: {
          zh: "边界警示：1) Kafka 的「恰好一次语义（EOS）」只局限在 Kafka 内部 `Read → Process → Write to Kafka` 闭环；跨外部数据库/API 依然必须靠「At-Least-Once + 业务唯一键幂等」；2) Elasticsearch 堆内存千万别设成 33GB——超过 ~32GB 后 JVM 放弃压缩对象指针（Compressed OOPs），可用有效对象容量反而比 31GB 更少！",
          en: "Boundary: Kafka EOS (`transactional.id`) applies strictly to Kafka-to-Kafka streams; external DB/HTTP side effects still need At-Least-Once + idempotency. Never size ES JVM Heap at 33–40GB: crossing ~32GB disables Compressed OOPs and wastes RAM!"
        }
      },
      comparisonTable: {
        headers: { zh: ["中间件痛点", "底层失效机制", "Senior 标准解法"], en: ["Middleware Bottleneck", "Root Failure Mechanism", "Senior Solution"] },
        rows: [
          { zh: ["Kafka 毒丸消息死循环", "坏格式消息抛异常导致不提交位移 → 超时踢出组 → 反复重平衡全组卡死", "捕获反序列化/业务不可重试异常 → 路由 DLQ 死信队列并提交位移"], en: ["Kafka Poison Pill loop", "Malformed message crashes worker → missed commit → infinite rebalances", "Catch non-retryable parse errors → emit to DLQ + commit offset"] },
          { zh: ["Kafka 消费组重启风暴", "滚动发布触发全分区重分配（Stop-the-World Rebalance）", "CooperativeStickyAssignor + 静态成员 `group.instance.id`"], en: ["Rebalance Storms", "Rolling deploy drops & re-assigns all partitions globally", "CooperativeStickyAssignor + static membership `group.instance.id`"] },
          { zh: ["ES OOM & 深度翻页超时", "对 `text` 聚合爆 `fielddata` 堆内存；`from+size` 全分片排序丢弃", "聚合用 `keyword` (Doc Values 盘外)；翻页改 `search_after` + PIT"], en: ["ES OOM & Deep Paging", "`fielddata` on text fills Heap; `from=100k` sorts 100k per shard", "Aggregate on `keyword` (Doc Values); paginate via `search_after` + PIT"] },
          { zh: ["gRPC 流量全打向单个新 Pod", "HTTP/2 多路复用只建一条长 TCP 连接，L4 LB 无法感知每条 RPC", "L7 服务网格（Envoy）按请求负载均衡 + 服务端 `maxConnectionAge`"], en: ["gRPC Pod Skew", "Single persistent HTTP/2 TCP connection pinned by L4 LB", "L7 Envoy per-request LB + `maxConnectionAge` GOAWAY rotation"] }
        ],
        caption: { zh: "表 10：Kafka、Elasticsearch 与 gRPC 生产高频故障与标准拆解。", en: "Table 10: High-frequency production failures across Kafka, ES, and gRPC." }
      },
      gotchas: [
        {
          title: { zh: "在消费线程里处理耗时慢查询超过 `max.poll.interval.ms`（默认 5 分钟）", en: "Exceeding `max.poll.interval.ms` Inside a Kafka Consumer Loop" },
          desc: {
            zh: "Kafka Consumer 心跳线程虽然独立，但后台专门检查两次 `poll()` 之间的业务处理间隔！只要有一批 500 条消息总处理超 5 分钟没再调 `poll()`，协调器会强制判定该消费者「假死」踢出组并触发分区抢占重平衡，引发重复消费雪崩。",
            en: "Even with background heartbeats, exceeding `max.poll.interval.ms` (5m) between `poll()` calls ejects the consumer, triggering a rebalance and duplicate reprocessing. Shrink `max.poll.records` or `pause()`/`resume()` while processing."
          }
        },
        {
          title: { zh: "将 Elasticsearch 当成主记录数据库（System of Record）使用", en: "Using Elasticsearch as Primary System of Record Without a Canonical DB" },
          desc: {
            zh: "Elasticsearch 近实时写入（默认 1s `refresh_interval`）且无传统跨文档 ACID 事务，极易在脑裂或批量超时中发生索引分歧。始终将 PostgreSQL/MySQL 作为权威真源，通过 CDC / Outbox 队列异步同步到 ES，并支持全量重建索引。",
            en: "ES is near-real-time (1s refresh) and lacks cross-doc ACID transactions. Keep Postgres/MySQL as System of Record and sync to ES via CDC/Outbox with full rebuild support."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "在 Kafka 滚动重启或短暂网络抖动时，为了防止协调器立刻把所有分区从正在重启的消费者剥夺并引发全组「Stop-the-World 重平衡风暴」，可以设置增量协同重平衡器并配置静态成员标识 ", en: "To prevent Kafka consumer groups from immediately revoking and reshuffling all partitions during quick rolling restarts, pair `CooperativeStickyAssignor` with static membership via " },
        promptAfter: { zh: " ，配合合理的 session.timeout.ms。", en: " and a tuned `session.timeout.ms`." },
        chips: [
          { zh: "group.instance.id", en: "group.instance.id" },
          { zh: "acks=all", en: "acks=all" },
          { zh: "max.in.flight.requests", en: "max.in.flight.requests" },
          { zh: "search_after", en: "search_after" }
        ],
        answerIdx: 0,
        explanation: { zh: "配置固定 `group.instance.id` 后，只要消费者在 `session.timeout.ms` 内重新连回，协调器直接把原分区原封不动归还给它，零重平衡震荡！", en: "With static `group.instance.id`, a restarting pod keeps its exact partition assignment if it reconnects within `session.timeout.ms`." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：排查并治理一条引起 Kafka 消费组无限重平衡卡死的「毒丸消息（Poison Pill）」", en: "Ordering: Resolve a Kafka Poison Pill message causing consumer lag & crash loops" },
        items: [
          { zh: "1. 监控告警发现单一分区 Lag 持续飙升，同一偏移量反复被不同 Pod 消费后报错退出", en: "1. Alert: single partition lag spikes as same offset repeatedly crashes consumers" },
          { zh: "2. 在消费循环内对反序列化与不可重试业务异常做显式 `try/catch` 隔离", en: "2. Wrap deserialization & non-retryable logic in explicit `try/catch` isolation" },
          { zh: "3. 将有毒原始字节载荷连同错误堆栈/TraceID 投递至 Dead Letter Queue (`*.dlq`) 主题", en: "3. Emit raw failing payload + exception stack + traceId to a Dead Letter Queue (DLQ)" },
          { zh: "4. 提交该坏消息的位移让正常消息继续流动，随后异步人工修复或重放 DLQ", en: "4. Commit the poisoned offset so healthy traffic flows, then inspect & replay DLQ offline" }
        ],
        explanation: { zh: "永远不要让一条脏消息堵死整个分区后面的几十万条正常业务消息——DLQ + 明确可观测告警是标配。", en: "Never let one malformed payload stall millions of healthy messages—route to DLQ, commit offset, and alert." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么 Kafka 写磁盘也能跑到每秒百万级吞吐（不输内存队列）」，以及为什么「Elasticsearch 千万不要把堆内存设到 40GB」？",
          en: "Feynman Check: Explain how disk-backed Kafka sustains millions of msgs/sec, and why an Elasticsearch node with 64GB RAM should cap JVM heap at ≤31GB."
        },
        guide: {
          zh: "参考表达：Kafka 之所以磁盘写得飞快，靠两板斧：第一，只往文件末尾「顺序追加写」（现代机械盘/SSD 顺序写比随机写快几百倍，接近内存速度）；第二，写入时直接进操作系统 PageCache（不经过 JVM 堆，零 GC 压力），消费者读数据时调用 Linux `sendfile()` **零拷贝**直接把 PageCache 页经 DMA 发往网卡，完全绕过用户态内存拷贝。至于 Elasticsearch，JVM 在 32GB 以下使用「压缩对象指针（Compressed OOPs）」只用 32 位存引用；一旦堆超 ~32GB 被迫切回 64 位指针，所有引用内存暴涨且 GC 停顿拉长，反而不如留足另一半内存（32GB）给 Lucene 操作系统 PageCache 缓存倒排索引！",
          en: "Reference: Kafka achieves memory-like disk speed via strict sequential append-only writes plus OS PageCache—consumers read straight from PageCache to the NIC via `sendfile()` zero-copy without JVM heap copies or GC. Meanwhile, Elasticsearch caps JVM heap at ≤31GB so the JVM keeps 32-bit Compressed OOPs (crossing 32GB switches to 64-bit pointers, wasting space and slowing GC), leaving the remaining OS RAM for Lucene's PageCache."
        }
      },
      qaBank: [
        {
          id: "qa-i10-1", diff: "Senior",
          question: { zh: "Kafka 如何保证消息绝对不丢（Zero Data Loss）且不重复处理？完整配置需要生产端、Broker 端、消费端哪几项联动？", en: "How do you achieve zero data loss and effective exactly-once side effects across Kafka Producer, Broker, and Consumer?" },
          offerAnswer: {
            zh: "三端联动缺一不可：1) **Producer**：`acks=all`（等所有 ISR 副本落盘）、`enable.idempotence=true`（自动设 retries=MAX 并由 PID+SeqNum 杜绝网络重试导致 Broker 重复写入）；2) **Broker**：副本因子 `replication.factor >= 3`、`min.insync.replicas >= 2`、禁用不安全选主 `unclean.leader.election.enable=false`；3) **Consumer**：关闭 `enable.auto.commit`，业务逻辑幂等落库成功后再手动提交 Offset。",
            en: "Producer: `acks=all`, `enable.idempotence=true`. Broker: `replication.factor=3`, `min.insync.replicas=2`, `unclean.leader.election.enable=false`. Consumer: disable auto-commit, process idempotently into target DB, then commit offset."
          },
          followUp: { zh: "追问陷阱：如果 `min.insync.replicas=2` 且 3 个副本挂了 2 个，此时 Producer `acks=all` 会发生什么？（Broker 拒绝写入并抛 `NotEnoughReplicasException`——用牺牲可用性保 CP 不丢数据）。", en: "Follow-up: If 2 of 3 replicas fail under `min.insync.replicas=2`, producers fail writes (`NotEnoughReplicasException`)—trading availability for zero data loss." }
        },
        {
          id: "qa-i10-2", diff: "Core",
          question: { zh: "为什么 Kafka 比 RabbitMQ 更适合高吞吐日志与事件溯源流，而复杂延时队列/死信路由常选 RabbitMQ/RocketMQ？", en: "Compare Kafka vs RabbitMQ architectures—when does Kafka win and where do traditional AMQP brokers shine?" },
          offerAnswer: {
            zh: "Kafka 是分布式**持久化提交日志**：消息消费完不删除、靠磁盘顺序追加与拉模型批量消费支持 TB 级回溯重放（Replay）和多消费组独立读取；但原生不支持任意单消息延迟投递与复杂路由规则。RabbitMQ 内存优先 + 路由交换机（Exchange）支持精细路由、TTL 延时死信和百万级小队列，但不适合海量历史日志长期积压回溯。",
            en: "Kafka is a distributed commit log: retention-based, consumer-offset pull, built for replayability and multi-group streaming at huge scale (weaker at arbitrary per-message delays). RabbitMQ excels at complex AMQP exchange routing, per-message priority/TTL, and low-latency task queues, but struggles with huge backlogs."
          },
          followUp: { zh: "追问陷阱：如何在 Kafka 里实现多级延时重试？（常见做法：建 `retry-5s`、`retry-1m`、`retry-10m` 阶梯固定延时 Topic，消费者遇到未到时间消息用 `pause()` 暂停拉取等待）。", en: "Follow-up: Kafka implements delayed retries via tiered fixed-delay topics (`retry-10s`, `retry-5m`) using consumer `pause()`/`resume()`." }
        },
        {
          id: "qa-i10-3", diff: "Senior",
          question: { zh: "Elasticsearch 集群写入慢且频繁 Full GC（甚至 `OutOfMemoryError`），排查和治理分哪几步？", en: "How do you stabilize an Elasticsearch cluster hitting Heap OOMs under heavy bulk indexing and complex aggregations?" },
          offerAnswer: {
            zh: "1) **节点角色隔离**：拆分 Master 节点、Data-Ingest 节点、Data-Search/Content 节点；2) **消除 Heap 杀手**：禁用 `text` 字段 `fielddata` 聚合，改用磁盘列存 `keyword` Doc Values；用 `search_after` + PIT 替代深分页 `from+size`；3) **堆配置**：Heap 设物理内存一半且严格 `≤ 31GB` 保留 Compressed OOPs；4) **写入调优**：Bulk 批大小 5–15MB、大批量导数临时调大 `refresh_interval=30s` 减少小 Lucene Segment 合并。",
            en: "Isolate dedicated Master, Ingest, and Search/Data nodes; forbid `text` `fielddata` aggregations (use disk-backed `keyword` doc values); swap deep `from+size` for `search_after` + PIT; cap JVM heap at ≤31GB for Compressed OOPs; batch bulk writes (5–15MB) and tune `refresh_interval`."
          },
          followUp: { zh: "追问陷阱：Lucene Segment 不可变性（Immutable）——ES 更新一条文档其实是标记旧文档 `.del` 位图再写入新文档，后台 Merge 时才真正物理删除！", en: "Follow-up: ES updates mark old docs deleted in a bitset and write new immutable segments—physical space frees only during segment merges." }
        },
        {
          id: "qa-i10-4", diff: "Core",
          question: { zh: "内部微服务调用为什么常用 gRPC（HTTP/2 + Protobuf）替代 REST/JSON（HTTP/1.1）？gRPC 在云原生负载均衡有什么隐形大坑？", en: "Why choose gRPC/HTTP2/Protobuf over REST/JSON internally, and what load-balancing pitfall breaks gRPC in Kubernetes?" },
          offerAnswer: {
            zh: "优势：Protobuf 强 Schema 契约（向后/向前兼容、体积小 3–5×、序列化快）+ HTTP/2 多路复用消除应用层队头阻塞（单个 TCP 连接并发千路 RPC）+ 双向流式支持。大坑：**K8s 默认 Service (`kube-proxy`) 是 L4 TCP 连接级负载均衡**！一条 gRPC 长连接建立后永远粘连在同一个初始后端 Pod 上，后续扩容出的新 Pod 流量为 0！解法：部署 L7 Service Mesh（Envoy/Istio）或客户端 Lookaside LB + 服务端定期发送 HTTP/2 `GOAWAY`（`maxConnectionAge`）。",
            en: "Protobuf brings compact typed contracts; HTTP/2 multiplexes streams on one TCP socket. Pitfall: default K8s Services load-balance at L4 (per TCP connection), pinning long-lived HTTP/2 streams onto old Pods even after autoscaling! Fix via L7 Envoy mesh or `maxConnectionAge` GOAWAY rotation."
          },
          followUp: { zh: "追问陷阱：HTTP/2 虽然消除了 HTTP 队头阻塞，但底层仍是单个 TCP 流——在跨公网高丢包环境下，TCP 层丢 1 个包仍会卡住该连接上所有 HTTP/2 流（HTTP/3 QUIC 才解决）。", en: "Follow-up: HTTP/2 still suffers TCP-layer head-of-line blocking under packet loss (only HTTP/3 QUIC resolves it)." }
        },
        {
          id: "qa-i10-5", diff: "Senior",
          question: { zh: "如何利用 Kafka Log Compaction（日志压缩）把一个 Topic 当成高可用的「变更状态表 / KTable」使用？", en: "How does Kafka Log Compaction turn a topic into a durable key-value changelog, and what are its limits?" },
          offerAnswer: {
            zh: "开启 `cleanup.policy=compact` 后，Kafka 后台线程定期清理旧 Segment，对同一个 Message Key 只保留**最新一条** Offset 的记录（发 `value=null` 墓碑消息 Tombstone 用于逻辑删除）。这样下游新启动的缓存或风控引擎从头消费该 Topic，就能重放出全量最新快照而不需无限存储全部历史事件。",
            en: "`cleanup.policy=compact` retains at least the latest value per key in older segments (with `null` tombstones marking deletes), letting new services bootstrap full state snapshots without storing infinite history."
          },
          followUp: { zh: "追问陷阱：Compaction 不是实时的！最新写入的活跃 Segment 不会被压缩，所以消费者启动重放时仍会看到少量重复历史 Key，必须顺次覆盖更新。", en: "Follow-up: Active segments are never compacted immediately—consumers still see older duplicates and must overwrite sequentially." }
        }
      ]
    },

    /* ===================== i11: CLOUD-NATIVE (KUBERNETES & AWS INFRA) ===================== */
    {
      id: "i11",
      num: 11,
      pillar: "cloud",
      diagramKey: "i11",
      title: { zh: "云原生内核：Kubernetes & AWS 架构排障", en: "Cloud-Native: Kubernetes & AWS Infrastructure" },
      subtitle: {
        zh: "kubectl apply 到 PLEG 完整控制流、CFS CPU 限流毛刺、Guaranteed QoS、EKS Karpenter 与 ENI IP 耗尽",
        en: "kubectl apply → etcd → PLEG control plane, CFS CPU throttling, Guaranteed QoS, Karpenter & AWS ENI limits"
      },
      thesis: {
        zh: "高并发服务搬上 K8s/AWS 后最常见的性能杀手是「盲目设置 CPU Limit 引起的 Linux CFS 周期性节流（Throttling）」、优雅下线缺失导致的 Rolling Update 502 错误、以及 EKS 弹性扩容撞上子网 IP / EC2 API 限流。",
        en: "In Kubernetes/AWS production, silent latency spikes come from Linux CFS CPU-limit throttling, 502 errors during rolling updates without PreStop drains, and EKS scaling failures from ENI IPAM exhaustion."
      },
      mentalModel: {
        zh: "把 Kubernetes 控制面看作围绕 `etcd`（Raft 唯一真相）运转的「异步状态机协调控制器（Controller Loop）」——每个组件只通过 API Server Watch 事件、对比期望状态与实际状态并向目标收敛；把 Pod CPU Limit 想象成每 100ms 发一张定时算力配额券（用完立刻强制冷冻等待下一个 100ms 周期）。",
        en: "Think of K8s as asynchronous reconciliation controllers watching `etcd` (Raft truth) via the API Server. Meanwhile, a K8s CPU limit acts like a strict 100ms CFS quota bucket: burn your quota in 10ms of burst GC/parsing, and the kernel freezes your thread for the next 90ms!"
      },
      codeTabs: [
        {
          lang: "K8s Prod Pod Spec",
          code: `# 低延迟 + 零停机优雅关闭生产 Pod 模板
resources:
  requests:
    cpu: "2"
    memory: "4Gi"
  limits:
    memory: "4Gi"        # Memory Request == Limit → 防 OOM 抢占 (配合不设 CPU Limit 防 CFS 限流!)
lifecycle:
  preStop:
    exec:
      command: ["sh", "-c", "sleep 10"] # ⚠ 等 Kube-proxy/ALB 摘除 Endpoints 传播后再停应用!
terminationGracePeriodSeconds: 45`
        },
        {
          lang: "Karpenter & EKS",
          code: `# AWS EKS Karpenter NodePool: 多实例族防 Spot/RateExceeded 枯竭
apiVersion: karpenter.sh/v1
kind: NodePool
spec:
  template:
    spec:
      requirements:
        - key: karpenter.k8s.aws/instance-category
          operator: In
          values: ["c", "m", "r"]   # 多实例族分散 EC2 容量与 API 限流
        - key: karpenter.sh/capacity-type
          operator: In
          values: ["spot", "on-demand"]`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "Linux CFS CPU 配额周期与 Guaranteed QoS 规则", en: "Linux CFS Quota Window & Guaranteed QoS" },
        expr: "CFS Period = 100ms  |  CPU Limit 2.0 → 200ms CPU time / 100ms wall-clock  (multi-thread bursts freeze!)",
        boundary: {
          zh: "边界警示：如果一个 Java/Go 服务有 8 个线程，设 `cpu limit: 1`，这 8 个线程只需并发跑 `12.5ms` 就会瞬间吃光整个 100ms 配额，接着全部被内核冷冻整整 `87.5ms`！对延迟极度敏感的服务（Guaranteed QoS 需 req==lim 时可配合 `static` CPU Manager 绑核，或只设 `requests.cpu` 不设 `limits.cpu` 仅靠 `requests.memory == limits.memory` 保护内存）。",
          en: "Boundary: With 8 threads and `limits.cpu: 1`, 8 cores running for just `12.5ms` exhaust the entire 100ms CFS quota—freezing ALL threads for `87.5ms`! For latency-critical pods, either remove CPU limits (keeping `requests.cpu`) or use Guaranteed QoS + static CPU Manager pinning."
        }
      },
      comparisonTable: {
        headers: { zh: ["云原生机制", "常见误区配置", "Senior 最佳实践"], en: ["Cloud Mechanism", "Common Misconfig", "Senior Best Practice"] },
        rows: [
          { zh: ["Pod CPU/Mem 资源配额", "CPU 设小 Limit + Mem 不齐 Req 变成 Burstable", "内存 Req==Lim 防 OOM 乱杀；延迟服务慎设窄 CPU Limit"], en: ["Pod QoS & CFS", "Tight `limits.cpu` causing 90ms stalls", "Set Mem Req==Lim; omit tight CPU limit or pin CPUs"] },
          { zh: ["Rolling Update 零 502", "直接响应 SIGTERM 瞬间关掉 HTTP 端口", "加 `preStop: sleep 5-15s` 与优雅关机，等 ALB/kube-proxy 摘完路由"], en: ["Graceful Shutdown", "Stopping HTTP port immediately on SIGTERM", "`preStop` sleep so LB/kube-proxy drains Endpoints first"] },
          { zh: ["EKS 节点扩缩容", "Cluster Autoscaler 绑定单一 ASG 扩容慢几分钟", "Karpenter 直调 EC2 Fleet 秒级配型 + VPC CNI 前缀委托防 IP 耗尽"], en: ["EKS Scaling", "Slow ASG-bound Cluster Autoscaler + IP exhaustion", "Karpenter Fleet API + VPC CNI prefix delegation (`/28`)"] }
        ],
        caption: { zh: "表 11：Kubernetes 与 AWS EKS 生产高频架构排障矩阵。", en: "Table 11: K8s and AWS EKS production reliability patterns." }
      },
      gotchas: [
        {
          title: { zh: "Pod 滚动发布时出现短暂大量 `502 Bad Gateway`（K8s 摘除路由与进程关闭竞态）", en: "502 Spikes During Rolling Deployments Due to SIGTERM vs Endpoint Sync Race" },
          desc: {
            zh: "K8s 删除 Pod 时是**并行**发生两件事：1) 向容器发 `SIGTERM`；2) 异步通知 kube-proxy / Ingress / AWS ALB 把该 Pod 从 Endpoints 摘除。如果进程在 50ms 内就立刻关闭监听端口，而 ALB 摘除传播要 3–5 秒，期间进来的请求就会全部撞上 `Connection Refused (502)`！必须加 `preStop: sleep 10s`（继续接收存量路由流量）同时让 Readiness 探针转失败。",
            en: "Pod termination sends `SIGTERM` and updates Endpoints/ALB **asynchronously in parallel**! If your app closes its HTTP socket in 50ms while ALB takes 4s to deregister, requests fail with 502s. Add a `preStop: sleep 10` hook before shutting down the server."
          }
        },
        {
          title: { zh: "AWS EKS 扩容新 Pod 一直 `Pending / FailedCreatePodSandBox` 报没有可用 IP", en: "AWS EKS Pod Scheduling Failing With VPC ENI IP Exhaustion" },
          desc: {
            zh: "AWS VPC CNI 默认给每个 Pod 分配一个真实 VPC 子网 IPv4 地址，受限于 EC2 实例的 ENI 网卡上限与 `/24` 子网枯竭。标准解法：开启 **VPC CNI Prefix Delegation（`/28` IP 前缀批量分配）**、使用 Custom Networking 辅网段、或迁移至 IPv6。",
            en: "Standard AWS VPC CNI consumes one VPC IP per Pod up to ENI limits. Fix via **VPC CNI Prefix Delegation (`/28` blocks)**, secondary CGNAT CIDRs, or IPv6 EKS clusters."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "当某个 Kubernetes Pod 设置了过低的 `resources.limits.cpu` 时，即使物理宿主机 CPU 利用率很低，内核调度器仍会在每个 100ms 周期内强制暂停超额容器进程，这种引起 P99 延迟剧烈毛刺的现象称为 ", en: "Even when the underlying K8s host node has plenty of idle CPU, setting a tight `resources.limits.cpu` causes the Linux kernel to freeze the pod for the rest of each 100ms period—a tail-latency killer called " },
        promptAfter: { zh: " 。", en: " ." },
        chips: [
          { zh: "CFS 带宽限流 (CFS Bandwidth Throttling)", en: "CFS Bandwidth Throttling" },
          { zh: "PLEG 不健康 (PLEG Unhealthy)", en: "PLEG Unhealthy" },
          { zh: "ENI 网卡上限耗尽", en: "ENI IP Exhaustion" },
          { zh: "Raft 领导者脑裂", en: "etcd Split-Brain" }
        ],
        answerIdx: 0,
        explanation: { zh: "Linux CFS（Completely Fair Scheduler）配额机制是硬性时间片上限，多线程短突发极易撞上 100ms 周期天花板引起百毫秒延迟毛刺。", en: "Linux CFS quota enforcement freezes all pod threads once the 100ms burst budget runs out." }
      },
      interactive: {
        type: "order",
        title: { zh: "排序练习：追踪一条 `kubectl apply -f deploy.yaml` 到容器真正启动跑起来的 K8s 控制面全链路", en: "Ordering: Trace `kubectl apply` through the Kubernetes Control Plane to running container" },
        items: [
          { zh: "1. kube-apiserver 完成认证鉴权（RBAC）、Admission Webhook 校验/变更并经 Raft 写入 etcd 持久化", en: "1. kube-apiserver runs auth, RBAC, admission webhooks & persists via Raft to etcd" },
          { zh: "2. Deployment / ReplicaSet Controller Watch 到期望副本数变化，创建状态为 Pending 的 Pod 对象", en: "2. Deployment/RS controllers watch change and create Pending Pod specs" },
          { zh: "3. kube-scheduler 过滤不满足节点（Filtering/Predicates）并打分选出最优 Node（Scoring/Priorities）完成绑定", en: "3. kube-scheduler runs Filtering & Scoring and binds Pod to optimal Node" },
          { zh: "4. 目标节点上的 kubelet 监听到绑定，调用 CRI 拉镜像启动容器、调 CNI 配 IP 并由 PLEG 周期巡检同步状态", en: "4. Node kubelet invokes CRI (containerd) + CNI networking and reconciles via PLEG" }
        ],
        explanation: { zh: "一切交互均经过 kube-apiserver 与 etcd 状态驱动；若节点报 `PLEG is not healthy`，通常因 containerd/磁盘 I/O 卡死导致 kubelet 无法在 3 分钟内完成容器状态轮询。", en: "Every step reconciles through API Server + etcd; `PLEG is not healthy` occurs when CRI/disk stalls prevent kubelet's container-reconcile loop from finishing." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么把 K8s Pod 的 `limits.cpu` 去掉（只保留 `requests.cpu` 调度），反而能大幅降低 Java/Go 微服务的 P99 尾延迟毛刺，同时不会把同节点邻居饿死」？",
          en: "Feynman Check: Explain why removing `limits.cpu` (while keeping `requests.cpu` + matching Memory requests/limits) eliminates P99 tail spikes without starving co-located pods."
        },
        guide: {
          zh: "参考表达：`requests.cpu` 已经通过 Linux `cpu.shares`（权重）在宿主机 CPU 真的打满争抢时，为每个 Pod 严格兜底保障了应得的算力份额——只要宿主机没满载，邻居永远不会被饿死。相反，`limits.cpu` 是一条死板的硬性限流阀：哪怕整台机器此刻 90% 闲着，只要你的应用遇到一次微小的 GC 或 JIT 预热多核突发用了超过 100ms 配额，内核就会一刀把你的所有线程强制冻结 80 毫秒！所以去掉 CPU Limit（保留 Memory Req==Lim 防 OOM 互抢）能让突发毛刺瞬间平滑消化在闲置算力里。",
          en: "Reference: `requests.cpu` maps to `cpu.shares`, guaranteeing your Pod's fair CPU floor whenever the node is actually contended—so neighbors won't starve you. By contrast, `limits.cpu` enforces a rigid 100ms CFS ceiling even when the host node is 90% idle: a brief GC pause or JIT burst burns the 100ms quota immediately and freezes your threads for the remainder of the window. Dropping `limits.cpu` (while keeping Mem Req==Lim) lets bursts absorb idle host capacity cleanly."
        }
      },
      qaBank: [
        {
          id: "qa-i11-1", diff: "Senior",
          question: { zh: "详细描述 `kubectl apply` 背后 Control Plane 各组件的交互，以及节点突然出现 `PLEG is not healthy` 通常是什么原因？", en: "Walk through `kubectl apply` from API Server to Kubelet, and diagnose a `PLEG is not healthy` node alert." },
          offerAnswer: {
            zh: "API Server（认证/准入/乐观锁 resourceVersion）写 etcd（Raft 共识）→ Controller Manager 生成 Pod → Scheduler 经 Filtering（Predicates）和 Scoring（Priorities）绑定 Node → Kubelet 调用 CRI（containerd）和 CNI 起容器并向 API Server 回写状态。`PLEG`（Pod Lifecycle Event Generator）是 kubelet 内部每隔 1 秒轮询 containerd 同步容器状态的核心循环；当节点发生极度 CPU 饥饿、`/var/lib/containerd` 磁盘 I/O 满载或 CRI 进程假死导致轮询超 3 分钟阈值，就会报 `PLEG is not healthy`。",
            en: "API Server (auth, admission, optimistic resourceVersion) persists to etcd (Raft) → Controllers emit Pods → Scheduler Filters/Scores and binds Node → Kubelet calls CRI + CNI. `PLEG` reconciles container states every ~1s; `PLEG is not healthy` fires when extreme CPU contention, saturated disk I/O on `/var/lib/containerd`, or a hung CRI socket stalls reconciliation past 3 minutes."
          },
          followUp: { zh: "追问陷阱：遇到 `PLEG is not healthy` 应先 Cordon + Drain 节点驱逐业务 Pod，再查宿主机的 `iostat`、`dmesg` 内核态卡死或重启 containerd。", en: "Follow-up: Cordon/drain the node first, then check `iostat` and `dmesg` for storage/kernel hangs before restarting containerd." }
        },
        {
          id: "qa-i11-2", diff: "Senior",
          question: { zh: "AWS EKS 上为什么越来越多团队用 **Karpenter** 替代 **Cluster Autoscaler**？大规模并发扩容如何避免 EC2 限流与 IP 不足？", en: "Why choose Karpenter over Cluster Autoscaler on AWS EKS, and how do you avoid EC2 RateExceeded and IPAM limits?" },
          offerAnswer: {
            zh: "Cluster Autoscaler 依赖预定义的 EC2 Auto Scaling Group（ASG），机型固定且扩缩响应慢；Karpenter 直接观察 Pending Pod 的真实 CPU/Mem/GPU/拓扑约束，绕过 ASG 直调 EC2 Fleet API 在几十秒内精准拉起最省钱/最匹配的节点并自动碎片整合（Consolidation）。防线：1) NodePool 里配置多样化实例族（`[c, m, r]` 多代机型）分散 EC2 库存与 `RateExceeded`；2) 开启 **AWS VPC CNI Prefix Delegation（`/28`）** 防止 ENI IP 耗尽。",
            en: "Cluster Autoscaler is bound to rigid ASG templates and scales slowly. Karpenter evaluates Pending Pod specs directly, calling EC2 Fleet APIs to provision right-sized Spot/On-Demand nodes in seconds and consolidating underutilized nodes. Mitigate limits via multi-family instance diversification (`c, m, r`) and VPC CNI `/28` Prefix Delegation."
          },
          followUp: { zh: "追问陷阱：低延迟服务跨 EKS 节点部署如何减少网络跳数延迟？（使用单 AZ 布局 + EC2 Cluster Placement Group + Topology Aware Hints 优先同 AZ 就近路由）。", en: "Follow-up: Minimize cross-node latency with single-AZ placement groups or K8s Topology Aware Routing to cut cross-AZ hops." }
        },
        {
          id: "qa-i11-3", diff: "Core",
          question: { zh: "区分 Kubernetes 的 `Liveness Probe`、`Readiness Probe` 和 `Startup Probe`，如果错把依赖数据库检查放进 `Liveness Probe` 会引发什么灾难？", en: "Differentiate Liveness, Readiness, and Startup probes—what catastrophe occurs if Liveness checks a downstream database?" },
          offerAnswer: {
            zh: "`Startup` 保护慢启动应用免被提前杀死；`Readiness` 控制 Pod 是否挂进 Service Endpoints 接流量；`Liveness` 决定是否重启容器。**灾难**：如果把外部 DB 或 Redis 连通性放进 `Liveness Probe`，一旦 DB 短暂抖动 10 秒，K8s 会同时把全站所有应用 Pod 判定不健康并集体暴力重启（Kill Loop），导致 DB 刚恢复就被几百个同时冷启动的连接池初始化瞬间再次打死！外部依赖降级只应影响 `Readiness`（或内部熔断），绝不可触发 `Liveness` 重启。",
            en: "Startup protects slow boots; Readiness gates traffic; Liveness triggers container restarts. Putting downstream DB checks inside `Liveness` is catastrophic: a brief DB blip causes K8s to restart ALL app Pods simultaneously, creating a cold-start connection storm when the DB recovers! Check dependencies only in Readiness or circuit breakers."
          },
          followUp: { zh: "追问陷阱：如果应用本身内部死锁了怎么办？Liveness 只检查进程内部死锁/事件循环卡死（轻量本地健康端点）。", en: "Follow-up: Keep Liveness strictly local (e.g., deadlocked thread/event-loop checks)." }
        },
        {
          id: "qa-i11-4", diff: "Core",
          question: { zh: "Kubernetes 三种 QoS 等级（`Guaranteed` / `Burstable` / `BestEffort`）怎么触发，宿主机内存吃紧时内核 OOM Killer 按什么顺序杀 Pod？", en: "How are K8s QoS classes (`Guaranteed`, `Burstable`, `BestEffort`) assigned, and in what order does OOM evict Pods?" },
          offerAnswer: {
            zh: "1) `Guaranteed`：所有容器均设了 CPU 与 Memory 且 `requests == limits`；2) `Burstable`：至少一个容器设了请求/限制但不全相等；3) `BestEffort`：完全未设任何 requests/limits。节点内存枯竭触发驱逐/OOM Killer 时，优先级从最先被杀到最晚被杀依次为：**BestEffort → 超出 request 的 Burstable → Guaranteed**（且 OOM_score_adj 最低的核心系统与 Guaranteed Pod 受到最大保护）。",
            en: "Guaranteed requires equal CPU/Mem `requests == limits` on all containers; Burstable has partial/unequal specs; BestEffort has none. Under node memory pressure, eviction/OOM priority kills **BestEffort → Burstable exceeding requests → Guaranteed**."
          },
          followUp: { zh: "追问陷阱：即使内存 `requests == limits`，如果 JVM/Python 分配了过多堆外内存超过 Limit 依然会被自身容器 cgroup OOMKilled（Exit Code 137）。", en: "Follow-up: Exit Code 137 indicates container cgroup OOMKilled regardless of QoS if off-heap/RSS exceeds `limits.memory`." }
        },
        {
          id: "qa-i11-5", diff: "Senior",
          question: { zh: "AWS ALB / NLB 在配合 EKS 路由时有什么性能与架构区别？什么时候选 Gateway API / Envoy 替代基础 Ingress？", en: "Contrast AWS ALB vs NLB in EKS, and when should you introduce an Envoy / Gateway API tier?" },
          offerAnswer: {
            zh: "NLB 工作在 L4（百万级并发微秒延迟、保留真实源 IP、支持任意 TCP/UDP），但不能理解 HTTP/2 单连接内部 RPC 或 URL 路径路由；ALB 工作在 L7（支持 HTTP/HTTPS/gRPC 路由、WAF 集成、OAuth 认证），但经过额外反向代理跳数且有连接限额与跨 AZ 开销。当需要精细金丝雀灰度按权重/Header 切流、内部 gRPC 逐请求 LB 或统一熔断/重试策略时，应引入 Envoy/Gateway API。",
            en: "NLB operates at L4 (ultra-low latency, massive throughput, preserves client IP, blind to L7 paths/gRPC streams); ALB operates at L7 (HTTP/gRPC routing, WAF, auth) with extra proxy hop cost. Introduce Envoy / Gateway API for header-based canary splits, per-RPC gRPC LB, and mesh outlier ejection."
          },
          followUp: { zh: "追问陷阱：使用 AWS Load Balancer Controller 的 `ip` 模式（直接路由到 Pod IP）可以省掉一次经由 NodePort kube-proxy 的 SNAT 转发跳数！", en: "Follow-up: Use ALB `target-type: ip` to route straight to Pod ENI IPs, skipping NodePort kube-proxy hops." }
        }
      ]
    },

    /* ===================== i12: API EVOLUTION, RESILIENCE & OBSERVABILITY ===================== */
    {
      id: "i12",
      num: 12,
      pillar: "cloud",
      diagramKey: "i12",
      title: { zh: "API 演进、系统韧性与全链路可观测", en: "API Evolution, Resilience & Observability" },
      subtitle: {
        zh: "基于 KB《API 兼容演进与幂等设计》：Expand-Contract、幂等键、熔断与舱壁隔离、OpenTelemetry 跨 Kafka 追踪",
        en: "KB Expand-Contract APIs, Idempotency-Key, Circuit Breaker & Bulkhead, OpenTelemetry async Kafka tracing"
      },
      thesis: {
        zh: "高可用工程的真正分水岭在于「灰度演进不破坏老客户端、重试不会写两遍、下游挂了不会传染全站，以及异步消息丢在队列里数小时依然能被 OpenTelemetry Trace 串联起来」。",
        en: "True production resilience means evolving schemas without breaking old clients, retrying safely via idempotency keys, isolating slow dependencies with circuit breakers/bulkheads, and tracing async Kafka boundaries via OpenTelemetry."
      },
      mentalModel: {
        zh: "把 API 兼容性看作「先增新字段、双写迁移、确认老路径归零再收缩」的四阶段平滑过渡；把熔断器看作家庭配电箱里的空气开关（连续短路跳闸断电保整栋楼，半开试探恢复）；把 OTel 异步追踪看作塞进 Kafka `RecordHeaders` 随包裹一起漂流的 `traceparent` 快递单。",
        en: "API evolution runs Expand-Migrate-Verify-Contract. A Circuit Breaker acts like an electrical breaker protecting the whole house from one shorted appliance (Closed → Open → Half-Open). OTel tracing across Kafka injects `traceparent` into `RecordHeaders` so async consumers stitch child spans seamlessly."
      },
      codeTabs: [
        {
          lang: "Idempotent API & RFC9457",
          code: `// 1. 服务端幂等创建防重 (KB《API 兼容演进与幂等设计》)
// DB 唯一约束: UNIQUE (user_id, scope, idempotency_key)
// 校验: 同键同摘要 -> 直接返回原保存结果; 同键不同参数 -> 409 Conflict; 处理中 -> 409/425!

// 2. RFC 9457 Problem Details 标准机器可读错误 (不依赖中文文案!)
{
  "type": "https://api.example.com/errors/idempotency-mismatch",
  "title": "Idempotency key reused with different payload",
  "status": 409,
  "detail": "Request hash differs from initial submission.",
  "instance": "/v1/orders",
  "traceId": "4bf92f3577b34da6a3ce929d0e0e4736"
}`
        },
        {
          lang: "OTel Kafka Injection",
          code: `// OpenTelemetry 跨 Kafka 异步边界透传 Trace Context
// Producer 端注入 traceparent 到 RecordHeaders:
GlobalOpenTelemetry.getPropagators().getTextMapPropagator()
    .inject(Context.current(), record.headers(),
        (headers, key, val) -> headers.add(key, val.getBytes(UTF_8)));

// Consumer 端从 RecordHeaders 提取构建关联 Span (常用 Span Link 处理长延时!):
Context parentCtx = propagator.extract(Context.current(), record.headers(), getter);
Span span = tracer.spanBuilder("orders.consume")
    .addLink(Span.fromContext(parentCtx).getSpanContext()) // 长积压队列推荐 Link!
    .startSpan();`
        }
      ],
      formulaOrComplexity: {
        label: { zh: "熔断器三态流转与恢复防惊群保护", en: "Circuit Breaker State Machine & Recovery" },
        expr: "Closed ──(ErrRate > 50% / 10s)──► Open (Fast-Fail) ──(Cooldown)──► Half-Open (Probe N reqs)",
        boundary: {
          zh: "边界警示：1) 熔断器从 Open 切入 Half-Open 试探恢复瞬间，如果不限流只放行少量探测请求（或配套 Full Jitter 退避），积压的所有客户端同一秒扑上去会把刚喘过气的下游服务再次瞬间击毙！2) 跨消息队列做 OTel 追踪时，若消息在 DLQ/队列里躺了 4 小时才消费，用直接 Parent-Child 父子关系会导致 Trace 瀑布图拉长到 4 小时畸形——工业标准推荐在 Consumer 侧用 **Span Link** 关联上游！",
          en: "Boundary: When a breaker enters Half-Open, send only limited probe traffic + Jittered backoff or recovery traffic causes a thundering herd! Also, for messages sitting hours in Kafka/DLQ, use OTel **Span Links** rather than direct parent spans so trace durations don't stretch to hours."
        }
      },
      comparisonTable: {
        headers: { zh: ["韧性/演进机制", "解决的具体故障", "核心实现约束"], en: ["Pattern", "Failure Prevented", "Implementation Invariant"] },
        rows: [
          { zh: ["API Expand-Contract", "老版本客户端解析新接口崩溃或回滚不兼容", "新增可选字段先于删旧字段；Consumer-Driven Contract 测试"], en: ["Expand-Contract API", "Breaking older clients during rolling deploys", "Add optional fields first; contract tests; drop legacy last"] },
          { zh: ["Idempotency-Key", "网络超时重试引起重复下单或重复退款", "存 `(scope, key, request_hash, state, response)` 唯一约束"], en: ["Idempotency-Key", "Duplicate orders/charges on client retries", "Persist `(scope, key, req_hash, status, response)` atomically"] },
          { zh: ["Bulkhead 舱壁隔离", "单一慢下游把全局共享线程池耗尽拖垮全站", "按依赖方拆分独立小线程池或 Semaphore 并发上限"], en: ["Bulkhead Isolation", "One slow partner starving the entire service", "Separate bounded pools or Semaphores per dependency"] },
          { zh: ["Circuit Breaker + Outlier", "明知下游已挂仍傻傻死等 30s 超时造成级联雪崩", "快速失败返回降级兜底；Envoy Outlier 自动踢出坏 Pod"], en: ["Circuit Breaker", "Cascading timeout piles across upstream tiers", "Fail fast + fallback; Envoy Outlier Detection evicts bad pods"] }
        ],
        caption: { zh: "表 12：高级后端工程师必备的 API 演进与生产高可用防线（对齐 KB《API 兼容演进与幂等设计》）。", en: "Table 12: API compatibility, idempotency, and resilience engineering checklist." }
      },
      gotchas: [
        {
          title: { zh: "客户端传了 `Idempotency-Key`，服务端却在 Redis 里只做了「存在则跳过」不校验参数与执行状态", en: "Flawed Idempotency Checking That Ignores Payload Hash or In-Flight State" },
          desc: {
            zh: "来自 KB《API 兼容演进与幂等设计》：1) 同一幂等键被复用但**请求参数不同**，绝不能静默返回旧成功结果，必须报 `409 Conflict` 暴露调用方 Bug！2) 第一笔请求**还在执行中（IN_PROGRESS）**未落盘时第 2 笔并发到来，绝对不能当成「已成功」，应返回 `409/425 Retry Later` 或等待前单完结。",
            en: "Per KB Idempotency guide: (1) If the same key arrives with a DIFFERENT payload hash, reject with `409 Conflict` rather than silently returning old success! (2) If the first request is still `IN_PROGRESS`, never treat it as completed—return `409/425`."
          }
        },
        {
          title: { zh: "调用链上下游层层都开了「3 次重试」，引发重试放大风暴（Retry Amplification）", en: "Stacking Retries Across Every Microservice Tier (Retry Storm)" },
          desc: {
            zh: "如果前端网关重试 3 次 → 订单服务重试 3 次 → 支付服务重试 3 次 → 数据库客户端重试 3 次，最底层在故障期间收到的请求流量会被指数级放大 `3⁴ = 81 倍`！架构规范要求：仅在最外层或明确幂等边界重试，并沿途传递 `Deadline` 剩余时间预算（超时已耗尽直接不再重试）。",
            en: "4 hops each retrying 3x multiplies failure load by `3^4 = 81x`! Propagate a single request **Deadline** downstream, allow retries only at one layer with retry budgets (e.g., ≤10% overhead), and abort once budget expires."
          }
        }
      ],
      cloze: {
        promptBefore: { zh: "为了向机器客户端提供稳定可解析的 HTTP 错误语义（而不让客户端脆弱地用正则匹配英文或中文提示文案），API 应遵循 ", en: "To give callers machine-readable error semantics instead of fragile string matching on prose messages, return standardized JSON conforming to " },
        promptAfter: { zh: " 规范，统一包含 `type`、`status`、`title` 与 `traceId`。", en: " containing stable `type` URIs, `status`, and `traceId`." },
        chips: [
          { zh: "RFC 9457 Problem Details", en: "RFC 9457 Problem Details" },
          { zh: "OpenAPI Swagger UI", en: "OpenAPI Swagger" },
          { zh: "HTTP/2 GOAWAY Frame", en: "HTTP/2 GOAWAY" },
          { zh: "POSIX CFS Quota", en: "Linux CFS Quota" }
        ],
        answerIdx: 0,
        explanation: { zh: "源自 KB《API 兼容演进与幂等设计》：机器依赖稳定 `type` URI 与错误码，不依赖人类阅读文本。", en: "From KB API Design: machines rely on RFC 9457 `type` URIs and stable error codes, never localized prose strings." }
      },
      interactive: {
        type: "match",
        title: { zh: "配对练习：将 API 演进与生产韧性工具匹配到它们拦截的问题", en: "Matching: Connect Resilience & API Tools to Exact Failure Scenarios" },
        pairs: [
          { left: { zh: "Expand-Contract 四步曲", en: "Expand-Contract" }, right: { zh: "先加新字段兼容双写、确认老流量清零再删旧字段，保滚动升级兼容", en: "Add new field → dual-write → verify zero legacy → drop old safely" } },
          { left: { zh: "Bulkhead 舱壁隔离", en: "Bulkhead Pattern" }, right: { zh: "限制单一慢下游并发信号量，防止耗光全服务所有工作线程", en: "Caps concurrency per dependency so one slow partner can't sink all routes" } },
          { left: { zh: "OTel RecordHeaders + Link", en: "OTel Kafka Headers + Link" }, right: { zh: "跨异步队列传递 traceparent，既串联因果又不撑爆 Span 时长", en: "Propagates traceparent via Kafka headers using Span Links for long lag" } },
          { left: { zh: "Consumer-Driven Contract Test", en: "Contract Testing (Pact)" }, right: { zh: "由调用方声明依赖字段与错误格式，服务端 CI 自动校验防破坏契约", en: "Consumers declare expected API invariants verified in provider CI" } }
        ],
        explanation: { zh: "平滑升级靠 Expand-Contract、隔离故障靠 Bulkhead、异步排障靠 OTel Link、防破坏契约靠契约测试。", en: "Expand-Contract for zero-break deploys, Bulkhead for isolation, OTel Links for async Kafka, and Contract Tests for CI safety." }
      },
      feynman: {
        prompt: {
          zh: "费曼检验：解释「为什么在一个 4 层微服务调用链里每层都加上简单的『失败重试 3 次』非但不能提高可用性，反而会把本来能挺过去的小抖动彻底打崩」？",
          en: "Feynman Check: Explain why enabling 'retry 3 times' independently at every hop of a 4-tier microservice chain turns minor blips into total blackouts."
        },
        guide: {
          zh: "参考表达：假设最底层服务只是偶尔卡了 1 秒导致超时，第 4 层调用者重试 3 次，第 3 层看第 4 层也超时于是又重发 3 次（底层变 9 倍流量），以此类推到了最顶层 1 次用户请求会在底层产生 `3⁴ = 81 次` 请求洪峰！这叫重试放大（Retry Amplification）。而且如果不加全链路统一 Deadline（剩余超时预算），用户浏览器其实早在 3 秒前就放弃关闭页面了，后面 4 个服务还在傻傻排队重试死去的请求。因此必须限死重试预算、只在合适层级带 Jitter 重试，并全程透传 Deadline。",
          en: "Reference: If a leaf service blips for 1 second, Tier 3 retries 3x, Tier 2 retries Tier 3 3x (9x at the leaf), and 4 layers deep multiplies traffic by `3^4 = 81x`—turning a minor slowdown into a self-inflicted DDoS! Furthermore, without propagating request Deadlines, downstream layers keep burning CPU retrying requests the end user already aborted. Enforce retry budgets, jitter, and strict deadline propagation."
        }
      },
      qaBank: [
        {
          id: "qa-i12-1", diff: "Senior",
          question: { zh: "在支付或创建订单接口设计 `Idempotency-Key` 时，需要存储哪些字段并如何处理「并发同 Key 请求」与「Key 冲突不同参数」？", en: "Design production `Idempotency-Key` storage: how do you handle concurrent in-flight duplicates vs parameter mismatch?" },
          offerAnswer: {
            zh: "建立以 `(user_id, operation_scope, idempotency_key)` 为唯一键的表或记录，存储 `request_payload_hash`、`status`（`IN_PROGRESS` / `SUCCEEDED` / `FAILED`）、`response_body` 与 `expires_at`。流程：1) 首次插入唯一键占坑并置 `IN_PROGRESS`；2) 若唯一键冲突，先比对 `request_payload_hash`——不同则直接回 `409 Conflict`；3) 若相同且状态为 `SUCCEEDED`，原样返回缓存的 `response_body`；4) 若仍在 `IN_PROGRESS`，返回 `409/425 Retry-Later` 决不放行双写！",
            en: "Store unique `(user_id, scope, idempotency_key)` with `payload_hash`, `status` (`IN_PROGRESS`/`SUCCEEDED`/`FAILED`), `response_body`, and TTL. On conflict: compare `payload_hash` (mismatch → `409 Conflict`); if `SUCCEEDED`, replay stored response; if still `IN_PROGRESS`, reject (`409/425`)—never treat an in-flight call as done."
          },
          followUp: { zh: "追问陷阱：如果第一步插入 Redis/DB 占坑成功但应用服务器断电崩溃了，永远停在 `IN_PROGRESS` 怎么办？（对 `IN_PROGRESS` 记录设较短租约超时或结合下游查证状态机自动解锁恢复）。", en: "Follow-up: Guard against crashed `IN_PROGRESS` rows with lease timeouts or downstream status reconciliation." }
        },
        {
          id: "qa-i12-2", diff: "Core",
          question: { zh: "如何在不破坏任何老版本移动客户端的前提下，将一个线上核心 API 的字段类型或枚举结构彻底重构（Expand-Contract）？", en: "How do you safely refactor a breaking field or enum in a live API without breaking legacy mobile apps?" },
          offerAnswer: {
            zh: "严格走四阶段（KB《API 兼容演进》）：1) **Expand**：在响应与请求同时兼容新字段与旧字段，并明确双写冲突时的权威来源规则；2) **Migrate**：回填历史数据库，灰度推动新前端/调用方切换读取新字段；3) **Verify**：在监控日志与契约测试确认老字段读写调用量降到退役阈值以下；4) **Contract**：发布公告期后删除旧字段。若涉及根本不可调和语义变化，才升 URL/Header 主版本号并设旧版下线日历。",
            en: "Follow Expand-Contract: (1) Expand by adding new optional fields alongside legacy ones with clear dual-write precedence; (2) Migrate historical data & update clients; (3) Verify via metrics & contract tests that legacy field traffic drops to zero; (4) Contract by dropping legacy fields after deprecation window."
          },
          followUp: { zh: "追问陷阱：即使是「仅新增一个枚举值」，如果老客户端的 `switch` 没有 default 分支也可能直接崩溃！必须提前在契约里约定未知枚举降级处理。", en: "Follow-up: Even adding a new enum value breaks strict switch clients unless clients implement fallback handling." }
        },
        {
          id: "qa-i12-3", diff: "Senior",
          question: { zh: "服务网格（Istio/Envoy）的熔断/异常点驱逐（Outlier Detection）与应用内熔断器（Resilience4j）各自负责什么？如何防恢复惊群？", en: "How do Envoy Outlier Detection and app-level Circuit Breakers (Resilience4j) complement each other, and how do you prevent recovery thundering herds?" },
          offerAnswer: {
            zh: "Envoy Outlier Detection 工作在网络层，自动追踪上游 Pod 实例的连续 5xx/超时，迅速把坏实例踢出负载均衡池（Pod 级隔离）；应用内 Resilience4j 则理解业务语义与 Fallback 降级（例如「推荐服务挂了返回静态兜底热门榜单」）。防恢复惊群：1) 熔断进入 Half-Open 后仅放行少量探测请求（如 5 个）；2) 重试必须使用 **Exponential Backoff + Full Jitter**（`sleep(random(0, min(cap, base * 2^attempt)))`）打散同步尖峰。",
            en: "Envoy Outlier Detection ejects sick Pods from L7 pools automatically, while app-level Resilience4j handles business-aware fallbacks (e.g., serving cached top items). Prevent recovery stampedes by probing Half-Open with tiny request quotas and pairing retries with Exponential Backoff + Full Jitter."
          },
          followUp: { zh: "追问陷阱：永远不要对非幂等或明确拒绝错误（400/401/403）重试，只对网络超时/502/503/504 重试。", en: "Follow-up: Retry only transient transport/502/503/504 errors, never 4xx client errors." }
        },
        {
          id: "qa-i12-4", diff: "Core",
          question: { zh: "OpenTelemetry 如何在跨 HTTP 与 Kafka 异步边界时串联起一条完整分布式链路？如果消息积压 3 小时怎么处理 Trace？", en: "How does OpenTelemetry propagate trace context across HTTP and asynchronous Kafka boundaries, including multi-hour queue backlogs?" },
          offerAnswer: {
            zh: "同步 HTTP 靠 W3C `traceparent` 请求头自动透传；跨 Kafka 时 Producer 用 OTel Propagator 将当前 `Context` 注入 Kafka 消息的 `RecordHeaders`（字节头），Consumer 拉到消息后从 `RecordHeaders` 提取上下文。若消息只在毫秒内被消费可用 Child Span；若可能积压数小时甚至进 DLQ 隔天才重放，Consumer 应开启全新 Root Trace 并用 **Span Link** 关联 Producer 的 `SpanContext`，既保留可追溯因果又不会制造出长达数小时的畸形火焰图。",
            en: "HTTP uses `traceparent` headers; Kafka Producers inject W3C context into `RecordHeaders` and Consumers extract it. For fast pipelines use a child span; for multi-hour backlogs or DLQ replays, start a new consumer trace linked via an OTel **Span Link** back to the producer `SpanContext` so trace timelines stay readable."
          },
          followUp: { zh: "追问陷阱：日志（Structured JSON Logs）里也必须注入 `traceId` 和 `spanId`，实现 Metrics 告警 → Trace 定位慢节点 → Logs 查具体堆栈的三支柱联动。", en: "Follow-up: Always inject `traceId`/`spanId` into structured logs to correlate Metrics → Traces → Logs." }
        },
        {
          id: "qa-i12-5", diff: "Senior",
          question: { zh: "如果线上发现某核心数据库虽然 CPU 只有 20%，但大量请求卡死在接口超时，常见除了锁等待外还有哪类资源耗尽？如何限流降级？", en: "DB CPU is only 20%, yet API requests are timing out across the board. What resource bottleneck is most likely, and how do you shed load?" },
          offerAnswer: {
            zh: "典型原因是**连接池耗尽（HikariCP / pgBouncer）或下游慢依赖把 Tomcat/工作线程池全部占满**（线程全部卡在 I/O 等待不耗 CPU）。治理手段：1) 用连接池等待队列耗时 + 活跃连接数监控第一时间告警；2) 配置 **Bulkhead 舱壁隔离**（限制每个下游的并发额度）与 **Load Shedding（自适应限流如 Little's Law / Vegas/Gradient 并发控制）**，当排队超过超时预算直接主动拒绝新请求返回 503，保住存量已进入请求顺利完成。",
            en: "Most likely **connection pool exhaustion** (HikariCP) or worker thread starvation waiting on a slow dependency (threads sleep on I/O, using 0% CPU). Defend with pool-wait metrics, per-dependency Bulkheads, and adaptive Load Shedding (shedding excess requests immediately via 503 when queue wait exceeds SLA)."
          },
          followUp: { zh: "追问陷阱：绝不能把数据库连接池无脑调大到 500（PostgreSQL 上下文切换与锁竞争反而会把性能打崩，一般单库活跃连接控制在核心数 2–4 倍并用 PgBouncer 池化）。", en: "Follow-up: Never crank DB pool size to 500—keep active PG connections near `2–4×CPU_cores` behind PgBouncer." }
        }
      ]
    }
  ],
  mcqs: [
    // i01: Java JVM & Virtual Threads
    {
      id: "qi01-1",
      moduleId: "i02",
      level: "foundational",
      tag: { zh: "Java · G1/ZGC", en: "Java · G1/ZGC" },
      question: {
        zh: "JDK 21+ 开启分代 ZGC (-XX:+UseZGC -XX:+ZGenerational) 时，为什么仍能实现亚毫秒级 STW 停顿？",
        en: "Why does Generational ZGC in JDK 21+ achieve sub-millisecond STW pauses regardless of heap size?"
      },
      options: {
        zh: ["完全禁用年轻代回收，只在内存耗尽时停顿", "采用着色指针 + 读屏障实现并发标记与并发重定位，STW 仅扫描 GC Roots", "把所有对象强制分配在堆外 DirectByteBuffer", "用引用计数替代可达性分析"],
        en: ["It disables young-gen collection entirely", "Colored pointers + load barriers enable concurrent marking and concurrent relocation; STW only scans GC Roots", "All objects are forced into off-heap DirectByteBuffer", "It replaces reachability tracing with reference counting"]
      },
      answer: 1,
      explanation: {
        zh: "ZGC 的着色指针在指针元数据位记录标记/重定位状态，配合读屏障自愈，使对象移动与并发业务线程同步进行。",
        en: "ZGC encodes mark/relocation state inside colored pointers and heals stale references via load barriers so compaction runs concurrently."
      }
    },
    {
      id: "qi01-2",
      moduleId: "i01",
      level: "core",
      tag: { zh: "Java · 虚拟线程", en: "Java · Virtual Threads" },
      question: {
        zh: "把 Spring MVC + JDBC 服务切到 Java 21 虚拟线程后，P99 反而飙升，最常见的原因是什么？",
        en: "After switching a Spring MVC + JDBC service to Java 21 Virtual Threads, P99 spikes. What is the most common cause?"
      },
      options: {
        zh: ["虚拟线程栈帧不能超过 64KB", "旧版 JDBC 驱动在 synchronized 块内执行 Socket I/O 导致 Pinning 钉住载体线程，且未限流打爆 HikariCP 连接池", "虚拟线程不支持 try-with-resources", "JIT 不会编译虚拟线程方法"],
        en: ["Virtual thread stacks are capped at 64KB", "Legacy JDBC drivers execute Socket I/O inside synchronized (pinning carrier threads in JDK 21) and unbounded concurrency exhausts HikariCP", "Virtual threads reject try-with-resources", "JIT never compiles virtual thread frames"]
      },
      answer: 1,
      explanation: {
        zh: "JDK 21 中进入 synchronized 后阻塞 I/O 会钉住平台载体线程；同时需用 Semaphore 控制下游 DB/HTTP 并发，并在 JDK 24+ 利用 JEP 491 解除 synchronized 钉住。",
        en: "Before JDK 24 (JEP 491), blocking inside synchronized pins the carrier OS thread; you also need Semaphore/bulkheads because DB pools stay fixed."
      }
    },
    {
      id: "qi01-3",
      moduleId: "i01",
      level: "advanced",
      tag: { zh: "Java · 不可变建模", en: "Java · Record & Sealed" },
      question: {
        zh: "在领域模型中使用 `public record Order(List<Item> items) {}` 时，哪项防御性实践最关键？",
        en: "When modeling domain entities with `public record Order(List<Item> items) {}`, which defensive practice is essential?"
      },
      options: {
        zh: ["在紧凑构造器中调用 `items = List.copyOf(items)` 实现不可变防御拷贝", "把 List 改成 Vector", "添加 @Synchronized 注解", "把 fields 全部改成 static"],
        en: ["Copy defensively in the compact constructor via `items = List.copyOf(items)`", "Replace List with Vector", "Annotate the record with @Synchronized", "Make fields static"]
      },
      answer: 0,
      explanation: {
        zh: "`record` 只提供字段引用的 shallow immutability，外部仍可修改传入的可变 List，必须在 compact constructor 做 `List.copyOf`。",
        en: "Records only provide shallow immutability for the reference itself; compact constructors should copy mutable collections with `List.copyOf`."
      }
    },
    // i02: Python GIL, Asyncio & FastAPI
    {
      id: "qi02-1",
      moduleId: "i03",
      level: "foundational",
      tag: { zh: "Python · Asyncio", en: "Python · Asyncio" },
      question: {
        zh: "FastAPI `async def` 路由中如果直接调用同步 `requests.get()` 或同步 `psycopg2`，会发生什么？",
        en: "What happens if an `async def` FastAPI endpoint calls synchronous `requests.get()` or `psycopg2` directly?"
      },
      options: {
        zh: ["Uvicorn 自动为其分配多进程", "阻塞当前 Worker 的唯一事件循环，导致该 Worker 上所有并发请求一起卡死", "Python 会自动转成 await", "仅影响该协程自身"],
        en: ["Uvicorn auto-spawns a process per request", "It blocks the entire single-threaded event loop of that worker, stalling all concurrent requests on it", "Python automatically converts it into an awaitable", "Only that coroutine slows down"]
      },
      answer: 1,
      explanation: {
        zh: "事件循环是单线程协作式调度；CPU 重计算或同步阻塞库必须使用异步驱动 (`httpx`/`asyncpg`) 或通过 `asyncio.to_thread()` / 进程池 offload。",
        en: "Asyncio runs cooperatively on one thread per worker; blocking I/O must move to async drivers (`httpx`/`asyncpg`) or `asyncio.to_thread()`."
      }
    },
    {
      id: "qi02-2",
      moduleId: "i03",
      level: "core",
      tag: { zh: "Python · GIL & Subinterpreters", en: "Python · GIL & 3.13" },
      question: {
        zh: "为什么 CPython 中用 `threading` 做纯 Python 数值计算比单线程还慢，而 NumPy 却能多线程加速？",
        en: "Why does CPU-bound pure Python with `threading` often run slower than single-threaded, whereas NumPy scales across threads?"
      },
      options: {
        zh: ["NumPy 在底层用 Java 编写", "纯 Python 字节码受 GIL 互斥与线程切换开销限制；NumPy C 扩展在密集计算前主动释放 GIL (`Py_BEGIN_ALLOW_THREADS`)", "threading 默认只用单核 affinity", "Python 解释器禁用了 AVX 指令"],
        en: ["NumPy runs on the JVM", "Pure Python bytecode contends on the GIL while NumPy C extensions explicitly release the GIL before native SIMD loops", "Python pins threads to CPU 0", "CPython disables SIMD unless multiprocessing is loaded"]
      },
      answer: 1,
      explanation: {
        zh: "C/Rust 扩展 (NumPy/PyTorch/Polars) 在不操作 Python 对象时释放 GIL；纯 Python 计算则需多进程 (`ProcessPoolExecutor`) 或 Python 3.13t Free-Threaded / Per-Interpreter GIL。",
        en: "Native extensions release the GIL during pure C computation; pure-Python CPU work needs `multiprocessing` or PEP 703/684 free-threading."
      }
    },
    {
      id: "qi02-3",
      moduleId: "i03",
      level: "advanced",
      tag: { zh: "Python · 内存泄漏", en: "Python · Memory Model" },
      question: {
        zh: "用 Python 处理大量长生命周期请求后 RSS 内存持续上涨但 `gc.collect()` 降不下来，最常见的原因组合是？",
        en: "Why might a Python service RSS keep climbing even after `gc.collect()` finds 0 collectable cycles?"
      },
      options: {
        zh: ["全局 dict/缓存未设上限 + `pymalloc` Arena 碎片未轻易还给 OS + C 扩展堆内存泄漏", "Python 不会回收整型 0–256", "async def 忘记 return None", "列表推导式不会释放"],
        en: ["Unbounded global dicts/LRU caches + pymalloc arena fragmentation retained by the allocator + C-extension leaks", "Small int interning [-5, 256] fills RAM", "Forgetting `return None` in async def", "List comprehensions never free items"]
      },
      answer: 0,
      explanation: {
        zh: "诊断需配合 `tracemalloc` 定位 Python 分配热点，并留意 glibc malloc (`MALLOC_ARENA_MAX`) 与 C 扩展未释放缓冲区。",
        en: "Use `tracemalloc` snapshots to spot live Python caches/closures, and check native C-extension allocations and glibc/pymalloc arena retention."
      }
    },
    // i03: Kotlin Coroutines & Structured Concurrency
    {
      id: "qi03-1",
      moduleId: "i04",
      level: "foundational",
      tag: { zh: "Kotlin · 协程取消", en: "Kotlin · Cancellation" },
      question: {
        zh: "在 Kotlin 协程 `suspend` 函数中写了 `try { work() } catch (e: Exception) { log(e) }` 会踩中什么经典坑？",
        en: "What classic bug happens when writing `try { work() } catch (e: Exception) { log(e) }` inside a Kotlin `suspend` function?"
      },
      options: {
        zh: ["编译器会报 Syntax Error", "会误吞 `CancellationException`，破坏结构化并发的父子取消传播", "会导致协程永久切换回 Main 线程", "会把协程变成 BlockingQueue"],
        en: ["It fails to compile", "It swallows `CancellationException`, breaking structured cancellation propagation up/down the coroutine tree", "It forces execution onto Main", "It converts suspend into Thread.sleep"]
      },
      answer: 1,
      explanation: {
        zh: "Kotlin 协程靠抛出 `CancellationException` 传播取消信号；捕获宽泛 `Exception` 时必须检查并重新抛出 `CancellationException` (或使用 `runCatching` 后处理)。",
        en: "Always rethrow `CancellationException` (or handle it before logging generic `Exception`) so parent cancellation propagates cleanly."
      }
    },
    {
      id: "qi03-2",
      moduleId: "i04",
      level: "core",
      tag: { zh: "Kotlin · SupervisorScope", en: "Kotlin · SupervisorScope" },
      question: {
        zh: "聚合首页 4 个下游卡片接口时，希望其中一个失败不要取消另外 3 个，应当使用哪个作用域？",
        en: "When aggregating 4 downstream cards and one failure must not cancel the other 3 siblings, which scope should you use?"
      },
      options: {
        zh: ["coroutineScope", "supervisorScope", "GlobalScope", "runBlocking"],
        en: ["coroutineScope", "supervisorScope", "GlobalScope", "runBlocking"]
      },
      answer: 1,
      explanation: {
        zh: "`coroutineScope` 下任意子协程异常会立即取消父与全部兄弟；`supervisorScope` 使用 `SupervisorJob` 隔离兄弟间故障。",
        en: "`supervisorScope` isolates sibling failures instead of cancelling the whole fan-out as `coroutineScope` does."
      }
    },
    {
      id: "qi03-3",
      moduleId: "i04",
      level: "advanced",
      tag: { zh: "Kotlin · Dispatchers", en: "Kotlin · Dispatchers" },
      question: {
        zh: "高并发 Ktor/Spring WebFlux 协程服务调用阻塞式 JDBC 时，为什么推荐 `Dispatchers.IO.limitedParallelism(32)` 而非直接切到 `Dispatchers.Default`？",
        en: "Why prefer `Dispatchers.IO.limitedParallelism(32)` over `Dispatchers.Default` for blocking JDBC calls in a Kotlin service?"
      },
      options: {
        zh: ["Default 线程池按 CPU 核数Sizing，阻塞 JDBC 会饿死 CPU 计算协程；IO.limitedParallelism(32) 复用共享 IO 池并建立舱壁并发上限，避免打爆连接池", "Default 不支持 suspend", "IO.limitedParallelism(32) 会自动把 SQL 转成异步协议", "Kotlin 禁止在 Default 中 try/catch"],
        en: ["`Default` is CPU-core-sized so blocking JDBC starves CPU coroutines; `IO.limitedParallelism(32)` provides a bounded bulkhead sharing the elastic IO pool", "Default forbids suspend calls", "It converts blocking SQL into R2DBC", "Default disallows try/catch"]
      },
      answer: 0,
      explanation: {
        zh: "`Dispatchers.IO.limitedParallelism(k)` 在底层共享 IO 弹性线程池的同时限制同时阻塞的协程数量，是优雅的舱壁隔离手段。",
        en: "`IO.limitedParallelism(k)` caps concurrent blocking work (matching your HikariCP pool size) without allocating dedicated OS threads or starving `Default`."
      }
    },
    // i04: Trees, Tries & Graphs
    {
      id: "qi04-1",
      moduleId: "i06",
      level: "foundational",
      tag: { zh: "DSA · 树与最近公共祖先", en: "DSA · Trees & LCA" },
      question: {
        zh: "求解二叉搜索树 (BST) 中两个节点的最近公共祖先 (LCA) 与普通二叉树相比，时间复杂度和利用的性质有何区别？",
        en: "How does finding the LCA in a BST differ from a general binary tree?"
      },
      options: {
        zh: ["BST 需要排序数组转成 O(n log n)", "BST 可利用 `p, q` 与 `root.val` 的大小关系沿单路径下行，仅 O(h) 时间、O(1) 迭代空间；普通二叉树需 O(n) 后序遍历", "两者都必须建立父指针哈希表", "BST 只适用于完全二叉树"],
        en: ["BST requires O(n log n) sorting", "BST follows a single root-to-LCA path comparing values in O(h) time and O(1) iterative space; general binary tree takes O(n) post-order", "Both require a parent HashMap", "BST only works if balanced"]
      },
      answer: 1,
      explanation: {
        zh: "当 `p` 和 `q` 分别位于 `root` 两侧（或其中之一等于 `root`）时，当前节点即为 BST 的 LCA。",
        en: "In a BST, the split point where `p` and `q` go to opposite sides (or match `cur`) is immediately the LCA in O(h) time."
      }
    },
    {
      id: "qi04-2",
      moduleId: "i06",
      level: "core",
      tag: { zh: "DSA · 拓扑排序", en: "DSA · Topological Sort" },
      question: {
        zh: "用 Kahn 算法（BFS + 入度表）检测有向图是否存在环时，判断成环的充要条件是什么？",
        en: "When using Kahn's algorithm (BFS + in-degree) to detect cycles in a directed graph, what condition indicates a cycle?"
      },
      options: {
        zh: ["任意节点出度为 0", "BFS 结束后，已弹出处理的节点数 `< V`（总顶点数）", "入度数组存在大于 1 的元素", "图的边数 `E >= V`"],
        en: ["Any node has out-degree 0", "After the queue empties, `processedCount < V` (not all vertices reached in-degree 0)", "Some initial in-degree > 1", "Edge count `E >= V`"]
      },
      answer: 1,
      explanation: {
        zh: "有向环中的每个节点入度永远 `>= 1`，因此无法进入队列；若最终出队节点数少于总顶点数 `V`，说明图中必存在至少一个有向环。",
        en: "Vertices inside a cycle never reach in-degree 0, so `processedCount < V` at completion proves a cycle exists."
      }
    },
    {
      id: "qi04-3",
      moduleId: "i06",
      level: "advanced",
      tag: { zh: "DSA · 最短路 / 并查集", en: "DSA · Shortest Path / DSU" },
      question: {
        zh: "已知图中所有边权只有 `0` 和 `1` 两种，求单源最短路的最优时间复杂度方案是？",
        en: "When all edge weights in a graph are only `0` or `1`, what is the asymptotically fastest single-source shortest path algorithm?"
      },
      options: {
        zh: ["0-1 BFS（双端队列 Deque，边权 0 放队首、边权 1 放队尾），复杂度 O(V + E)", "标准 Dijkstra（优先队列），复杂度 O(E log V)", "Bellman-Ford O(VE)", "Floyd-Warshall O(V^3)"],
        en: ["0-1 BFS using a deque (push front for weight 0, back for weight 1) in O(V + E)", "Heap Dijkstra in O(E log V)", "Bellman-Ford in O(VE)", "Floyd-Warshall in O(V^3)"]
      },
      answer: 0,
      explanation: {
        zh: "双端队列在任何时刻最多包含两种距离层（`d` 和 `d+1`），保证单调出队的同时省去堆的 `log V` 因子。",
        en: "A deque maintains monotonicity across distance levels `d` and `d+1` without heap log factors, achieving linear `O(V + E)`."
      }
    },
    // i05: Sliding Window, Monotonic Structures & DP
    {
      id: "qi05-1",
      moduleId: "i05",
      level: "foundational",
      tag: { zh: "DSA · 滑动窗口前提", en: "DSA · Sliding Window" },
      question: {
        zh: "求「和等于 `k` 的最短/最长子数组」时，为什么数组含负数不能使用双指针滑动窗口，必须退回前缀和 + 哈希表？",
        en: "Why does two-pointer Sliding Window fail for 'subarray sum equals k' when elements can be negative?"
      },
      options: {
        zh: ["哈希表空间更小", "存在负数破坏了窗口扩张/收缩的单调性（扩大右边界和不一定增大，缩小左边界和不一定减小）", "双指针只支持排序数组", "前缀和不能处理正整数"],
        en: ["HashMap takes less memory", "Negative values break monotonicity: expanding right might shrink sum and shrinking left might raise sum", "Two pointers require sorted arrays", "Prefix sums only work on positive numbers"]
      },
      answer: 1,
      explanation: {
        zh: "双指针滑动窗口的正确性完全依赖指标随窗口扩大单调变化；含负数时应使用 `prefixSum - k` 查哈希表 O(n)。",
        en: "Sliding window relies on monotonic window validity; negative values break that invariant, requiring `prefixSum - k` in a hash map."
      }
    },
    {
      id: "qi05-2",
      moduleId: "i05",
      level: "core",
      tag: { zh: "DSA · 单调栈", en: "DSA · Monotonic Stack" },
      question: {
        zh: "使用单调递减栈求解「柱状图最大矩形 / 下一个更大元素」时，为什么每个元素均摊复杂度是 O(1)？",
        en: "Why is the amortized cost per element O(1) in a monotonic stack solution?"
      },
      options: {
        zh: ["因为数组提前排序了", "每个元素最多入栈一次、出栈一次，总操作次数严格 `<= 2n`", "栈内元素不超过 log n 个", "每次都只扫描前 10 个元素"],
        en: ["Because the array is presorted", "Each index is pushed at most once and popped at most once (`<= 2n` stack ops total)", "Stack height never exceeds log n", "It scans only 10 neighbors"]
      },
      answer: 1,
      explanation: {
        zh: "虽然 `for` 循环内部嵌套了 `while` 弹栈，但整体视角下 `n` 个元素各进出栈一次，均摊 O(n)。",
        en: "Despite the inner `while` loop, every index enters and leaves the stack at most once, bounding total work to O(n)."
      }
    },
    {
      id: "qi05-3",
      moduleId: "i07",
      level: "advanced",
      tag: { zh: "DSA · 背包 DP 遍历序", en: "DSA · Knapsack Order" },
      question: {
        zh: "一维滚动数组 DP 中，「0-1 背包」与「完全背包」对内层容量 `c` 的遍历方向有何区别？",
        en: "In 1D space-optimized Knapsack DP, how does inner capacity traversal order differ between 0-1 and Unbounded Knapsack?"
      },
      options: {
        zh: ["0-1 背包正序，完全背包倒序", "0-1 背包倒序（`W` 到 `w_i`）防止同一物品重复选中；完全背包正序（`w_i` 到 `W`）允许重复选", "两者都必须正序", "两者都必须倒序"],
        en: ["0-1 forward, Unbounded reverse", "0-1 traverses reverse (`W` down to `w_i`) to use previous row state; Unbounded traverses forward (`w_i` to `W`) to allow reuse", "Both must be forward", "Both must be reverse"]
      },
      answer: 1,
      explanation: {
        zh: "若完全背包求的是「组合数」（如零钱兑换 II，不计顺序），则外层物品、内层容量正序；若求「排列数」（如爬楼梯步长顺序不同算不同方案），则外层容量、内层物品。",
        en: "Reverse iteration preserves `dp[c - w]` from the prior item; forward iteration updates `dp[c]` using already-updated smaller capacities."
      }
    },
    // i06: Practical Engineering Coding (J1-J5 + Cache)
    {
      id: "qi06-1",
      moduleId: "i07",
      level: "foundational",
      tag: { zh: "Coding · LRU", en: "Coding · LRU" },
      question: {
        zh: "手写并发/线程安全不及格点排查：O(1) LRU Cache 为什么必须用「哈希表 + 双向链表」而不是单链表？",
        en: "Why does an O(1) LRU Cache require a Doubly Linked List rather than a Singly Linked List alongside a HashMap?"
      },
      options: {
        zh: ["单链表不支持头插", "命中缓存或淘汰时需要将任意中间节点 `node` 摘除并移到表头，单链表找不到 `node.prev` 需要 O(n) 遍历", "双向链表占内存更少", "HashMap 不支持删除"],
        en: ["Singly linked lists cannot insert at head", "Moving/deleting an arbitrary accessed node requires `node.prev` in O(1); a singly linked list takes O(n) to locate `prev`", "Doubly linked lists use less RAM", "HashMap lacks delete"]
      },
      answer: 1,
      explanation: {
        zh: "利用 Dummy Head 与 Dummy Tail 哨兵节点配合 `prev/next` 指针，可把所有移动、插入、删除边界逻辑统一且杜绝空指针分支。",
        en: "Using sentinel `head`/`tail` nodes plus `prev`/`next` eliminates null-edge branches and makes detach/insert strictly O(1)."
      }
    },
    {
      id: "qi06-2",
      moduleId: "i07",
      level: "core",
      tag: { zh: "Coding · RRF 融合", en: "Coding · RRF Fusion" },
      question: {
        zh: "按面试实战规范实现多路检索 RRF (Reciprocal Rank Fusion) 时，同一篇文档在同一路检索结果中出现多次该如何处理？",
        en: "When implementing Reciprocal Rank Fusion (RRF) across retrievers, how should duplicate doc IDs within a single ranking list be handled?"
      },
      options: {
        zh: ["全部累加使高权重文档分数翻倍", "按单路内部首次出现去重 (`dict.fromkeys`)，只计取其最高排名贡献，避免同一路刷分", "只保留最后一次出现", "直接报错退出"],
        en: ["Sum all duplicate entries", "Deduplicate each retriever's ranking preserving first occurrence (`dict.fromkeys`) so one list cannot double-count a doc", "Keep only the last occurrence", "Throw an error"]
      },
      answer: 1,
      explanation: {
        zh: "KB 规范明确要求：每条检索序列须先保序去重，且 `rank` 从 1 开始按 `1 / (smooth + rank)` 计分（常用 `smooth=60`）。",
        en: "Per KB coding rules, preserve-order deduplicate each ranking first, then accumulate `1 / (smooth + rank)` starting at 1-based rank."
      }
    },
    {
      id: "qi06-3",
      moduleId: "i07",
      level: "advanced",
      tag: { zh: "Coding · 重试与幂等", en: "Coding · Retry & Idempotency" },
      question: {
        zh: "在写带指数退避的重试工具函数 `retryWithBackoff` 时，关于 Jitter 和非幂等写接口的正确做法是？",
        en: "When writing `retryWithBackoff`, what are the mandatory production safeguards for jitter and mutating endpoints?"
      },
      options: {
        zh: ["对 400 Bad Request 也固定间隔重试 10 次", "加入 Full/Equal Jitter 防止惊群效应；只重试网络超时/429/5xx 等可恢复异常；写接口须携带 `Idempotency-Key` 并设总时间预算", "不限制最大等待时间直到成功", "在 catch 里吞掉原始异常堆栈"],
        en: ["Retry 400 Bad Request 10 times with fixed sleep", "Add Jitter to avoid thundering herds; retry only transient 429/5xx/timeouts; require `Idempotency-Key` for writes and enforce max total deadline", "Wait infinitely without deadline", "Swallow root exception cause"]
      },
      answer: 1,
      explanation: {
        zh: "盲目重试 4xx 只会放大无效流量；无 Jitter 的指数退避会让全集群客户端在同一毫秒再次对齐雪崩。",
        en: "Retrying non-transient 4xx amplifies load, while un-jittered backoff causes synchronized retry waves across clients."
      }
    },
    // i07: Kubernetes Architecture, Probes & Autoscaling
    {
      id: "qi07-1",
      moduleId: "i11",
      level: "foundational",
      tag: { zh: "Cloud · K8s 探针", en: "Cloud · K8s Probes" },
      question: {
        zh: "如果一个 Java 微服务因为下游 Redis 短暂不可用而在 `LivenessProbe` 中返回 500，会产生什么灾难后果？",
        en: "What catastrophic outcome occurs if a microservice's `LivenessProbe` returns 500 when downstream Redis is temporarily unreachable?"
      },
      options: {
        zh: ["K8s 仅把该 Pod 暂时摘除流量等待恢复", "Kubelet 误判进程死锁并反复 Kill + CrashLoopBackOff 重启所有健康进程，使故障扩大成全站雪崩", "HPA 会自动把副本数降到 0", "Service 会直接切换成 Headless"],
        en: ["K8s simply pauses traffic gently", "Kubelet kills and restarts every Pod into CrashLoopBackOff even though the root fault is external Redis", "HPA scales replicas to 0", "K8s turns the Service into Headless"]
      },
      answer: 1,
      explanation: {
        zh: "`ReadinessProbe` 负责决定是否接收流量，可以检查强依赖；`LivenessProbe` 只应检测进程自身是否陷入不可恢复僵死，绝不耦合外部组件。",
        en: "Liveness checks process health (never external DB/Redis); Readiness removes a Pod from Service Endpoints until dependencies recover."
      }
    },
    {
      id: "qi07-2",
      moduleId: "i11",
      level: "core",
      tag: { zh: "Cloud · 优雅停机", en: "Cloud · Graceful Shutdown" },
      question: {
        zh: "K8s 滚动更新发布新版本时偶发 502 Bad Gateway，通常是哪一段异步时序竞争导致的？",
        en: "During K8s rolling updates, why do intermittent 502 Bad Gateway errors occur unless mitigated?"
      },
      options: {
        zh: ["Container 启动太快", "`SIGTERM` 发给应用与 `kube-proxy`/Ingress 从 Endpoints 摘除该 Pod 是并行的；应用若立即关闭监听端口，未同步完规则的节点仍会把新请求打过来", "ConfigMap 未加密", "coredns 默认 TTL 为 1 小时"],
        en: ["Pod starts too quickly", "`SIGTERM` reaches the app concurrently with Endpoint removal across nodes; closing the listening socket immediately causes in-flight/stale-routed traffic to get Connection Refused / 502", "ConfigMap lacks encryption", "CoreDNS TTL is 1 hour"]
      },
      answer: 1,
      explanation: {
        zh: "标准解法是添加 `preStop: sleep 5-10s` 让应用保持端口放行等待 Endpoints 传播完毕，同时 Readiness 立即翻红且应用捕获 SIGTERM 排空存量请求，并确保 `terminationGracePeriodSeconds` 大于两阶段总和。",
        en: "Pair `preStop: sleep 5-10` with failing readiness first and draining in-flight connections inside `terminationGracePeriodSeconds`."
      }
    },
    {
      id: "qi07-3",
      moduleId: "i11",
      level: "advanced",
      tag: { zh: "Cloud · CPU Throttling", en: "Cloud · CFS Throttling" },
      question: {
        zh: "为什么很多高延迟敏感的 Go/Java K8s 服务在平均 CPU 使用率只有 35% 时出现周期性 P99 尖刺（100ms 倍数）？",
        en: "Why do latency-sensitive K8s services exhibit periodic 100ms P99 spikes even when average CPU usage is only 35%?"
      },
      options: {
        zh: ["OOMKiller 每次暂停进程 100ms", "多核 Burst 在 100ms CFS Quota 周期的前几毫秒用完配额，导致线程被内核 CFS Throttled 冻结直到下个 100ms 周期重置", "Linux TCP 拥塞窗口固定 100ms", "DNS UDP 包固定延时 100ms"],
        en: ["OOMKiller pauses for 100ms", "Multi-threaded bursts exhaust the 100ms Linux CFS CPU quota in a few milliseconds, throttling threads until the next 100ms period", "TCP cwnd waits 100ms", "CoreDNS delays 100ms"]
      },
      answer: 1,
      explanation: {
        zh: "典型案例是 JVM GC 或并发协程瞬时打满多个核数。在 K8s 中设置 CPU `requests` 保障调度，而对 CPU `limits` 需谨慎评估（许多团队对非干扰服务不设 CPU limits 或调大 CFS quota）。",
        en: "Multi-core bursts (e.g., GC/JIT) burn the 100ms CFS quota early and suffer `nr_throttled` stalls; keep memory limits strict while evaluating CPU limits carefully."
      }
    },
    // i08: AWS EKS, IAM, VPC & Observability
    {
      id: "qi08-1",
      moduleId: "i11",
      level: "foundational",
      tag: { zh: "AWS · IRSA / Pod Identity", en: "AWS · IRSA & Least Privilege" },
      question: {
        zh: "在 AWS EKS 上让特定微服务的 Pod 访问 S3/DynamoDB 时，安全最佳实践是？",
        en: "What is the AWS EKS security best practice for granting a microservice Pod access to S3 or DynamoDB?"
      },
      options: {
        zh: ["把 IAM AccessKey/SecretKey 写死在 Deployment YAML", "直接把 S3 FullAccess 挂到 EC2 Worker Node IAM Role 上让全节点共享", "使用 IRSA (IAM Roles for Service Accounts) 或 EKS Pod Identity，把最小权限 IAM Role 绑定到特定 Namespace 的 ServiceAccount", "在节点上以 root 启动 AWS CLI 代理"],
        en: ["Hardcode IAM keys in Deployment env vars", "Attach admin policy to the shared EC2 Node IAM Role", "Bind a least-privilege IAM Role per microservice ServiceAccount using IRSA or EKS Pod Identity", "Run an unauthenticated metadata proxy"]
      },
      answer: 2,
      explanation: {
        zh: "挂在 Node Role 上会让同一节点的所有 Pod 越权继承；IRSA / Pod Identity 通过短期 OIDC Token 按 ServiceAccount 精确隔离权限。",
        en: "Node-level roles violate least privilege across co-located pods; IRSA / Pod Identity issues short-lived STS credentials scoped per ServiceAccount."
      }
    },
    {
      id: "qi08-2",
      moduleId: "i11",
      level: "core",
      tag: { zh: "AWS · VPC & 成本", en: "AWS · NAT vs VPC Endpoint" },
      question: {
        zh: "某 EKS 数据管道频繁读写 S3 后，AWS 账单出现巨额 NAT Gateway Data Processing 费用且吞吐受限，最直接的优化方案是？",
        en: "An EKS pipeline reads/writes heavy S3 payloads and incurs huge NAT Gateway traffic charges. What is the cleanest architectural fix?"
      },
      options: {
        zh: ["把所有 Pod 迁到公有子网分配公网 IP", "创建免费的 S3 Gateway VPC Endpoint 并绑定私有子网路由表，让流量走 AWS 内部骨干直达 S3", "把 S3 换成 EFS", "调大 NAT 实例规格"],
        en: ["Move all Pods into public subnets", "Add a free S3 Gateway VPC Endpoint to the private subnet route tables so traffic bypasses NAT Gateway over AWS backbone", "Migrate S3 to EFS", "Upsize NAT instances"]
      },
      answer: 1,
      explanation: {
        zh: "S3 和 DynamoDB 的 Gateway VPC Endpoint **零小时费且零流量费**，能瞬间砍掉公网/NAT 中转费用并降低跨网延迟。",
        en: "S3 and DynamoDB Gateway Endpoints have zero hourly/per-GB surcharge and route privately within AWS."
      }
    },
    {
      id: "qi08-3",
      moduleId: "i12",
      level: "advanced",
      tag: { zh: "Cloud · OpenTelemetry", en: "Cloud · OTel Tail Sampling" },
      question: {
        zh: "微服务每天产生 500 亿条 Trace，直接 Head Sampling (1%) 会漏掉大量慢请求与报错，应如何用 OpenTelemetry Collector 解决？",
        en: "Head Sampling at 1% drops rare errors and P99 outliers. How does OpenTelemetry solve this at scale?"
      },
      options: {
        zh: ["把全量 Trace 存进 PostgreSQL 定时清理", "在 Collector 网关层使用 TraceID-aware 负载均衡 + Tail-Based Sampling：缓冲完整 Trace 后，对 5xx 错误与高延迟全量保留，正常请求按 1% 采样", "只在客户端报错时才开启 span", "关闭所有 span 只留 metrics"],
        en: ["Store 100% of spans in PostgreSQL", "Route spans by TraceID to stateful OTel Collectors running Tail-Based Sampling: keep 100% of error & slow traces, sample healthy ones at 1%", "Log spans only on client crashes", "Drop tracing entirely"]
      },
      answer: 1,
      explanation: {
        zh: "Tail Sampling 必须保证同一 `trace_id` 的所有跨服务 Span 路由到同一 Collector 实例才能拼装评估；搭配 Prometheus Exemplars 可实现监控曲线直接下钻 Trace。",
        en: "Tail sampling hashes `trace_id` to consistent Collector nodes, evaluates complete trace latency/errors, and cuts storage cost while capturing 100% of failures."
      }
    },
    // i09: PostgreSQL vs MySQL, MVCC & Online Migration
    {
      id: "qi09-1",
      moduleId: "i08",
      level: "foundational",
      tag: { zh: "DB · MySQL InnoDB", en: "DB · MySQL InnoDB" },
      question: {
        zh: "为什么 MySQL InnoDB 在默认 `REPEATABLE READ` 下能基本防止幻读，甚至在哪些情况下仍可能出现「伪幻读」？",
        en: "How does MySQL InnoDB mitigate phantom reads under `REPEATABLE READ`, and when can a subtle phantom anomaly still surface?"
      },
      options: {
        zh: ["因为 MySQL 默认串行化所有事务", "普通 `SELECT` 靠 MVCC ReadView（只生成一次），当前读靠 Next-Key Lock（Record + Gap Lock）；但若事务先快照读，再执行了 `UPDATE` 把另一并发事务刚提交的行改成自己可见（更新了 `trx_id`），后续快照读就能看到这行", "靠表级锁", "靠 B+Tree 叶子节点压缩"],
        en: ["MySQL serializes all transactions", "Snapshot SELECT uses the initial MVCC ReadView and locking reads use Next-Key Locks; however, if a tx runs a snapshot SELECT then executes an UPDATE that overwrites a newly committed row (`trx_id = self`), a later SELECT sees it", "Via table locks", "Via B+Tree prefix compression"]
      },
      answer: 1,
      explanation: {
        zh: "Next-Key Lock 锁住索引记录与间隙阻挡并发插入；更新时把 `DB_TRX_ID` 改写为当前事务 ID 是 MySQL 经典高频底层考题。",
        en: "Next-Key Locks block gap inserts on locking reads, while an in-transaction `UPDATE` stamping `DB_TRX_ID` makes an invisible row match the transaction's own snapshot."
      }
    },
    {
      id: "qi09-2",
      moduleId: "i08",
      level: "core",
      tag: { zh: "DB · PostgreSQL 线上迁移", en: "DB · PG Zero-Downtime DDL" },
      question: {
        zh: "按 KB PostgreSQL 迁移规范，向千万级大表添加带索引的外键/唯一索引列且不能锁死读写流量的正确步骤是？",
        en: "Per PG zero-downtime migration best practices, how do you safely add an index or constraint on a tens-of-millions-row table?"
      },
      options: {
        zh: ["直接在一个大事务中运行 `CREATE INDEX` 和 `ADD CONSTRAINT`", "先设 `SET lock_timeout = '2s'`；使用事务外的 `CREATE INDEX CONCURRENTLY`；约束使用 `CHECK (...) NOT VALID` 后再分步 `VALIDATE CONSTRAINT`（仅拿 ShareUpdateExclusiveLock 不阻塞读写）", "停机 2 小时锁表迁移", "用 TRUNCATE 重建表"],
        en: ["Run `CREATE INDEX` inside a single huge transaction", "Set `lock_timeout`; run `CREATE INDEX CONCURRENTLY` outside any tx block; add constraints as `NOT VALID` followed by `VALIDATE CONSTRAINT`", "Schedule a 2-hour downtime lock", "TRUNCATE and reload"]
      },
      answer: 1,
      explanation: {
        zh: "普通 `CREATE INDEX` 持有 ShareLock 阻塞所有写操作；`NOT VALID` + `VALIDATE CONSTRAINT` 避免长持重锁排队堵死全库连接池。",
        en: "Setting `lock_timeout` prevents AccessExclusive lock queues from stalling queries; `CONCURRENTLY` and `NOT VALID` keep production reads/writes flowing."
      }
    },
    {
      id: "qi09-3",
      moduleId: "i08",
      level: "advanced",
      tag: { zh: "DB · PostgreSQL MVCC & Write Skew", en: "DB · PG Vacuum & SSI" },
      question: {
        zh: "PostgreSQL 与 MySQL InnoDB 在 MVCC 底层实现上有何本质差异，导致 PG 需要高度关注 `autovacuum` 与 `XID Wraparound`？",
        en: "What architectural difference in PostgreSQL MVCC makes `autovacuum` and XID wraparound critical operational concerns compared to MySQL InnoDB?"
      },
      options: {
        zh: ["MySQL 把历史版本放在 Undo Log 原地覆盖更新，PG 每次 UPDATE 都会在 Heap 写入新元组 (Append-only tuple)，旧死元组靠 `VACUUM` 回收且需定期冻结事务 ID", "PG 没有索引", "MySQL 不支持事务回滚", "PG 只存在内存里"],
        en: ["InnoDB modifies rows in place and writes history to Undo Log, whereas PG writes new tuple versions in the Heap (`UPDATE = DELETE + INSERT`), leaving dead tuples for `VACUUM` and requiring XID freezing", "PG lacks indexes", "MySQL lacks rollback", "PG is memory-only"]
      },
      answer: 0,
      explanation: {
        zh: "此外 PG 的 `REPEATABLE READ` (Snapshot Isolation) 不会报 Write Skew 错（两个医生同时看有 2 人值班而同时请假），需要升到 `SERIALIZABLE` (SSI) 或显式 `SELECT ... FOR UPDATE`。",
        en: "PG's in-heap versioning demands healthy `autovacuum` to avoid table bloat and XID wraparound; Snapshot Isolation also permits Write Skew unless using `SERIALIZABLE` (SSI) or row locks."
      }
    },
    // i10: Redis Architecture & Caching Failure Modes
    {
      id: "qi10-1",
      moduleId: "i08",
      level: "foundational",
      tag: { zh: "Redis · 缓存三剑客", en: "Redis · Cache Failure Modes" },
      question: {
        zh: "黑客持续用不存在的 `user_id = -999` 刷接口，缓存 miss 后全部打穿到 DB，属于哪种故障及对应解法？",
        en: "An attacker floods requests with nonexistent `user_id = -999`, missing Redis and hammering the DB. Name the pattern and primary fixes."
      },
      options: {
        zh: ["缓存雪崩 (Avalanche) -> 加随机 TTL", "缓存穿透 (Cache Penetration) -> 接口校验 + 布隆过滤器 (Bloom Filter) + 缓存短 TTL 空值 (`NULL`)", "缓存击穿 (Breakdown) -> 互斥锁重建", "热 Key 倾斜 -> 本地 L1 缓存"],
        en: ["Cache Avalanche -> jittered TTLs", "Cache Penetration -> input validation + Bloom Filter + short-TTL null/empty caching", "Cache Breakdown -> singleflight mutex", "Hot Key -> local L1 cache"]
      },
      answer: 1,
      explanation: {
        zh: "区分清晰：穿透 = **数据根本不存在**；击穿 = **单个热点 Key 过期瞬间**；雪崩 = **大批 Key 同时过期或 Redis 整体宕机**。",
        en: "Penetration = nonexistent keys; Breakdown = single hot key expiration; Avalanche = mass simultaneous expiry or cluster failure."
      }
    },
    {
      id: "qi10-2",
      moduleId: "i09",
      level: "core",
      tag: { zh: "Redis · 缓存一致性", en: "Redis · Cache-DB Consistency" },
      question: {
        zh: "为什么 Cache-Aside 模式在更新数据时通常选择「先更新数据库，再删除缓存（Cache Aside Delete）」而不是「先更新缓存再更库」？",
        en: "In Cache-Aside, why do we usually update the DB first and **delete** the cache key rather than updating the cache value directly?"
      },
      options: {
        zh: ["Redis 不支持 SET 覆盖写", "并发两个写请求如果改缓存与改库顺序交叉，更易产生长期脏写覆盖；且删除是惰性计算，避免冷数据频繁写缓存浪费带宽；极端并发可配 Canal/Outbox 订阅 Binlog 重删", "删除比写入耗时多 10 倍", "数据库不允许修改缓存"],
        en: ["Redis cannot overwrite keys", "Two concurrent writes updating cache + DB can interleave into persistent stale data; deleting is lazy, avoids computing unused values, and pairs cleanly with CDC/Binlog deletion retries", "Delete is 10x slower", "DBs block cache writes"]
      },
      answer: 1,
      explanation: {
        zh: "对极强一致性要求还需补充延迟双删或订阅 DB Binlog / Outbox 异步重试删除，同时通过消息有序性保证最终一致。",
        en: "For strict edge races (read miss overlaps slow DB commit), pair DB-first + delete with CDC/Binlog async retry deletion."
      }
    },
    {
      id: "qi10-3",
      moduleId: "i09",
      level: "advanced",
      tag: { zh: "Redis · 持久化与集群", en: "Redis · Persistence & Cluster" },
      question: {
        zh: "为什么在 Redis 集群中用 `KEYS *` 是致命反模式，以及 `fork()` 做 RDB/AOF Rewrite 时为什么可能导致毫秒甚至秒级阻塞？",
        en: "Why is `KEYS *` banned in production Redis, and why can `BGSAVE` / `AOF rewrite` `fork()` stall Redis?"
      },
      options: {
        zh: ["`KEYS *` O(N) 阻塞单线程主事件循环（应改用游标 `SCAN`）；`fork()` 需拷贝页表且触发 Copy-on-Write，写放大越大内存消耗与阻塞越高，应关闭 THP (Transparent Huge Pages)", "Redis 主线程是多核并发扫 Key", "RDB 文件必须比 RAM 大 10 倍", "SCAN 会自动删除过期 Key"],
        en: ["`KEYS *` blocks the single-threaded event loop in O(N) (use `SCAN`); `fork()` copies page tables and triggers Copy-on-Write page faults during heavy writes (disable Linux THP)", "Redis scans keys on 64 worker threads", "RDB is 10x larger than RAM", "SCAN deletes keys automatically"]
      },
      answer: 0,
      explanation: {
        zh: "此外 Redlock 在遭遇进程长 GC STW 暂停时仍存在锁超时失效风险，分布式锁须依赖存储层单调递增 Fencing Token 做最终校验。",
        en: "Also remember Redlock/Redis distributed locks still require storage-side **Fencing Tokens** to guard against client GC/network pauses."
      }
    },
    // i11: Kafka Event Streaming & Outbox
    {
      id: "qi11-1",
      moduleId: "i10",
      level: "foundational",
      tag: { zh: "Kafka · 分区与顺序", en: "Kafka · Ordering & Partition" },
      question: {
        zh: "如何保证同一笔订单的 `Created → Paid → Shipped` 事件在 Kafka 中严格按顺序被下游消费？",
        en: "How do you guarantee `Created → Paid → Shipped` events for the same order are processed in strict order in Kafka?"
      },
      options: {
        zh: ["把 Topic 分区数设成 100 并轮询发送", "使用 `order_id` 作为 Producer Message Key 路由到同一 Partition，并开启 Producer `enable.idempotence=true` 与单线程/同 Key 顺序消费", "让 Consumer Group 启动多于分区数的消费者并发抢读", "关闭 ACK 提升速度"],
        en: ["Use 100 partitions with round-robin routing", "Key messages by `order_id` so all events for that order land in one Partition, enable Producer idempotence, and process sequentially per partition/key", "Spawn more consumers than partitions", "Set acks=0"]
      },
      answer: 1,
      explanation: {
        zh: "Kafka 只保证 **单 Partition 内** 严格有序；同 Key 路由到同分区 + `enable.idempotence=true`（约束 `max.in.flight.requests.per.connection <= 5` 不乱序） + 消费者按分区串行或内部 Key 分片处理。",
        en: "Kafka only guarantees ordering **within a partition**; pair `key=order_id` with idempotent producer (`acks=all`) and sequential per-partition/key consumption."
      }
    },
    {
      id: "qi11-2",
      moduleId: "i10",
      level: "core",
      tag: { zh: "Kafka · Transactional Outbox", en: "Kafka · Outbox Pattern" },
      question: {
        zh: "订单服务在同一接口中「写 DB 成功但发 Kafka 失败」或「发 Kafka 成功但 DB 事务回滚」，标准架构级根治方案是什么？",
        en: "How do you eliminate dual-write inconsistency when a service updates its database AND publishes a Kafka event?"
      },
      options: {
        zh: ["把 Kafka 发送包在 try/catch 里，失败写一条本地日志", "使用 Transactional Outbox Pattern：在同一本地 DB 事务内写入业务表和 `outbox_events` 表，由 Debezium CDC 监听 WAL/Binlog 可靠投递 Kafka，消费者做幂等去重", "用两阶段提交 2PC 强锁 PostgreSQL 与 Kafka", "先发 Kafka 再开 DB 事务"],
        en: ["Log Kafka errors inside catch and continue", "Transactional Outbox Pattern: write domain row + `outbox_events` row atomically in the same local DB transaction, then relay via Debezium CDC / poller to Kafka with idempotent consumers", "Use distributed 2PC across PG and Kafka", "Publish to Kafka before opening the DB tx"]
      },
      answer: 1,
      explanation: {
        zh: "本地事务保证业务变更与待发事件要么同生要么同灭，Debezium 读取 WAL (PG Logical Decoding / MySQL Binlog) 提供 At-Least-Once 投递，消费端以 `event_id` 幂等即可达成实际 Exactly-Once 业务效果。",
        en: "Local ACID guarantees atomic recording of state + event, CDC guarantees at-least-once relay, and idempotent consumers give effectively-once processing."
      }
    },
    {
      id: "qi11-3",
      moduleId: "i10",
      level: "advanced",
      tag: { zh: "Kafka · Rebalance & 毒丸消息", en: "Kafka · Rebalance & DLQ" },
      question: {
        zh: "Consumer 遇到单条格式损坏的「毒丸消息 (Poison Pill)」反复反序列化报错，以及 Rebalance 频繁卡顿消费，如何治本？",
        en: "How should a Kafka consumer team cure both Poison Pill retry loops and Stop-the-World Rebalance storms?"
      },
      options: {
        zh: ["毒丸消息设置有限次重试 Topic (Retry Topic) 后打入 DLQ 死信队列隔离；使用 CooperativeStickyAssignor 协作增量重平衡 + Static Membership (`group.instance.id`)", "无限循环原地 retry 直到修完代码", "把 `max.poll.interval.ms` 设成 1 秒", "直接删除 Partition"],
        en: ["Route malformed/poison messages via bounded Retry Topics to a Dead-Letter Queue (DLQ); enable CooperativeStickyAssignor + Static Group Membership", "Infinite blocking retry in place", "Set max.poll.interval.ms to 1 second", "Drop the partition"]
      },
      answer: 0,
      explanation: {
        zh: "无限原地重试会把同分区后续正常消息全部卡死；先投递 Retry/DLQ 解放分区进度，同时确保单批消费耗时不超 `max.poll.interval.ms` 避免被踢出组引发连环重平衡。",
        en: "Never block a partition indefinitely on one bad message; divert to Retry/DLQ and keep poll intervals under `max.poll.interval.ms` with CooperativeStickyAssignor."
      }
    },
    // i12: Elasticsearch, gRPC, Idempotency & Resilience
    {
      id: "qi12-1",
      moduleId: "i10",
      level: "foundational",
      tag: { zh: "Middleware · Elasticsearch", en: "Middleware · Elasticsearch" },
      question: {
        zh: "Elasticsearch 在翻页到第 10000 页 (`from=99990, size=10`) 时为什么性能暴跌并被默认禁止？应该用什么替代？",
        en: "Why does deep pagination (`from=99990, size=10`) degrade catastrophically in Elasticsearch and how should it be replaced?"
      },
      options: {
        zh: ["ES 不支持超过 10 个字段排序", "每个 Shard 都要拿出前 `from + size` (10万) 条发回 Coordinating Node 全局归并排序，`O(Shards × (from + size))` 内存/CPU 爆炸；在线深分页应改用 `search_after` (+ PIT) 游标，离线全量导出用 Scroll/PIT", "ES 默认最多只存 10000 条文档", "需要改用 MySQL LIKE"],
        en: ["ES limits sorting to 10 fields", "Every shard must fetch `from + size` docs for global merge at the coordinating node (`O(Shards × N)`). Replace with `search_after` (+ PIT) for user pagination", "ES holds max 10,000 docs", "Switch to SQL LIKE"]
      },
      answer: 1,
      explanation: {
        zh: "同时在 ES vs 传统数据库选型中：`keyword` 不分词支持精确匹配/聚合排序，`text` 分词建倒排支持全文搜索。",
        en: "`search_after` with a Point-in-Time (PIT) cursor seeks past the last sort tie-breaker in O(size) per shard instead of gathering `from + size`."
      }
    },
    {
      id: "qi12-2",
      moduleId: "i12",
      level: "core",
      tag: { zh: "API · 兼容演进与幂等", en: "API · Evolution & Idempotency" },
      question: {
        zh: "按 KB API 规范：客户端携同一个 `Idempotency-Key` 发来两次请求，但第二次的 JSON Payload（参数金额）与第一次不同，服务端应该返回什么状态码？",
        en: "Per KB API idempotency rules: if a client sends the same `Idempotency-Key` twice with a **different** request payload, what should the server return?"
      },
      options: {
        zh: ["200 OK 并直接返回第一次的响应", "409 Conflict 或 422 Unprocessable Entity（对比 `request_hash` 不一致必须报错拒绝，防止静默执行错误参数）", "500 Internal Server Error", "201 Created 覆盖第一笔订单"],
        en: ["200 OK replaying the first response", "409 Conflict (or 422) because `request_hash` mismatches must be explicitly rejected rather than silently returning mismatched output", "500 Internal Server Error", "201 Created overwriting the first record"]
      },
      answer: 1,
      explanation: {
        zh: "KB 明确要求幂等记录持久化 `(idempotency_key, request_hash, status, response_body)`；若前一次尚在 `IN_PROGRESS` 也返回 `409 Conflict` 或等待结果，绝不并发重放。",
        en: "Store `(key, request_hash, status, response)`; reject payload mismatches or concurrent `IN_PROGRESS` duplicates with `409 Conflict`."
      }
    },
    {
      id: "qi12-3",
      moduleId: "i10",
      level: "advanced",
      tag: { zh: "RPC · gRPC & 熔断", en: "RPC · gRPC & Resilience" },
      question: {
        zh: "把 REST 微服务迁到 K8s 上的 gRPC 后，为什么默认配置下只扩副本数有时负载均衡完全不生效（所有流量压在一台 Pod）？",
        en: "Why does naive K8s horizontal scaling fail to distribute load evenly for gRPC services using default ClusterIP?"
      },
      options: {
        zh: ["gRPC 只支持单机运行", "gRPC 基于 HTTP/2 长连接复用，K8s `kube-proxy` 是 L4 传输层转发，只在建连瞬间选中一个 Pod，后续成千上万 RPC 全复用这一条长连接；需用 Headless Service 客户端负载均衡 / Envoy / Linkerd L7 代理", "HTTP/2 最大只能连 1 个 IP", "Protobuf 不支持多 Pod"],
        en: ["gRPC is single-node only", "gRPC multiplexes requests over long-lived HTTP/2 connections while K8s ClusterIP load-balances at L4 per connection; use L7 Envoy/mesh, gRPC client-side LB with Headless Service, or `MAX_CONNECTION_AGE`", "HTTP/2 pins to 1 IP", "Protobuf blocks multi-pod"]
      },
      answer: 1,
      explanation: {
        zh: "生产必配组合：gRPC L7 负载均衡 + `Deadline` 级联传递（避免下游超时后上游继续空跑） + Resilience4j/Envoy 熔断降级。",
        en: "Always pair gRPC on K8s with L7 load balancing (Service Mesh / Headless client LB + `MAX_CONNECTION_AGE`) and Deadline propagation."
      }
    }
  ],
  cheatsheet: [
    {
      term: "Java 21 Virtual Threads",
      category: "Java",
      moduleId: "i01",
      commandOrBigO: "Semaphore + JEP 491",
      rule: { zh: "虚拟线程提升阻塞 I/O 吞吐但不会放大 DB 连接池；用 Semaphore 限流并避免 JDK 21 synchronized 内 I/O Pinning。", en: "Virtual threads scale I/O concurrency without enlarging DB pools; bound with Semaphore and watch JDK 21 synchronized pinning." }
    },
    {
      term: "Java record + sealed",
      category: "Java",
      moduleId: "i01",
      commandOrBigO: "List.copyOf()",
      rule: { zh: "record 仅为浅不可变，集合须在紧凑构造器用 List.copyOf 防御拷贝；sealed + switch 获编译期穷举检查。", en: "Records are shallowly immutable—defensively copy collections with List.copyOf; combine sealed hierarchies with exhaustive switch." }
    },
    {
      term: "Python Asyncio Loop",
      category: "Python",
      moduleId: "i03",
      commandOrBigO: "asyncpg / asyncio.to_thread",
      rule: { zh: "async def 路由中严禁调同步 requests/psycopg2 阻塞事件循环；CPU 密集交多进程或 NumPy/Rust C 扩展。", en: "Never call sync requests/psycopg2 inside async def; offload sync code via to_thread and CPU loops to ProcessPool or native extensions." }
    },
    {
      term: "Python GIL & Memory",
      category: "Python",
      moduleId: "i03",
      commandOrBigO: "tracemalloc / MALLOC_ARENA_MAX",
      rule: { zh: "RSS 涨而 gc.collect 无用时查全局缓存、Closure 闭包与 pymalloc Arena 碎片；3.13t 起支持实验性 Free-Threaded。", en: "Use tracemalloc when RSS climbs past gc.collect(); check global caches, closures, and native/pymalloc arena retention." }
    },
    {
      term: "Kotlin Cancellation & Supervisor",
      category: "Kotlin",
      moduleId: "i04",
      commandOrBigO: "rethrow CancellationException",
      rule: { zh: "禁止 try/catch(Exception) 吞掉 CancellationException；部分失败隔离用 supervisorScope，阻塞 DB 用 IO.limitedParallelism(N)。", en: "Always rethrow CancellationException; use supervisorScope for sibling fault isolation and IO.limitedParallelism(N) as a JDBC bulkhead." }
    },
    {
      term: "Trie / Graph / Kahn Topo / 0-1 BFS",
      category: "DSA",
      moduleId: "i07",
      commandOrBigO: "O(V + E) / O(E log V)",
      rule: { zh: "无权图/0-1 权最短路用 BFS/Deque O(V+E)，正权用 Dijkstra O(E log V)，环检测用 Kahn 入度 (processed < V)。", en: "Unweighted/0-1 shortest paths: BFS/Deque O(V+E); positive weights: Dijkstra O(E log V); DAG & cycles: Kahn in-degree." }
    },
    {
      term: "Sliding Window vs Prefix Sum",
      category: "DSA",
      moduleId: "i05",
      commandOrBigO: "O(n) time",
      rule: { zh: "仅单调非负窗口可用双指针；含负数子数组和必用 Prefix Sum + HashMap；0-1 背包内层容量倒序，完全背包正序。", en: "Two-pointer window requires monotonicity; negative subarray sums need Prefix Sum + HashMap; 0-1 knapsack loops capacity downward." }
    },
    {
      term: "RRF (Reciprocal Rank Fusion)",
      category: "Coding",
      moduleId: "i06",
      commandOrBigO: "sum(1 / (60 + rank))",
      rule: { zh: "单路排名先 dict.fromkeys 保序去重再按 1-based rank 累加 1/(60+rank)，平分按 doc_id 稳定排序。", en: "Preserve-order deduplicate each retriever list first, sum 1/(60+rank) with 1-based ranks, and break score ties by doc_id." }
    },
    {
      term: "K8s Probes & Graceful Shutdown",
      category: "Cloud",
      moduleId: "i11",
      commandOrBigO: "preStop sleep + SIGTERM drain",
      rule: { zh: "Liveness 禁止测外部依赖；滚动发布 502 靠 preStop sleep 5-10s 等 Endpoints 摘除 + 应用层排空存量请求。", en: "Keep external dependencies out of Liveness; prevent 502s with preStop sleep while Endpoints propagate before SIGTERM socket drain." }
    },
    {
      term: "CFS CPU Throttling",
      category: "Cloud",
      moduleId: "i11",
      commandOrBigO: "100ms quota period",
      rule: { zh: "低平均 CPU 下 P99 呈 100ms 倍数毛刺多因多核 Burst 耗尽 CFS quota，查 nr_throttled 并审慎设 CPU limits。", en: "Periodic 100ms P99 spikes at low avg CPU signal CFS throttling from multi-core bursts—check nr_throttled and tune CPU limits." }
    },
    {
      term: "AWS IRSA & Gateway Endpoint",
      category: "Cloud",
      moduleId: "i11",
      commandOrBigO: "$0 NAT bypass",
      rule: { zh: "EKS Pod 用 IRSA/Pod Identity 按 ServiceAccount 授最小权；高频访 S3/DDB 必配免费 Gateway VPC Endpoint 省 NAT 费。", en: "Scope IAM per ServiceAccount with IRSA/Pod Identity; attach free S3/DDB Gateway VPC Endpoints to bypass NAT Gateway charges." }
    },
    {
      term: "OTel Tail-Based Sampling",
      category: "Observability",
      moduleId: "i12",
      commandOrBigO: "TraceID hash → 100% errs",
      rule: { zh: "按 TraceID 哈希路由到 Collector 尾部采样：全留 5xx 与慢请求，健康流量 1% 采样，配 Exemplars 联动指标。", en: "Hash by TraceID to stateful Collectors: keep 100% of error and slow traces, sample fast successes at 1%, link metrics via Exemplars." }
    },
    {
      term: "PG Zero-Downtime DDL",
      category: "Database",
      moduleId: "i09",
      commandOrBigO: "lock_timeout + CONCURRENTLY",
      rule: { zh: "迁库必设 lock_timeout；大表建索引用 CONCURRENTLY（事务外）；约束先 CHECK NOT VALID 再 VALIDATE。", en: "Set lock_timeout; run CREATE INDEX CONCURRENTLY outside transactions; add constraints NOT VALID before VALIDATE CONSTRAINT." }
    },
    {
      term: "PG MVCC & Write Skew",
      category: "Database",
      moduleId: "i08",
      commandOrBigO: "VACUUM + SSI / FOR UPDATE",
      rule: { zh: "PG Heap 保留死元组需靠 autovacuum 与 freeze 防 XID 回卷；PG RR 存在 Write Skew，并发不变量用 SERIALIZABLE 或行锁。", en: "PG append-only heap tuples rely on healthy autovacuum/freezing; PG Repeatable Read allows Write Skew unless using SSI or row locks." }
    },
    {
      term: "Redis Failure Triad & Locks",
      category: "Redis",
      moduleId: "i09",
      commandOrBigO: "Bloom + Singleflight + Fence",
      rule: { zh: "穿透靠校验/布隆/空值，击穿靠 Singleflight 互斥/逻辑过期，雪崩靠随机 TTL/限流；分布式锁必带 Fencing Token。", en: "Penetration→Bloom/null cache, Breakdown→Singleflight, Avalanche→jittered TTLs; distributed locks require storage Fencing Tokens." }
    },
    {
      term: "Redis Memory & Persistence",
      category: "Redis",
      moduleId: "i09",
      commandOrBigO: "SCAN + disable THP",
      rule: { zh: "禁用 KEYS * 改用 SCAN；fork COW 膨胀需关 Linux THP 并控 maxmemory 与 BigKey 拆分。", en: "Replace O(N) KEYS * with SCAN; disable Linux THP to tame fork() COW memory spikes and split BigKeys." }
    },
    {
      term: "Kafka Outbox + CDC",
      category: "Kafka",
      moduleId: "i10",
      commandOrBigO: "Local Tx + Debezium",
      rule: { zh: "杜绝双写不一致：业务表与 outbox_events 同库事务提交，Debezium 读 WAL 投递 Kafka + 消费端按 event_id 去重。", en: "Avoid dual-write bugs: commit entity + outbox_events in one DB tx, relay via Debezium CDC, deduplicate by event_id downstream." }
    },
    {
      term: "Kafka Rebalance & DLQ",
      category: "Kafka",
      moduleId: "i10",
      commandOrBigO: "CooperativeSticky + Retry/DLQ",
      rule: { zh: "单 Key 路由保同分区顺序；毒丸转 Retry Topic + DLQ 勿卡分区；开 CooperativeStickyAssignor 减停顿。", en: "Key by entity_id for per-partition order; divert poison pills to Retry/DLQ; use CooperativeStickyAssignor + Static Membership." }
    },
    {
      term: "ES Deep Pagination & OOM",
      category: "Middleware",
      moduleId: "i10",
      commandOrBigO: "search_after + PIT",
      rule: { zh: "禁深翻 from+size；改用 search_after + Point-in-Time；精确值用 keyword 不分词、检索用 text。", en: "Replace deep `from+size` with `search_after + PIT`; map exact filters/aggs as `keyword` and full-text search as `text`." }
    },
    {
      term: "API Evolution, Idempotency & gRPC L7",
      category: "API & RPC",
      moduleId: "i12",
      commandOrBigO: "EMVC + 409 + L7 LB",
      rule: { zh: "Schema 变更按 Expand-Migrate-Verify-Contract；幂等键哈希冲突返回 409；K8s gRPC 须配 L7 LB + Deadline 透传。", en: "Follow Expand-Migrate-Verify-Contract; return 409 on Idempotency-Key hash mismatch; pair K8s gRPC with L7 LB and Deadlines." }
    }
  ]
};

