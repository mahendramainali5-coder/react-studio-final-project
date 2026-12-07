import { useState, useEffect, useCallback } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ToastContainer from "./components/ToastContainer";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import MoviesPage from "./pages/MoviesPage";
import ShopPage from "./pages/ShopPage";
import TasksPage from "./pages/TasksPage";
import NotFoundPage from "./pages/NotFoundPage";

const PAGE_TITLES = {
  "/": "REACT STUDIO — Ulsan College React Final Project 2026",
  "/profile": "Profile — REACT STUDIO",
  "/movies": "CineScope Movies — REACT STUDIO",
  "/shop": "TechCart Shop — REACT STUDIO",
  "/tasks": "FocusFlow Tasks — REACT STUDIO",
};

// Synchronizes browser tab title and scroll position when route changes
function RouteObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || "Page Not Found — REACT STUDIO";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function App() {
  // Persistent Light/Dark theme state (evolved from week11-localStorage/ThemeSwitch)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("react_studio_theme") || "dark";
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem("react_studio_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback((message, options = {}) => {
    const id = Date.now() + Math.random();
    const toast = {
      id,
      message,
      type: options.type || "info",
      actionLabel: options.actionLabel || null,
      onAction: options.onAction || null,
    };

    setToasts((prev) => [...prev.slice(-2), toast]);

    const duration = options.duration || 3600;
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, duration);
  }, []);

  return (
    <HashRouter>
      <RouteObserver />
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="app-backdrop" aria-hidden="true" />

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/movies" element={<MoviesPage notify={notify} />} />
            <Route path="/shop" element={<ShopPage notify={notify} />} />
            <Route path="/tasks" element={<TasksPage notify={notify} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </HashRouter>
  );
}

export default App;
