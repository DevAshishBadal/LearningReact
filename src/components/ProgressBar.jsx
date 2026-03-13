export default function ProgressBar({ todos }) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="progress" id="progress-bar">
      <div className="progress__bar-bg">
        <div className="progress__bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress__label">
        <span>Progress</span>
        <span>{pct}%</span>
      </div>
    </div>
  );
}
