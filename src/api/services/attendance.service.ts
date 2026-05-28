/**
 * Attendance API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  AttendanceRecord,
  AttendanceSummary,
  AttendanceStatus,
  CheckInRequest,
  CheckOutRequest,
  AttendanceListParams,
  AttendanceListResponse,
  DailyAttendanceReport,
} from '../types/hrms.types';
import {
  getMockCheckInResponse,
  getMockCheckOutResponse,
  getMockAttendanceStatus,
  getMockMyAttendance,
  getMockAttendanceSummary,
} from '../../constants/mockApiData';

const wrap = (params: AttendanceListParams): AttendanceListResponse => {
  const all = getMockMyAttendance() as unknown as AttendanceRecord[];
  const page = params.page ?? 1;
  const pageSize = params.page_size ?? 10;
  return {
    data: all.slice((page - 1) * pageSize, page * pageSize),
    pagination: {
      page,
      page_size: pageSize,
      total_items: all.length,
      total_pages: Math.max(1, Math.ceil(all.length / pageSize)),
    },
  };
};

export const attendanceService = {
  async checkIn(_data: CheckInRequest): Promise<AttendanceRecord> {
    // const response = await apiClient.post<{ success: boolean; data: AttendanceRecord }>(
    //   API_ENDPOINTS.attendanceCheckIn,
    //   data,
    // );
    // return response.data.data;
    return getMockCheckInResponse() as unknown as AttendanceRecord;
  },

  async checkOut(_data: CheckOutRequest): Promise<AttendanceRecord> {
    // const response = await apiClient.post<{ success: boolean; data: AttendanceRecord }>(
    //   API_ENDPOINTS.attendanceCheckOut,
    //   data,
    // );
    // return response.data.data;
    return getMockCheckOutResponse() as unknown as AttendanceRecord;
  },

  async getMyAttendance(params: AttendanceListParams = {}): Promise<AttendanceListResponse> {
    // const response = await apiClient.get<AttendanceListResponse>(
    //   API_ENDPOINTS.attendanceMy,
    //   { params },
    // );
    // return response.data;
    return wrap(params);
  },

  async getMyAttendanceSummary(_startDate?: string, _endDate?: string): Promise<AttendanceSummary> {
    // const response = await apiClient.get<{ success: boolean; data: AttendanceSummary }>(
    //   API_ENDPOINTS.attendanceMySummary,
    //   { params: ... },
    // );
    // return response.data.data;
    return getMockAttendanceSummary() as unknown as AttendanceSummary;
  },

  async getCurrentStatus(): Promise<AttendanceStatus> {
    // const response = await apiClient.get<{ success: boolean; data: AttendanceStatus }>(
    //   API_ENDPOINTS.attendanceStatus,
    // );
    // return response.data.data;
    return getMockAttendanceStatus() as unknown as AttendanceStatus;
  },

  async getDailyReport(_date: string, _warehouseId?: string): Promise<DailyAttendanceReport> {
    // const response = await apiClient.get<{ success: boolean; data: DailyAttendanceReport }>(
    //   API_ENDPOINTS.attendanceDaily,
    //   { params: { date, ... } },
    // );
    // return response.data.data;
    return {
      date: _date,
      total_employees: 24,
      present: 22,
      absent: 1,
      on_leave: 1,
      late: 2,
      records: getMockMyAttendance() as unknown as AttendanceRecord[],
    } as unknown as DailyAttendanceReport;
  },

  async getEmployeeAttendance(
    _employeeId: string,
    params: AttendanceListParams = {},
  ): Promise<AttendanceListResponse> {
    // const response = await apiClient.get<AttendanceListResponse>(
    //   `${API_ENDPOINTS.attendanceEmployee}/${employeeId}`,
    //   { params },
    // );
    // return response.data;
    return wrap(params);
  },
};
