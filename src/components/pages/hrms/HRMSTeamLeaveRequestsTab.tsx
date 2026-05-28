import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { CheckCircle, XCircle, AlertCircle, Calendar, MessageCircle, ChevronDown, ChevronRight, User, Phone, FileText, UserCheck, Ban, CalendarDays, Plus } from "lucide-react";
import { LeaveRequest } from "./types";
import { PaginationComponent } from "./PaginationComponent";
import { LeaveChatComponent } from "../../flows/support/LeaveChatComponent";
import { UserRole } from "../../../App";

// Format date to MM/DD/YYYY
const formatDate = (dateStr: string): string => {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
};

// Format date range to MM/DD/YYYY-MM/DD/YYYY
const formatDateRange = (dateStr: string): string => {
  if (!dateStr) return "—";

  // Try to parse formats like "Oct 23-27, 2025" or "Aug 28, 2025"
  const monthMap: { [key: string]: string } = {
    'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
    'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
    'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
  };

  // Pattern for range: "Oct 23-27, 2025"
  const rangeMatch = dateStr.match(/(\w{3})\s+(\d{1,2})-(\d{1,2}),\s+(\d{4})/);
  if (rangeMatch) {
    const [, month, startDay, endDay, year] = rangeMatch;
    const monthNum = monthMap[month] || '01';
    const start = `${monthNum}/${startDay.padStart(2, '0')}/${year}`;
    const end = `${monthNum}/${endDay.padStart(2, '0')}/${year}`;
    return `${start}-${end}`;
  }

  // Pattern for single date: "Aug 28, 2025"
  const singleMatch = dateStr.match(/(\w{3})\s+(\d{1,2}),\s+(\d{4})/);
  if (singleMatch) {
    const [, month, day, year] = singleMatch;
    const monthNum = monthMap[month] || '01';
    return `${monthNum}/${day.padStart(2, '0')}/${year}`;
  }

  // Return original if no pattern matches
  return dateStr;
};

interface HRMSTeamLeaveRequestsTabProps {
  leaveRequests: LeaveRequest[];
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  currentPage: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
  onApprove: (request: LeaveRequest) => void;
  onReject: (request: LeaveRequest) => void;
  openLeaveChat?: string | null;
  onToggleLeaveChat?: (id: string) => void;
  onNewRequest?: () => void;
  currentRole?: UserRole;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return <Badge variant="outline" className="text-warning border-warning"><AlertCircle className="w-3 h-3 mr-1" />Pending</Badge>;
    case "approved":
      return <Badge variant="outline" className="text-success border-success"><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
    case "rejected":
      return <Badge variant="outline" className="text-destructive border-destructive"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

export function HRMSTeamLeaveRequestsTab({
  leaveRequests,
  statusFilter,
  onStatusFilterChange,
  currentPage,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  onApprove,
  onReject,
  openLeaveChat,
  onToggleLeaveChat,
  onNewRequest,
  currentRole
}: HRMSTeamLeaveRequestsTabProps) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const toggleRowExpansion = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const filteredRequests = leaveRequests
    .filter(request => statusFilter === "all" || request.status === statusFilter)
    .sort((a, b) => new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime());

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedRequests = filteredRequests.slice(startIndex, endIndex);

