import TodoItem from './TodoItem.jsx';

const TodoList = ({ todos, onToggle, onDelete }) => {
  if (!todos.length) {
    return <p className="empty-state">아직 추가된 할 일이 없어요. 할 일을 입력하고 추가해보세요.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
};

export default TodoList;
