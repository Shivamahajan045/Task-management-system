const STATS = [
  { key: "Todo", label: "To Do", icon: "○", color: "stat-todo" },
  { key: "In Progress", label: "In Progress", icon: "◐", color: "stat-progress" },
  { key: "Done", label: "Completed", icon: "●", color: "stat-done" },
];

export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.stage === "Done").length;
  const progress = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stat-card stat-overview glass-panel">
        <div className="progress-ring" style={{ "--p": progress }}>
          <span>{progress}%</span>
        </div>
        <div>
          <p className="stat-label">Completion</p>
          <p className="stat-value">
            {done} <span className="stat-of">/ {total} tasks</span>
          </p>
        </div>
      </div>

      {STATS.map(({ key, label, icon, color }) => {
        const count = tasks.filter((t) => t.stage === key).length;
        return (
          <div key={key} className={`stat-card glass-panel ${color}`}>
            <span className="stat-icon">{icon}</span>
            <div>
              <p className="stat-label">{label}</p>
              <p className="stat-value">{count}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
