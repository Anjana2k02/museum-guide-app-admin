import axios from 'axios';

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Handle specific error codes
      switch (error.response.status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
        case 403:
          // Forbidden
          console.error('Access forbidden');
          break;
        case 404:
          // Not found
          console.error('Resource not found');
          break;
        case 500:
          // Server error
          console.error('Server error');
          break;
        default:
          console.error('An error occurred');
      }
    }
    return Promise.reject(error);
  }
);

// API methods
const api = {
  // Auth APIs
  auth: {
    login: (credentials) => axiosInstance.post('/auth/login', credentials),
    logout: () => axiosInstance.post('/auth/logout'),
    refreshToken: () => axiosInstance.post('/auth/refresh'),
    getProfile: () => axiosInstance.get('/auth/profile'),
  },

  // User APIs
  users: {
    getAll: (params) => axiosInstance.get('/users', { params }),
    getById: (id) => axiosInstance.get(`/users/${id}`),
    create: (data) => axiosInstance.post('/users', data),
    update: (id, data) => axiosInstance.put(`/users/${id}`, data),
    delete: (id) => axiosInstance.delete(`/users/${id}`),
    updateStatus: (id, status) => axiosInstance.patch(`/users/${id}/status`, { status }),
  },

  // Dashboard APIs
  dashboard: {
    getStats: () => axiosInstance.get('/dashboard/stats'),
    getRecentActivities: () => axiosInstance.get('/dashboard/activities'),
    getChartData: (type) => axiosInstance.get(`/dashboard/charts/${type}`),
  },

  // Settings APIs
  settings: {
    getAll: () => axiosInstance.get('/settings'),
    update: (data) => axiosInstance.put('/settings', data),
    getByKey: (key) => axiosInstance.get(`/settings/${key}`),
    updateByKey: (key, value) => axiosInstance.put(`/settings/${key}`, { value }),
  },

  // Museum specific APIs (you can add more as needed)
  museum: {
    getExhibitions: (params) => axiosInstance.get('/exhibitions', { params }),
    getArtifacts: (params) => axiosInstance.get('/artifacts', { params }),
    getVisitors: (params) => axiosInstance.get('/visitors', { params }),
    getCollections: (params) => axiosInstance.get('/collections', { params }),
  },
};

export default api;
export { axiosInstance };
