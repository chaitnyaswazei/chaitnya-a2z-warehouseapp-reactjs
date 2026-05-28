// HRMS Types - Attendance, Leave, Schedules

// ==================== ATTENDANCE ====================

export interface GPSLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface AttendanceRecord {
  id: string;
  user_id: number;
  user_name?: string;
  check_in_time: string;
  check_out_time?: string;
  check_in_location?: GPSLocation;
  check_out_location?: GPSLocation;
  hours_worked?: number;
  status: 'checked_in' | 'checked_out' | 'absent';
  date: string;
  notes?: string;
}

export interface AttendanceParams {
  start_date?: string;
  end_date?: string;
}

export interface AttendanceSummary {
  total_days: number;
  present_days: number;
  absent_days: number;
  late_days: number;
  total_hours: number;
  average_hours_per_day: number;
}

export interface AttendanceDailyParams {
  date?: string;
  warehouse_id?: string;
  page?: number;
  page_size?: number;
}

export interface AttendanceDailyResponse {
  data: AttendanceRecord[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
}

export interface CurrentAttendanceStatus {
  checked_in_count: number;
  employees: {
    user_id: number;
    user_name: string;
    check_in_time: string;
    hours_so_far: number;
  }[];
}

// ==================== LEAVE ====================

export type LeaveType = 'annual' | 'sick' | 'personal' | 'unpaid';
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface LeaveRequest {
  id: string;
  user_id: number;
  user_name?: string;
  leave_type: LeaveType;
  start_date: string;
  end_date: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  approved_by?: number;
  approver_name?: string;
  approved_at?: string;
  rejection_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface SubmitLeaveRequest {
  leave_type: LeaveType;
  start_date: string;
  end_date: string;
  reason: string;
}

export interface LeaveBalance {
  annual: { balance: number; used: number; pending: number };
  sick: { balance: number; used: number; pending: number };
  personal: { balance: number; used: number; pending: number };
}

export interface LeaveListParams {
  status?: LeaveStatus;
  page?: number;
  page_size?: number;
}

export interface LeaveListResponse {
  data: LeaveRequest[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
}

export interface ApproveLeaveRequest {
  notes?: string;
}

export interface RejectLeaveRequest {
  notes: string;
}

export interface LeaveCalendarParams {
  year?: number;
  month?: number;
  warehouse_id?: string;
}

export interface LeaveCalendarDay {
  date: string;
  employees_on_leave: {
    user_id: number;
    user_name: string;
    leave_type: LeaveType;
  }[];
}

// ==================== SCHEDULES ====================

export interface Schedule {
  id: string;
  employee_id: string;
  employee_name?: string;
  date: string;
  start_time: string;
  end_time: string;
  break_duration: number;
  assigned_zone?: string;
  notes?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface ScheduleParams {
  start_date?: string;
  end_date?: string;
}

export interface CreateScheduleRequest {
  employee_id: string;
  date: string;
  start_time: string;
  end_time: string;
  break_duration?: number;
  assigned_zone?: string;
  notes?: string;
}

export interface UpdateScheduleRequest {
  start_time?: string;
  end_time?: string;
  break_duration?: number;
  assigned_zone?: string;
  notes?: string;
}

export interface BulkCreateScheduleRequest {
  schedules: CreateScheduleRequest[];
}

export interface CopyWeekScheduleRequest {
  source_week_start: string;
  target_week_start: string;
  warehouse_id: string;
}

export interface DailyScheduleParams {
  date?: string;
  warehouse_id?: string;
}

export interface WeeklyScheduleParams {
  week_start?: string;
  warehouse_id?: string;
}

export interface ZoneCoverageParams {
  warehouse_id: string;
  date?: string;
}

export interface ZoneCoverage {
  zone: string;
  scheduled_staff: number;
  staff: {
    employee_id: string;
    employee_name: string;
    start_time: string;
    end_time: string;
  }[];
}
