import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  res => res.data,
  err => {
    const msg = err.response?.data?.error || err.message || 'Network error';
    return Promise.reject(new Error(msg));
  }
);

export const menuAPI = {
  getAll:    (category) => api.get('/menu', { params: category ? { category } : {} }),
  getById:   (id)       => api.get(`/menu/${id}`),
  create:    (data)     => api.post('/menu', data),
  update:    (id, data) => api.put(`/menu/${id}`, data),
  remove:    (id)       => api.delete(`/menu/${id}`),
};

export const reservationAPI = {
  create: (data) => api.post('/reservations', data),
  getAll: (params) => api.get('/reservations', { params }),
  updateStatus: (id, status) => api.patch(`/reservations/${id}`, { status }),
};

export const contactAPI = {
  send: (data) => api.post('/contact', data),
};
