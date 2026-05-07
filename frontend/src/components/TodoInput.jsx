import { useState } from 'react';

const TodoInput = ({ onAdd }) => {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    onAdd(trimmed);
    setValue('');
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="todo-input-group">
      <input
        type="text"
        className="todo-input"
        placeholder="할 일을 입력하세요"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyPress}
        aria-label="새 할 일 입력"
      />
      <button type="button" className="todo-add-button" onClick={handleSubmit}>
        추가하기
      </button>
    </div>
  );
};

export default TodoInput;
