import { useState, useRef, useEffect } from 'react';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [removing, setRemoving] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(todo.id), 300);
  };

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
      setEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditing(false);
    }
  };

  const itemClass = [
    'todo-item',
    todo.completed ? 'todo-item--completed' : '',
    removing ? 'todo-item--removing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={itemClass} id={`todo-item-${todo.id}`}>
      <div className={`todo-item__priority todo-item__priority--${todo.priority}`} />

      <div
        className={`todo-item__checkbox ${todo.completed ? 'todo-item__checkbox--checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        role="checkbox"
        aria-checked={todo.completed}
        tabIndex={0}
        id={`todo-checkbox-${todo.id}`}
      />

      {editing ? (
        <input
          ref={inputRef}
          className="todo-item__edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
        />
      ) : (
        <div className="todo-item__content" onDoubleClick={() => !todo.completed && setEditing(true)}>
          <span className="todo-item__text">{todo.text}</span>
          <div className="todo-item__meta">{formatDate(todo.createdAt)}</div>
        </div>
      )}

      <div className="todo-item__actions">
        {editing ? (
          <button
            className="todo-item__action-btn todo-item__action-btn--save"
            onClick={handleSave}
            title="Save"
          >
            ✓
          </button>
        ) : (
          <>
            <button
              className="todo-item__action-btn"
              onClick={() => { setEditing(true); setEditText(todo.text); }}
              title="Edit"
              id={`todo-edit-${todo.id}`}
            >
              ✎
            </button>
            <button
              className="todo-item__action-btn todo-item__action-btn--delete"
              onClick={handleDelete}
              title="Delete"
              id={`todo-delete-${todo.id}`}
            >
              ✕
            </button>
          </>
        )}
      </div>
    </li>
  );
}
