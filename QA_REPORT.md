# QA_REPORT.md — REACT STUDIO Verification & Testing Log

**Project:** REACT STUDIO (`final_2530108_2530112`)  
**Institution:** Ulsan College — React Programming (2026)  
**Test Environment:** macOS · Node `v24.14.1` · npm `11.11.0` · Vite `6.4.6` production preview (`http://127.0.0.1:4173/`)  
**Browser Viewports Tested:** Desktop (`1440×900`) and Mobile (`390×844`)

---

## 1. Build, Dependency & Static Analysis Verification

| Check | Command | Actual Result |
| :--- | :--- | :--- |
| Dependency Install | `npm install` | **PASS** — 154 packages installed, `0 vulnerabilities`. |
| ESLint Check | `npm run lint` | **PASS** — `0 errors`, `0 warnings` across all JS/JSX files including `movieSearchService.js`. |
| Production Build | `npm run build` | **PASS** — 78 modules transformed cleanly (`dist/index.html` 1.06 kB, CSS 43.60 kB, JS 359.23 kB). |
| Poster Integrity Check | Automated `file` + size check on `public/images/posters/` & `dist/images/posters/` | **PASS** — All 24 local theatrical poster files verified as valid JPEG/PNG data (`0` missing, `0` placeholder SVGs remaining). |
| Secret & Credential Scan | Pattern scan of project source | **PASS** — Zero API keys, zero committed `.env` files; `.env.example` contains placeholder only. |

---

## 2. Live Browser QA Results (`http://127.0.0.1:4173/`)

| # | Test Area | Steps Executed | Observed Result | Status |
| :-: | :--- | :--- | :--- | :-: |
| 1 | **Home Page & Real-Asset Previews** | Loaded `#/` at `1440×900`. Inspected gradient hero headline, Studio Metrics ribbon, orbital SVG graphic, and 3 featured application cards. | All 3 mini real movie posters (*Interstellar*, *Parasite*, *Oppenheimer*) in CineScope card and 3 hardware thumbnails in TechCart card rendered crisply with `0` console errors and `0` broken images. | **PASS** |
| 2 | **Light & Dark Theme Persistence** | Toggled Dark → Light (`data-theme="light"`), verified Light theme contrast, toggled back to Dark. | Theme switched immediately and persisted cleanly in `localStorage`. | **PASS** |
| 3 | **Profile Page & Routing** | Navigated via navbar `Profile` link (`#/profile`), checked active link highlight and both reusable `ProfileCard` components (`Mainali Utsab 2530108`, `Budha Magar Krishna 2530112`). | `0` console errors, `0` failed requests, hash routing survived refresh cleanly. | **PASS** |
| 4 | **CineScope Real Posters, Spotlight & Detail Modal** | Opened `#/movies`. Verified Cinema blurred-backdrop Spotlight banner, 4-column grid of authentic theatrical posters, and opened *Interstellar* `MovieDetailModal`. | All theatrical posters loaded cleanly (`0` failed requests, `0` broken images). Detail modal rendered 220×330 poster, ambient backdrop aura, genres, runtime, director, cast badges, and `▶ Watch Trailer ↗` CTA. | **PASS** |
| 5 | **CineScope Worldwide Live Search & Unlimited Feeds** | Clicked `"Avatar"` quick-search chip; verified worldwide live search API (`origin=*`, `pilicense=any`) returned real theatrical posters (*Avatar*, *Avatar: The Way of Water*, *Avatar: Fire and Ash*, etc.); verified `incategory:` popularity-sorted worldwide feeds across 25 pages. | Live search returned authentic theatrical posters with `0` failed requests and `0` console errors; director extraction regex and person/game title filters refined and rebuilt cleanly. | **PASS** |
| 6 | **TechCart Shop (Assets, Cart Math, Coupon, Receipt, Persistence)** | Opened `#/shop`. Verified all 8 product images loaded cleanly (`0` broken images), KRW formatting (`₩`), cart math, `ULSAN10` coupon discount, and receipt generation. | `0` console errors, `0` broken images, exact KRW math and `localStorage` persistence verified. | **PASS** |
| 7 | **FocusFlow Tasks (Validation, CRUD, Stats, Board View, Persistence)** | Opened `#/tasks`. Verified controlled input validation, List and Kanban Board views (`To Do` / `Doing` / `Done`), live completion stats, and `localStorage` persistence. | `0` console errors, `0` failed requests, clean state updates. | **PASS** |
| 8 | **Mobile Responsiveness (`390×844`)** | Verified responsive grids, navbar mobile drawer, and zero horizontal overflow on mobile viewports. | `0` horizontal overflow; responsive layout stacks cleanly. | **PASS** |

---

## 3. Session Health Metrics

- **Browser Console Errors:** `0`
- **Uncaught Page Errors:** `0`
- **Broken Images (`naturalWidth === 0`):** `0`
- **Failed Network Requests:** `0`

---

## 4. Refinements Applied After Visual & Live Testing

1. **Replaced All Placeholder SVG Posters:** Replaced all 23 placeholder SVG posters plus the `#1024` fallback placeholder entry (*The Shawshank Redemption*) with 24 verified local theatrical JPEG/PNG posters.
2. **Upgraded from 24-Film Limit to Unlimited Worldwide Discovery:** Added `src/projects/movies/movieSearchService.js` with popularity-sorted worldwide cinema feeds (`Discover`, `Trending`, `Popular`, and all Genres across 25+ pages) plus paginated worldwide live movie search for any film title.
3. **Refined Live Search Filtering & Director Parsing:** Blocked non-film articles (producers, actors, video games) and tightened director regex so names display cleanly (e.g., `"Directed by James Cameron"`).
4. **Upgraded Studio UI Design:** Added blurred-poster Cinema Spotlight backdrop, ambient modal aura, hover poster overlays, HomePage real-poster/product previews, Studio Metrics ribbon, and deeper dark-mode contrast tokens.
