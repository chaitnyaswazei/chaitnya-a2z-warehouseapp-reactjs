/**
 * Auth API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

import { tokenManager } from '../client';
// import apiClient, { tokenManager, setRefreshTokenFunction } from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  AuthUser,
  AuthConfig,
} from '../types/auth.types';
import {
  getMockAuthUsers,
  getMockLoginResponse,
  getMockPermissions,
} from '../../constants/mockApiData';

const buildLoginResponse = (): LoginResponse => {
  const mock = getMockLoginResponse() as Record<string, unknown>;
  return {
    success: true,
    data: {
      access_token: String(mock.access_token ?? ''),
      refresh_token: String(mock.refresh_token ?? ''),
      expires_in: Number(mock.expires_in ?? 3600),
      token_type: String(mock.token_type ?? 'Bearer'),
    },
  } as unknown as LoginResponse;
};

const buildAuthUser = (): AuthUser => {
  const users = getMockAuthUsers() as Record<string, { user: Record<string, unknown> }>;
  const first = Object.values(users)[0]?.user ?? {};
  return {
    id: Number(String(first.id ?? 1).replace(/\D/g, '')) || 1,
    keycloak_id: String(first.id ?? '1'),
    username: String(first.email ?? '').split('@')[0],
    email: String(first.email ?? ''),
    full_name: String(first.name ?? ''),
    roles: [String(first.backend_role ?? 'fulfillment-staff')],
    permissions: Array.isArray(first.permissions) ? (first.permissions as string[]) : [],
    is_active: true,
  } as unknown as AuthUser;
};

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    // const response = await apiClient.post<LoginResponse>(API_ENDPOINTS.login, credentials);
    // tokenManager.setTokens(response.data.data);
    // return response.data;

    const users = getMockAuthUsers() as Record<string, unknown>;
    if (!users[credentials.email?.toLowerCase?.() ?? '']) {
      throw new Error('Invalid credentials');
    }
    const response = buildLoginResponse();
    tokenManager.setTokens(response.data);
    return response;
  },

  async refreshToken(_request: RefreshTokenRequest): Promise<LoginResponse> {
    // const response = await apiClient.post<LoginResponse>(API_ENDPOINTS.refresh, request);
    // tokenManager.setTokens(response.data.data);
    // return response.data;
    const response = buildLoginResponse();
    tokenManager.setTokens(response.data);
    return response;
  },

  async logout(): Promise<void> {
    // try {
    //   await apiClient.post(API_ENDPOINTS.logout);
    // } catch (error) {
    //   console.warn('Logout API call failed:', error);
    // } finally {
    tokenManager.clearTokens();
    // }
  },

  async getCurrentUser(): Promise<AuthUser> {
    // const response = await apiClient.get<{ success: boolean; data: AuthUser }>(API_ENDPOINTS.me);
    // return response.data.data;
    return buildAuthUser();
  },

  async getAuthConfig(): Promise<AuthConfig> {
    // const response = await apiClient.get<{ success: boolean; data: AuthConfig }>(API_ENDPOINTS.authConfig);
    // return response.data.data;
    return {
      keycloak_url: 'https://id.a2zpos.io',
      realm: 'a2z',
      client_id: 'a2z_warehouse_app',
    } as unknown as AuthConfig;
  },

  async getPermissions(): Promise<string[]> {
    // const response = await apiClient.get<{ success: boolean; data: PermissionItem[] }>(
    //   API_ENDPOINTS.permissions,
    // );
    // return response.data.data.map((p) => p.rsname);
    return getMockPermissions() as string[];
  },

  async getRoles(): Promise<string[]> {
    // const response = await apiClient.get<{ success: boolean; data: { roles: string[] } }>(
    //   API_ENDPOINTS.roles,
    // );
    // return response.data.data.roles;
    return ['warehouse-manager', 'fulfillment-staff'];
  },

  async checkPermission(_resource: string, _scope: string): Promise<boolean> {
    // const response = await apiClient.post<{ success: boolean; data: { allowed: boolean } }>(
    //   API_ENDPOINTS.checkPermission,
    //   { resource, scope },
    // );
    // return response.data.data.allowed;
    return true;
  },

  async validateToken(): Promise<boolean> {
    // try { await apiClient.get(API_ENDPOINTS.validate); return true; } catch { return false; }
    return true;
  },

  isAuthenticated(): boolean {
    return !tokenManager.isTokenExpired() && !!tokenManager.getAccessToken();
  },
};

// Refresh function wiring removed in mock mode (no axios interceptor calls expected).
// setRefreshTokenFunction(async () => {
//   const refreshToken = tokenManager.getRefreshToken();
//   if (!refreshToken) throw new Error('No refresh token available');
//   const response = await authService.refreshToken({ refresh_token: refreshToken });
//   return response.data.access_token;
// });

export { tokenManager };
