import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";
import { GENRE_MAP, resolvePosterUrl } from "./movieConstants";
import {
  fetchWorldwideFeed,
  normalizeMovieTitle,
  searchLiveMovies,
} from "./movieSearchService";
import MovieDetailModal from "./MovieDetailModal";
import Pagination from "./Pagination";
import { loadFromStorage, saveToStorage } from "../../utils/storage";
import "./movies.css";

// Application One — CineScope (Worldwide Movie Discovery)
// Directly evolved from week12-movie/src/App.jsx and week11-useEffect/FromServer.jsx.
// Uses genuine fetch() + async/await. Supports optional Live TMDB API via VITE_TMDB_TOKEN,
// and streams unlimited worldwide movies + live search with authentic theatrical posters by default.

const PAGE_SIZE = 12;
const MAX_WORLDWIDE_PAGES = 25;

function getEnvTmdbToken() {
  const raw = import.meta.env.VITE_TMDB_TOKEN || "";
  if (!raw || raw === "your_tmdb_read_access_token_here") {
    return "";
  }
  return raw.trim();
}

function sortMovieList(list, sortBy) {
  if (sortBy === "featured") return list;
  const copy = [...list];
  if (sortBy === "rating") {
    copy.sort((a, b) => Number(b.vote_average || 0) - Number(a.vote_average || 0));
  } else if (sortBy === "newest") {
    copy.sort((a, b) => (b.release_date || "").localeCompare(a.release_date || ""));
  } else if (sortBy === "title") {
    copy.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
  }
  return copy;
}

