// Real-time Productivity Analytics computed directly from FocusFlow task state

function ProductivityStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "done").length;
  const remaining = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const todayStr = new Date().toISOString().slice(0, 10);
  const completedToday = tasks.filter(
    (t) => t.status === "done" && t.completedAt && t.completedAt.slice(0, 10) === todayStr
  ).length;
  const overdueCount = tasks.filter(
    (t) => t.status !== "done" && t.dueDate && t.dueDate < todayStr
  ).length;

  return (
    <section aria-label="Productivity Summary">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value">{total}</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Completed</span>
          <span className="stat-value" style={{ color: "var(--accent-emerald)" }}>
            {completed}
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Remaining</span>
          <span className="stat-value" style={{ color: "var(--accent-cyan)" }}>
            {remaining}
          </span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Completion Rate</span>
          <span className="stat-value" style={{ color: "var(--accent-violet)" }}>
            {percentage}%
          </span>
        </div>
      </div>

      <div className="progress-card">
        <div className="progress-header">
          <strong>Overall Task Progress</strong>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <span className="badge badge-emerald">
              Done Today: {completedToday}
            </span>
            {overdueCount > 0 && (
              <span className="badge badge-rose">
                Overdue: {overdueCount}
              </span>
            )}
            <span className="mono" style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>
              {completed} / {total} complete
            </span>
          </div>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion percentage"
        >
          <div className="progress-fill" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    </section>
  );
}

export default ProductivityStats;
