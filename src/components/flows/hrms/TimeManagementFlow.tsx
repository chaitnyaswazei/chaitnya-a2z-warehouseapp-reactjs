import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Clock, Send, CheckCircle, AlertCircle, XCircle, FileText, ClipboardList } from "lucide-react";
import { UserRole } from "../../../App";

interface TimeManagementFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}

interface TimesheetRequest {
  id: string;
  employee: string;
  requestType: string;
  date: string;
  currentTime: string;
  requestedTime: string;
  reason: string;
  status: string;
  submittedDate: string;
  rejectionReason?: string;
}

const mockTimesheetRequests: TimesheetRequest[] = [
  {
    id: "TR001",
    employee: "John Smith",
    requestType: "Clock-in Correction",
    date: "Sep 18, 2025",
    currentTime: "9:15 AM",
    requestedTime: "8:00 AM",
    reason: "System error - badge reader malfunction",
    status: "pending",
    submittedDate: "2025-09-18"
  },
  {
    id: "TR002",
    employee: "Sarah Johnson",
    requestType: "Clock-out Correction",
    date: "Sep 17, 2025",
    currentTime: "4:00 PM",
    requestedTime: "6:30 PM",
    reason: "Forgot to clock out after overtime",
    status: "approved",
    submittedDate: "2025-09-17"
  },
  {
    id: "TR003",
    employee: "Mike Wilson",
    requestType: "Missing Entry",
    date: "Sep 16, 2025",
    currentTime: "Not recorded",
    requestedTime: "8:00 AM - 5:00 PM",
    reason: "Badge was lost, worked full shift",
    status: "rejected",
    submittedDate: "2025-09-16",
    rejectionReason: "No supervisor confirmation for the claimed hours"
  }
];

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

export function TimeManagementFlow({ open, onClose, currentRole }: TimeManagementFlowProps) {
  const [activeTab, setActiveTab] = useState<"view" | "request">(currentRole === "fulfillment-staff" ? "request" : "view");
  const [requestType, setRequestType] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [requestedTime, setRequestedTime] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmitRequest = () => {
    // Handle timesheet request submission
    console.log("Submitting timesheet request:", {
      requestType,
      selectedDate,
      currentTime,
      requestedTime,
      reason
    });
    onClose();
  };

  const handleApproveRequest = (requestId: string) => {
    console.log("Approving request:", requestId);
  };

  const handleRejectRequest = (requestId: string) => {
    console.log("Rejecting request:", requestId);
  };

  const renderRequestForm = () => (
    <div className="p-6 space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
            <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          Submit Timesheet Correction Request
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="request-type" className="text-sm font-medium">
              Request Type <span className="text-red-500">*</span>
            </Label>
            <Select value={requestType} onValueChange={setRequestType}>
              <SelectTrigger>
                <SelectValue placeholder="Select request type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="clock-in-correction">Clock-in Correction</SelectItem>
                <SelectItem value="clock-out-correction">Clock-out Correction</SelectItem>
                <SelectItem value="missing-entry">Missing Entry</SelectItem>
                <SelectItem value="break-adjustment">Break Time Adjustment</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-sm font-medium">
              Date <span className="text-red-500">*</span>
            </Label>
            <Input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="current-time" className="text-sm font-medium">Current Recorded Time</Label>
            <Input
              id="current-time"
              type="time"
              value={currentTime}
              onChange={(e) => setCurrentTime(e.target.value)}
              placeholder="Current time"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="requested-time" className="text-sm font-medium">Correct Time</Label>
            <Input
              id="requested-time"
              type="time"
              value={requestedTime}
              onChange={(e) => setRequestedTime(e.target.value)}
              placeholder="Correct time"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reason" className="text-sm font-medium">
            Reason for Correction <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="reason"
            placeholder="Please provide a reason for your timesheet correction request..."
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
          {currentRole === "fulfillment-staff" ? "My Timesheet Requests" : "Team Timesheet Requests"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {mockTimesheetRequests.map((request) => (
            <div key={request.id} className="p-4 bg-muted/30 border border-border/60 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">{request.requestType}</Badge>
                    {getStatusBadge(request.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Date:</span> {request.date}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Current:</span> {request.currentTime}
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">Requested:</span> {request.requestedTime}
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">Reason:</span> {request.reason}
                  </div>

                  {request.status === "rejected" && request.rejectionReason && (
                    <div className="text-sm p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                      <span className="text-destructive font-medium">Rejection Reason:</span>
                      <p className="text-destructive mt-1">{request.rejectionReason}</p>
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    Submitted: {new Date(request.submittedDate).toLocaleDateString()}
                  </div>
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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <div className="flex items-center justify-between pr-8">
            <div>
              <DialogTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Timesheet Management
              </DialogTitle>
              <DialogDescription>
                {currentRole === "fulfillment-staff"
                  ? "Request timesheet corrections and view your submissions"
                  : "Review and approve team timesheet correction requests"
                }
              </DialogDescription>
            </div>
            {currentRole === "fulfillment-staff" && (
              <div className="flex gap-2">
                <Button
                  variant={activeTab === "request" ? "default" : "outline"}
                  onClick={() => setActiveTab("request")}
                  className={activeTab === "request" ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90" : ""}
                >
                  New Request
                </Button>
                <Button
                  variant={activeTab === "view" ? "default" : "outline"}
                  onClick={() => setActiveTab("view")}
                  className={activeTab === "view" ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90" : ""}
                >
                  My Requests
                </Button>
              </div>
            )}
          </div>
        </DialogHeader>

        <div className="overflow-y-auto flex-1">

          {activeTab === "request" && currentRole === "fulfillment-staff" ? renderRequestForm() : renderRequestList()}
        </div>

        {/* Fixed Footer */}
        {activeTab === "request" && currentRole === "fulfillment-staff" && (
          <div className="flex items-center justify-end px-6 py-4 border-t">
            <Button
              onClick={handleSubmitRequest}
              disabled={!requestType || !selectedDate || !reason}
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
