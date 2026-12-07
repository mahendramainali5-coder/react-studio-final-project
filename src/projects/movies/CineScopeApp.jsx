import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";
import { resolvePosterUrl } from "./movieConstants";
import MovieDetailModal from "./MovieDetailModal";
import Pagination from "./Pagination";
import { loadFromStorage, saveToStorage } from "../../utils/storage";
import "./movies.css";

// Application One — CineScope (Movie Discovery)
// Directly evolved from week12-movie/src/App.jsx and week11-useEffect/FromServer.jsx.
// Uses genuine fetch() + async/await. Supports Live TMDB API when VITE_TMDB_TOKEN is
// provided via environment configuration, or falls back transparently to Local Demo Mode.

const PAGE_SIZE_DEMO = 8;

function getEnvTmdbToken() {
  const raw = import.meta.env.VITE_TMDB_TOKEN || "";
  if (!raw || raw === "your_tmdb_read_access_token_here") {
    return "";
  }
  return raw.trim();
}

function CineScopeApp({ notify }) {
  const envToken = getEnvTmdbToken();
  const [apiMode] = useState(envToken ? "live" : "demo");

  // Search & filter state (from week12-movie)
  const [activeTab, setActiveTab] = useState("discover");
  const [query, setQuery] = useState("");
  const [validationMsg, setValidationMsg] = useState("");
  const [genre, setGenre] = useState("All");
  const [minRating, setMinRating] = useState("0");

  // Fetch & pagination state
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [simulateError, setSimulateError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Selected movie modal
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Persistent personal movie collections (week11-localStorage pattern)
  const [watchlist, setWatchlist] = useState(() =>
    loadFromStorage("cinescope_watchlist", [])
  );
  const [favorites, setFavorites] = useState(() =>
    loadFromStorage("cinescope_favorites", [])
  );
  const [watchedIds, setWatchedIds] = useState(() =>
    loadFromStorage("cinescope_watched", [])
  );
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    loadFromStorage("cinescope_recent", [])
  );

  useEffect(() => {
    saveToStorage("cinescope_watchlist", watchlist);
  }, [watchlist]);

  useEffect(() => {
    saveToStorage("cinescope_favorites", favorites);
  }, [favorites]);

  useEffect(() => {
    saveToStorage("cinescope_watched", watchedIds);
  }, [watchedIds]);

  useEffect(() => {
    saveToStorage("cinescope_recent", recentlyViewed);
  }, [recentlyViewed]);

  // Genuine fetch() + async/await data loader
  useEffect(() => {
    if (activeTab === "watchlist" || activeTab === "favorites" || activeTab === "watched") {
      setLoading(false);
      setError("");
      return;
    }

    let cancelled = false;

    async function loadMovies() {
      setLoading(true);
      setError("");

      try {
        if (simulateError) {
          throw new Error(
            "Simulated network error — click Retry to test API recovery."
          );
        }

        if (apiMode === "live" && envToken) {
          let url = "";
          if (query.trim() !== "") {
            url =
              "https://api.themoviedb.org/3/search/movie" +
              `?language=en-US&page=${page}` +
              `&query=${encodeURIComponent(query.trim())}`;
          } else if (activeTab === "trending") {
            url = `https://api.themoviedb.org/3/trending/movie/week?language=en-US&page=${page}`;
          } else if (activeTab === "popular") {
            url = `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`;
          } else {
            url =
              "https://api.themoviedb.org/3/discover/movie" +
              `?language=en-US&page=${page}&vote_average.gte=${minRating}`;
            if (genre !== "All") {
              url += `&with_genres=${genre}`;
            }
          }

          const response = await fetch(url, {
            headers: {
              Authorization: `Bearer ${envToken}`,
            },
          });

          if (!response.ok) {
            throw new Error(
              `TMDB API returned HTTP ${response.status}. Verify your VITE_TMDB_TOKEN or retry.`
            );
          }

          const data = await response.json();
          if (!cancelled) {
            setMovies(data.results || []);
            setTotalPages(Math.min(data.total_pages || 1, 500));
          }
        } else {
          // Local Demo Mode: genuine fetch() request to static JSON catalog
          const response = await fetch("./data/demo-movies.json");
          if (!response.ok) {
            throw new Error("Failed to load local demonstration movie catalog.");
          }
          const data = await response.json();
          const allMovies = data.results || [];

          const filtered = allMovies.filter((movie) => {
            const matchesTab =
              activeTab === "discover" ||
              (movie.category && movie.category.includes(activeTab));
            const matchesQuery =
              query.trim() === "" ||
              movie.title.toLowerCase().includes(query.trim().toLowerCase()) ||
              (movie.overview || "")
                .toLowerCase()
                .includes(query.trim().toLowerCase());
            const matchesGenre =
              genre === "All" ||
              (movie.genre_ids && movie.genre_ids.includes(Number(genre)));
            const matchesRating =
              Number(movie.vote_average || 0) >= Number(minRating);
            return matchesTab && matchesQuery && matchesGenre && matchesRating;
          });

          const computedPages = Math.max(
            1,
            Math.ceil(filtered.length / PAGE_SIZE_DEMO)
          );
          const safePage = Math.min(page, computedPages);
          const start = (safePage - 1) * PAGE_SIZE_DEMO;
          const paged = filtered.slice(start, start + PAGE_SIZE_DEMO);

          if (!cancelled) {
            setMovies(paged);
            setTotalPages(computedPages);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unexpected error while loading movies.");
          setMovies([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMovies();
    return () => {
      cancelled = true;
    };
  }, [activeTab, query, genre, minRating, page, apiMode, envToken, retryCount, simulateError]);

  // Client-side filter consistent with week12-movie/src/App.jsx
  const displayedMovies = (() => {
    let source = movies;
    if (activeTab === "watchlist") source = watchlist;
    if (activeTab === "favorites") source = favorites;
    if (activeTab === "watched") {
      const combinedMap = new Map();
      [...movies, ...watchlist, ...favorites, ...recentlyViewed].forEach((m) =>
        combinedMap.set(m.id, m)
      );
      source = Array.from(combinedMap.values()).filter((m) =>
        watchedIds.includes(m.id)
      );
    }

    return source.filter((movie) => {
      const matchesQuery =
        activeTab === "discover" || activeTab === "trending" || activeTab === "popular"
          ? true
          : query.trim() === "" ||
            movie.title.toLowerCase().includes(query.trim().toLowerCase());
      const matchesGenre =
        genre === "All" ||
        (movie.genre_ids && movie.genre_ids.includes(Number(genre)));
      const matchesRating = Number(movie.vote_average || 0) >= Number(minRating);
      return matchesQuery && matchesGenre && matchesRating;
    });
  })();

  function handleQueryChange(value) {
    if (value.length > 80) {
      setValidationMsg("Search query cannot exceed 80 characters.");
      return;
    }
    if (/^[!@#$%^&*()_+=[\]{};':"\\|,.<>/?~`]+$/.test(value.trim()) && value.trim().length > 0) {
      setValidationMsg("Please enter letters or numbers to search for movie titles.");
    } else {
      setValidationMsg("");
    }
    setQuery(value);
    setPage(1);
  }

  function handleGenreChange(value) {
    setGenre(value);
    setPage(1);
  }

  function handleRatingChange(value) {
    setMinRating(value);
    setPage(1);
  }

  function handleResetFilters() {
    setQuery("");
    setValidationMsg("");
    setGenre("All");
    setMinRating("0");
    setPage(1);
    setSimulateError(false);
  }

  function handleRetry() {
    setSimulateError(false);
    setRetryCount((prev) => prev + 1);
  }

  function handleSelectMovie(movie) {
    setSelectedMovie(movie);
    setRecentlyViewed((prev) => {
      const withoutCurrent = prev.filter((item) => item.id !== movie.id);
      return [movie, ...withoutCurrent].slice(0, 8);
    });
  }

  function toggleWatchlist(movie) {
    const exists = watchlist.some((item) => item.id === movie.id);
    if (exists) {
      setWatchlist((prev) => prev.filter((item) => item.id !== movie.id));
      notify(`Removed "${movie.title}" from Watchlist.`, { type: "info" });
    } else {
      setWatchlist((prev) => [movie, ...prev]);
      notify(`Added "${movie.title}" to Watchlist.`, { type: "success" });
    }
  }

  function toggleFavorite(movie) {
    const exists = favorites.some((item) => item.id === movie.id);
    if (exists) {
      setFavorites((prev) => prev.filter((item) => item.id !== movie.id));
      notify(`Removed "${movie.title}" from Favorites.`, { type: "info" });
    } else {
      setFavorites((prev) => [movie, ...prev]);
      notify(`Saved "${movie.title}" to Favorites.`, { type: "success" });
    }
  }

  function toggleWatched(movie) {
    const exists = watchedIds.includes(movie.id);
    if (exists) {
      setWatchedIds((prev) => prev.filter((id) => id !== movie.id));
      notify(`Marked "${movie.title}" as unwatched.`, { type: "info" });
    } else {
      setWatchedIds((prev) => [...prev, movie.id]);
      notify(`Marked "${movie.title}" as watched.`, { type: "success" });
    }
  }

  const featuredMovie =
    !loading && !error && displayedMovies.length > 0 && activeTab !== "watchlist"
      ? displayedMovies.find((m) => m.poster_path) || displayedMovies[0]
      : null;

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-cyan">Application One · week12-movie</span>
          <h1>CineScope — Movie Discovery</h1>
          <p>
            Search and filter films by title, genre, and rating using React{" "}
            <code>useState</code>, <code>useEffect</code>, and asynchronous{" "}
            <code>fetch()</code>. Save your Watchlist, Favorites, and Watched
            history automatically to <code>localStorage</code>.
          </p>
        </div>
      </section>

      <div className="container">
        {/* Transparent API Mode Banner */}
        <div
          className={`cine-mode-bar ${
            apiMode === "live" ? "cine-mode-live" : "cine-mode-demo"
          }`}
        >
          <div>
            <strong>
              {apiMode === "live"
                ? "Live TMDB API Connected"
                : "Local Demo Mode (No TMDB Token Configured)"}
            </strong>
            <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", marginTop: "2px" }}>
              {apiMode === "live"
                ? "Fetching live results from api.themoviedb.org/3 using your local VITE_TMDB_TOKEN."
                : "Fetching curated catalog via genuine fetch('./data/demo-movies.json'). Add VITE_TMDB_TOKEN in a local .env file to switch to Live TMDB API."}
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span className={`badge ${apiMode === "live" ? "badge-emerald" : "badge-cyan"}`}>
              {apiMode === "live" ? "LIVE API" : "DEMO FETCH"}
            </span>
            {apiMode === "demo" && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSimulateError((prev) => !prev)}
              >
                {simulateError ? "Restore Feed" : "Test Error/Retry"}
              </button>
            )}
          </div>
        </div>

        {/* Featured Spotlight Banner */}
        {featuredMovie && (
          <section className="cine-banner" aria-label="Featured Movie Spotlight">
            {resolvePosterUrl(featuredMovie.poster_path) ? (
              <img
                src={resolvePosterUrl(featuredMovie.poster_path)}
                alt={featuredMovie.title}
                className="cine-banner-poster"
              />
            ) : (
              <div className="movie-no-poster cine-banner-poster">🎬</div>
            )}
            <div>
              <span className="badge badge-amber">
                Featured Spotlight · ★ {Number(featuredMovie.vote_average || 0).toFixed(1)}
              </span>
              <h2 className="cine-banner-title">{featuredMovie.title}</h2>
              <p className="cine-banner-overview">{featuredMovie.overview}</p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleSelectMovie(featuredMovie)}
                >
                  Inspect Details
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => toggleWatchlist(featuredMovie)}
                >
                  {watchlist.some((m) => m.id === featuredMovie.id)
                    ? "✓ In Watchlist"
                    : "+ Save to Watchlist"}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Feed & Collection Tabs */}
        <div className="cine-tabs" role="tablist" aria-label="Movie feeds">
          {[
            { id: "discover", label: "Discover" },
            { id: "trending", label: "Trending" },
            { id: "popular", label: "Popular" },
            { id: "watchlist", label: `Watchlist (${watchlist.length})` },
            { id: "favorites", label: `Favorites (${favorites.length})` },
            { id: "watched", label: `Watched (${watchedIds.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`cine-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => {
                setActiveTab(tab.id);
                setPage(1);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Filter Controls */}
        <SearchBar
          query={query}
          genre={genre}
          minRating={minRating}
          onQueryChange={handleQueryChange}
          onGenreChange={handleGenreChange}
          onRatingChange={handleRatingChange}
          onReset={handleResetFilters}
        />

        {validationMsg && (
          <p className="cine-validation" role="alert">
            ⚠ {validationMsg}
          </p>
        )}

        {/* Results / Loading / Error */}
        {loading ? (
          <div aria-busy="true" role="status">
            <p className="sr-only">Loading movies...</p>
            <div className="cine-grid">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="skeleton-card">
                  <div className="skeleton-box skeleton-poster" />
                  <div style={{ padding: "14px" }}>
                    <div className="skeleton-box skeleton-line" style={{ width: "80%" }} />
                    <div className="skeleton-box skeleton-line" style={{ width: "50%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="empty-state" role="alert">
            <h3>Unable to Load Movies</h3>
            <p>{error}</p>
            <button type="button" className="btn btn-primary" onClick={handleRetry}>
              Retry Request
            </button>
          </div>
        ) : displayedMovies.length === 0 ? (
          <div className="empty-state">
            <h3>No Matching Movies Found</h3>
            <p>
              Try adjusting your search keywords, genre, or minimum rating
              filter, or explore another tab.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleResetFilters}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >
              <h2 style={{ fontSize: "1.15rem" }}>
                Showing {displayedMovies.length} title
                {displayedMovies.length === 1 ? "" : "s"}
              </h2>
              <span className="mono" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Watchlist: {watchlist.length} · Favorites: {favorites.length} · Watched:{" "}
                {watchedIds.length}
              </span>
            </div>

            <div className="cine-grid">
              {displayedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isInWatchlist={watchlist.some((item) => item.id === movie.id)}
                  isFavorite={favorites.some((item) => item.id === movie.id)}
                  isWatched={watchedIds.includes(movie.id)}
                  onSelect={handleSelectMovie}
                  onToggleWatchlist={toggleWatchlist}
                  onToggleFavorite={toggleFavorite}
                  onToggleWatched={toggleWatched}
                />
              ))}
            </div>

            {(activeTab === "discover" ||
              activeTab === "trending" ||
              activeTab === "popular") && (
              <Pagination
                page={page}
                totalPages={totalPages}
                loading={loading}
                onPageChange={setPage}
              />
            )}
          </>
        )}

        {/* Recently Viewed Shelf */}
        {recentlyViewed.length > 0 && (
          <section className="recent-shelf" aria-label="Recently viewed movies">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3 style={{ fontSize: "1rem" }}>Recently Viewed</h3>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setRecentlyViewed([])}
              >
                Clear History
              </button>
            </div>
            <div className="recent-list">
              {recentlyViewed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="recent-chip"
                  onClick={() => handleSelectMovie(item)}
                >
                  <span style={{ fontWeight: 600, fontSize: "0.86rem" }}>
                    {item.title}
                  </span>
                  <span className="mono" style={{ fontSize: "0.75rem", color: "var(--accent-amber)" }}>
                    ★ {Number(item.vote_average || 0).toFixed(1)}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* TMDB Attribution Footer (from week12-movie/src/App.jsx) */}
        <div className="cine-attribution">
          <span>
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </span>
          <span className="mono">
            Client-side Vite env variables are not private secret storage.
          </span>
        </div>
      </div>

      <MovieDetailModal
        movie={selectedMovie}
        apiMode={apiMode}
        tmdbToken={envToken}
        isInWatchlist={
          selectedMovie
            ? watchlist.some((item) => item.id === selectedMovie.id)
            : false
        }
        isFavorite={
          selectedMovie
            ? favorites.some((item) => item.id === selectedMovie.id)
            : false
        }
        isWatched={
          selectedMovie ? watchedIds.includes(selectedMovie.id) : false
        }
        onClose={() => setSelectedMovie(null)}
        onToggleWatchlist={toggleWatchlist}
        onToggleFavorite={toggleFavorite}
        onToggleWatched={toggleWatched}
      />
    </div>
  );
}

export default CineScopeApp;
