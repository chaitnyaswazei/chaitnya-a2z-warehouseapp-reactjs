import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  FileText,
  Search, 
  Eye, 
  Play, 
  Pause, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Target, 
  Activity,
  Filter,
  User,
  Package,
  Timer,
  Star,
  AlertTriangle,
  TrendingUp,
  BarChart3
} from "lucide-react";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { UserRole } from "../../../App";

interface Task {
  id: string;
  orderNumber: string;
  merchant: string;
  items: number;
  completed: number;
  status: string;
  priority: string;
  zone: string;
  dueTime: string;
  estimatedTime: string;
  timeElapsed: string;
  pickingType: string;
  assignedAt: string;
  startedAt: string | null;
  completedAt?: string;
  pausedAt?: string;
  accuracy: number | null;
  qualityScore: number | null;
}

interface ViewMyTasksFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
  onStartTask?: (task: Task) => void;
  onContinueTask?: (task: Task) => void;
  onPauseTask?: (task: Task) => void;
  onViewDetails?: (task: Task) => void;
}

export function ViewMyTasksFlow({
  open,
  onOpenChange,
  currentRole,
  onStartTask,
  onContinueTask,
  onPauseTask,
  onViewDetails
}: ViewMyTasksFlowProps) {
  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock data for user's assigned tasks
  const myTasks = [
    {
      id: "PL-001",
      orderNumber: "ORD-2024-156",
      merchant: "TechCorp Solutions",
      items: 15,
      completed: 8,
      status: "in-progress",
      priority: "high",
      zone: "Zone A",
      dueTime: "2:30 PM",
      estimatedTime: "45 min",
      timeElapsed: "32 min",
      pickingType: "Standard",
      assignedAt: "10:15 AM",
      startedAt: "10:30 AM",
      accuracy: null,
      qualityScore: null
    },
    {
      id: "PL-003",
      orderNumber: "ORD-2024-158",
      merchant: "Quick Mart",
      items: 8,
      completed: 0,
      status: "pending",
      priority: "medium",
      zone: "Zone B",
      dueTime: "4:00 PM",
      estimatedTime: "25 min",
      timeElapsed: "0 min",
      pickingType: "Express",
      assignedAt: "11:00 AM",
      startedAt: null,
      accuracy: null,
      qualityScore: null
    },
    {
      id: "PL-007",
      orderNumber: "ORD-2024-162",
      merchant: "Retail Express",
      items: 12,
      completed: 12,
      status: "completed",
      priority: "low",
      zone: "Zone C",
      dueTime: "Completed",
      estimatedTime: "30 min",
      timeElapsed: "28 min",
      pickingType: "Standard",
      assignedAt: "8:30 AM",
      startedAt: "9:00 AM",
      completedAt: "9:28 AM",
      accuracy: 98,
      qualityScore: 96
    },
    {
      id: "PL-009",
      orderNumber: "ORD-2024-164",
      merchant: "Food Haven",
      items: 6,
      completed: 3,
      status: "paused",
      priority: "high",
      zone: "Zone A",
      dueTime: "3:15 PM",
      estimatedTime: "20 min",
      timeElapsed: "15 min",
      pickingType: "Express",
      assignedAt: "12:00 PM",
      startedAt: "12:15 PM",
      pausedAt: "12:30 PM",
      accuracy: null,
      qualityScore: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "paused": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-3 h-3" />;
      case "in-progress": return <Activity className="w-3 h-3" />;
      case "paused": return <Pause className="w-3 h-3" />;
      case "completed": return <CheckCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getCompletionPercentage = (completed: number, total: number) => {
    return Math.round((completed / total) * 100);
  };

  const getTaskActions = (task: Task) => {
    switch (task.status) {
      case "pending":
        return (
          <Button 
            size="sm" 
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" 
            onClick={() => onStartTask?.(task)}
          >
            <Play className="w-4 h-4 mr-1" />
            Start
          </Button>
        );
      case "in-progress":
        return (
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onPauseTask?.(task)}
            >
              <Pause className="w-4 h-4 mr-1" />
              Pause
            </Button>
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" 
              onClick={() => onContinueTask?.(task)}
            >
              Continue
            </Button>
          </div>
        );
      case "paused":
        return (
          <Button 
            size="sm" 
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" 
            onClick={() => onContinueTask?.(task)}
          >
            <Play className="w-4 h-4 mr-1" />
            Resume
          </Button>
        );
      case "completed":
        return (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => onViewDetails?.(task)}
          >
            <Eye className="w-4 h-4 mr-1" />
            Review
          </Button>
        );
      default:
        return null;
    }
  };

  const filteredTasks = myTasks.filter(task => {
    if (searchTerm && !task.merchant.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !task.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !task.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (priorityFilter !== "all" && task.priority !== priorityFilter) {
      return false;
    }
    if (statusFilter !== "all" && task.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const activeTasks = filteredTasks.filter(t => t.status === "pending" || t.status === "in-progress" || t.status === "paused");
  const completedTasks = filteredTasks.filter(t => t.status === "completed");

  // Calculate summary stats
  const totalTasks = myTasks.length;
  const completedCount = myTasks.filter(t => t.status === "completed").length;
  const inProgressCount = myTasks.filter(t => t.status === "in-progress").length;
  const pendingCount = myTasks.filter(t => t.status === "pending").length;
  const averageAccuracy = myTasks.filter(t => t.accuracy).reduce((acc, t) => acc + t.accuracy!, 0) / 
                          myTasks.filter(t => t.accuracy).length || 0;

  return (
    <UnifiedDialog
      open={open}
      onOpenChange={onOpenChange}
      title="My Assigned Tasks"
      description="View and manage your assigned picklist tasks"
    >
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Tasks</p>
                  <p className="text-2xl font-bold text-foreground">{totalTasks}</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-foreground">{completedCount}</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold text-foreground">{inProgressCount}</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Accuracy</p>
                  <p className="text-2xl font-bold text-foreground">{averageAccuracy.toFixed(0)}%</p>
                </div>
                <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Today's Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Task Completion Rate</span>
                <span className="font-medium">{completedCount} of {totalTasks} completed ({Math.round((completedCount / totalTasks) * 100)}%)</span>
              </div>
              <Progress 
                value={(completedCount / totalTasks) * 100} 
                className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
              />
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">{completedCount}</div>
                  <div className="text-xs text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-blue-600">{inProgressCount}</div>
                  <div className="text-xs text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-yellow-600">{pendingCount}</div>
                  <div className="text-xs text-muted-foreground">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search tasks by ID, order, or merchant..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks List */}
        <Card className="border border-border/60">
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">Active Tasks ({activeTasks.length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({completedTasks.length})</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="active" className="mt-0">
                <ScrollArea className="h-[400px]">
                  <AsyncDataContainer
                    isLoading={isLoading}
                    error={null}
                  >
                    <div className="divide-y divide-gray-200">
                      {activeTasks.map((task) => (
                      <div key={task.id} className="p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{task.id}</span>
                                <Badge className={`text-xs ${getStatusColor(task.status)}`}>
                                  {getStatusIcon(task.status)}
                                  <span className="ml-1 capitalize">{task.status.replace('-', ' ')}</span>
                                </Badge>
                                <Badge className={`text-xs ${getPriorityColor(task.priority)}`}>
                                  {task.priority.toUpperCase()}
                                </Badge>
                              </div>
                              <span className="text-sm text-muted-foreground">{task.orderNumber} • {task.merchant}</span>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {task.zone}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  Due: {task.dueTime}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Timer className="w-3 h-3" />
                                  {task.estimatedTime} estimated
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-center">
                              <div className="text-sm font-medium text-foreground">
                                {task.completed}/{task.items}
                              </div>
                              <div className="text-xs text-muted-foreground">Items</div>
                              <div className="w-16 mt-1">
                                <Progress 
                                  value={getCompletionPercentage(task.completed, task.items)} 
                                  className="h-1 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                                />
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-sm font-medium text-foreground">{task.timeElapsed}</div>
                              <div className="text-xs text-muted-foreground">Elapsed</div>
                            </div>
                            {getTaskActions(task)}
                          </div>
                        </div>
                      </div>
                    ))}
                    </div>
                  </AsyncDataContainer>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="completed" className="mt-0">
                <ScrollArea className="h-[400px]">
                  <AsyncDataContainer
                    isLoading={isLoading}
                    error={null}
                  >
                    <div className="divide-y divide-gray-200">
                      {completedTasks.map((task) => (
                      <div key={task.id} className="p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{task.id}</span>
                                <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Completed
                                </Badge>
                                {task.qualityScore && task.qualityScore >= 95 && (
                                  <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 text-xs">
                                    <Star className="w-3 h-3 mr-1" />
                                    High Quality
                                  </Badge>
                                )}
                              </div>
                              <span className="text-sm text-muted-foreground">{task.orderNumber} • {task.merchant}</span>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                <span className="flex items-center gap-1">
                                  <Package className="w-3 h-3" />
                                  {task.items} items
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {task.timeElapsed}
                                </span>
                                {task.accuracy && (
                                  <span className="flex items-center gap-1">
                                    <Target className="w-3 h-3" />
                                    {task.accuracy}% accuracy
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-center">
                              <div className="text-sm font-medium text-green-600">100%</div>
                              <div className="text-xs text-muted-foreground">Complete</div>
                            </div>
                            {task.qualityScore && (
                              <div className="text-center">
                                <div className="text-sm font-medium text-purple-600">{task.qualityScore}</div>
                                <div className="text-xs text-muted-foreground">Quality</div>
                              </div>
                            )}
                            {getTaskActions(task)}
                          </div>
                        </div>
                      </div>
                    ))}
                    </div>
                  </AsyncDataContainer>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </UnifiedDialog>
  );
}
