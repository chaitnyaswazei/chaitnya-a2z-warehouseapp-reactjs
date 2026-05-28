import { useState, useEffect } from "react";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Button } from "../../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Calendar,
  Clock,
  Package,
  MapPin,
  User,
  Target,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Play,
  Eye
} from "lucide-react";
import { UserRole } from "../../../App";

interface ViewScheduleFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface ScheduleTask {
  id: string;
  taskNumber: string;
  orderNumber: string;
  merchant: string;
  startTime: string;
  endTime: string;
  estimatedDuration: string;
  status: 'upcoming' | 'current' | 'completed' | 'overdue';
  priority: 'low' | 'low' | 'medium' | 'high';
  items: number;
  zone: string;
  type: 'picking' | 'packing' | 'receiving' | 'audit';
}

interface DaySchedule {
  date: string;
  dayName: string;
  tasks: ScheduleTask[];
  totalHours: number;
  completedTasks: number;
}

const mockSchedule: DaySchedule[] = [
  {
    date: "2024-01-15",
    dayName: "Today",
    totalHours: 8,
    completedTasks: 3,
    tasks: [
      {
        id: "1",
        taskNumber: "PICK-2024-001",
        orderNumber: "ORD-2024-001",
        merchant: "TechStore Plus",
        startTime: "09:00",
        endTime: "09:45",
        estimatedDuration: "45 min",
        status: "completed",
        priority: "high",
        items: 12,
        zone: "Zone A",
        type: "picking"
      },
      {
        id: "2",
        taskNumber: "PICK-2024-002",
        orderNumber: "ORD-2024-002",
        merchant: "Digital Hub",
        startTime: "10:00",
        endTime: "10:30",
        estimatedDuration: "30 min",
        status: "current",
        priority: "high",
        items: 8,
        zone: "Zone A",
        type: "picking"
      },
      {
        id: "3",
        taskNumber: "PACK-2024-001",
        orderNumber: "ORD-2024-003",
        merchant: "QuickMart",
        startTime: "11:00",
        endTime: "11:45",
        estimatedDuration: "45 min",
        status: "upcoming",
        priority: "medium",
        items: 15,
        zone: "Packing Area",
        type: "packing"
      },
      {
        id: "4",
        taskNumber: "PICK-2024-004",
        orderNumber: "ORD-2024-004",
        merchant: "Tech World",
        startTime: "14:00",
        endTime: "14:30",
        estimatedDuration: "30 min",
        status: "upcoming",
        priority: "high",
        items: 6,
        zone: "Zone B",
        type: "picking"
      }
    ]
  },
  {
    date: "2024-01-16",
    dayName: "Tomorrow",
    totalHours: 8,
    completedTasks: 0,
    tasks: [
      {
        id: "5",
        taskNumber: "REC-2024-001",
        orderNumber: "REC-2024-001",
        merchant: "Incoming Shipment",
        startTime: "08:00",
        endTime: "09:00",
        estimatedDuration: "60 min",
        status: "upcoming",
        priority: "medium",
        items: 25,
        zone: "Receiving",
        type: "receiving"
      }
    ]
  }
];

