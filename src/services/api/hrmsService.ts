/**
 * HRMS Service
 * Handles all HRMS-related API calls (attendance, leave, schedules)
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`. To re-enable the backend, restore
 * the commented blocks and remove the mock returns.
 */

// import httpClient, { getErrorMessage } from './httpClient';
// import { API_ENDPOINTS } from '../../config/api';
// import { convertPagination } from './utils';
import type {
  AttendanceCheckRequest,
  AttendanceRecord,
  AttendanceCurrentStatus,
  LeaveRequest,
  LeaveRecord,
  LeaveBalance,
  ScheduleShift,
  PaginatedResponse,
  PaginationParams,
  CreateScheduleRequest,
} from '../../types/api';
import {
  getMockAttendanceStatus,
  getMockCheckInResponse,
  getMockCheckOutResponse,
  getMockMyAttendance,
  getMockAttendanceSummary,
  getMockLeaveBalance,
  getMockLeaveRequests,
  getMockTodayOnLeave,
  getMockLeaveCalendar,
  getMockSchedules,
} from '../../constants/mockApiData';

const wrapPagination = <T>(rows: T[], page = 1, limit = 10): PaginatedResponse<T> => {
  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return {
    data: rows.slice((page - 1) * limit, page * limit),
    meta: {
      current_page: page,
      last_page: totalPages,
      per_page: limit,
      total,
      from: (page - 1) * limit + 1,
      to: Math.min(page * limit, total),
    },
  };
};

class HRMSService {
  /**
   * Check in for the day
   */
  async checkIn(_request?: AttendanceCheckRequest): Promise<AttendanceRecord> {
    // const response = await httpClient.post<ApiResponse<AttendanceRecord>>(
    //   API_ENDPOINTS.hrms.checkIn,
    //   request,
    // );
    // return response.data.data;
    return getMockCheckInResponse() as unknown as AttendanceRecord;
  }

  /**
   * Check out for the day
   */
  async checkOut(_request?: AttendanceCheckRequest): Promise<AttendanceRecord> {
    // const response = await httpClient.post<ApiResponse<AttendanceRecord>>(
    //   API_ENDPOINTS.hrms.checkOut,
    //   request,
    // );
    // return response.data.data;
    return getMockCheckOutResponse() as unknown as AttendanceRecord;
  }

  /**
   * Get current attendance status
   */
  async getCurrentStatus(): Promise<AttendanceCurrentStatus> {
    // const response = await httpClient.get<ApiResponse<AttendanceCurrentStatus>>(
    //   API_ENDPOINTS.hrms.currentStatus,
    // );
    // return response.data.data;
    return getMockAttendanceStatus() as unknown as AttendanceCurrentStatus;
  }

  /**
   * Get attendance history for current user
   */
  async getMyAttendance(
    params?: PaginationParams & { date_from?: string; date_to?: string },
  ): Promise<PaginatedResponse<AttendanceRecord>> {
    // const response = await httpClient.get<BackendPaginatedResponse<AttendanceRecord>>(
    //   API_ENDPOINTS.hrms.myAttendance,
    //   { params },
    // );
    // return convertPagination(response.data);
    return wrapPagination(
      getMockMyAttendance() as unknown as AttendanceRecord[],
      params?.page ?? 1,
      params?.limit ?? 10,
    );
  }

  /**
   * Get attendance summary for current user
   */
  async getMyAttendanceSummary(): Promise<{
    total_days: number;
    present_days: number;
    absent_days: number;
    late_days: number;
    leave_days: number;
    average_hours: number;
  }> {
    // const response = await httpClient.get<ApiResponse<...>>(API_ENDPOINTS.hrms.myAttendanceSummary);
    // return response.data.data;
    const summary = getMockAttendanceSummary() as {
      total_days: number;
      present_days: number;
      absent_days: number;
      leave_days: number;
      total_hours: number;
    };
    return {
      total_days: summary.total_days,
      present_days: summary.present_days,
      absent_days: summary.absent_days,
      late_days: 1,
      leave_days: summary.leave_days,
      average_hours: summary.total_hours / Math.max(1, summary.present_days),
    };
  }

  /**
   * Get daily attendance report (managers)
   */
  async getDailyAttendance(_date?: string): Promise<AttendanceRecord[]> {
    // const response = await httpClient.get<ApiResponse<AttendanceRecord[]>>(
    //   API_ENDPOINTS.hrms.dailyAttendance,
    //   { params: { date } },
    // );
    // return response.data.data;
    return getMockMyAttendance() as unknown as AttendanceRecord[];
  }

