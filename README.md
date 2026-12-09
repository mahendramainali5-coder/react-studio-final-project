# REACT STUDIO

**From Classroom Concepts to Interactive Experiences.**  
*Built to learn. Designed to inspire.*

> **Ulsan College** · Department of **Information Technology** · **React Programming (2026)**  
> **Developers:** Mainali Utsab (`2530108`) & Budha Magar Krishna (`2530112`)

---

## Overview

**REACT STUDIO** is a five-page React JavaScript web portfolio that transforms weekly Ulsan College classroom exercises into three complete, interactive, persistent web applications under one unified navigation architecture:

1. **Home (`/`)** — Flagship introduction with cyan-to-violet hero typography, custom animated React orbital visual, Studio Metrics ribbon, three featured application cards with **live real-asset previews** (fanned real movie posters for CineScope, hardware thumbnails for TechCart, mini Kanban columns for FocusFlow), verified technologies stack, and a *Classroom to Creation* timeline.
2. **Profile (`/profile`)** — Equally prominent developer cards with real student portraits (`utsab.jpg` & `krishna.jpg`), roles, bios, interests, and verified React skills rendered through a single reusable `ProfileCard` component driven by `src/data/students.js`.
3. **CineScope (`/movies`)** — Cinema-grade worldwide movie discovery built on `week12-movie` with asynchronous `fetch()`, **real theatrical movie posters**, **unlimited worldwide movie browsing (25+ pages across Discover, Trending, Popular, and Genres)**, **live worldwide movie search for any film with real posters** (no API key required), optional Live TMDB API support, blurred-backdrop Featured Spotlight hero banner, quick-search suggestion chips, sorting & genre/rating filters, skeleton loaders, error/retry handling, ambient-aura detail modals with cast & trailer links, and persistent Watchlist / Favorites / Watched / Recently Viewed collections.
4. **TechCart (`/shop`)** — Interactive 9-product (3×3) electronics store simulation built on `week6-productList` and `week10-productList`, combining all 6 original classroom hardware photos with 3 matching studio product photos (zero SVGs, zero empty grid slots), Korean Won (`₩`) formatting, search, category/price filters, sorting, product comparison, favorites, coupon discounts (`ULSAN10`, `REACT15`), simulated receipts, and persistent `localStorage` cart state.
5. **FocusFlow (`/tasks`)** — Student productivity manager built on `week9-stateInput`, `week9-toDoApp`, and `week12-todoList` featuring controlled task creation, inline editing, categories, priorities, deadlines with overdue indicators, List & Kanban Board views (To Do / Doing / Done), real-time completion progress, undo deletion, CSV export, and automatic `localStorage` persistence.

---

## Actual Application Screenshots

| Home (Dark Mode) | Home (Light Mode) |
| :---: | :---: |
| ![REACT STUDIO Home Dark](docs/screenshots/home_dark.png) | ![REACT STUDIO Home Light](docs/screenshots/home_light.png) |

| Flagship Apps Preview (Real Posters & Assets) | Profile Page |
| :---: | :---: |
| ![Flagship Applications](docs/screenshots/home_apps.png) | ![Profile Page](docs/screenshots/profile_dark.png) |

| CineScope — Real Theatrical Posters | CineScope — Worldwide Live Search ("Avatar") |
| :---: | :---: |
| ![CineScope Movies](docs/screenshots/movies_dark.png) | ![CineScope Live Search](docs/screenshots/movies_search.png) |

| CineScope Detail Modal (Ambient Backdrop) | TechCart Shopping |
| :---: | :---: |
| ![CineScope Detail Modal](docs/screenshots/movies_detail.png) | ![TechCart Shopping](docs/screenshots/shop_dark.png) |

| FocusFlow List View | FocusFlow Board View |
| :---: | :---: |
| ![FocusFlow List View](docs/screenshots/tasks_dark.png) | ![FocusFlow Board View](docs/screenshots/tasks_board.png) |

---

## React Technologies Used

