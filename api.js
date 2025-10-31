import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const signup = (data) => axios.post(`${API_BASE}/auth/signup`, data);
export const login = (data) => axios.post(`${API_BASE}/auth/login`, data);
export const createMood = (data) => axios.post(`${API_BASE}/moodboard`, data, { headers: getAuthHeader() });
export const getToday = () => axios.get(`${API_BASE}/moodboard/today`, { headers: getAuthHeader() });
export const getAll = () => axios.get(`${API_BASE}/moodboard/all`, { headers: getAuthHeader() });
