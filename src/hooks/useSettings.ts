/**
 * Settings API Hook
 * Provides admin settings functionality including audit logs, configurations, and integrations
 */

import { useState, useEffect, useCallback } from 'react';
import { settingsService } from '../api/services';
import {
  AuditLog,
  AuditLogStats,
  AuditLogListParams,
  Configuration,
  UpdateConfigurationRequest,
  NotificationPreferences,
  UpdateNotificationPreferencesRequest,
  Integration,
  CreateIntegrationRequest,
  UpdateIntegrationRequest,
  RetentionPolicy,
  CreateRetentionPolicyRequest,
  UpdateRetentionPolicyRequest,
} from '../api/types/settings.types';

// ==================== AUDIT LOGS HOOKS ====================

interface UseAuditLogsState {
  logs: AuditLog[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
}

interface UseAuditLogsReturn extends UseAuditLogsState {
  refetch: () => Promise<void>;
  setParams: (params: AuditLogListParams) => void;
}

/**
 * Hook for fetching audit logs with pagination and filtering
 */
export function useAuditLogs(initialParams: AuditLogListParams = {}): UseAuditLogsReturn {
  const [params, setParams] = useState<AuditLogListParams>(initialParams);
  const [state, setState] = useState<UseAuditLogsState>({
    logs: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    isLoading: true,
    error: null,
  });

  const fetchLogs = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await settingsService.getAuditLogs(params);
      setState({
        logs: response.data,
        pagination: response.pagination,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch audit logs';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
    }
  }, [params]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  return {
    ...state,
    refetch: fetchLogs,
    setParams,
  };
}

interface UseAuditLogStatsReturn {
  stats: AuditLogStats | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching audit log statistics
 */
export function useAuditLogStats(startDate?: string, endDate?: string): UseAuditLogStatsReturn {
  const [stats, setStats] = useState<AuditLogStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await settingsService.getAuditLogStats(startDate, endDate);
      setStats(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch audit log stats';
      setError(errorMessage);
      setStats(null);
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, isLoading, error, refetch: fetchStats };
}

// ==================== CONFIGURATIONS HOOKS ====================

interface UseConfigurationsReturn {
  configurations: Configuration[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updateConfiguration: (key: string, data: UpdateConfigurationRequest) => Promise<Configuration | null>;
}

/**
 * Hook for managing system configurations
 */
export function useConfigurations(): UseConfigurationsReturn {
  const [configurations, setConfigurations] = useState<Configuration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchConfigurations = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await settingsService.getConfigurations();
      setConfigurations(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch configurations';
      setError(errorMessage);
      setConfigurations([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConfigurations();
  }, [fetchConfigurations]);

  const updateConfiguration = useCallback(async (key: string, data: UpdateConfigurationRequest): Promise<Configuration | null> => {
    try {
      const updated = await settingsService.updateConfiguration(key, data);
      setConfigurations(prev =>
        prev.map(c => (c.key === key ? updated : c))
      );
      return updated;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update configuration';
      setError(errorMessage);
      return null;
    }
  }, []);

  return {
    configurations,
    isLoading,
    error,
    refetch: fetchConfigurations,
    updateConfiguration,
  };
}

// ==================== NOTIFICATION PREFERENCES HOOKS ====================

interface UseNotificationPreferencesReturn {
  preferences: NotificationPreferences | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updatePreferences: (data: UpdateNotificationPreferencesRequest) => Promise<NotificationPreferences | null>;
}

/**
 * Hook for managing notification preferences
 */
export function useNotificationPreferences(): UseNotificationPreferencesReturn {
  const [preferences, setPreferences] = useState<NotificationPreferences | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPreferences = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await settingsService.getNotificationPreferences();
      setPreferences(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch notification preferences';
      setError(errorMessage);
      setPreferences(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPreferences();
  }, [fetchPreferences]);

  const updatePreferences = useCallback(async (data: UpdateNotificationPreferencesRequest): Promise<NotificationPreferences | null> => {
    try {
      const updated = await settingsService.updateNotificationPreferences(data);
      setPreferences(updated);
      return updated;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update notification preferences';
      setError(errorMessage);
      return null;
    }
  }, []);

  return {
    preferences,
    isLoading,
    error,
    refetch: fetchPreferences,
    updatePreferences,
  };
}

// ==================== INTEGRATIONS HOOKS ====================

interface UseIntegrationsReturn {
  integrations: Integration[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createIntegration: (data: CreateIntegrationRequest) => Promise<Integration | null>;
  updateIntegration: (id: string, data: UpdateIntegrationRequest) => Promise<Integration | null>;
  deleteIntegration: (id: string) => Promise<boolean>;
  testIntegration: (id: string) => Promise<{ success: boolean; message: string } | null>;
}

/**
 * Hook for managing integrations
 */
export function useIntegrations(): UseIntegrationsReturn {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIntegrations = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await settingsService.listIntegrations();
      setIntegrations(response.data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch integrations';
      setError(errorMessage);
      setIntegrations([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIntegrations();
  }, [fetchIntegrations]);

  const createIntegration = useCallback(async (data: CreateIntegrationRequest): Promise<Integration | null> => {
    try {
      const newIntegration = await settingsService.createIntegration(data);
      setIntegrations(prev => [...prev, newIntegration]);
      return newIntegration;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create integration';
      setError(errorMessage);
      return null;
    }
  }, []);

  const updateIntegration = useCallback(async (id: string, data: UpdateIntegrationRequest): Promise<Integration | null> => {
    try {
      const updated = await settingsService.updateIntegration(id, data);
      setIntegrations(prev =>
        prev.map(i => (i.id === id ? updated : i))
      );
      return updated;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update integration';
      setError(errorMessage);
      return null;
    }
  }, []);

  const deleteIntegration = useCallback(async (id: string): Promise<boolean> => {
    try {
      await settingsService.deleteIntegration(id);
      setIntegrations(prev => prev.filter(i => i.id !== id));
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete integration';
      setError(errorMessage);
      return false;
    }
  }, []);

  const testIntegration = useCallback(async (id: string): Promise<{ success: boolean; message: string } | null> => {
    try {
      return await settingsService.testIntegration(id);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to test integration';
      setError(errorMessage);
      return null;
    }
  }, []);

  return {
    integrations,
    isLoading,
    error,
    refetch: fetchIntegrations,
    createIntegration,
    updateIntegration,
    deleteIntegration,
    testIntegration,
  };
}

// ==================== RETENTION POLICIES HOOKS ====================

interface UseRetentionPoliciesReturn {
  policies: RetentionPolicy[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createPolicy: (data: CreateRetentionPolicyRequest) => Promise<RetentionPolicy | null>;
  updatePolicy: (id: string, data: UpdateRetentionPolicyRequest) => Promise<RetentionPolicy | null>;
  deletePolicy: (id: string) => Promise<boolean>;
}

/**
 * Hook for managing data retention policies
 */
export function useRetentionPolicies(): UseRetentionPoliciesReturn {
  const [policies, setPolicies] = useState<RetentionPolicy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPolicies = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await settingsService.listRetentionPolicies();
      setPolicies(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch retention policies';
      setError(errorMessage);
      setPolicies([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPolicies();
  }, [fetchPolicies]);

  const createPolicy = useCallback(async (data: CreateRetentionPolicyRequest): Promise<RetentionPolicy | null> => {
    try {
      const newPolicy = await settingsService.createRetentionPolicy(data);
      setPolicies(prev => [...prev, newPolicy]);
      return newPolicy;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create retention policy';
      setError(errorMessage);
      return null;
    }
  }, []);

  const updatePolicy = useCallback(async (id: string, data: UpdateRetentionPolicyRequest): Promise<RetentionPolicy | null> => {
    try {
      const updated = await settingsService.updateRetentionPolicy(id, data);
      setPolicies(prev =>
        prev.map(p => (p.id === id ? updated : p))
      );
      return updated;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update retention policy';
      setError(errorMessage);
      return null;
    }
  }, []);

  const deletePolicy = useCallback(async (id: string): Promise<boolean> => {
    try {
      await settingsService.deleteRetentionPolicy(id);
      setPolicies(prev => prev.filter(p => p.id !== id));
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete retention policy';
      setError(errorMessage);
      return false;
    }
  }, []);

  return {
    policies,
    isLoading,
    error,
    refetch: fetchPolicies,
    createPolicy,
    updatePolicy,
    deletePolicy,
  };
}
