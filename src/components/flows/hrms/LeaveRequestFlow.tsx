import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Calendar, Send, CheckCircle, AlertCircle, XCircle, User, Clock, FileText, ClipboardList, Briefcase } from "lucide-react";
import { useDispatch } from "react-redux";
import { UserRole } from "../../../App";
import { toast } from "sonner";
import { apiSubmitLeave } from "../../../containers/HRMS/actions";
import { USE_MOCK_DATA } from "../../../config/api";

interface LeaveRequestFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}

interface LeaveRequest {
  id: string;
  employee: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: string;
  submittedDate: string;
  balanceRemaining?: number;
}

const mockLeaveRequests: LeaveRequest[] = [
  {
    id: "LR001",
    employee: "John Smith",
    type: "Annual Leave",
    startDate: "2024-12-23",
    endDate: "2024-12-27",
    days: 5,
    reason: "Family vacation during holidays",
    status: "pending",
    submittedDate: "2024-12-10",
    balanceRemaining: 13
  },
  {
    id: "LR002",
    employee: "Sarah Johnson",
    type: "Sick Leave",
    startDate: "2024-12-05",
    endDate: "2024-12-05",
    days: 1,
    reason: "Doctor appointment",
    status: "approved",
    submittedDate: "2024-12-05",
    balanceRemaining: 4
  },
  {
    id: "LR003",
    employee: "Mike Wilson",
    type: "Personal Leave",
    startDate: "2024-11-15",
    endDate: "2024-11-15",
    days: 1,
    reason: "Personal matters",
    status: "approved",
    submittedDate: "2024-11-10",
    balanceRemaining: 7
  }
];

const leaveBalances = {
  annual: 18,
  sick: 5,
  personal: 3
};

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

const getLeaveTypeBadge = (type: string) => {
  switch (type) {
    case "Annual Leave":
      return <Badge variant="outline" className="text-primary border-primary">Annual</Badge>;
    case "Sick Leave":
      return <Badge variant="outline" className="text-warning border-warning">Sick</Badge>;
    case "Personal Leave":
      return <Badge variant="outline" className="text-info border-info">Personal</Badge>;
    default:
      return <Badge variant="outline">{type}</Badge>;
  }
};

export function LeaveRequestFlow({ open, onClose, currentRole }: LeaveRequestFlowProps) {
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const dispatch = useDispatch();

  const calculateDays = () => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays;
    }
    return 0;
  };

  const handleSubmitRequest = () => {
    const days = calculateDays();
    const notifySuccess = () => {
      toast.success("Leave Request Submitted", {
        description: `${leaveType} for ${days} day(s) has been submitted for approval.`,
      });
      onClose();
    };

    if (USE_MOCK_DATA) {
      notifySuccess();
      return;
    }

    dispatch(
      apiSubmitLeave(
        {
          leave_type: leaveType,
          start_date: startDate,
          end_date: endDate || startDate,
          reason,
        },
        (result: unknown) => {
          const envelope = result as { code?: number; message?: string } | null;
          const failed =
            envelope && typeof envelope.code === "number" && envelope.code >= 400;
          if (failed) {
            if (!import.meta.env.DEV) {
              toast.error("Failed to submit leave request", {
                description: envelope?.message || "Please try again",
              });
            }
            return;
          }
          notifySuccess();
        },
      ),
    );
  };

  const handleApproveRequest = (requestId: string) => {
    console.log("Approving leave request:", requestId);
  };

  const handleRejectRequest = (requestId: string) => {
    console.log("Rejecting leave request:", requestId);
  };

  const renderRequestForm = () => (
    <div className="p-6 space-y-6">
      {/* Leave Balance Overview */}
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
            <Briefcase className="h-4 w-4 text-green-600 dark:text-green-400" />
          </div>
          Leave Balance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{leaveBalances.annual}</div>
            <div className="text-sm font-medium text-blue-900 dark:text-blue-100">Annual Leave</div>
            <div className="text-xs text-blue-600 dark:text-blue-400">days remaining</div>
          </div>
          <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{leaveBalances.sick}</div>
            <div className="text-sm font-medium text-orange-900 dark:text-orange-100">Sick Leave</div>
            <div className="text-xs text-orange-600 dark:text-orange-400">days remaining</div>
          </div>
          <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{leaveBalances.personal}</div>
            <div className="text-sm font-medium text-purple-900 dark:text-purple-100">Personal Leave</div>
            <div className="text-xs text-purple-600 dark:text-purple-400">days remaining</div>
          </div>
        </div>
      </CardContent>

      {/* Leave Request Form */}
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
            <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          Submit Leave Request
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="leave-type" className="text-sm font-medium">
            Leave Type <span className="text-red-500">*</span>
          </Label>
          <Select value={leaveType} onValueChange={setLeaveType}>
            <SelectTrigger>
              <SelectValue placeholder="Select leave type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Annual Leave">Annual Leave</SelectItem>
              <SelectItem value="Sick Leave">Sick Leave</SelectItem>
              <SelectItem value="Personal Leave">Personal Leave</SelectItem>
              <SelectItem value="Emergency Leave">Emergency Leave</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="start-date" className="text-sm font-medium">
              Start Date <span className="text-red-500">*</span>
            </Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="end-date" className="text-sm font-medium">
              End Date <span className="text-red-500">*</span>
            </Label>
            <Input
              id="end-date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
            />
          </div>
        </div>

        {startDate && endDate && (
          <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-green-700 dark:text-green-300">Total Days Requested:</span>
              <span className="font-bold text-green-600 dark:text-green-400">{calculateDays()} days</span>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="reason" className="text-sm font-medium">
            Reason for Leave <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="reason"
            placeholder="Please provide a reason for your leave request..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            className="resize-none"
          />
        </div>
      </CardContent>
    </div>
  );

  const renderRequestList = () => (
    <div className="p-6 space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg flex items-center justify-center">
            <ClipboardList className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </div>
          {currentRole === "fulfillment-staff" ? "My Leave Requests" : "Team Leave Requests"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockLeaveRequests.map((request) => (
            <div key={request.id} className="p-4 bg-muted/30 border border-border/60 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{request.employee}</span>
                    {getLeaveTypeBadge(request.type)}
                    {getStatusBadge(request.status)}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Dates:</span><br />
                      {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span><br />
                      {request.days} {request.days === 1 ? 'day' : 'days'}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Submitted:</span><br />
                      {new Date(request.submittedDate).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">Reason:</span><br />
                    <span className="text-foreground">{request.reason}</span>
                  </div>

                  {request.balanceRemaining !== undefined && (
                    <div className="text-sm text-muted-foreground">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {request.balanceRemaining} days remaining after this request
                    </div>
                  )}
                </div>

                {currentRole !== "fulfillment-staff" && request.status === "pending" && (
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                      onClick={() => handleApproveRequest(request.id)}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-destructive border-destructive hover:bg-destructive/10"
                      onClick={() => handleRejectRequest(request.id)}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </div>
  );

  const isStaffOrManager = currentRole === "fulfillment-staff" || currentRole === "warehouse-manager";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Leave Management
          </DialogTitle>
          <DialogDescription>
            {isStaffOrManager
              ? "Submit leave requests and view your submissions"
              : "Review and approve team leave requests"
            }
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto flex-1">
          {isStaffOrManager ? renderRequestForm() : renderRequestList()}
        </div>

        {/* Fixed Footer */}
        {isStaffOrManager && (
          <div className="flex items-center justify-end px-6 py-4 border-t">
            <Button
              onClick={handleSubmitRequest}
              disabled={!leaveType || !startDate || !endDate || !reason}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Request
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
