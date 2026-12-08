# STUDY_GUIDE.md — Student Learning & Demonstration Guide

**Project:** REACT STUDIO (*From Classroom Concepts to Interactive Experiences*)  
**College:** Ulsan College — Information Technology — React Programming (2026)  
**Students:** Mainali Utsab (`2530108`) & Budha Magar Krishna (`2530112`)

This guide explains our actual codebase in plain English so both team members can confidently explain every React concept, answer professor questions, and run a smooth live demonstration.

---

## 1. Project Folder Structure

```text
final_2530108_2530112/
├── index.html                   # Single HTML entry page mounting <div id="root">
├── package.json                 # React 19, React Router 7, Vite 6, ESLint 9
├── vite.config.js               # base: "./" for local preview & GitHub Pages
├── .env.example                 # Placeholder for optional VITE_TMDB_TOKEN
├── public/
│   ├── favicon.svg              # Custom REACT STUDIO orbital favicon
│   ├── data/demo-movies.json    # 24-film static JSON catalog for Local Demo fetch()
│   └── images/
│       ├── products/            # 6 reused classroom images + 2 SVG accessories
│       └── posters/             # 23 custom SVG cinema posters for Demo Mode
└── src/
    ├── main.jsx                 # React createRoot() bootstrap + global CSS imports
    ├── App.jsx                  # HashRouter, 5 primary routes, Theme & Toast state
    ├── utils/storage.js         # Safe localStorage load/save helper with try/catch
    ├── data/
    │   ├── students.js          # Editable student info & verified classroom skills
    │   ├── products.js          # 8 TechCart products & demo coupon codes
    │   └── classroomJourney.js  # Classroom-to-Creation timeline & featured app cards
    ├── comp/                    # Shared UI: Navbar, Footer, ProfileCard, Modal, ToastContainer, ReactLogo, HeroVisual
    ├── pages/                   # 5 Primary Pages + NotFoundPage (404)
    ├── projects/
    │   ├── movies/              # Application 1: CineScope (App, SearchBar, MovieCard, MovieDetailModal, Pagination)
    │   ├── shop/                # Application 2: TechCart (App, ProductList, ProductCard, CartPanel, ProductDetailModal, CompareModal)
    │   └── tasks/               # Application 3: FocusFlow (App, TaskForm, TaskItem, ProductivityStats)
    └── styles/                  # Standard CSS: theme.css, global.css, layout.css
```

---

## 2. Core React Concepts Explained Simply

### A. Component Architecture
Everything in REACT STUDIO is built with **React functional components** (`function ComponentName(props) { return (...); }`).
- `App.jsx` owns **global state** that multiple pages need: `theme` (`"dark"` / `"light"`) and `toasts` (notification messages).
- Each of the 3 applications (`CineScopeApp`, `TechCartApp`, `FocusFlowApp`) owns its own feature state and passes data down to smaller child components (like `MovieCard`, `ProductCard`, `CartPanel`, `TaskItem`) via **props**.

### B. Props & Callback Functions (`react-props`, `week5-CP`, `week6-props-fn`)
- **Data props** flow **down** from parent to child. Example: `ProfilePage` maps over `STUDENTS` and passes `name`, `studentId`, `initials`, `college`, `major`, `hobbies`, and `learnedSkills` to `<ProfileCard />`.
- **Callback function props** let a child notify its parent when the user clicks something. Example: `TechCartApp` passes `onAddToCart={addToCart}` to `ProductList` → `ProductCard`, where clicking the button calls `onAddToCart(product)`.

### C. `useState` & Immutable Updates (`week9-stateInput`, `week9-toDoApp`, `week10-productList`)
We never mutate React state directly (no `.push()`, no `array[i] = ...`). Instead, we always create a new copy:
- **Add item:** `setTasks((prev) => [newTask, ...prev])`
- **Delete item:** `setTasks((prev) => prev.filter((t) => t.id !== id))`
- **Update one item:** `setCart((prev) => prev.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item))`

