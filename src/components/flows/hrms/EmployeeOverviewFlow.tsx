import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { User, Clock, Calendar, Award, TrendingUp, CheckCircle, AlertCircle, XCircle } from "lucide-react";
import { UserRole } from "../../../App";

interface EmployeeOverviewFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
  employeeId: string;
}

interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  startDate: string;
  status: string;
  weeklyHours: number;
  email: string;
  phone: string;
}

interface EmployeeMetrics {
  attendance: number;
  productivity: number;
  overtimeHours: number;
  leaveBalance: {
    annual: number;
    sick: number;
    personal: number;
  };
  recentActivities: Array<{
    date: string;
    type: string;
    description: string;
    status: string;
  }>;
}

const mockEmployee: Employee = {
  id: "EMP001",
  name: "John Smith",
  position: "Senior Picker",
  department: "Warehouse Operations",
  startDate: "2023-03-15",
  status: "active",
  weeklyHours: 40,
  email: "john.smith@a2zpos.com",
  phone: "+1 (555) 123-4567"
};

const mockMetrics: EmployeeMetrics = {
  attendance: 96,
  productivity: 118,
  overtimeHours: 12,
  leaveBalance: {
    annual: 15,
    sick: 4,
    personal: 2
  },
  recentActivities: [
    {
      date: "2024-12-15",
      type: "Leave Request",
      description: "Annual leave request for Dec 23-27",
      status: "pending"
    },
    {
      date: "2024-12-14",
      type: "Timesheet",
      description: "Weekly timesheet submitted",
      status: "approved"
    },
    {
      date: "2024-12-12",
      type: "Schedule Change",
      description: "Requested shift change for Dec 20",
      status: "approved"
    },
    {
      date: "2024-12-10",
      type: "Performance",
      description: "Monthly performance review",
      status: "completed"
    }
  ]
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return <Badge variant="outline" className="text-warning border-warning"><AlertCircle className="w-3 h-3 mr-1" />Pending</Badge>;
    case "approved":
    case "completed":
      return <Badge variant="outline" className="text-success border-success"><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
    case "rejected":
      return <Badge variant="outline" className="text-destructive border-destructive"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
    case "active":
      return <Badge variant="outline" className="text-success border-success">Active</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

export function EmployeeOverviewFlow({ open, onClose, currentRole, employeeId }: EmployeeOverviewFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Employee Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="text-lg font-medium bg-gradient-primary text-primary-foreground">
                {mockEmployee.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <CardTitle className="text-xl">{mockEmployee.name}</CardTitle>
              <CardDescription className="text-base">{mockEmployee.position}</CardDescription>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span>{mockEmployee.department}</span>
                <span>•</span>
                <span>Started {new Date(mockEmployee.startDate).toLocaleDateString()}</span>
                <span>•</span>
                {getStatusBadge(mockEmployee.status)}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Email:</span><br />
              <span className="text-foreground">{mockEmployee.email}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Phone:</span><br />
              <span className="text-foreground">{mockEmployee.phone}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Weekly Hours:</span><br />
              <span className="text-foreground">{mockEmployee.weeklyHours}h</span>
            </div>
            <div>
              <span className="text-muted-foreground">Employee ID:</span><br />
              <span className="text-foreground">{mockEmployee.id}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="w-4 h-4 text-primary" />
              Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium text-primary">{mockMetrics.attendance}%</div>
            <div className="text-sm text-muted-foreground">This month</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="w-4 h-4 text-success" />
              Productivity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium text-success">{mockMetrics.productivity}%</div>
            <div className="text-sm text-muted-foreground">Above target</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="w-4 h-4 text-warning" />
              Overtime
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium text-warning">{mockMetrics.overtimeHours}h</div>
            <div className="text-sm text-muted-foreground">This month</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Award className="w-4 h-4 text-info" />
              Rating
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium text-info">4.8</div>
            <div className="text-sm text-muted-foreground">Performance</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderLeaveBalance = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Leave Balances</CardTitle>
          <CardDescription>Current leave entitlements and usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-3xl font-medium text-primary">{mockMetrics.leaveBalance.annual}</div>
              <div className="text-sm text-muted-foreground mt-1">Annual Leave</div>
              <div className="text-xs text-muted-foreground">days remaining</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-3xl font-medium text-warning">{mockMetrics.leaveBalance.sick}</div>
              <div className="text-sm text-muted-foreground mt-1">Sick Leave</div>
              <div className="text-xs text-muted-foreground">days remaining</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-3xl font-medium text-info">{mockMetrics.leaveBalance.personal}</div>
              <div className="text-sm text-muted-foreground mt-1">Personal Leave</div>
              <div className="text-xs text-muted-foreground">days remaining</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderActivity = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest HR-related activities and requests</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
              {mockMetrics.recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{activity.type}</span>
                      {getStatusBadge(activity.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{activity.description}</p>
                    <span className="text-xs text-muted-foreground">{new Date(activity.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Employee Overview
          </DialogTitle>
          <DialogDescription>
            {currentRole === "fulfillment-staff"
              ? "Your employee profile and performance metrics"
              : `Detailed view of ${mockEmployee.name}'s profile and performance`
            }
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="leave">Leave Balance</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              {renderOverview()}
            </TabsContent>

            <TabsContent value="leave">
              {renderLeaveBalance()}
            </TabsContent>

            <TabsContent value="activity">
              {renderActivity()}
            </TabsContent>
          </Tabs>
        </div>

        {/* {currentRole !== "fulfillment-staff" && (
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              View Schedule
            </Button>
            <Button variant="outline">
              <Clock className="w-4 h-4 mr-2" />
              View Timesheets
            </Button>
            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
              <User className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        )} */}
      </DialogContent>
    </Dialog>
  );
}