  /**
   * Get employee attendance (managers)
   */
  async getEmployeeAttendance(
    _employeeId: string,
    params?: PaginationParams & { date_from?: string; date_to?: string },
  ): Promise<PaginatedResponse<AttendanceRecord>> {
    // const response = await httpClient.get<BackendPaginatedResponse<AttendanceRecord>>(
    //   API_ENDPOINTS.hrms.employeeAttendance(employeeId),
    //   { params },
    // );
    // return convertPagination(response.data);
    return wrapPagination(
      getMockMyAttendance() as unknown as AttendanceRecord[],
      params?.page ?? 1,
      params?.limit ?? 10,
    );
  }

  /**
   * Submit a leave request
   */
  async submitLeave(request: LeaveRequest): Promise<LeaveRecord> {
    // const response = await httpClient.post<ApiResponse<LeaveRecord>>(
    //   API_ENDPOINTS.hrms.submitLeave,
    //   request,
    // );
    // return response.data.data;
    return {
      id: `LR-${Date.now()}`,
      ...request,
      status: 'pending',
      submitted_date: new Date().toISOString(),
    } as unknown as LeaveRecord;
  }

  /**
   * Get leave requests for current user
   */
  async getMyLeave(
    params?: PaginationParams & { status?: string },
  ): Promise<PaginatedResponse<LeaveRecord>> {
    // const response = await httpClient.get<BackendPaginatedResponse<LeaveRecord>>(
    //   API_ENDPOINTS.hrms.myLeave,
    //   { params },
    // );
    // return convertPagination(response.data);
    let rows = getMockLeaveRequests() as unknown as LeaveRecord[];
    if (params?.status) {
      rows = rows.filter((r) => (r as unknown as { status: string }).status === params.status);
    }
    return wrapPagination(rows, params?.page ?? 1, params?.limit ?? 10);
  }

  /**
   * Get leave balance for current user
   */
  async getLeaveBalance(): Promise<LeaveBalance> {
    // const response = await httpClient.get<ApiResponse<LeaveBalance>>(
    //   API_ENDPOINTS.hrms.leaveBalance,
    // );
    // return response.data.data;
    return getMockLeaveBalance() as unknown as LeaveBalance;
  }

  /**
   * Cancel a leave request
   */
  async cancelLeave(id: string): Promise<LeaveRecord> {
    // const response = await httpClient.post<ApiResponse<LeaveRecord>>(
    //   API_ENDPOINTS.hrms.cancelLeave(id),
    // );
    // return response.data.data;
    return { id, status: 'cancelled' } as unknown as LeaveRecord;
  }

  /**
   * Get pending leave requests (managers)
   */
  async getPendingLeave(params?: PaginationParams): Promise<PaginatedResponse<LeaveRecord>> {
    // const response = await httpClient.get<BackendPaginatedResponse<LeaveRecord>>(
    //   API_ENDPOINTS.hrms.pendingLeave,
    //   { params },
    // );
    // return convertPagination(response.data);
    const all = getMockLeaveRequests() as unknown as LeaveRecord[];
    const rows = all.filter((r) => (r as unknown as { status: string }).status === 'pending');
    return wrapPagination(rows, params?.page ?? 1, params?.limit ?? 10);
  }

  /**
   * Get leave calendar
   */
  async getLeaveCalendar(_params?: { month?: number; year?: number }): Promise<LeaveRecord[]> {
    // const response = await httpClient.get<ApiResponse<LeaveRecord[]>>(
    //   API_ENDPOINTS.hrms.leaveCalendar,
    //   { params },
    // );
    // return response.data.data;
    return getMockLeaveCalendar() as unknown as LeaveRecord[];
  }

  /**
   * Get employees on leave today
   */
  async getLeaveToday(): Promise<LeaveRecord[]> {
    // const response = await httpClient.get<ApiResponse<LeaveRecord[]>>(
    //   API_ENDPOINTS.hrms.leaveToday,
    // );
    // return response.data.data;
    return getMockTodayOnLeave() as unknown as LeaveRecord[];
  }

  /**
   * Approve leave request (managers)
   */
  async approveLeave(id: string, _notes?: string): Promise<LeaveRecord> {
    // const response = await httpClient.post<ApiResponse<LeaveRecord>>(
    //   API_ENDPOINTS.hrms.approveLeave(id),
    //   { notes },
    // );
    // return response.data.data;
    return { id, status: 'approved' } as unknown as LeaveRecord;
  }

