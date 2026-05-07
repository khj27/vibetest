const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button type="button" className="todo-checkbox" onClick={() => onToggle(todo.id)} aria-label="완료 상태 토글">
        <span>{todo.completed ? '✓' : ''}</span>
      </button>
      <div className="todo-content">
        <p className="todo-text">{todo.text}</p>
        <span className="todo-date">{new Date(todo.createdAt).toLocaleString('ko-KR')}</span>
      </div>
      <button type="button" className="todo-delete-button" onClick={() => onDelete(todo.id)} aria-label="삭제">
        삭제
      </button>
    </li>
  );
};

export default TodoItem;
