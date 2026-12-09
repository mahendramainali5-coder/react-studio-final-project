import { Link } from "react-router";
import HeroVisual from "../comp/HeroVisual";
import { COURSE_INFO, STUDENTS, VERIFIED_REACT_SKILLS } from "../data/students";
import { CLASSROOM_JOURNEY, FEATURED_APPS } from "../data/classroomJourney";

const STUDIO_METRICS = [
  { value: "Worldwide", label: "Unlimited Films & Real Posters" },
  { value: "9 Products", label: "TechCart 3×3 KRW Store" },
  { value: "List + Board", label: "FocusFlow Task Workspace" },
  { value: "15 Modules", label: "Classroom Exercises Unified" },
];

function renderAppPreviewVisual(appId) {
  if (appId === "cinescope") {
    return (
      <div className="preview-poster-fan" aria-hidden="true">
        <img src="./images/posters/m1001.jpg" alt="" className="preview-mini-poster left" />
        <img src="./images/posters/m1003.png" alt="" className="preview-mini-poster center" />
        <img src="./images/posters/m1011.jpg" alt="" className="preview-mini-poster right" />
      </div>
    );
  }

  if (appId === "techcart") {
    return (
      <div className="preview-product-row" aria-hidden="true">
        <div className="preview-product-chip">
          <img src="./images/products/laptop.png" alt="" />
        </div>
        <div className="preview-product-chip">
          <img src="./images/products/phone.png" alt="" />
        </div>
        <div className="preview-product-chip">
          <img src="./images/products/monitor.png" alt="" />
        </div>
      </div>
    );
  }

  return (
    <div className="preview-kanban-mini" aria-hidden="true">
      <div className="preview-kanban-col">
        <span className="preview-col-dot cyan" />
        <span className="preview-bar" />
        <span className="preview-bar short" />
      </div>
      <div className="preview-kanban-col">
        <span className="preview-col-dot amber" />
        <span className="preview-bar" />
        <span className="preview-bar short" />
      </div>
      <div className="preview-kanban-col">
        <span className="preview-col-dot emerald" />
        <span className="preview-bar" />
        <span className="preview-bar short" />
      </div>
    </div>
  );
}

function HomePage() {
  function scrollToProjects() {
    const el = document.getElementById("featured-applications");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="page-enter">
      {/* Flagship Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-kicker">
              <span className="badge badge-cyan">{COURSE_INFO.college}</span>
              <span className="badge badge-violet">
                React Final Project {COURSE_INFO.year}
              </span>
              <span className="badge">{COURSE_INFO.major}</span>
            </div>

            <h1 className="hero-title">
              Built to learn.
              <br />
              <span className="hero-title-accent">Designed to inspire.</span>
            </h1>

            <p className="hero-support">
              Two developers. Three applications. One experience.
            </p>

            <p className="hero-desc">
              <strong>{COURSE_INFO.projectName}</strong> —{" "}
              <em>{COURSE_INFO.tagline}</em> An integrated React JavaScript
              portfolio transforming weekly classroom exercises into three
              interactive, persistent web applications.
            </p>

            <div className="hero-cta">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={scrollToProjects}
              >
                Explore Projects
              </button>
              <Link to="/movies" className="btn btn-secondary btn-lg">
                Launch CineScope
              </Link>
              <Link to="/profile" className="btn btn-ghost btn-lg">
                Meet the Team
              </Link>
            </div>

            <div className="hero-authors" aria-label="Project Developers">
              {STUDENTS.map((student) => (
                <Link key={student.id} to="/profile" className="author-chip">
                  <span
                    className="author-dot"
                    style={{ background: student.accentColor }}
                  >
                    {student.initials}
                  </span>
                  <div>
                    <strong>{student.name}</strong>
                    <span>ID: {student.id}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <HeroVisual />
        </div>

        {/* Studio Metrics Ribbon */}
        <div className="container">
          <div className="studio-metrics-ribbon" aria-label="Project highlights">
            {STUDIO_METRICS.map((item) => (
              <div key={item.label} className="studio-metric-item">
                <strong className="studio-metric-value">{item.value}</strong>
                <span className="studio-metric-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Featured Applications */}
      <section className="section" id="featured-applications">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="badge badge-cyan">Three Flagship Applications</span>
              <h2>Interactive Experiences Built with React</h2>
              <p className="section-subtitle">
                Each application builds directly on verified weekly classroom
                projects using React functional components, Hooks, and persistent
                state.
              </p>
            </div>
          </div>

          <div className="apps-grid">
            {FEATURED_APPS.map((app) => (
              <article key={app.id} className="app-card">
                <div className={`app-preview app-preview-${app.accent}`}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className={`badge badge-${app.accent}`}>
                      {app.subtitle}
                    </span>
                    <span
                      className="mono"
                      style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}
                    >
                      {app.route}
                    </span>
                  </div>

                  {renderAppPreviewVisual(app.id)}
                </div>

                <div className="app-card-body">
                  <div>
                    <h3>{app.name}</h3>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-muted)",
                        marginTop: "2px",
                      }}
                    >
                      {app.subtitle}
                    </p>
                  </div>

                  <p className="app-card-desc">{app.description}</p>

                  <div>
                    <p className="profile-section-title" style={{ marginBottom: "6px" }}>
                      Classroom Sources
                    </p>
                    <div className="app-ref-list">
                      {app.classroomRefs.map((ref) => (
                        <span key={ref} className="app-ref-tag">
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="app-card-footer">
                    <span
                      style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}
                    >
                      {app.highlights[0]}
                    </span>
                    <Link to={app.route} className="btn btn-primary btn-sm">
                      Open App →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Classroom to Creation */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="badge badge-violet">Classroom to Creation</span>
              <h2>How Weekly Exercises Evolved into REACT STUDIO</h2>
              <p className="section-subtitle">
                Every stage below maps directly to verified folders from our
                Ulsan College React Programming curriculum.
              </p>
            </div>
          </div>

          <div className="journey-list">
            {CLASSROOM_JOURNEY.map((step) => (
              <div key={step.stage} className="journey-card">
                <span className="journey-stage">{step.stage}</span>
                <h3>{step.title}</h3>
                <span className="journey-folders">{step.folders}</span>
                <p>{step.evolution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* React Technologies Used */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="badge badge-emerald">Core Curriculum Stack</span>
              <h2>React Technologies Applied</h2>
              <p className="section-subtitle">
                Built strictly with React JavaScript, JSX, standard CSS, Vite,
                and React Router — faithful to the classroom teaching approach.
              </p>
            </div>
          </div>

          <div className="tech-grid">
            {VERIFIED_REACT_SKILLS.map((skill) => (
              <div key={skill.title} className="tech-card">
                <h3>{skill.title}</h3>
                <span className="tech-source">{skill.source}</span>
                <p>{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
