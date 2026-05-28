import { useState, useEffect } from "react";
import {
  Target,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  X,
  Zap,
  BarChart3,
  User,
  Package,
  Settings,
  RefreshCw,
  Play
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Separator } from "../../ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Alert, AlertDescription } from "../../ui/alert";
import { toast } from "sonner";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface Order {
  id: string;
  merchantName: string;
  status: "pending" | "picking" | "packing" | "packed" | "handover" | "shipped" | "delivered" | "exception" | "cancelled" | "returned";
  priority: "low" | "medium" | "high";
  assignedTo?: string;
  assignedStaff?: string;
  itemCount: number;
  estimatedCompletion: string;
  slaStatus: "on-time" | "at-risk" | "overdue";
  timeRemaining: string;
  location: string;
  deliveryPartner?: string;
  specialHandling?: string[];
  progress: number;
  createdAt: string;
  lastUpdated: string;
  exceptions?: string[];
}

interface Worker {
  id: string;
  name: string;
  role: "picker" | "packer" | "handler";
  status: "active" | "idle" | "break" | "offline";
  currentOrder?: string;
  ordersCompleted: number;
  efficiency: number;
  workload: number;
  skills: string[];
  shiftStart: string;
  shiftEnd: string;
  lastActivity: string;
  location: string;
}

interface Assignment {
  orderId: string;
  workerName: string;
  workerId: string;
  priority: number;
  estimatedTime: string;
  reason: string;
}

interface AutoAssignAllFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pendingOrders: Order[];
  availableWorkers: Worker[];
  onAssignmentComplete: (assignments: Assignment[]) => void;
}

type AssignmentStrategy = "workload-balanced" | "skill-based" | "priority-first" | "efficiency-optimized";

