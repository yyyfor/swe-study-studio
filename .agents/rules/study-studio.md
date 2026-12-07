---
trigger: always_on
description: Guardrails for editing datasets, SVGs, CSS, and deploying swe-study-studio
---

# StudyStudio Workspace Rules

- **Relative Links Only:** Always use relative paths (`styles.css`, `interview.html#i01`) so both local `http://localhost:8765/` and production `https://www.yuanhaocheng.top/study/` resolve identically.
- **No Unbuilt Toolchains:** Keep everything plain static HTML, CSS, and vanilla ES2020+ browser scripts attached to `window.*`. Do not introduce bundlers or external npm runtime dependencies.
- **Diagram Contrast:** Keep diagrams on `#1D3FA3` cobalt canvas (`#142D7A` / `#2449B8` panels) with clear clickable `data-jump` targets on panoramas.
- **Deploy Boundary:** Only sync static site files to `/var/www/yuanhaocheng/study/` via `scripts/deploy.sh`. Never overwrite or modify `/var/www/yuanhaocheng/knowledge/` or `/var/www/yuanhaocheng/child-care/`.
