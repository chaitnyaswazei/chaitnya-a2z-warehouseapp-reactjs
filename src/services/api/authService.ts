/**
 * Authentication Service
 * Handles all authentication-related API calls
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`. To re-enable the backend, restore
 * the commented blocks and remove the mock returns.
 */

// import httpClient, { getErrorMessage } from './httpClient';
// import { API_ENDPOINTS } from '../../config/api';
import { tokenService } from './tokenService';
import type { User } from '../../types/user';
import type { LoginRequest, LoginResponse, TwoFactorVerifyRequest } from '../../types/api';
import {
  getMockAuthUsers,
  getMockLoginResponse,
  getMockTwoFactorResponse,
  getMockPermissions,
} from '../../constants/mockApiData';

class AuthService {
  /**
   * Login with username/email and password
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    // const response = await httpClient.post<ApiResponse<LoginResponse>>(
    //   API_ENDPOINTS.auth.login,
    //   credentials,
    // );
    // const data = response.data.data;

    const users = getMockAuthUsers() as Record<string, unknown>;
    const username = credentials.username?.toLowerCase?.() ?? '';
    if (!users[username]) {
      throw new Error('Invalid credentials');
    }

    const data = getMockLoginResponse() as LoginResponse;
    if (!data.requires_2fa && data.access_token) {
      tokenService.setTokens(data.access_token, data.refresh_token);
    }
    return data;
  }

  /**
   * Verify 2FA code
   */
  async verify2FA(_request: TwoFactorVerifyRequest): Promise<LoginResponse> {
    // const response = await httpClient.post<ApiResponse<LoginResponse>>(
    //   API_ENDPOINTS.auth.twoFactorVerify,
    //   request,
    // );
    // const data = response.data.data;

    const data = getMockTwoFactorResponse() as LoginResponse;
    if (data.access_token) {
      tokenService.setTokens(data.access_token, data.refresh_token);
    }
    return data;
  }

  /**
   * Check if user has 2FA enabled
   */
  async get2FAStatus(): Promise<{ enabled: boolean; method?: string }> {
    // const response = await httpClient.get<ApiResponse<{ enabled: boolean; method?: string }>>(
    //   API_ENDPOINTS.auth.twoFactorStatus,
    // );
    // return response.data.data;
    return { enabled: true, method: 'totp' };
  }

  /**
   * Refresh access token
   */
  async refreshToken(): Promise<{ access_token: string; refresh_token: string }> {
    // const refreshToken = tokenService.getRefreshToken();
    // if (!refreshToken) throw new Error('No refresh token available');
    // const response = await httpClient.post<ApiResponse<{ access_token: string; refresh_token: string }>>(
    //   API_ENDPOINTS.auth.refresh,
    //   { refresh_token: refreshToken },
    // );
    // const data = response.data.data;

    const data = {
      access_token: 'mock-refreshed-access-token',
      refresh_token: 'mock-refreshed-refresh-token',
    };
    tokenService.setTokens(data.access_token, data.refresh_token);
    return data;
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    // try {
    //   await httpClient.post(API_ENDPOINTS.auth.logout);
    // } catch (error) {
    //   console.error('Logout API call failed:', getErrorMessage(error));
    // } finally {
    tokenService.clearTokens();
    // }
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<User> {
    // const response = await httpClient.get<ApiResponse<User>>(API_ENDPOINTS.auth.me);
    // return response.data.data;

    const users = getMockAuthUsers() as Record<string, { user: User }>;
    const firstKey = Object.keys(users)[0];
    return users[firstKey].user;
  }

  /**
   * Get user permissions
   */
  async getPermissions(): Promise<string[]> {
    // const response = await httpClient.get<ApiResponse<{ permissions: string[] }>>(
    //   API_ENDPOINTS.auth.permissions,
    // );
    // return response.data.data.permissions;
    return getMockPermissions() as string[];
  }

  /**
   * Check if user is authenticated (has valid token)
   */
  isAuthenticated(): boolean {
    return tokenService.hasToken() && !tokenService.isTokenExpired();
  }

  /**
   * Check if token needs refresh
   */
  shouldRefreshToken(bufferMs: number = 5 * 60 * 1000): boolean {
    return tokenService.willExpireSoon(bufferMs);
  }

  /**
   * Request password reset
   */
  async requestPasswordReset(_email: string): Promise<void> {
    // await httpClient.post('/auth/password/reset-request', { email });
  }

  /**
   * Reset password with token
   */
  async resetPassword(_token: string, _newPassword: string): Promise<void> {
    // await httpClient.post('/auth/password/reset', { token, password: newPassword });
  }
}

export const authService = new AuthService();
