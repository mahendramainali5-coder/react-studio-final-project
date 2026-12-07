# COURSE_ALIGNMENT.md — REACT STUDIO Source Alignment Matrix

**Institution:** Ulsan College — Department of Information Technology  
**Course:** React Programming (2026)  
**Project:** REACT STUDIO (*From Classroom Concepts to Interactive Experiences*)  
**Students:** Mainali Utsab (`2530108`) & Budha Magar Krishna (`2530112`)  

---

## 1. Classroom Source Verification Summary

All 18 project folders inside the supplied `React.zip` archive were inspected directly (excluding `node_modules`, `dist`, and build artifacts).

**Verified classroom folders present in `React.zip`:**
1. `hello-react`
2. `introduce-myselt`
3. `week4-jsx`
4. `week5-styling`
5. `week5-CP`
6. `react-props`
7. `week6-props-fn`
8. `week6-productList`
9. `week9-stateInput`
10. `week9-toDoApp`
11. `week10-productList`
12. `week11-useEffect`
13. `week11-localStorage`
14. `week12-movie`
15. `week12-todoList`
16. `week13-routerSimple`
17. `week13-classProject`
18. `finalProject-Practice`

> **Source Integrity Note:** No separate professor assignment image file (`.png`/`.jpg`/`.pdf`) was bundled inside `React.zip`. All alignment claims below are verified strictly against the actual JavaScript/JSX/CSS source files in those 18 folders, alongside the official assignment structure reflected in `finalProject-Practice` and the project specification.

> **Security & Privacy Audit Findings:**
> - `week12-movie/src/App.jsx` contained a hardcoded TMDB Bearer JWT token. This credential was **strictly excluded** from REACT STUDIO and replaced with `import.meta.env.VITE_TMDB_TOKEN` plus a clearly labeled Local Demo Mode.
> - Several early weekly exercises (`hello-react`, `introduce-myselt`, `week4-jsx`, `week5-CP`, `week6-props-fn`, `week9-stateInput`, `finalProject-Practice`) contained personal names, photos, or handles belonging to other classmates. All third-party personal data and photos were **strictly excluded**.
> - `week12-todoList/src/components/TodoListAdvanced.jsx` was an empty (`0` byte) file in the archive; accordingly, we credit only `TodoListSimple.jsx` as the verified Week 12 implementation.

---

## 2. Source Alignment Matrix (15 Classroom Projects Integrated)

