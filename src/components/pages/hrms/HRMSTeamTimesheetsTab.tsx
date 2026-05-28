import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Calendar, ChevronLeft, ChevronRight, CheckCircle, Clock, User, XCircle } from "lucide-react";
import { EmployeeTimesheet, TimesheetChangeRequest } from "./types";
import { navigateWeek } from "./utils";
import { PaginationComponent } from "./PaginationComponent";

interface HRMSTeamTimesheetsTabProps {
  timesheetData: EmployeeTimesheet[];
  selectedWeek: string;
  onWeekChange: (week: string) => void;
  onShowWeekSelector?: () => void;
  onViewEmployee: (employee: EmployeeTimesheet) => void;
  onApproveTimesheet: (employeeName: string) => void;
  onApproveAll: () => void;
  approvedEmployees: Set<string>;
  currentPage: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
  // Timesheet change requests
  timesheetChangeRequests?: TimesheetChangeRequest[];
  onApproveTimesheetRequest?: (request: TimesheetChangeRequest) => void;
  onRejectTimesheetRequest?: (request: TimesheetChangeRequest) => void;
  onApproveAllTimesheetRequests?: () => void;
  timesheetRequestsPage?: number;
  timesheetRequestsPerPage?: number;
  onTimesheetRequestsPageChange?: (page: number) => void;
  onTimesheetRequestsPerPageChange?: (itemsPerPage: number) => void;
  // Approve all dialog
  showApproveAllDialog?: boolean;
  onShowApproveAllDialog?: () => void;
  onCloseApproveAllDialog?: () => void;
}

