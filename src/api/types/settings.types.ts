// Admin Settings Types - Audit Logs, Configurations, Integrations, etc.

// ==================== AUDIT LOGS ====================

export interface AuditLog {
  id: string;
  user_id: number;
  user_name?: string;
  entity_type: string;
  entity_id: string;
  action: string;
  changes?: Record<string, { old: unknown; new: unknown }>;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}

export interface AuditLogParams {
  page?: number;
  page_size?: number;
  user_id?: number;
  entity_type?: string;
  entity_id?: string;
  action?: string;
  start_date?: string;
  end_date?: string;
}

export interface AuditLogListResponse {
  data: AuditLog[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
}

export interface AuditLogStatsParams {
  start_date: string;
  end_date: string;
}

export interface AuditLogStats {
  total_actions: number;
  by_action: Record<string, number>;
  by_entity_type: Record<string, number>;
  by_user: { user_id: number; user_name: string; count: number }[];
  daily_breakdown: { date: string; count: number }[];
}

// ==================== CONFIGURATIONS ====================

export type ConfigurationType = 'string' | 'integer' | 'float' | 'boolean' | 'json';

export interface Configuration {
  key: string;
  value: unknown;
  type: ConfigurationType;
  category: string;
  description?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface ConfigurationParams {
  category?: string;
}

export interface CreateConfigurationRequest {
  key: string;
  value: unknown;
  type: ConfigurationType;
  category: string;
  description?: string;
  is_public?: boolean;
}

export interface UpdateConfigurationRequest {
  value: unknown;
}

// ==================== NOTIFICATION PREFERENCES ====================

export interface NotificationPreference {
  type: string;
  email_enabled: boolean;
  push_enabled: boolean;
  in_app_enabled: boolean;
  settings: Record<string, unknown>;
}

export interface UpdateNotificationPreferenceRequest {
  email_enabled?: boolean;
  push_enabled?: boolean;
  in_app_enabled?: boolean;
  settings?: Record<string, unknown>;
}

export interface BulkUpdateNotificationPreferencesRequest {
  preferences: Record<string, Partial<UpdateNotificationPreferenceRequest>>;
}

// ==================== INTEGRATIONS ====================

export type IntegrationType = 'pos' | 'erp' | 'shipping' | 'payment' | 'notification';

export interface Integration {
  id: string;
  name: string;
  type: IntegrationType;
  provider: string;
  config: Record<string, unknown>;
  warehouse_id?: string;
  is_active: boolean;
  last_sync?: string;
  created_at: string;
  updated_at: string;
}

export interface IntegrationParams {
  type?: IntegrationType;
  warehouse_id?: string;
}

export interface CreateIntegrationRequest {
  name: string;
  type: IntegrationType;
  provider: string;
  config: Record<string, unknown>;
  warehouse_id?: string;
  is_active?: boolean;
}

export interface UpdateIntegrationRequest {
  name?: string;
  config?: Record<string, unknown>;
  is_active?: boolean;
}

// ==================== RETENTION POLICIES ====================

export type RetentionAction = 'archive' | 'delete' | 'anonymize';

export interface RetentionPolicy {
  id: string;
  entity_type: string;
  retention_days: number;
  action: RetentionAction;
  is_active: boolean;
  last_executed?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateRetentionPolicyRequest {
  entity_type: string;
  retention_days: number;
  action: RetentionAction;
  is_active?: boolean;
}

export interface UpdateRetentionPolicyRequest {
  retention_days?: number;
  action?: RetentionAction;
  is_active?: boolean;
}