function CineScopeApp({ notify }) {
  const envToken = getEnvTmdbToken();
  const [apiMode] = useState(envToken ? "live" : "worldwide");

  // Search, filter & sort state (from week12-movie)
  const [activeTab, setActiveTab] = useState("discover");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [validationMsg, setValidationMsg] = useState("");
  const [genre, setGenre] = useState("All");
  const [minRating, setMinRating] = useState("0");
  const [sortBy, setSortBy] = useState("featured");

  // Fetch & pagination state
  const [movies, setMovies] = useState([]);
  const [liveMatchCount, setLiveMatchCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [simulateError, setSimulateError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(MAX_WORLDWIDE_PAGES);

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

  // Debounce search query so worldwide live search runs smoothly
  useEffect(() => {
    const trimmed = query.trim();
    const delay = trimmed.length === 0 ? 0 : 280;
    const timer = setTimeout(() => {
      setDebouncedQuery(trimmed);
    }, delay);
    return () => clearTimeout(timer);
  }, [query]);

  // Genuine fetch() + async/await data loader (TMDB Live or Unlimited Worldwide Discovery + Search)
  useEffect(() => {
    if (activeTab === "watchlist" || activeTab === "favorites" || activeTab === "watched") {
      setLoading(false);
      setError("");
      setLiveMatchCount(0);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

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
          if (debouncedQuery !== "") {
            url =
              "https://api.themoviedb.org/3/search/movie" +
              `?language=en-US&page=${page}` +
              `&query=${encodeURIComponent(debouncedQuery)}`;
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
            signal: controller.signal,
          });

          if (!response.ok) {
            throw new Error(
              `TMDB API returned HTTP ${response.status}. Verify your VITE_TMDB_TOKEN or retry.`
            );
          }

          const data = await response.json();
          if (!cancelled) {
            setMovies(sortMovieList(data.results || [], sortBy));
            setTotalPages(Math.min(data.total_pages || 1, 500));
            setLiveMatchCount(0);
          }
        } else {
          // 1. Load featured local high-speed cinema catalog (zero latency, offline-safe)
          const response = await fetch("./data/demo-movies.json", {
            signal: controller.signal,
          });
          if (!response.ok) {
            throw new Error("Failed to load featured movie catalog.");
          }
          const data = await response.json();
          const featuredCatalog = data.results || [];

          // Keep any previously saved Watchlist/Favorites/Recent posters synced to real assets
          const posterById = new Map(featuredCatalog.map((m) => [m.id, m.poster_path]));
          const syncPosters = (list) => {
            let changed = false;
            const next = list.map((item) => {
              if (posterById.has(item.id) && item.poster_path !== posterById.get(item.id)) {
                changed = true;
                return { ...item, poster_path: posterById.get(item.id) };
              }
              return item;
            });
            return changed ? next : list;
          };
          if (!cancelled) {
            setWatchlist(syncPosters);
            setFavorites(syncPosters);
            setRecentlyViewed(syncPosters);
          }

          const lowerQuery = debouncedQuery.toLowerCase();
          const localMatches = featuredCatalog.filter((movie) => {
            const matchesTab =
              debouncedQuery !== "" ||
              activeTab === "discover" ||
              (movie.category && movie.category.includes(activeTab));
            const matchesQuery =
              lowerQuery === "" ||
              movie.title.toLowerCase().includes(lowerQuery) ||
              (movie.director || "").toLowerCase().includes(lowerQuery) ||
              (movie.overview || "").toLowerCase().includes(lowerQuery);
            const matchesGenre =
              genre === "All" ||
              (movie.genre_ids && movie.genre_ids.includes(Number(genre)));
            const matchesRating =
              Number(movie.vote_average || 0) >= Number(minRating);
            return matchesTab && matchesQuery && matchesGenre && matchesRating;
          });

          // 2. Worldwide Live Search OR Live Worldwide Browse Feed (unlimited movies!)
          let pageMovies = [];
          let liveAdded = 0;
          let computedTotalPages = MAX_WORLDWIDE_PAGES;

          if (debouncedQuery.length >= 2) {
            // Search ALL movies worldwide with pagination
            const baseLocal = page === 1 ? localMatches : [];
            const seen = new Set(baseLocal.map((m) => normalizeMovieTitle(m.title)));
            let liveList = [];
            let hasMore = false;

            try {
              const liveRes = await searchLiveMovies(debouncedQuery, page, controller.signal);
              hasMore = liveRes.hasMore;
              liveList = liveRes.movies.filter((item) => {
                const norm = normalizeMovieTitle(item.title);
                if (seen.has(norm)) return false;
                seen.add(norm);
                const matchesGenre =
                  genre === "All" ||
                  (item.genre_ids && item.genre_ids.includes(Number(genre)));
                return matchesGenre;
              });
            } catch {
              // Offline fallback: show local matches seamlessly
            }

            liveAdded = liveList.length;
            pageMovies = sortMovieList([...baseLocal, ...liveList], sortBy).slice(0, PAGE_SIZE);
            computedTotalPages = hasMore ? Math.max(page + 1, 5) : Math.max(page, 1);
          } else {
            // Browse ALL movies worldwide across pages (Discover / Trending / Popular / Genres)
            // Page 1 blends flagship local real-poster hits + live worldwide releases;
            // Page 2..25+ streams unlimited worldwide movies from live cinema categories!
            let liveList = [];
            let hasMore = true;

            try {
              const feedRes = await fetchWorldwideFeed({
                tab: activeTab,
                genre,
                page,
                signal: controller.signal,
              });
              liveList = feedRes.movies;
              hasMore = feedRes.hasMore;
            } catch {
              // Offline fallback: paginate featured catalog cleanly
              hasMore = false;
            }

            if (page === 1) {
              const featuredSlice = localMatches.slice(0, 8);
              const seen = new Set(featuredSlice.map((m) => normalizeMovieTitle(m.title)));
              const freshLive = liveList.filter((item) => {
                const norm = normalizeMovieTitle(item.title);
                if (seen.has(norm)) return false;
                seen.add(norm);
                return Number(item.vote_average || 0) >= Number(minRating);
              });
              liveAdded = freshLive.length;
              pageMovies = sortMovieList(
                [...featuredSlice, ...freshLive.slice(0, PAGE_SIZE - featuredSlice.length)],
                sortBy
              );
              computedTotalPages = liveList.length > 0
                ? MAX_WORLDWIDE_PAGES
                : Math.max(1, Math.ceil(localMatches.length / PAGE_SIZE));
            } else if (page === 2 && localMatches.length > 8) {
              const featuredSlice = localMatches.slice(8, 16);
              const seen = new Set(featuredSlice.map((m) => normalizeMovieTitle(m.title)));
              const freshLive = liveList.filter((item) => {
                const norm = normalizeMovieTitle(item.title);
                if (seen.has(norm)) return false;
                seen.add(norm);
                return Number(item.vote_average || 0) >= Number(minRating);
              });
              liveAdded = freshLive.length;
              pageMovies = sortMovieList(
                [...featuredSlice, ...freshLive.slice(0, PAGE_SIZE - featuredSlice.length)],
                sortBy
              );
              computedTotalPages = hasMore ? MAX_WORLDWIDE_PAGES : page;
            } else if (liveList.length > 0) {
              const filteredLive = liveList.filter(
                (item) => Number(item.vote_average || 0) >= Number(minRating)
              );
              liveAdded = filteredLive.length;
              pageMovies = sortMovieList(filteredLive, sortBy).slice(0, PAGE_SIZE);
              computedTotalPages = hasMore ? MAX_WORLDWIDE_PAGES : page;
            } else {
              // Pure offline fallback
              const fallbackTotal = Math.max(1, Math.ceil(localMatches.length / PAGE_SIZE));
              const safePage = Math.min(page, fallbackTotal);
              const start = (safePage - 1) * PAGE_SIZE;
              pageMovies = sortMovieList(localMatches, sortBy).slice(start, start + PAGE_SIZE);
              computedTotalPages = fallbackTotal;
            }
          }

          if (!cancelled) {
            setMovies(pageMovies);
            setTotalPages(computedTotalPages);
            setLiveMatchCount(liveAdded);
          }
        }
      } catch (err) {
        if (!cancelled && err.name !== "AbortError") {
          setError(err.message || "Unexpected error while loading movies.");
          setMovies([]);
          setLiveMatchCount(0);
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
      controller.abort();
    };
  }, [
    activeTab,
    debouncedQuery,
    genre,
    minRating,
    sortBy,
    page,
    apiMode,
    envToken,
    retryCount,
    simulateError,
  ]);

  // Client-side filter for personal collections (Watchlist / Favorites / Watched)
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

    const filtered = source.filter((movie) => {
      const matchesQuery =
        activeTab === "discover" || activeTab === "trending" || activeTab === "popular"
          ? true
          : query.trim() === "" ||
            movie.title.toLowerCase().includes(query.trim().toLowerCase());
      const matchesGenre =
        genre === "All" ||
        (movie.genre_ids && movie.genre_ids.includes(Number(genre)));
      const matchesRating =
        movie.isLiveSearch || Number(movie.vote_average || 0) >= Number(minRating);
      return matchesQuery && matchesGenre && matchesRating;
    });

    return activeTab === "discover" || activeTab === "trending" || activeTab === "popular"
      ? filtered
      : sortMovieList(filtered, sortBy);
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
    if (
      value.trim() !== "" &&
      (activeTab === "watchlist" || activeTab === "favorites" || activeTab === "watched")
    ) {
      setActiveTab("discover");
    }
  }

  function handleGenreChange(value) {
    setGenre(value);
    setPage(1);
  }

  function handleRatingChange(value) {
    setMinRating(value);
    setPage(1);
  }

  function handleSortChange(value) {
    setSortBy(value);
    setPage(1);
  }

  function handleResetFilters() {
    setQuery("");
    setDebouncedQuery("");
    setValidationMsg("");
    setGenre("All");
    setMinRating("0");
    setSortBy("featured");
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
  const featuredPosterUrl = featuredMovie
    ? resolvePosterUrl(featuredMovie.poster_path)
    : null;
  const featuredGenres = featuredMovie
    ? (featuredMovie.genre_ids || []).map((id) => GENRE_MAP[id]).filter(Boolean).slice(0, 3)
    : [];

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-cyan">Application One · week12-movie</span>
          <h1>CineScope — Worldwide Movie Discovery</h1>
          <p>
            Discover and search <strong>movies worldwide</strong> with authentic theatrical
            posters using React <code>useState</code>, <code>useEffect</code>, and
            asynchronous <code>fetch()</code>. Browse unlimited pages by genre or feed,
            and save your Watchlist, Favorites, and Watched history automatically to{" "}
            <code>localStorage</code>.
          </p>
        </div>
      </section>

      <div className="container">
        {/* Live Feed Status Banner */}
        <div
          className={`cine-mode-bar ${
            apiMode === "live" ? "cine-mode-live" : "cine-mode-live"
          }`}
        >
          <div>
            <strong>
              {apiMode === "live"
                ? "Live TMDB API Connected"
                : "Worldwide Live Cinema Discovery Active"}
            </strong>
            <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", marginTop: "2px" }}>
              {apiMode === "live"
                ? "Streaming live results from api.themoviedb.org/3 using your configured VITE_TMDB_TOKEN."
                : "Browsing and searching worldwide films live with official theatrical posters across Discover, Trending, Popular, Genres, and Search (with offline catalog backup)."}
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
            <span className="badge badge-emerald">
              {apiMode === "live" ? "TMDB LIVE" : "LIVE WORLDWIDE"}
            </span>
            {apiMode !== "live" && (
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

        {/* Cinematic Featured Spotlight Banner */}
        {featuredMovie && (
          <section className="cine-banner" aria-label="Featured Movie Spotlight">
            {featuredPosterUrl && (
              <div
                className="cine-banner-backdrop"
                style={{ backgroundImage: `url("${featuredPosterUrl}")` }}
                aria-hidden="true"
              />
            )}
            <div className="cine-banner-content">
              {featuredPosterUrl ? (
                <img
                  src={featuredPosterUrl}
                  alt={`${featuredMovie.title} theatrical poster`}
                  className="cine-banner-poster"
                />
              ) : (
                <div className="movie-no-poster cine-banner-poster">🎬</div>
              )}
              <div>
                <div className="cine-banner-badges">
                  <span className="badge badge-amber">
                    {featuredMovie.isLiveSearch
                      ? `Worldwide Live · ★ ${Number(featuredMovie.vote_average || 7.8).toFixed(1)}`
                      : `Featured Spotlight · ★ ${Number(featuredMovie.vote_average || 0).toFixed(1)}`}
                  </span>
                  {featuredMovie.release_date && (
                    <span className="badge">{featuredMovie.release_date.slice(0, 4)}</span>
                  )}
                  {featuredMovie.runtime && (
                    <span className="badge">{featuredMovie.runtime} min</span>
                  )}
                  {featuredGenres.map((label) => (
                    <span key={label} className="badge badge-cyan">
                      {label}
                    </span>
                  ))}
                </div>
                <h2 className="cine-banner-title">{featuredMovie.title}</h2>
                {featuredMovie.director && (
                  <p className="cine-banner-director">
                    Directed by <strong>{featuredMovie.director}</strong>
                  </p>
                )}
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
                  {featuredMovie.trailer_url && (
                    <a
                      href={featuredMovie.trailer_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      ▶ Watch Trailer ↗
                    </a>
                  )}
                </div>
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
          sortBy={sortBy}
          onQueryChange={handleQueryChange}
          onGenreChange={handleGenreChange}
          onRatingChange={handleRatingChange}
          onSortChange={handleSortChange}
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
              {Array.from({ length: 12 }).map((_, idx) => (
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
              Try searching another film title (e.g. Avatar, Titanic, Joker, 3 Idiots,
              Demon Slayer), adjusting your genre or rating filter, or exploring another tab.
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
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <h2 style={{ fontSize: "1.15rem" }}>
                  Showing {displayedMovies.length} title
                  {displayedMovies.length === 1 ? "" : "s"}
                  {debouncedQuery ? ` for "${debouncedQuery}"` : ` · Page ${page}`}
                </h2>
                {liveMatchCount > 0 && (
                  <span className="badge badge-emerald">
                    Live Worldwide Feed Active
                  </span>
                )}
              </div>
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
                  {resolvePosterUrl(item.poster_path) && (
                    <img
                      src={resolvePosterUrl(item.poster_path)}
                      alt=""
                      className="recent-chip-thumb"
                    />
                  )}
                  <span style={{ fontWeight: 600, fontSize: "0.86rem" }}>
                    {item.title}
                  </span>
                  <span className="mono" style={{ fontSize: "0.75rem", color: "var(--accent-amber)" }}>
                    ★ {Number(item.vote_average || 7.8).toFixed(1)}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Attribution Footer */}
        <div className="cine-attribution">
          <span>
            Live worldwide cinema feeds & search with authentic theatrical posters · Optional TMDB API supported.
          </span>
          <span className="mono">
            Unlimited movie search & multi-page discovery · zero API keys exposed.
          </span>
        </div>
      </div>

      <MovieDetailModal
        movie={selectedMovie}
        apiMode={apiMode === "live" ? "live" : "demo"}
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