  const pendingCount = leaveRequests.filter(r => r.status === "pending").length;
  const approvedCount = leaveRequests.filter(r => r.status === "approved").length;
  const rejectedCount = leaveRequests.filter(r => r.status === "rejected").length;

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <CardTitle>Team Leave Requests</CardTitle>
              <CardDescription>Review and approve your team's leave requests</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={statusFilter} onValueChange={(value) => {
                onStatusFilterChange(value);
                onPageChange(1);
              }}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Requests ({leaveRequests.length})</SelectItem>
                  <SelectItem value="pending">Pending ({pendingCount})</SelectItem>
                  <SelectItem value="approved">Approved ({approvedCount})</SelectItem>
                  <SelectItem value="rejected">Rejected ({rejectedCount})</SelectItem>
                </SelectContent>
              </Select>
              {onNewRequest && currentRole === "warehouse-manager" && (
                <Button
                  onClick={onNewRequest}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Request
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-warning mb-1">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Pending</span>
              </div>
              <div className="text-2xl font-bold">{pendingCount}</div>
              <div className="text-xs text-muted-foreground">requests awaiting approval</div>
            </div>
            <div className="bg-success/10 border border-success/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-success mb-1">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Approved</span>
              </div>
              <div className="text-2xl font-bold">{approvedCount}</div>
              <div className="text-xs text-muted-foreground">requests approved</div>
            </div>
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <div className="flex items-center gap-2 text-destructive mb-1">
                <XCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Rejected</span>
              </div>
              <div className="text-2xl font-bold">{rejectedCount}</div>
              <div className="text-xs text-muted-foreground">requests rejected</div>
            </div>
          </div>

          {/* Request List */}
          {paginatedRequests.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">No leave requests found</h3>
              <p className="text-sm text-muted-foreground">
                {statusFilter === "all"
                  ? "There are no leave requests from your team yet."
                  : `No ${statusFilter} leave requests found.`
                }
              </p>
            </div>
          ) : (
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted hover:bg-muted">
                    <TableHead className="text-base w-[200px]">Employee</TableHead>
                    <TableHead className="text-base w-[150px]">Type</TableHead>
                    <TableHead className="text-base whitespace-nowrap">Duration</TableHead>
                    <TableHead className="text-base whitespace-nowrap">Submitted</TableHead>
                    <TableHead className="text-base whitespace-nowrap">Status</TableHead>
                    <TableHead className="text-base whitespace-nowrap">Actions</TableHead>
                    <TableHead className="text-base w-8"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedRequests.map((request) => (
                    <>
                      <TableRow
                        key={request.id}
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => toggleRowExpansion(request.id)}
                      >
                        <TableCell className="font-medium whitespace-nowrap">{request.employee || "Employee"}</TableCell>
                        <TableCell className="whitespace-nowrap">{request.type}</TableCell>
                        <TableCell className="whitespace-nowrap">{request.days}</TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">{formatDate(request.submittedDate)}</TableCell>
                        <TableCell className="whitespace-nowrap">{getStatusBadge(request.status)}</TableCell>
                        <TableCell className="whitespace-nowrap">
                          <div className="flex gap-2">
                            {request.status === "pending" && (
                              <>
                                <Button
                                  size="sm"
                                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onApprove(request);
                                  }}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-destructive border-destructive hover:bg-destructive hover:text-white"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onReject(request);
                                  }}
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </>
                            )}
                            {onToggleLeaveChat && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleLeaveChat(request.id);
                                }}
                              >
                                <MessageCircle className="w-4 h-4 mr-1" />
                                Chat
                              </Button>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="w-10">
                          {expandedRow === request.id ? (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                          )}
                        </TableCell>
                      </TableRow>
                      {expandedRow === request.id && (
                        <TableRow key={`${request.id}-details`}>
                          <TableCell colSpan={7} className="p-0">
                            <div className="bg-gradient-to-r from-primary/5 via-primary/3 to-transparent border-l-4 border-primary p-6">
                              {/* Reason Section */}
                              <div className="mb-6">
                                <div className="flex items-center gap-2 mb-3">
                                  <div className="p-2 rounded-lg bg-primary/10">
                                    <FileText className="w-5 h-5 text-primary" />
                                  </div>
                                  <h4 className="text-base font-semibold">Reason for Leave</h4>
                                </div>
                                <p className="text-base text-foreground leading-relaxed pl-11">
                                  {request.reason}
                                </p>
                              </div>

                              {/* Details Grid */}
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {/* Leave Dates */}
                                <div className="bg-card rounded-xl border p-4 shadow-sm">
                                  <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                      <CalendarDays className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Leave Dates</p>
                                      <p className="text-sm font-semibold mt-0.5">{formatDateRange(request.dates)}</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Approver */}
                                <div className="bg-card rounded-xl border p-4 shadow-sm">
                                  <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-blue-500/10">
                                      <UserCheck className="w-5 h-5 text-blue-500" />
                                    </div>
                                    <div>
                                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Approver</p>
                                      <p className="text-sm font-semibold mt-0.5">{request.approver || "—"}</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Covering Employee */}
                                {request.coveringEmployee && (
                                  <div className="bg-card rounded-xl border p-4 shadow-sm">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-lg bg-purple-500/10">
                                        <User className="w-5 h-5 text-purple-500" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Covering</p>
                                        <p className="text-sm font-semibold mt-0.5">{request.coveringEmployee}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Emergency Contact */}
                                {request.emergencyContact && (
                                  <div className="bg-card rounded-xl border p-4 shadow-sm">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-lg bg-orange-500/10">
                                        <Phone className="w-5 h-5 text-orange-500" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Emergency Contact</p>
                                        <p className="text-sm font-semibold mt-0.5">{request.emergencyContact}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Approved Date */}
                                {request.approvedDate && (
                                  <div className="bg-card rounded-xl border p-4 shadow-sm">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-lg bg-success/10">
                                        <CheckCircle className="w-5 h-5 text-success" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Approved On</p>
                                        <p className="text-sm font-semibold mt-0.5">{formatDate(request.approvedDate)}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Cancelled Date */}
                                {request.cancelledDate && (
                                  <div className="bg-card rounded-xl border p-4 shadow-sm">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-lg bg-destructive/10">
                                        <Ban className="w-5 h-5 text-destructive" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Cancelled On</p>
                                        <p className="text-sm font-semibold mt-0.5">{formatDate(request.cancelledDate)}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Cancelled By */}
                                {request.cancelledBy && (
                                  <div className="bg-card rounded-xl border p-4 shadow-sm">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-lg bg-destructive/10">
                                        <XCircle className="w-5 h-5 text-destructive" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Cancelled By</p>
                                        <p className="text-sm font-semibold mt-0.5">{request.cancelledBy}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Rejected Date */}
                                {request.rejectedDate && (
                                  <div className="bg-card rounded-xl border p-4 shadow-sm">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-lg bg-destructive/10">
                                        <XCircle className="w-5 h-5 text-destructive" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Rejected On</p>
                                        <p className="text-sm font-semibold mt-0.5">{formatDate(request.rejectedDate)}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Rejected By */}
                                {request.rejectedBy && (
                                  <div className="bg-card rounded-xl border p-4 shadow-sm">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-lg bg-destructive/10">
                                        <Ban className="w-5 h-5 text-destructive" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Rejected By</p>
                                        <p className="text-sm font-semibold mt-0.5">{request.rejectedBy}</p>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Cancellation Reason */}
                              {request.cancellationReason && (
                                <div className="mt-4 bg-destructive/5 border border-destructive/20 rounded-xl p-4">
                                  <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-destructive/10">
                                      <AlertCircle className="w-5 h-5 text-destructive" />
                                    </div>
                                    <div>
                                      <p className="text-xs font-medium text-destructive uppercase tracking-wide">Cancellation Reason</p>
                                      <p className="text-sm mt-1 text-foreground">{request.cancellationReason}</p>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Rejection Reason */}
                              {request.rejectionReason && (
                                <div className="mt-4 bg-destructive/5 border border-destructive/20 rounded-xl p-4">
                                  <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-destructive/10">
                                      <XCircle className="w-5 h-5 text-destructive" />
                                    </div>
                                    <div>
                                      <p className="text-xs font-medium text-destructive uppercase tracking-wide">Rejection Reason</p>
                                      <p className="text-sm mt-1 text-foreground">{request.rejectionReason}</p>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Notes */}
                              {request.notes && (
                                <div className="mt-4 bg-muted/50 border rounded-xl p-4">
                                  <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-muted">
                                      <FileText className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Additional Notes</p>
                                      <p className="text-sm mt-1 text-foreground">{request.notes}</p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                      {openLeaveChat === request.id && onToggleLeaveChat && (
                        <TableRow key={`${request.id}-chat`}>
                          <TableCell colSpan={7} className="p-4">
                            <LeaveChatComponent
                              leaveId={request.id}
                              employeeName={request.employee || "Employee"}
                              onClose={() => onToggleLeaveChat("")}
                            />
                          </TableCell>
                        </TableRow>
                      )}
                    </>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          <PaginationComponent
            currentPage={currentPage}
            totalItems={filteredRequests.length}
            itemsPerPage={itemsPerPage}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </CardContent>
      </Card>
    </>
  );
}
