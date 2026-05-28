/**
 * Dashboard Service
 * Handles all dashboard-related API calls
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`. To re-enable the backend, restore
 * the commented blocks and remove the mock returns.
 */

// import httpClient, { getErrorMessage } from './httpClient';
// import { API_ENDPOINTS } from '../../config/api';
import type {
  DashboardOverview,
  DashboardRealtime,
  InventoryAlert,
  StaffProductivityReport,
  SLAPerformanceReport,
  ExportReportRequest,
  ScheduledReport,
  CreateScheduledReportRequest,
} from '../../types/api';
import {
  getMockDashboardOverview,
  getMockDashboardRealtime,
  getMockInventoryAlerts,
  getMockStaffProductivity,
  getMockSlaPerformance,
  getMockComparativeAnalytics,
  getMockScheduledReports,
} from '../../constants/mockApiData';

class DashboardService {
  /**
   * Get dashboard overview metrics
   */
  async getOverview(): Promise<DashboardOverview> {
    // const response = await httpClient.get<ApiResponse<DashboardOverview>>(
    //   API_ENDPOINTS.dashboard.overview,
    // );
    // return response.data.data;
    return getMockDashboardOverview() as unknown as DashboardOverview;
  }

  /**
   * Get real-time dashboard data
   */
  async getRealtimeData(): Promise<DashboardRealtime> {
    // const response = await httpClient.get<ApiResponse<DashboardRealtime>>(
    //   API_ENDPOINTS.dashboard.realtime,
    // );
    // return response.data.data;
    return getMockDashboardRealtime() as unknown as DashboardRealtime;
  }

  /**
   * Get inventory alerts (low stock, out of stock)
   */
  async getInventoryAlerts(): Promise<InventoryAlert[]> {
    // const response = await httpClient.get<ApiResponse<InventoryAlert[]>>(
    //   API_ENDPOINTS.dashboard.inventoryAlerts,
    // );
    // return response.data.data;
    return getMockInventoryAlerts() as unknown as InventoryAlert[];
  }

  /**
   * Get staff productivity report
   */
  async getStaffProductivity(
    _params?: { date_from?: string; date_to?: string },
  ): Promise<StaffProductivityReport[]> {
    // const response = await httpClient.get<ApiResponse<StaffProductivityReport[]>>(
    //   API_ENDPOINTS.dashboard.staffProductivity,
    //   { params },
    // );
    // return response.data.data;
    return getMockStaffProductivity() as unknown as StaffProductivityReport[];
  }

  /**
   * Get SLA performance report
   */
  async getSLAPerformance(
    _params?: { date_from?: string; date_to?: string },
  ): Promise<SLAPerformanceReport[]> {
    // const response = await httpClient.get<ApiResponse<SLAPerformanceReport[]>>(
    //   API_ENDPOINTS.dashboard.slaPerformance,
    //   { params },
    // );
    // return response.data.data;
    return [getMockSlaPerformance()] as unknown as SLAPerformanceReport[];
  }

  /**
   * Get today's summary
   */
  async getTodaySummary(): Promise<{
    overview: DashboardOverview;
    realtime: DashboardRealtime;
    alerts: InventoryAlert[];
  }> {
    const [overview, realtime, alerts] = await Promise.all([
      this.getOverview(),
      this.getRealtimeData(),
      this.getInventoryAlerts(),
    ]);
    return { overview, realtime, alerts };
  }

  /**
   * Get comparative analytics
   */
  async getComparativeAnalytics(_params: {
    current_start_date: string;
    current_end_date: string;
    previous_start_date: string;
    previous_end_date: string;
    warehouse_id?: string;
  }): Promise<{
    current: DashboardOverview;
    previous: DashboardOverview;
    change_percentage: Record<string, number>;
  }> {
    // const response = await httpClient.get<ApiResponse<...>>(
    //   API_ENDPOINTS.dashboard.comparative,
    //   { params },
    // );
    // return response.data.data;
    const cmp = getMockComparativeAnalytics() as {
      current_period: Record<string, number>;
      previous_period: Record<string, number>;
      change: Record<string, number>;
    };
    return {
      current: cmp.current_period as unknown as DashboardOverview,
      previous: cmp.previous_period as unknown as DashboardOverview,
      change_percentage: cmp.change,
    };
  }

  /**
   * Export report
   */
  async exportReport(_request: ExportReportRequest): Promise<Blob> {
    // const response = await httpClient.post(
    //   API_ENDPOINTS.dashboard.exportReport,
    //   request,
    //   { responseType: 'blob' },
    // );
    // return response.data;
    return new Blob([JSON.stringify(getMockDashboardOverview())], { type: 'application/json' });
  }

  /**
   * Get scheduled reports
   */
  async getScheduledReports(): Promise<ScheduledReport[]> {
    // const response = await httpClient.get<ApiResponse<ScheduledReport[]>>(
    //   API_ENDPOINTS.dashboard.scheduledReports,
    // );
    // return response.data.data;
    return getMockScheduledReports() as unknown as ScheduledReport[];
  }

  /**
   * Create scheduled report
   */
  async createScheduledReport(request: CreateScheduledReportRequest): Promise<ScheduledReport> {
    // const response = await httpClient.post<ApiResponse<ScheduledReport>>(
    //   API_ENDPOINTS.dashboard.scheduledReports,
    //   request,
    // );
    // return response.data.data;
    return { id: `RPT-${Date.now()}`, ...request, enabled: true } as unknown as ScheduledReport;
  }

  /**
   * Update scheduled report
   */
  async updateScheduledReport(
    id: string,
    request: Partial<CreateScheduledReportRequest>,
  ): Promise<ScheduledReport> {
    // const response = await httpClient.put<ApiResponse<ScheduledReport>>(
    //   API_ENDPOINTS.dashboard.scheduledReportDetail(id),
    //   request,
    // );
    // return response.data.data;
    return { id, ...request } as unknown as ScheduledReport;
  }

  /**
   * Delete scheduled report
   */
  async deleteScheduledReport(_id: string): Promise<void> {
    // await httpClient.delete(API_ENDPOINTS.dashboard.scheduledReportDetail(id));
  }
}

export const dashboardService = new DashboardService();
