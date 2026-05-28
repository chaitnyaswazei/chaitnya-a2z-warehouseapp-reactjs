// Shared types for HRMS module

export interface LeaveRequest {
  id: string;
  employee: string;
  type: string;
  dates: string;
  days: string;
  status: "pending" | "approved" | "rejected";
  submittedDate: string;
  reason: string;
  approver?: string;
  coveringEmployee?: string;
  emergencyContact?: string;
  notes?: string;
  approvedDate?: string;
  rejectedDate?: string;
  rejectedBy?: string;
  rejectionReason?: string;
  cancelledDate?: string;
  cancelledBy?: string;
  cancellationReason?: string;
}

export interface ScheduleChangeRequest {
  id: string;
  employee: string;
  requestType: string;
  currentShift: string;
  requestedShift: string;
  reason: string;
  submittedDate: string;
  status: "pending" | "approved" | "rejected";
}

export interface TimesheetChangeRequest {
  id: string;
  employee: string;
  requestType: string;
  date: string;
  currentTime: string;
  requestedTime: string;
  reason: string;
  submittedDate: string;
  status: "pending" | "approved" | "rejected";
}

export interface WeeklyEntry {
  day: string;
  date: string;
  clockIn: string;
  clockOut: string;
  breakTime: string;
  totalHours: string;
  status: string;
  overtime: string;
}

export interface TimesheetData {
  currentWeek: {
    totalHours: number;
    targetHours: number;
    overtimeHours: number;
    weeklyEntries: WeeklyEntry[];
  };
  thisMonth: {
    totalHours: number;
    targetHours: number;
    overtimeHours: number;
  };
}

export interface ScheduleEntry {
  day: string;
  date: string;
  startTime: string;
  endTime: string;
  breakTime: string;
  totalHours: string;
  location: string;
  status: string;
}

export interface ScheduleData {
  thisWeek: ScheduleEntry[];
}

export interface DayTimesheet {
  hours: string;
  clockIn: string;
  clockOut: string;
  breakTime: string;
  notes: string;
}

export interface EmployeeTimesheet {
  name: string;
  position: string;
  timesheets: {
    monday: DayTimesheet;
    tuesday: DayTimesheet;
    wednesday: DayTimesheet;
    thursday: DayTimesheet;
    friday: DayTimesheet;
    saturday: DayTimesheet;
    sunday: DayTimesheet;
    overtimeHours: string;
    regularHours: string;
    totalHours: string;
    status: "complete" | "incomplete";
  };
}

export interface TeamScheduleEntry {
  name: string;
  position: string;
  schedule: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
    status: "scheduled" | "leave" | "modified";
  };
}

export interface TimesheetDetailData {
  employee: string;
  date: string;
  day: string;
  hours: string;
  clockIn: string;
  clockOut: string;
  breakTime: string;
  notes: string;
}

export interface EditingTime {
  employeeName: string;
  day: string;
  field: 'clockIn' | 'clockOut';
  currentValue: string;
}
