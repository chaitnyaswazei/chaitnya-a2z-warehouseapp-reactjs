export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type LeaveType = 'vacation' | 'sick' | 'personal' | 'emergency';
export type ShiftStatus = 'scheduled' | 'modified' | 'off-day' | 'vacation';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  approvedBy?: string;
  submittedAt: string;
}

export interface TimeEntry {
  id: string;
  employeeId: string;
  date: string;
  clockIn: string;
  clockOut?: string;
  breakDuration?: number;
  totalHours?: number;
  overtime?: number;
  status: 'active' | 'completed';
}

export interface ScheduleEntry {
  id: string;
  employeeId: string;
  date: string;
  day: string;
  startTime: string;
  endTime: string;
  location: string;
  status: ShiftStatus;
  totalHours: number;
}
