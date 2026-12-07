# Senior SWE StudyStudio (`swe-study-studio`)

Bilingual (**中文 / English**) zero-build interactive KnowPi learning studio for Senior & Staff Software Engineers, hosted live at [`https://www.yuanhaocheng.top/study/`](https://www.yuanhaocheng.top/study/).

## 4 Learning Tracks

| Track | Entry File | Coverage |
| :--- | :--- | :--- |
| **Unified 4-Track Hub** | `index.html` (+ `hub.js`) | 2×2 track showcase with live `localStorage` progress & 6-row Cross-Track Engineering Bridge |
| **Track 1 · Technical Interview Studio** | `interview.html` | Java 21 / Python / Kotlin runtimes, DSA & `J1`–`J5` coding labs, K8s/AWS EKS/OTel, PG/Redis/Kafka/ES/gRPC · 60 Q&As, 36 MCQs, 13 SVGs, 20 cheatsheet rules |
| **Track 2 · System Design Studio** | `sysdesign.html` | `sd00` 45m Playbook, `sd01` 9 KB Caching Failure Modes, 10 deep cases (`Preparation → Thinking → Solution → Drills`), Comparison Matrix, 13 SVGs, 36 MCQs |
| **Track 3 · Quant Finance Studio** | `quant.html` | QuantMemo Route 03 (22 micro-lessons, 512 topics, 17 cobalt SVGs, 48+ exercises, Feynman notes) |
| **Track 4 · DDIA 2e Visual Guide** | `ddia.html` | Designing Data-Intensive Applications (2e): 3 parts, 14 chapters, 15 architecture diagrams, 70 takeaways, 42 quizzes |

## Local Preview

```bash
python3 -m http.server 8765 --directory .
# Open http://localhost:8765/index.html
```

## Validation & Deployment

- Syntax & diagram integrity verification: check JS files with Node `vm` and ensure every HTML page renders relative assets without leading `/` paths.
- Production deploy (to `43.167.216.37` at `/var/www/yuanhaocheng/study/`, leaving `/var/www/yuanhaocheng/knowledge/` untouched):

```bash
./scripts/deploy.sh
```