| Original Classroom Folder | Original Component / File | Verified React Concept Taught | Where Reused in REACT STUDIO | Improvements Introduced |
| :--- | :--- | :--- | :--- | :--- |
| `hello-react` | `src/App.jsx` | Functional component syntax, JSX rendering, static image loading | `src/App.jsx`, `src/pages/HomePage.jsx` | Upgraded into semantic multi-page application shell with custom SVG brand emblem and responsive layout. |
| `introduce-myselt` | `src/App.jsx` | Personal profile markup with portrait, heading, and metadata | `src/pages/ProfilePage.jsx` | Replaced hardcoded personal data with a structured, editable `src/data/students.js` file for both official team members with initials avatars. |
| `week4-jsx` | `src/App.jsx`, `src/comp/Header.jsx`, `src/comp/Profile.jsx` | React Fragments (`<>...</>`), JSX expressions (`{variable}`), component composition | `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/pages/ProfilePage.jsx` | Fixed semantic `<header>` tag usage (the classroom file mistakenly nested `<Header>` inside itself), clean reusable header/footer components. |
| `week5-styling` | `src/component/External.jsx`, `External.css`, `Inline.jsx`, `ObjectMethod.jsx` | External CSS with `className`, inline style objects, JavaScript style objects | `src/styles/theme.css`, `src/styles/layout.css`, per-app stylesheets | Unified into a maintainable CSS custom properties design system supporting persistent Light/Dark themes and reduced-motion accessibility. |
| `week5-CP` | `src/comp/StudentIntro.jsx`, `src/App.css` | Reusable profile card component (`props`), Flexbox card layout, circular avatar | `src/components/ProfileCard.jsx`, `src/pages/ProfilePage.jsx` | Evolved `StudentIntro` into `ProfileCard` supporting both students equally, initials-based SVG/CSS avatars, skill badges, and clear pending-confirmation markers. |
| `react-props` | `src/comp/Student.jsx`, `src/comp/StudentDest.jsx` | Passing `props` and props destructuring (`{ name, major, ... }`) | `ProfileCard.jsx`, `MovieCard.jsx`, `ProductCard.jsx`, `TaskItem.jsx` | Applied clean props destructuring consistently across every reusable UI component. |
| `week6-props-fn` | `src/comp/Child.jsx`, `Child2.jsx`, `Student.jsx` | Passing callback functions as props (`onClick={() => callback(arg)}`) | All three applications (`onSelect`, `onAddToCart`, `onToggleTask`, `onDeleteTask`) | Replaced browser `alert()` dialogs with accessible state updates, inline dialogs, and non-blocking toast notifications. |
| `week6-productList` | `src/comp/ProductList.jsx`, `src/comp/ProductCard.jsx`, `public/img/{Keyboard.jpg,Monitor.png,Mouse.jpg}` | Product array `.map()` rendering with `key`, reusable `ProductCard`, product image assets | `src/projects/shop/` (`TechCart`), `public/images/products/` | Reused all 3 original hardware assets (`Keyboard.jpg`, `Monitor.png`, `Mouse.jpg`) with responsive grid cards, categories, stock badges, and detail modal. |
| `week9-stateInput` | `src/Comp/HideShow.jsx`, `ObjectState.jsx`, `InputTagState.jsx` | `useState` for booleans, immutable object updates (`{ ...obj, field }`), array state, conditional rendering (`&&`) | Theme toggle, modals, filter panels, task editing (`FocusFlow`), cart drawer (`TechCart`) | Replaced direct DOM access (`document.getElementById`) with fully controlled React inputs (`value` + `onChange`). |
| `week9-toDoApp` | `src/Comp/SimpleToDo.jsx` | Controlled task input, `.trim()` validation, immutable array add (`[...list, item]`) & `.filter()` delete | `src/projects/tasks/` (`FocusFlow`) | Upgraded string tasks to structured objects with stable IDs (`Date.now()` / unique ID), completion toggle, editing, priorities, categories, deadlines, and board/list views. |
| `week10-productList` | `src/App.jsx`, `src/Comp/ProductList.jsx`, `ProductCard.jsx`, `CartComponent.jsx`, `images/{Laptop.png,Phone.png,Tablet.png}` | Cart `useState([])`, `.find()`, `.map()` quantity update, `.filter()` removal, `.reduce()` total price, `₩` formatting (`toLocaleString()`) | `src/projects/shop/` (`TechCart`), `public/images/products/` | Reused all 3 original assets (`Laptop.png`, `Phone.png`, `Tablet.png`); added quantity `+/-`, search, category/price filters, sorting, favorites, comparison, coupon discount, simulated receipt, and `localStorage` persistence. |
| `week11-useEffect` | `src/App.jsx`, `src/comp/FromServer.jsx`, `src/comp/QuantiPrice.jsx` | `useEffect` lifecycle patterns (`[]` mount, `[dep]` updates), `fetch()` API requests, derived price × quantity math | `src/projects/movies/` (`CineScope`), `src/projects/shop/` (`TechCart`), `App.jsx` page titles | Added `AbortController`/cancellation safety, loading skeletons, structured error states, and retry controls. |
| `week11-localStorage` | `src/comp/SaveName.jsx`, `StudentObject.jsx`, `ThemeSwitch.jsx` | Lazy `useState(() => localStorage.getItem(...))`, automatic `useEffect` saving, `JSON.stringify`/`JSON.parse`, persistent theme switching | Global `ThemeToggle`, `TechCart` cart/favorites, `FocusFlow` tasks, `CineScope` watchlist/favorites/watched/recent | Added safe `try/catch` JSON parsing helper so malformed browser storage never crashes the app. |
| `week12-movie` | `src/App.jsx`, `src/components/{SearchBar,MovieCard,MovieDetail,Pagination}.jsx` | TMDB API `fetch` with `async/await`, Bearer header, `try/catch/finally`, search + discover endpoints, genre/rating filters, pagination, poster fallback, TMDB attribution | `src/projects/movies/` (`CineScope`) | Removed hardcoded JWT token; added `.env` config (`VITE_TMDB_TOKEN`), clearly labeled Local Demo Mode using genuine `fetch()`, featured hero banner, Trending/Popular tabs, skeleton loaders, accessible detail modal with cast & trailer links, watchlist/favorites/watched/recently viewed, and Retry button. |
| `week12-todoList` | `src/components/TodoListSimple.jsx` | Persistent to-do list using `localStorage` (`JSON.parse` / `JSON.stringify`) + `useEffect` | `src/projects/tasks/` (`FocusFlow`) | Added edit mode, complete/restore, search, multi-filter, sorting, real-time completion progress bar, To Do / Doing / Done board, undo deletion, clear completed, and CSV export. |
| `week13-routerSimple` & `week13-classProject` | `src/App.jsx`, `src/comp/NotFound.jsx`, `src/index.css` | `react-router` routing (`Routes`, `Route`, `NavLink` `.active`, `Link`, `useNavigate`, wildcard `*` 404) | `src/App.jsx`, `src/components/Navbar.jsx`, `src/pages/NotFoundPage.jsx` | Configured `HashRouter` for reliable GitHub Pages + direct refresh compatibility while preserving the exact 5 primary destinations (`Home`, `Profile`, `Movies`, `Shop`, `Tasks`). |
| `finalProject-Practice` | `src/App.jsx`, `src/comp/*`, `src/projects/*` | Capstone folder architecture (`src/projects/`), global `<header>`, `<nav>`, `<Routes>`, `<footer>` layout | Entire `final_2530108_2530112/` architecture | Transformed the starter practice template into the full five-page REACT STUDIO portfolio integrating all three flagship applications. |

---

## 3. Verified Professor Coding Conventions Preserved

1. **Pure JavaScript & JSX (No TypeScript, No Next.js, No Redux):** Every component is written as a standard `function ComponentName({ ... })` functional component with `export default ComponentName;`.
2. **Vite + React + `react-router`:** Matches the exact toolchain across all 18 classroom projects (`react`, `react-dom`, `react-router`, `vite`, `@vitejs/plugin-react`).
3. **Standard CSS:** Styled cleanly with standard CSS files and CSS custom properties — no CSS-in-JS libraries or unnecessary frameworks.
4. **Immutable State Updates & Array Methods:** Consistent use of spread syntax (`...`), `.map()`, `.filter()`, `.find()`, `.reduce()`, and `.some()`.
5. **Direct `useState` + `useEffect` + `localStorage` Persistence:** Matches Week 11 & Week 12 lazy-initializer and effect-sync patterns.
6. **Genuine `fetch()` + `async/await`:** Matches Week 11 & Week 12 API lessons with `try / catch / finally` error handling.
