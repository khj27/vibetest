const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const checkResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'API 요청에 실패했습니다.');
  }
  return response.json().catch(() => null);
};

export const fetchTodos = () => {
  return fetch(`${API_BASE}/todos`).then(checkResponse);
};

export const createTodo = (text) => {
  return fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  }).then(checkResponse);
};

export const toggleTodo = (id) => {
  return fetch(`${API_BASE}/todos/${id}/toggle`, {
    method: 'PATCH',
  }).then(checkResponse);
};

export const deleteTodo = (id) => {
  return fetch(`${API_BASE}/todos/${id}`, {
    method: 'DELETE',
  }).then((response) => {
    if (!response.ok) {
      return checkResponse(response);
    }
    return null;
  });
};
