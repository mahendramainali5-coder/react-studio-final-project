// Pagination component evolved directly from week12-movie/src/components/Pagination.jsx

function Pagination({ page, totalPages, loading, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="cine-pagination" aria-label="Movie results pagination">
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        disabled={loading || page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        ← Previous
      </button>

      <span className="mono" style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
        Page {totalPages === 0 ? 0 : page} / {totalPages}
      </span>

      <button
        type="button"
        className="btn btn-secondary btn-sm"
        disabled={loading || page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next →
      </button>
    </div>
  );
}

export default Pagination;
