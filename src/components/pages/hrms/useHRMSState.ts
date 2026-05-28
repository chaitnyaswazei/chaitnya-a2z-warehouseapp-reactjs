import { useState } from "react";
import {
  LeaveRequest,
  ScheduleChangeRequest,
  TimesheetChangeRequest,
  EmployeeTimesheet,
  TeamScheduleEntry,
  TimesheetDetailData,
  EditingTime
} from "./types";
import { toast } from "sonner";
import { validateLocationForClockInOut } from "../../../utils/geofencing";
import { hrmsService } from "../../../services/api";
import { USE_MOCK_DATA } from "../../../config/api";

export const useHRMSState = (defaultTab?: string) => {
  // Flow state
  const [activeFlow, setActiveFlow] = useState<string | null>(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>("");

  // Schedule change requests
  const [scheduleChangeRequests, setScheduleChangeRequests] = useState<ScheduleChangeRequest[]>([
    {
      id: "SCR001",
      employee: "John Smith",
      requestType: "Shift Time Adjustment",
      currentShift: "Monday: 8:00 AM - 4:00 PM",
      requestedShift: "Monday: 7:00 AM - 3:00 PM",
      reason: "Medical appointment in afternoon",
      submittedDate: "Sep 15, 2025",
      status: "pending"
    },
    {
      id: "SCR002",
      employee: "Sarah Johnson",
      requestType: "Shift Extension",
      currentShift: "Wednesday: 9:00 AM - 5:00 PM",
      requestedShift: "Wednesday: 9:00 AM - 7:00 PM",
      reason: "Overtime for urgent inventory count",
      submittedDate: "Sep 14, 2025",
      status: "pending"
    },
    {
      id: "SCR003",
      employee: "David Lee",
      requestType: "Weekend Coverage",
      currentShift: "Saturday: Off",
      requestedShift: "Saturday: 6:00 AM - 2:00 PM",
      reason: "Volunteer for weekend overtime",
      submittedDate: "Sep 13, 2025",
      status: "pending"
    }
  ]);

  // Timesheet change requests
  const [timesheetChangeRequests, setTimesheetChangeRequests] = useState<TimesheetChangeRequest[]>([
    {
      id: "TCR001",
      employee: "John Smith",
      requestType: "Clock-in Correction",
      date: "Sep 18, 2025",
      currentTime: "9:15 AM",
      requestedTime: "8:00 AM",
      reason: "Badge reader malfunction at entrance",
      submittedDate: "Sep 18, 2025",
      status: "pending"
    },
    {
      id: "TCR002",
      employee: "Sarah Johnson",
      requestType: "Clock-out Correction",
      date: "Sep 17, 2025",
      currentTime: "4:00 PM",
      requestedTime: "6:30 PM",
      reason: "Forgot to clock out after overtime work",
      submittedDate: "Sep 17, 2025",
      status: "pending"
    },
    {
      id: "TCR003",
      employee: "Mike Wilson",
      requestType: "Missing Entry",
      date: "Sep 16, 2025",
      currentTime: "Not recorded",
      requestedTime: "8:00 AM - 5:00 PM",
      reason: "Lost badge, worked full shift with supervisor confirmation",
      submittedDate: "Sep 16, 2025",
      status: "pending"
    }
  ]);

  // Manager leave requests
  const [managerLeaveRequests, setManagerLeaveRequests] = useState<LeaveRequest[]>([
    { id: "LR001", employee: "John Smith", type: "Annual Leave", dates: "Oct 23-27, 2025", days: "5 days", status: "pending" as const, submittedDate: "Sep 10, 2025", reason: "Holiday vacation with family" },
    { id: "LR004", employee: "Sarah Johnson", type: "Personal Leave", dates: "Oct 28, 2025", days: "1 day", status: "pending" as const, submittedDate: "Sep 12, 2025", reason: "Personal appointment" },
    { id: "LR005", employee: "Mike Wilson", type: "Sick Leave", dates: "Oct 20-21, 2025", days: "2 days", status: "pending" as const, submittedDate: "Sep 15, 2025", reason: "Medical procedure" },
    { id: "LR006", employee: "Lisa Brown", type: "Annual Leave", dates: "Nov 2-5, 2025", days: "4 days", status: "pending" as const, submittedDate: "Sep 18, 2025", reason: "Extended weekend break" }
  ]);

  // Filter states
  const [leaveStatusFilter, setLeaveStatusFilter] = useState<string>("all");
  const [managerLeaveStatusFilter, setManagerLeaveStatusFilter] = useState<string>("all");
  const [userLeaveStatusFilter, setUserLeaveStatusFilter] = useState<string>("all");

  // Pagination states
  const [leaveRequestsPage, setLeaveRequestsPage] = useState<number>(1);
  const [leaveRequestsPerPage, setLeaveRequestsPerPage] = useState<number>(10);
  const [teamSchedulePage, setTeamSchedulePage] = useState<number>(1);
  const [teamSchedulePerPage, setTeamSchedulePerPage] = useState<number>(10);
  const [teamTimesheetsPage, setTeamTimesheetsPage] = useState<number>(1);
  const [teamTimesheetsPerPage, setTeamTimesheetsPerPage] = useState<number>(10);
  const [weeklySchedulePage, setWeeklySchedulePage] = useState<number>(1);
  const [weeklySchedulePerPage, setWeeklySchedulePerPage] = useState<number>(5);
  const [scheduleChangeRequestsPage, setScheduleChangeRequestsPage] = useState<number>(1);
  const [scheduleChangeRequestsPerPage, setScheduleChangeRequestsPerPage] = useState<number>(10);
  const [timesheetChangeRequestsPage, setTimesheetChangeRequestsPage] = useState<number>(1);
  const [timesheetChangeRequestsPerPage, setTimesheetChangeRequestsPerPage] = useState<number>(10);

  // Week navigation states
  const [teamScheduleWeek, setTeamScheduleWeek] = useState("Sep 15 - Sep 21, 2025");
  const [teamTimesheetWeek, setTeamTimesheetWeek] = useState("Sep 15 - Sep 21, 2025");

  // Rejection dialog states
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectionRequestId, setRejectionRequestId] = useState<string>("");

  // Leave request rejection state
  const [showLeaveRejectDialog, setShowLeaveRejectDialog] = useState(false);
  const [leaveRejectionReason, setLeaveRejectionReason] = useState("");
  const [selectedLeaveRequestForRejection, setSelectedLeaveRequestForRejection] = useState<{
    id: string;
    employee: string;
    type: string;
    dates: string;
    reason: string;
  } | null>(null);

  // Schedule change request rejection state
  const [showScheduleRejectDialog, setShowScheduleRejectDialog] = useState(false);
  const [scheduleRejectionReason, setScheduleRejectionReason] = useState("");
  const [selectedScheduleRequestForRejection, setSelectedScheduleRequestForRejection] = useState<{
    id: string;
    employee: string;
    requestType: string;
    currentShift: string;
    requestedShift: string;
    reason: string;
  } | null>(null);

  // Timesheet detail state
  const [selectedTimesheetDetail, setSelectedTimesheetDetail] = useState<TimesheetDetailData | null>(null);

  // Approval confirmation dialog states
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [selectedRequestForApproval, setSelectedRequestForApproval] = useState<{
    id: string;
    employee: string;
    type: string;
    dates: string;
    reason: string;
  } | null>(null);

  const [scheduleApprovalDialogOpen, setScheduleApprovalDialogOpen] = useState(false);
  const [selectedScheduleRequestForApproval, setSelectedScheduleRequestForApproval] = useState<{
    id: string;
    employee: string;
    requestType: string;
    currentShift: string;
    requestedShift: string;
    reason: string;
  } | null>(null);

  // Timesheet change request states
  const [showTimesheetRejectDialog, setShowTimesheetRejectDialog] = useState(false);
  const [timesheetRejectionReason, setTimesheetRejectionReason] = useState("");
  const [selectedTimesheetRequestForRejection, setSelectedTimesheetRequestForRejection] = useState<{
    id: string;
    employee: string;
    requestType: string;
    date: string;
    currentTime: string;
    requestedTime: string;
    reason: string;
  } | null>(null);

  const [timesheetApprovalDialogOpen, setTimesheetApprovalDialogOpen] = useState(false);
  const [selectedTimesheetRequestForApproval, setSelectedTimesheetRequestForApproval] = useState<{
    id: string;
    employee: string;
    requestType: string;
    date: string;
    currentTime: string;
    requestedTime: string;
    reason: string;
  } | null>(null);

  // Leave history dialog state
  const [showLeaveHistoryDialog, setShowLeaveHistoryDialog] = useState(false);

  // Active tab state
  const [activeTab, setActiveTab] = useState<string>(defaultTab || "schedule");
  const [openLeaveChat, setOpenLeaveChat] = useState<string | null>(null);

  // Timesheet approval states
  const [approveAllTimesheetsDialogOpen, setApproveAllTimesheetsDialogOpen] = useState(false);
  const [timesheetsApproved, setTimesheetsApproved] = useState(false);

  // Approve all requests dialogs
  const [approveAllScheduleRequestsDialogOpen, setApproveAllScheduleRequestsDialogOpen] = useState(false);
  const [approveAllTimesheetRequestsDialogOpen, setApproveAllTimesheetRequestsDialogOpen] = useState(false);

  // Employee timesheet dialog states
  const [showEmployeeTimesheetDialog, setShowEmployeeTimesheetDialog] = useState(false);
  const [selectedEmployeeTimesheet, setSelectedEmployeeTimesheet] = useState<{
    name: string;
    position: string;
    timesheets: EmployeeTimesheet['timesheets'];
  } | null>(null);

  const [showEmployeeTimesheetPage, setShowEmployeeTimesheetPage] = useState(false);
  const [selectedEmployeeForDetailPage, setSelectedEmployeeForDetailPage] = useState<{
    name: string;
    position: string;
    timesheets: EmployeeTimesheet['timesheets'];
  } | null>(null);

  const [employeeDetailWeekOffset, setEmployeeDetailWeekOffset] = useState(0);
  const [approvedEmployees, setApprovedEmployees] = useState<Set<string>>(new Set());

  // Time editing state
  const [editingTime, setEditingTime] = useState<EditingTime | null>(null);
  const [editedTimeValue, setEditedTimeValue] = useState<string>("");
  const [timeEditError, setTimeEditError] = useState<string>("");

  // Timesheet data
  const [timesheetData, setTimesheetData] = useState<EmployeeTimesheet[]>([
    {
      name: "John Smith",
      position: "Picker",
      timesheets: {
        monday: { hours: "8.0", clockIn: "8:00 AM", clockOut: "4:00 PM", breakTime: "30 min", notes: "Completed picking tasks efficiently" },
        tuesday: { hours: "9.5", clockIn: "8:00 AM", clockOut: "5:30 PM", breakTime: "30 min", notes: "Extended shift for urgent orders" },
        wednesday: { hours: "7.5", clockIn: "8:15 AM", clockOut: "4:00 PM", breakTime: "45 min", notes: "Late arrival due to traffic" },
        thursday: { hours: "8.0", clockIn: "8:00 AM", clockOut: "4:00 PM", breakTime: "30 min", notes: "Standard shift" },
        friday: { hours: "7.0", clockIn: "8:00 AM", clockOut: "3:00 PM", breakTime: "30 min", notes: "Early dismissal approved" },
        saturday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        sunday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        overtimeHours: "1.5",
        regularHours: "38.5",
        totalHours: "40.0",
        status: "complete"
      }
    },
    {
      name: "Sarah Johnson",
      position: "Packer",
      timesheets: {
        monday: { hours: "8.0", clockIn: "9:00 AM", clockOut: "5:00 PM", breakTime: "30 min", notes: "Busy packing day, handled well" },
        tuesday: { hours: "8.0", clockIn: "9:00 AM", clockOut: "5:00 PM", breakTime: "30 min", notes: "Met all daily targets" },
        wednesday: { hours: "8.0", clockIn: "9:00 AM", clockOut: "5:00 PM", breakTime: "30 min", notes: "Efficient performance" },
        thursday: { hours: "8.0", clockIn: "9:00 AM", clockOut: "5:00 PM", breakTime: "30 min", notes: "No issues" },
        friday: { hours: "8.0", clockIn: "9:00 AM", clockOut: "5:00 PM", breakTime: "30 min", notes: "Good week overall" },
        saturday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        sunday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        overtimeHours: "0.0",
        regularHours: "40.0",
        totalHours: "40.0",
        status: "complete"
      }
    },
    {
      name: "Mike Wilson",
      position: "Quality Control",
      timesheets: {
        monday: { hours: "8.0", clockIn: "7:00 AM", clockOut: "3:00 PM", breakTime: "30 min", notes: "Quality checks completed" },
        tuesday: { hours: "8.0", clockIn: "7:00 AM", clockOut: "3:00 PM", breakTime: "30 min", notes: "Identified 2 quality issues" },
        wednesday: { hours: "8.0", clockIn: "7:00 AM", clockOut: "3:00 PM", breakTime: "30 min", notes: "Training new QC procedures" },
        thursday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Sick leave" },
        friday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Sick leave" },
        saturday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        sunday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        overtimeHours: "0.0",
        regularHours: "24.0",
        totalHours: "24.0",
        status: "incomplete"
      }
    },
    {
      name: "Lisa Brown",
      position: "Shipper",
      timesheets: {
        monday: { hours: "8.0", clockIn: "10:00 AM", clockOut: "6:00 PM", breakTime: "30 min", notes: "Heavy shipping volume" },
        tuesday: { hours: "8.0", clockIn: "10:00 AM", clockOut: "6:00 PM", breakTime: "30 min", notes: "All shipments on time" },
        wednesday: { hours: "8.0", clockIn: "10:00 AM", clockOut: "6:00 PM", breakTime: "30 min", notes: "Coordinated with drivers" },
        thursday: { hours: "10.0", clockIn: "10:00 AM", clockOut: "8:00 PM", breakTime: "30 min", notes: "Late shipment preparation" },
        friday: { hours: "8.0", clockIn: "10:00 AM", clockOut: "6:00 PM", breakTime: "30 min", notes: "Week completed successfully" },
        saturday: { hours: "5.0", clockIn: "8:00 AM", clockOut: "1:00 PM", breakTime: "30 min", notes: "Weekend coverage shift" },
        sunday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        overtimeHours: "2.0",
        regularHours: "45.0",
        totalHours: "47.0",
        status: "complete"
      }
    },
    {
      name: "David Lee",
      position: "Receiver",
      timesheets: {
        monday: { hours: "8.0", clockIn: "6:00 AM", clockOut: "2:00 PM", breakTime: "30 min", notes: "Large delivery processed" },
        tuesday: { hours: "8.0", clockIn: "6:00 AM", clockOut: "2:00 PM", breakTime: "30 min", notes: "Inventory updated correctly" },
        wednesday: { hours: "9.0", clockIn: "6:00 AM", clockOut: "3:00 PM", breakTime: "30 min", notes: "Extra inventory processing needed" },
        thursday: { hours: "8.0", clockIn: "6:00 AM", clockOut: "2:00 PM", breakTime: "30 min", notes: "All items received" },
        friday: { hours: "8.0", clockIn: "6:00 AM", clockOut: "2:00 PM", breakTime: "30 min", notes: "Weekly targets met" },
        saturday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        sunday: { hours: "0.0", clockIn: "-", clockOut: "-", breakTime: "-", notes: "Day off" },
        overtimeHours: "1.0",
        regularHours: "40.0",
        totalHours: "41.0",
        status: "complete"
      }
    }
  ]);

  // Schedule states
  const [showCreateSchedule, setShowCreateSchedule] = useState(false);
  const [newScheduleWeek, setNewScheduleWeek] = useState("Sep 23 - Sep 29, 2025");
  const [nextWeekSchedules, setNextWeekSchedules] = useState<{[key: string]: TeamScheduleEntry}>({});
  const [showWeekPicker, setShowWeekPicker] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState("Sep 15 - Sep 21, 2025");
  const [currentWeekData, setCurrentWeekData] = useState("current");
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedEmployees, setSelectedEmployees] = useState<Set<string>>(new Set());

  // Week selector for personal Schedule/Timesheet tabs
  const [showPersonalWeekSelector, setShowPersonalWeekSelector] = useState(false);
  const [personalWeekSelectorType, setPersonalWeekSelectorType] = useState<'schedule' | 'timesheet'>('schedule');
  const [personalSelectedWeek, setPersonalSelectedWeek] = useState("Sep 15 - Sep 21, 2025");

  // Team schedule data
  const [teamSchedule, setTeamSchedule] = useState<TeamScheduleEntry[]>([
    {
      name: "John Smith",
      position: "Picker",
      schedule: {
        monday: "8:00 AM - 4:00 PM",
        tuesday: "8:00 AM - 4:00 PM",
        wednesday: "8:00 AM - 4:00 PM",
        thursday: "8:00 AM - 4:00 PM",
        friday: "8:00 AM - 3:00 PM",
        saturday: "Off",
        sunday: "Off",
        status: "scheduled"
      }
    },
    {
      name: "Sarah Johnson",
      position: "Packer",
      schedule: {
        monday: "9:00 AM - 5:00 PM",
        tuesday: "9:00 AM - 5:00 PM",
        wednesday: "9:00 AM - 5:00 PM",
        thursday: "9:00 AM - 5:00 PM",
        friday: "9:00 AM - 5:00 PM",
        saturday: "Off",
        sunday: "Off",
        status: "scheduled"
      }
    },
    {
      name: "Mike Wilson",
      position: "Quality Control",
      schedule: {
        monday: "7:00 AM - 3:00 PM",
        tuesday: "7:00 AM - 3:00 PM",
        wednesday: "7:00 AM - 3:00 PM",
        thursday: "Sick Leave",
        friday: "Sick Leave",
        saturday: "Off",
        sunday: "Off",
        status: "leave"
      }
    },
    {
      name: "Lisa Brown",
      position: "Shipper",
      schedule: {
        monday: "10:00 AM - 6:00 PM",
        tuesday: "10:00 AM - 6:00 PM",
        wednesday: "10:00 AM - 6:00 PM",
        thursday: "10:00 AM - 6:00 PM",
        friday: "10:00 AM - 6:00 PM",
        saturday: "8:00 AM - 2:00 PM",
        sunday: "Off",
        status: "scheduled"
      }
    },
    {
      name: "David Lee",
      position: "Receiver",
      schedule: {
        monday: "6:00 AM - 2:00 PM",
        tuesday: "6:00 AM - 2:00 PM",
        wednesday: "6:00 AM - 2:00 PM",
        thursday: "6:00 AM - 2:00 PM",
        friday: "6:00 AM - 2:00 PM",
        saturday: "Off",
        sunday: "Off",
        status: "scheduled"
      }
    }
  ]);

  // Clock In/Out state
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [isCheckingLocation, setIsCheckingLocation] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Clock In Handler with Geofencing
  const handleClockIn = async () => {
    setIsCheckingLocation(true);

    try {
      const validation = await validateLocationForClockInOut();

      if (validation.isValid) {
        // Call API for check-in if not using mock data
        if (!USE_MOCK_DATA) {
          try {
            await hrmsService.checkIn({
              latitude: validation.location?.latitude,
              longitude: validation.location?.longitude,
            });
          } catch (apiError) {
            console.error("[HRMS] Check-in API error:", apiError);
            // Continue with local state update even if API fails in dev
            if (!import.meta.env.DEV) {
              toast.error("Check-in Failed", {
                description: apiError instanceof Error ? apiError.message : "Please try again"
              });
              return;
            }
          }
        }

        const currentTime = new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });

        setIsClockedIn(true);
        setClockInTime(currentTime);

        if (validation.location) {
          setCurrentLocation({
            lat: validation.location.latitude,
            lng: validation.location.longitude
          });
        }

        toast.success("Clocked In Successfully", {
          description: `${validation.message}\nTime: ${currentTime}`
        });
      } else {
        toast.error("Cannot Clock In", {
          description: validation.message
        });
      }
    } catch (error) {
      toast.error("Clock In Failed", {
        description: error instanceof Error ? error.message : "An error occurred"
      });
    } finally {
      setIsCheckingLocation(false);
    }
  };

  // Clock Out Handler with Geofencing
  const handleClockOut = async () => {
    setIsCheckingLocation(true);

    try {
      const validation = await validateLocationForClockInOut();

      if (validation.isValid) {
        // Call API for check-out if not using mock data
        if (!USE_MOCK_DATA) {
          try {
            await hrmsService.checkOut({
              latitude: validation.location?.latitude,
              longitude: validation.location?.longitude,
            });
          } catch (apiError) {
            console.error("[HRMS] Check-out API error:", apiError);
            if (!import.meta.env.DEV) {
              toast.error("Check-out Failed", {
                description: apiError instanceof Error ? apiError.message : "Please try again"
              });
              return;
            }
          }
        }

        const currentTime = new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });

        let workDuration = "N/A";
        if (clockInTime) {
          const clockInDate = new Date(`1/1/2000 ${clockInTime}`);
          const clockOutDate = new Date(`1/1/2000 ${currentTime}`);
          const diffMs = clockOutDate.getTime() - clockInDate.getTime();
          const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
          const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
          workDuration = `${diffHours}h ${diffMinutes}m`;
        }

        setIsClockedIn(false);

        toast.success("Clocked Out Successfully", {
          description: `${validation.message}\nTime: ${currentTime}\nWork Duration: ${workDuration}`
        });

        setClockInTime(null);
        setCurrentLocation(null);
      } else {
        toast.error("Cannot Clock Out", {
          description: validation.message
        });
      }
    } catch (error) {
      toast.error("Clock Out Failed", {
        description: error instanceof Error ? error.message : "An error occurred"
      });
    } finally {
      setIsCheckingLocation(false);
    }
  };

  return {
    // Flow state
    activeFlow,
    setActiveFlow,
    selectedEmployeeId,
    setSelectedEmployeeId,

    // Requests
    scheduleChangeRequests,
    setScheduleChangeRequests,
    timesheetChangeRequests,
    setTimesheetChangeRequests,
    managerLeaveRequests,
    setManagerLeaveRequests,

    // Filters
    leaveStatusFilter,
    setLeaveStatusFilter,
    managerLeaveStatusFilter,
    setManagerLeaveStatusFilter,
    userLeaveStatusFilter,
    setUserLeaveStatusFilter,

    // Pagination
    leaveRequestsPage,
    setLeaveRequestsPage,
    leaveRequestsPerPage,
    setLeaveRequestsPerPage,
    teamSchedulePage,
    setTeamSchedulePage,
    teamSchedulePerPage,
    setTeamSchedulePerPage,
    teamTimesheetsPage,
    setTeamTimesheetsPage,
    teamTimesheetsPerPage,
    setTeamTimesheetsPerPage,
    weeklySchedulePage,
    setWeeklySchedulePage,
    weeklySchedulePerPage,
    setWeeklySchedulePerPage,
    scheduleChangeRequestsPage,
    setScheduleChangeRequestsPage,
    scheduleChangeRequestsPerPage,
    setScheduleChangeRequestsPerPage,
    timesheetChangeRequestsPage,
    setTimesheetChangeRequestsPage,
    timesheetChangeRequestsPerPage,
    setTimesheetChangeRequestsPerPage,

    // Week navigation
    teamScheduleWeek,
    setTeamScheduleWeek,
    teamTimesheetWeek,
    setTeamTimesheetWeek,

    // Rejection dialogs
    showRejectDialog,
    setShowRejectDialog,
    rejectionReason,
    setRejectionReason,
    rejectionRequestId,
    setRejectionRequestId,
    showLeaveRejectDialog,
    setShowLeaveRejectDialog,
    leaveRejectionReason,
    setLeaveRejectionReason,
    selectedLeaveRequestForRejection,
    setSelectedLeaveRequestForRejection,
    showScheduleRejectDialog,
    setShowScheduleRejectDialog,
    scheduleRejectionReason,
    setScheduleRejectionReason,
    selectedScheduleRequestForRejection,
    setSelectedScheduleRequestForRejection,

    // Timesheet detail
    selectedTimesheetDetail,
    setSelectedTimesheetDetail,

    // Approval dialogs
    approvalDialogOpen,
    setApprovalDialogOpen,
    selectedRequestForApproval,
    setSelectedRequestForApproval,
    scheduleApprovalDialogOpen,
    setScheduleApprovalDialogOpen,
    selectedScheduleRequestForApproval,
    setSelectedScheduleRequestForApproval,
    showTimesheetRejectDialog,
    setShowTimesheetRejectDialog,
    timesheetRejectionReason,
    setTimesheetRejectionReason,
    selectedTimesheetRequestForRejection,
    setSelectedTimesheetRequestForRejection,
    timesheetApprovalDialogOpen,
    setTimesheetApprovalDialogOpen,
    selectedTimesheetRequestForApproval,
    setSelectedTimesheetRequestForApproval,

    // Other dialogs
    showLeaveHistoryDialog,
    setShowLeaveHistoryDialog,

    // Active tab and chat
    activeTab,
    setActiveTab,
    openLeaveChat,
    setOpenLeaveChat,

    // Timesheet approval
    approveAllTimesheetsDialogOpen,
    setApproveAllTimesheetsDialogOpen,
    timesheetsApproved,
    setTimesheetsApproved,

    // Approve all requests dialogs
    approveAllScheduleRequestsDialogOpen,
    setApproveAllScheduleRequestsDialogOpen,
    approveAllTimesheetRequestsDialogOpen,
    setApproveAllTimesheetRequestsDialogOpen,

    // Employee timesheet dialogs
    showEmployeeTimesheetDialog,
    setShowEmployeeTimesheetDialog,
    selectedEmployeeTimesheet,
    setSelectedEmployeeTimesheet,
    showEmployeeTimesheetPage,
    setShowEmployeeTimesheetPage,
    selectedEmployeeForDetailPage,
    setSelectedEmployeeForDetailPage,
    employeeDetailWeekOffset,
    setEmployeeDetailWeekOffset,
    approvedEmployees,
    setApprovedEmployees,

    // Time editing
    editingTime,
    setEditingTime,
    editedTimeValue,
    setEditedTimeValue,
    timeEditError,
    setTimeEditError,

    // Timesheet data
    timesheetData,
    setTimesheetData,

    // Schedule states
    showCreateSchedule,
    setShowCreateSchedule,
    newScheduleWeek,
    setNewScheduleWeek,
    nextWeekSchedules,
    setNextWeekSchedules,
    showWeekPicker,
    setShowWeekPicker,
    selectedWeek,
    setSelectedWeek,
    currentWeekData,
    setCurrentWeekData,
    weekOffset,
    setWeekOffset,
    selectedEmployees,
    setSelectedEmployees,

    // Personal week selector
    showPersonalWeekSelector,
    setShowPersonalWeekSelector,
    personalWeekSelectorType,
    setPersonalWeekSelectorType,
    personalSelectedWeek,
    setPersonalSelectedWeek,

    // Team schedule
    teamSchedule,
    setTeamSchedule,

    // Clock In/Out
    isClockedIn,
    setIsClockedIn,
    clockInTime,
    setClockInTime,
    isCheckingLocation,
    setIsCheckingLocation,
    currentLocation,
    setCurrentLocation,
    handleClockIn,
    handleClockOut,
  };
};
