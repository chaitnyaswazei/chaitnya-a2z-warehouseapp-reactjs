/**
 * Schedules API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  Schedule,
  CreateScheduleRequest,
  UpdateScheduleRequest,
  BulkCreateScheduleRequest,
  CopyWeekRequest,
  ScheduleListParams,
  ScheduleListResponse,
  DailySchedule,
  WeeklySchedule,
  ZoneCoverage,
} from '../types/hrms.types';
import { getMockSchedules, getMockScheduleData } from '../../constants/mockApiData';

const allSchedules = (): Schedule[] => getMockSchedules() as unknown as Schedule[];

export const schedulesService = {
  async getMySchedule(_startDate?: string, _endDate?: string): Promise<Schedule[]> {
    // const response = await apiClient.get<{ success: boolean; data: Schedule[] }>(
    //   API_ENDPOINTS.schedulesMy,
    //   { params: ... },
    // );
    // return response.data.data;
    return allSchedules();
  },

  async list(params: ScheduleListParams = {}): Promise<ScheduleListResponse> {
    // const response = await apiClient.get<ScheduleListResponse>(
    //   API_ENDPOINTS.schedules,
    //   { params },
    // );
    // return response.data;
    const rows = allSchedules();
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
  },

  async create(data: CreateScheduleRequest): Promise<Schedule> {
    // const response = await apiClient.post<{ success: boolean; data: Schedule }>(
    //   API_ENDPOINTS.schedules,
    //   data,
    // );
    // return response.data.data;
    return { id: `SCH-${Date.now()}`, ...data } as unknown as Schedule;
  },

  async update(id: string, data: UpdateScheduleRequest): Promise<Schedule> {
    // const response = await apiClient.put<{ success: boolean; data: Schedule }>(
    //   `${API_ENDPOINTS.schedules}/${id}`,
    //   data,
    // );
    // return response.data.data;
    return { id, ...data } as unknown as Schedule;
  },

  async delete(_id: string): Promise<void> {
    // await apiClient.delete(`${API_ENDPOINTS.schedules}/${id}`);
  },

  async bulkCreate(data: BulkCreateScheduleRequest): Promise<Schedule[]> {
    // const response = await apiClient.post<{ success: boolean; data: Schedule[] }>(
    //   API_ENDPOINTS.schedulesBulk,
    //   data,
    // );
    // return response.data.data;
    return (data.schedules ?? []).map(
      (s, i) => ({ id: `SCH-BULK-${Date.now()}-${i}`, ...s } as unknown as Schedule),
    );
  },

  async copyWeek(_data: CopyWeekRequest): Promise<Schedule[]> {
    // const response = await apiClient.post<{ success: boolean; data: Schedule[] }>(
    //   API_ENDPOINTS.schedulesCopyWeek,
    //   data,
    // );
    // return response.data.data;
    return allSchedules();
  },

  async getDailySchedule(date: string, _warehouseId?: string): Promise<DailySchedule> {
    // const response = await apiClient.get<{ success: boolean; data: DailySchedule }>(
    //   API_ENDPOINTS.schedulesDaily,
    //   { params: { date, ... } },
    // );
    // return response.data.data;
    return {
      date,
      total_shifts: allSchedules().length,
      schedules: allSchedules(),
    } as unknown as DailySchedule;
  },

  async getWeeklySchedule(weekStartDate: string, _warehouseId?: string): Promise<WeeklySchedule> {
    // const response = await apiClient.get<{ success: boolean; data: WeeklySchedule }>(
    //   API_ENDPOINTS.schedulesWeekly,
    //   { params: ... },
    // );
    // return response.data.data;
    const sched = getMockScheduleData() as { thisWeek: unknown[] };
    return {
      week_start: weekStartDate,
      days: sched.thisWeek,
    } as unknown as WeeklySchedule;
  },

  async getZoneCoverage(_date: string, _warehouseId?: string): Promise<ZoneCoverage[]> {
    // const response = await apiClient.get<{ success: boolean; data: ZoneCoverage[] }>(
    //   API_ENDPOINTS.schedulesZoneCoverage,
    //   { params: { date, ... } },
    // );
    // return response.data.data;
    return [
      { zone: 'Zone A-1', coverage: 4, capacity: 5 },
      { zone: 'Zone A-2', coverage: 3, capacity: 5 },
      { zone: 'Zone B-1', coverage: 5, capacity: 5 },
      { zone: 'Zone B-2', coverage: 4, capacity: 5 },
    ] as unknown as ZoneCoverage[];
  },
};
