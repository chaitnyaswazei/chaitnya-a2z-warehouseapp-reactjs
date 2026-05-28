import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Progress } from "../../ui/progress";
import { Checkbox } from "../../ui/checkbox";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Textarea } from "../../ui/textarea";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Search,
  Filter,
  Package,
  Clock,
  MapPin,
  User,
  Calendar,
  Play,
  Pause,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  ListChecks,
  Target,
  Timer,
  Zap,
  Square,
  Award,
  ArrowLeft,
  MessageSquare,
  Camera,
  AlertTriangle,
  X
} from "lucide-react";
import { UserRole } from "../../../App";

interface ViewPicklistsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface PicklistItem {
  id: string;
  sku: string;
  name: string;
  location: string;
  quantity: number;
  picked: number;
  status: 'pending' | 'picking' | 'completed';
}

interface PauseReason {
  id: string;
  label: string;
  description: string;
  requiresNote: boolean;
}

interface Picklist {
  id: string;
  taskNumber: string;
  orderNumber: string;
  merchant: string;
  status: 'unassigned' | 'assigned' | 'in-progress' | 'completed' | 'paused';
  priority: 'low' | 'low' | 'medium' | 'high';
  assignedTo?: string;
  dueTime: string;
  estimatedTime: string;
  progress: number;
  items: PicklistItem[];
  zone: string;
  totalItems: number;
  completedItems: number;
  startedAt?: string;
  pausedAt?: string;
  totalPauseTime?: number;
}

const pauseReasons: PauseReason[] = [
  { id: "break", label: "Break", description: "Scheduled break or meal time", requiresNote: false },
  { id: "equipment", label: "Equipment Issue", description: "Scanner, cart, or other equipment problems", requiresNote: true },
  { id: "inventory", label: "Inventory Issue", description: "Item not found or inventory discrepancy", requiresNote: true },
  { id: "emergency", label: "Emergency", description: "Urgent situation requiring immediate attention", requiresNote: true },
  { id: "training", label: "Training/Help", description: "Need assistance or training on a process", requiresNote: false },
  { id: "other", label: "Other", description: "Other reason not listed above", requiresNote: true }
];

const mockPicklists: Picklist[] = [
  {
    id: "1",
    taskNumber: "PICK-2024-001",
    orderNumber: "ORD-2024-001",
    merchant: "TechStore Plus",
    status: "in-progress",
    priority: "high",
    assignedTo: "John Smith",
    dueTime: "14:30",
    estimatedTime: "45 mins",
    progress: 65,
    zone: "Zone A",
    totalItems: 8,
    completedItems: 5,
    startedAt: "2024-01-15T13:00:00Z",
    items: [
      { id: "1", sku: "IPAD-PRO-128", name: "iPad Pro 128GB", location: "A1-B2", quantity: 2, picked: 2, status: "completed" },
      { id: "2", sku: "IPHONE-15-BLK", name: "iPhone 15 Black", location: "A2-C1", quantity: 3, picked: 3, status: "completed" },
      { id: "3", sku: "AIRPODS-PRO", name: "AirPods Pro", location: "B1-A3", quantity: 2, picked: 0, status: "picking" },
      { id: "4", sku: "MACBOOK-AIR", name: "MacBook Air M2", location: "C1-D2", quantity: 1, picked: 0, status: "pending" }
    ]
  },
  {
    id: "2",
    taskNumber: "PICK-2024-002",
    orderNumber: "ORD-2024-002",
    merchant: "Retail Hub",
    status: "assigned",
    priority: "medium",
    assignedTo: "Sarah Johnson",
    dueTime: "15:45",
    estimatedTime: "30 mins",
    progress: 0,
    zone: "Zone B",
    totalItems: 5,
    completedItems: 0,
    items: [
      { id: "5", sku: "SAMSUNG-TAB", name: "Samsung Galaxy Tab", location: "B2-A1", quantity: 2, picked: 0, status: "pending" },
      { id: "6", sku: "PIXEL-8-PRO", name: "Google Pixel 8 Pro", location: "B3-C2", quantity: 3, picked: 0, status: "pending" }
    ]
  },
  {
    id: "3",
    taskNumber: "PICK-2024-003",
    orderNumber: "ORD-2024-003",
    merchant: "QuickMart",
    status: "unassigned",
    priority: "high",
    dueTime: "13:15",
    estimatedTime: "60 mins",
    progress: 0,
    zone: "Zone C",
    totalItems: 12,
    completedItems: 0,
    items: []
  }
];

