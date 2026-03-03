import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // We can add global error handling here later
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
