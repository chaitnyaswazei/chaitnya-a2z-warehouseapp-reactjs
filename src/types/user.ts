export type UserRole = 'Warehouse User' | 'Warehouse Manager' | 'Warehouse Admin';

// Backend-compatible role type
export type BackendUserRole = 'fulfillment-staff' | 'warehouse-manager' | 'super-admin';

export interface User {
  id: string | number;
  uuid?: string; // Backend UUID
  keycloak_id?: string; // Keycloak user ID
  username?: string; // Keycloak username
  name: string;
  email: string | null;
  first_name?: string | null;
  last_name?: string | null;
  phone?: string | null;
  role?: UserRole;
  backend_role?: BackendUserRole; // Role used for API communication
  roles?: string[]; // Keycloak roles array from backend
  avatar?: string;
  avatar_url?: string | null; // Backend field name
  department?: string;
  employeeId?: string;
  employee_id?: string; // Backend field name
  warehouse_id?: string;
  permissions?: string[];
  is_active?: boolean;
  last_login_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  module: string;
}

// Role mapping utilities
export const roleToBackendRole: Record<UserRole, BackendUserRole> = {
  'Warehouse User': 'fulfillment-staff',
  'Warehouse Manager': 'warehouse-manager',
  'Warehouse Admin': 'super-admin',
};

export const backendRoleToRole: Record<BackendUserRole, UserRole> = {
  'fulfillment-staff': 'Warehouse User',
  'warehouse-manager': 'Warehouse Manager',
  'super-admin': 'Warehouse Admin',
};
