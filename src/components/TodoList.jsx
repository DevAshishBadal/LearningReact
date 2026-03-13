import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (todos.length === 0) {
    return (
      <div className="todo-list__empty" id="todo-empty-state">
        <div className="todo-list__empty-icon">📋</div>
        <div className="todo-list__empty-text">No tasks yet</div>
        <div className="todo-list__empty-hint">Add your first task above to get started!</div>
      </div>
    );
  }

  return (
    <ul className="todo-list" id="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
