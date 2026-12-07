import { useState } from "react";
import { GENRE_MAP, resolvePosterUrl } from "./movieConstants";

// MovieCard evolved from week12-movie/src/components/MovieCard.jsx
// Supports both TMDB poster paths (/abc.jpg) and local demo poster assets (./images/posters/...)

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
  const [imgFailed, setImgFailed] = useState(false);
  const posterUrl = resolvePosterUrl(movie.poster_path);
  const primaryGenre =
    movie.genre_ids && movie.genre_ids.length > 0
      ? GENRE_MAP[movie.genre_ids[0]] || "Feature"
      : "Feature";

  return (
    <article className="movie-card">
      <div className="movie-poster-wrap">
        {posterUrl && !imgFailed ? (
          <img
            className="movie-poster"
            src={posterUrl}
            alt={`${movie.title} poster`}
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

        <span className="movie-rating-pill" title="Average rating">
          ★ {Number(movie.vote_average || 0).toFixed(1)}
        </span>

        {isWatched && <span className="movie-watched-pill">Watched</span>}
      </div>

      <div className="movie-card-body">
        <h3 className="movie-card-title">{movie.title}</h3>

        <div className="movie-card-meta">
          <span>{movie.release_date ? movie.release_date.slice(0, 4) : "TBA"}</span>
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
