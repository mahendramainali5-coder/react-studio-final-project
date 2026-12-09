# REACT STUDIO

**From Classroom Concepts to Interactive Experiences.**  
*Built to learn. Designed to inspire.*

> **Ulsan College** · Department of **Information Technology** · **React Programming (2026)**  
> **Developers:** Mainali Utsab (`2530108`) & Budha Magar Krishna (`2530112`)

---

## Overview

**REACT STUDIO** is a five-page React JavaScript web portfolio that transforms weekly Ulsan College classroom exercises into three complete, interactive, persistent web applications under one unified navigation architecture:

1. **Home (`/`)** — Flagship introduction, custom React orbital visual, three featured application cards, verified technologies stack, and a *Classroom to Creation* timeline.
2. **Profile (`/profile`)** — Equally prominent developer cards rendered through a single reusable `ProfileCard` component driven by `src/data/students.js`, plus a shared verified React skills section.
3. **CineScope (`/movies`)** — Cinematic movie discovery built on `week12-movie` with asynchronous `fetch()`, Live TMDB API support + clearly labeled Local Demo Mode, search, genre/rating filters, pagination, skeleton loaders, error/retry handling, detail modals with cast & trailer links, and persistent Watchlist / Favorites / Watched / Recently Viewed collections.
4. **TechCart (`/shop`)** — Interactive electronics store simulation built on `week6-productList` and `week10-productList`, reusing all 6 original classroom hardware images with Korean Won (`₩`) formatting, search, category/price filters, sorting, product comparison, favorites, coupon discounts (`ULSAN10`, `REACT15`), simulated receipts, and persistent `localStorage` cart state.
5. **FocusFlow (`/tasks`)** — Student productivity manager built on `week9-stateInput`, `week9-toDoApp`, and `week12-todoList` featuring controlled task creation, inline editing, categories, priorities, deadlines with overdue indicators, List & Kanban Board views (To Do / Doing / Done), real-time completion progress, undo deletion, CSV export, and automatic `localStorage` persistence.

---

## Actual Application Screenshots

| Home (Dark Mode) | Home (Light Mode) |
| :---: | :---: |
| ![REACT STUDIO Home Dark](docs/screenshots/home_dark.png) | ![REACT STUDIO Home Light](docs/screenshots/home_light.png) |

| Profile Page | CineScope Movies |
| :---: | :---: |
| ![Profile Page](docs/screenshots/profile_dark.png) | ![CineScope Movies](docs/screenshots/movies_dark.png) |

| CineScope Detail Modal | TechCart Shopping |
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
- **Fetch API & `async/await`** (`try / catch / finally` error handling & retry logic)
- **Standard CSS** (CSS custom properties, Flexbox, CSS Grid, responsive media queries, reduced-motion support)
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

## API Configuration (CineScope)

CineScope supports two transparent data modes:

1. **Local Demo Mode (Default — No Credentials Required):**  
   When no TMDB token is configured, CineScope executes a genuine `fetch('./data/demo-movies.json')` request to load a 24-film curated catalog with custom poster assets (plus 1 intentional missing-poster entry to demonstrate fallback UI).
2. **Live TMDB API Mode (Optional Local Setup):**  
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Set `VITE_TMDB_TOKEN=<your_own_tmdb_v4_read_access_token>` inside `.env`.
   - Restart `npm run dev`.

> **Security Note:** Variables prefixed with `VITE_` are bundled into client-side JavaScript and visible to anyone inspecting browser network traffic. Never commit `.env` or expose private credentials in public GitHub Pages deployments.
>
> *This product uses the TMDB API but is not endorsed or certified by TMDB.*

---

## Deployment (GitHub Pages)

The project is preconfigured for GitHub Pages deployment:
- `vite.config.js` uses `base: "./"` so all assets resolve correctly on subpath URLs.
- `src/App.jsx` uses `HashRouter` so browser refreshes and deep links never return 404 on static hosting.
- `.github/workflows/deploy.yml` automates building and deploying `dist/` to GitHub Pages on pushes to `main`.

- **GitHub Repository:** https://github.com/mahendramainali5-coder/react-studio-final-project
- **Live GitHub Pages Demo:** https://mahendramainali5-coder.github.io/react-studio-final-project/

---

## Known Limitations & Pre-Submission Notes

- **Student Personal Info:** Hobbies and optional personal portraits in `src/data/students.js` are marked `[To be confirmed by student before final submission]` so no personal information was invented.
- **Educational Shopping Simulation:** TechCart performs client-side calculations and generates simulated receipts only — no real payments, authentication, or backend databases exist.
- **Public Demo Movie API:** Public deployments without a configured `VITE_TMDB_TOKEN` automatically operate in clearly labeled Local Demo Mode to avoid exposing private API tokens.

---

## Additional Documentation

- [COURSE_ALIGNMENT.md](COURSE_ALIGNMENT.md) — Verified classroom source mapping matrix
- [QA_REPORT.md](QA_REPORT.md) — Automated build, lint, and live browser test log
- [STUDY_GUIDE.md](STUDY_GUIDE.md) — Architecture guide, 25 professor Q&A items, 5-minute script, and live demo plan
