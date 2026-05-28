import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Progress } from "../../ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Play, 
  Clock, 
  Package, 
  MapPin, 
  User, 
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Zap,
  Target,
  Timer,
  TrendingUp,
  Pause,
  Square,
  BarChart3,
  Navigation,
  Camera,
  MessageSquare,
  Settings,
  ArrowLeft,
  Calendar,
  Clipboard,
  Star,
  Award,
  X
} from "lucide-react";
import { UserRole } from "../../../App";

interface StartNextTaskFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface PickingItem {
  id: string;
  sku: string;
  name: string;
  location: string;
  quantity: number;
  picked: number;
  status: 'pending' | 'in-progress' | 'completed' | 'issue';
  notes?: string;
}

interface NextTask {
  id: string;
  taskNumber: string;
  orderNumber: string;
  merchant: string;
  priority: 'low' | 'low' | 'medium' | 'high';
  items: number;
  estimatedTime: string;
  dueTime: string;
  zone: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  requirements?: string[];
  pickingItems?: PickingItem[];
  startedAt?: string;
  pausedAt?: string;
  totalPauseTime?: number;
}

interface PauseReason {
  id: string;
  label: string;
  description: string;
  requiresNote: boolean;
}

interface CompletionData {
  completedAt: string;
  totalTime: number;
  itemsCompleted: number;
  issues: number;
  notes?: string;
}

const mockPickingItems: PickingItem[] = [
  {
    id: "item-1",
    sku: "POS-TERM-001",
    name: "Clover Station Pro",
    location: "A-3-15",
    quantity: 2,
    picked: 0,
    status: 'pending'
  },
  {
    id: "item-2",
    sku: "CARD-RDR-002", 
    name: "Square Reader for Magstripe",
    location: "B-1-08",
    quantity: 3,
    picked: 0,
    status: 'pending'
  },
  {
    id: "item-3",
    sku: "RCPT-PRT-003",
    name: "Star TSP143III Receipt Printer", 
    location: "C-2-22",
    quantity: 1,
    picked: 0,
    status: 'pending'
  }
];

const pauseReasons: PauseReason[] = [
  { id: "break", label: "Break", description: "Scheduled break or meal time", requiresNote: false },
  { id: "equipment", label: "Equipment Issue", description: "Scanner, cart, or other equipment problems", requiresNote: true },
  { id: "inventory", label: "Inventory Issue", description: "Item not found or inventory discrepancy", requiresNote: true },
  { id: "emergency", label: "Emergency", description: "Urgent situation requiring immediate attention", requiresNote: true },
  { id: "training", label: "Training/Help", description: "Need assistance or training on a process", requiresNote: false },
  { id: "other", label: "Other", description: "Other reason not listed above", requiresNote: true }
];

const mockNextTasks: NextTask[] = [
  {
    id: "1",
    taskNumber: "PICK-2024-004",
    orderNumber: "ORD-2024-004",
    merchant: "TechWorld Express",
    priority: "high",
    items: 6,
    estimatedTime: "25 mins",
    dueTime: "14:30",
    zone: "Zone A",
    difficulty: "easy",
    description: "Standard picking task with common items",
    requirements: ["Handheld scanner", "Pick cart"],
    pickingItems: mockPickingItems
  },
  {
    id: "2",
    taskNumber: "PICK-2024-005",
    orderNumber: "ORD-2024-005",
    merchant: "Digital Solutions Inc",
    priority: "high",
    items: 12,
    estimatedTime: "45 mins",
    dueTime: "15:15",
    zone: "Zone B",
    difficulty: "medium",
    description: "Mixed items requiring special handling",
    requirements: ["Handheld scanner", "Protective packaging", "Special handling gloves"],
    pickingItems: mockPickingItems
  }
];

