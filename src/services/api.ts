import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_API_URL || 'https://14.design.htmlacademy.pro/six-cities';
const REQUEST_TIMEOUT = 5000;
export const TOKEN_KEY = 'six-cities-token';

export const api = axios.create({
  baseURL: BACKEND_URL,
  timeout: REQUEST_TIMEOUT,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers['X-Token'] = token;
  }
  return config;
});
