// User Management Types

export interface User {
  id: number;
  keycloak_id: string;
  username: string;
  email: string;
  full_name: string;
  warehouse_id?: string;
  warehouse_name?: string;
  is_active: boolean;
  roles: string[];
  permissions: string[];
  created_at: string;
  updated_at: string;
  last_login?: string;
  employee_profile?: EmployeeProfile;
}

export interface EmployeeProfile {
  id: string;
  user_id: number;
  position: string;
  department?: string;
  join_date: string;
  annual_leave_balance: number;
  sick_leave_balance: number;
  personal_leave_balance: number;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relationship?: string;
  created_at: string;
  updated_at: string;
}

export interface UserListParams {
  page?: number;
  page_size?: number;
  search?: string;
  warehouse_id?: string;
  role?: string;
  is_active?: boolean;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface UserListResponse {
  data: User[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
}

export interface UpdateUserRequest {
  full_name?: string;
  email?: string;
  is_active?: boolean;
}

export interface AssignWarehouseRequest {
  warehouse_id: string;
}

export interface BulkAssignWarehouseRequest {
  user_ids: number[];
  warehouse_id: string;
}

export interface CreateEmployeeProfileRequest {
  position: string;
  department?: string;
  join_date: string;
  annual_leave_balance?: number;
  sick_leave_balance?: number;
  personal_leave_balance?: number;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relationship?: string;
}