export function ViewPicklistsFlow({ onBack, onClose, currentRole }: ViewPicklistsFlowProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [zoneFilter, setZoneFilter] = useState("all");
  const [selectedTask, setSelectedTask] = useState<Picklist | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [activePickingTask, setActivePickingTask] = useState<string | null>(null);

  // Pause and complete task state
  const [showPauseDialog, setShowPauseDialog] = useState(false);
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);
  const [showTaskComplete, setShowTaskComplete] = useState(false);
  const [selectedPauseReason, setSelectedPauseReason] = useState("");
  const [pauseNotes, setPauseNotes] = useState("");
  const [completionNotes, setCompletionNotes] = useState("");
  const [isProcessingAction, setIsProcessingAction] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Simulate loading with error handling
  useEffect(() => {
    const fetchPicklists = async () => {
      try {
        setIsLoading(true);
        setError(null);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsLoading(false);
      } catch (err) {
        setError(err as Error);
        setIsLoading(false);
      }
    };
    fetchPicklists();
  }, []);

  const filteredPicklists = mockPicklists.filter(task => {
    const matchesSearch = task.taskNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.merchant.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const matchesZone = zoneFilter === "all" || task.zone === zoneFilter;
    return matchesSearch && matchesStatus && matchesZone;
  });

  const getStatusColor = (status: Picklist['status']) => {
    const colors = {
      unassigned: 'bg-muted text-foreground border-border',
      assigned: 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800',
      'in-progress': 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800',
      paused: 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
      completed: 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800'
    };
    return colors[status];
  };

  const getPriorityColor = (priority: Picklist['priority']) => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[priority];
  };

  const handleStartTask = async (taskId: string) => {
    setIsStarting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsStarting(false);
    setActivePickingTask(taskId);

    // Update task with start time
    if (selectedTask?.id === taskId) {
      setSelectedTask({
        ...selectedTask,
        status: 'in-progress',
        startedAt: new Date().toISOString()
      });
    }
    console.log(`Started task ${taskId}`);
  };

  const handleItemPick = (taskId: string, itemId: string) => {
    // Update item status
    console.log(`Picked item ${itemId} for task ${taskId}`);
  };

  const handlePauseTask = async () => {
    if (!selectedPauseReason) return;

    setIsProcessingAction(true);

    // Simulate pause processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsPaused(true);
    if (selectedTask) {
      setSelectedTask({
        ...selectedTask,
        status: 'paused',
        pausedAt: new Date().toISOString()
      });
    }

    setIsProcessingAction(false);
    setShowPauseDialog(false);
    setSelectedPauseReason("");
    setPauseNotes("");
  };

  const handleResumeTask = async () => {
    setIsProcessingAction(true);

    // Simulate resume processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsPaused(false);
    if (selectedTask) {
      setSelectedTask({
        ...selectedTask,
        status: 'in-progress',
        pausedAt: undefined,
        totalPauseTime: (selectedTask.totalPauseTime || 0) + 300000 // Add 5 minutes as example
      });
    }

    setIsProcessingAction(false);
  };

  const handleCompleteTask = async () => {
    setIsProcessingAction(true);

    // Simulate completion processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (selectedTask) {
      setSelectedTask({
        ...selectedTask,
        status: 'completed',
        progress: 100,
        completedItems: selectedTask.totalItems
      });
    }

    setIsProcessingAction(false);
    setShowCompleteDialog(false);
    setShowTaskComplete(true);

    // Auto-close after showing completion
    setTimeout(() => {
      setShowTaskComplete(false);
      setSelectedTask(null);
    }, 3000);
  };

  const renderPicklistCard = (task: Picklist) => (
    <Card
      key={task.id}
      className="hover:shadow-md transition-all duration-200 cursor-pointer border border-border hover:border-blue-300"
      onClick={() => setSelectedTask(task)}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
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
            <span className="text-xs text-muted-foreground">Due {task.dueTime}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{task.completedItems}/{task.totalItems} items</span>
            </div>
            <Progress value={task.progress} className="h-2" />
          </div>

          {/* Task Details */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{task.zone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{task.estimatedTime}</span>
            </div>
            {task.assignedTo && (
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{task.assignedTo}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{task.totalItems} items</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            {task.status === 'unassigned' && currentRole !== "fulfillment-staff" && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1 h-8 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  // Handle assign
                }}
              >
                <User className="h-3 w-3 mr-1" />
                Assign
              </Button>
            )}

            {(task.status === 'assigned' || task.status === 'unassigned') && (
              <Button
                size="sm"
                className="flex-1 h-8 text-xs bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStartTask(task.id);
                }}
                disabled={isStarting}
              >
                {isStarting ? (
                  <>
                    <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                    Starting...
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 mr-1" />
                    Start Task
                  </>
                )}
              </Button>
            )}

            {task.status === 'in-progress' && (
              <Button
                size="sm"
                className="flex-1 h-8 text-xs bg-orange-600 hover:bg-orange-700"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTask(task);
                }}
              >
                <ListChecks className="h-3 w-3 mr-1" />
                Continue
              </Button>
            )}


          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderPickingInterface = (task: Picklist) => (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center">
            <Target className="h-4 w-4 text-orange-600" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-orange-900">Active Picking Task</h4>
            <p className="text-sm text-orange-700">Pick items in order of location for optimal efficiency</p>
          </div>
          <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
            {task.completedItems}/{task.totalItems} Complete
          </Badge>
        </div>
      </div>

      <div className="space-y-3">
        {task.items.map((item) => (
          <Card key={item.id} className={`border ${
            item.status === 'completed' ? 'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20' :
            item.status === 'picking' ? 'border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20' :
            'border-border'
          }`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={item.status === 'completed'}
                  onCheckedChange={() => handleItemPick(task.id, item.id)}
                  className="h-5 w-5"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h5 className="font-medium text-foreground truncate">{item.name}</h5>
                    <Badge variant="secondary" className="text-xs">
                      {item.sku}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span className="font-medium">{item.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="h-3 w-3" />
                      <span>Qty: {item.quantity}</span>
                    </div>
                    {item.picked > 0 && (
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                        <span className="text-green-600">{item.picked} picked</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {item.status === 'completed' && (
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                      Complete
                    </Badge>
                  )}
                  {item.status === 'picking' && (
                    <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                      Picking
                    </Badge>
                  )}
                  {item.status === 'pending' && (
                    <Badge variant="secondary">
                      Pending
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-2 pt-4 border-t">
        {!isPaused ? (
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setShowPauseDialog(true)}
            disabled={isProcessingAction}
          >
            <Pause className="h-4 w-4 mr-2" />
            Pause Task
          </Button>
        ) : (
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleResumeTask}
            disabled={isProcessingAction}
          >
            <Play className="h-4 w-4 mr-2" />
            {isProcessingAction ? "Resuming..." : "Resume Task"}
          </Button>
        )}
        <Button
          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          onClick={() => setShowCompleteDialog(true)}
          disabled={isProcessingAction || isPaused}
        >
          <CheckCircle className="h-4 w-4 mr-2" />
          Complete Task
        </Button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Filters and Search */}
      <div className="p-4 border-b bg-card space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {filteredPicklists.filter(t => t.status === 'assigned').length}
            </div>
            <div className="text-xs text-blue-700">Assigned</div>
          </div>
          <div className="text-center p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {filteredPicklists.filter(t => t.status === 'in-progress').length}
            </div>
            <div className="text-xs text-orange-700">In Progress</div>
          </div>
          <div className="text-center p-3 bg-muted rounded-lg">
            <div className="text-2xl font-bold text-muted-foreground">
              {filteredPicklists.filter(t => t.status === 'unassigned').length}
            </div>
            <div className="text-xs text-muted-foreground">Unassigned</div>
          </div>
          <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {filteredPicklists.filter(t => t.status === 'completed').length}
            </div>
            <div className="text-xs text-green-700">Completed</div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by task number, order, or merchant..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-10"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Filters:</span>
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32 h-8">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="unassigned">Unassigned</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={zoneFilter} onValueChange={setZoneFilter}>
            <SelectTrigger className="w-28 h-8">
              <SelectValue placeholder="Zone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Zones</SelectItem>
              <SelectItem value="Zone A">Zone A</SelectItem>
              <SelectItem value="Zone B">Zone B</SelectItem>
              <SelectItem value="Zone C">Zone C</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="sm"
            className="h-8"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("all");
              setZoneFilter("all");
            }}
          >
            Clear Filters
          </Button>
        </div>
      </div>

      {/* Picklists */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={filteredPicklists.length === 0}
            error={error ? toAppError(error) : null}
            skeletonType="list"
            skeletonCount={3}
            emptyState={
              searchTerm || statusFilter !== "all" || zoneFilter !== "all"
                ? {
                    icon: ListChecks,
                    title: "No Picking Tasks Found",
                    description: "Try adjusting your search or filters",
                    action: {
                      label: "Clear Filters",
                      onClick: () => {
                        setSearchTerm("");
                        setStatusFilter("all");
                        setZoneFilter("all");
                      },
                    },
                    variant: "default" as const,
                  }
                : {
                    icon: ListChecks,
                    title: "No Picking Tasks Found",
                    description: "No picking tasks available at the moment",
                    variant: "default" as const,
                  }
            }
          >
            <div className="space-y-3">
              {filteredPicklists.map(renderPicklistCard)}
            </div>
          </AsyncDataContainer>
        </div>
      </ScrollArea>

      {/* Task Details Modal */}
      <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
        <DialogContent className="max-w-2xl max-h-[75vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Picking Task Details</DialogTitle>
            <DialogDescription>
              Manage and execute picking task
            </DialogDescription>
          </DialogHeader>

          {selectedTask && (
            <div className="space-y-6">
              {/* Task Header */}
              <div className="flex items-start justify-between p-4 bg-muted rounded-lg">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {selectedTask.taskNumber}
                  </h3>
                  <p className="text-muted-foreground">{selectedTask.orderNumber} • {selectedTask.merchant}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span>Zone: {selectedTask.zone}</span>
                    <span>Due: {selectedTask.dueTime}</span>
                    <span>Est. Time: {selectedTask.estimatedTime}</span>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <Badge className={getStatusColor(selectedTask.status)}>
                    {selectedTask.status}
                  </Badge>
                  <Badge className={getPriorityColor(selectedTask.priority)}>
                    {selectedTask.priority} priority
                  </Badge>
                </div>
              </div>

              {/* Content based on status */}
              {selectedTask.status === 'in-progress' || activePickingTask === selectedTask.id ? (
                renderPickingInterface(selectedTask)
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{selectedTask.totalItems}</div>
                      <div className="text-sm text-blue-700">Total Items</div>
                    </div>
                    <div className="p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{selectedTask.completedItems}</div>
                      <div className="text-sm text-green-700">Completed</div>
                    </div>
                    <div className="p-4 bg-transparent dark:bg-orange-950/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">{selectedTask.totalItems - selectedTask.completedItems}</div>
                      <div className="text-sm text-orange-700">Remaining</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {selectedTask.status === 'unassigned' && (
                      <Button className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                        <User className="h-4 w-4 mr-2" />
                        Assign to Me
                      </Button>
                    )}
                    {(selectedTask.status === 'assigned' || selectedTask.status === 'unassigned') && (
                      <Button
                        className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                        onClick={() => handleStartTask(selectedTask.id)}
                        disabled={isStarting}
                      >
                        {isStarting ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Starting Task...
                          </>
                        ) : (
                          <>
                            <Zap className="h-4 w-4 mr-2" />
                            Start Picking
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Task Completion Success Modal */}
      <Dialog open={showTaskComplete} onOpenChange={setShowTaskComplete}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">Task Completed Successfully!</DialogTitle>
            <DialogDescription className="text-center">
              Your picking task has been completed and marked as finished.
            </DialogDescription>
          </DialogHeader>
          <div className="text-center space-y-6 p-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse mx-auto">
              <Award className="h-8 w-8 text-white" />
            </div>
            <div className="space-y-2">
              <p className="text-green-700">Excellent work! Your picking task has been completed.</p>
            </div>
            <Card className="border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
              <CardContent className="p-4 space-y-3">
                <div className="text-center">
                  <p className="text-sm text-green-800 dark:text-green-400">
                    <strong>{selectedTask?.taskNumber}</strong> has been marked as complete.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <p className="font-semibold text-green-900">Items Picked</p>
                    <p className="text-green-700">{selectedTask?.totalItems}/{selectedTask?.totalItems}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-green-900">Time Taken</p>
                    <p className="text-green-700">
                      {selectedTask?.startedAt ?
                        Math.round((new Date().getTime() - new Date(selectedTask.startedAt).getTime()) / 60000) :
                        '35'
                      } mins
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Pause Task Dialog */}
      <Dialog open={showPauseDialog} onOpenChange={setShowPauseDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Pause className="h-5 w-5 text-orange-500" />
              Pause Picking Task
            </DialogTitle>
            <DialogDescription>
              Please select a reason for pausing this picking task.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Reason for pause</label>
              <Select value={selectedPauseReason} onValueChange={setSelectedPauseReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  {pauseReasons.map((reason) => (
                    <SelectItem key={reason.id} value={reason.id}>
                      <div>
                        <p className="font-medium">{reason.label}</p>
                        <p className="text-xs text-muted-foreground">{reason.description}</p>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedPauseReason && pauseReasons.find(r => r.id === selectedPauseReason)?.requiresNote && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Additional details</label>
                <Textarea
                  placeholder="Please provide additional details..."
                  value={pauseNotes}
                  onChange={(e) => setPauseNotes(e.target.value)}
                />
              </div>
            )}

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowPauseDialog(false);
                  setSelectedPauseReason("");
                  setPauseNotes("");
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handlePauseTask}
                disabled={!selectedPauseReason || isProcessingAction}
                className="flex-1 bg-transparent dark:bg-orange-950/200 hover:bg-orange-600"
              >
                {isProcessingAction ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Pausing...
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4 mr-2" />
                    Pause Task
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Complete Task Dialog */}
      <Dialog open={showCompleteDialog} onOpenChange={setShowCompleteDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Complete Picking Task
            </DialogTitle>
            <DialogDescription>
              Review and complete this picking task.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Card className="bg-muted">
              <CardContent className="p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Task</span>
                  <span className="font-medium">{selectedTask?.taskNumber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items Picked</span>
                  <span className="font-medium">{selectedTask?.completedItems}/{selectedTask?.totalItems}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Time Elapsed</span>
                  <span className="font-medium">
                    {selectedTask?.startedAt ?
                      Math.round((new Date().getTime() - new Date(selectedTask.startedAt).getTime()) / 60000) :
                      '35'
                    } minutes
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Zone</span>
                  <span className="font-medium">{selectedTask?.zone}</span>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-2">
              <label className="text-sm font-medium">Completion notes (optional)</label>
              <Textarea
                placeholder="Any issues or notes about this task..."
                value={completionNotes}
                onChange={(e) => setCompletionNotes(e.target.value)}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowCompleteDialog(false);
                  setCompletionNotes("");
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCompleteTask}
                disabled={isProcessingAction}
                className="flex-1 bg-transparent dark:bg-green-950/200 hover:bg-green-600"
              >
                {isProcessingAction ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Completing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Complete Task
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
