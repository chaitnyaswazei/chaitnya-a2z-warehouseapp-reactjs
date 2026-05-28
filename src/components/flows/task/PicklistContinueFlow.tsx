import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Checkbox } from "../../ui/checkbox";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { 
  Play,
  CheckCircle,
  Package,
  MapPin,
  Clock,
  Target,
  Activity,
  Zap,
  Route,
  Scan,
  Camera,
  AlertTriangle,
  CheckSquare,
  Timer,
  User,
  ArrowLeft,
  RefreshCw,
  Info,
  Award,
  TrendingUp,
  Navigation,
  QrCode
} from "lucide-react";
import { UserRole } from "../../../App";

interface PicklistContinueFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  picklistData?: {
    id: string;
    taskNumber: string;
    orderNumber: string;
    merchant: string;
    assignedTo: string;
    zone: string;
    totalItems: number;
    completedItems: number;
    progress: number;
    dueTime: string;
    startedAt: string;
    items: PicklistItem[];
    estimatedTimeRemaining: string;
    lastPauseReason?: string;
    lastPauseTime?: string;
    totalPauseTime?: number;
  };
}

interface PicklistItem {
  id: string;
  sku: string;
  name: string;
  location: string;
  quantity: number;
  picked: number;
  status: 'pending' | 'picking' | 'completed' | 'issue';
  priority: 'low' | 'medium' | 'high';
  notes?: string;
}

interface ScanResult {
  sku: string;
  location: string;
  verified: boolean;
  timestamp: string;
}

type FlowStep = 'resume-overview' | 'picking-interface' | 'item-scan' | 'complete-task' | 'task-completed';

const mockPicklistData = {
  id: "PL-001",
  taskNumber: "PICK-2024-001",
  orderNumber: "ORD-2024-001",
  merchant: "TechStore Plus",
  assignedTo: "John Smith",
  zone: "Zone A",
  totalItems: 8,
  completedItems: 5,
  progress: 62,
  dueTime: "14:30",
  startedAt: "2024-01-15T13:00:00Z",
  estimatedTimeRemaining: "18 minutes",
  lastPauseReason: "Equipment Issue",
  lastPauseTime: "5 minutes ago",
  totalPauseTime: 12,
  items: [
    {
      id: "1",
      sku: "IPAD-PRO-128",
      name: "iPad Pro 128GB Space Gray",
      location: "A1-B2-S3",
      quantity: 2,
      picked: 2,
      status: "completed" as const,
      priority: "medium" as const
    },
    {
      id: "2", 
      sku: "IPHONE-15-BLK",
      name: "iPhone 15 128GB Black",
      location: "A2-C1-S2",
      quantity: 3,
      picked: 3,
      status: "completed" as const,
      priority: "high" as const
    },
    {
      id: "3",
      sku: "AIRPODS-PRO",
      name: "AirPods Pro (2nd Gen)",
      location: "B1-A3-S1",
      quantity: 2,
      picked: 0,
      status: "picking" as const,
      priority: "medium" as const
    },
    {
      id: "4",
      sku: "MACBOOK-AIR",
      name: "MacBook Air M2 13-inch",
      location: "C1-D2-S4",
      quantity: 1,
      picked: 0,
      status: "pending" as const,
      priority: "medium" as const
    }
  ]
};

