import { GENRE_OPTIONS } from "./movieConstants";

// SearchBar component evolved directly from week12-movie/src/components/SearchBar.jsx

function SearchBar({
  query,
  genre,
  minRating,
  onQueryChange,
  onGenreChange,
  onRatingChange,
  onReset,
}) {
  return (
    <div className="cine-search-bar" role="search" aria-label="Movie search and filters">
      <label className="cine-field">
        <span>Movie Title</span>
        <input
          type="text"
          className="input"
          placeholder="Search movies (e.g. Interstellar, Parasite, Dune)..."
          value={query}
          maxLength={85}
          onChange={(e) => onQueryChange(e.target.value)}
        />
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

      <button
        type="button"
        className="btn btn-secondary"
        onClick={onReset}
        title="Reset search and filters"
      >
        Reset
      </button>
    </div>
  );
}

export default SearchBar;