const getTimesheetStatusBadge = (status: string) => {
  switch (status) {
    case "complete":
      return <Badge variant="outline" className="text-success border-success"><CheckCircle className="w-3 h-3 mr-1" />Complete</Badge>;
    case "incomplete":
      return <Badge variant="outline" className="text-warning border-warning"><Clock className="w-3 h-3 mr-1" />Incomplete</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getDayHours = (hours: string) => {
  const h = parseFloat(hours);
  if (h === 0) {
    return <span className="text-muted-foreground">-</span>;
  }
  if (h > 8) {
    return <span className="text-warning font-medium">{hours}h</span>;
  }
  return <span>{hours}h</span>;
};

const getRequestTypeBadge = (type: string) => {
  switch (type) {
    case "Clock-in Correction":
      return <Badge variant="outline" className="bg-muted">{type}</Badge>;
    case "Clock-out Correction":
      return <Badge variant="outline" className="bg-muted">{type}</Badge>;
    case "Missing Entry":
      return <Badge variant="outline" className="bg-muted">{type}</Badge>;
    default:
      return <Badge variant="outline">{type}</Badge>;
  }
};

export function HRMSTeamTimesheetsTab({
  timesheetData,
  selectedWeek,
  onWeekChange,
  onShowWeekSelector,
  onViewEmployee,
  onApproveTimesheet,
  onApproveAll,
  approvedEmployees,
  currentPage,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  timesheetChangeRequests = [],
  onApproveTimesheetRequest,
  onRejectTimesheetRequest,
  onApproveAllTimesheetRequests,
  timesheetRequestsPage = 1,
  timesheetRequestsPerPage = 10,
  onTimesheetRequestsPageChange,
  onTimesheetRequestsPerPageChange,
  showApproveAllDialog = false,
  onShowApproveAllDialog,
  onCloseApproveAllDialog
}: HRMSTeamTimesheetsTabProps) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTimesheets = timesheetData.slice(startIndex, endIndex);

  const pendingApprovals = timesheetData.filter(
    (e) => e.timesheets.status === "complete" && !approvedEmployees.has(e.name)
  ).length;

  // Filter pending timesheet change requests
  const pendingRequests = timesheetChangeRequests.filter(r => r.status === "pending");
  const requestsStartIndex = (timesheetRequestsPage - 1) * timesheetRequestsPerPage;
  const requestsEndIndex = requestsStartIndex + timesheetRequestsPerPage;
  const paginatedRequests = pendingRequests.slice(requestsStartIndex, requestsEndIndex);

  const totalHoursThisWeek = timesheetData.reduce(
    (sum, e) => sum + parseFloat(e.timesheets.totalHours),
    0
  );

  const totalOvertimeThisWeek = timesheetData.reduce(
    (sum, e) => sum + parseFloat(e.timesheets.overtimeHours),
    0
  );

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <CardTitle>Team Timesheets</CardTitle>
              <CardDescription>Review and approve your team's weekly timesheets</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => onWeekChange(navigateWeek(selectedWeek, 'prev'))}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onShowWeekSelector}
              >
                <Calendar className="w-4 h-4 mr-2" />
                {selectedWeek}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => onWeekChange(navigateWeek(selectedWeek, 'next'))}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted hover:bg-muted">
                  <TableHead className="text-base">Employee</TableHead>
                  <TableHead className="text-base">Mon</TableHead>
                  <TableHead className="text-base">Tue</TableHead>
                  <TableHead className="text-base">Wed</TableHead>
                  <TableHead className="text-base">Thu</TableHead>
                  <TableHead className="text-base">Fri</TableHead>
                  <TableHead className="text-base">Sat</TableHead>
                  <TableHead className="text-base">Sun</TableHead>
                  <TableHead className="text-base">Total</TableHead>
                  <TableHead className="text-base">Overtime</TableHead>
                  {/* <TableHead className="text-base">Status</TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedTimesheets.map((employee) => (
                  <TableRow key={employee.name}>
                    <TableCell className="font-medium">
                      <span
                        className="cursor-pointer text-primary hover:underline"
                        onClick={() => onViewEmployee(employee)}
                      >
                        {employee.name}
                      </span>
                    </TableCell>
                    <TableCell>{getDayHours(employee.timesheets.monday.hours)}</TableCell>
                    <TableCell>{getDayHours(employee.timesheets.tuesday.hours)}</TableCell>
                    <TableCell>{getDayHours(employee.timesheets.wednesday.hours)}</TableCell>
                    <TableCell>{getDayHours(employee.timesheets.thursday.hours)}</TableCell>
                    <TableCell>{getDayHours(employee.timesheets.friday.hours)}</TableCell>
                    <TableCell>{getDayHours(employee.timesheets.saturday.hours)}</TableCell>
                    <TableCell>{getDayHours(employee.timesheets.sunday.hours)}</TableCell>
                    <TableCell className=" font-medium">{employee.timesheets.totalHours}h</TableCell>
                    <TableCell>
                      {parseFloat(employee.timesheets.overtimeHours) > 0 ? (
                        <span className="text-warning font-medium">+{employee.timesheets.overtimeHours}h</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    {/* <TableCell>{getTimesheetStatusBadge(employee.timesheets.status)}</TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <PaginationComponent
            currentPage={currentPage}
            totalItems={timesheetData.length}
            itemsPerPage={itemsPerPage}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </CardContent>
      </Card>

      {/* Pending Timesheet Change Requests */}
      {pendingRequests.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <CardTitle>Pending Timesheet Change Requests</CardTitle>
                </div>
                <CardDescription>Review and approve timesheet correction requests from team members</CardDescription>
              </div>
              {pendingRequests.length >= 1 && onApproveAllTimesheetRequests && (
                <Button
                  onClick={onApproveAllTimesheetRequests}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve All Requests
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {paginatedRequests.map((request) => (
              <div key={request.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{request.employee}</span>
                    {getRequestTypeBadge(request.requestType)}
                    <Badge variant="outline" className="text-warning border-warning">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => onApproveTimesheetRequest?.(request)}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      className="text-destructive border-destructive hover:bg-destructive/10"
                      onClick={() => onRejectTimesheetRequest?.(request)}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Date: <span className="text-foreground font-medium">{request.date}</span></div>
                    <div className="text-sm text-warning">Requested: <span className="font-medium">{request.requestedTime}</span></div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Current: <span className="text-foreground font-medium">{request.currentTime}</span></div>
                  </div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Reason:</span> {request.reason}
                </div>
                <div className="text-sm text-muted-foreground">
                  Submitted: {request.submittedDate}
                </div>
              </div>
            ))}

            {onTimesheetRequestsPageChange && onTimesheetRequestsPerPageChange && (
              <PaginationComponent
                currentPage={timesheetRequestsPage}
                totalItems={pendingRequests.length}
                itemsPerPage={timesheetRequestsPerPage}
                onPageChange={onTimesheetRequestsPageChange}
                onItemsPerPageChange={onTimesheetRequestsPerPageChange}
              />
            )}
          </CardContent>
        </Card>
      )}

      {/* Approve All Confirmation Dialog */}
      <Dialog open={showApproveAllDialog} onOpenChange={(open) => !open && onCloseApproveAllDialog?.()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Approve All Timesheets</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve all {pendingApprovals} pending timesheets for the week of {selectedWeek}?
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <p className="text-sm text-muted-foreground">
              This action will approve timesheets for the following employees:
            </p>
            <ul className="mt-2 text-sm space-y-1">
              {timesheetData
                .filter(e => e.timesheets.status === "complete" && !approvedEmployees.has(e.name))
                .map(e => (
                  <li key={e.name} className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-success" />
                    {e.name} - {e.timesheets.totalHours}h
                  </li>
                ))}
            </ul>
          </div>
          <DialogFooter>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              onClick={() => {
                onApproveAll();
                onCloseApproveAllDialog?.();
              }}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve All
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
