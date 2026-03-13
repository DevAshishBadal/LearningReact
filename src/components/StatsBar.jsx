export default function StatsBar({ todos }) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="stats" id="stats-bar">
      <div className="stat-card">
        <div className="stat-card__value">{total}</div>
        <div className="stat-card__label">Total</div>
      </div>
      <div className="stat-card">
        <div className="stat-card__value stat-card__value--warning">{pending}</div>
        <div className="stat-card__label">Pending</div>
      </div>
      <div className="stat-card">
        <div className="stat-card__value stat-card__value--success">{completed}</div>
        <div className="stat-card__label">Done</div>
      </div>
    </div>
  );
}
