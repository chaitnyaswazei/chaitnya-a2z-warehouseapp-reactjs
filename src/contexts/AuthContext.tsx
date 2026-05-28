/**
 * Auth Context
 * Provides authentication state and methods throughout the application
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { authService, tokenService, USE_MOCK_DATA } from '../services/api';
import type { User } from '../types/user';
import type { LoginRequest, TwoFactorVerifyRequest } from '../types/api';

// Role type used in App.tsx
export type AppUserRole = 'fulfillment-staff' | 'warehouse-manager' | 'super-admin';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  is2FARequired: boolean;
  twoFactorSession: string | null;
  permissions: string[];
}

interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<{ requires2FA: boolean }>;
  verify2FA: (code: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  hasAllPermissions: (permissions: string[]) => boolean;
  getAppRole: () => AppUserRole;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  is2FARequired: false,
  twoFactorSession: null,
  permissions: [],
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for development
const mockUsers: Record<string, { user: User; role: AppUserRole }> = {
  'staff@a2zpos.com': {
    user: {
      id: '1',
      name: 'Fulfillment Staff',
      email: 'staff@a2zpos.com',
      role: 'Warehouse User',
      backend_role: 'fulfillment-staff',
      permissions: ['orders.view', 'orders.pick', 'orders.pack', 'inventory.view'],
    },
    role: 'fulfillment-staff',
  },
  'manager@a2zpos.com': {
    user: {
      id: '2',
      name: 'Warehouse Manager',
      email: 'manager@a2zpos.com',
      role: 'Warehouse Manager',
      backend_role: 'warehouse-manager',
      permissions: ['orders.view', 'orders.manage', 'inventory.view', 'inventory.manage', 'reports.view'],
    },
    role: 'warehouse-manager',
  },
  'admin@a2zpos.com': {
    user: {
      id: '3',
      name: 'Warehouse Admin',
      email: 'admin@a2zpos.com',
      role: 'Warehouse Admin',
      backend_role: 'super-admin',
      permissions: ['*'],
    },
    role: 'super-admin',
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(initialState);

  // Check authentication status on mount
  useEffect(() => {
    const initAuth = async () => {
      // If using mock data, skip token check
      if (USE_MOCK_DATA) {
        setState(prev => ({ ...prev, isLoading: false }));
        return;
      }

      // Check if we have a valid token
      if (tokenService.hasToken() && !tokenService.isTokenExpired()) {
        try {
          let user: User | null = null;
          let permissions: string[] = [];

          try {
            user = await authService.getCurrentUser();
          } catch {
            // Fallback: extract user from JWT
            const tokenPayload = tokenService.decodeToken(tokenService.getAccessToken() || '');
            if (tokenPayload) {
              const keycloakRoles = (tokenPayload as any).realm_access?.roles || [];
              user = {
                id: tokenPayload.sub || '',
                name: (tokenPayload as any).preferred_username || '',
                email: (tokenPayload as any).preferred_username || '',
                role: keycloakRoles.includes('super-admin') || keycloakRoles.includes('warehouse-admin')
                  ? 'Warehouse Admin'
                  : keycloakRoles.includes('warehouse-manager')
                  ? 'Warehouse Manager'
                  : 'Warehouse User',
                roles: keycloakRoles,
              } as User;
            }
          }

          try {
            permissions = await authService.getPermissions();
          } catch {
            const tokenPayload = tokenService.decodeToken(tokenService.getAccessToken() || '');
            const keycloakRoles = (tokenPayload as any)?.realm_access?.roles || [];
            if (keycloakRoles.includes('super-admin') || keycloakRoles.includes('warehouse-admin')) {
              permissions = ['*'];
            } else if (keycloakRoles.includes('warehouse-manager')) {
              permissions = ['orders.view', 'orders.manage', 'inventory.view', 'inventory.manage', 'reports.view'];
            } else {
              permissions = ['orders.view', 'orders.pick', 'orders.pack', 'inventory.view'];
            }
          }

          if (user) {
            setState({
              user,
              isAuthenticated: true,
              isLoading: false,
              is2FARequired: false,
              twoFactorSession: null,
              permissions,
            });
          } else {
            tokenService.clearTokens();
            setState({ ...initialState, isLoading: false });
          }
        } catch (error) {
          console.error('Failed to restore auth session:', error);
          tokenService.clearTokens();
          setState({ ...initialState, isLoading: false });
        }
      } else {
        tokenService.clearTokens();
        setState({ ...initialState, isLoading: false });
      }
    };

    initAuth();
  }, []);

  // Set up token refresh interval
  useEffect(() => {
    if (!state.isAuthenticated || USE_MOCK_DATA) return;

    const checkAndRefreshToken = async () => {
      if (authService.shouldRefreshToken()) {
        try {
          await authService.refreshToken();
        } catch (error) {
          console.error('Token refresh failed:', error);
          setState({ ...initialState, isLoading: false });
        }
      }
    };

    // Check every minute
    const interval = setInterval(checkAndRefreshToken, 60 * 1000);

    return () => clearInterval(interval);
  }, [state.isAuthenticated]);

  const login = useCallback(async (credentials: LoginRequest): Promise<{ requires2FA: boolean }> => {
    setState(prev => ({ ...prev, isLoading: true }));

    try {
      // Mock login for development
      if (USE_MOCK_DATA) {
        const mockUser = mockUsers[credentials.username];

        if (mockUser && credentials.password === credentials.username.split('@')[0] + '123') {
          // Simulate 2FA requirement
          setState(prev => ({
            ...prev,
            isLoading: false,
            is2FARequired: true,
            twoFactorSession: 'mock-2fa-session',
          }));
          return { requires2FA: true };
        } else {
          throw new Error('Invalid credentials');
        }
      }

      // Real API login
      const response = await authService.login(credentials);

      if (response.requires_2fa) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          is2FARequired: true,
          twoFactorSession: response.two_factor_session || null,
        }));
        return { requires2FA: true };
      }

      // No 2FA required, login complete
      // Fetch user data if not included in login response
      let user = response.user;
      let permissions: string[] = [];

      if (!user) {
        try {
          user = await authService.getCurrentUser();
        } catch {
          // Fallback: extract user info from JWT token
          const tokenPayload = tokenService.decodeToken(tokenService.getAccessToken() || '');
          if (tokenPayload) {
            const keycloakRoles = (tokenPayload as any).realm_access?.roles || [];
            user = {
              id: tokenPayload.sub || '',
              name: (tokenPayload as any).preferred_username || credentials.username,
              email: (tokenPayload as any).preferred_username || credentials.username,
              role: keycloakRoles.includes('super-admin') || keycloakRoles.includes('warehouse-admin')
                ? 'Warehouse Admin'
                : keycloakRoles.includes('warehouse-manager')
                ? 'Warehouse Manager'
                : 'Warehouse User',
              roles: keycloakRoles,
            } as User;
          }
        }
      }

      try {
        permissions = await authService.getPermissions();
      } catch {
        // Fallback: derive permissions from JWT roles
        const tokenPayload = tokenService.decodeToken(tokenService.getAccessToken() || '');
        const keycloakRoles = (tokenPayload as any)?.realm_access?.roles || [];
        if (keycloakRoles.includes('super-admin') || keycloakRoles.includes('warehouse-admin')) {
          permissions = ['*'];
        } else if (keycloakRoles.includes('warehouse-manager')) {
          permissions = ['orders.view', 'orders.manage', 'inventory.view', 'inventory.manage', 'reports.view'];
        } else {
          permissions = ['orders.view', 'orders.pick', 'orders.pack', 'inventory.view'];
        }
      }

      setState({
        user: user || null,
        isAuthenticated: true,
        isLoading: false,
        is2FARequired: false,
        twoFactorSession: null,
        permissions,
      });

      return { requires2FA: false };
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false }));
      throw error;
    }
  }, []);

  const verify2FA = useCallback(async (code: string): Promise<void> => {
    setState(prev => ({ ...prev, isLoading: true }));

    try {
      // Mock 2FA verification
      if (USE_MOCK_DATA) {
        if (code === '123456') {
          // Find the user from the mock session
          const email = Object.keys(mockUsers)[0]; // Default to first user for mock
          const mockUser = mockUsers[email];

          setState({
            user: mockUser.user,
            isAuthenticated: true,
            isLoading: false,
            is2FARequired: false,
            twoFactorSession: null,
            permissions: mockUser.user.permissions,
          });
          return;
        } else {
          throw new Error('Invalid verification code');
        }
      }

      // Real API 2FA verification
      if (!state.twoFactorSession) {
        throw new Error('No 2FA session found');
      }

      const request: TwoFactorVerifyRequest = {
        code,
        two_factor_session: state.twoFactorSession,
      };

      const response = await authService.verify2FA(request);
      // Fetch user data if not included in response
      let user = response.user;
      let permissions: string[] = [];

      if (!user) {
        try {
          user = await authService.getCurrentUser();
        } catch {
          const tokenPayload = tokenService.decodeToken(tokenService.getAccessToken() || '');
          if (tokenPayload) {
            const keycloakRoles = (tokenPayload as any).realm_access?.roles || [];
            user = {
              id: tokenPayload.sub || '',
              name: (tokenPayload as any).preferred_username || '',
              email: (tokenPayload as any).preferred_username || '',
              role: keycloakRoles.includes('super-admin') || keycloakRoles.includes('warehouse-admin')
                ? 'Warehouse Admin'
                : keycloakRoles.includes('warehouse-manager')
                ? 'Warehouse Manager'
                : 'Warehouse User',
              roles: keycloakRoles,
            } as User;
          }
        }
      }

      try {
        permissions = await authService.getPermissions();
      } catch {
        const tokenPayload = tokenService.decodeToken(tokenService.getAccessToken() || '');
        const keycloakRoles = (tokenPayload as any)?.realm_access?.roles || [];
        if (keycloakRoles.includes('super-admin') || keycloakRoles.includes('warehouse-admin')) {
          permissions = ['*'];
        } else if (keycloakRoles.includes('warehouse-manager')) {
          permissions = ['orders.view', 'orders.manage', 'inventory.view', 'inventory.manage', 'reports.view'];
        } else {
          permissions = ['orders.view', 'orders.pick', 'orders.pack', 'inventory.view'];
        }
      }

      setState({
        user: user || null,
        isAuthenticated: true,
        isLoading: false,
        is2FARequired: false,
        twoFactorSession: null,
        permissions,
      });
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false }));
      throw error;
    }
  }, [state.twoFactorSession]);

  const logout = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true }));

    try {
      if (!USE_MOCK_DATA) {
        await authService.logout();
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      tokenService.clearTokens();
      setState({ ...initialState, isLoading: false });
    }
  }, []);

  const refreshUser = useCallback(async () => {
    if (USE_MOCK_DATA || !state.isAuthenticated) return;

    try {
      const user = await authService.getCurrentUser();
      const permissions = await authService.getPermissions();

      setState(prev => ({ ...prev, user, permissions }));
    } catch (error) {
      console.error('Failed to refresh user:', error);
    }
  }, [state.isAuthenticated]);

  const hasPermission = useCallback((permission: string): boolean => {
    const perms = state.permissions || [];
    // Admin has all permissions
    if (perms.includes('*')) return true;
    return perms.includes(permission);
  }, [state.permissions]);

  const hasAnyPermission = useCallback((permissions: string[]): boolean => {
    const perms = state.permissions || [];
    if (perms.includes('*')) return true;
    return permissions.some(p => perms.includes(p));
  }, [state.permissions]);

  const hasAllPermissions = useCallback((permissions: string[]): boolean => {
    const perms = state.permissions || [];
    if (perms.includes('*')) return true;
    return permissions.every(p => perms.includes(p));
  }, [state.permissions]);

  const getAppRole = useCallback((): AppUserRole => {
    if (state.user?.backend_role) {
      return state.user.backend_role;
    }

    // Check Keycloak roles array from backend
    const keycloakRoles = state.user?.roles || [];

    // Map Keycloak roles to app roles (check for admin/manager first)
    if (keycloakRoles.includes('super-admin') || keycloakRoles.includes('admin') || keycloakRoles.includes('warehouse-admin')) {
      return 'super-admin';
    }
    if (keycloakRoles.includes('warehouse-manager') || keycloakRoles.includes('manager')) {
      return 'warehouse-manager';
    }

    // Map from UserRole to AppUserRole
    switch (state.user?.role) {
      case 'Warehouse Admin':
        return 'super-admin';
      case 'Warehouse Manager':
        return 'warehouse-manager';
      default:
        return 'fulfillment-staff';
    }
  }, [state.user]);

  const contextValue = useMemo<AuthContextType>(() => ({
    ...state,
    login,
    verify2FA,
    logout,
    refreshUser,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    getAppRole,
  }), [state, login, verify2FA, logout, refreshUser, hasPermission, hasAnyPermission, hasAllPermissions, getAppRole]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}

// Export for testing
export { AuthContext };