Strictly aligned with the classroom curriculum (no TypeScript, no Next.js, no Redux):

- **React 19** (Functional Components & JSX)
- **React Router 7** (`HashRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useLocation`)
- **React Hooks** (`useState`, `useEffect`, `useCallback`)
- **Browser `localStorage` API** (`JSON.stringify` / `JSON.parse` auto-persistence for theme, watchlist, favorites, watched history, shopping cart, coupons, and tasks)
- **Fetch API, Debouncing, `AbortController` & `async/await`** (`try / catch / finally` error handling, in-memory response caching, and retry logic)
- **Standard CSS** (CSS custom properties, glassmorphic blurred-backdrop effects, Flexbox, CSS Grid, responsive media queries, reduced-motion support)
- **Vite 6** & **ESLint 9**

---

## Classroom Alignment Summary

Fifteen verified weekly classroom folders from the course archive were integrated directly into REACT STUDIO, including `hello-react`, `introduce-myselt`, `week4-jsx`, `week5-styling`, `week5-CP`, `react-props`, `week6-props-fn`, `week6-productList`, `week9-stateInput`, `week9-toDoApp`, `week10-productList`, `week11-useEffect`, `week11-localStorage`, `week12-movie`, `week12-todoList`, `week13-routerSimple`, `week13-classProject`, and `finalProject-Practice`.

See [COURSE_ALIGNMENT.md](COURSE_ALIGNMENT.md) for the complete file-by-file alignment matrix.

---

## Installation & Running Locally

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run ESLint verification
npm run lint

# 4. Build for production
npm run build

# 5. Preview the production bundle locally
npm run preview
```

---

## Worldwide Movie Discovery & API Configuration (CineScope)

CineScope works **out of the box with zero API keys** while still supporting optional Live TMDB API configuration:

1. **Worldwide Live Discovery & Search (Default — Zero Credentials Required):**
   - Instant flagship catalog (`public/data/demo-movies.json`) backed by **24 local official theatrical posters** (`public/images/posters/m1001.jpg`–`m1024.jpg`/`.png`) for instant offline-safe rendering.
   - Live worldwide browsing across **25+ paginated pages** on **Discover, Trending, Popular, and all Genres** plus **unlimited worldwide live movie search** (Hollywood, Korean cinema, Anime, Bollywood, Classics, and new releases) via `src/projects/movies/movieSearchService.js` using Wikipedia's CORS-enabled public MediaWiki API (`origin=*`, `pilicense=any`) with response caching and `AbortController`.
2. **Optional Live TMDB API Mode (Local Setup):**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Set `VITE_TMDB_TOKEN=<your_own_tmdb_v4_read_access_token>` inside `.env`.
   - Restart `npm run dev`.

> **Security Note:** Variables prefixed with `VITE_` are bundled into client-side JavaScript and visible to anyone inspecting browser network traffic. Never commit `.env` or expose private credentials in public GitHub Pages deployments.

---

## Deployment (GitHub Pages)

The project is preconfigured for GitHub Pages deployment:
- `vite.config.js` uses `base: "./"` so all assets resolve correctly on subpath URLs.
- `src/App.jsx` uses `HashRouter` so browser refreshes and deep links never return 404 on static hosting.
- `.github/workflows/deploy.yml` automates building and deploying `dist/` to GitHub Pages on pushes to `main`.

- **GitHub Repository:** https://github.com/mahendramainali5-coder/react-studio-final-project
- **Live GitHub Pages Demo:** https://mahendramainali5-coder.github.io/react-studio-final-project/

---

## Additional Documentation

- [PROJECT_REPORT.md](PROJECT_REPORT.md) — Complete executive & technical project report
- [COURSE_ALIGNMENT.md](COURSE_ALIGNMENT.md) — Verified classroom source mapping matrix
- [QA_REPORT.md](QA_REPORT.md) — Automated build, lint, and live browser test log
- [STUDY_GUIDE.md](STUDY_GUIDE.md) — Architecture guide, 25 professor Q&A items, 5-minute script, and live demo plan
