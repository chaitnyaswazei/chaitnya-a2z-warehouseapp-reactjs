// Authentication Types

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    refresh_expires_in: number;
    token_type: string;
  };
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface AuthUser {
  id: number;
  keycloak_id: string;
  username: string;
  email: string | null;
  name: string;
  full_name?: string; // Alias for name
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  warehouse_id?: string | null;
  is_active: boolean;
  last_login_at: string | null;
  roles: string[];
  permissions?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface AuthConfig {
  url: string;
  realm: string;
  clientId: string;
}

export interface CheckPermissionRequest {
  resource: string;
  scope: string;
}

export interface CheckPermissionResponse {
  success: boolean;
  data: {
    allowed: boolean;
  };
}

export interface PermissionsResponse {
  success: boolean;
  data: {
    permissions: string[];
  };
}

export interface RolesResponse {
  success: boolean;
  data: {
    roles: string[];
  };
}
