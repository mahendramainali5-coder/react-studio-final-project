import { Link } from "react-router";

// Wildcard 404 fallback page (evolved from week13-routerSimple & week13-classProject)

function NotFoundPage() {
  return (
    <div className="container page-enter">
      <div className="not-found-box">
        <div className="not-found-code">404</div>
        <h1 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
          Page Not Found
        </h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
          The route you requested does not match one of REACT STUDIO&apos;s five
          primary pages.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link to="/movies" className="btn btn-secondary">
            Explore CineScope
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
