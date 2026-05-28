/**
 * Admin Service
 * Handles all admin-related API calls (users, audit logs, configurations)
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`. To re-enable the backend, restore
 * the commented blocks and remove the mock returns.
 */

// import httpClient, { getErrorMessage } from './httpClient';
// import { API_ENDPOINTS } from '../../config/api';
// import { convertPagination } from './utils';
import type {
  PaginatedResponse,
  AdminUserListParams,
  AdminUser,
  CreateEmployeeProfileRequest,
  AuditLog,
  AuditLogListParams,
} from '../../types/api';
import {
  getMockUsers,
  getMockUserById,
  getMockAuditLogs,
  getMockAuditLogStats,
  getMockConfigurations,
  getMockIntegrations,
  getMockNotificationPreferences,
} from '../../constants/mockApiData';

class AdminService {
  /**
   * Get list of users
   */
  async getUsers(params?: AdminUserListParams): Promise<PaginatedResponse<AdminUser>> {
    // const response = await httpClient.get<BackendPaginatedResponse<AdminUser>>(
    //   API_ENDPOINTS.admin.users,
    //   { params },
    // );
    // return convertPagination(response.data);

    const result = getMockUsers(params as Parameters<typeof getMockUsers>[0]);
    return {
      data: result.data as unknown as AdminUser[],
      meta: {
        current_page: result.page,
        last_page: result.totalPages,
        per_page: result.limit,
        total: result.total,
        from: (result.page - 1) * result.limit + 1,
        to: Math.min(result.page * result.limit, result.total),
      },
    };
  }

  /**
   * Get user by ID
   */
  async getUser(id: string): Promise<AdminUser> {
    // const response = await httpClient.get<ApiResponse<AdminUser>>(
    //   API_ENDPOINTS.admin.userDetail(id),
    // );
    // return response.data.data;
    return getMockUserById(id) as unknown as AdminUser;
  }

  /**
   * Update user
   */
  async updateUser(id: string, data: Partial<AdminUser>): Promise<AdminUser> {
    // const response = await httpClient.put<ApiResponse<AdminUser>>(
    //   API_ENDPOINTS.admin.userDetail(id),
    //   data,
    // );
    // return response.data.data;
    const existing = getMockUserById(id) as unknown as AdminUser;
    return { ...existing, ...data } as AdminUser;
  }

  /**
   * Assign warehouse to user
   */
  async assignWarehouse(userId: string, _warehouseId: string): Promise<AdminUser> {
    // const response = await httpClient.post<ApiResponse<AdminUser>>(
    //   API_ENDPOINTS.admin.assignWarehouse(userId),
    //   { warehouse_id: warehouseId },
    // );
    // return response.data.data;
    return getMockUserById(userId) as unknown as AdminUser;
  }

  /**
   * Bulk assign warehouse to users
   */
  async bulkAssignWarehouse(
    userIds: string[],
    _warehouseId: string,
  ): Promise<{ success: number; failed: number }> {
    // const response = await httpClient.post<ApiResponse<{ success: number; failed: number }>>(
    //   API_ENDPOINTS.admin.bulkAssignWarehouse,
    //   { user_ids: userIds, warehouse_id: warehouseId },
    // );
    // return response.data.data;
    return { success: userIds.length, failed: 0 };
  }

  /**
   * Deactivate user
   */
  async deactivateUser(id: string, _reason?: string): Promise<AdminUser> {
    // const response = await httpClient.post<ApiResponse<AdminUser>>(
    //   API_ENDPOINTS.admin.deactivateUser(id),
    //   { reason },
    // );
    // return response.data.data;
    const user = getMockUserById(id) as unknown as AdminUser;
    return { ...user, status: 'inactive' } as AdminUser;
  }

  /**
   * Reactivate user
   */
  async reactivateUser(id: string): Promise<AdminUser> {
    // const response = await httpClient.post<ApiResponse<AdminUser>>(
    //   API_ENDPOINTS.admin.reactivateUser(id),
    // );
    // return response.data.data;
    const user = getMockUserById(id) as unknown as AdminUser;
    return { ...user, status: 'active' } as AdminUser;
  }

  /**
   * Create employee profile for user
   */
  async createEmployeeProfile(
    userId: string,
    profile: CreateEmployeeProfileRequest,
  ): Promise<AdminUser> {
    // const response = await httpClient.post<ApiResponse<AdminUser>>(
    //   API_ENDPOINTS.admin.createEmployeeProfile(userId),
    //   profile,
    // );
    // return response.data.data;
    const user = getMockUserById(userId) as unknown as AdminUser;
    return { ...user, ...profile } as AdminUser;
  }