### D. `useEffect` & `localStorage` Persistence (`week11-useEffect`, `week11-localStorage`, `week12-todoList`)
We use the exact two-step pattern taught in Week 11 & Week 12:
1. **Lazy initial state** reads saved data once on mount:
   ```jsx
   const [cart, setCart] = useState(() => loadFromStorage("techcart_cart", []));
   ```
2. **`useEffect` with dependency array** saves automatically whenever that state changes:
   ```jsx
   useEffect(() => {
     saveToStorage("techcart_cart", cart);
   }, [cart]);
   ```
`loadFromStorage` and `saveToStorage` (in `src/utils/storage.js`) wrap `JSON.parse()` and `JSON.stringify()` inside `try/catch` so corrupted browser storage never crashes the app.

### E. React Router Navigation (`week13-routerSimple`, `week13-classProject`, `finalProject-Practice`)
- We use **`HashRouter`** (`#/`, `#/profile`, `#/movies`, `#/shop`, `#/tasks`) instead of `BrowserRouter` because static hosts like GitHub Pages do not rewrite subpaths to `index.html`. With `HashRouter`, refreshing any page works 100% reliably both locally and on GitHub Pages.
- **`NavLink`** automatically receives `{ isActive }`, which applies the `.nav-link.active` CSS class to highlight the current page.
- **`<Route path="*" element={<NotFoundPage />} />`** catches unknown URLs cleanly.

### F. API Fetching & `async/await` in CineScope (`week11-useEffect`, `week12-movie`)
Inside `CineScopeApp.jsx`, a `useEffect` defines an `async function loadMovies()`:
- Sets `setLoading(true)` and clears `setError("")`.
- Inside `try { ... }`:
  - If `import.meta.env.VITE_TMDB_TOKEN` is set, calls `await fetch("https://api.themoviedb.org/3/...", { headers: { Authorization: "Bearer ..." } })`.
  - Otherwise, runs in **Local Demo Mode** and calls `await fetch("./data/demo-movies.json")`.
  - Checks `if (!response.ok) throw new Error(...)`, parses `await response.json()`, and updates `movies` and `totalPages`.
- Inside `catch (err)`: stores the error message so the user sees an error screen with a **Retry Request** button.
- Inside `finally`: calls `setLoading(false)` so the skeleton cards disappear.
- Uses a `cancelled` boolean cleanup flag (`return () => { cancelled = true; }`) to avoid updating state if the user switches pages mid-request.

### G. Shopping Cart Calculations in TechCart (`week10-productList`)
All cart numbers are calculated live from the `cart` array using `.reduce()`:
- **Total item count:** `cart.reduce((sum, item) => sum + item.quantity, 0)`
- **Subtotal:** `cart.reduce((sum, item) => sum + item.price * item.quantity, 0)`
- **Coupon discount:** `appliedCoupon ? Math.round((subtotal * appliedCoupon.percent) / 100) : 0`
- **Final total:** `Math.max(0, subtotal - discountAmount)`
- **Korean Won formatting:** `₩${price.toLocaleString()}`

### H. Task Completion Calculations in FocusFlow (`week9-toDoApp`, `week12-todoList`)
In `ProductivityStats.jsx`, all analytics are derived directly from the `tasks` array:
- `total = tasks.length`
- `completed = tasks.filter((t) => t.status === "done").length`
- `remaining = total - completed`
- `percentage = total === 0 ? 0 : Math.round((completed / total) * 100)`
- The progress bar width is bound directly to `style={{ width: `${percentage}%` }}`.

