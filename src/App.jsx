import { useState, useMemo } from 'react';
import './App.css';
import { useTodos } from './hooks/useTodos';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import StatsBar from './components/StatsBar';
import ProgressBar from './components/ProgressBar';
import FilterBar from './components/FilterBar';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState('all');

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed);
      case 'completed':
        return todos.filter((t) => t.completed);
      case 'high':
        return todos.filter((t) => t.priority === 'high');
      case 'medium':
        return todos.filter((t) => t.priority === 'medium');
      case 'low':
        return todos.filter((t) => t.priority === 'low');
      default:
        return todos;
    }
  }, [todos, filter]);

  const hasCompleted = todos.some((t) => t.completed);

  return (
    <div className="app" id="app">
      <header className="header">
        <h1 className="header__title">TodoFlow</h1>
        <p className="header__subtitle">Stay organized. Stay productive.</p>
      </header>

      <StatsBar todos={todos} />
      <ProgressBar todos={todos} />
      <TodoInput onAdd={addTodo} />
      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        onClearCompleted={clearCompleted}
        hasCompleted={hasCompleted}
      />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />

      <footer className="footer">
        Double-click a task to edit · Tasks are saved locally
      </footer>
    </div>
  );
}

export default App;