export function StartNextTaskFlow({ onBack, onClose, currentRole }: StartNextTaskFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [isAssigning, setIsAssigning] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [assignedTask, setAssignedTask] = useState<NextTask | null>(null);
  const [taskStarted, setTaskStarted] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Picking task state
  const [activeTab, setActiveTab] = useState("overview");
  const [isPaused, setIsPaused] = useState(false);
  const [showPauseDialog, setShowPauseDialog] = useState(false);
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);
  const [selectedPauseReason, setSelectedPauseReason] = useState("");
  const [pauseNotes, setPauseNotes] = useState("");
  const [completionNotes, setCompletionNotes] = useState("");
  const [isProcessingAction, setIsProcessingAction] = useState(false);

  // Simulate auto-assignment with error handling
  useEffect(() => {
    const fetchNextTask = async () => {
      try {
        setIsLoading(true);
        setError(null);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsLoading(false);
        setIsAssigning(true);

        // Auto-assign after loading
        await new Promise(resolve => setTimeout(resolve, 2000));
        setAssignedTask(mockNextTasks[0]);
        setIsAssigning(false);
      } catch (err) {
        setError(err as Error);
        setIsLoading(false);
      }
    };
    fetchNextTask();
  }, []);

  const getPriorityColor = (priority: NextTask['priority']) => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[priority];
  };

  const getDifficultyColor = (difficulty: NextTask['difficulty']) => {
    const colors = {
      easy: 'bg-transparent dark:bg-green-950/30 text-green-700',
      medium: 'bg-transparent dark:bg-yellow-950/30 text-yellow-700',
      hard: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[difficulty];
  };

  const handleStartTask = async () => {
    setIsStarting(true);
    
    // Simulate task start
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsStarting(false);
    setTaskStarted(true);
    
    // Set start time
    if (assignedTask) {
      setAssignedTask({
        ...assignedTask,
        startedAt: new Date().toISOString()
      });
    }
  };

  const handlePauseTask = async () => {
    if (!selectedPauseReason) return;
    
    setIsProcessingAction(true);
    
    // Simulate pause processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsPaused(true);
    if (assignedTask) {
      setAssignedTask({
        ...assignedTask,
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
    if (assignedTask) {
      setAssignedTask({
        ...assignedTask,
        pausedAt: undefined,
        totalPauseTime: (assignedTask.totalPauseTime || 0) + 300000 // Add 5 minutes as example
      });
    }
    
    setIsProcessingAction(false);
  };

  const handleCompleteTask = async () => {
    setIsProcessingAction(true);
    
    // Simulate completion processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessingAction(false);
    setShowCompleteDialog(false);
    setShowConfirmation(true);
    
    // Auto-close after showing completion
    setTimeout(() => {
      setShowConfirmation(false);
      onClose();
    }, 3000);
  };

  const handleRequestDifferentTask = () => {
    setAssignedTask(mockNextTasks[1]);
  };

  if (isLoading || error) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Next Task Assignment</h3>
              <p className="text-sm text-muted-foreground">Your optimized next picking task</p>
            </div>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={false}
            error={error ? toAppError(error) : null}
            skeletonType="card"
            emptyState={{
              icon: Target,
              title: "No Tasks Available",
              description: "No tasks are currently available for assignment",
              variant: "default" as const,
            }}
          >
            <div />
          </AsyncDataContainer>
        </div>
      </div>
    );
  }

  if (isAssigning) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center animate-bounce">
          <Target className="h-8 w-8 text-white" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-foreground">Assigning Optimal Task</h3>
          <p className="text-muted-foreground">Considering priority, location, and your expertise...</p>
        </div>
        <div className="w-full max-w-sm">
          <Progress value={75} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1 text-center">Optimizing route efficiency</p>
        </div>
      </div>
    );
  }

  if (taskStarted && showConfirmation) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
          <Award className="h-8 w-8 text-white" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-green-900">Task Completed Successfully!</h3>
          <p className="text-green-700">Excellent work! Your task has been completed.</p>
        </div>
        <Card className="w-full max-w-md border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
          <CardContent className="p-4 space-y-3">
            <div className="text-center">
              <p className="text-sm text-green-800 dark:text-green-400">
                <strong>{assignedTask?.taskNumber}</strong> has been marked as complete.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center">
                <p className="font-semibold text-green-900">Items Picked</p>
                <p className="text-green-700">{assignedTask?.items}/6</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-green-900">Time Taken</p>
                <p className="text-green-700">22 mins</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Active picking task interface
  if (taskStarted && !showConfirmation) {
    return (
      <div className="h-full flex flex-col">
        {/* Header with task controls */}
        <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => setTaskStarted(false)}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h3 className="font-semibold text-foreground">{assignedTask?.taskNumber}</h3>
                <p className="text-sm text-muted-foreground">{assignedTask?.orderNumber} • {assignedTask?.merchant}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={getPriorityColor(assignedTask?.priority || 'low')}>
                {assignedTask?.priority}
              </Badge>
              <Badge variant="outline" className={isPaused ? 'bg-transparent dark:bg-yellow-950/20 text-yellow-700' : 'bg-transparent dark:bg-green-950/20 text-green-700'}>
                {isPaused ? 'Paused' : 'Active'}
              </Badge>
            </div>
          </div>

          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">2 of {assignedTask?.items} items picked</span>
            </div>
            <Progress value={33} className="h-2" />
          </div>

          {/* Control buttons */}
          <div className="flex gap-2">
            {!isPaused ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPauseDialog(true)}
                className="flex items-center gap-2"
                disabled={isProcessingAction}
              >
                <Pause className="h-4 w-4" />
                Pause Task
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={handleResumeTask}
                className="flex items-center gap-2"
                disabled={isProcessingAction}
              >
                <Play className="h-4 w-4" />
                {isProcessingAction ? "Resuming..." : "Resume Task"}
              </Button>
            )}
            <Button
              size="sm"
              onClick={() => setShowCompleteDialog(true)}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:opacity-90 flex items-center gap-2"
              disabled={isProcessingAction || isPaused}
            >
              <CheckCircle className="h-4 w-4" />
              Complete Task
            </Button>
          </div>
        </div>

        {/* Tabs content */}
        <div className="flex-1 overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-4 m-4 mb-0">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="items">Items</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>

            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                <TabsContent value="overview" className="mt-0 space-y-4">
                  {/* Task overview content */}
                  <Card>
                    <CardHeader>
                      <h4 className="font-semibold flex items-center gap-2">
                        <Clock className="h-4 w-4 text-blue-500" />
                        Time Tracking
                      </h4>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Started</p>
                          <p className="font-medium">{assignedTask?.startedAt ? new Date(assignedTask.startedAt).toLocaleTimeString() : 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Estimated</p>
                          <p className="font-medium">{assignedTask?.estimatedTime}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Due</p>
                          <p className="font-medium text-red-600">{assignedTask?.dueTime}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Zone</p>
                          <p className="font-medium">{assignedTask?.zone}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <h4 className="font-semibold flex items-center gap-2">
                        <Navigation className="h-4 w-4 text-green-500" />
                        Current Location
                      </h4>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">Next item location: <strong>A-3-15</strong></p>
                      <p className="text-sm text-muted-foreground mt-1">Distance from current: ~15 steps</p>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="items" className="mt-0 space-y-3">
                  {assignedTask?.pickingItems?.map((item) => (
                    <Card key={item.id} className={`border ${
                      item.status === 'completed' ? 'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20' :
                      item.status === 'in-progress' ? 'border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20' :
                      item.status === 'issue' ? 'border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20' :
                      'border-border'
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <h5 className="font-medium">{item.name}</h5>
                            <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{item.location}</span>
                            </div>
                          </div>
                          <div className="text-right space-y-1">
                            <Badge variant="outline" className={
                              item.status === 'completed' ? 'bg-transparent dark:bg-green-950/30 text-green-700' :
                              item.status === 'in-progress' ? 'bg-transparent dark:bg-blue-950/30 text-blue-700' :
                              item.status === 'issue' ? 'bg-transparent dark:bg-red-950/30 text-red-700' :
                              'bg-muted text-muted-foreground'
                            }>
                              {item.status}
                            </Badge>
                            <p className="text-sm text-muted-foreground">{item.picked}/{item.quantity}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="progress" className="mt-0 space-y-4">
                  <Card>
                    <CardHeader>
                      <h4 className="font-semibold flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-purple-500" />
                        Performance Stats
                      </h4>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                          <p className="text-2xl font-bold text-blue-600">2</p>
                          <p className="text-sm text-muted-foreground">Items Picked</p>
                        </div>
                        <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                          <p className="text-2xl font-bold text-green-600">22m</p>
                          <p className="text-sm text-muted-foreground">Time Elapsed</p>
                        </div>
                      </div>
                      <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                        <p className="text-2xl font-bold text-purple-600">5.5</p>
                        <p className="text-sm text-muted-foreground">Items per Hour</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="notes" className="mt-0 space-y-4">
                  <Card>
                    <CardHeader>
                      <h4 className="font-semibold flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-orange-500" />
                        Task Notes
                      </h4>
                    </CardHeader>
                    <CardContent>
                      <Textarea 
                        placeholder="Add notes about this task..."
                        className="min-h-[100px]"
                      />
                      <Button size="sm" className="mt-2">Save Notes</Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </ScrollArea>
          </Tabs>
        </div>

        {/* Pause Task Dialog */}
        <Dialog open={showPauseDialog} onOpenChange={setShowPauseDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Pause className="h-5 w-5 text-orange-500" />
                Pause Task
              </DialogTitle>
              <DialogDescription>
                Please select a reason for pausing this task.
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
                Complete Task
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
                    <span className="font-medium">{assignedTask?.taskNumber}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Items Picked</span>
                    <span className="font-medium">{assignedTask?.items}/6</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time Taken</span>
                    <span className="font-medium">22 minutes</span>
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

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Next Task Assignment</h3>
            <p className="text-sm text-muted-foreground">Your optimized next picking task</p>
          </div>
        </div>
      </div>

      {/* Task Details */}
      <div className="flex-1 p-6 space-y-6">
        {assignedTask && (
          <>
            {/* Task Overview Card */}
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xl font-semibold text-foreground">{assignedTask.taskNumber}</h4>
                      <Badge className={getPriorityColor(assignedTask.priority)}>
                        {assignedTask.priority} priority
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{assignedTask.orderNumber} • {assignedTask.merchant}</p>
                    <p className="text-sm text-muted-foreground">{assignedTask.description}</p>
                  </div>
                  <Badge className={getDifficultyColor(assignedTask.difficulty)}>
                    {assignedTask.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-muted-foreground">Items to pick:</span>
                      <span className="font-semibold text-foreground">{assignedTask.items}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Timer className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-muted-foreground">Estimated time:</span>
                      <span className="font-semibold text-foreground">{assignedTask.estimatedTime}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-muted-foreground">Zone:</span>
                      <span className="font-semibold text-foreground">{assignedTask.zone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-muted-foreground">Due by:</span>
                      <span className="font-semibold text-red-600">{assignedTask.dueTime}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Requirements */}
            {assignedTask.requirements && assignedTask.requirements.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <h5 className="font-semibold text-foreground flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-orange-500" />
                    Required Equipment
                  </h5>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    {assignedTask.requirements.map((req, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-muted-foreground">{req}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Performance Insight */}
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  <div>
                    <h6 className="font-semibold text-green-900">Performance Insight</h6>
                    <p className="text-sm text-green-700">
                      This task is well-suited to your picking speed and zone expertise. 
                      Expected completion: 15% faster than average.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <Button
                onClick={handleStartTask}
                disabled={isStarting}
                className="w-full h-12 text-lg bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 shadow-lg"
              >
                {isStarting ? (
                  <>
                    <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                    Starting Task...
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 mr-2" />
                    Start This Task
                  </>
                )}
              </Button>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleRequestDifferentTask}
                  className="flex-1"
                  disabled={isStarting}
                >
                  Request Different Task
                </Button>
                <Button
                  variant="outline"
                  onClick={onBack}
                  className="flex-1"
                  disabled={isStarting}
                >
                  Back to Menu
                </Button>
              </div>
            </div>

            {/* Task Tips */}
            <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <h6 className="font-semibold text-blue-900 mb-2">💡 Quick Tips</h6>
                <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                  <li>• Start with items closest to your current location</li>
                  <li>• Scan each item to confirm the correct SKU</li>
                  <li>• Use the handheld scanner for efficient tracking</li>
                  <li>• Mark any issues immediately in the system</li>
                </ul>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
