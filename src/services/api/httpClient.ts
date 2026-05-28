/**
 * HTTP Client
 * Axios instance with interceptors for authentication and error handling
 */

import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_URL, API_CONFIG } from '../../config/api';
import { tokenService } from './tokenService';

// Extend AxiosRequestConfig to include retry count
interface ExtendedAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retryCount?: number;
}

// Create axios instance
const httpClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor - Add auth token
httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = tokenService.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors and token refresh
httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as ExtendedAxiosRequestConfig;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    // Handle 401 Unauthorized - Try to refresh token
    if (error.response?.status === 401 && !originalRequest._retryCount) {
      originalRequest._retryCount = 1;

      try {
        const refreshToken = tokenService.getRefreshToken();

        if (refreshToken) {
          // Attempt to refresh the token
          const response = await axios.post(`${API_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });

          const { access_token, refresh_token } = response.data.data;

          // Store new tokens
          tokenService.setTokens(access_token, refresh_token);

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return httpClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed - clear tokens and redirect to login
        tokenService.clearTokens();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // Handle retry for specific status codes
    const retryCount = originalRequest._retryCount || 0;
    const shouldRetry =
      error.response?.status &&
      API_CONFIG.retry.retryStatusCodes.includes(error.response.status) &&
      retryCount < API_CONFIG.retry.maxRetries;

    if (shouldRetry) {
      originalRequest._retryCount = retryCount + 1;

      // Exponential backoff
      const delay = API_CONFIG.retry.retryDelay * Math.pow(2, retryCount);
      await new Promise(resolve => setTimeout(resolve, delay));

      return httpClient(originalRequest);
    }

    return Promise.reject(error);
  }
);

// Helper function to extract error message
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    // Check for API error response
    const apiError = error.response?.data as { message?: string; error?: string } | undefined;
    if (apiError?.message) {
      return apiError.message;
    }
    if (apiError?.error) {
      return apiError.error;
    }

    // Fallback to status text or generic message
    if (error.response?.statusText) {
      return error.response.statusText;
    }

    if (error.message) {
      return error.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
}

// Check if error is network error
export function isNetworkError(error: unknown): boolean {
  return axios.isAxiosError(error) && !error.response;
}

// Check if error is authentication error
export function isAuthError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 401;
}

// Check if error is permission error
export function isPermissionError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 403;
}

export default httpClient;
