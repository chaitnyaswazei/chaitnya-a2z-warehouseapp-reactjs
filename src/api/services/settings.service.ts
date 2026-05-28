/**
 * Settings API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  AuditLog,
  AuditLogStats,
  AuditLogListParams,
  AuditLogListResponse,
  Configuration,
  CreateConfigurationRequest,
  UpdateConfigurationRequest,
  NotificationPreferences,
  UpdateNotificationPreferencesRequest,
  Integration,
  CreateIntegrationRequest,
  UpdateIntegrationRequest,
  IntegrationListResponse,
  RetentionPolicy,
  CreateRetentionPolicyRequest,
  UpdateRetentionPolicyRequest,
} from '../types/settings.types';
import {
  getMockAuditLogs,
  getMockAuditLogStats,
  getMockConfigurations,
  getMockIntegrations,
  getMockNotificationPreferences,
  getMockRetentionPolicies,
} from '../../constants/mockApiData';

export const settingsService = {
  async getAuditLogs(params: AuditLogListParams = {}): Promise<AuditLogListResponse> {
    // const response = await apiClient.get<AuditLogListResponse>(
    //   API_ENDPOINTS.auditLogs,
    //   { params },
    // );
    // return response.data;
    const result = getMockAuditLogs({ page: params.page, page_size: params.page_size });
    return {
      data: result.data as unknown as AuditLog[],
      pagination: {
        page: result.page,
        page_size: result.limit,
        total_items: result.total,
        total_pages: result.totalPages,
      },
    };
  },

  async getAuditLogById(id: string): Promise<AuditLog> {
    // const response = await apiClient.get<{ success: boolean; data: AuditLog }>(
    //   `${API_ENDPOINTS.auditLogs}/${id}`,
    // );
    // return response.data.data;
    const all = (getMockAuditLogs() as { data: unknown[] }).data as Array<Record<string, unknown>>;
    const found = all.find((l) => l.id === id);
    return (found ?? all[0]) as unknown as AuditLog;
  },

  async getAuditLogStats(_startDate?: string, _endDate?: string): Promise<AuditLogStats> {
    // const response = await apiClient.get<{ success: boolean; data: AuditLogStats }>(
    //   API_ENDPOINTS.auditLogStats,
    //   { params: ... },
    // );
    // return response.data.data;
    return getMockAuditLogStats() as unknown as AuditLogStats;
  },

  async getConfigurations(): Promise<Configuration[]> {
    // const response = await apiClient.get<{ success: boolean; data: Configuration[] }>(
    //   API_ENDPOINTS.configurations,
    // );
    // return response.data.data;
    return getMockConfigurations() as unknown as Configuration[];
  },

  async getConfigurationByKey(key: string): Promise<Configuration> {
    // const response = await apiClient.get<{ success: boolean; data: Configuration }>(
    //   `${API_ENDPOINTS.configurations}/${key}`,
    // );
    // return response.data.data;
    const all = getMockConfigurations() as Array<Record<string, unknown>>;
    const found = all.find((c) => c.key === key);
    return (found ?? all[0]) as unknown as Configuration;
  },

  async createConfiguration(data: CreateConfigurationRequest): Promise<Configuration> {
    // const response = await apiClient.post<{ success: boolean; data: Configuration }>(
    //   API_ENDPOINTS.configurations,
    //   data,
    // );
    // return response.data.data;
    return { ...data, updated_at: new Date().toISOString() } as unknown as Configuration;
  },

  async updateConfiguration(
    key: string,
    data: UpdateConfigurationRequest,
  ): Promise<Configuration> {
    // const response = await apiClient.put<{ success: boolean; data: Configuration }>(
    //   `${API_ENDPOINTS.configurations}/${key}`,
    //   data,
    // );
    // return response.data.data;
    return { key, ...data, updated_at: new Date().toISOString() } as unknown as Configuration;
  },

  async getNotificationPreferences(): Promise<NotificationPreferences> {
    // const response = await apiClient.get<{ success: boolean; data: NotificationPreferences }>(
    //   API_ENDPOINTS.notificationPreferences,
    // );
    // return response.data.data;
    return getMockNotificationPreferences() as unknown as NotificationPreferences;
  },

  async updateNotificationPreferences(
    data: UpdateNotificationPreferencesRequest,
  ): Promise<NotificationPreferences> {
    // const response = await apiClient.put<{ success: boolean; data: NotificationPreferences }>(
    //   API_ENDPOINTS.notificationPreferences,
    //   data,
    // );
    // return response.data.data;
    return data as unknown as NotificationPreferences;
  },

  async listIntegrations(): Promise<IntegrationListResponse> {
    // const response = await apiClient.get<IntegrationListResponse>(API_ENDPOINTS.integrations);
    // return response.data;
    const all = getMockIntegrations() as unknown as Integration[];
    return {
      data: all,
      pagination: {
        page: 1,
        page_size: all.length,
        total_items: all.length,
        total_pages: 1,
      },
    };
  },

  async getIntegrationById(id: string): Promise<Integration> {
    // const response = await apiClient.get<{ success: boolean; data: Integration }>(
    //   `${API_ENDPOINTS.integrations}/${id}`,
    // );
    // return response.data.data;
    const all = getMockIntegrations() as Array<Record<string, unknown>>;
    const found = all.find((i) => i.id === id);
    return (found ?? all[0]) as unknown as Integration;
  },

  async createIntegration(data: CreateIntegrationRequest): Promise<Integration> {
    // const response = await apiClient.post<{ success: boolean; data: Integration }>(
    //   API_ENDPOINTS.integrations,
    //   data,
    // );
    // return response.data.data;
    return {
      id: `INT-${Date.now()}`,
      ...data,
      status: 'active',
      created_at: new Date().toISOString(),
    } as unknown as Integration;
  },

  async updateIntegration(id: string, data: UpdateIntegrationRequest): Promise<Integration> {
    // const response = await apiClient.put<{ success: boolean; data: Integration }>(
    //   `${API_ENDPOINTS.integrations}/${id}`,
    //   data,
    // );
    // return response.data.data;
    return { id, ...data, updated_at: new Date().toISOString() } as unknown as Integration;
  },

  async deleteIntegration(_id: string): Promise<void> {
    // await apiClient.delete(`${API_ENDPOINTS.integrations}/${id}`);
  },

  async toggleIntegration(id: string): Promise<Integration> {
    // const response = await apiClient.post<{ success: boolean; data: Integration }>(
    //   `${API_ENDPOINTS.integrations}/${id}/toggle`,
    // );
    // return response.data.data;
    return this.getIntegrationById(id);
  },

  async testIntegration(_id: string): Promise<{ success: boolean; message: string }> {
    // const response = await apiClient.post<{ success: boolean; data: ... }>(
    //   `${API_ENDPOINTS.integrations}/${id}/test`,
    // );
    // return response.data.data;
    return { success: true, message: 'Mock connection test passed' };
  },

  async listRetentionPolicies(): Promise<RetentionPolicy[]> {
    // const response = await apiClient.get<{ success: boolean; data: RetentionPolicy[] }>(
    //   API_ENDPOINTS.retentionPolicies,
    // );
    // return response.data.data;
    return getMockRetentionPolicies() as unknown as RetentionPolicy[];
  },

  async createRetentionPolicy(data: CreateRetentionPolicyRequest): Promise<RetentionPolicy> {
    // const response = await apiClient.post<{ success: boolean; data: RetentionPolicy }>(
    //   API_ENDPOINTS.retentionPolicies,
    //   data,
    // );
    // return response.data.data;
    return { id: `RET-${Date.now()}`, ...data } as unknown as RetentionPolicy;
  },

  async updateRetentionPolicy(
    id: string,
    data: UpdateRetentionPolicyRequest,
  ): Promise<RetentionPolicy> {
    // const response = await apiClient.put<{ success: boolean; data: RetentionPolicy }>(
    //   `${API_ENDPOINTS.retentionPolicies}/${id}`,
    //   data,
    // );
    // return response.data.data;
    return { id, ...data } as unknown as RetentionPolicy;
  },

  async deleteRetentionPolicy(_id: string): Promise<void> {
    // await apiClient.delete(`${API_ENDPOINTS.retentionPolicies}/${id}`);
  },
};
