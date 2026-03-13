const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
  { key: 'high', label: '🔴 High' },
  { key: 'medium', label: '🟡 Medium' },
  { key: 'low', label: '🟢 Low' },
];

export default function FilterBar({ filter, onFilterChange, onClearCompleted, hasCompleted }) {
  return (
    <div className="filters" id="filter-bar">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          id={`filter-btn-${key}`}
          className={`filter-btn ${filter === key ? 'active' : ''}`}
          onClick={() => onFilterChange(key)}
        >
          {label}
        </button>
      ))}

      {hasCompleted && (
        <button
          id="clear-completed-btn"
          className="filters__clear-btn"
          onClick={onClearCompleted}
        >
          Clear Done
        </button>
      )}
    </div>
  );
}
