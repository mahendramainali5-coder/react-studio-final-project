import { useEffect, useState } from "react";
import { GENRE_MAP, resolvePosterUrl } from "./movieConstants";

// MovieCard evolved from week12-movie/src/components/MovieCard.jsx
// Supports local real theatrical posters (./images/posters/...), live search poster URLs,
// and Live TMDB poster paths (/abc.jpg), with a clean fallback if an external image fails.

function MovieCard({
  movie,
  isInWatchlist,
  isFavorite,
  isWatched,
  onSelect,
  onToggleWatchlist,
  onToggleFavorite,
  onToggleWatched,
}) {
  const posterUrl = resolvePosterUrl(movie.poster_path);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [posterUrl]);

  const primaryGenre =
    movie.genre_ids && movie.genre_ids.length > 0
      ? GENRE_MAP[movie.genre_ids[0]] || "Feature"
      : "Feature";
  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : "TBA";

  return (
    <article className="movie-card">
      <div
        className="movie-poster-wrap"
        onClick={() => onSelect(movie)}
        role="button"
        tabIndex={0}
        aria-label={`Inspect ${movie.title}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(movie);
          }
        }}
      >
        {posterUrl && !imgFailed ? (
          <img
            className="movie-poster"
            src={posterUrl}
            alt={`${movie.title} theatrical poster`}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="movie-no-poster" aria-label="No poster available">
            <span style={{ fontSize: "1.8rem" }} aria-hidden="true">
              🎬
            </span>
            <strong style={{ fontSize: "0.88rem", color: "var(--text-primary)" }}>
              No Poster Available
            </strong>
            <span style={{ fontSize: "0.75rem" }}>{movie.title}</span>
          </div>
        )}

        <div className="movie-poster-scrim" aria-hidden="true" />

        <span className="movie-rating-pill" title="Rating">
          ★ {Number(movie.vote_average || 7.8).toFixed(1)}
        </span>

        {isWatched ? (
          <span className="movie-watched-pill">Watched</span>
        ) : (
          movie.isLiveSearch && <span className="movie-live-pill">LIVE</span>
        )}

        <div className="movie-poster-hover-meta" aria-hidden="true">
          <span>{releaseYear}</span>
          {movie.runtime ? <span>{movie.runtime}m</span> : <span>{primaryGenre}</span>}
        </div>
      </div>

      <div className="movie-card-body">
        <h3 className="movie-card-title">{movie.title}</h3>

        <div className="movie-card-meta">
          <span>{releaseYear}</span>
          <span>{primaryGenre}</span>
        </div>

        <p className="movie-card-overview">
          {movie.overview || "No description available for this title."}
        </p>

        <div className="movie-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
            onClick={() => onSelect(movie)}
          >
            View Details
          </button>

          <button
            type="button"
            className={`icon-toggle-btn ${isInWatchlist ? "active" : ""}`}
            onClick={() => onToggleWatchlist(movie)}
            aria-label={isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}
            title={isInWatchlist ? "In Watchlist" : "Add to Watchlist"}
          >
            {isInWatchlist ? "✓" : "+"}
          </button>

          <button
            type="button"
            className={`icon-toggle-btn ${isFavorite ? "active-heart" : ""}`}
            onClick={() => onToggleFavorite(movie)}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            title={isFavorite ? "Favorited" : "Favorite"}
          >
            {isFavorite ? "♥" : "♡"}
          </button>

          <button
            type="button"
            className={`icon-toggle-btn ${isWatched ? "active" : ""}`}
            onClick={() => onToggleWatched(movie)}
            aria-label={isWatched ? "Mark as unwatched" : "Mark as watched"}
            title={isWatched ? "Watched" : "Mark as Watched"}
          >
            👁
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
