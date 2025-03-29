import axios from 'axios';

// Create an axios instance with interceptors
const api = axios.create({
    baseURL: 'http://localhost:8086'
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle token refresh on 401 errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        
        // If the error is 401 (Unauthorized) and we haven't tried to refresh the token yet
        if (error.response && error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            try {
                // Get refresh token
                const refreshToken = localStorage.getItem('refreshToken');
                
                // Call the refresh token endpoint
                const response = await axios.post('http://localhost:8086/api/auth/refresh', {
                    refreshToken: refreshToken
                });
                
                // Store the new access token
                const { accessToken } = response.data;
                localStorage.setItem('accessToken', accessToken);
                
                // Update the failed request with the new token
                originalRequest.headers.Authorization = accessToken;
                
                // Retry the original request
                return api(originalRequest);
                
            } catch (refreshError) {
                // If refresh token is invalid/expired, redirect to login
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        
        return Promise.reject(error);
    }
);

export default api;