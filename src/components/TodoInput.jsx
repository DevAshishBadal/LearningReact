import { useState } from 'react';

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('low');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
  };

  return (
    <div className="todo-input">
      <form className="todo-input__form" onSubmit={handleSubmit}>
        <input
          id="todo-text-input"
          className="todo-input__field"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />
        <button
          id="todo-add-btn"
          className="todo-input__btn"
          type="submit"
          disabled={!text.trim()}
        >
          Add Task
        </button>
      </form>

      <div className="todo-input__options">
        {['high', 'medium', 'low'].map((p) => (
          <button
            key={p}
            type="button"
            id={`priority-btn-${p}`}
            className={`priority-btn priority-btn--${p} ${priority === p ? 'active' : ''}`}
            onClick={() => setPriority(p)}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
