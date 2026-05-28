import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Calendar, ChevronLeft, ChevronRight, Plus, Clock, CheckCircle, XCircle } from "lucide-react";
import { TeamScheduleEntry, ScheduleChangeRequest } from "./types";
import { navigateWeek } from "./utils";
import { PaginationComponent } from "./PaginationComponent";

interface HRMSTeamScheduleTabProps {
  teamSchedule: TeamScheduleEntry[];
  selectedWeek: string;
  onWeekChange: (week: string) => void;
  onShowWeekSelector?: () => void;
  onCreateSchedule: () => void;
  onViewEmployee: (employeeId: string) => void;
  currentPage: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
  // Schedule change requests
  scheduleChangeRequests?: ScheduleChangeRequest[];
  onApproveScheduleRequest?: (request: ScheduleChangeRequest) => void;
  onRejectScheduleRequest?: (request: ScheduleChangeRequest) => void;
  onApproveAllScheduleRequests?: () => void;
  scheduleRequestsPage?: number;
  scheduleRequestsPerPage?: number;
  onScheduleRequestsPageChange?: (page: number) => void;
  onScheduleRequestsPerPageChange?: (itemsPerPage: number) => void;
}

const getScheduleStatusBadge = (status: string) => {
  switch (status) {
    case "scheduled":
      return <Badge variant="outline" className="text-success border-success">Scheduled</Badge>;
    case "leave":
      return <Badge variant="outline" className="text-warning border-warning">On Leave</Badge>;
    case "modified":
      return <Badge variant="outline" className="text-info border-info">Modified</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getDayDisplay = (schedule: string) => {
  if (schedule === "Off" || schedule === "-") {
    return <span className="text-muted-foreground text-xs">Off</span>;
  }
  if (schedule.includes("Leave") || schedule.includes("Sick")) {
    return <span className="text-warning text-xs">{schedule}</span>;
  }
  return <span className="text-xs">{schedule}</span>;
};

const getRequestTypeBadge = (type: string) => {
  switch (type) {
    case "Shift Time Adjustment":
      return <Badge className="bg-orange-100 text-orange-700 border-orange-300">{type}</Badge>;
    case "Shift Extension":
      return <Badge className="bg-blue-100 text-blue-700 border-blue-300">{type}</Badge>;
    case "Weekend Coverage":
      return <Badge className="bg-green-100 text-green-700 border-green-300">{type}</Badge>;
    default:
      return <Badge variant="outline">{type}</Badge>;
  }
};

export function HRMSTeamScheduleTab({
  teamSchedule,
  selectedWeek,
  onWeekChange,
  onShowWeekSelector,
  onCreateSchedule,
  onViewEmployee,
  currentPage,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  scheduleChangeRequests = [],
  onApproveScheduleRequest,
  onRejectScheduleRequest,
  onApproveAllScheduleRequests,
  scheduleRequestsPage = 1,
  scheduleRequestsPerPage = 10,
  onScheduleRequestsPageChange,
  onScheduleRequestsPerPageChange
}: HRMSTeamScheduleTabProps) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedSchedule = teamSchedule.slice(startIndex, endIndex);

  // Filter pending schedule change requests
  const pendingRequests = scheduleChangeRequests.filter(r => r.status === "pending");
  const requestsStartIndex = (scheduleRequestsPage - 1) * scheduleRequestsPerPage;
  const requestsEndIndex = requestsStartIndex + scheduleRequestsPerPage;
  const paginatedRequests = pendingRequests.slice(requestsStartIndex, requestsEndIndex);

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <CardTitle>Team Schedule</CardTitle>
              <CardDescription>View and manage your team's weekly schedules</CardDescription>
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
              <Button
                onClick={onCreateSchedule}
                className="bg-gradient-primary hover:opacity-90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Schedule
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
                  <TableHead className="text-center text-base">Mon</TableHead>
                  <TableHead className="text-center text-base">Tue</TableHead>
                  <TableHead className="text-center text-base">Wed</TableHead>
                  <TableHead className="text-center text-base">Thu</TableHead>
                  <TableHead className="text-center text-base">Fri</TableHead>
                  <TableHead className="text-center text-base">Sat</TableHead>
                  <TableHead className="text-center text-base">Sun</TableHead>
                  {/* <TableHead className="text-center text-base">Status</TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedSchedule.map((employee) => (
                  <TableRow key={employee.name}>
                    <TableCell className="font-medium text-foreground">
                      {employee.name}
                    </TableCell>
                    <TableCell className="text-center">{getDayDisplay(employee.schedule.monday)}</TableCell>
                    <TableCell className="text-center">{getDayDisplay(employee.schedule.tuesday)}</TableCell>
                    <TableCell className="text-center">{getDayDisplay(employee.schedule.wednesday)}</TableCell>
                    <TableCell className="text-center">{getDayDisplay(employee.schedule.thursday)}</TableCell>
                    <TableCell className="text-center">{getDayDisplay(employee.schedule.friday)}</TableCell>
                    <TableCell className="text-center">{getDayDisplay(employee.schedule.saturday)}</TableCell>
                    <TableCell className="text-center">{getDayDisplay(employee.schedule.sunday)}</TableCell>
                    {/* <TableCell className="text-center">{getScheduleStatusBadge(employee.schedule.status)}</TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <PaginationComponent
            currentPage={currentPage}
            totalItems={teamSchedule.length}
            itemsPerPage={itemsPerPage}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </CardContent>
      </Card>

      {/* Pending Schedule Change Requests */}
      {pendingRequests.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Pending Schedule Change Requests</CardTitle>
                <CardDescription>Review and approve schedule change requests from your team</CardDescription>
              </div>
              {pendingRequests.length >= 1 && onApproveAllScheduleRequests && (
                <Button
                  onClick={onApproveAllScheduleRequests}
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
                    <span className="font-medium">{request.employee}</span>
                    {getRequestTypeBadge(request.requestType)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => onApproveScheduleRequest?.(request)}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      className="text-destructive border-destructive hover:bg-destructive/10"
                      onClick={() => onRejectScheduleRequest?.(request)}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Current Schedule:</span>
                    <span className="font-medium">{request.currentShift}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Requested Schedule:</span>
                    <span className="font-medium text-primary">{request.requestedShift}</span>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {request.reason} • Submitted {request.submittedDate}
                </div>
              </div>
            ))}

            {onScheduleRequestsPageChange && onScheduleRequestsPerPageChange && (
              <PaginationComponent
                currentPage={scheduleRequestsPage}
                totalItems={pendingRequests.length}
                itemsPerPage={scheduleRequestsPerPage}
                onPageChange={onScheduleRequestsPageChange}
                onItemsPerPageChange={onScheduleRequestsPerPageChange}
              />
            )}
          </CardContent>
        </Card>
      )}
    </>
  );
}
