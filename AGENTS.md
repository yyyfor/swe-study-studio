# AGENTS.md — Senior SWE StudyStudio (`swe-study-studio`)

This repository is a **zero-build static web workspace** hosting four bilingual (`zh` / `en`) KnowPi interactive learning studios (`index.html`, `interview.html`, `sysdesign.html`, `quant.html`, `ddia.html`).

## Architecture & File Map

- **Shared Styling:**
  - `styles.css` — Base responsive grid, theme tokens, lightbox modal, and DDIA 2e chapter styling.
  - `quant.css` — Warm-cream KnowPi palette (`--kp-canvas: #FAF8F5`, `--kp-purple: #6D38FF`, `--kp-green: #5D8B68`, `--kp-cobalt: #1D3FA3`), `.kp-topbar`, `.kp-rail`, `.kp-reader`, `.courses-grid`, `.kp-code-tabs`, `.kp-qa-card`, `.kp-sd-stage-bar`, and `.kp-capacity-grid`.
- **Track 0 — Hub:** `index.html`, `hub.js`
- **Track 1 — Interview Studio:** `interview.html`, `interview-app.js`, `interview-data-p1.js`, `interview-data-p2.js`, `interview-diagrams.js`
- **Track 2 — System Design Studio:** `sysdesign.html`, `sysdesign-app.js`, `sysdesign-data-p1.js`, `sysdesign-data-p2.js`, `sysdesign-diagrams.js`
- **Track 3 — Quant Finance:** `quant.html`, `quant-app.js`, `quant-knowpi-lessons.js`, `quant-data-p1.js`, `quant-data-p2.js`, `quant-diagrams.js`, `quant-quizzes.js`
- **Track 4 — DDIA 2e:** `ddia.html`, `app.js`, `data.js`, `diagrams.js`, `quizzes.js`

## Non-Negotiable Engineering Invariants

1. **Zero Build / Subpath-Safe Paths:** Keep all `href` and `src` references strictly **relative** (never prefix with `/` like `/styles.css`), because production is served under the Nginx subpath `/study/` (`https://www.yuanhaocheng.top/study/`).
2. **Full Bilingual Parity (`zh` & `en`):** Every new module, Q&A, MCQ (`options.zh` and `options.en` each length 4), cheatsheet card, and cobalt-blue SVG diagram (`render(key, lang)`) must support `studyhub_lang_v1` (`zh` | `en`).
3. **Theme Sync & Active Classes:** Respect `ddia2e_theme_v1` (`light` | `dark`) via `[data-theme="dark"]` CSS custom properties, and preserve `.is-active, .active` selectors in `quant.css`.
4. **`localStorage` Key Isolation:** Keep state keys scoped per track (`interview_*`, `sysdesign_*`, `quant_*`, `ddia2e_*`) so `hub.js` aggregates accurate cross-track progress.

## Verification & Deployment

Run a fast Node check before committing or deploying:

```bash
node -e '
const fs = require("fs"), vm = require("vm");
for (const f of fs.readdirSync(".").filter(x => x.endsWith(".js"))) {
  new vm.Script(fs.readFileSync(f, "utf8"), { filename: f });
}
console.log("All JS scripts parsed cleanly.");
'
```

Deploy static assets safely to `https://www.yuanhaocheng.top/study/` via `./scripts/deploy.sh` (excludes `.git/`, `.agents/`, `AGENTS.md`, `README.md`, `scripts/`, and never touches `/var/www/yuanhaocheng/knowledge/`).
