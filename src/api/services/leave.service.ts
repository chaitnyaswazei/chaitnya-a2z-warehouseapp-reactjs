/**
 * Leave API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  LeaveRequest,
  LeaveBalance,
  SubmitLeaveRequest,
  LeaveListParams,
  LeaveListResponse,
  LeaveCalendarEntry,
  TodayOnLeave,
} from '../types/hrms.types';
import {
  getMockLeaveRequests,
  getMockLeaveBalance,
  getMockLeaveCalendar,
  getMockTodayOnLeave,
} from '../../constants/mockApiData';

const wrap = (params: LeaveListParams, statusFilter?: string): LeaveListResponse => {
  let rows = getMockLeaveRequests() as unknown as LeaveRequest[];
  if (statusFilter) {
    rows = rows.filter(
      (r) => (r as unknown as { status: string }).status === statusFilter,
    );
  }
  const page = params.page ?? 1;
  const pageSize = params.page_size ?? 10;
  return {
    data: rows.slice((page - 1) * pageSize, page * pageSize),
    pagination: {
      page,
      page_size: pageSize,
      total_items: rows.length,
      total_pages: Math.max(1, Math.ceil(rows.length / pageSize)),
    },
  };
};

export const leaveService = {
  async submitRequest(data: SubmitLeaveRequest): Promise<LeaveRequest> {
    // const response = await apiClient.post<{ success: boolean; data: LeaveRequest }>(
    //   API_ENDPOINTS.leaveRequest,
    //   data,
    // );
    // return response.data.data;
    return {
      id: `LR-${Date.now()}`,
      ...data,
      status: 'pending',
      submitted_date: new Date().toISOString(),
    } as unknown as LeaveRequest;
  },

  async getMyRequests(params: LeaveListParams = {}): Promise<LeaveListResponse> {
    // const response = await apiClient.get<LeaveListResponse>(
    //   API_ENDPOINTS.leaveMy,
    //   { params },
    // );
    // return response.data;
    return wrap(params);
  },

  async getMyBalance(): Promise<LeaveBalance[]> {
    // const response = await apiClient.get<{ success: boolean; data: LeaveBalance[] }>(
    //   API_ENDPOINTS.leaveBalance,
    // );
    // return response.data.data;
    const balance = getMockLeaveBalance() as Record<string, number>;
    return [
      {
        leave_type: 'annual',
        total: balance.annual_leave_total,
        used: balance.annual_leave_used,
        remaining: balance.annual_leave_remaining,
      },
      {
        leave_type: 'sick',
        total: balance.sick_leave_total,
        used: balance.sick_leave_used,
        remaining: balance.sick_leave_remaining,
      },
      {
        leave_type: 'personal',
        total: balance.personal_leave_total,
        used: balance.personal_leave_used,
        remaining: balance.personal_leave_remaining,
      },
    ] as unknown as LeaveBalance[];
  },

  async cancelRequest(_requestId: string): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.leaveRequest}/${requestId}/cancel`);
  },

  async getPendingRequests(params: LeaveListParams = {}): Promise<LeaveListResponse> {
    // const response = await apiClient.get<LeaveListResponse>(
    //   API_ENDPOINTS.leavePending,
    //   { params },
    // );
    // return response.data;
    return wrap(params, 'pending');
  },

  async approveRequest(requestId: string, _comments?: string): Promise<LeaveRequest> {
    // const response = await apiClient.post<{ success: boolean; data: LeaveRequest }>(
    //   `${API_ENDPOINTS.leaveRequest}/${requestId}/approve`,
    //   { comments },
    // );
    // return response.data.data;
    return { id: requestId, status: 'approved' } as unknown as LeaveRequest;
  },

  async rejectRequest(requestId: string, reason: string): Promise<LeaveRequest> {
    // const response = await apiClient.post<{ success: boolean; data: LeaveRequest }>(
    //   `${API_ENDPOINTS.leaveRequest}/${requestId}/reject`,
    //   { reason },
    // );
    // return response.data.data;
    return { id: requestId, status: 'rejected', rejection_reason: reason } as unknown as LeaveRequest;
  },

  async getCalendar(
    _warehouseId: string,
    _month: number,
    _year: number,
  ): Promise<LeaveCalendarEntry[]> {
    // const response = await apiClient.get<{ success: boolean; data: LeaveCalendarEntry[] }>(
    //   API_ENDPOINTS.leaveCalendar,
    //   { params: ... },
    // );
    // return response.data.data;
    return getMockLeaveCalendar() as unknown as LeaveCalendarEntry[];
  },

  async getTodayOnLeave(_warehouseId?: string): Promise<TodayOnLeave[]> {
    // const response = await apiClient.get<{ success: boolean; data: TodayOnLeave[] }>(
    //   API_ENDPOINTS.leaveTodayOnLeave,
    //   { params: warehouseId ? { warehouse_id: warehouseId } : undefined },
    // );
    // return response.data.data;
    return getMockTodayOnLeave() as unknown as TodayOnLeave[];
  },
};