  /**
   * Reject leave request (managers)
   */
  async rejectLeave(id: string, reason: string): Promise<LeaveRecord> {
    // const response = await httpClient.post<ApiResponse<LeaveRecord>>(
    //   API_ENDPOINTS.hrms.rejectLeave(id),
    //   { reason },
    // );
    // return response.data.data;
    return { id, status: 'rejected', rejectionReason: reason } as unknown as LeaveRecord;
  }

  /**
   * Get schedule for current user
   */
  async getMySchedule(_params?: { date_from?: string; date_to?: string }): Promise<ScheduleShift[]> {
    // const response = await httpClient.get<ApiResponse<ScheduleShift[]>>(
    //   API_ENDPOINTS.hrms.mySchedule,
    //   { params },
    // );
    // return response.data.data;
    return getMockSchedules() as unknown as ScheduleShift[];
  }

  /**
   * Get today's schedule
   */
  async getTodaySchedule(): Promise<ScheduleShift | null> {
    const schedules = await this.getMySchedule();
    return schedules.length > 0 ? schedules[0] : null;
  }

  /**
   * Get weekly schedule
   */
  async getWeeklySchedule(): Promise<ScheduleShift[]> {
    return this.getMySchedule();
  }

  /**
   * Get daily schedule for all employees (managers)
   */
  async getDailySchedule(_date?: string): Promise<ScheduleShift[]> {
    // const response = await httpClient.get<ApiResponse<ScheduleShift[]>>(
    //   API_ENDPOINTS.hrms.dailySchedule,
    //   { params: { date } },
    // );
    // return response.data.data;
    return getMockSchedules() as unknown as ScheduleShift[];
  }

  /**
   * Get weekly schedule for all employees (managers)
   */
  async getWeeklyScheduleAll(_params?: { start_date?: string }): Promise<ScheduleShift[]> {
    // const response = await httpClient.get<ApiResponse<ScheduleShift[]>>(
    //   API_ENDPOINTS.hrms.weeklySchedule,
    //   { params },
    // );
    // return response.data.data;
    return getMockSchedules() as unknown as ScheduleShift[];
  }

  /**
   * Get zone coverage
   */
  async getZoneCoverage(_date?: string): Promise<Record<string, number>> {
    // const response = await httpClient.get<ApiResponse<Record<string, number>>>(
    //   API_ENDPOINTS.hrms.zoneCoverage,
    //   { params: { date } },
    // );
    // return response.data.data;
    return { 'Zone A-1': 4, 'Zone A-2': 3, 'Zone B-1': 5, 'Zone B-2': 4 };
  }

  /**
   * Create schedule (managers)
   */
  async createSchedule(request: CreateScheduleRequest): Promise<ScheduleShift> {
    // const response = await httpClient.post<ApiResponse<ScheduleShift>>(
    //   API_ENDPOINTS.hrms.createSchedule,
    //   request,
    // );
    // return response.data.data;
    return { id: `SCH-${Date.now()}`, ...request } as unknown as ScheduleShift;
  }

  /**
   * Update schedule (managers)
   */
  async updateSchedule(
    id: string,
    request: Partial<CreateScheduleRequest>,
  ): Promise<ScheduleShift> {
    // const response = await httpClient.put<ApiResponse<ScheduleShift>>(
    //   API_ENDPOINTS.hrms.updateSchedule(id),
    //   request,
    // );
    // return response.data.data;
    return { id, ...request } as unknown as ScheduleShift;
  }

  /**
   * Delete schedule (managers)
   */
  async deleteSchedule(_id: string): Promise<void> {
    // await httpClient.delete(API_ENDPOINTS.hrms.deleteSchedule(id));
  }

  /**
   * Bulk create schedules (managers)
   */
  async bulkCreateSchedules(schedules: CreateScheduleRequest[]): Promise<ScheduleShift[]> {
    // const response = await httpClient.post<ApiResponse<ScheduleShift[]>>(
    //   API_ENDPOINTS.hrms.bulkSchedule,
    //   { schedules },
    // );
    // return response.data.data;
    return schedules.map((s, i) => ({
      id: `SCH-BULK-${Date.now()}-${i}`,
      ...s,
    })) as unknown as ScheduleShift[];
  }

  /**
   * Copy week schedule (managers)
   */
  async copyWeekSchedule(_fromWeekStart: string, _toWeekStart: string): Promise<ScheduleShift[]> {
    // const response = await httpClient.post<ApiResponse<ScheduleShift[]>>(
    //   API_ENDPOINTS.hrms.copyWeekSchedule,
    //   { from_week_start: fromWeekStart, to_week_start: toWeekStart },
    // );
    // return response.data.data;
    return getMockSchedules() as unknown as ScheduleShift[];
  }
}

export const hrmsService = new HRMSService();
