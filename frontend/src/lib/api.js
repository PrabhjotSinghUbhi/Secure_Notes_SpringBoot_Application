const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

async function request(path, { token, ...options } = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : await response.text();

  if (!response.ok) {
    const message = data && typeof data === 'object' && data.message ? data.message : 'Request failed';
    throw new Error(message);
  }

  return data;
}

export const api = {
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  listNotes: (token, search) => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return request(`/notes${query}`, { token, method: 'GET' });
  },
  createNote: (token, payload) => request('/notes', { token, method: 'POST', body: JSON.stringify(payload) }),
  updateNote: (token, id, payload) => request(`/notes/${id}`, { token, method: 'PUT', body: JSON.stringify(payload) }),
  deleteNote: (token, id) => request(`/notes/${id}`, { token, method: 'DELETE' })
};
