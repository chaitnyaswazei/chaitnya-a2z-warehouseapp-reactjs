/**
 * Users API service.
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  User,
  UserListParams,
  UserListResponse,
  UpdateUserRequest,
  AssignWarehouseRequest,
  BulkAssignWarehouseRequest,
  CreateEmployeeProfileRequest,
  EmployeeProfile,
} from '../types/users.types';
import {
  getMockUsers,
  getMockUserById,
} from '../../constants/mockApiData';

const toUser = (raw: Record<string, unknown>, idx = 0): User => ({
  id: Number(String(raw.id ?? idx).replace(/\D/g, '')) || idx,
  keycloak_id: String(raw.id ?? ''),
  username: String(raw.email ?? '').split('@')[0],
  email: String(raw.email ?? ''),
  full_name: String(raw.name ?? `${raw.firstName ?? ''} ${raw.lastName ?? ''}`.trim()),
  is_active: (raw.status ?? 'active') === 'active',
  roles: [String(raw.role ?? '')],
  permissions: Array.isArray(raw.permissions) ? (raw.permissions as string[]) : [],
  created_at: String(raw.created_at ?? raw.dateCreated ?? new Date().toISOString()),
  updated_at: new Date().toISOString(),
  last_login: String(raw.last_login ?? raw.lastLogin ?? ''),
});

const buildEmployeeProfile = (
  userId: number,
  data: CreateEmployeeProfileRequest | Partial<CreateEmployeeProfileRequest>,
): EmployeeProfile => ({
  id: `EP-${Date.now()}`,
  user_id: userId,
  position: data.position ?? 'Warehouse Staff',
  department: data.department,
  join_date: data.join_date ?? new Date().toISOString().split('T')[0],
  annual_leave_balance: data.annual_leave_balance ?? 15,
  sick_leave_balance: data.sick_leave_balance ?? 9,
  personal_leave_balance: data.personal_leave_balance ?? 5,
  emergency_contact_name: data.emergency_contact_name,
  emergency_contact_phone: data.emergency_contact_phone,
  emergency_contact_relationship: data.emergency_contact_relationship,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
});

export const usersService = {
  async list(params: UserListParams = {}): Promise<UserListResponse> {
    // const response = await apiClient.get<UserListResponse>(
    //   API_ENDPOINTS.users,
    //   { params },
    // );
    // return response.data;
    const result = getMockUsers({
      page: params.page,
      page_size: params.page_size,
      role: params.role,
      status: params.is_active === undefined ? undefined : params.is_active ? 'active' : 'inactive',
    });
    return {
      data: (result.data as Record<string, unknown>[]).map((u, i) => toUser(u, i + 1)),
      pagination: {
        page: result.page,
        page_size: result.limit,
        total_items: result.total,
        total_pages: result.totalPages,
      },
    };
  },

  async getById(id: string): Promise<User> {
    // const response = await apiClient.get<{ success: boolean; data: User }>(
    //   `${API_ENDPOINTS.users}/${id}`,
    // );
    // return response.data.data;
    return toUser(getMockUserById(id) as Record<string, unknown>);
  },

  async update(id: string, data: UpdateUserRequest): Promise<User> {
    // const response = await apiClient.put<{ success: boolean; data: User }>(
    //   `${API_ENDPOINTS.users}/${id}`,
    //   data,
    // );
    // return response.data.data;
    const existing = await this.getById(id);
    return { ...existing, ...data, updated_at: new Date().toISOString() };
  },

  async assignWarehouse(userId: string, data: AssignWarehouseRequest): Promise<User> {
    // const response = await apiClient.post<{ success: boolean; data: User }>(
    //   `${API_ENDPOINTS.users}/${userId}/assign-warehouse`,
    //   data,
    // );
    // return response.data.data;
    const user = await this.getById(userId);
    return { ...user, warehouse_id: data.warehouse_id };
  },

  async bulkAssignWarehouse(_data: BulkAssignWarehouseRequest): Promise<void> {
    // await apiClient.post(API_ENDPOINTS.usersBulkAssign, data);
  },

  async deactivate(_id: string): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.users}/${id}/deactivate`);
  },

  async reactivate(_id: string): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.users}/${id}/reactivate`);
  },

  async createEmployeeProfile(
    userId: string,
    data: CreateEmployeeProfileRequest,
  ): Promise<EmployeeProfile> {
    // const response = await apiClient.post<{ success: boolean; data: EmployeeProfile }>(
    //   `${API_ENDPOINTS.users}/${userId}/employee-profile`,
    //   data,
    // );
    // return response.data.data;
    const user = await this.getById(userId);
    return buildEmployeeProfile(user.id, data);
  },

  async getEmployeeProfile(userId: string): Promise<EmployeeProfile> {
    // const response = await apiClient.get<{ success: boolean; data: EmployeeProfile }>(
    //   `${API_ENDPOINTS.users}/${userId}/employee-profile`,
    // );
    // return response.data.data;
    const user = await this.getById(userId);
    return buildEmployeeProfile(user.id, {
      position: 'Warehouse Staff',
      join_date: '2024-01-01',
    });
  },

  async updateEmployeeProfile(
    userId: string,
    data: Partial<CreateEmployeeProfileRequest>,
  ): Promise<EmployeeProfile> {
    // const response = await apiClient.put<{ success: boolean; data: EmployeeProfile }>(
    //   `${API_ENDPOINTS.users}/${userId}/employee-profile`,
    //   data,
    // );
    // return response.data.data;
    const user = await this.getById(userId);
    return buildEmployeeProfile(user.id, data);
  },
};
