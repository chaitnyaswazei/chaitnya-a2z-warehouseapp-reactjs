import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  ArrowLeft, 
  TrendingUp,
  TrendingDown,
  Clock,
  Package,
  Users,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Timer,
  Target,
  Activity,
  Calendar,
  MapPin,
  Truck,
  Zap,
  User,
  Building
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface DailyOperationsDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

// Daily operations data
const dailyMetrics = {
  today: {
    totalOperations: 1247,
    completedTasks: 1158,
    activeStaff: 23,
    zonesOperational: 4,
    avgTaskTime: 12.4,
    efficiency: 92.8,
    onTimeDeliveries: 94.5,
    qualityScore: 97.2
  }
};

const hourlyOperationsData = [
  { hour: "06:00", operations: 45, staff: 8, efficiency: 90 },
  { hour: "07:00", operations: 68, staff: 12, efficiency: 94.6 },
  { hour: "08:00", operations: 82, staff: 18, efficiency: 95.3 },
  { hour: "09:00", operations: 94, staff: 20, efficiency: 96.6 },
  { hour: "10:00", operations: 112, staff: 23, efficiency: 97.5 },
  { hour: "11:00", operations: 108, staff: 23, efficiency: 94.0 },
  { hour: "12:00", operations: 58, staff: 15, efficiency: 89.7 },
  { hour: "13:00", operations: 89, staff: 18, efficiency: 91.9 },
  { hour: "14:00", operations: 124, staff: 22, efficiency: 98.3 },
  { hour: "15:00", operations: 118, staff: 21, efficiency: 96.1 },
  { hour: "16:00", operations: 95, staff: 19, efficiency: 93.0 },
  { hour: "17:00", operations: 67, staff: 12, efficiency: 91.1 }
];

const departmentOperations = [
  { department: "Receiving", completed: 156, scheduled: 160, efficiency: 97.5, staff: 6 },
  { department: "Storage", completed: 234, scheduled: 240, efficiency: 97.5, staff: 8 },
  { department: "Picking", completed: 445, scheduled: 470, efficiency: 94.7, staff: 12 },
  { department: "Packing", completed: 398, scheduled: 420, efficiency: 94.8, staff: 9 },
  { department: "Quality Control", completed: 387, scheduled: 400, efficiency: 96.8, staff: 7 },
  { department: "Shipping", completed: 342, scheduled: 350, efficiency: 97.7, staff: 8 }
];

const activeTasksData = [
  { zone: "Zone A", activeTasks: 45, totalTasks: 52, completion: 86.5, priority: "high" },
  { zone: "Zone B", activeTasks: 38, totalTasks: 41, completion: 92.7, priority: "medium" },
  { zone: "Zone C", activeTasks: 29, totalTasks: 35, completion: 82.9, priority: "high" },
  { zone: "Zone D", activeTasks: 22, totalTasks: 28, completion: 78.6, priority: "low" }
];

const staffPerformanceData = [
  { shift: "Morning (6AM-2PM)", staff: 18, efficiency: 94.2, tasksCompleted: 445 },
  { shift: "Afternoon (2PM-10PM)", staff: 15, efficiency: 96.8, tasksCompleted: 389 },
  { shift: "Night (10PM-6AM)", staff: 8, efficiency: 91.5, tasksCompleted: 167 }
];

const criticalAlertsData = [
  { type: "Equipment", message: "Forklift FL-003 requires maintenance", priority: "high", time: "15 min ago" },
  { type: "Inventory", message: "Low stock alert for POS terminals", priority: "medium", time: "32 min ago" },
  { type: "Safety", message: "Safety inspection due in Zone C", priority: "high", time: "1 hour ago" },
  { type: "Quality", message: "Quality check variance detected", priority: "low", time: "2 hours ago" }
];

const COLORS = ['#568EF5', '#4B36BF', '#747ED1', '#8b5cf6', '#a855f7', '#10b981'];

export function DailyOperationsDetailPage({ currentRole, onBack }: DailyOperationsDetailPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [selectedView, setSelectedView] = useState("overview");
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const metrics = dailyMetrics.today;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "Equipment": return Truck;
      case "Inventory": return Package;
      case "Safety": return AlertTriangle;
      case "Quality": return CheckCircle;
      default: return AlertTriangle;
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="flex-1 overflow-auto">
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-border z-10">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onBack}
                className="hover:bg-muted"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h1 className="text-xl font-semibold text-foreground">Daily Operations Overview</h1>
                <p className="text-sm text-muted-foreground">Monitor real-time warehouse operations and performance metrics</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge 
                variant="secondary" 
                className="bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-200 dark:border-green-800"
              >
                Live Data
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">+{(metrics.efficiency - 90).toFixed(1)}%</span>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{metrics.totalOperations.toLocaleString()}</h3>
                <p className="text-sm text-muted-foreground">Total Operations Today</p>
                <div className="text-xs text-green-700">
                  {metrics.completedTasks} completed ({((metrics.completedTasks / metrics.totalOperations) * 100).toFixed(1)}%)
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-transparent dark:bg-blue-950/200 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">Active</span>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{metrics.activeStaff}</h3>
                <p className="text-sm text-muted-foreground">Active Staff Members</p>
                <div className="text-xs text-blue-700">
                  Across {metrics.zonesOperational} operational zones
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  {metrics.avgTaskTime <= 15.0 ? (
                    <>
                      <TrendingDown className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium text-green-600">Good</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-medium text-orange-600">High</span>
                    </>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{metrics.avgTaskTime} min</h3>
                <p className="text-sm text-muted-foreground">Avg Task Time</p>
                <div className={`text-xs ${metrics.avgTaskTime <= 15.0 ? 'text-green-700' : 'text-orange-700'}`}>
                  {metrics.avgTaskTime <= 15.0 ? 'Within target range' : 'Above target (15 min)'}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">Excellent</span>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{metrics.qualityScore}%</h3>
                <p className="text-sm text-muted-foreground">Quality Score</p>
                <div className="text-xs text-green-700">
                  Above 95% target
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Hourly Operations Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Hourly Operations Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hourlyOperationsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="hour" 
                      tick={{ fontSize: 12 }}
                      tickLine={{ stroke: '#e0e0e0' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      tickLine={{ stroke: '#e0e0e0' }}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="operations"
                      stackId="1"
                      stroke="#568EF5"
                      fill="url(#operationsGradient)"
                      name="Operations"
                    />
                    <Area
                      type="monotone"
                      dataKey="staff"
                      stackId="2"
                      stroke="#4B36BF"
                      fill="url(#staffGradient)"
                      name="Active Staff"
                    />
                    <defs>
                      <linearGradient id="operationsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#568EF5" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#568EF5" stopOpacity={0.1}/>
                      </linearGradient>
                      <linearGradient id="staffGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4B36BF" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#4B36BF" stopOpacity={0.05}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Zone Activity Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Zone Activity Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeTasksData.map((zone, index) => (
                  <div key={index} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-muted-foreground" />
                        <h4 className="font-medium text-foreground">{zone.zone}</h4>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={getPriorityColor(zone.priority)}
                      >
                        {zone.priority} priority
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Active Tasks:</span>
                        <span className="font-medium">{zone.activeTasks}/{zone.totalTasks}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] h-2 rounded-full"
                          style={{ width: `${zone.completion}%` }}
                        />
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        {zone.completion.toFixed(1)}% complete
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
