/**
 * HRMS API Hook
 * Provides attendance, leave, and schedule management functionality
 */

import { useState, useEffect, useCallback } from 'react';
import { attendanceService, leaveService, schedulesService } from '../api/services';
import {
  AttendanceRecord,
  AttendanceSummary,
  AttendanceStatus,
  CheckInRequest,
  CheckOutRequest,
  AttendanceListParams,
  LeaveRequest,
  LeaveBalance,
  SubmitLeaveRequest,
  LeaveListParams,
  LeaveCalendarEntry,
  TodayOnLeave,
  Schedule,
  ScheduleListParams,
  CreateScheduleRequest,
} from '../api/types/hrms.types';

// ==================== ATTENDANCE HOOKS ====================

interface UseMyAttendanceReturn {
  records: AttendanceRecord[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  setParams: (params: AttendanceListParams) => void;
}

/**
 * Hook for fetching current user's attendance records
 */
export function useMyAttendance(initialParams: AttendanceListParams = {}): UseMyAttendanceReturn {
  const [params, setParams] = useState<AttendanceListParams>(initialParams);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAttendance = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await attendanceService.getMyAttendance(params);
      setRecords(response.data);
      setPagination(response.pagination);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch attendance';
      setError(errorMessage);
      setRecords([]);
    } finally {
      setIsLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  return {
    records,
    pagination,
    isLoading,
    error,
    refetch: fetchAttendance,
    setParams,
  };
}

interface UseAttendanceStatusReturn {
  status: AttendanceStatus | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching current attendance status
 */
export function useAttendanceStatus(): UseAttendanceStatusReturn {
  const [status, setStatus] = useState<AttendanceStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await attendanceService.getCurrentStatus();
      setStatus(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch attendance status';
      setError(errorMessage);
      setStatus(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  return { status, isLoading, error, refetch: fetchStatus };
}

interface UseAttendanceSummaryReturn {
  summary: AttendanceSummary | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching attendance summary
 */
export function useAttendanceSummary(startDate?: string, endDate?: string): UseAttendanceSummaryReturn {
  const [summary, setSummary] = useState<AttendanceSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await attendanceService.getMyAttendanceSummary(startDate, endDate);
      setSummary(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch attendance summary';
      setError(errorMessage);
      setSummary(null);
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  return { summary, isLoading, error, refetch: fetchSummary };
}

interface UseAttendanceActionsReturn {
  checkIn: (data: CheckInRequest) => Promise<AttendanceRecord | null>;
  checkOut: (data: CheckOutRequest) => Promise<AttendanceRecord | null>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for attendance actions (check-in, check-out)
 */
export function useAttendanceActions(): UseAttendanceActionsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkIn = useCallback(async (data: CheckInRequest): Promise<AttendanceRecord | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await attendanceService.checkIn(data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to check in';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const checkOut = useCallback(async (data: CheckOutRequest): Promise<AttendanceRecord | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await attendanceService.checkOut(data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to check out';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { checkIn, checkOut, isLoading, error };
}

// ==================== LEAVE HOOKS ====================

interface UseMyLeaveBalanceReturn {
  balance: LeaveBalance[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching current user's leave balance
 */
export function useMyLeaveBalance(): UseMyLeaveBalanceReturn {
  const [balance, setBalance] = useState<LeaveBalance[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBalance = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await leaveService.getMyBalance();
      setBalance(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch leave balance';
      setError(errorMessage);
      setBalance([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  return { balance, isLoading, error, refetch: fetchBalance };
}

interface UseMyLeaveRequestsReturn {
  requests: LeaveRequest[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  setParams: (params: LeaveListParams) => void;
}

/**
 * Hook for fetching current user's leave requests
 */
export function useMyLeaveRequests(initialParams: LeaveListParams = {}): UseMyLeaveRequestsReturn {
  const [params, setParams] = useState<LeaveListParams>(initialParams);
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRequests = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await leaveService.getMyRequests(params);
      setRequests(response.data);
      setPagination(response.pagination);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch leave requests';
      setError(errorMessage);
      setRequests([]);
    } finally {
      setIsLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return {
    requests,
    pagination,
    isLoading,
    error,
    refetch: fetchRequests,
    setParams,
  };
}

interface UseLeaveActionsReturn {
  submitRequest: (data: SubmitLeaveRequest) => Promise<LeaveRequest | null>;
  cancelRequest: (requestId: string) => Promise<boolean>;
  approveRequest: (requestId: string, comments?: string) => Promise<LeaveRequest | null>;
  rejectRequest: (requestId: string, reason: string) => Promise<LeaveRequest | null>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for leave actions (submit, cancel, approve, reject)
 */
export function useLeaveActions(): UseLeaveActionsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitRequest = useCallback(async (data: SubmitLeaveRequest): Promise<LeaveRequest | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await leaveService.submitRequest(data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit leave request';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const cancelRequest = useCallback(async (requestId: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await leaveService.cancelRequest(requestId);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to cancel leave request';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const approveRequest = useCallback(async (requestId: string, comments?: string): Promise<LeaveRequest | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await leaveService.approveRequest(requestId, comments);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to approve leave request';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const rejectRequest = useCallback(async (requestId: string, reason: string): Promise<LeaveRequest | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await leaveService.rejectRequest(requestId, reason);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to reject leave request';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    submitRequest,
    cancelRequest,
    approveRequest,
    rejectRequest,
    isLoading,
    error,
  };
}

interface UseLeaveCalendarReturn {
  calendar: LeaveCalendarEntry[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching leave calendar
 */
export function useLeaveCalendar(warehouseId: string, month: number, year: number): UseLeaveCalendarReturn {
  const [calendar, setCalendar] = useState<LeaveCalendarEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCalendar = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await leaveService.getCalendar(warehouseId, month, year);
      setCalendar(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch leave calendar';
      setError(errorMessage);
      setCalendar([]);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId, month, year]);

  useEffect(() => {
    fetchCalendar();
  }, [fetchCalendar]);

  return { calendar, isLoading, error, refetch: fetchCalendar };
}

interface UseTodayOnLeaveReturn {
  onLeave: TodayOnLeave[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching employees on leave today
 */
export function useTodayOnLeave(warehouseId?: string): UseTodayOnLeaveReturn {
  const [onLeave, setOnLeave] = useState<TodayOnLeave[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOnLeave = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await leaveService.getTodayOnLeave(warehouseId);
      setOnLeave(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch employees on leave';
      setError(errorMessage);
      setOnLeave([]);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId]);

  useEffect(() => {
    fetchOnLeave();
  }, [fetchOnLeave]);

  return { onLeave, isLoading, error, refetch: fetchOnLeave };
}

// ==================== SCHEDULE HOOKS ====================

interface UseMyScheduleReturn {
  schedules: Schedule[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching current user's schedule
 */
export function useMySchedule(startDate?: string, endDate?: string): UseMyScheduleReturn {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSchedule = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await schedulesService.getMySchedule(startDate, endDate);
      setSchedules(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch schedule';
      setError(errorMessage);
      setSchedules([]);
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchSchedule();
  }, [fetchSchedule]);

  return { schedules, isLoading, error, refetch: fetchSchedule };
}

interface UseSchedulesReturn {
  schedules: Schedule[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  setParams: (params: ScheduleListParams) => void;
}

/**
 * Hook for fetching all schedules (admin)
 */
export function useSchedules(initialParams: ScheduleListParams = {}): UseSchedulesReturn {
  const [params, setParams] = useState<ScheduleListParams>(initialParams);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSchedules = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await schedulesService.list(params);
      setSchedules(response.data);
      setPagination(response.pagination);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch schedules';
      setError(errorMessage);
      setSchedules([]);
    } finally {
      setIsLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchSchedules();
  }, [fetchSchedules]);

  return {
    schedules,
    pagination,
    isLoading,
    error,
    refetch: fetchSchedules,
    setParams,
  };
}

interface UseScheduleActionsReturn {
  createSchedule: (data: CreateScheduleRequest) => Promise<Schedule | null>;
  updateSchedule: (id: string, data: Partial<CreateScheduleRequest>) => Promise<Schedule | null>;
  deleteSchedule: (id: string) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for schedule actions (create, update, delete)
 */
export function useScheduleActions(): UseScheduleActionsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSchedule = useCallback(async (data: CreateScheduleRequest): Promise<Schedule | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await schedulesService.create(data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create schedule';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateSchedule = useCallback(async (id: string, data: Partial<CreateScheduleRequest>): Promise<Schedule | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await schedulesService.update(id, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update schedule';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteSchedule = useCallback(async (id: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await schedulesService.delete(id);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete schedule';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    createSchedule,
    updateSchedule,
    deleteSchedule,
    isLoading,
    error,
  };
}
