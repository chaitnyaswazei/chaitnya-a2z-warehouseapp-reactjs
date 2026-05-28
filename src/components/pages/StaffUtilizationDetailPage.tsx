import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  ArrowLeft, 
  Users, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  Activity,
  AlertCircle,
  CheckCircle,
  Calendar,
  BarChart3,
  UserCheck,
  Timer
} from "lucide-react";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface StaffUtilizationDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

// Mock data for team utilization
const teamUtilizationData = {
  overview: {
    totalStaff: 32,
    activeStaff: 25,
    utilizationRate: 78,
    averageProductivity: 85,
    trend: "up"
  },
  staffMembers: [
    {
      id: "EMP001",
      name: "Sarah Johnson",
      role: "Picker",
      status: "active",
      currentTask: "Order #ORD-2024-1234",
      productivity: 92,
      hoursWorked: 6.5,
      tasksCompleted: 15,
      zone: "Zone A"
    },
    {
      id: "EMP002",
      name: "Mike Chen",
      role: "Packer",
      status: "active",
      currentTask: "Order #ORD-2024-1235",
      productivity: 88,
      hoursWorked: 7.0,
      tasksCompleted: 12,
      zone: "Zone B"
    },
    {
      id: "EMP003",
      name: "Emma Wilson",
      role: "Checker",
      status: "break",
      currentTask: "On Break",
      productivity: 85,
      hoursWorked: 5.5,
      tasksCompleted: 18,
      zone: "Zone C"
    },
    {
      id: "EMP004",
      name: "David Brown",
      role: "Picker",
      status: "idle",
      currentTask: "Awaiting Assignment",
      productivity: 75,
      hoursWorked: 4.0,
      tasksCompleted: 8,
      zone: "Zone A"
    },
    {
      id: "EMP005",
      name: "Lisa Garcia",
      role: "Supervisor",
      status: "active",
      currentTask: "Team Oversight",
      productivity: 95,
      hoursWorked: 7.5,
      tasksCompleted: 22,
      zone: "All Zones"
    }
  ],
  zoneData: [
    {
      zone: "Zone A",
      staffCount: 8,
      activeStaff: 6,
      utilization: 75,
      avgProductivity: 87
    },
    {
      zone: "Zone B",
      staffCount: 10,
      activeStaff: 8,
      utilization: 80,
      avgProductivity: 85
    },
    {
      zone: "Zone C",
      staffCount: 8,
      activeStaff: 7,
      utilization: 88,
      avgProductivity: 89
    },
    {
      zone: "Zone D",
      staffCount: 6,
      activeStaff: 4,
      utilization: 67,
      avgProductivity: 82
    }
  ],
  timeData: [
    { time: "8:00", utilization: 95 },
    { time: "9:00", utilization: 98 },
    { time: "10:00", utilization: 85 },
    { time: "11:00", utilization: 92 },
    { time: "12:00", utilization: 65 },
    { time: "13:00", utilization: 70 },
    { time: "14:00", utilization: 88 },
    { time: "15:00", utilization: 82 },
    { time: "16:00", utilization: 78 }
  ]
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
    case "break":
      return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
    case "idle":
      return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
    default:
      return "bg-muted text-foreground border-border";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "active":
      return <CheckCircle className="w-4 h-4" />;
    case "break":
      return <Clock className="w-4 h-4" />;
    case "idle":
      return <AlertCircle className="w-4 h-4" />;
    default:
      return <Activity className="w-4 h-4" />;
  }
};

export function StaffUtilizationDetailPage({ currentRole, onBack }: StaffUtilizationDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const { overview, staffMembers } = teamUtilizationData;

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-muted p-4 sm:p-6 lg:p-8">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Team Utilization Analytics</h1>
              <p className="text-muted-foreground">Monitor workforce productivity and resource allocation</p>
            </div>
          </div>
          <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800">
            Real-time Data
          </Badge>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Team Utilization</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-foreground">{overview.utilizationRate}%</span>
                    <div className="flex items-center gap-1">
                      {overview.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      )}
                      <span className="text-sm text-green-600">+5%</span>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Staff</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-foreground">{overview.activeStaff}</span>
                    <span className="text-sm text-muted-foreground">/ {overview.totalStaff}</span>
                  </div>
                </div>
                <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Productivity</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-foreground">{overview.averageProductivity}%</span>
                    <span className="text-sm text-green-600">+2%</span>
                  </div>
                </div>
                <div className="p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Shift Progress</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-foreground">6.5</span>
                    <span className="text-sm text-muted-foreground">/ 8 hrs</span>
                  </div>
                </div>
                <div className="p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
                  <Timer className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Combined Overview and Staff Details */}
        <div className="space-y-6">
          {/* Overview Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Utilization Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Active Workers</span>
                    <span>{overview.activeStaff} ({Math.round((overview.activeStaff / overview.totalStaff) * 100)}%)</span>
                  </div>
                  <Progress value={(overview.activeStaff / overview.totalStaff) * 100} className="h-2" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>On Break</span>
                    <span>4 (13%)</span>
                  </div>
                  <Progress value={13} className="h-2" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Idle/Available</span>
                    <span>3 (9%)</span>
                  </div>
                  <Progress value={9} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tasks Completed Today</span>
                    <span className="font-semibold">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Task Time</span>
                    <span className="font-semibold">12 mins</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Efficiency Rating</span>
                    <span className="font-semibold text-blue-600">Excellent</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Staff Details Section */}
          <Card>
            <CardHeader>
              <CardTitle>Individual Staff Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {staffMembers.map((staff) => (
                  <div key={staff.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div>
                          <h4 className="font-semibold text-foreground">{staff.name}</h4>
                          <p className="text-sm text-muted-foreground">{staff.role} • {staff.zone}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(staff.status)}>
                        {getStatusIcon(staff.status)}
                        <span className="ml-1 capitalize">{staff.status}</span>
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Current Task</p>
                        <p className="font-medium">{staff.currentTask}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Productivity</p>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{staff.productivity}%</span>
                          <Progress value={staff.productivity} className="h-1 w-16" />
                        </div>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Hours Worked</p>
                        <p className="font-medium">{staff.hoursWorked}h</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Tasks Completed</p>
                        <p className="font-medium">{staff.tasksCompleted}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
