import { useEffect, useState } from 'react';
import TodoInput from './components/TodoInput.jsx';
import TodoList from './components/TodoList.jsx';
import { fetchTodos, createTodo, toggleTodo, deleteTodo } from './api/todoApi.js';
import './App.css';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadTodos = async () => {
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAddTodo = async (text) => {
    try {
      const newTodo = await createTodo(text);
      setTodos((prev) => [newTodo, ...prev]);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      const updatedTodo = await toggleTodo(id);
      setTodos((prev) => prev.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="app-shell">
      <section className="app-card">
        <header className="app-header">
          <h1>체크리스트</h1>
          <p>할 일을 추가하고 완료 상태를 관리해보세요.</p>
        </header>

        <TodoInput onAdd={handleAddTodo} />

        {error && <div className="error-message">{error}</div>}
        {loading ? <div className="loading-state">로딩 중...</div> : <TodoList todos={todos} onToggle={handleToggleTodo} onDelete={handleDeleteTodo} />}
      </section>
    </main>
  );
};

export default App;
