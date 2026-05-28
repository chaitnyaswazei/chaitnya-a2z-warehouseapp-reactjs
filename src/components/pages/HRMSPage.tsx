import { useState, useEffect, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Users, ChevronLeft, ChevronRight, Calendar, CheckCircle, XCircle, FileText, AlertCircle, Clock } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { UserRole } from "../../App";
import { TimesheetManagementFlow } from "../flows/hrms/TimesheetManagementFlow";
import { ScheduleManagementFlow } from "../flows/task/ScheduleManagementFlow";
import { TimeManagementFlow } from "../flows/hrms/TimeManagementFlow";
import { LeaveRequestFlow } from "../flows/hrms/LeaveRequestFlow";
import { EmployeeOverviewFlow } from "../flows/hrms/EmployeeOverviewFlow";
import { CreateSchedulePage } from "./CreateSchedulePage";
import { toast } from "sonner";
import { hrmsService } from "../../services/api";
import { USE_MOCK_DATA } from "../../config/api";

// Import extracted HRMS components
import {
  HRMSAttendanceCard,
  HRMSScheduleTab,
  HRMSTimesheetTab,
  HRMSLeaveRequestsTab,
  HRMSTeamScheduleTab,
  HRMSTeamTimesheetsTab,
  HRMSTeamLeaveRequestsTab,
  useHRMSState,
  mockTimesheetData,
  mockScheduleData,
  mockLeaveRequests,
  navigateWeek
} from "./hrms";
import { Badge } from "../ui/badge";
import { AsyncDataContainer } from "../ui/async-data-container";

// Import HRMS API hooks
import {
  useMyAttendance,
  useAttendanceStatus,
  useAttendanceSummary,
  useAttendanceActions,
  useMyLeaveBalance,
  useMyLeaveRequests,
  useLeaveActions,
  useMySchedule
} from "../../hooks/useHRMS";

interface HRMSPageProps {
  currentRole: UserRole;
  defaultTab?: string;
}

// Helper function to generate week options
const generateWeekOptions = () => {
  const weeks = [];
  const baseDate = new Date(2025, 8, 15); // Sep 15, 2025 (Monday - current week)

  // Generate 9 weeks: previous 4, current, next 4
  for (let i = -4; i <= 4; i++) {
    const weekStart = new Date(baseDate);
    weekStart.setDate(baseDate.getDate() + (i * 7));

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    const startMonth = weekStart.toLocaleString('en-US', { month: 'short' });
    const startDay = weekStart.getDate();
    const endMonth = weekEnd.toLocaleString('en-US', { month: 'short' });
    const endDay = weekEnd.getDate();
    const year = weekStart.getFullYear();

    const label = startMonth === endMonth
      ? `${startMonth} ${startDay} - ${endDay}, ${year}`
      : `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${year}`;

    weeks.push({
      label,
      isCurrent: i === 0,
      offset: i
    });
  }

  return weeks;
};

