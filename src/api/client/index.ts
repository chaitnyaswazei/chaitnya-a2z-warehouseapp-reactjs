import axios, { AxiosInstance } from 'axios';
import { API_CONFIG } from './config';
import { setupInterceptors } from './interceptors';

// Create Axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Setup request/response interceptors
setupInterceptors(apiClient);

export default apiClient;
export { apiClient };
export { API_CONFIG, API_ENDPOINTS, PUBLIC_ENDPOINTS } from './config';
export { tokenManager, setRefreshTokenFunction } from './interceptors';
