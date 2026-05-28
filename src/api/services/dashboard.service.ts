/**
 * Dashboard API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  DashboardOverview,
  RealtimeMetrics,
  StaffProductivity,
  SLAPerformance,
  InventoryAlert,
  ComparativeAnalytics,
  ExportReportRequest,
  ExportReportResponse,
  ScheduledReport,
  CreateScheduledReportRequest,
  UpdateScheduledReportRequest,
} from '../types/dashboard.types';
import {
  getMockDashboardOverview,
  getMockDashboardRealtime,
  getMockStaffProductivity,
  getMockSlaPerformance,
  getMockInventoryAlerts,
  getMockComparativeAnalytics,
  getMockScheduledReports,
} from '../../constants/mockApiData';

export const dashboardService = {
  async getOverview(_warehouseId?: string): Promise<DashboardOverview> {
    // const response = await apiClient.get<{ success: boolean; data: DashboardOverview }>(
    //   API_ENDPOINTS.dashboardOverview,
    //   { params: warehouseId ? { warehouse_id: warehouseId } : undefined },
    // );
    // return response.data.data;
    return getMockDashboardOverview() as unknown as DashboardOverview;
  },

  async getRealtime(_warehouseId?: string): Promise<RealtimeMetrics> {
    // const response = await apiClient.get<{ success: boolean; data: RealtimeMetrics }>(
    //   API_ENDPOINTS.dashboardRealtime,
    //   { params: warehouseId ? { warehouse_id: warehouseId } : undefined },
    // );
    // return response.data.data;
    return getMockDashboardRealtime() as unknown as RealtimeMetrics;
  },

  async getStaffProductivity(
    _warehouseId?: string,
    _startDate?: string,
    _endDate?: string,
  ): Promise<StaffProductivity[]> {
    // const response = await apiClient.get<{ success: boolean; data: StaffProductivity[] }>(
    //   API_ENDPOINTS.dashboardStaffProductivity,
    //   { params: ... },
    // );
    // return response.data.data;
    return getMockStaffProductivity() as unknown as StaffProductivity[];
  },

  async getSLAPerformance(_warehouseId?: string): Promise<SLAPerformance> {
    // const response = await apiClient.get<{ success: boolean; data: SLAPerformance }>(
    //   API_ENDPOINTS.dashboardSLA,
    //   { params: warehouseId ? { warehouse_id: warehouseId } : undefined },
    // );
    // return response.data.data;
    return getMockSlaPerformance() as unknown as SLAPerformance;
  },

  async getInventoryAlerts(_warehouseId?: string): Promise<InventoryAlert[]> {
    // const response = await apiClient.get<{ success: boolean; data: InventoryAlert[] }>(
    //   API_ENDPOINTS.dashboardInventoryAlerts,
    //   { params: warehouseId ? { warehouse_id: warehouseId } : undefined },
    // );
    // return response.data.data;
    return getMockInventoryAlerts() as unknown as InventoryAlert[];
  },

  async getComparativeAnalytics(
    _period: 'day' | 'week' | 'month' = 'week',
    _warehouseId?: string,
  ): Promise<ComparativeAnalytics> {
    // const response = await apiClient.get<{ success: boolean; data: ComparativeAnalytics }>(
    //   API_ENDPOINTS.dashboardComparative,
    //   { params: ... },
    // );
    // return response.data.data;
    return getMockComparativeAnalytics() as unknown as ComparativeAnalytics;
  },

  async exportReport(data: ExportReportRequest): Promise<ExportReportResponse> {
    // const response = await apiClient.post<{ success: boolean; data: ExportReportResponse }>(
    //   API_ENDPOINTS.dashboardExport,
    //   data,
    // );
    // return response.data.data;
    return {
      report_id: `EXPORT-${Date.now()}`,
      download_url: 'data:application/json;base64,e30=',
      format: data.format,
      generated_at: new Date().toISOString(),
    } as unknown as ExportReportResponse;
  },

  async listScheduledReports(): Promise<ScheduledReport[]> {
    // const response = await apiClient.get<{ success: boolean; data: ScheduledReport[] }>(
    //   API_ENDPOINTS.dashboardScheduledReports,
    // );
    // return response.data.data;
    return getMockScheduledReports() as unknown as ScheduledReport[];
  },

  async createScheduledReport(data: CreateScheduledReportRequest): Promise<ScheduledReport> {
    // const response = await apiClient.post<{ success: boolean; data: ScheduledReport }>(
    //   API_ENDPOINTS.dashboardScheduledReports,
    //   data,
    // );
    // return response.data.data;
    return { id: `RPT-${Date.now()}`, ...data, enabled: true } as unknown as ScheduledReport;
  },

  async updateScheduledReport(
    id: string,
    data: UpdateScheduledReportRequest,
  ): Promise<ScheduledReport> {
    // const response = await apiClient.put<{ success: boolean; data: ScheduledReport }>(
    //   `${API_ENDPOINTS.dashboardScheduledReports}/${id}`,
    //   data,
    // );
    // return response.data.data;
    return { id, ...data } as unknown as ScheduledReport;
  },

  async deleteScheduledReport(_id: string): Promise<void> {
    // await apiClient.delete(`${API_ENDPOINTS.dashboardScheduledReports}/${id}`);
  },
};
