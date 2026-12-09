// Verified Classroom-to-Creation progression based strictly on the 18 folders
// inspected in the supplied React.zip archive.

export const CLASSROOM_JOURNEY = [
  {
    stage: "Weeks 3–4",
    folders: "hello-react, introduce-myselt, week4-jsx",
    title: "JSX & Component Foundations",
    evolution:
      "Started with single-file personal introductions and JSX expressions; evolved into REACT STUDIO's modular shell, Navbar, Footer, and Profile data model.",
  },
  {
    stage: "Weeks 5–6",
    folders: "week5-styling, week5-CP, react-props, week6-props-fn, week6-productList",
    title: "Props, Styling & Product Lists",
    evolution:
      "Practiced reusable StudentIntro and ProductCard components with props, callback handlers, and product image grids; directly powers ProfileCard and TechCart.",
  },
  {
    stage: "Weeks 9–10",
    folders: "week9-stateInput, week9-toDoApp, week10-productList",
    title: "Interactive State & Cart Math",
    evolution:
      "Built controlled to-do inputs and shopping cart calculations (find, map, filter, reduce, ₩ formatting); expanded into TechCart and FocusFlow.",
  },
  {
    stage: "Weeks 11–12",
    folders: "week11-useEffect, week11-localStorage, week12-movie, week12-todoList",
    title: "Effects, Persistence & TMDB API",
    evolution:
      "Learned automatic localStorage saving, ThemeSwitch, and async fetch against TMDB; evolved into CineScope, persistent Dark/Light themes, and saved workspaces.",
  },
  {
    stage: "Week 13 & Capstone",
    folders: "week13-routerSimple, week13-classProject, finalProject-Practice",
    title: "Multi-Page React Router Architecture",
    evolution:
      "Unified all applications under one persistent NavLink header, five primary routes, and 404 fallback — ready for local review and GitHub Pages deployment.",
  },
];

export const FEATURED_APPS = [
  {
    id: "cinescope",
    name: "CineScope",
    subtitle: "Movie Discovery",
    route: "/movies",
    accent: "cyan",
    classroomRefs: ["week12-movie", "week11-useEffect", "week11-localStorage"],
    description:
      "Cinematic movie discovery streaming worldwide films with authentic theatrical posters, unlimited live search, genre/rating/sort filters, watchlist, and blurred-backdrop detail modals.",
    highlights: ["Worldwide Films & Live Search", "Real Theatrical Posters", "Watchlist & Favorites"],
  },
  {
    id: "techcart",
    name: "TechCart",
    subtitle: "Interactive Shopping",
    route: "/shop",
    accent: "violet",
    classroomRefs: ["week10-productList", "week6-productList", "week11-localStorage"],
    description:
      "Electronics store reusing classroom product assets with live search, price sorting, comparison, persistent KRW shopping cart, coupon discounts, and receipt simulation.",
    highlights: ["6 Reused Classroom Assets", "KRW Cart & Coupon Math", "Compare & Favorites"],
  },
  {
    id: "focusflow",
    name: "FocusFlow",
    subtitle: "Student Productivity",
    route: "/tasks",
    accent: "emerald",
    classroomRefs: ["week9-toDoApp", "week9-stateInput", "week12-todoList"],
    description:
      "Focused task manager with categories, priorities, deadlines, To Do / Doing / Done board, real-time completion progress, undo delete, CSV export, and auto-saving.",
    highlights: ["List & Kanban Board Views", "Real Progress Analytics", "Auto-Saved localStorage"],
  },
];
