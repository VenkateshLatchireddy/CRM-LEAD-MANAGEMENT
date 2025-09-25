import axios from 'axios';
export default function apiClient(token) {
  const inst = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
  return inst;
}