### I. How Classroom Code Was Reused
- **ProfileCard** evolved directly from `week5-CP/src/comp/StudentIntro.jsx` and `react-props/StudentDest.jsx`.
- **Theme toggle** evolved directly from `week11-localStorage/src/comp/ThemeSwitch.jsx`.
- **CineScope** reused the 4-component architecture (`SearchBar`, `MovieCard`, `MovieDetail`, `Pagination`) and TMDB query/discover/filter pattern from `week12-movie`.
- **TechCart** reused `ProductList`, `ProductCard`, `CartComponent`, `.find()/.map()/.filter()/.reduce()` cart logic, and all 6 hardware image files from `week6-productList` and `week10-productList`.
- **FocusFlow** evolved `SimpleToDo` (`week9-toDoApp`) and `TodoListSimple` (`week12-todoList`) into a full multi-view task workspace.
- **Routing shell** evolved from `week13-routerSimple` and `finalProject-Practice`.

---

## 3. Twenty-Five Likely Professor Questions & Accurate Answers

1. **Q: Why did you use React JavaScript instead of TypeScript or Next.js?**  
   **A:** Our course taught React with JavaScript, JSX, standard CSS, and Vite. Sticking to that stack keeps the code aligned with class lectures and easy for us to explain completely.
2. **Q: Why did you choose `HashRouter` instead of `BrowserRouter`?**  
   **A:** Both come from `react-router` and support the exact same `Routes`, `Route`, and `NavLink` APIs. `HashRouter` prevents 404 errors when refreshing nested routes on static hosts like GitHub Pages.
3. **Q: How does the navbar highlight the active page?**  
   **A:** We use `NavLink` from `react-router` with `className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}`. For Home (`/`), we pass `end` so it only highlights on the exact root path.
4. **Q: What happens if a user types a wrong URL like `/#/hello`?**  
   **A:** `<Route path="*" element={<NotFoundPage />} />` matches any unknown path and displays a clean 404 page with navigation links back home.
5. **Q: How does `ProfileCard` demonstrate React props?**  
   **A:** `ProfilePage` maps over the `STUDENTS` array in `src/data/students.js` and passes each student's fields as props into the same reusable `<ProfileCard />` component.
6. **Q: Why did you keep student data in `src/data/students.js`?**  
   **A:** Separating data from UI makes updates simple — changing a hobby or adding a photo only requires editing one data file instead of touching JSX layout code.
7. **Q: Why does CineScope not contain a hardcoded TMDB token like the Week 12 class file?**  
   **A:** Hardcoding tokens in source code exposes credentials when sharing or publishing to GitHub. We read `import.meta.env.VITE_TMDB_TOKEN` instead and fall back to Local Demo Mode when no token is configured.
8. **Q: Are Vite `VITE_` environment variables secure secret storage?**  
   **A:** No. Vite embeds `VITE_` variables directly into the client-side JavaScript bundle, so anyone can read them in DevTools. True secret keys require a backend server proxy.
9. **Q: Does CineScope still use a real `fetch()` request in Local Demo Mode?**  
   **A:** Yes. It calls `await fetch("./data/demo-movies.json")` asynchronously inside `useEffect` with `try/catch/finally`, loading skeletons, and Retry error recovery.
10. **Q: How does CineScope prevent updating state after unmounting during a slow fetch?**  
    **A:** The `useEffect` declares `let cancelled = false;` and sets `cancelled = true` in its cleanup return function, checking `if (!cancelled)` before calling `setMovies` or `setLoading`.
11. **Q: How does CineScope handle missing movie posters?**  
    **A:** `MovieCard` checks whether `posterUrl` exists and also listens to `onError` (`imgFailed` state). If null or broken, it renders a styled fallback card (`No Poster Available`). Our demo catalog includes entry #24 specifically to demonstrate this.
12. **Q: How do you reset pagination when a user changes search text or genre?**  
    **A:** `handleQueryChange`, `handleGenreChange`, and `handleRatingChange` all call `setPage(1)` alongside updating their filter state, matching our Week 12 pattern.
13. **Q: How does TechCart handle adding a product that is already in the cart?**  
    **A:** `addToCart` uses `cart.find((item) => item.id === product.id)`. If found, it uses `cart.map(...)` to return `{ ...item, quantity: item.quantity + 1 }`; otherwise it spreads `[...cart, { ...product, quantity: 1 }]`.
