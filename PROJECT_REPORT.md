# REACT STUDIO — Final Project Report

**Course:** React Programming (2026)  
**Institution:** Ulsan College — Department of Information Technology  
**Project Title:** REACT STUDIO (*From Classroom Concepts to Interactive Experiences*)  
**Developers:**
- **Mainali Utsab** — Student ID: `2530108`
- **Budha Magar Krishna** — Student ID: `2530112`

**Live Deployment & Repository:**
- **GitHub Repository:** https://github.com/mahendramainali5-coder/react-studio-final-project
- **Live GitHub Pages Demo:** https://mahendramainali5-coder.github.io/react-studio-final-project/

---

## 1. Executive Summary

**REACT STUDIO** is a production-quality, five-page React 19 web portfolio that consolidates 15 weekly Ulsan College React Programming classroom exercises into three cohesive, interactive, persistent web applications under one unified React Router 7 shell:

1. **CineScope (`/movies`)** — Worldwide movie discovery application featuring **authentic theatrical movie posters**, **unlimited multi-page worldwide movie browsing (25+ pages across Discover, Trending, Popular, and Genres)**, **live worldwide search for any film title**, blurred-backdrop Cinema Spotlight hero, detail modals with trailers & cast, and persistent `localStorage` Watchlist / Favorites / Watched / Recently Viewed shelves.
2. **TechCart (`/shop`)** — Interactive electronics store simulation reusing classroom product imagery with Korean Won (`₩`) currency formatting, search, filtering, sorting, product comparison modal, favorites, coupon discounts (`ULSAN10`, `REACT15`), simulated receipts, and persistent cart state.
3. **FocusFlow (`/tasks`)** — Student productivity workspace supporting controlled task creation, inline editing, priorities, categories, deadlines, real-time analytics progress bar, List and Kanban Board (`To Do` / `Doing` / `Done`) views, undo delete, CSV export, and automatic `localStorage` persistence.

---

## 2. System Architecture & Technology Stack

REACT STUDIO adheres strictly to the classroom JavaScript/JSX curriculum (zero TypeScript, zero Redux, zero heavy third-party UI libraries):

| Layer | Technology / Pattern | Implementation Details |
| :--- | :--- | :--- |
| **Core UI** | React 19 (Functional Components & JSX) | Modular components in `src/comp/`, `src/pages/`, and `src/projects/` |
| **Routing** | React Router 7 (`HashRouter`) | 5 primary routes (`/`, `/profile`, `/movies`, `/shop`, `/tasks`) + `NotFoundPage` (`*`) with `RouteObserver` for `document.title` and scroll restoration |
| **State & Hooks** | `useState`, `useEffect`, `useCallback` | Controlled forms, debounced live search (`280ms`), `AbortController` cleanup, global toast notification queue |
| **Persistence** | Browser `localStorage` (`src/utils/storage.js`) | Safe JSON serialization for Dark/Light theme, CineScope collections, TechCart cart/coupons/favorites, and FocusFlow tasks |
| **Asynchronous Data** | Native `fetch()` + `async/await` | Local flagship catalog (`public/data/demo-movies.json`) + CORS-enabled worldwide Wikipedia MediaWiki API (`movieSearchService.js`) with in-memory caching + optional Live TMDB v4 Bearer API |
| **Styling** | Standard CSS Custom Properties | `theme.css` (Dark/Light tokens), `global.css`, `layout.css`, and app-scoped stylesheets (`movies.css`, `shop.css`, `tasks.css`) |
| **Build & CI/CD** | Vite 6, ESLint 9, GitHub Actions | `base: "./"` relative build + `.github/workflows/deploy.yml` automated GitHub Pages deployment |

---

## 3. Key Feature Highlights & Recent Upgrades

### 3.1 Authentic Theatrical Movie Posters & Unlimited Worldwide Discovery (CineScope)
- **All 24 Flagship Local Posters Upgraded:** Replaced every placeholder SVG poster (`m1001.svg`–`m1023.svg`) and the missing-poster demo placeholder (`#1024`, replaced with *The Shawshank Redemption*) with 24 verified local theatrical JPEG/PNG movie posters stored under `public/images/posters/`.
- **Unlimited Worldwide Browse & Search (`src/projects/movies/movieSearchService.js`):**
  - Removed the 24-film limit: **Discover, Trending, Popular, and all Genre filters** dynamically stream popularity-sorted worldwide movies across **25+ pages** with real theatrical posters.
  - **Live Worldwide Search:** Searching any movie title (e.g., *Avatar*, *Titanic*, *Avengers*, *Train to Busan*, *Joker*, *3 Idiots*, *Demon Slayer*) fetches live matches with authentic theatrical posters, release year, director extraction, synopsis, and YouTube trailer search link — working out of the box with zero API keys required.
  - **In-Memory Caching & Cancellation:** Uses a `Map` response cache plus `AbortController` and `280ms` input debouncing for smooth, race-condition-free performance.
  - **Automatic Saved-Poster Sync:** Any previously saved Watchlist, Favorites, or Recently Viewed items in `localStorage` automatically update to the new real poster paths.

