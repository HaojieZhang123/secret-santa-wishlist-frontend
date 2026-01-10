import axios from 'axios';

// Create axios instance
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add access token to headers
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle 401 (Unauthorized) and potential token refresh (placeholder)
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // If error is 401 and we haven't tried to refresh yet
        if (error.response && error.response.status === 401 && !originalRequest._retry) {
            // Placeholder for refresh logic. 
            // For now, just clear storage and redirect (or let AuthContext handle it)
            // In a real app, we would call refresh endpoint here.

            // For scaffolding, we'll simple reject so UI can handle login redirect
        }
        return Promise.reject(error);
    }
);

export default api;
