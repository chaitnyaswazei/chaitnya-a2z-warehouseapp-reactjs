import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Calendar, Clock, Save, Edit, CheckCircle, AlertCircle, User } from "lucide-react";
import { UserRole } from "../../../App";

interface TimesheetManagementFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}

const mockTimesheetData = {
  employeeId: "EMP001",
  employeeName: "John Smith",
  weekStarting: "Dec 16, 2024",
  entries: [
    { day: "Monday", date: "Dec 16", clockIn: "08:00", clockOut: "16:00", breakTime: "1.0", totalHours: "7.0", status: "submitted" },
    { day: "Tuesday", date: "Dec 17", clockIn: "08:00", clockOut: "16:00", breakTime: "1.0", totalHours: "7.0", status: "submitted" },
    { day: "Wednesday", date: "Dec 18", clockIn: "08:00", clockOut: "16:30", breakTime: "1.0", totalHours: "7.5", status: "submitted" },
    { day: "Thursday", date: "Dec 19", clockIn: "08:00", clockOut: "17:00", breakTime: "1.0", totalHours: "8.0", status: "submitted" },
    { day: "Friday", date: "Dec 20", clockIn: "08:00", clockOut: "15:00", breakTime: "1.0", totalHours: "6.0", status: "submitted" },
    { day: "Saturday", date: "Dec 21", clockIn: "-", clockOut: "-", breakTime: "-", totalHours: "0", status: "off" },
    { day: "Sunday", date: "Dec 22", clockIn: "-", clockOut: "-", breakTime: "-", totalHours: "0", status: "off" }
  ]
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "submitted":
      return <Badge variant="outline" className="text-info border-info"><Clock className="w-3 h-3 mr-1" />Submitted</Badge>;
    case "approved":
      return <Badge variant="outline" className="text-success border-success"><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
    case "pending":
      return <Badge variant="outline" className="text-warning border-warning"><AlertCircle className="w-3 h-3 mr-1" />Pending Review</Badge>;
    case "off":
      return <Badge variant="outline" className="text-muted-foreground">Off Day</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

export function TimesheetManagementFlow({ open, onClose, currentRole }: TimesheetManagementFlowProps) {
  const [editMode, setEditMode] = useState(false);
  const [entries, setEntries] = useState(mockTimesheetData.entries);

  const handleSave = () => {
    // Handle save logic here
    setEditMode(false);
  };

  const handleTimeChange = (dayIndex: number, field: string, value: string) => {
    const newEntries = [...entries];
    newEntries[dayIndex] = { ...newEntries[dayIndex], [field]: value };
    
    // Recalculate total hours if clock times change
    if (field === 'clockIn' || field === 'clockOut' || field === 'breakTime') {
      const clockIn = field === 'clockIn' ? value : newEntries[dayIndex].clockIn;
      const clockOut = field === 'clockOut' ? value : newEntries[dayIndex].clockOut;
      const breakTime = parseFloat(field === 'breakTime' ? value : newEntries[dayIndex].breakTime) || 0;
      
      if (clockIn !== '-' && clockOut !== '-') {
        const start = new Date(`2024-01-01 ${clockIn}`);
        const end = new Date(`2024-01-01 ${clockOut}`);
        const diffHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
        const totalHours = Math.max(0, diffHours - breakTime);
        newEntries[dayIndex].totalHours = totalHours.toFixed(1);
      }
    }
    
    setEntries(newEntries);
  };

  const totalWeeklyHours = entries.reduce((sum, entry) => sum + parseFloat(entry.totalHours), 0);

  const renderEmployeeTimesheet = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                {mockTimesheetData.employeeName}
              </CardTitle>
              <CardDescription>Week starting {mockTimesheetData.weekStarting}</CardDescription>
            </div>
            <div className="flex gap-2">
              {!editMode && currentRole === "fulfillment-staff" && (
                <Button variant="outline" onClick={() => setEditMode(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Times
                </Button>
              )}
              {editMode && (
                <>
                  <Button variant="outline" onClick={() => setEditMode(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-gradient-primary hover:opacity-90" onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-medium">Day</th>
                    <th className="text-center p-3 font-medium">Date</th>
                    <th className="text-center p-3 font-medium">Clock In</th>
                    <th className="text-center p-3 font-medium">Clock Out</th>
                    <th className="text-center p-3 font-medium">Break (hrs)</th>
                    <th className="text-center p-3 font-medium">Total Hours</th>
                    <th className="text-center p-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => (
                    <tr key={entry.day} className="border-b hover:bg-muted/30">
                      <td className="p-3 font-medium">{entry.day}</td>
                      <td className="p-3 text-center text-muted-foreground">{entry.date}</td>
                      <td className="p-3 text-center">
                        {editMode && entry.status !== "off" ? (
                          <Input
                            type="time"
                            value={entry.clockIn}
                            onChange={(e) => handleTimeChange(index, 'clockIn', e.target.value)}
                            className="w-24 mx-auto"
                          />
                        ) : (
                          <span className={entry.clockIn === "-" ? "text-muted-foreground" : ""}>
                            {entry.clockIn}
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center">
                        {editMode && entry.status !== "off" ? (
                          <Input
                            type="time"
                            value={entry.clockOut}
                            onChange={(e) => handleTimeChange(index, 'clockOut', e.target.value)}
                            className="w-24 mx-auto"
                          />
                        ) : (
                          <span className={entry.clockOut === "-" ? "text-muted-foreground" : ""}>
                            {entry.clockOut}
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center">
                        {editMode && entry.status !== "off" ? (
                          <Input
                            type="number"
                            step="0.5"
                            min="0"
                            max="2"
                            value={entry.breakTime}
                            onChange={(e) => handleTimeChange(index, 'breakTime', e.target.value)}
                            className="w-20 mx-auto"
                          />
                        ) : (
                          <span className={entry.breakTime === "-" ? "text-muted-foreground" : ""}>
                            {entry.breakTime}
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center font-medium">{entry.totalHours}h</td>
                      <td className="p-3 text-center">{getStatusBadge(entry.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          <div className="mt-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-medium">Total Weekly Hours</div>
                  <div className="text-sm text-muted-foreground">Target: 40 hours</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-medium text-primary">{totalWeeklyHours.toFixed(1)}h</div>
                <div className="text-sm text-muted-foreground">
                  {totalWeeklyHours > 40 ? `+${(totalWeeklyHours - 40).toFixed(1)}h overtime` : 
                   totalWeeklyHours < 40 ? `${(40 - totalWeeklyHours).toFixed(1)}h under target` : 
                   "On target"}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {currentRole !== "fulfillment-staff" && (
        <Card>
          <CardHeader>
            <CardTitle>Manager Actions</CardTitle>
            <CardDescription>Review and approve this timesheet</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button className="bg-gradient-primary hover:opacity-90">
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve Timesheet
              </Button>
              <Button variant="outline">
                <AlertCircle className="w-4 h-4 mr-2" />
                Request Changes
              </Button>
              <Button variant="outline">
                <Edit className="w-4 h-4 mr-2" />
                Edit & Correct
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Timesheet Management
          </DialogTitle>
          <DialogDescription>
            {currentRole === "fulfillment-staff" 
              ? "View and edit your weekly timesheet"
              : "Review and approve employee timesheets"
            }
          </DialogDescription>
        </DialogHeader>
        
        {renderEmployeeTimesheet()}
      </DialogContent>
    </Dialog>
  );
}