  /**
   * Get audit logs
   */
  async getAuditLogs(params?: AuditLogListParams): Promise<PaginatedResponse<AuditLog>> {
    // const response = await httpClient.get<BackendPaginatedResponse<AuditLog>>(
    //   API_ENDPOINTS.admin.auditLogs,
    //   { params },
    // );
    // return convertPagination(response.data);

    const result = getMockAuditLogs(params as Parameters<typeof getMockAuditLogs>[0]);
    return {
      data: result.data as unknown as AuditLog[],
      meta: {
        current_page: result.page,
        last_page: result.totalPages,
        per_page: result.limit,
        total: result.total,
        from: (result.page - 1) * result.limit + 1,
        to: Math.min(result.page * result.limit, result.total),
      },
    };
  }

  /**
   * Get audit log statistics
   */
  async getAuditLogsStats(): Promise<{
    total_logs: number;
    logs_today: number;
    top_actions: { action: string; count: number }[];
    top_users: { user_id: string; user_name: string; count: number }[];
  }> {
    // const response = await httpClient.get<ApiResponse<...>>(API_ENDPOINTS.admin.auditLogsStats);
    // return response.data.data;
    const stats = getMockAuditLogStats() as {
      total_events: number;
      by_event_type: Record<string, number>;
    };
    return {
      total_logs: stats.total_events,
      logs_today: Math.floor(stats.total_events * 0.05),
      top_actions: Object.entries(stats.by_event_type).map(([action, count]) => ({ action, count })),
      top_users: [
        { user_id: 'USR-002', user_name: 'Sarah Chen', count: 156 },
        { user_id: 'USR-005', user_name: 'Alex Rodriguez', count: 89 },
      ],
    };
  }

  /**
   * Get system configurations
   */
  async getConfigurations(): Promise<Record<string, unknown>[]> {
    // const response = await httpClient.get<ApiResponse<Record<string, unknown>[]>>(
    //   API_ENDPOINTS.admin.configurations,
    // );
    // return response.data.data;
    return getMockConfigurations() as unknown as Record<string, unknown>[];
  }

  /**
   * Create configuration
   */
  async createConfiguration(
    key: string,
    value: unknown,
    description?: string,
  ): Promise<Record<string, unknown>> {
    // const response = await httpClient.post<ApiResponse<Record<string, unknown>>>(
    //   API_ENDPOINTS.admin.configurations,
    //   { key, value, description },
    // );
    // return response.data.data;
    return { key, value, description, updated_at: new Date().toISOString() };
  }

  /**
   * Update configuration
   */
  async updateConfiguration(key: string, value: unknown): Promise<Record<string, unknown>> {
    // const response = await httpClient.put<ApiResponse<Record<string, unknown>>>(
    //   API_ENDPOINTS.admin.configurationDetail(key),
    //   { value },
    // );
    // return response.data.data;
    return { key, value, updated_at: new Date().toISOString() };
  }

  /**
   * Get notification preferences
   */
  async getNotificationPreferences(): Promise<Record<string, boolean>> {
    // const response = await httpClient.get<ApiResponse<Record<string, boolean>>>(
    //   API_ENDPOINTS.admin.notificationPreferences,
    // );
    // return response.data.data;
    const prefs = getMockNotificationPreferences() as Record<string, unknown>;
    return {
      email_enabled: Boolean(prefs.email_enabled),
      sms_enabled: Boolean(prefs.sms_enabled),
      push_enabled: Boolean(prefs.push_enabled),
    };
  }

  /**
   * Update notification preferences
   */
  async updateNotificationPreferences(
    preferences: Record<string, boolean>,
  ): Promise<Record<string, boolean>> {
    // const response = await httpClient.put<ApiResponse<Record<string, boolean>>>(
    //   API_ENDPOINTS.admin.notificationPreferencesBulk,
    //   { preferences },
    // );
    // return response.data.data;
    return preferences;
  }

  /**
   * Get integrations
   */
  async getIntegrations(): Promise<Record<string, unknown>[]> {
    // const response = await httpClient.get<ApiResponse<Record<string, unknown>[]>>(
    //   API_ENDPOINTS.admin.integrations,
    // );
    // return response.data.data;
    return getMockIntegrations() as unknown as Record<string, unknown>[];
  }

  /**
   * Toggle integration
   */
  async toggleIntegration(id: string): Promise<Record<string, unknown>> {
    // const response = await httpClient.post<ApiResponse<Record<string, unknown>>>(
    //   API_ENDPOINTS.admin.toggleIntegration(id),
    // );
    // return response.data.data;
    return { id, status: 'toggled', updated_at: new Date().toISOString() };
  }

  /**
   * Delete integration
   */
  async deleteIntegration(_id: string): Promise<void> {
    // await httpClient.delete(API_ENDPOINTS.admin.integrationDetail(id));
  }
}

export const adminService = new AdminService();