### 3.2 Studio-Grade Visual Design Enhancements
- **HomePage Flagship Upgrade:**
  - Multi-stop cyan-to-violet gradient hero accent (`Designed to inspire.`), direct `Launch CineScope` CTA, and a 4-card **Studio Metrics Ribbon**.
  - **Real-Asset Application Preview Cards:** Replaced abstract placeholder bars with a fanned 3-poster showcase (*Interstellar*, *Parasite*, *Oppenheimer*) for CineScope, hardware thumbnails (*Laptop*, *Phone*, *Monitor*) for TechCart, and color-coded miniature Kanban columns for FocusFlow.
- **CineScope Cinema-Grade UI:**
  - **Blurred-Backdrop Featured Spotlight Hero:** Uses the active movie's real theatrical poster as a softly blurred ambient cinema backdrop behind a high-contrast glass gradient scrim, complete with rating, year, runtime, genre badges, director credit, and `▶ Watch Trailer ↗` CTA.
  - **Interactive Cinema Cards:** Hover zoom, bottom gradient scrim with quick metadata reveal, glassmorphic gold rating pill (`backdrop-filter: blur(8px)`), `LIVE` / `Watched` pills, and tactile collection toggles.
  - **Ambient Detail Modal:** Subtle blurred poster aura behind the 220×330 poster, cast chips, trailer button, and full keyboard `Escape` support.
  - **Quick-Search Suggestion Chips & Sorting:** One-click chips (*Interstellar*, *Avatar*, *Titanic*, *Avengers*, *Train to Busan*, *Joker*, *Parasite*) plus `Featured`, `Highest Rated`, `Newest First`, and `Title (A–Z)` sorting.

- **Studio Profile & Complete Asset Polish:**
  - Added official student portraits (`public/images/team/utsab.jpg` for **Mainali Utsab** and `public/images/team/krishna.jpg` for **Budha Magar Krishna**) exclusively inside their developer profile cards on `/profile`, along with complete roles, bios, and interests (zero remaining placeholder warnings).
  - Upgraded **TechCart** to a complete, symmetric **9-product (3×3)** grid with studio product photographs (`headphones.jpg`, `usbhub.jpg`, `webcam.jpg`) replacing the 2 vector placeholders and filling the 9th grid slot.
  - Balanced **FocusFlow** with 6 initial tasks evenly distributed across `To Do` (2), `Doing` (2), and `Done` (2).

---

## 4. Classroom Curriculum Alignment

REACT STUDIO integrates 15 verified weekly Ulsan College React exercises:
- **Weeks 3–4 (`hello-react`, `introduce-myselt`, `week4-jsx`):** Modular JSX shell, brand header, developer metadata.
- **Weeks 5–6 (`week5-styling`, `week5-CP`, `react-props`, `week6-props-fn`, `week6-productList`):** Reusable `ProfileCard`, prop callbacks, product grids, and CSS architecture.
- **Weeks 9–10 (`week9-stateInput`, `week9-toDoApp`, `week10-productList`):** Controlled inputs, task CRUD, KRW shopping cart math (`find`, `map`, `filter`, `reduce`).
- **Weeks 11–12 (`week11-useEffect`, `week11-localStorage`, `week12-movie`, `week12-todoList`):** Asynchronous `fetch()`, error/retry handling, theme toggle, and automatic `localStorage` persistence.
- **Week 13 & Capstone (`week13-routerSimple`, `week13-classProject`, `finalProject-Practice`):** Multi-page React Router navigation with `NavLink`, `HashRouter`, and 404 fallback.

---

## 5. Quality Assurance & Verification Summary

| Verification Gate | Result | Details |
| :--- | :---: | :--- |
| `npm run lint` (ESLint 9) | **PASS** | `0 errors`, `0 warnings` |
| `npm run build` (Vite 6) | **PASS** | 78 modules bundled cleanly (`dist/` ready for GitHub Pages) |
| Local Poster Validation | **PASS** | 24/24 valid JPEG/PNG theatrical posters in `public/` & `dist/` |
| Live Browser Audit (`1440×900`) | **PASS** | `0` console errors, `0` broken images, `0` failed network requests across all 5 routes |
| Worldwide Live Search Test (`Avatar`) | **PASS** | Returned live theatrical posters and real film metadata cleanly |
| Security & Secrets Audit | **PASS** | `0` hardcoded tokens, `0` committed `.env` files |

---

## 6. Submission Deliverables

1. **`final_2530108_2530112/`** — Complete React + Vite project folder (ready for Visual Studio Code and GitHub).
2. **`final_2530108_2530112.zip`** — Clean submission archive excluding `node_modules`, `.git`, `dist`, and `.env`.
3. **`final_2530108_2530112_Report.pptx`** — Updated 14-slide 16:9 presentation deck featuring the latest real-poster and UI screenshots.
4. **`PROJECT_REPORT.md`, `README.md`, `COURSE_ALIGNMENT.md`, `QA_REPORT.md`, `STUDY_GUIDE.md`** — Full academic & technical documentation bundled inside the project repository.
