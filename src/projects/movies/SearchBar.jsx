import { GENRE_OPTIONS } from "./movieConstants";

// SearchBar component evolved directly from week12-movie/src/components/SearchBar.jsx
// Supports instant title filtering, worldwide live search suggestions, genre/rating filters, and sorting.

const QUICK_SEARCH_PICKS = [
  "Interstellar",
  "Avatar",
  "Titanic",
  "Avengers",
  "Train to Busan",
  "Joker",
  "Parasite",
];

function SearchBar({
  query,
  genre,
  minRating,
  sortBy,
  onQueryChange,
  onGenreChange,
  onRatingChange,
  onSortChange,
  onReset,
}) {
  return (
    <div className="cine-search-panel" role="search" aria-label="Movie search and filters">
      <div className="cine-search-bar">
        <label className="cine-field">
          <span>Search Any Movie Worldwide</span>
          <div className="cine-search-input-wrap">
            <span className="cine-search-icon" aria-hidden="true">
              ⌕
            </span>
            <input
              type="text"
              className="input cine-search-input"
              placeholder="Try Interstellar, Avatar, Titanic, Joker, Train to Busan..."
              value={query}
              maxLength={85}
              onChange={(e) => onQueryChange(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="cine-clear-btn"
                onClick={() => onQueryChange("")}
                aria-label="Clear search query"
                title="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </label>

        <label className="cine-field">
          <span>Genre</span>
          <select
            className="select"
            value={genre}
            onChange={(e) => onGenreChange(e.target.value)}
          >
            {GENRE_OPTIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="cine-field">
          <span>Minimum Rating</span>
          <select
            className="select"
            value={minRating}
            onChange={(e) => onRatingChange(e.target.value)}
          >
            <option value="0">All ratings</option>
            <option value="7">7.0 or higher</option>
            <option value="8">8.0 or higher</option>
            <option value="8.4">8.4 or higher</option>
          </select>
        </label>

        <label className="cine-field">
          <span>Sort By</span>
          <select
            className="select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest First</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </label>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onReset}
          title="Reset search and filters"
        >
          Reset
        </button>
      </div>

      <div className="cine-quick-picks" aria-label="Quick movie search suggestions">
        <span className="cine-quick-label">Try live search:</span>
        {QUICK_SEARCH_PICKS.map((title) => (
          <button
            key={title}
            type="button"
            className={`cine-pick-chip ${
              query.trim().toLowerCase() === title.toLowerCase() ? "active" : ""
            }`}
            onClick={() => onQueryChange(title)}
          >
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;
