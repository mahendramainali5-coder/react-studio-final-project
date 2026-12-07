import { Link } from "react-router";
import ReactLogo from "./ReactLogo";
import { COURSE_INFO, STUDENTS } from "../data/students";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: "10px" }}>
              <ReactLogo size={30} />
              <span>{COURSE_INFO.projectName}</span>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", maxWidth: "400px" }}>
              {COURSE_INFO.tagline} Built for {COURSE_INFO.course} ({COURSE_INFO.year}) at{" "}
              {COURSE_INFO.college}, Department of {COURSE_INFO.major}.
            </p>
          </div>

          <div>
            <p className="profile-section-title">Explore Pages</p>
            <div className="footer-nav">
              <Link to="/">Home</Link>
              <Link to="/profile">Profile</Link>
              <Link to="/movies">Movies</Link>
              <Link to="/shop">Shop</Link>
              <Link to="/tasks">Tasks</Link>
            </div>
          </div>

          <div>
            <p className="profile-section-title">Developers</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "0.88rem" }}>
              {STUDENTS.map((student) => (
                <span key={student.id} style={{ color: "var(--text-secondary)" }}>
                  {student.name}{" "}
                  <span className="mono" style={{ color: "var(--accent-cyan)", fontSize: "0.8rem" }}>
                    ({student.id})
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {COURSE_INFO.year} {COURSE_INFO.projectName} · {COURSE_INFO.college} ({COURSE_INFO.major})
          </span>
          <span>React JavaScript · JSX · Standard CSS · Vite · React Router</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
