// Cobalt-blue KnowPi diagrams for Senior Technical Interview Studio (Modules i01-i12)
window.INTERVIEW_DIAGRAMS = {
  render(key, lang = "zh") {
    const t = (zh, en) => (lang === "en" ? en : zh);
    const wrap = (viewBox, inner) =>
      `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" style="width:100%;height:auto;display:block;font-family:'Space Grotesk','PingFang SC','Noto Sans SC',system-ui,sans-serif">
        <defs>
          <marker id="arrI" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#7DD3FC"/>
          </marker>
          <marker id="arrIAmb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#FBBF24"/>
          </marker>
          <marker id="arrIGrn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#34D399"/>
          </marker>
          <marker id="arrIRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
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
        const pillars = [
          {
            x: 24, color: "#38BDF8",
            title: t("I. 语言与运行时 (i01–i04)", "I. Runtimes (i01–i04)"),
            items: [
              { id: "i01", l: t("i01 · Java 并发与虚拟线程", "i01 · Java Concurrency & Loom") },
              { id: "i02", l: t("i02 · JVM ZGC 与 Spring 陷阱", "i02 · JVM ZGC & Spring Traps") },
              { id: "i03", l: t("i03 · Python GIL 与 Asyncio", "i03 · Python GIL & Asyncio") },
              { id: "i04", l: t("i04 · Kotlin 协程与 Flow", "i04 · Kotlin Coroutines & Flow") }
            ]
          },
          {
            x: 266, color: "#34D399",
            title: t("II. DSA 与工程编码 (i05–i07)", "II. DSA & Coding (i05–i07)"),
            items: [
              { id: "i05", l: t("i05 · 滑窗/二分/单调栈", "i05 · Window, BinarySearch, Stack") },
              { id: "i06", l: t("i06 · 树图/Dijkstra/并查集", "i06 · Trees, Graphs & DSU") },
              { id: "i07", l: t("i07 · DP 与 J1-J5 工程题", "i07 · DP & J1-J5 Labs") }
            ]
          },
          {
            x: 508, color: "#C4B5FD",
            title: t("III. 中间件内核 (i08–i10)", "III. Middleware (i08–i10)"),
            items: [
              { id: "i08", l: t("i08 · PG/MySQL MVCC 与迁移", "i08 · PG/MySQL MVCC & DDL") },
              { id: "i09", l: t("i09 · Redis 三防线与锁机制", "i09 · Redis Failures & Locks") },
              { id: "i10", l: t("i10 · Kafka / ES / gRPC", "i10 · Kafka, ES & gRPC") }
            ]
          },
          {
            x: 750, color: "#FBBF24",
            title: t("IV. 云原生与韧性 (i11–i12)", "IV. Cloud & OTel (i11–i12)"),
            items: [
              { id: "i11", l: t("i11 · K8s 探针/停机/AWS EKS", "i11 · K8s & AWS EKS Arch") },
              { id: "i12", l: t("i12 · API 演进/熔断/OTel", "i12 · APIs, Resilience & OTel") }
            ]
          }
        ];
        return wrap("0 0 996 320", `
          <text x="498" y="34" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">${t("Senior SWE 高频面试知识全景（点击任意节点直达课程）", "Senior SWE High-Frequency Interview Map (Click any module)")}</text>
          <text x="498" y="54" text-anchor="middle" fill="#CBE1FF" font-size="11">${t("4 大核心支柱 · 12 个深度模块 · 60 道追问真题 · Java / Python / Kotlin 三语实现", "4 Pillars · 12 Modules · 60 Follow-up Q&As · Java / Python / Kotlin Code")}</text>
          ${pillars.map((p) => `
            <rect x="${p.x}" y="72" width="222" height="226" rx="10" fill="#142D7A" stroke="${p.color}" stroke-width="1.5"/>
            <rect x="${p.x}" y="72" width="222" height="32" rx="10" fill="${p.color}" opacity="0.18"/>
            <text x="${p.x + 111}" y="93" text-anchor="middle" fill="${p.color}" font-size="12" font-weight="700">${p.title}</text>
            ${p.items.map((it, idx) => `
              <g class="pano-node" data-jump="${it.id}" style="cursor:pointer">
                <rect x="${p.x + 12}" y="${116 + idx * 43}" width="198" height="34" rx="7" fill="#2449B8" stroke="${p.color}" stroke-opacity="0.7" stroke-width="1"/>
                <text x="${p.x + 22}" y="${137 + idx * 43}" fill="#FFFFFF" font-size="11.5" font-weight="600">${it.l}</text>
              </g>
            `).join("")}
          `).join("")}
        `);
      }

      case "i01":
        return wrap("0 0 920 290", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Java 并发与虚拟线程 (Loom)：载体调度、Pinning 陷阱与池限流", "Java Concurrency & Virtual Threads: Carrier Mounting, Pinning & Pool Guard")}</text>
          ${box(35, 62, 180, 56, t("100k 虚拟线程", "100k Virtual Threads"), t("JVM 堆分配 Continuation", "Heap-allocated continuations"), "#38BDF8")}
          ${box(275, 62, 195, 56, t("ForkJoinPool 载体", "Carrier OS Threads"), t("CPU 核数 N 个平台线程", "N platform threads"), "#34D399")}
          ${box(535, 54, 175, 72, t("Pinning 陷阱 (JDK 21)", "Pinning Trap (JDK 21)"), t("synchronized 内 I/O 钉住载体\nJDK 24 JEP 491 已解", "Sync block pins carrier;\nFixed in JDK 24 JEP 491"), "#FB7185", "#431D3A")}
          ${box(745, 62, 145, 56, t("HikariCP DB 池", "HikariCP DB Pool"), t("Semaphore 舱壁保护", "Semaphore bulkhead"), "#FBBF24")}
          <line x1="215" y1="90" x2="270" y2="90" stroke="#7DD3FC" stroke-width="2" marker-end="url(#arrI)"/>
          <line x1="470" y1="90" x2="530" y2="90" stroke="#FB7185" stroke-width="2" marker-end="url(#arrIRose)"/>
          <line x1="710" y1="90" x2="740" y2="90" stroke="#FBBF24" stroke-width="2" marker-end="url(#arrIAmb)"/>
          <rect x="35" y="155" width="855" height="110" rx="10" fill="#142D7A" stroke="#38BDF8" stroke-width="1.2"/>
          <text x="55" y="182" fill="#38BDF8" font-size="12.5" font-weight="700">${t("高频并发面试四条关键准则", "Senior Concurrency Invariants")}</text>
          <text x="55" y="206" fill="#E2EEFF" font-size="12">1. ${t("ConcurrentHashMap: 空桶 CAS 写入 + 冲突桶头节点 synchronized；复合检查仍需 computeIfAbsent。", "ConcurrentHashMap: CAS on empty bins + bin-head lock; use computeIfAbsent for atomic compound logic.")}</text>
          <text x="55" y="228" fill="#E2EEFF" font-size="12">2. ${t("Record 仅浅不可变：构造器内务必执行 List.copyOf() 防外部篡改；sealed + switch 获编译期穷举。", "Records are shallowly immutable—copy collections via List.copyOf() in compact constructor.")}</text>
          <text x="55" y="250" fill="#34D399" font-size="12">3. ${t("ThreadPoolExecutor 必配「有界队列 + 明确拒绝策略 + Semaphore 下游限流」防止 OOM 与打挂 DB。", "Always pair bounded queues + rejection policies + downstream Semaphore bulkheads.")}</text>
        `);

      case "i02":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("JVM 分代 ZGC / G1 调优与 Spring @Transactional 六大失效陷阱", "JVM GC Tuning (G1/ZGC) & Spring @Transactional Failure Traps")}</text>
          ${box(28, 56, 415, 108, t("分代 ZGC (-XX:+UseZGC -XX:+ZGenerational)", "Generational ZGC (JDK 21+)"), t("着色指针 (Colored Pointers) + 读屏障自愈\n并发标记与并发重定位 → 亚毫秒级 STW (<0.5ms)", "Colored pointers + load barriers heal stale refs\nConcurrent relocation keeps STW < 0.5ms at TB heaps"), "#38BDF8", "#142D7A")}
          ${box(475, 56, 415, 108, t("Spring AOP 代理与事务边界", "Spring AOP Proxy & Tx Boundaries"), t("同类内部调用 `this.method()` 绕过代理！\n默认仅回滚 RuntimeException (受检异常需 rollbackFor)", "Self-invocation (`this.m()`) bypasses AOP proxy!\nChecked exceptions don't rollback unless specified"), "#FB7185", "#431D3A")}
          <rect x="28" y="182" width="862" height="90" rx="10" fill="#142D7A" stroke="#34D399" stroke-width="1.2"/>
          <text x="48" y="208" fill="#34D399" font-size="12.5" font-weight="700">${t("线上 Java 100% CPU / 假死标准排障流水线", "Production 100% CPU Runbook")}</text>
          <text x="48" y="232" fill="#E2EEFF" font-size="12">1. top -Hp &lt;pid&gt; ${t("定位高核线程 tid", "find hot tid")} → 2. printf '%x' &lt;tid&gt; → 3. jstack &lt;pid&gt; | grep nid=0x... (${t("区分业务死循环 vs GC 线程暴走", "separate app loop vs GC thrashing")})</text>
          <text x="48" y="254" fill="#A7F3D0" font-size="12">4. ${t("配合 async-profiler 生成火焰图 + jstat -gcutil 核对堆外 DirectMemory / Metaspace。", "Verify with async-profiler flamegraph + heap/DirectMemory headroom.")}</text>
        `);

      case "i03":
        return wrap("0 0 920 290", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Python 运行时深度拆解：Asyncio 事件循环、GIL 与内存泄漏定位", "Python Runtime: Asyncio Event Loop, GIL & Memory Diagnostics")}</text>
          ${box(32, 58, 250, 82, t("Asyncio I/O 协程路由", "FastAPI Asyncio I/O"), t("await httpx / asyncpg → 释放循环\n若调 requests.get() → 全 Worker 卡死", "await non-blocking driver;\nSync calls freeze entire worker!"), "#38BDF8")}
          ${box(335, 58, 250, 82, t("多线程 (Threading) + GIL", "Threads + CPython GIL"), t("纯 Python 字节码受 GIL 序列化\nNumPy/C扩展释放 GIL 可并行", "Bytecode serialized by GIL;\nNumPy/C exts release GIL"), "#FBBF24")}
          ${box(638, 58, 250, 82, t("多进程 / 3.13t 无锁", "ProcessPool / Py 3.13t"), t("独立地址空间规避 GIL 争用\n或 PEP 703 Free-Threaded 构建", "Process isolation for CPU;\nor PEP 703 Free-Threaded"), "#34D399")}
          <rect x="32" y="164" width="856" height="102" rx="10" fill="#142D7A" stroke="#7DD3FC" stroke-width="1.2"/>
          <text x="52" y="190" fill="#7DD3FC" font-size="12.5" font-weight="700">${t("高频排查闭环：事件循环堵塞与 RSS 持续上涨", "Loop Blocking & RSS Growth")}</text>
          <text x="52" y="214" fill="#E2EEFF" font-size="12">• ${t("阻塞 offload：开启 PYTHONASYNCIODEBUG=1，耗时同步调用包裹在 await asyncio.to_thread(fn) 中执行。", "Offload sync calls with await asyncio.to_thread(fn); detect stalls with PYTHONASYNCIODEBUG=1.")}</text>
          <text x="52" y="236" fill="#E2EEFF" font-size="12">• ${t("RSS 涨但 gc.collect 无用：用 tracemalloc 快照找全局 dict/闭包引用 + 检查 C 扩展与 pymalloc Arena 碎片。", "Use tracemalloc snapshots when RSS climbs past gc.collect(); check caches & arena retention.")}</text>
        `);

      case "i04":
        return wrap("0 0 920 290", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Kotlin 结构化并发：Job 树取消传播、SupervisorScope 与 Flow 背压", "Kotlin Structured Concurrency, Cancellation & Flow Backpressure")}</text>
          ${box(40, 62, 385, 195, t("coroutineScope (默认 Job: 同生共死)", "coroutineScope (Regular Job: All-or-Nothing)"), "", "#FB7185", "#142D7A")}
          <text x="232" y="110" text-anchor="middle" fill="#FCA5A5" font-size="12">${t("Child B 抛业务异常 → 自动取消 Parent & Child A", "Child B throws → cancels Parent & Sibling Child A")}</text>
          <rect x="65" y="132" width="145" height="44" rx="7" fill="#2449B8" stroke="#38BDF8"/>
          <text x="137" y="159" text-anchor="middle" fill="#FFFFFF" font-size="12">Child A (Cancelled)</text>
          <rect x="255" y="132" width="145" height="44" rx="7" fill="#431D3A" stroke="#FB7185"/>
          <text x="327" y="159" text-anchor="middle" fill="#FDA4AF" font-size="12">Child B (Failed!)</text>
          <text x="232" y="220" text-anchor="middle" fill="#FDE047" font-size="11.5">${t("禁忌：catch(Exception) 绝不吞掉 CancellationException！", "Rule: never swallow CancellationException inside catch(Exception)!")}</text>

          ${box(495, 62, 385, 195, t("supervisorScope & Flow 背压", "supervisorScope & Flow Operators"), "", "#34D399", "#142D7A")}
          <text x="687" y="110" text-anchor="middle" fill="#86EFAC" font-size="12">${t("Child B 失败 → Child A 正常返回，父级安全降级", "Child B fails → Child A succeeds; graceful fallback")}</text>
          <rect x="520" y="132" width="145" height="44" rx="7" fill="#143F34" stroke="#34D399"/>
          <text x="592" y="159" text-anchor="middle" fill="#FFFFFF" font-size="12">buffer() / conflate()</text>
          <rect x="710" y="132" width="145" height="44" rx="7" fill="#2449B8" stroke="#38BDF8"/>
          <text x="782" y="159" text-anchor="middle" fill="#FFFFFF" font-size="12">limitedParallelism(N)</text>
          <text x="687" y="220" text-anchor="middle" fill="#CBE1FF" font-size="11.5">${t("冷流 Flow 按需发射 vs StateFlow 热流状态广播", "Cold Flow emits per collector vs Hot StateFlow replay=1")}</text>
        `);

      case "i05":
        return wrap("0 0 920 280", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("高频算法 I：滑窗单调性 vs 前缀和、二分答案与单调栈", "DSA I: Sliding Window vs Prefix Sum, Binary Search & Monotonic Stack")}</text>
          ${box(28, 56, 275, 194, t("1. 滑动窗口 vs 前缀和", "1. Sliding Window vs Prefix Sum"), "", "#38BDF8", "#142D7A")}
          <text x="46" y="114" fill="#E2EEFF" font-size="11.5">• ${t("全正数/字符频率单调 → 滑窗 O(n)", "Monotonic/non-negative → Window O(n)")}</text>
          <text x="46" y="140" fill="#FB7185" font-size="11.5">• ${t("含负数子数组和==K → 滑窗失效!", "With negatives → Window FAILS!")}</text>
          <text x="46" y="166" fill="#34D399" font-size="11.5">→ ${t("改用 prefixSum - k 查 HashMap", "Use prefixSum - k in HashMap")}</text>
          <text x="46" y="200" fill="#CBE1FF" font-size="11">${t("KB 5步：Clarify → Model → Brute → Opt → Defend", "KB 5 steps: Clarify → Model → Brute → Opt → Defend")}</text>

          ${box(322, 56, 275, 194, t("2. 单调栈 / 单调队列", "2. Monotonic Stack / Deque"), "", "#FBBF24", "#142D7A")}
          <text x="340" y="114" fill="#E2EEFF" font-size="11.5">• ${t("下一个更大元素 / 柱状图最大矩形", "Next Greater / Largest Rectangle")}</text>
          <text x="340" y="140" fill="#E2EEFF" font-size="11.5">• ${t("每元素最多入栈1次、出栈1次", "Each index pushed & popped <= 1 time")}</text>
          <text x="340" y="166" fill="#34D399" font-size="11.5">→ ${t("总操作 <= 2n，均摊严格 O(n)", "Total ops <= 2n → amortized O(n)")}</text>
          <text x="340" y="200" fill="#CBE1FF" font-size="11">${t("滑窗最大值：递减下标 Deque 踢过期队首", "Window Max: pop out-of-window head")}</text>

          ${box(616, 56, 276, 194, t("3. 二分边界不变量", "3. Binary Search Invariants"), "", "#34D399", "#142D7A")}
          <text x="634" y="114" fill="#E2EEFF" font-size="11.5">• ${t("防御溢出的中点计算：", "Overflow-safe midpoint:")}</text>
          <text x="646" y="136" fill="#FBBF24" font-size="11.5">mid = lo + ((hi - lo) &gt;&gt;&gt; 1)</text>
          <text x="634" y="166" fill="#E2EEFF" font-size="11.5">• ${t("左闭右开 [lo, hi) 寻找下界：", "Lower-bound check predicate:")}</text>
          <text x="646" y="188" fill="#38BDF8" font-size="11.5">if ok(mid): hi=mid else lo=mid+1</text>
          <text x="634" y="220" fill="#CBE1FF" font-size="11">${t("应用于答案单调的最小可行容量/速率", "Ideal for monotonic min-feasible capacity")}</text>
        `);

      case "i06":
        return wrap("0 0 920 280", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("高频算法 II：Trie、Kahn 拓扑排序、并查集与 Dijkstra / Top-K 堆", "DSA II: Trees, Tries, Topological Sort, DSU & Dijkstra / Heaps")}</text>
          ${box(30, 56, 200, 90, t("Trie 前缀树", "Trie (Prefix Tree)"), t("O(L) 前缀检索与自动补全\n高频配 Top-K Heap", "O(L) prefix matching\nPair with min-heap Top-K"), "#38BDF8")}
          ${box(250, 56, 200, 90, t("Kahn 拓扑排序 (BFS)", "Kahn Topological Sort"), t("indegree==0 入队\n出队数 < V 判定有环", "Queue indegree==0;\ncount < V detects cycle"), "#34D399")}
          ${box(470, 56, 200, 90, t("并查集 (DSU)", "Union-Find (DSU)"), t("路径压缩 + 按秩合并\n近 O(1) α(N) 连通块", "Path compression + rank;\n~O(1) α(N) components"), "#FBBF24")}
          ${box(690, 56, 200, 90, t("Dijkstra / 0-1 BFS", "Dijkstra / 0-1 BFS"), t("非负权 O(E log V)\n边权仅 0/1 用 Deque O(V+E)", "Positive: O(E log V);\n0/1 weights: Deque O(V+E)"), "#C4B5FD")}
          <rect x="30" y="168" width="860" height="86" rx="10" fill="#142D7A" stroke="#38BDF8" stroke-width="1.2"/>
          <text x="50" y="196" fill="#38BDF8" font-size="12.5" font-weight="700">${t("树与堆高频翻车防线", "Tree & Heap Safeguards")}</text>
          <text x="50" y="220" fill="#E2EEFF" font-size="12">• ${t("BFS 必须「入队时立即标记 visited」而非出队标记，否则同一节点会被指数级邻居重复入队导致 TLE/OOM。", "Mark nodes visited ON QUEUE PUSH (not pop) in BFS to stop duplicate queueing.")}</text>
          <text x="50" y="242" fill="#E2EEFF" font-size="12">• ${t("求 Top-K 最大值保留大小为 K 的「最小堆」维护门槛，复杂度 O(N log K)；BST LCA 只需 O(h) 单路下行。", "Use a size-K Min-Heap for Top-K largest (O(N log K)); BST LCA runs in O(h) space O(1).")}</text>
        `);

      case "i07":
        return wrap("0 0 920 280", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("高频算法 III & KB 工程编码实验室 (J1-J5)：DP、LRU、RRF 与防惊群重试", "DSA III & Coding Labs (J1-J5): Knapsack Order, LRU, RRF & Jitter Retry")}</text>
          ${box(28, 56, 198, 92, "LRU Cache (O(1))", t("HashMap + 双向哨兵链表\n免空指针移动节点", "HashMap + sentinel DLL\nO(1) get / put / evict"), "#38BDF8")}
          ${box(248, 56, 198, 92, t("1D 背包遍历方向", "1D Knapsack Order"), t("0-1 背包容量倒序 (W→w)\n完全背包容量正序 (w→W)", "0-1: reverse capacity;\nUnbounded: forward cap"), "#34D399")}
          ${box(468, 56, 206, 92, t("RRF 混合检索融合 (J2)", "RRF Fusion (J2)"), t("dict.fromkeys 单路保序去重\n1 / (60 + rank), doc_id 稳排", "Deduplicate per list first;\n1/(60+rank), tiebreak doc_id"), "#FBBF24")}
          ${box(696, 56, 196, 92, t("退避重试 + Top-K (J4/J5)", "Retry & Top-K (J4/J5)"), t("Jitter + Idempotency-Key\n拒零向量/NaN + 最小堆", "Jitter + Idempotency;\nReject zero/NaN vectors"), "#C4B5FD")}
          <rect x="28" y="168" width="864" height="86" rx="10" fill="#142D7A" stroke="#34D399" stroke-width="1.2"/>
          <text x="48" y="194" fill="#34D399" font-size="12.5" font-weight="700">${t("KB 工程编码面试得分要点 (J1 Agent 循环 ~ J5 检索评估)", "Engineering Coding Grader Checklist")}</text>
          <text x="48" y="218" fill="#E2EEFF" font-size="12">• ${t("J1 25行 Agent 循环：必须设置 max_steps 上限、工具超时与异常捕获，把结构化 ToolResult 写回对话上下文。", "Agent Loop (J1): cap max_steps, enforce tool timeouts, and record structured ToolResult observations.")}</text>
          <text x="48" y="240" fill="#E2EEFF" font-size="12">• ${t("J4 Retry 工具：只重试超时/429/5xx，对 400 快速失败；加上 Full Jitter 避免客户端同时醒来二次雪崩。", "Retry helper (J4): skip 4xx, jitter sleep intervals, and pass Idempotency-Key on writes.")}</text>
        `);

      case "i08":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("数据库内核：PostgreSQL vs MySQL InnoDB MVCC 与零停机线上 DDL", "Databases: PG vs MySQL MVCC & Zero-Downtime Online DDL Pipeline")}</text>
          ${box(30, 54, 415, 118, t("PostgreSQL (Append-only Heap + SSI)", "PostgreSQL (Append-only Heap + SSI)"), t("UPDATE 写入新元组版本号 (ctid 链表)\n依赖 Autovacuum 清死元组 + 防 XID 回卷\nRR 隔离仍存 Write Skew → SERIALIZABLE(SSI) 防护", "UPDATE writes new tuple version in Heap;\nRelies on autovacuum + XID freeze;\nRR allows Write Skew unless SERIALIZABLE (SSI)"), "#38BDF8", "#142D7A")}
          ${box(475, 54, 415, 118, t("MySQL InnoDB (聚簇索引 + Undo + Next-Key)", "MySQL InnoDB (Clustered + Undo + Next-Key)"), t("主键 B+Tree 叶子直存整行，更新覆写并记 Undo Log\nReadView + Next-Key Lock (Record+Gap) 阻断多数幻读\n大二级索引回表代价高 → 优先覆盖索引", "Clustered PK updates in-place + Undo Log;\nReadView + Next-Key Locks guard gaps;\nUse covering indexes to skip PK double-lookup"), "#FBBF24", "#142D7A")}
          <rect x="30" y="190" width="860" height="84" rx="10" fill="#143F34" stroke="#34D399" stroke-width="1.3"/>
          <text x="50" y="216" fill="#34D399" font-size="12.5" font-weight="700">${t("KB 零停机迁移 4 步法则 (PostgreSQL Online DDL)", "Zero-Downtime DDL Rules")}</text>
          <text x="50" y="240" fill="#E2EEFF" font-size="12">1. SET lock_timeout = '2s'  →  2. CREATE INDEX CONCURRENTLY (事务外)  →  3. ADD CHECK (...) NOT VALID  →  4. VALIDATE CONSTRAINT</text>
          <text x="50" y="260" fill="#A7F3D0" font-size="11.5">${t("绝不让长事务堵塞 AccessExclusiveLock 排队（那会顺带卡死所有后续 SELECT！）。", "Never let a long transaction sit behind an AccessExclusiveLock queue (it stalls every incoming SELECT).")}</text>
        `);

      case "i09":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("Redis 缓存三大故障防线 + 分布式锁 Fencing Token 机制", "Redis Failure Triad Defenses + Distributed Lock Fencing Tokens")}</text>
          ${box(28, 56, 276, 100, t("穿透 (Penetration: 查无此人)", "Penetration (Nonexistent Key)"), t("防御：参数校验 + Bloom Filter\n+ 缓存短 TTL 空对象 NULL", "Guard: Validation + Bloom Filter\n+ short-TTL NULL placeholder"), "#FB7185", "#431D3A")}
          ${box(322, 56, 276, 100, t("击穿 (Breakdown: 单热点过期)", "Breakdown (Hot Key Expires)"), t("防御：Singleflight 互斥重建\n+ 逻辑过期字段异步刷新", "Guard: Singleflight mutex lock\nor logical expiration + async refresh"), "#FBBF24", "#3B2810")}
          ${box(616, 56, 276, 100, t("雪崩 (Avalanche: 批量同时失效)", "Avalanche (Mass Expiry / Crash)"), t("防御：TTL 加随机抖动 + 多级 L1\n+ 熔断降级 + 集群高可用", "Guard: Random TTL jitter + L1 local\n+ circuit breaker + cluster HA"), "#38BDF8", "#142D7A")}
          <rect x="28" y="176" width="864" height="96" rx="10" fill="#142D7A" stroke="#34D399" stroke-width="1.2"/>
          <text x="48" y="202" fill="#34D399" font-size="12.5" font-weight="700">${t("分布式锁高阶必考：GC 停顿与 Fencing Token (单调递增凭证)", "Distributed Lock Fencing Token (Surviving GC Pauses)")}</text>
          <text x="48" y="226" fill="#E2EEFF" font-size="12">• ${t("Client 1 拿到 token=33 后发生长 GC STW → 锁过期，Client 2 拿到 token=34 并写存储成功。", "Client 1 holds token=33 then stalls in GC → lock expires; Client 2 gets token=34 and writes to DB.")}</text>
          <text x="48" y="248" fill="#A7F3D0" font-size="12">• ${t("Client 1 醒来写存储：存储层对比 (33 < last_token 34) → 直接拒绝陈旧写入！禁用 KEYS * 改用 SCAN，关闭 THP。", "When Client 1 wakes up with stale token=33, storage rejects (33 < 34)! Use SCAN instead of KEYS * and disable THP.")}</text>
        `);

      case "i10":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("高频中间件合辑：Kafka Outbox/CDC + ES search_after + gRPC L7 LB", "Middleware Trio: Kafka Outbox/CDC, ES search_after & gRPC L7 LB")}</text>
          ${box(28, 56, 286, 112, "Kafka Outbox + CDC + DLQ", t("同本地事务写业务表 + outbox_events\nDebezium WAL 推 Kafka (Key保序)\n毒丸转 Retry/DLQ + CooperativeSticky", "Commit entity + outbox_events together\nDebezium tails WAL → Kafka (idempotent)\nPoison pills → Retry/DLQ; Sticky rebalance"), "#C4B5FD", "#142D7A")}
          ${box(328, 56, 276, 112, "Elasticsearch search_after", t("禁深翻 from+size (O(Shards×N) 爆炸)\n改用 search_after + PIT 游标 O(size)\n精确过滤/聚合用 keyword 勿用 text", "Ban deep `from+size` merge OOM;\nUse `search_after + PIT` in O(size);\nFilter/sort on `keyword`, not `text`"), "#38BDF8", "#142D7A")}
          ${box(618, 56, 274, 112, "gRPC HTTP/2 on K8s", t("ClusterIP L4 只在建连负载，多路复用\n会打死单 Pod! 需 Mesh/Envoy L7 LB\n或 Headless + MAX_CONNECTION_AGE", "L4 ClusterIP pins HTTP/2 multiplexed\nconns to 1 Pod! Use Envoy L7 / client LB\n+ propagate gRPC Deadlines"), "#FBBF24", "#142D7A")}
          <rect x="28" y="186" width="864" height="84" rx="10" fill="#143F34" stroke="#34D399" stroke-width="1.2"/>
          <text x="48" y="212" fill="#34D399" font-size="12.5" font-weight="700">${t("消费端幂等去重最终一致性铁律", "Idempotent Consumer Invariant")}</text>
          <text x="48" y="236" fill="#E2EEFF" font-size="12">${t("Outbox 防丢消息 + Kafka Idempotent Producer (acks=all) 防重发 + 下游按 event_id 唯一键去重 = 工程上可用的 Effectively-Once。", "Outbox prevents lost events + Idempotent Producer stops retries + consumer UNIQUE(event_id) gives effectively-once.")}</text>
        `);

      case "i11":
        return wrap("0 0 920 300", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("云原生内核：K8s 零中断停机、CFS CPU 节流与 AWS EKS 安全基线", "Cloud Native: K8s Probes, Graceful Drain, CFS Throttling & AWS IRSA")}</text>
          ${box(28, 54, 274, 88, "1. K8s Zero-502 Drain", t("preStop sleep 8s 等 Endpoints 摘流\nSIGTERM 停止接新连接并排空存量\nLiveness 绝不检测外部 Redis/DB", "preStop sleep 8s waits for Endpoints\nSIGTERM drains in-flight connections\nNever probe external DB in Liveness"), "#38BDF8")}
          ${box(322, 54, 276, 88, "2. Linux CFS CPU Throttling", t("平均 CPU 35% 但 P99 100ms 尖刺：\n多核 Burst 耗尽 100ms Quota 遭冻结\n排查 nr_throttled 与审慎设 CPU limits", "100ms P99 spikes at 35% CPU avg:\nbursts hit 100ms CFS quota!\nCheck nr_throttled & CPU limits"), "#FB7185", "#431D3A")}
          ${box(618, 54, 274, 88, "3. AWS IRSA & VPC Endpoint", t("ServiceAccount 绑定最小权限 IAM\nS3/DDB 配免费 Gateway Endpoint\n免去高昂 NAT Gateway 数据加工费", "IRSA/Pod Identity per ServiceAccount\nFree S3/DDB Gateway VPC Endpoints\nbypass costly NAT Gateway charges"), "#34D399")}
          <rect x="28" y="164" width="864" height="110" rx="10" fill="#142D7A" stroke="#7DD3FC" stroke-width="1.2"/>
          <text x="48" y="190" fill="#7DD3FC" font-size="12.5" font-weight="700">${t("K8s Pod 调度与扩缩容高阶排障", "K8s Scheduling & Scaling Traps")}</text>
          <text x="48" y="214" fill="#E2EEFF" font-size="12">• ${t("OOMKilled (Exit 137): 容器 RSS + PageCache 超过 memory.limit 触发 cgroup OOM；Java 需开启 MaxRAMPercentage=75%。", "OOMKilled (137): JVM heap + off-heap + PageCache breached memory limit; tune -XX:MaxRAMPercentage.")}</text>
          <text x="48" y="238" fill="#E2EEFF" font-size="12">• ${t("EKS IP 耗尽：每个节点 ENI 可分配私有 IP 上限受实例类型制约；大集群需开启 VPC CNI Prefix Delegation 或 Karpenter 选型。", "EKS ENI IP exhaustion: enable VPC CNI Prefix Delegation and right-size nodes with Karpenter.")}</text>
        `);

      case "i12":
        return wrap("0 0 920 295", `
          <text x="460" y="30" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${t("API 零中断演进 (EMVC)、幂等契约 (409) 与 OpenTelemetry 尾部采样", "API Evolution (EMVC), Idempotency (409) & OTel Tail Sampling")}</text>
          ${box(28, 56, 276, 98, "Expand-Migrate-Verify-Contract", t("1. Expand 兼容加新列/字段\n2. Migrate 双写回填历史数据\n3. Verify 灰度切读并 Contract 删旧", "1. Expand compatibly\n2. Dual-write & backfill\n3. Verify shadow reads → Contract"), "#34D399")}
          ${box(322, 56, 276, 98, t("Idempotency-Key + 409 冲突", "Idempotency-Key & 409 Conflict"), t("持久化 (key, req_hash, status, resp)\n参数哈希不一致 or 并发执行中 → 409\n配 RFC 9457 Problem Details 响应", "Save (key, req_hash, status, resp);\nHash mismatch / in-progress → 409\nEmit RFC 9457 Problem Details"), "#38BDF8")}
          ${box(616, 56, 276, 98, "OTel Tail-Based Sampling", t("按 TraceID 哈希路由至 Collector\n100% 留存 5xx 错误与长尾慢链路\n健康低延迟流量仅 1% 采样省成本", "Route by TraceID to Collectors;\nKeep 100% error & slow traces,\nsample fast 200 OKs at 1%"), "#C4B5FD")}
          <rect x="28" y="176" width="864" height="94" rx="10" fill="#142D7A" stroke="#FBBF24" stroke-width="1.2"/>
          <text x="48" y="202" fill="#FBBF24" font-size="12.5" font-weight="700">${t("系统韧性防雪崩组合拳 (Timeout + Retry+Jitter + Circuit Breaker + Bulkhead)", "Resilience Safeguards")}</text>
          <text x="48" y="226" fill="#E2EEFF" font-size="12">• ${t("游标分页 (created_at, id) 彻底消除 OFFSET 深度翻页的记录漂移与 O(N) 扫描。", "Keyset Cursor Pagination (created_at, id) prevents duplicate rows and O(OFFSET) scans.")}</text>
          <text x="48" y="248" fill="#E2EEFF" font-size="12">• ${t("Kafka 异步链路透传 W3C traceparent Header，与 Prometheus Exemplars 串联指标-链路-日志。", "Propagate W3C traceparent through Kafka headers and link Prometheus Exemplars to traces.")}</text>
        `);

      default:
        return wrap("0 0 800 180", `<text x="400" y="95" text-anchor="middle" fill="#FFFFFF" font-size="16">Diagram ${key}</text>`);
    }
  }
};
