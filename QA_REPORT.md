# QA_REPORT.md — REACT STUDIO Verification & Testing Log

**Project:** REACT STUDIO (`final_2530108_2530112`)  
**Institution:** Ulsan College — React Programming (2026)  
**Test Environment:** macOS · Node `v24.14.1` · npm `11.11.0` · Vite `6.4.6` production preview (`http://127.0.0.1:4173/`)  
**Browser Viewports Tested:** Desktop (`1440×900`) and Mobile (`390×844`)

---

## 1. Build, Dependency & Static Analysis Verification

| Check | Command | Actual Result |
| :--- | :--- | :--- |
| Dependency Install | `npm install` | **PASS** — 153 packages installed, `0 vulnerabilities`. |
| ESLint Check | `npm run lint` | **PASS** — `0 errors`, `0 warnings` (after moving shared constants out of JSX component files). |
| Production Build | `npm run build` | **PASS** — 77 modules transformed cleanly (`dist/index.html` 1.06 kB, CSS 36.55 kB, JS 346.18 kB) in `1.79s`. |
| Secret & Credential Scan | Pattern scan of project source | **PASS** — Hardcoded TMDB JWT from `week12-movie` strictly excluded; `.env.example` contains placeholder only; no `.env` file present. |

---

## 2. Live Browser QA Results (`http://127.0.0.1:4173/`)

| # | Test Area | Steps Executed | Observed Result | Status |
| :-: | :--- | :--- | :--- | :-: |
| 1 | **Home Page & Branding** | Loaded `#/` at `1440×900`. Inspected hero headline, college/course badges, both student names & IDs, HeroVisual SVG, and 3 featured application cards. | All required copy (`REACT STUDIO`, `Built to learn.`, `Designed to inspire.`, `Ulsan College`, `Mainali Utsab` `2530108`, `Budha Magar Krishna` `2530112`, `CineScope`, `TechCart`, `FocusFlow`) rendered cleanly. `0` console errors. | **PASS** |
| 2 | **Light & Dark Theme Persistence** | Toggled Dark → Light (`data-theme="light"`), reloaded page, confirmed Light remained active via `localStorage`, toggled back to Dark. | Theme switched immediately and survived full browser reload. | **PASS** |
| 3 | **Profile Page & Routing** | Navigated via navbar `Profile` link (`#/profile`), checked `.nav-link.active`, verified both `ProfileCard` instances, initials avatars (`MU`, `BK`), pending-confirmation notices, and verified skills grid. Reloaded page. | Active nav link highlighted; both cards equally prominent; `#/profile` survived refresh cleanly. | **PASS** |
| 4 | **CineScope Movies (Fetch, Search, Filter, Pagination, Error/Retry, Modal, Persistence)** | Opened `#/movies`. Verified Local Demo Mode banner + `fetch('./data/demo-movies.json')` HTTP 200. Tested Page `1/3` → `2/3` → `1/3`, search `"Interstellar"` → `Reset`, `Test Error/Retry` → `Retry Request`, Watchlist + Favorites reload persistence, and `MovieDetailModal` (cast + trailer link + `Escape` close). | All 9 rendered `<img>` posters loaded (`0` failed requests). Error banner and Retry recovery worked. Watchlist `(1)` and Favorites `(1)` survived reload. Cast (`Matthew McConaughey`, `Anne Hathaway`, etc.) and trailer link verified inside modal. | **PASS** |
| 5 | **TechCart Shop (Assets, Cart Math, Coupon, Receipt, Persistence)** | Opened `#/shop`. Verified all 8 product images (`6` reused classroom assets + `2` SVG accessories) loaded cleanly (`naturalWidth > 0`). Added Ultrabook Pro Laptop (`₩1,200,000`) + Tactile Mechanical Keyboard (`₩89,000`), increased Keyboard qty to `2`, applied coupon `ULSAN10`, reloaded page, generated Simulated Order Receipt. | Exact verified math: `Items (3)`, Subtotal `₩1,378,000`, `Discount (10%) −₩137,800`, `Total ₩1,240,200`. Persisted cleanly across reload. Simulated receipt modal displayed matching `ORDER REF` and totals. | **PASS** |
| 6 | **FocusFlow Tasks (Validation, CRUD, Stats, Board View, Persistence)** | Opened `#/tasks`. Checked initial stats (`4 total / 1 completed / 3 remaining / 25%`). Submitted empty input (verified validation alert). Added `"Verify Final Submission ZIP"` (`Project`, `High`), reloaded page, verified persistence (`5 total / 1 completed / 4 remaining / 20%`). Switched to Kanban `Board` view (`To Do: 3`, `Doing: 1`, `Done: 1`). | Validation blocked empty submit with clear alert. New task persisted across reload and stats recalculated accurately. Both List and Board views rendered cleanly. | **PASS** |
| 7 | **404 Fallback Route** | Navigated directly to `#/invalid-route`. | `404 — Page Not Found` page rendered with working `Back to Home` link (`#/`). | **PASS** |
| 8 | **Mobile Responsiveness (`390×844`)** | Resized to `390×844` on `#/`. Measured horizontal bounds and tested hamburger drawer toggle (`aria-expanded` toggle + 5 links visible). | `0` horizontal overflow (`html`, `body`, `header`, `main`, `footer` all `width: 390px`, `x: 0`). Mobile drawer opened and closed cleanly. | **PASS** |

---

## 3. Session Health Metrics

- **Browser Console Errors:** `0`
- **Uncaught Page Errors:** `0`
- **Broken Images (`naturalWidth === 0`):** `0`
- **Failed Network Requests:** `0`

---

## 4. Visual Refinements Applied After Screenshot Inspection

Reviewing the captured `1440×900` and `390×844` screenshots surfaced two small visual details that were immediately corrected and rebuilt:
1. **Home Hero Author Initials Contrast:** `.author-chip span` was overriding `.author-dot` text color with muted slate. Scoped `.author-chip .author-dot` to `#04101a` with `font-weight: 800` for crisp legibility in both Dark and Light themes.
2. **TechCart Card Button Spacing:** Tightened `.product-card-actions` gap (`6px`) and button padding (`6px 9px`, `0.78rem`) so `Add (1 in cart)`, `Specs`, and `⇄` maintain comfortable breathing room on 3-column desktop grids.

---

## 5. Honest Scope & Untested Items

- **Live TMDB API Network Call:** Because no private TMDB token was committed or exposed, live requests to `api.themoviedb.org` were **not** executed during QA; CineScope's `fetch()` pipeline was verified in **Local Demo Mode** (`./data/demo-movies.json`) alongside simulated error/retry recovery. Live TMDB mode activates automatically when a student sets `VITE_TMDB_TOKEN` in a local `.env` file.
- **GitHub Pages Deployment:** Published to https://github.com/mahendramainali5-coder/react-studio-final-project and deployed via GitHub Actions (`deploy.yml`) to https://mahendramainali5-coder.github.io/react-studio-final-project/.