export function PicklistContinueFlow({ 
  onBack, 
  onClose, 
  currentRole,
  picklistData = mockPicklistData 
}: PicklistContinueFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>('resume-overview');
  const [selectedItem, setSelectedItem] = useState<PicklistItem | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [pickingItems, setPickingItems] = useState<PicklistItem[]>(picklistData.items);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pickingProgress, setPickingProgress] = useState(0);
  const [showItemDetails, setShowItemDetails] = useState(false);
  const [itemNotes, setItemNotes] = useState("");
  const [taskStartTime, setTaskStartTime] = useState<string | null>(null);
  const [currentPickingTime, setCurrentPickingTime] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Timer for loading state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Timer for current picking session
  useEffect(() => {
    if (currentStep === 'picking-interface' && !taskStartTime) {
      setTaskStartTime(new Date().toISOString());
    }

    if (taskStartTime) {
      const interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - new Date(taskStartTime).getTime()) / 60000);
        setCurrentPickingTime(elapsed);
      }, 60000);

      return () => clearInterval(interval);
    }
  }, [taskStartTime, currentStep]);

  const handleResumeTask = async () => {
    setIsProcessing(true);
    setPickingProgress(0);

    const steps = [
      { progress: 25, message: "Loading task data..." },
      { progress: 50, message: "Verifying inventory locations..." },
      { progress: 75, message: "Preparing picking interface..." },
      { progress: 100, message: "Ready to continue picking!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setPickingProgress(step.progress);
    }

    setIsProcessing(false);
    setCurrentStep('picking-interface');
  };

  const handleItemPick = (itemId: string, quantity?: number) => {
    setPickingItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const pickedAmount = quantity || item.quantity;
        const newPicked = Math.min(item.picked + pickedAmount, item.quantity);
        const isCompleted = newPicked >= item.quantity;
        
        return {
          ...item,
          picked: newPicked,
          status: isCompleted ? 'completed' : item.status
        };
      }
      return item;
    }));

    // Check if all items are completed
    const updatedItems = pickingItems.map(item => {
      if (item.id === itemId) {
        const pickedAmount = quantity || item.quantity;
        const newPicked = Math.min(item.picked + pickedAmount, item.quantity);
        return { ...item, picked: newPicked };
      }
      return item;
    });

    const allCompleted = updatedItems.every(item => item.picked >= item.quantity);
    if (allCompleted) {
      setCurrentStep('complete-task');
    }
  };

  const handleScanItem = async (item: PicklistItem) => {
    setSelectedItem(item);
    setIsScanning(true);
    
    // Simulate scanning process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock scan result
    setScanResult({
      sku: item.sku,
      location: item.location,
      verified: true,
      timestamp: new Date().toISOString()
    });
    
    setIsScanning(false);
    setCurrentStep('item-scan');
  };

  const handleCompleteTask = async () => {
    setIsProcessing(true);
    
    // Simulate task completion
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setCurrentStep('task-completed');

    // Auto-close after showing completion
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const getNextItem = () => {
    return pickingItems.find(item => item.status === 'picking') || 
           pickingItems.find(item => item.status === 'pending');
  };

  const getRemainingItems = () => {
    return pickingItems.filter(item => item.status !== 'completed');
  };

  const getCompletedItems = () => {
    return pickingItems.filter(item => item.status === 'completed');
  };

  const calculateProgress = () => {
    const completed = pickingItems.reduce((sum, item) => sum + item.picked, 0);
    const total = pickingItems.reduce((sum, item) => sum + item.quantity, 0);
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const renderResumeOverview = () => (
    <div className="space-y-6">

      {/* Task Summary */}
      <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{picklistData.taskNumber}</span>
            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
              {calculateProgress()}% Complete
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Order:</span>
              <div className="font-medium">{picklistData.orderNumber}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Merchant:</span>
              <div className="font-medium">{picklistData.merchant}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Zone:</span>
              <div className="font-medium">{picklistData.zone}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Due Time:</span>
              <div className="font-medium">{picklistData.dueTime}</div>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress:</span>
              <span>{getCompletedItems().length}/{picklistData.totalItems} items</span>
            </div>
            <Progress value={calculateProgress()} className="h-2" />
            <div className="text-xs text-muted-foreground">
              {getRemainingItems().length} items remaining
            </div>
          </div>

          {picklistData.lastPauseReason && (
            <Alert>
              <Clock className="h-4 w-4" />
              <AlertDescription>
                Last paused {picklistData.lastPauseTime} for: <strong>{picklistData.lastPauseReason}</strong>
                {picklistData.totalPauseTime && ` (Total pause time: ${formatTime(picklistData.totalPauseTime)})`}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Next Items Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Next Items to Pick
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            error={null}
          >
            <div className="space-y-3">
              {getRemainingItems().slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  item.priority === 'high' ? 'bg-transparent dark:bg-red-950/30 text-red-600' : 'bg-transparent dark:bg-blue-950/30 text-blue-600'
                }`}>
                  <Package className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.sku} • Qty: {item.quantity} • {item.location}
                  </div>
                </div>
                {item.priority === 'high' && (
                  <Badge className="bg-transparent dark:bg-red-950/30 text-red-700 text-xs">Priority</Badge>
                )}
              </div>
            ))}
              {getRemainingItems().length > 3 && (
                <div className="text-center text-sm text-muted-foreground">
                  +{getRemainingItems().length - 3} more items
                </div>
              )}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>

      {/* Performance Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Your Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">
                {getCompletedItems().length}
              </div>
              <div className="text-xs text-muted-foreground">Items Picked</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {picklistData.estimatedTimeRemaining}
              </div>
              <div className="text-xs text-muted-foreground">Est. Remaining</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">92%</div>
              <div className="text-xs text-muted-foreground">Accuracy Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          onClick={handleResumeTask}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Loading...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Resume Picking
            </>
          )}
        </Button>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </div>
  );

  const renderPickingInterface = () => {
    const nextItem = getNextItem();
    
    return (
      <div className="space-y-4">
        {/* Current Status */}
        <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                  <Activity className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-900">Picking in Progress</h4>
                  <p className="text-sm text-green-700">
                    Session time: {formatTime(currentPickingTime)}
                  </p>
                </div>
              </div>
              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                {calculateProgress()}% Complete
              </Badge>
            </div>
            <Progress value={calculateProgress()} className="mt-3 h-2" />
          </CardContent>
        </Card>

        {/* Next Item Focus */}
        {nextItem && (
          <Card className="border-2 border-blue-300 bg-transparent dark:bg-blue-950/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-blue-600" />
                Next Item
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <Package className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{nextItem.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{nextItem.sku}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <span className="font-medium text-blue-600">{nextItem.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package className="w-3 h-3 text-muted-foreground" />
                      <span>Qty: {nextItem.quantity}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600"
                  onClick={() => handleScanItem(nextItem)}
                >
                  <Scan className="w-4 h-4 mr-2" />
                  Scan Item
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleItemPick(nextItem.id)}
                >
                  <CheckSquare className="w-4 h-4 mr-2" />
                  Quick Pick
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* All Items List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5" />
              All Items ({getCompletedItems().length}/{picklistData.totalItems})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pickingItems.map((item) => (
                <div 
                  key={item.id} 
                  className={`p-3 rounded-lg border-2 transition-all ${
                    item.status === 'completed' 
                      ? 'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20' 
                      : item.status === 'picking'
                      ? 'border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20'
                      : 'border-border bg-muted'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox 
                      checked={item.status === 'completed'}
                      onCheckedChange={() => handleItemPick(item.id)}
                      className="h-5 w-5"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h5 className="font-medium text-foreground">{item.name}</h5>
                        {item.priority === 'high' && (
                          <Badge className="bg-transparent dark:bg-red-950/30 text-red-700 text-xs">
                            Priority
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
                          {item.sku}
                        </span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{item.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Package className="w-3 h-3" />
                          <span>
                            {item.picked}/{item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.status === 'completed' && (
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Complete
                        </Badge>
                      )}
                      {item.status === 'picking' && (
                        <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                          <Activity className="w-3 h-3 mr-1" />
                          Picking
                        </Badge>
                      )}
                      {item.status === 'pending' && (
                        <Badge variant="secondary">
                          <Clock className="w-3 h-3 mr-1" />
                          Pending
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderItemScan = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          {isScanning ? (
            <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
          ) : (
            <QrCode className="w-8 h-8 text-blue-600" />
          )}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {isScanning ? "Scanning Item..." : "Scan Result"}
        </h3>
        <p className="text-muted-foreground">
          {isScanning ? "Hold steady while scanning" : "Verification complete"}
        </p>
      </div>

      {selectedItem && scanResult && !isScanning && (
        <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h4 className="font-semibold text-green-900">Item Verified Successfully</h4>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Item:</span>
                <span className="font-medium">{selectedItem.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">SKU:</span>
                <span className="font-mono text-sm">{selectedItem.sku}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-medium">{selectedItem.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity:</span>
                <span className="font-medium">{selectedItem.quantity}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!isScanning && (
        <div className="flex gap-3">
          <Button
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
            onClick={() => {
              if (selectedItem) {
                handleItemPick(selectedItem.id);
                setCurrentStep('picking-interface');
              }
            }}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Confirm Pick
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setCurrentStep('picking-interface')}
          >
            Back to List
          </Button>
        </div>
      )}
    </div>
  );

  const renderCompleteTask = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Award className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Complete</h3>
        <p className="text-muted-foreground">
          All items have been picked. Review and complete the task.
        </p>
      </div>

      {/* Completion Summary */}
      <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Task Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-card rounded-lg">
              <div className="text-2xl font-bold text-green-600">{picklistData.totalItems}</div>
              <div className="text-sm text-muted-foreground">Items Picked</div>
            </div>
            <div className="text-center p-3 bg-card rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {formatTime(currentPickingTime + (picklistData.totalPauseTime || 0))}
              </div>
              <div className="text-sm text-muted-foreground">Total Time</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Picking Accuracy:</span>
              <span className="font-medium text-green-600">100%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Performance vs Target:</span>
              <span className="font-medium text-green-600">+8% faster</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items Review */}
      <Card>
        <CardHeader>
          <CardTitle>Items Completed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {getCompletedItems().map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-2 bg-muted rounded">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="flex-1 text-sm">{item.name}</span>
                <span className="text-xs text-muted-foreground">Qty: {item.picked}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          onClick={handleCompleteTask}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Completing Task...
            </>
          ) : (
            <>
              <Award className="w-4 h-4 mr-2" />
              Complete Task
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderTaskCompleted = () => (
    <div className="space-y-6 text-center">
      <div className="w-20 h-20 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
        <Award className="w-10 h-10 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-xl font-semibold text-green-900 mb-2">Task Completed!</h3>
        <p className="text-muted-foreground">
          Excellent work! The picking task has been successfully completed.
        </p>
      </div>

      <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">{picklistData.totalItems}</div>
              <div className="text-xs text-green-700">Items</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">100%</div>
              <div className="text-xs text-blue-700">Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">⭐</div>
              <div className="text-xs text-purple-700">Excellent</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          This task has been marked as complete and removed from your active tasks list.
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Preparing Task</h3>
        <p className="text-muted-foreground">Loading your picking interface...</p>
      </div>

      <div className="space-y-2">
        <Progress value={pickingProgress} className="w-full max-w-md mx-auto" />
        <div className="text-sm text-muted-foreground">{pickingProgress}% complete</div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col max-h-[90vh]">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Play className="w-5 h-5" />
              Continue Picking Task
            </h2>
            <p className="text-sm text-muted-foreground">
              {currentStep === 'resume-overview' && 'Review and resume your task'}
              {currentStep === 'picking-interface' && 'Pick items according to location order'}
              {currentStep === 'item-scan' && 'Verify item details'}
              {currentStep === 'complete-task' && 'Review and complete task'}
              {currentStep === 'task-completed' && 'Task successfully completed'}
            </p>
          </div>

        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden min-h-0">
        <ScrollArea className="h-full">
          <div className="p-4">
            {isProcessing && currentStep === 'resume-overview' ? renderProcessingStep() :
             currentStep === 'resume-overview' ? renderResumeOverview() :
             currentStep === 'picking-interface' ? renderPickingInterface() :
             currentStep === 'item-scan' ? renderItemScan() :
             currentStep === 'complete-task' ? renderCompleteTask() :
             currentStep === 'task-completed' ? renderTaskCompleted() : null}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