export function AutoAssignAllFlow({ 
  open, 
  onOpenChange, 
  pendingOrders, 
  availableWorkers, 
  onAssignmentComplete 
}: AutoAssignAllFlowProps) {
  const [currentStep, setCurrentStep] = useState<"overview" | "strategy" | "preview" | "processing" | "complete">("overview");
  const [selectedStrategy, setSelectedStrategy] = useState<AssignmentStrategy>("workload-balanced");
  const [selectedOrders, setSelectedOrders] = useState<string[]>(pendingOrders.map(o => o.id));
  const [selectedWorkers, setSelectedWorkers] = useState<string[]>(availableWorkers.map(w => w.id));
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [processing, setProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Reset state when dialog opens
  useEffect(() => {
    if (open) {
      setCurrentStep("overview");
      setSelectedOrders(pendingOrders.map(o => o.id));
      setSelectedWorkers(availableWorkers.map(w => w.id));
      setAssignments([]);
      setProcessing(false);
    }
  }, [open, pendingOrders, availableWorkers]);

  const strategies = [
    {
      id: "workload-balanced" as AssignmentStrategy,
      name: "Workload Balanced",
      description: "Distribute orders evenly across workers to balance workload",
      icon: BarChart3,
      benefits: ["Even distribution", "Prevents overload", "Consistent throughput"]
    },
    {
      id: "skill-based" as AssignmentStrategy,
      name: "Skill-Based Matching",
      description: "Match orders with workers based on specialized skills",
      icon: Target,
      benefits: ["Higher efficiency", "Fewer errors", "Quality optimization"]
    },
    {
      id: "priority-first" as AssignmentStrategy,
      name: "Priority First",
      description: "Assign high-priority orders to most efficient workers",
      icon: AlertTriangle,
      benefits: ["SLA compliance", "Merchant satisfaction", "Risk reduction"]
    },
    {
      id: "efficiency-optimized" as AssignmentStrategy,
      name: "Efficiency Optimized",
      description: "Maximize overall throughput based on worker efficiency",
      icon: Zap,
      benefits: ["Maximum speed", "Higher completion rate", "Cost effective"]
    }
  ];

  const generateAssignments = () => {
    const ordersToAssign = pendingOrders.filter(o => selectedOrders.includes(o.id));
    const workersToUse = availableWorkers.filter(w => selectedWorkers.includes(w.id));
    
    if (ordersToAssign.length === 0 || workersToUse.length === 0) {
      return [];
    }

    const newAssignments: Assignment[] = [];
    
    switch (selectedStrategy) {
      case "workload-balanced":
        // Sort workers by current workload (ascending)
        const sortedByWorkload = [...workersToUse].sort((a, b) => a.workload - b.workload);
        ordersToAssign.forEach((order, index) => {
          const worker = sortedByWorkload[index % sortedByWorkload.length];
          newAssignments.push({
            orderId: order.id,
            workerName: worker.name,
            workerId: worker.id,
            priority: getPriorityScore(order.priority),
            estimatedTime: calculateEstimatedTime(order, worker),
            reason: `Balanced workload assignment (${worker.workload}% current load)`
          });
        });
        break;

      case "skill-based":
        ordersToAssign.forEach(order => {
          // Find workers with matching skills
          const suitableWorkers = workersToUse.filter(worker => {
            if (order.specialHandling?.includes("Fragile") && worker.skills.includes("Fragile Items")) return true;
            if (order.specialHandling?.includes("Express") && worker.skills.includes("Express Orders")) return true;
            if (order.merchantName.includes("Electronics") && worker.skills.includes("Electronics")) return true;
            if (order.itemCount > 5 && worker.skills.includes("Heavy Items")) return true;
            return worker.skills.includes("Standard Packing") || worker.role === "picker";
          });
          
          const bestWorker = suitableWorkers.length > 0 
            ? suitableWorkers.reduce((best, current) => current.efficiency > best.efficiency ? current : best)
            : workersToUse.reduce((best, current) => current.workload < best.workload ? current : best);
          
          newAssignments.push({
            orderId: order.id,
            workerName: bestWorker.name,
            workerId: bestWorker.id,
            priority: getPriorityScore(order.priority),
            estimatedTime: calculateEstimatedTime(order, bestWorker),
            reason: suitableWorkers.length > 0 
              ? `Skill match: ${bestWorker.skills.join(", ")}` 
              : `Best available (${bestWorker.efficiency}% efficiency)`
          });
        });
        break;

      case "priority-first":
        // Sort orders by priority (urgent first)
        const sortedByPriority = [...ordersToAssign].sort((a, b) => 
          getPriorityScore(b.priority) - getPriorityScore(a.priority)
        );
        // Sort workers by efficiency (descending)
        const sortedByEfficiency = [...workersToUse].sort((a, b) => b.efficiency - a.efficiency);
        
        sortedByPriority.forEach((order, index) => {
          const worker = sortedByEfficiency[index % sortedByEfficiency.length];
          newAssignments.push({
            orderId: order.id,
            workerName: worker.name,
            workerId: worker.id,
            priority: getPriorityScore(order.priority),
            estimatedTime: calculateEstimatedTime(order, worker),
            reason: `High priority → efficient worker (${worker.efficiency}% efficiency)`
          });
        });
        break;

      case "efficiency-optimized":
        // Calculate efficiency scores for each worker-order combination
        const combinations: { order: Order; worker: Worker; score: number }[] = [];
        ordersToAssign.forEach(order => {
          workersToUse.forEach(worker => {
            const score = calculateEfficiencyScore(order, worker);
            combinations.push({ order, worker, score });
          });
        });
        
        // Sort by score (descending) and assign greedily
        combinations.sort((a, b) => b.score - a.score);
        const assignedOrders = new Set<string>();
        const assignedWorkers = new Set<string>();
        
        combinations.forEach(({ order, worker, score }) => {
          if (!assignedOrders.has(order.id) && !assignedWorkers.has(worker.id)) {
            assignedOrders.add(order.id);
            assignedWorkers.add(worker.id);
            newAssignments.push({
              orderId: order.id,
              workerName: worker.name,
              workerId: worker.id,
              priority: getPriorityScore(order.priority),
              estimatedTime: calculateEstimatedTime(order, worker),
              reason: `Optimized match (score: ${score.toFixed(1)})`
            });
          }
        });
        break;
    }

    return newAssignments.sort((a, b) => b.priority - a.priority);
  };

  const getPriorityScore = (priority: Order["priority"]): number => {
    switch (priority) {
      case "high": return 4;
      case "medium": return 2;
      case "low": return 1;
      default: return 1;
    }
  };

  const calculateEstimatedTime = (order: Order, worker: Worker): string => {
    const baseTime = order.itemCount * 5; // 5 minutes per item base
    const efficiencyMultiplier = worker.efficiency / 100;
    const adjustedTime = baseTime / efficiencyMultiplier;
    
    const hours = Math.floor(adjustedTime / 60);
    const minutes = Math.round(adjustedTime % 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  const calculateEfficiencyScore = (order: Order, worker: Worker): number => {
    let score = worker.efficiency;
    
    // Workload penalty
    score -= worker.workload * 0.5;
    
    // Skill bonus
    let skillBonus = 0;
    if (order.specialHandling?.includes("Fragile") && worker.skills.includes("Fragile Items")) skillBonus += 20;
    if (order.specialHandling?.includes("Express") && worker.skills.includes("Express Orders")) skillBonus += 15;
    if (order.merchantName.includes("Electronics") && worker.skills.includes("Electronics")) skillBonus += 10;
    if (order.itemCount > 5 && worker.skills.includes("Heavy Items")) skillBonus += 10;
    
    // Priority alignment
    if (order.priority === "high" && worker.efficiency > 90) skillBonus += 15;
    
    return score + skillBonus;
  };

  const handleStrategyChange = (strategy: AssignmentStrategy) => {
    setSelectedStrategy(strategy);
  };

  const handleOrderSelection = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders(prev => [...prev, orderId]);
    } else {
      setSelectedOrders(prev => prev.filter(id => id !== orderId));
    }
  };

  const handleWorkerSelection = (workerId: string, checked: boolean) => {
    if (checked) {
      setSelectedWorkers(prev => [...prev, workerId]);
    } else {
      setSelectedWorkers(prev => prev.filter(id => id !== workerId));
    }
  };

  const handlePreview = () => {
    const newAssignments = generateAssignments();
    setAssignments(newAssignments);
    setCurrentStep("preview");
  };

  const handleExecuteAssignments = async () => {
    setCurrentStep("processing");
    setProcessing(true);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onAssignmentComplete(assignments);
    setCurrentStep("complete");
    setProcessing(false);
  };

  const getPriorityColor = (priority: Order["priority"]) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "low": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getWorkerStatusColor = (status: Worker["status"]) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "idle": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "break": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "offline": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "overview":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-primary" />
                    Pending Orders
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{pendingOrders.length}</div>
                  <p className="text-muted-foreground">Orders awaiting assignment</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    Available Workers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{availableWorkers.length}</div>
                  <p className="text-muted-foreground">Workers ready for tasks</p>
                </CardContent>
              </Card>
            </div>

            {pendingOrders.length === 0 && (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  No pending orders found. All orders are currently assigned or completed.
                </AlertDescription>
              </Alert>
            )}

            {availableWorkers.length === 0 && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  No available workers found. All workers are currently at capacity or offline.
                </AlertDescription>
              </Alert>
            )}

            {pendingOrders.length > 0 && availableWorkers.length > 0 && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Order Distribution Preview</h4>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <span className="font-medium">{pendingOrders.filter(o => o.priority === "high").length}</span>
                      <span className="text-muted-foreground ml-1">Urgent</span>
                    </div>
                    <div>
                      <span className="font-medium">{pendingOrders.filter(o => o.priority === "high").length}</span>
                      <span className="text-muted-foreground ml-1">High</span>
                    </div>
                    <div>
                      <span className="font-medium">{pendingOrders.filter(o => o.priority === "medium").length}</span>
                      <span className="text-muted-foreground ml-1">Medium</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Worker Capacity Overview</h4>
                  <div className="space-y-2">
                    {availableWorkers.slice(0, 3).map(worker => (
                      <div key={worker.id} className="flex items-center justify-between">
                        <span className="text-sm">{worker.name}</span>
                        <div className="flex items-center gap-2">
                          <Progress value={worker.workload} className="w-16 h-2" />
                          <span className="text-xs text-muted-foreground w-8">{worker.workload}%</span>
                        </div>
                      </div>
                    ))}
                    {availableWorkers.length > 3 && (
                      <div className="text-xs text-muted-foreground">
                        +{availableWorkers.length - 3} more workers available
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case "strategy":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4">Choose Assignment Strategy</h3>
              <div className="grid grid-cols-1 gap-4">
                {strategies.map((strategy) => (
                  <Card 
                    key={strategy.id} 
                    className={`cursor-pointer transition-all ${
                      selectedStrategy === strategy.id 
                        ? 'ring-2 ring-primary border-primary' 
                        : 'hover:border-primary/50'
                    }`}
                    onClick={() => handleStrategyChange(strategy.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-lg ${selectedStrategy === strategy.id ? 'bg-primary text-white' : 'bg-muted'}`}>
                          <strategy.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{strategy.name}</h4>
                            {selectedStrategy === strategy.id && (
                              <CheckCircle className="w-4 h-4 text-primary" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{strategy.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {strategy.benefits.map((benefit, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {benefit}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-3">Select Orders to Assign</h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {pendingOrders.filter(order => !order.assignedTo || order.assignedTo === "").map(order => (
                    <div key={order.id} className="flex items-center space-x-3">
                      <Checkbox 
                        id={order.id}
                        checked={selectedOrders.includes(order.id)}
                        onCheckedChange={(checked) => handleOrderSelection(order.id, checked as boolean)}
                      />
                      <label htmlFor={order.id} className="flex-1 text-sm cursor-pointer">
                        <span className="font-medium">{order.id}</span>
                        <span className="text-muted-foreground ml-2">{order.merchantName}</span>
                        <Badge className={`ml-2 ${getPriorityColor(order.priority)}`} variant="secondary">
                          {order.priority}
                        </Badge>
                      </label>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {selectedOrders.length} of {pendingOrders.length} orders selected
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-3">Select Workers to Include</h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {availableWorkers.map(worker => (
                    <div key={worker.id} className="flex items-center space-x-3">
                      <Checkbox 
                        id={worker.id}
                        checked={selectedWorkers.includes(worker.id)}
                        onCheckedChange={(checked) => handleWorkerSelection(worker.id, checked as boolean)}
                      />
                      <label htmlFor={worker.id} className="flex-1 text-sm cursor-pointer">
                        <span className="font-medium">{worker.name}</span>
                        <Badge className={`ml-2 ${getWorkerStatusColor(worker.status)}`} variant="secondary">
                          {worker.status}
                        </Badge>
                        <span className="text-muted-foreground ml-2">{worker.workload}% load</span>
                      </label>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {selectedWorkers.length} of {availableWorkers.length} workers selected
                </p>
              </div>
            </div>
          </div>
        );

      case "preview":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Assignment Preview</h3>
              <Badge variant="outline">{assignments.length} assignments</Badge>
            </div>

            {assignments.length === 0 ? (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  No assignments could be generated with the current selection. Please check your order and worker selections.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {assignments.map((assignment, index) => {
                  const order = pendingOrders.find(o => o.id === assignment.orderId);
                  const worker = availableWorkers.find(w => w.id === assignment.workerId);
                  
                  return (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{assignment.orderId}</span>
                            <ArrowRight className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{assignment.workerName}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getPriorityColor(order?.priority || "medium")} variant="secondary">
                              {order?.priority}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              <Clock className="w-3 h-3 mr-1" />
                              {assignment.estimatedTime}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div>{order?.merchantName} • {order?.itemCount} items</div>
                          <div>{assignment.reason}</div>
                          {worker && (
                            <div>Worker: {worker.efficiency}% efficiency, {worker.workload}% current load</div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        );

      case "processing":
        return (
          <div className="space-y-6 text-center">
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary"></div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Processing Assignments</h3>
              <p className="text-muted-foreground">
                Executing {assignments.length} order assignments...
              </p>
            </div>
            <Progress value={processing ? 50 : 100} className="w-full" />
          </div>
        );

      case "complete":
        return (
          <div className="space-y-6 text-center">
            <div className="flex justify-center">
              <div className="rounded-full bg-transparent dark:bg-green-950/30 p-4">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Assignment Complete!</h3>
              <p className="text-muted-foreground">
                Successfully assigned {assignments.length} orders to available workers.
              </p>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <div className="text-sm space-y-1">
                <div><strong>Strategy Used:</strong> {strategies.find(s => s.id === selectedStrategy)?.name}</div>
                <div><strong>Orders Assigned:</strong> {assignments.length}</div>
                <div><strong>Workers Involved:</strong> {new Set(assignments.map(a => a.workerId)).size}</div>
                <div><strong>Est. Completion:</strong> {assignments.length > 0 ? Math.max(...assignments.map(a => parseInt(a.estimatedTime))) : 0}m</div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getStepButtons = () => {
    switch (currentStep) {
      case "overview":
        return (
          <Button 
            onClick={() => setCurrentStep("strategy")}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
            disabled={pendingOrders.length === 0 || availableWorkers.length === 0}
          >
            Configure Assignment
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        );
      case "strategy":
        return (
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setCurrentStep("overview")}
            >
              Back
            </Button>
            <Button 
              onClick={handlePreview}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              disabled={selectedOrders.length === 0 || selectedWorkers.length === 0}
            >
              Preview Assignments
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        );
      case "preview":
        return (
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setCurrentStep("strategy")}
            >
              Back
            </Button>
            <Button 
              onClick={handleExecuteAssignments}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              disabled={assignments.length === 0}
            >
              Execute Assignments
            </Button>
          </div>
        );
      case "processing":
        return null; // No buttons during processing
      case "complete":
        return (
          <Button 
            onClick={() => onOpenChange(false)}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
          >
            Done
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
        <AsyncDataContainer isLoading={isLoading} error={null}>
          <DialogHeader>
            <DialogTitle>Auto-Assign All Orders</DialogTitle>
            <DialogDescription>
              Automatically assign pending orders to available workers using intelligent strategies
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {renderStepContent()}
          </div>

          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              Step {currentStep === "overview" ? "1" : currentStep === "strategy" ? "2" : currentStep === "preview" ? "3" : currentStep === "processing" ? "4" : "5"} of 5
            </div>
            <div className="flex gap-2">
              {currentStep !== "processing" && currentStep !== "complete" && (
                <Button
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                >
                  Cancel
                </Button>
              )}
              {getStepButtons()}
            </div>
          </div>
        </AsyncDataContainer>
      </DialogContent>
    </Dialog>
  );
}