export function ViewScheduleFlow({ onBack, onClose, currentRole }: ViewScheduleFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);
  const [selectedTask, setSelectedTask] = useState<ScheduleTask | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSchedule(mockSchedule);
      setIsLoading(false);
      // Simulate potential error scenario
      // setError(new Error("Failed to load schedule"));
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status: ScheduleTask['status']) => {
    const colors = {
      upcoming: 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400',
      current: 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400',
      completed: 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400',
      overdue: 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'
    };
    return colors[status];
  };

  const getPriorityColor = (priority: ScheduleTask['priority']) => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[priority];
  };

  const getTypeIcon = (type: ScheduleTask['type']) => {
    const icons = {
      picking: Package,
      packing: Package,
      receiving: TrendingUp,
      audit: CheckCircle
    };
    return icons[type] || Package;
  };

  const renderTaskCard = (task: ScheduleTask) => {
    const TypeIcon = getTypeIcon(task.type);
    
    return (
      <Card 
        key={task.id}
        className={`cursor-pointer transition-all duration-200 hover:shadow-md border ${
          task.status === 'current' ? 'border-orange-300 bg-transparent dark:bg-orange-950/20' : 
          task.status === 'overdue' ? 'border-red-300 bg-transparent dark:bg-red-950/20' :
          'border-border hover:border-blue-300'
        }`}
        onClick={() => setSelectedTask(task)}
      >
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <TypeIcon className="h-4 w-4 text-muted-foreground" />
                <h4 className="font-semibold text-foreground">{task.taskNumber}</h4>
                <Badge className={getPriorityColor(task.priority)}>
                  {task.priority}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{task.orderNumber} • {task.merchant}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge variant="outline" className={getStatusColor(task.status)}>
                {task.status}
              </Badge>
              <span className="text-xs text-muted-foreground">{task.estimatedDuration}</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-3">
            {/* Time and Details */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{task.startTime} - {task.endTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{task.zone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{task.items} items</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground capitalize">{task.type}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 h-8 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTask(task);
                }}
              >
                <Eye className="h-3 w-3 mr-1" />
                View Details
              </Button>
              {task.status === 'current' && (
                <Button 
                  size="sm" 
                  className="flex-1 h-8 text-xs bg-gradient-to-r from-orange-600 to-red-600 hover:opacity-90"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle continue task
                  }}
                >
                  <Play className="h-3 w-3 mr-1" />
                  Continue
                </Button>
              )}
              {task.status === 'upcoming' && (
                <Button 
                  size="sm" 
                  className="flex-1 h-8 text-xs bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle start task
                  }}
                >
                  <Play className="h-3 w-3 mr-1" />
                  Start Early
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderDaySchedule = (daySchedule: DaySchedule) => (
    <div className="space-y-4">
      {/* Day Summary */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 dark:border-blue-800">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-blue-900">{daySchedule.dayName}</h4>
              <p className="text-sm text-blue-700">{daySchedule.date}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">
                {daySchedule.completedTasks}/{daySchedule.tasks.length}
              </div>
              <div className="text-xs text-blue-700">Tasks Complete</div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-4 text-center">
            <div className="p-2 bg-card rounded">
              <div className="text-lg font-semibold text-foreground">{daySchedule.totalHours}h</div>
              <div className="text-xs text-muted-foreground">Scheduled</div>
            </div>
            <div className="p-2 bg-card rounded">
              <div className="text-lg font-semibold text-green-600">
                {daySchedule.tasks.filter(t => t.status === 'completed').length}
              </div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
            <div className="p-2 bg-card rounded">
              <div className="text-lg font-semibold text-orange-600">
                {daySchedule.tasks.filter(t => t.status === 'upcoming' || t.status === 'current').length}
              </div>
              <div className="text-xs text-muted-foreground">Remaining</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks List */}
      {daySchedule.tasks.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Tasks Scheduled</h3>
            <p className="text-muted-foreground">You have no tasks scheduled for this day.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {daySchedule.tasks.map(renderTaskCard)}
        </div>
      )}
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Calendar className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">My Schedule</h3>
            <p className="text-sm text-muted-foreground">View your daily task assignments</p>
          </div>
        </div>
      </div>

      {/* Schedule Content */}
      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          <div className="p-4">
            <AsyncDataContainer
              isLoading={isLoading}
              isEmpty={false}
              error={null}
              skeletonType="card"
              skeletonCount={3}
              emptyState={{
                icon: Calendar,
                title: "No Schedule Data",
                description: "Unable to retrieve your schedule",
                variant: "default" as const,
              }}
            >
              <div />
            </AsyncDataContainer>
          </div>
        ) : (
          <Tabs defaultValue="today" className="h-full flex flex-col">
            <TabsList className="mx-4 mt-4 grid w-fit grid-cols-2">
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="tomorrow">Tomorrow</TabsTrigger>
            </TabsList>
            
            <TabsContent value="today" className="flex-1 overflow-hidden mt-4">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderDaySchedule(schedule[0])}
                </div>
              </ScrollArea>
            </TabsContent>
            
            <TabsContent value="tomorrow" className="flex-1 overflow-hidden mt-4">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderDaySchedule(schedule[1])}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        )}
      </div>

      {/* Task Details Modal would go here if selectedTask is set */}
      {/* Simplified for brevity - would show detailed task information */}
    </div>
  );
}
