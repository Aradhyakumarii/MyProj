import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const authService = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
};

export const donorService = {
  register: (data) => api.post('/donor/register', data),
  search: (bloodGroup) => api.get('/donor/search', { params: { bloodGroup } }),
};

export const hospitalService = {
  search: (city) => api.get('/hospital/search', { params: { city } }),
};

export default api;
