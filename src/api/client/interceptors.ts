import { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { PUBLIC_ENDPOINTS } from './config';
import SessionService from '../../utilities/SessionService';

/**
 * @deprecated Use `src/utilities/SessionService` directly. This object now
 * acts as a thin facade so the legacy axios stack continues to compile
 * while sharing storage with the unified session layer.
 */
export const tokenManager = {
  getAccessToken(): string | null {
    return SessionService.getAccessToken();
  },

  getRefreshToken(): string | null {
    return SessionService.getRefreshToken();
  },

  setTokens(data: {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    refresh_expires_in: number;
  }): void {
    SessionService.setTokens(data);
  },

  clearTokens(): void {
    SessionService.clearTokens();
  },

  isTokenExpired(): boolean {
    return SessionService.isTokenExpired();
  },

  shouldRefresh(): boolean {
    return SessionService.shouldRefresh();
  },

  isRefreshTokenExpired(): boolean {
    return SessionService.isRefreshTokenExpired();
  },

  getTokenExpiryTime(): number | null {
    const token = SessionService.getAccessToken();
    if (!token) return null;
    const payload = SessionService.decodeToken(token);
    return payload?.exp ? payload.exp * 1000 : null;
  },
};

// Queue for requests waiting during token refresh
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: Error) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

// Check if endpoint is public (no auth required)
const isPublicEndpoint = (url: string | undefined): boolean => {
  if (!url) return false;
  // Use endsWith for more precise matching to avoid false positives
  // e.g., '/api' should not match '/api/v1/auth/me'
  return PUBLIC_ENDPOINTS.some(endpoint => {
    // Exact match or URL ends with the endpoint path
    return url === endpoint || url.endsWith(endpoint) || url.endsWith(endpoint + '/');
  });
};

// Refresh token function - will be set by auth service
let refreshTokenFn: (() => Promise<string>) | null = null;

export const setRefreshTokenFunction = (fn: () => Promise<string>) => {
  refreshTokenFn = fn;
};

export function setupInterceptors(client: AxiosInstance): void {
  // Request interceptor - Add auth token
  client.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      console.log('[Interceptor] Request to:', config.url);
      console.log('[Interceptor] Is public endpoint:', isPublicEndpoint(config.url));

      // Skip auth for public endpoints
      if (isPublicEndpoint(config.url)) {
        console.log('[Interceptor] Skipping auth for public endpoint');
        return config;
      }

      const token = tokenManager.getAccessToken();
      console.log('[Interceptor] Token exists:', !!token);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        console.log('[Interceptor] Added Authorization header');
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor - Handle errors and token refresh
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

      // Don't retry for public endpoints or if no config
      if (!originalRequest || isPublicEndpoint(originalRequest.url)) {
        return Promise.reject(error);
      }

      // Handle 401 Unauthorized
      if (error.response?.status === 401 && !originalRequest._retry) {
        // Check if refresh token is available and not expired
        if (tokenManager.isRefreshTokenExpired() || !tokenManager.getRefreshToken()) {
          tokenManager.clearTokens();
          window.dispatchEvent(new CustomEvent('auth:logout'));
          return Promise.reject(error);
        }

        if (isRefreshing) {
          // Queue this request while refresh is in progress
          return new Promise((resolve, reject) => {
            failedQueue.push({
              resolve: (token: string) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                resolve(client(originalRequest));
              },
              reject: (err: Error) => {
                reject(err);
              },
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          if (!refreshTokenFn) {
            throw new Error('Refresh token function not set');
          }

          const newToken = await refreshTokenFn();
          processQueue(null, newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return client(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError as Error, null);
          tokenManager.clearTokens();
          window.dispatchEvent(new CustomEvent('auth:logout'));
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );
}
