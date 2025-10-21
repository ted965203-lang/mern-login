import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    try { localStorage.setItem('authToken', token); } catch (e) { /* ignore storage errors */ }
  } else {
    delete api.defaults.headers.common['Authorization'];
    try { localStorage.removeItem('authToken'); } catch (e) { /* ignore */ }
  }
}

// Initialize token from storage on import
try {
  const token = localStorage.getItem('authToken');
  if (token) setAuthToken(token);
} catch (e) {
  // ignore
}

export default api;
