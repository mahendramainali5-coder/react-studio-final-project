import { useEffect, useState } from "react";
import Modal from "../../comp/Modal";
import { GENRE_MAP, resolvePosterUrl } from "./movieConstants";

// MovieDetailModal evolved from week12-movie/src/components/MovieDetail.jsx
// Fetches live cast & trailer links in Live TMDB API mode, or displays rich local / live-search metadata.

function MovieDetailModal({
  movie,
  apiMode,
  tmdbToken,
  isInWatchlist,
  isFavorite,
  isWatched,
  onClose,
  onToggleWatchlist,
  onToggleFavorite,
  onToggleWatched,
}) {
  const [cast, setCast] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [loadingExtras, setLoadingExtras] = useState(false);

  useEffect(() => {
    if (!movie) return;

    if (apiMode === "demo" || !tmdbToken || movie.isLiveSearch) {
      setCast(movie.cast || []);
      setTrailerUrl(
        movie.trailer_url ||
          `https://www.youtube.com/results?search_query=${encodeURIComponent(
            `${movie.title} official trailer`
          )}`
      );
      return;
    }

    let cancelled = false;

    async function loadMovieExtras() {
      setLoadingExtras(true);
      try {
        const headers = { Authorization: `Bearer ${tmdbToken}` };
        const [creditsRes, videosRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/movie/${movie.id}/credits?language=en-US`, { headers }),
          fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?language=en-US`, { headers }),
        ]);

        if (!cancelled && creditsRes.ok) {
          const creditsData = await creditsRes.json();
          setCast((creditsData.cast || []).slice(0, 6).map((person) => person.name));
        }

        if (!cancelled && videosRes.ok) {
          const videosData = await videosRes.json();
          const trailer = (videosData.results || []).find(
            (vid) => vid.site === "YouTube" && (vid.type === "Trailer" || vid.type === "Teaser")
          );
          setTrailerUrl(
            trailer
              ? `https://www.youtube.com/watch?v=${trailer.key}`
              : `https://www.youtube.com/results?search_query=${encodeURIComponent(
                  `${movie.title} official trailer`
                )}`
          );
        }
      } catch {
        if (!cancelled) {
          setCast(movie.cast || []);
          setTrailerUrl(
            `https://www.youtube.com/results?search_query=${encodeURIComponent(
              `${movie.title} official trailer`
            )}`
          );
        }
      } finally {
        if (!cancelled) setLoadingExtras(false);
      }
    }

    loadMovieExtras();
    return () => {
      cancelled = true;
    };
  }, [movie, apiMode, tmdbToken]);

  if (!movie) return null;

  const posterUrl = resolvePosterUrl(movie.poster_path);
  const genreLabels = (movie.genre_ids || [])
    .map((id) => GENRE_MAP[id])
    .filter(Boolean);
  const subtitleText = movie.isLiveSearch
    ? `Release: ${movie.release_date ? movie.release_date.slice(0, 4) : "Unknown"} · Worldwide Live Search Result`
    : `Release: ${movie.release_date || "Unknown"} · Rating: ★ ${Number(
        movie.vote_average || 0
      ).toFixed(1)}`;

  return (
    <Modal
      isOpen={Boolean(movie)}
      title={movie.title}
      subtitle={subtitleText}
      onClose={onClose}
    >
      <div className="movie-detail-stage">
        {posterUrl && (
          <div
            className="movie-detail-aura"
            style={{ backgroundImage: `url("${posterUrl}")` }}
            aria-hidden="true"
          />
        )}

        <div className="movie-detail-layout">
          <div>
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={`${movie.title} poster`}
                className="movie-detail-poster"
              />
            ) : (
              <div
                className="movie-no-poster"
                style={{ aspectRatio: "2 / 3", borderRadius: "var(--radius-md)" }}
              >
                <span style={{ fontSize: "2rem" }}>🎬</span>
                <span>No Poster Available</span>
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {movie.isLiveSearch && (
                <span className="badge badge-emerald">Worldwide Live Search</span>
              )}
              {genreLabels.map((label) => (
                <span key={label} className="badge badge-cyan">
                  {label}
                </span>
              ))}
              {movie.runtime && (
                <span className="badge">{movie.runtime} min</span>
              )}
              {movie.director && (
                <span className="badge badge-violet">Dir. {movie.director}</span>
              )}
            </div>

            <div>
              <h3 className="profile-section-title">Overview</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.65 }}>
                {movie.overview || "No overview available."}
              </p>
            </div>

            <div>
              <h3 className="profile-section-title">Cast & Credits</h3>
              {loadingExtras ? (
                <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>
                  Loading cast information...
                </p>
              ) : cast.length > 0 ? (
                <div className="cast-list">
                  {cast.map((actor) => (
                    <span key={actor} className="badge">
                      {actor}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>
                  {movie.director
                    ? `Directed by ${movie.director}. Full cast available on the film's reference page.`
                    : "Explore full credits via the trailer or reference link below."}
                </p>
              )}
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                paddingTop: "12px",
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              <button
                type="button"
                className={`btn btn-sm ${isInWatchlist ? "btn-primary" : "btn-secondary"}`}
                onClick={() => onToggleWatchlist(movie)}
              >
                {isInWatchlist ? "✓ In Watchlist" : "+ Add to Watchlist"}
              </button>

              <button
                type="button"
                className={`btn btn-sm ${isFavorite ? "btn-danger" : "btn-secondary"}`}
                onClick={() => onToggleFavorite(movie)}
              >
                {isFavorite ? "♥ Favorited" : "♡ Favorite"}
              </button>

              <button
                type="button"
                className={`btn btn-sm ${isWatched ? "btn-primary" : "btn-secondary"}`}
                onClick={() => onToggleWatched(movie)}
              >
                {isWatched ? "👁 Watched" : "Mark Watched"}
              </button>

              {trailerUrl && (
                <a
                  href={trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  ▶ Watch Trailer ↗
                </a>
              )}

              {movie.wikiUrl && (
                <a
                  href={movie.wikiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  Film Info ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default MovieDetailModal;