// Week Selector Dialog Component
const WeekSelectorDialog = ({
  isOpen,
  onClose,
  onSelectWeek,
  currentWeek
}: {
  isOpen: boolean;
  onClose: () => void;
  onSelectWeek: (week: string) => void;
  currentWeek: string;
}) => {
  const weekOptions = generateWeekOptions();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Select Week
          </DialogTitle>
          <DialogDescription>
            Choose a week to view schedule or timesheet data
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-y-auto flex-1 p-6 space-y-2 max-h-[400px]">
          {weekOptions.map((week) => (
            <button
              key={week.label}
              onClick={() => {
                onSelectWeek(week.label);
                onClose();
              }}
              className={`w-full px-4 py-3 text-left rounded-lg border transition-all ${
                currentWeek === week.label
                  ? 'bg-primary text-primary-foreground border-primary'
                  : week.isCurrent
                  ? 'bg-muted border-muted-foreground/20 hover:bg-muted/80'
                  : 'bg-background border-border hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{week.label}</span>
                {week.isCurrent && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary-foreground">
                    Current Week
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export function HRMSPage({ currentRole, defaultTab }: HRMSPageProps) {
  const [showLeaveHistory, setShowLeaveHistory] = useState(false);

  // Compute effective default tab based on role
  const effectiveDefaultTab = defaultTab || (currentRole === "fulfillment-staff" ? "schedule" : "team-schedule");
  const state = useHRMSState(effectiveDefaultTab);

  // API hooks for HRMS data
  const {
    records: attendanceRecords,
    isLoading: isLoadingAttendance,
    error: attendanceError
  } = useMyAttendance();

  const {
    status: attendanceStatus,
    isLoading: isLoadingStatus
  } = useAttendanceStatus();

  const {
    summary: attendanceSummary,
    isLoading: isLoadingSummary
  } = useAttendanceSummary();

  const {
    checkIn: apiCheckIn,
    checkOut: apiCheckOut,
    isLoading: isCheckingInOut
  } = useAttendanceActions();

  const {
    balance: leaveBalance,
    isLoading: isLoadingBalance
  } = useMyLeaveBalance();

  const {
    requests: leaveRequests,
    isLoading: isLoadingLeaveRequests,
    refetch: refetchLeaveRequests
  } = useMyLeaveRequests();

  const {
    submitRequest: submitLeaveRequest,
    cancelRequest: cancelLeaveRequest,
    isLoading: isSubmittingLeave
  } = useLeaveActions();

  const {
    schedules: mySchedules,
    isLoading: isLoadingSchedules
  } = useMySchedule();

  // Combined loading and error states
  const isLoading = isLoadingAttendance || isLoadingStatus || isLoadingBalance || isLoadingSchedules;
  const error = attendanceError ? new Error(attendanceError) : null;

  // Reset tab state when role changes
  useEffect(() => {
    const newDefaultTab = currentRole === "fulfillment-staff" ? "schedule" : "team-schedule";
    state.setActiveTab(newDefaultTab);
  }, [currentRole]);

  // Warehouse User Dashboard
  const renderWarehouseUserDashboard = () => (
    <div className="space-y-6">
      {/* Clock In/Out Card */}
      <HRMSAttendanceCard
        isClockedIn={state.isClockedIn}
        clockInTime={state.clockInTime}
        isCheckingLocation={state.isCheckingLocation}
        currentLocation={state.currentLocation}
        onClockIn={state.handleClockIn}
        onClockOut={state.handleClockOut}
      />

      {/* Main Content Tabs */}
      <Tabs value={state.activeTab} onValueChange={state.setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full md:w-auto m-0">
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="timesheet">Timesheet</TabsTrigger>
          <TabsTrigger value="requests">Leave Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="timesheet" className="space-y-6">
          <HRMSTimesheetTab
            timesheetData={mockTimesheetData}
            selectedWeek={state.personalSelectedWeek}
            onWeekChange={state.setPersonalSelectedWeek}
            onRequestChange={() => state.setActiveFlow("time-management")}
            onShowWeekSelector={() => {
              state.setPersonalWeekSelectorType('timesheet');
              state.setShowPersonalWeekSelector(true);
            }}
          />
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6">
          <HRMSScheduleTab
            scheduleData={mockScheduleData}
            selectedWeek={state.personalSelectedWeek}
            onWeekChange={state.setPersonalSelectedWeek}
            onRequestChange={() => state.setActiveFlow("schedule-management")}
            onShowWeekSelector={() => {
              state.setPersonalWeekSelectorType('schedule');
              state.setShowPersonalWeekSelector(true);
            }}
          />
        </TabsContent>

        <TabsContent value="requests" className="space-y-6">
          <HRMSLeaveRequestsTab
            leaveRequests={mockLeaveRequests}
            statusFilter={state.userLeaveStatusFilter}
            onStatusFilterChange={state.setUserLeaveStatusFilter}
            currentPage={state.leaveRequestsPage}
            itemsPerPage={state.leaveRequestsPerPage}
            onPageChange={state.setLeaveRequestsPage}
            onItemsPerPageChange={state.setLeaveRequestsPerPage}
            onNewRequest={() => state.setActiveFlow("leave-request")}
            openLeaveChat={state.openLeaveChat}
            onToggleLeaveChat={(id) => state.setOpenLeaveChat(state.openLeaveChat === id ? null : id)}
          />
        </TabsContent>
      </Tabs>

      {/* Week Picker Dialog */}
      <WeekSelectorDialog
        isOpen={state.showPersonalWeekSelector}
        onClose={() => state.setShowPersonalWeekSelector(false)}
        onSelectWeek={(week) => {
          state.setPersonalSelectedWeek(week);
          toast.success("Week Changed", {
            description: `Viewing data for week of ${week}`
          });
        }}
        currentWeek={state.personalSelectedWeek}
      />
    </div>
  );

  // Manager Dashboard - Full Implementation
  const renderManagerDashboard = () => (
    <div className="space-y-6">
      {/* Main Content Tabs */}
      <Tabs value={state.activeTab} onValueChange={state.setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full md:w-auto m-0">
          <TabsTrigger value="team-schedule">Team Schedule</TabsTrigger>
          <TabsTrigger value="team-timesheets">Team Timesheets</TabsTrigger>
          <TabsTrigger value="leave-requests">Leave Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="team-schedule" className="space-y-6">
          <HRMSTeamScheduleTab
            teamSchedule={state.teamSchedule}
            selectedWeek={state.teamScheduleWeek}
            onWeekChange={state.setTeamScheduleWeek}
            onShowWeekSelector={() => state.setShowWeekPicker(true)}
            onCreateSchedule={() => state.setShowCreateSchedule(true)}
            onViewEmployee={(employeeId) => {
              state.setSelectedEmployeeId(employeeId);
              state.setActiveFlow("employee-overview");
            }}
            currentPage={state.teamSchedulePage}
            itemsPerPage={state.teamSchedulePerPage}
            onPageChange={state.setTeamSchedulePage}
            onItemsPerPageChange={state.setTeamSchedulePerPage}
            scheduleChangeRequests={state.scheduleChangeRequests}
            onApproveScheduleRequest={(request) => {
              state.setSelectedScheduleRequestForApproval({
                id: request.id,
                employee: request.employee,
                requestType: request.requestType,
                currentShift: request.currentShift,
                requestedShift: request.requestedShift,
                reason: request.reason
              });
              state.setScheduleApprovalDialogOpen(true);
            }}
            onRejectScheduleRequest={(request) => {
              state.setSelectedScheduleRequestForRejection({
                id: request.id,
                employee: request.employee,
                requestType: request.requestType,
                currentShift: request.currentShift,
                requestedShift: request.requestedShift,
                reason: request.reason
              });
              state.setShowScheduleRejectDialog(true);
            }}
            onApproveAllScheduleRequests={() => state.setApproveAllScheduleRequestsDialogOpen(true)}
            scheduleRequestsPage={state.scheduleChangeRequestsPage}
            scheduleRequestsPerPage={state.scheduleChangeRequestsPerPage}
            onScheduleRequestsPageChange={state.setScheduleChangeRequestsPage}
            onScheduleRequestsPerPageChange={state.setScheduleChangeRequestsPerPage}
          />
        </TabsContent>

        <TabsContent value="team-timesheets" className="space-y-6">
          <HRMSTeamTimesheetsTab
            timesheetData={state.timesheetData}
            selectedWeek={state.teamTimesheetWeek}
            onWeekChange={state.setTeamTimesheetWeek}
            onShowWeekSelector={() => state.setShowWeekPicker(true)}
            onViewEmployee={(employee) => {
              state.setSelectedEmployeeForDetailPage({
                name: employee.name,
                position: employee.position,
                timesheets: employee.timesheets
              });
              state.setShowEmployeeTimesheetPage(true);
            }}
            onApproveTimesheet={(employeeName) => {
              const newApproved = new Set(state.approvedEmployees);
              newApproved.add(employeeName);
              state.setApprovedEmployees(newApproved);
              toast.success("Timesheet Approved", {
                description: `${employeeName}'s timesheet has been approved.`
              });
            }}
            onApproveAll={() => {
              const allEmployees = state.timesheetData
                .filter(e => e.timesheets.status === "complete")
                .map(e => e.name);
              state.setApprovedEmployees(new Set(allEmployees));
              toast.success("All Timesheets Approved", {
                description: `${allEmployees.length} timesheets have been approved.`
              });
            }}
            approvedEmployees={state.approvedEmployees}
            currentPage={state.teamTimesheetsPage}
            itemsPerPage={state.teamTimesheetsPerPage}
            onPageChange={state.setTeamTimesheetsPage}
            onItemsPerPageChange={state.setTeamTimesheetsPerPage}
            timesheetChangeRequests={state.timesheetChangeRequests}
            onApproveTimesheetRequest={(request) => {
              state.setSelectedTimesheetRequestForApproval({
                id: request.id,
                employee: request.employee,
                requestType: request.requestType,
                date: request.date,
                currentTime: request.currentTime,
                requestedTime: request.requestedTime,
                reason: request.reason
              });
              state.setTimesheetApprovalDialogOpen(true);
            }}
            onRejectTimesheetRequest={(request) => {
              state.setSelectedTimesheetRequestForRejection({
                id: request.id,
                employee: request.employee,
                requestType: request.requestType,
                date: request.date,
                currentTime: request.currentTime,
                requestedTime: request.requestedTime,
                reason: request.reason
              });
              state.setShowTimesheetRejectDialog(true);
            }}
            onApproveAllTimesheetRequests={() => state.setApproveAllTimesheetRequestsDialogOpen(true)}
            timesheetRequestsPage={state.timesheetChangeRequestsPage}
            timesheetRequestsPerPage={state.timesheetChangeRequestsPerPage}
            onTimesheetRequestsPageChange={state.setTimesheetChangeRequestsPage}
            onTimesheetRequestsPerPageChange={state.setTimesheetChangeRequestsPerPage}
            showApproveAllDialog={state.approveAllTimesheetsDialogOpen}
            onShowApproveAllDialog={() => state.setApproveAllTimesheetsDialogOpen(true)}
            onCloseApproveAllDialog={() => state.setApproveAllTimesheetsDialogOpen(false)}
          />
        </TabsContent>

        <TabsContent value="leave-requests" className="space-y-6">
          <HRMSTeamLeaveRequestsTab
            leaveRequests={state.managerLeaveRequests}
            statusFilter={state.managerLeaveStatusFilter}
            onStatusFilterChange={state.setManagerLeaveStatusFilter}
            currentPage={state.leaveRequestsPage}
            itemsPerPage={state.leaveRequestsPerPage}
            onPageChange={state.setLeaveRequestsPage}
            onItemsPerPageChange={state.setLeaveRequestsPerPage}
            onApprove={(request) => {
              state.setSelectedRequestForApproval({
                id: request.id,
                employee: request.employee || "Employee",
                type: request.type,
                dates: request.dates,
                reason: request.reason
              });
              state.setApprovalDialogOpen(true);
            }}
            onReject={(request) => {
              state.setSelectedLeaveRequestForRejection({
                id: request.id,
                employee: request.employee || "Employee",
                type: request.type,
                dates: request.dates,
                reason: request.reason
              });
              state.setShowLeaveRejectDialog(true);
            }}
            openLeaveChat={state.openLeaveChat}
            onToggleLeaveChat={(id) => state.setOpenLeaveChat(state.openLeaveChat === id ? null : id)}
            onNewRequest={() => state.setActiveFlow("leave-request")}
            currentRole={currentRole}
          />
        </TabsContent>
      </Tabs>

      {/* Week Picker Dialog for Manager */}
      <WeekSelectorDialog
        isOpen={state.showWeekPicker}
        onClose={() => state.setShowWeekPicker(false)}
        onSelectWeek={(week) => {
          state.setTeamScheduleWeek(week);
          state.setTeamTimesheetWeek(week);
          toast.success("Week Changed", {
            description: `Viewing data for week of ${week}`
          });
        }}
        currentWeek={state.teamScheduleWeek}
      />

      {/* Leave Approval Dialog */}
      {state.approvalDialogOpen && state.selectedRequestForApproval && (
        <Dialog open={state.approvalDialogOpen} onOpenChange={state.setApprovalDialogOpen}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Approve Leave Request
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to approve this leave request?
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800 space-y-2">
                <div className="text-sm"><strong>Employee:</strong> {state.selectedRequestForApproval.employee}</div>
                <div className="text-sm"><strong>Type:</strong> {state.selectedRequestForApproval.type}</div>
                <div className="text-sm"><strong>Dates:</strong> {state.selectedRequestForApproval.dates}</div>
                <div className="text-sm"><strong>Reason:</strong> {state.selectedRequestForApproval.reason}</div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                onClick={async () => {
                  if (!USE_MOCK_DATA && state.selectedRequestForApproval) {
                    try {
                      await hrmsService.approveLeave(state.selectedRequestForApproval.id);
                    } catch (error) {
                      console.error("[HRMS] Approve leave error:", error);
                    }
                  }
                  const updatedRequests = state.managerLeaveRequests.map(r =>
                    r.id === state.selectedRequestForApproval?.id
                      ? { ...r, status: "approved" as const, approvedDate: new Date().toLocaleDateString() }
                      : r
                  );
                  state.setManagerLeaveRequests(updatedRequests);
                  state.setApprovalDialogOpen(false);
                  state.setSelectedRequestForApproval(null);
                  toast.success("Leave Request Approved", {
                    description: `${state.selectedRequestForApproval?.employee}'s leave request has been approved.`
                  });
                }}
              >
                Confirm Approval
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Leave Rejection Dialog */}
      {state.showLeaveRejectDialog && state.selectedLeaveRequestForRejection && (
        <Dialog open={state.showLeaveRejectDialog} onOpenChange={state.setShowLeaveRejectDialog}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" />
                Reject Leave Request
              </DialogTitle>
              <DialogDescription>
                Please provide a reason for rejecting this leave request.
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800 space-y-2">
                <div className="text-sm"><strong>Employee:</strong> {state.selectedLeaveRequestForRejection.employee}</div>
                <div className="text-sm"><strong>Type:</strong> {state.selectedLeaveRequestForRejection.type}</div>
                <div className="text-sm"><strong>Dates:</strong> {state.selectedLeaveRequestForRejection.dates}</div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Rejection Reason</label>
                <textarea
                  className="w-full min-h-[100px] p-3 border rounded-lg resize-none bg-background"
                  placeholder="Please provide a reason for rejecting this request..."
                  value={state.leaveRejectionReason}
                  onChange={(e) => state.setLeaveRejectionReason(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                variant="destructive"
                disabled={!state.leaveRejectionReason.trim()}
                onClick={async () => {
                  if (!USE_MOCK_DATA && state.selectedLeaveRequestForRejection) {
                    try {
                      await hrmsService.rejectLeave(state.selectedLeaveRequestForRejection.id, state.leaveRejectionReason);
                    } catch (error) {
                      console.error("[HRMS] Reject leave error:", error);
                    }
                  }
                  const updatedRequests = state.managerLeaveRequests.map(r =>
                    r.id === state.selectedLeaveRequestForRejection?.id
                      ? {
                          ...r,
                          status: "rejected" as const,
                          rejectedDate: new Date().toLocaleDateString(),
                          rejectionReason: state.leaveRejectionReason
                        }
                      : r
                  );
                  state.setManagerLeaveRequests(updatedRequests);
                  state.setShowLeaveRejectDialog(false);
                  state.setSelectedLeaveRequestForRejection(null);
                  state.setLeaveRejectionReason("");
                  toast.success("Leave Request Rejected", {
                    description: `${state.selectedLeaveRequestForRejection?.employee}'s leave request has been rejected.`
                  });
                }}
              >
                Reject Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Schedule Approval Dialog */}
      {state.scheduleApprovalDialogOpen && state.selectedScheduleRequestForApproval && (
        <Dialog open={state.scheduleApprovalDialogOpen} onOpenChange={state.setScheduleApprovalDialogOpen}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Approve Schedule Change
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to approve this schedule change request?
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800 space-y-2">
                <div className="text-sm"><strong>Employee:</strong> {state.selectedScheduleRequestForApproval.employee}</div>
                <div className="text-sm"><strong>Request Type:</strong> {state.selectedScheduleRequestForApproval.requestType}</div>
                <div className="text-sm"><strong>Current Shift:</strong> {state.selectedScheduleRequestForApproval.currentShift}</div>
                <div className="text-sm"><strong>Requested Shift:</strong> {state.selectedScheduleRequestForApproval.requestedShift}</div>
                <div className="text-sm"><strong>Reason:</strong> {state.selectedScheduleRequestForApproval.reason}</div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                onClick={() => {
                  const updatedRequests = state.scheduleChangeRequests.map(r =>
                    r.id === state.selectedScheduleRequestForApproval?.id
                      ? { ...r, status: "approved" as const }
                      : r
                  );
                  state.setScheduleChangeRequests(updatedRequests);
                  state.setScheduleApprovalDialogOpen(false);
                  state.setSelectedScheduleRequestForApproval(null);
                  toast.success("Schedule Change Approved", {
                    description: `${state.selectedScheduleRequestForApproval?.employee}'s schedule change has been approved.`
                  });
                }}
              >
                Confirm Approval
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Schedule Rejection Dialog */}
      {state.showScheduleRejectDialog && state.selectedScheduleRequestForRejection && (
        <Dialog open={state.showScheduleRejectDialog} onOpenChange={state.setShowScheduleRejectDialog}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" />
                Reject Schedule Change
              </DialogTitle>
              <DialogDescription>
                Please provide a reason for rejecting this schedule change request.
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800 space-y-2">
                <div className="text-sm"><strong>Employee:</strong> {state.selectedScheduleRequestForRejection.employee}</div>
                <div className="text-sm"><strong>Request Type:</strong> {state.selectedScheduleRequestForRejection.requestType}</div>
                <div className="text-sm"><strong>Requested Shift:</strong> {state.selectedScheduleRequestForRejection.requestedShift}</div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Rejection Reason</label>
                <textarea
                  className="w-full min-h-[100px] p-3 border rounded-lg resize-none bg-background"
                  placeholder="Please provide a reason for rejecting this request..."
                  value={state.scheduleRejectionReason}
                  onChange={(e) => state.setScheduleRejectionReason(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                variant="destructive"
                disabled={!state.scheduleRejectionReason.trim()}
                onClick={() => {
                  const updatedRequests = state.scheduleChangeRequests.map(r =>
                    r.id === state.selectedScheduleRequestForRejection?.id
                      ? { ...r, status: "rejected" as const }
                      : r
                  );
                  state.setScheduleChangeRequests(updatedRequests);
                  state.setShowScheduleRejectDialog(false);
                  state.setSelectedScheduleRequestForRejection(null);
                  state.setScheduleRejectionReason("");
                  toast.success("Schedule Change Rejected", {
                    description: `${state.selectedScheduleRequestForRejection?.employee}'s schedule change has been rejected.`
                  });
                }}
              >
                Reject Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Timesheet Approval Dialog */}
      {state.timesheetApprovalDialogOpen && state.selectedTimesheetRequestForApproval && (
        <Dialog open={state.timesheetApprovalDialogOpen} onOpenChange={state.setTimesheetApprovalDialogOpen}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Approve Timesheet Change
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to approve this timesheet change request?
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800 space-y-2">
                <div className="text-sm"><strong>Employee:</strong> {state.selectedTimesheetRequestForApproval.employee}</div>
                <div className="text-sm"><strong>Request Type:</strong> {state.selectedTimesheetRequestForApproval.requestType}</div>
                <div className="text-sm"><strong>Date:</strong> {state.selectedTimesheetRequestForApproval.date}</div>
                <div className="text-sm"><strong>Current Time:</strong> {state.selectedTimesheetRequestForApproval.currentTime}</div>
                <div className="text-sm"><strong>Requested Time:</strong> {state.selectedTimesheetRequestForApproval.requestedTime}</div>
                <div className="text-sm"><strong>Reason:</strong> {state.selectedTimesheetRequestForApproval.reason}</div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                onClick={() => {
                  const updatedRequests = state.timesheetChangeRequests.map(r =>
                    r.id === state.selectedTimesheetRequestForApproval?.id
                      ? { ...r, status: "approved" as const }
                      : r
                  );
                  state.setTimesheetChangeRequests(updatedRequests);
                  state.setTimesheetApprovalDialogOpen(false);
                  state.setSelectedTimesheetRequestForApproval(null);
                  toast.success("Timesheet Change Approved", {
                    description: `${state.selectedTimesheetRequestForApproval?.employee}'s timesheet change has been approved.`
                  });
                }}
              >
                Confirm Approval
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Timesheet Rejection Dialog */}
      {state.showTimesheetRejectDialog && state.selectedTimesheetRequestForRejection && (
        <Dialog open={state.showTimesheetRejectDialog} onOpenChange={state.setShowTimesheetRejectDialog}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" />
                Reject Timesheet Change
              </DialogTitle>
              <DialogDescription>
                Please provide a reason for rejecting this timesheet change request.
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800 space-y-2">
                <div className="text-sm"><strong>Employee:</strong> {state.selectedTimesheetRequestForRejection.employee}</div>
                <div className="text-sm"><strong>Request Type:</strong> {state.selectedTimesheetRequestForRejection.requestType}</div>
                <div className="text-sm"><strong>Date:</strong> {state.selectedTimesheetRequestForRejection.date}</div>
                <div className="text-sm"><strong>Requested Time:</strong> {state.selectedTimesheetRequestForRejection.requestedTime}</div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Rejection Reason</label>
                <textarea
                  className="w-full min-h-[100px] p-3 border rounded-lg resize-none bg-background"
                  placeholder="Please provide a reason for rejecting this request..."
                  value={state.timesheetRejectionReason}
                  onChange={(e) => state.setTimesheetRejectionReason(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                variant="destructive"
                disabled={!state.timesheetRejectionReason.trim()}
                onClick={() => {
                  const updatedRequests = state.timesheetChangeRequests.map(r =>
                    r.id === state.selectedTimesheetRequestForRejection?.id
                      ? { ...r, status: "rejected" as const }
                      : r
                  );
                  state.setTimesheetChangeRequests(updatedRequests);
                  state.setShowTimesheetRejectDialog(false);
                  state.setSelectedTimesheetRequestForRejection(null);
                  state.setTimesheetRejectionReason("");
                  toast.success("Timesheet Change Rejected", {
                    description: `${state.selectedTimesheetRequestForRejection?.employee}'s timesheet change has been rejected.`
                  });
                }}
              >
                Reject Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Approve All Schedule Requests Dialog */}
      <Dialog open={state.approveAllScheduleRequestsDialogOpen} onOpenChange={state.setApproveAllScheduleRequestsDialogOpen}>
        <DialogContent className="max-w-md p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Approve All Schedule Requests
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to approve all pending schedule change requests?
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800 space-y-2">
              {state.scheduleChangeRequests.filter(r => r.status === "pending").map((req) => (
                <div key={req.id} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                  <span>{req.employee} - {req.requestType}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              onClick={() => {
                const updatedRequests = state.scheduleChangeRequests.map(r =>
                  r.status === "pending" ? { ...r, status: "approved" as const } : r
                );
                state.setScheduleChangeRequests(updatedRequests);
                state.setApproveAllScheduleRequestsDialogOpen(false);
                toast.success("All Schedule Requests Approved", {
                  description: `${state.scheduleChangeRequests.filter(r => r.status === "pending").length} requests have been approved.`
                });
              }}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve All
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Approve All Timesheet Requests Dialog */}
      <Dialog open={state.approveAllTimesheetRequestsDialogOpen} onOpenChange={state.setApproveAllTimesheetRequestsDialogOpen}>
        <DialogContent className="max-w-md p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Approve All Timesheet Requests
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to approve all pending timesheet change requests?
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800 space-y-2">
              {state.timesheetChangeRequests.filter(r => r.status === "pending").map((req) => (
                <div key={req.id} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                  <span>{req.employee} - {req.requestType}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              onClick={() => {
                const updatedRequests = state.timesheetChangeRequests.map(r =>
                  r.status === "pending" ? { ...r, status: "approved" as const } : r
                );
                state.setTimesheetChangeRequests(updatedRequests);
                state.setApproveAllTimesheetRequestsDialogOpen(false);
                toast.success("All Timesheet Requests Approved", {
                  description: `${state.timesheetChangeRequests.filter(r => r.status === "pending").length} requests have been approved.`
                });
              }}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve All
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );

  // Admin Dashboard - Full Implementation (same as Manager with additional controls)
  const renderAdminDashboard = () => (
    <div className="space-y-6">
      {/* Admin has all Manager capabilities */}
      {renderManagerDashboard()}
    </div>
  );

  // States for employee timesheet page dialogs
  const [showApproveRequestDialog, setShowApproveRequestDialog] = useState(false);
  const [showRejectRequestDialog, setShowRejectRequestDialog] = useState(false);
  const [showApproveAllRequestsDialog, setShowApproveAllRequestsDialog] = useState(false);
  const [selectedRequestForAction, setSelectedRequestForAction] = useState<{
    id: string;
    employee: string;
    requestType: string;
    date: string;
    currentTime: string;
    requestedTime: string;
    reason: string;
  } | null>(null);
  const [rejectRequestReason, setRejectRequestReason] = useState("");

  // Show CreateSchedulePage when creating a new schedule
  if (state.showCreateSchedule) {
    return (
      <CreateSchedulePage
        onBack={() => state.setShowCreateSchedule(false)}
      />
    );
  }

  // Show Employee Timesheet Detail Page
  if (state.showEmployeeTimesheetPage && state.selectedEmployeeForDetailPage) {
    const employee = state.selectedEmployeeForDetailPage;
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
    const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Get pending requests for this employee
    const employeePendingRequests = state.timesheetChangeRequests.filter(
      r => r.employee === employee.name && r.status === "pending"
    );

    // Parse the week string to get dates for each day
    const getWeekDates = (weekStr: string) => {
      const monthMap: { [key: string]: number } = {
        'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
        'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
      };
      const match = weekStr.match(/(\w{3})\s+(\d{1,2})\s*-/);
      if (match) {
        const month = monthMap[match[1]];
        const day = parseInt(match[2]);
        const yearMatch = weekStr.match(/(\d{4})/);
        const year = yearMatch ? parseInt(yearMatch[1]) : new Date().getFullYear();
        const startDate = new Date(year, month, day);

        return days.map((_, index) => {
          const date = new Date(startDate);
          date.setDate(startDate.getDate() + index);
          return `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}/${date.getFullYear()}`;
        });
      }
      return days.map(() => '');
    };

    const weekDates = getWeekDates(state.teamTimesheetWeek);

    return (
      <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {employee.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
                {employee.name}
              </h1>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              state.setShowEmployeeTimesheetPage(false);
              state.setSelectedEmployeeForDetailPage(null);
            }}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Team Timesheets
          </Button>
        </div>

        {/* Timesheet Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Weekly Timesheet</CardTitle>
                <CardDescription>Review timesheet details for this employee</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => state.setTeamTimesheetWeek(navigateWeek(state.teamTimesheetWeek, 'prev'))}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => state.setShowWeekPicker(true)}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  {state.teamTimesheetWeek}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => state.setTeamTimesheetWeek(navigateWeek(state.teamTimesheetWeek, 'next'))}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-muted/30 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Regular Hours</div>
                <div className="text-2xl font-bold">{employee.timesheets.regularHours}h</div>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Overtime Hours</div>
                <div className="text-2xl font-bold text-warning">{employee.timesheets.overtimeHours}h</div>
              </div>
              <div className="bg-muted/30 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Total Hours</div>
                <div className="text-2xl font-bold text-primary">{employee.timesheets.totalHours}h</div>
              </div>
            </div>

            {/* Daily Timesheet Table */}
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted hover:bg-muted">
                    <TableHead className="text-base">Day</TableHead>
                    <TableHead className="text-base">Date</TableHead>
                    <TableHead className="text-base">Clock In</TableHead>
                    <TableHead className="text-base">Clock Out</TableHead>
                    <TableHead className="text-base">Break</TableHead>
                    <TableHead className="text-base">Hours</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {days.map((day, index) => {
                    const dayData = employee.timesheets[day];
                    const hours = parseFloat(dayData.hours);
                    return (
                      <TableRow key={day}>
                        <TableCell className="font-medium">{dayLabels[index]}</TableCell>
                        <TableCell className="text-muted-foreground">{weekDates[index]}</TableCell>
                        <TableCell>{dayData.clockIn}</TableCell>
                        <TableCell>{dayData.clockOut}</TableCell>
                        <TableCell>{dayData.breakTime}</TableCell>
                        <TableCell>
                          {hours === 0 ? (
                            <span className="text-muted-foreground">-</span>
                          ) : hours > 8 ? (
                            <span className="text-warning font-medium">{dayData.hours}h</span>
                          ) : (
                            <span>{dayData.hours}h</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Pending Timesheet Change Requests */}
        {employeePendingRequests.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Pending Timesheet Change Requests
                  </CardTitle>
                  <CardDescription>Review timesheet correction requests from {employee.name}</CardDescription>
                </div>
                {employeePendingRequests.length >= 1 && (
                  <Button
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    onClick={() => setShowApproveAllRequestsDialog(true)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve All Requests
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {employeePendingRequests.map((request) => (
                <div key={request.id} className="border rounded-lg p-4 bg-muted/20">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-muted">{request.requestType}</Badge>
                        <Badge variant="outline" className="text-warning border-warning">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Pending
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                        <div>
                          <span className="text-muted-foreground">Date: </span>
                          <span className="font-medium">{request.date}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Submitted: </span>
                          <span className="font-medium">{request.submittedDate}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Current Time: </span>
                          <span className="font-medium">{request.currentTime}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Requested Time: </span>
                          <span className="font-medium text-primary">{request.requestedTime}</span>
                        </div>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Reason: </span>
                        <span>{request.reason}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                        onClick={() => {
                          setSelectedRequestForAction({
                            id: request.id,
                            employee: request.employee,
                            requestType: request.requestType,
                            date: request.date,
                            currentTime: request.currentTime,
                            requestedTime: request.requestedTime,
                            reason: request.reason
                          });
                          setShowApproveRequestDialog(true);
                        }}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        className="text-destructive border-destructive hover:bg-destructive/10"
                        onClick={() => {
                          setSelectedRequestForAction({
                            id: request.id,
                            employee: request.employee,
                            requestType: request.requestType,
                            date: request.date,
                            currentTime: request.currentTime,
                            requestedTime: request.requestedTime,
                            reason: request.reason
                          });
                          setShowRejectRequestDialog(true);
                        }}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Week Picker Dialog */}
        <WeekSelectorDialog
          isOpen={state.showWeekPicker}
          onClose={() => state.setShowWeekPicker(false)}
          onSelectWeek={(week) => {
            state.setTeamTimesheetWeek(week);
            toast.success("Week Changed", {
              description: `Viewing data for week of ${week}`
            });
          }}
          currentWeek={state.teamTimesheetWeek}
        />

        {/* Approve Request Confirmation Dialog */}
        <Dialog open={showApproveRequestDialog} onOpenChange={setShowApproveRequestDialog}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="px-6 pt-6 pb-4 border-b">
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Approve Timesheet Request
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to approve this timesheet change request?
              </DialogDescription>
            </DialogHeader>
            {selectedRequestForAction && (
              <div className="p-6 space-y-4">
                <div className="bg-success/10 border border-success/20 rounded-lg p-4 space-y-2 text-sm">
                  <div><span className="text-muted-foreground">Type:</span> <span className="font-medium">{selectedRequestForAction.requestType}</span></div>
                  <div><span className="text-muted-foreground">Date:</span> <span className="font-medium">{selectedRequestForAction.date}</span></div>
                  <div><span className="text-muted-foreground">Current Time:</span> <span className="font-medium">{selectedRequestForAction.currentTime}</span></div>
                  <div><span className="text-muted-foreground">Requested Time:</span> <span className="font-medium text-primary">{selectedRequestForAction.requestedTime}</span></div>
                  <div><span className="text-muted-foreground">Reason:</span> <span>{selectedRequestForAction.reason}</span></div>
                </div>
              </div>
            )}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                onClick={() => {
                  if (selectedRequestForAction) {
                    const updatedRequests = state.timesheetChangeRequests.map(r =>
                      r.id === selectedRequestForAction.id
                        ? { ...r, status: "approved" as const }
                        : r
                    );
                    state.setTimesheetChangeRequests(updatedRequests);
                    toast.success("Request Approved", {
                      description: `${selectedRequestForAction.requestType} request has been approved.`
                    });
                  }
                  setShowApproveRequestDialog(false);
                  setSelectedRequestForAction(null);
                }}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirm Approval
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Reject Request Dialog */}
        <Dialog open={showRejectRequestDialog} onOpenChange={setShowRejectRequestDialog}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="px-6 pt-6 pb-4 border-b">
              <DialogTitle className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-destructive" />
                Reject Timesheet Request
              </DialogTitle>
              <DialogDescription>
                Please provide a reason for rejecting this request.
              </DialogDescription>
            </DialogHeader>
            {selectedRequestForAction && (
              <div className="p-6 space-y-4">
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 space-y-2 text-sm">
                  <div><span className="text-muted-foreground">Type:</span> <span className="font-medium">{selectedRequestForAction.requestType}</span></div>
                  <div><span className="text-muted-foreground">Date:</span> <span className="font-medium">{selectedRequestForAction.date}</span></div>
                  <div><span className="text-muted-foreground">Requested Time:</span> <span className="font-medium">{selectedRequestForAction.requestedTime}</span></div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rejection Reason</label>
                  <textarea
                    className="w-full min-h-[100px] p-3 border rounded-lg resize-none bg-background"
                    placeholder="Please provide a reason for rejecting this request..."
                    value={rejectRequestReason}
                    onChange={(e) => setRejectRequestReason(e.target.value)}
                  />
                </div>
              </div>
            )}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                variant="destructive"
                disabled={!rejectRequestReason.trim()}
                onClick={() => {
                  if (selectedRequestForAction) {
                    const updatedRequests = state.timesheetChangeRequests.map(r =>
                      r.id === selectedRequestForAction.id
                        ? { ...r, status: "rejected" as const }
                        : r
                    );
                    state.setTimesheetChangeRequests(updatedRequests);
                    toast.success("Request Rejected", {
                      description: `${selectedRequestForAction.requestType} request has been rejected.`
                    });
                  }
                  setShowRejectRequestDialog(false);
                  setSelectedRequestForAction(null);
                  setRejectRequestReason("");
                }}
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Approve All Requests Dialog */}
        <Dialog open={showApproveAllRequestsDialog} onOpenChange={setShowApproveAllRequestsDialog}>
          <DialogContent className="max-w-md p-0">
            <DialogHeader className="px-6 pt-6 pb-4 border-b">
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Approve All Requests
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to approve all {employeePendingRequests.length} pending requests from {employee.name}?
              </DialogDescription>
            </DialogHeader>
            <div className="p-6">
              <div className="bg-success/10 border border-success/20 rounded-lg p-4 space-y-2">
                {employeePendingRequests.map((req) => (
                  <div key={req.id} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-3 h-3 text-success" />
                    <span>{req.requestType} - {req.date}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                onClick={() => {
                  const requestIds = employeePendingRequests.map(r => r.id);
                  const updatedRequests = state.timesheetChangeRequests.map(r =>
                    requestIds.includes(r.id)
                      ? { ...r, status: "approved" as const }
                      : r
                  );
                  state.setTimesheetChangeRequests(updatedRequests);
                  toast.success("All Requests Approved", {
                    description: `${employeePendingRequests.length} requests have been approved.`
                  });
                  setShowApproveAllRequestsDialog(false);
                }}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve All
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <>
      <AsyncDataContainer isLoading={isLoading}>
      <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div className="space-y-1">
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
                {currentRole === "fulfillment-staff" ? "Personal HRMS" :
                  currentRole === "warehouse-manager" ? "Team HRMS" : "HR Administration"}
              </h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">
                {currentRole === "fulfillment-staff"
                  ? "Manage your timesheet, schedule, and leave requests"
                  : currentRole === "warehouse-manager"
                  ? "Oversee team timesheets, approvals, and workforce management"
                  : "System-wide HR oversight and administration"
                }
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            {(state.activeTab === "requests" || state.activeTab === "leave-requests") && currentRole === "warehouse-manager" && (
              <Button
                variant="outline"
                onClick={() => setShowLeaveHistory(true)}
              >
                <FileText className="w-4 h-4 mr-2" />
                My Leave History
              </Button>
            )}
          </div>
        </div>

        {/* Main Content */}
        {currentRole === "fulfillment-staff" && renderWarehouseUserDashboard()}
        {currentRole === "warehouse-manager" && renderManagerDashboard()}
        {currentRole === "super-admin" && renderAdminDashboard()}
      </div>
      </AsyncDataContainer>

      {/* Flow Dialog Overlays */}
      <TimesheetManagementFlow
        open={state.activeFlow === "timesheet-management"}
        onClose={() => state.setActiveFlow(null)}
        currentRole={currentRole}
      />
      <ScheduleManagementFlow
        open={state.activeFlow === "schedule-management"}
        onClose={() => state.setActiveFlow(null)}
        currentRole={currentRole}
      />
      <TimeManagementFlow
        open={state.activeFlow === "time-management"}
        onClose={() => state.setActiveFlow(null)}
        currentRole={currentRole}
      />
      <LeaveRequestFlow
        open={state.activeFlow === "leave-request"}
        onClose={() => state.setActiveFlow(null)}
        currentRole={currentRole}
      />
      <EmployeeOverviewFlow
        open={state.activeFlow === "employee-overview"}
        currentRole={currentRole}
        employeeId={state.selectedEmployeeId}
        onClose={() => {
          state.setActiveFlow(null);
          state.setSelectedEmployeeId("");
        }}
      />

      {/* My Leave History Dialog */}
      <Dialog open={showLeaveHistory} onOpenChange={setShowLeaveHistory}>
        <DialogContent className="max-w-4xl p-0 max-h-[80vh] flex flex-col">
          <DialogHeader className="px-6 pt-6 pb-4 border-b">
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              My Leave History
            </DialogTitle>
            <DialogDescription>
              Your complete leave request history and current status
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {mockLeaveRequests.map((leave) => (
              <div key={leave.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{leave.type}</span>
                    {leave.status === "pending" && (
                      <Badge variant="outline" className="text-warning border-warning bg-warning/10">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Pending
                      </Badge>
                    )}
                    {leave.status === "approved" && (
                      <Badge variant="outline" className="text-success border-success bg-success/10">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Approved
                      </Badge>
                    )}
                    {leave.status === "rejected" && (
                      <Badge variant="outline" className="text-destructive border-destructive bg-destructive/10">
                        <XCircle className="w-3 h-3 mr-1" />
                        Rejected
                      </Badge>
                    )}
                  </div>
                  {leave.approvedDate && (
                    <span className="text-sm text-success">
                      Approved: {leave.approvedDate}
                    </span>
                  )}
                  {leave.rejectedDate && (
                    <span className="text-sm text-destructive">
                      Rejected: {leave.rejectedDate}
                    </span>
                  )}
                </div>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="text-muted-foreground">Dates: </span>
                    <span className="text-foreground">{leave.dates}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Duration: </span>
                    <span className="text-foreground">{leave.days}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Submitted: </span>
                    <span className="text-foreground">{leave.submittedDate}</span>
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div className="text-sm text-muted-foreground mb-1">Reason:</div>
                  <p className="text-sm text-foreground">{leave.reason}</p>
                </div>
                {leave.rejectionReason && (
                  <div className="pt-2 border-t bg-destructive/5 -mx-4 -mb-4 px-4 pb-4 rounded-b-lg">
                    <div className="text-sm text-destructive font-medium mb-1">Rejection Reason:</div>
                    <p className="text-sm text-foreground">{leave.rejectionReason}</p>
                  </div>
                )}
              </div>
            ))}
            {mockLeaveRequests.length === 0 && (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No leave requests found</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
