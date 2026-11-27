import axios from 'axios';

const API_BASE = (import.meta.env.VITE_API_URL as string) || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const getEvents = () => api.get('/events');
export const getEvent = (id: string) => api.get(`/events/${id}`);
export const registerForEvent = (id: string, token?: string) =>
  api.post(
    `/events/${id}/register`,
    {},
    { headers: token ? { Authorization: `Bearer ${token}` } : {} }
  );

export const getMe = (token?: string) => api.get('/users/me', { headers: token ? { Authorization: `Bearer ${token}` } : {} });

export const registerUser = (payload: { name: string; email: string; password: string }) =>
  api.post('/auth/register', payload);

export const loginUser = (payload: { email: string; password: string }) => api.post('/auth/login', payload);

export const submitContact = (payload: { name: string; email: string; message: string }) =>
  api.post('/contact', payload);

export default api;
