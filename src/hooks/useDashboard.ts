/**
 * Dashboard API Hook
 * Provides dashboard metrics and analytics data fetching
 */

import { useState, useEffect, useCallback } from 'react';
import { dashboardService } from '../api/services';
import {
  DashboardOverview,
  RealtimeMetrics,
  StaffProductivity,
  SLAPerformance,
  InventoryAlert,
  ComparativeAnalytics,
  ScheduledReport,
  CreateScheduledReportRequest,
} from '../api/types/dashboard.types';

interface UseDashboardOverviewReturn {
  overview: DashboardOverview | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching dashboard overview metrics
 */
export function useDashboardOverview(warehouseId?: string): UseDashboardOverviewReturn {
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOverview = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardService.getOverview(warehouseId);
      setOverview(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch dashboard overview';
      setError(errorMessage);
      setOverview(null);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId]);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  return { overview, isLoading, error, refetch: fetchOverview };
}

interface UseDashboardRealtimeReturn {
  realtime: RealtimeMetrics | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching real-time dashboard metrics
 */
export function useDashboardRealtime(warehouseId?: string): UseDashboardRealtimeReturn {
  const [realtime, setRealtime] = useState<RealtimeMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRealtime = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardService.getRealtime(warehouseId);
      setRealtime(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch realtime metrics';
      setError(errorMessage);
      setRealtime(null);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId]);

  useEffect(() => {
    fetchRealtime();
  }, [fetchRealtime]);

  return { realtime, isLoading, error, refetch: fetchRealtime };
}

interface UseStaffProductivityReturn {
  productivity: StaffProductivity[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching staff productivity data
 */
export function useStaffProductivity(
  warehouseId?: string,
  startDate?: string,
  endDate?: string
): UseStaffProductivityReturn {
  const [productivity, setProductivity] = useState<StaffProductivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProductivity = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardService.getStaffProductivity(warehouseId, startDate, endDate);
      setProductivity(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch staff productivity';
      setError(errorMessage);
      setProductivity([]);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId, startDate, endDate]);

  useEffect(() => {
    fetchProductivity();
  }, [fetchProductivity]);

  return { productivity, isLoading, error, refetch: fetchProductivity };
}

interface UseSLAPerformanceReturn {
  slaPerformance: SLAPerformance | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching SLA performance metrics
 */
export function useSLAPerformance(warehouseId?: string): UseSLAPerformanceReturn {
  const [slaPerformance, setSlaPerformance] = useState<SLAPerformance | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSLAPerformance = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardService.getSLAPerformance(warehouseId);
      setSlaPerformance(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch SLA performance';
      setError(errorMessage);
      setSlaPerformance(null);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId]);

  useEffect(() => {
    fetchSLAPerformance();
  }, [fetchSLAPerformance]);

  return { slaPerformance, isLoading, error, refetch: fetchSLAPerformance };
}

interface UseInventoryAlertsReturn {
  alerts: InventoryAlert[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching inventory alerts
 */
export function useInventoryAlerts(warehouseId?: string): UseInventoryAlertsReturn {
  const [alerts, setAlerts] = useState<InventoryAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAlerts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardService.getInventoryAlerts(warehouseId);
      setAlerts(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch inventory alerts';
      setError(errorMessage);
      setAlerts([]);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId]);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  return { alerts, isLoading, error, refetch: fetchAlerts };
}

interface UseComparativeAnalyticsReturn {
  analytics: ComparativeAnalytics | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching comparative analytics
 */
export function useComparativeAnalytics(
  period: 'day' | 'week' | 'month' = 'week',
  warehouseId?: string
): UseComparativeAnalyticsReturn {
  const [analytics, setAnalytics] = useState<ComparativeAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardService.getComparativeAnalytics(period, warehouseId);
      setAnalytics(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch comparative analytics';
      setError(errorMessage);
      setAnalytics(null);
    } finally {
      setIsLoading(false);
    }
  }, [period, warehouseId]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return { analytics, isLoading, error, refetch: fetchAnalytics };
}

interface UseScheduledReportsReturn {
  reports: ScheduledReport[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createReport: (data: CreateScheduledReportRequest) => Promise<ScheduledReport | null>;
  deleteReport: (id: string) => Promise<boolean>;
}

/**
 * Hook for managing scheduled reports
 */
export function useScheduledReports(): UseScheduledReportsReturn {
  const [reports, setReports] = useState<ScheduledReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await dashboardService.listScheduledReports();
      setReports(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch scheduled reports';
      setError(errorMessage);
      setReports([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const createReport = useCallback(async (data: CreateScheduledReportRequest): Promise<ScheduledReport | null> => {
    try {
      const newReport = await dashboardService.createScheduledReport(data);
      setReports(prev => [...prev, newReport]);
      return newReport;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create scheduled report';
      setError(errorMessage);
      return null;
    }
  }, []);

  const deleteReport = useCallback(async (id: string): Promise<boolean> => {
    try {
      await dashboardService.deleteScheduledReport(id);
      setReports(prev => prev.filter(r => r.id !== id));
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete scheduled report';
      setError(errorMessage);
      return false;
    }
  }, []);

  return {
    reports,
    isLoading,
    error,
    refetch: fetchReports,
    createReport,
    deleteReport,
  };
}