14. **Q: How is the total shopping cart price calculated?**  
    **A:** Using JavaScript `.reduce()`: `cart.reduce((sum, item) => sum + item.price * item.quantity, 0)`, then subtracting any percentage coupon discount (`Math.round(subtotal * percent / 100)`).
15. **Q: How do you prevent users from ordering more items than available stock?**  
    **A:** `addToCart` and `increaseQuantity` compare `item.quantity >= product.stock`, disabling the Add/`+` button and showing a warning toast at the stock limit.
16. **Q: Why did you store prices as numbers instead of formatted strings?**  
    **A:** Keeping prices as integers (`1200000`) allows accurate arithmetic in `.reduce()` and sorting (`a.price - b.price`). We only format with `₩${price.toLocaleString()}` when rendering JSX.
17. **Q: Why does FocusFlow use unique task IDs instead of array indexes as React `key`s?**  
    **A:** Array indexes shift when tasks are filtered, sorted, or deleted, which can cause React to mix up input state or delete the wrong item. Stable unique IDs (`task-${Date.now()}-...`) avoid those bugs.
18. **Q: How does FocusFlow reject empty tasks?**  
    **A:** In `TaskForm.jsx`, `handleSubmit` trims whitespace (`title.trim()`). If empty or fewer than 2 characters, it sets an inline error message and returns early without calling `onAddTask`.
19. **Q: How does FocusFlow's Undo Delete feature work?**  
    **A:** Before filtering the task out of state, `deleteTask` captures the `removed` object in a closure and passes an `onAction` callback to `notify()`. Clicking **Undo** in the toast re-inserts that exact task object if its ID isn't already present.
20. **Q: How are overdue tasks detected?**  
    **A:** We format today's date as `YYYY-MM-DD` (`new Date().toISOString().slice(0, 10)`) and check `task.status !== "done" && Boolean(task.dueDate) && task.dueDate < todayStr`.
21. **Q: How does Light/Dark theme persistence work across the entire site?**  
    **A:** `App.jsx` stores `theme` in `localStorage` (`react_studio_theme`) and sets `document.documentElement.setAttribute("data-theme", theme)`. `theme.css` defines CSS custom properties under `[data-theme="dark"]` and `[data-theme="light"]`.
22. **Q: Why did you create `src/utils/storage.js` instead of calling `JSON.parse(localStorage.getItem(...))` directly everywhere?**  
    **A:** Wrapping `localStorage` access in a tiny `try/catch` helper prevents the app from crashing if a browser has malformed JSON stored or blocks storage in private mode.
23. **Q: How do you ensure sorting products or tasks does not mutate React state?**  
    **A:** We run `.filter(...)` first, which always returns a brand-new array, and then chain `.sort(...)` on that fresh array — leaving the original state array untouched.
24. **Q: How are modals made accessible for keyboard users?**  
    **A:** `Modal.jsx` sets `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, closes on clicking the backdrop or Close button, and attaches a `keydown` listener in `useEffect` so pressing `Escape` closes it cleanly.
25. **Q: How does `vite.config.js` prepare the app for GitHub Pages?**  
    **A:** Setting `base: "./"` ensures Vite emits relative asset URLs so CSS, JS, product images, and `demo-movies.json` load properly even when hosted at `https://<user>.github.io/<repo>/`.

---

## 4. Five-Minute Presentation Script

- **[0:00 – 0:45] Introduction & Home Page**  
  *"Hello Professor. We are Mainali Utsab (2530108) and Budha Magar Krishna (2530112) from Ulsan College, Information Technology. Our React Programming final project is **REACT STUDIO — From Classroom Concepts to Interactive Experiences**. On the Home page, you can see our custom React orbital visual, our three flagship applications — CineScope, TechCart, and FocusFlow — and our Classroom-to-Creation timeline showing how 15 weekly classroom projects evolved into this portfolio."*
- **[0:45 – 1:20] Architecture, Theme Toggle & Profile Page**  
  *"The site uses React Router (`HashRouter` and `NavLink`) across five primary pages, plus a wildcard 404 page. Notice our persistent Light/Dark theme toggle — inspired by Week 11's `ThemeSwitch` — which survives browser refresh via `localStorage`. On the Profile page, both team cards are rendered by one reusable `ProfileCard` component receiving props from `src/data/students.js`, alongside our verified class React skills."*
- **[1:20 – 2:30] Application 1 — CineScope (Movies)**  
  *"CineScope builds on Week 12's movie project. It uses `useState`, `useEffect`, and `async/await` `fetch()`. For security, we removed the hardcoded token from the class exercise and added `.env` support plus this clearly labeled Local Demo Mode. We can search by title, filter by genre and minimum rating, paginate across pages, test Error and Retry recovery, open the accessible detail modal with cast and trailer links, and save titles to Watchlist, Favorites, or Watched — all persisted in `localStorage`."*
- **[2:30 – 3:35] Application 2 — TechCart (Shop)**  
  *"TechCart expands Week 6 and Week 10's product list and cart lessons, reusing all six classroom product images. Users can search, filter by category and maximum price slider, sort by price, compare up to 3 products side-by-side, and manage cart quantities with stock limits. Every total is calculated live in Korean Won using `.reduce()`, supports educational discount coupons like `ULSAN10`, persists across refreshes, and generates a simulated receipt."*
- **[3:35 – 4:35] Application 3 — FocusFlow (Tasks)**  
  *"FocusFlow evolves Week 9 and Week 12's to-do apps into a student task manager. All four productivity stats and the progress bar calculate from real task state. Controlled inputs reject empty tasks, every task can be edited inline, categorized, prioritized, assigned deadlines, switched between List and To Do / Doing / Done Board views, exported to CSV, deleted with instant Undo, and auto-saved to `localStorage`."*
- **[4:35 – 5:00] Closing & Q&A**  
  *"Everything is written in clean React JavaScript, JSX, and standard CSS with zero ESLint errors and a verified production build. Thank you — we are ready for your questions."*

---

## 5. Step-by-Step Live Demonstration Plan

1. **Start on Home (`#/`):** Show brand header, student IDs, hero visual, click **Explore Projects** to smooth-scroll to the 3 app cards, toggle **Light → Dark** theme, and refresh to prove persistence.
2. **Navigate to Profile (`#/profile`):** Point out active `NavLink` highlight, equal `ProfileCard` layout, and verified skills grid.
3. **Open CineScope (`#/movies`):**
   - Point out the Local Demo Mode banner & featured spotlight.
   - Type `"Interstellar"` in search → click **View Details** to show Cast + Trailer link → close with `Escape`.
   - Click **Reset**, click **Page 2**, then click **+** to add a movie to **Watchlist**, switch to the **Watchlist** tab, and refresh to prove persistence.
   - Click **Test Error/Retry** → click **Retry Request** to demonstrate error recovery.
4. **Open TechCart (`#/shop`):**
   - Point out reused classroom product photos (`Laptop`, `Phone`, `Tablet`, `Keyboard`, `Mouse`, `Monitor`).
   - Add Laptop and Keyboard, increase Keyboard quantity to `2`, enter coupon `ULSAN10`, verify exact `₩` subtotal/discount/total.
   - Click **⇄** on two items and open **Compare**, then click **Generate Simulated Receipt**.
5. **Open FocusFlow (`#/tasks`):**
   - Click **+ Add Task** empty to demonstrate input validation.
   - Add a real task with `High` priority and deadline, mark it complete to watch the progress bar jump, switch to **Board** view, move a card across columns, delete one task and click **Undo** in the toast, then refresh to confirm `localStorage` saved everything.
6. **Quick Edge Check:** Type `#/test404` in the address bar to show the 404 fallback page, then resize to mobile width to show the responsive drawer menu.
