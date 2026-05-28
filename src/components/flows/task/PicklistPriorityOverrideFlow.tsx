import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  AlertTriangle,
  Clock,
  Zap,
  Target,
  CheckCircle,
  TrendingUp,
  User,
  Package,
  MapPin,
  Calendar,
  ArrowLeft,
  RefreshCw,
  X,
  Info,
  Star,
  Timer,
  Activity,
  Bell,
  AlertCircle
} from "lucide-react";
import { UserRole } from "../../../App";

interface PicklistPriorityOverrideFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface PriorityTask {
  id: string;
  orderNumber: string;
  merchant: string;
  currentPriority: 'low' | 'low' | 'medium' | 'high';
  assignedTo: string;
  itemCount: number;
  estimatedTime: number;
  zone: string;
  dueTime: string;
  status: 'pending' | 'in-progress' | 'paused';
  originalDueTime: string;
  merchantType: 'standard' | 'premium' | 'enterprise';
  selected?: boolean;
}

interface PriorityOverride {
  newPriority: 'high';
  reason: string;
  notifyTeam: boolean;
  adjustDueTimes: boolean;
  escalateToSupervisor: boolean;
  customMessage: string;
}

type FlowStep = 'select-tasks' | 'set-priority' | 'confirm-override' | 'processing' | 'completed';

const mockTasks: PriorityTask[] = [
  {
    id: "PL-001",
    orderNumber: "ORD-001",
    merchant: "TechCorp Solutions",
    currentPriority: "medium",
    assignedTo: "John Smith",
    itemCount: 15,
    estimatedTime: 45,
    zone: "Zone A",
    dueTime: "16:30",
    status: "in-progress",
    originalDueTime: "17:00",
    merchantType: "enterprise"
  },
  {
    id: "PL-002",
    orderNumber: "ORD-003",
    merchant: "Quick Mart",
    currentPriority: "low",
    assignedTo: "Sarah Johnson",
    itemCount: 23,
    estimatedTime: 60,
    zone: "Zone B",
    dueTime: "17:15",
    status: "pending",
    originalDueTime: "17:15",
    merchantType: "standard"
  },
  {
    id: "PL-004",
    orderNumber: "ORD-007",
    merchant: "Food Haven",
    currentPriority: "medium",
    assignedTo: "Lisa Wang",
    itemCount: 19,
    estimatedTime: 50,
    zone: "Zone C",
    dueTime: "15:45",
    status: "paused",
    originalDueTime: "16:00",
    merchantType: "premium"
  },
  {
    id: "PL-005",
    orderNumber: "ORD-009",
    merchant: "Retail Express",
    currentPriority: "high",
    assignedTo: "Mike Chen",
    itemCount: 8,
    estimatedTime: 30,
    zone: "Zone A",
    dueTime: "14:30",
    status: "pending",
    originalDueTime: "15:00",
    merchantType: "enterprise"
  }
];

const priorityReasons = [
  { id: "merchant-escalation", label: "Merchant Escalation", description: "Merchant complaint or urgent request" },
  { id: "sla-risk", label: "SLA Risk", description: "Risk of missing service level agreement" },
  { id: "high-value-merchant", label: "High-Value Merchant", description: "Enterprise or premium merchant priority" },
  { id: "supply-shortage", label: "Supply Shortage", description: "Limited inventory availability" },
  { id: "operational-efficiency", label: "Operational Efficiency", description: "Optimize workflow and resources" },
  { id: "management-directive", label: "Management Directive", description: "Direct instruction from leadership" },
  { id: "time-sensitive", label: "Time Sensitive", description: "Urgent delivery deadline" },
  { id: "other", label: "Other", description: "Custom reason not listed" }
];

export function PicklistPriorityOverrideFlow({ 
  onBack, 
  onClose, 
  currentRole 
}: PicklistPriorityOverrideFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>('select-tasks');
  const [selectedTasks, setSelectedTasks] = useState<PriorityTask[]>([]);
  const [priorityOverride, setPriorityOverride] = useState<PriorityOverride>({
    newPriority: 'high',
    reason: '',
    notifyTeam: true,
    adjustDueTimes: true,
    escalateToSupervisor: false,
    customMessage: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [overrideComplete, setOverrideComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      case 'medium': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      default: return 'bg-muted text-foreground border-border';
    }
  };

  const getMerchantTypeColor = (type: string) => {
    switch (type) {
      case 'enterprise': return 'bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400';
      case 'premium': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'standard': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const handleTaskSelect = (task: PriorityTask) => {
    const isSelected = selectedTasks.some(t => t.id === task.id);
    if (isSelected) {
      setSelectedTasks(prev => prev.filter(t => t.id !== task.id));
    } else {
      setSelectedTasks(prev => [...prev, task]);
    }
  };

  const handleBulkSelect = (selectAll: boolean) => {
    if (selectAll) {
      // Only select tasks that can be upgraded in priority
      const eligibleTasks = mockTasks.filter(task => 
        task.currentPriority === 'low' || task.currentPriority === 'medium'
      );
      setSelectedTasks(eligibleTasks);
    } else {
      setSelectedTasks([]);
    }
  };

  const calculateImpact = () => {
    const totalTasks = selectedTasks.length;
    const affectedAssignees = new Set(selectedTasks.map(task => task.assignedTo)).size;
    const estimatedTimeReduction = selectedTasks.reduce((sum, task) => {
      return sum + (task.estimatedTime * 0.15); // Assuming 15% time reduction due to priority
    }, 0);

    return {
      totalTasks,
      affectedAssignees,
      estimatedTimeReduction: Math.round(estimatedTimeReduction)
    };
  };

  const handlePriorityOverride = async () => {
    setIsProcessing(true);
    setProcessingProgress(0);
    setCurrentStep('processing');

    const steps = [
      { progress: 20, message: "Validating priority changes..." },
      { progress: 40, message: "Updating task priorities..." },
      { progress: 60, message: "Recalculating schedules..." },
      { progress: 80, message: "Notifying team members..." },
      { progress: 100, message: "Priority override completed!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessingProgress(step.progress);
    }

    setIsProcessing(false);
    setOverrideComplete(true);
    setCurrentStep('completed');
  };

  const renderSelectTasks = () => (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex-shrink-0">
        <h3 className="text-lg font-semibold text-foreground mb-2">Select Tasks for Priority Override</h3>
        <p className="text-muted-foreground text-sm">
          Choose tasks that need immediate priority adjustment due to urgent circumstances.
        </p>
      </div>

      {/* Alert for Priority Override */}
      <Alert className="flex-shrink-0">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription className="text-sm">
          <strong>Priority Override</strong> - This action will restructure task schedules and may impact team workload balance. Use only when necessary.
        </AlertDescription>
      </Alert>

      {/* Bulk Actions */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleBulkSelect(true)}
          >
            Select Eligible
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleBulkSelect(false)}
          >
            Clear All
          </Button>
          {selectedTasks.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {selectedTasks.length} task{selectedTasks.length > 1 ? 's' : ''} selected
            </Badge>
          )}
        </div>
        
        {selectedTasks.length > 0 && (
          <Button
            className="bg-gradient-to-r from-orange-600 to-red-600 text-white text-sm"
            onClick={() => setCurrentStep('set-priority')}
            size="sm"
          >
            Set Priority Override
            <AlertTriangle className="w-3 h-3 ml-2" />
          </Button>
        )}
      </div>

      {/* Impact Preview - Show when tasks are selected */}
      {selectedTasks.length > 0 && (
        <Card className="bg-transparent dark:bg-orange-950/20 border-orange-200 dark:border-orange-800 flex-shrink-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Override Impact</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div>
                <div className="text-lg font-bold text-orange-600">{calculateImpact().totalTasks}</div>
                <div className="text-muted-foreground">Tasks</div>
              </div>
              <div>
                <div className="text-lg font-bold text-red-600">{calculateImpact().affectedAssignees}</div>
                <div className="text-muted-foreground">Members</div>
              </div>
              <div>
                <div className="text-lg font-bold text-green-600">-{calculateImpact().estimatedTimeReduction}m</div>
                <div className="text-muted-foreground">Time Saved</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tasks List */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="space-y-2">
          {mockTasks.map((task) => {
            const canUpgrade = task.currentPriority === 'low' || task.currentPriority === 'medium';
            
            return (
              <Card 
                key={task.id}
                className={`cursor-pointer transition-all border flex-shrink-0 ${
                  selectedTasks.some(t => t.id === task.id)
                    ? 'border-orange-300 bg-transparent dark:bg-orange-950/20'
                    : canUpgrade
                    ? 'border-border hover:border-border'
                    : 'border-border bg-muted opacity-60'
                }`}
                onClick={() => canUpgrade && handleTaskSelect(task)}
              >
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    {canUpgrade && (
                      <Checkbox
                        checked={selectedTasks.some(t => t.id === task.id)}
                        onChange={() => {}} // Handled by card click
                        className="h-4 w-4 mt-1 flex-shrink-0"
                      />
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <h4 className="font-semibold text-foreground text-sm">{task.id}</h4>
                        <Badge className={getPriorityColor(task.currentPriority)} variant="secondary">
                          {task.currentPriority.toUpperCase()}
                        </Badge>
                        <Badge className={getMerchantTypeColor(task.merchantType)} variant="outline">
                          {task.merchantType}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {task.status}
                        </Badge>
                        {!canUpgrade && (
                          <Badge className="bg-muted text-muted-foreground text-xs">
                            High Priority
                          </Badge>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                        <div className="truncate">
                          <span className="font-medium">Merchant:</span> {task.merchant}
                        </div>
                        <div className="truncate">
                          <span className="font-medium">Assigned:</span> {task.assignedTo}
                        </div>
                        <div>
                          <span className="font-medium">Items:</span> {task.itemCount}
                        </div>
                        <div>
                          <span className="font-medium">Time:</span> {task.estimatedTime}m
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderSetPriority = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => setCurrentStep('select-tasks')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Configure Priority Override</h3>
          <p className="text-muted-foreground">
            Set the new priority level and provide justification for {selectedTasks.length} selected task{selectedTasks.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Priority Level Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            New Priority Level
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                priorityOverride.newPriority === 'high'
                  ? 'border-orange-300 bg-orange-50 dark:bg-orange-950/20'
                  : 'border-border hover:border-border'
              }`}
              onClick={() => setPriorityOverride(prev => ({ ...prev, newPriority: 'high' }))}
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <div>
                  <div className="font-medium">High Priority</div>
                  <div className="text-sm text-muted-foreground">Important but not critical</div>
                </div>
              </div>
            </div>

            <div
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                priorityOverride.newPriority === 'high'
                  ? 'border-red-300 bg-red-50 dark:bg-red-950/20'
                  : 'border-border hover:border-border'
              }`}
              onClick={() => setPriorityOverride(prev => ({ ...prev, newPriority: 'high' }))}
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div>
                  <div className="font-medium">High Priority</div>
                  <div className="text-sm text-muted-foreground">Immediate attention required</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Override Reason */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Override Reason
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="reason">Select Reason</Label>
            <Select
              value={priorityOverride.reason}
              onValueChange={(value) => setPriorityOverride(prev => ({ ...prev, reason: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose override reason..." />
              </SelectTrigger>
              <SelectContent>
                {priorityReasons.map((reason) => (
                  <SelectItem key={reason.id} value={reason.id}>
                    <div>
                      <div className="font-medium">{reason.label}</div>
                      <div className="text-xs text-muted-foreground">{reason.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {priorityOverride.reason === 'other' && (
            <div>
              <Label htmlFor="customMessage">Custom Reason</Label>
              <Textarea
                id="customMessage"
                placeholder="Explain the specific reason for this priority override..."
                value={priorityOverride.customMessage}
                onChange={(e) => setPriorityOverride(prev => ({ ...prev, customMessage: e.target.value }))}
                className="min-h-20"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Override Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Override Options
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 border rounded-lg">
              <Checkbox
                id="notifyTeam"
                checked={priorityOverride.notifyTeam}
                onCheckedChange={(checked) => 
                  setPriorityOverride(prev => ({ ...prev, notifyTeam: checked as boolean }))
                }
              />
              <div className="flex-1">
                <Label htmlFor="notifyTeam" className="font-medium cursor-pointer">
                  Notify Team Members
                </Label>
                <div className="text-sm text-muted-foreground">Send immediate notifications to affected team members</div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 border rounded-lg">
              <Checkbox
                id="adjustDueTimes"
                checked={priorityOverride.adjustDueTimes}
                onCheckedChange={(checked) => 
                  setPriorityOverride(prev => ({ ...prev, adjustDueTimes: checked as boolean }))
                }
              />
              <div className="flex-1">
                <Label htmlFor="adjustDueTimes" className="font-medium cursor-pointer">
                  Adjust Due Times
                </Label>
                <div className="text-sm text-muted-foreground">Automatically recalculate due times for priority tasks</div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 border rounded-lg">
              <Checkbox
                id="escalateToSupervisor"
                checked={priorityOverride.escalateToSupervisor}
                onCheckedChange={(checked) => 
                  setPriorityOverride(prev => ({ ...prev, escalateToSupervisor: checked as boolean }))
                }
              />
              <div className="flex-1">
                <Label htmlFor="escalateToSupervisor" className="font-medium cursor-pointer">
                  Escalate to Supervisor
                </Label>
                <div className="text-sm text-muted-foreground">Notify supervisors about this priority override</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => setCurrentStep('select-tasks')}
          className="flex-1"
        >
          Back to Selection
        </Button>
        <Button
          className="flex-1 bg-gradient-to-r from-orange-600 to-red-600"
          onClick={() => setCurrentStep('confirm-override')}
          disabled={!priorityOverride.reason}
        >
          Review Override
        </Button>
      </div>
    </div>
  );

  const renderConfirmOverride = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => setCurrentStep('set-priority')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Confirm Priority Override</h3>
          <p className="text-muted-foreground">Review all changes before applying the priority override</p>
        </div>
      </div>

      {/* Override Summary */}
      <Card className="border-2 border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Priority Override Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium text-foreground mb-2">New Priority Level</h5>
              <Badge className={getPriorityColor(priorityOverride.newPriority)}>
                {priorityOverride.newPriority.toUpperCase()}
              </Badge>
            </div>
            
            <div>
              <h5 className="font-medium text-foreground mb-2">Override Reason</h5>
              <div className="text-sm text-muted-foreground">
                {priorityReasons.find(r => r.id === priorityOverride.reason)?.label || priorityOverride.reason}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-foreground">{selectedTasks.length}</div>
              <div className="text-sm text-muted-foreground">Tasks</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                {calculateImpact().affectedAssignees}
              </div>
              <div className="text-sm text-muted-foreground">Team Members</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                -{calculateImpact().estimatedTimeReduction}m
              </div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks to be Updated */}
      <Card>
        <CardHeader>
          <CardTitle>Tasks to be Updated</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {selectedTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-medium">{task.id}</span>
                    <span className="text-sm text-muted-foreground">→</span>
                    <Badge className={getPriorityColor(task.currentPriority)}>
                      {task.currentPriority}
                    </Badge>
                    <span className="text-sm text-muted-foreground">→</span>
                    <Badge className={getPriorityColor(priorityOverride.newPriority)}>
                      {priorityOverride.newPriority}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {task.merchant} • {task.assignedTo} • {task.zone}
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="font-medium">Due: {task.dueTime}</div>
                  {priorityOverride.adjustDueTimes && (
                    <div className="text-green-600">New: {task.dueTime.split(':')[0]}:00</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Override Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Override Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {priorityOverride.notifyTeam && (
              <div className="flex items-center gap-2 text-sm">
                <Bell className="w-4 h-4 text-blue-600" />
                <span>Team members will be notified immediately</span>
              </div>
            )}
            {priorityOverride.adjustDueTimes && (
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-green-600" />
                <span>Due times will be recalculated automatically</span>
              </div>
            )}
            {priorityOverride.escalateToSupervisor && (
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-purple-600" />
                <span>Supervisors will be notified of this override</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Warning */}
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Important:</strong> This action will immediately restructure task priorities and may impact current workflows. Team members will be notified of changes.
        </AlertDescription>
      </Alert>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => setCurrentStep('set-priority')}
          className="flex-1"
        >
          Back to Configuration
        </Button>
        <Button
          className="flex-1 bg-gradient-to-r from-red-600 to-red-700"
          onClick={handlePriorityOverride}
        >
          <AlertTriangle className="w-4 h-4 mr-2" />
          Apply Priority Override
        </Button>
      </div>
    </div>
  );

  const renderProcessing = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw className="w-8 h-8 text-orange-600 animate-spin" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Applying Priority Override</h3>
        <p className="text-muted-foreground">
          Updating task priorities and notifying team members...
        </p>
      </div>

      <div className="space-y-2">
        <Progress value={processingProgress} className="w-full max-w-md mx-auto" />
        <div className="text-sm text-muted-foreground">{processingProgress}% complete</div>
      </div>
    </div>
  );

  const renderCompleted = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-green-900 mb-2">Priority Override Complete!</h3>
        <p className="text-muted-foreground">
          Task priorities have been successfully updated and team members have been notified.
        </p>
      </div>

      <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">
                {selectedTasks.length}
              </div>
              <div className="text-sm text-green-700">Tasks Updated</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {calculateImpact().affectedAssignees}
              </div>
              <div className="text-sm text-blue-700">Members Notified</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {priorityOverride.newPriority.toUpperCase()}
              </div>
              <div className="text-sm text-purple-700">New Priority</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          All affected team members have been notified via email and system notifications. Task schedules have been automatically updated.
        </AlertDescription>
      </Alert>

      <Button
        className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        onClick={onClose}
      >
        Close
      </Button>
    </div>
  );

  const getStepProgress = () => {
    const steps = ['select-tasks', 'set-priority', 'confirm-override', 'processing', 'completed'];
    const currentIndex = steps.indexOf(currentStep);
    return ((currentIndex + 1) / steps.length) * 100;
  };

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="flex flex-col h-full w-full">
        {/* Header */}
        <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-red-50 to-orange-50">
        <div className="flex items-center justify-between mb-3">
          <div className="min-w-0 flex-1 pr-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span className="truncate">Priority Override</span>
            </h2>
            <p className="text-sm text-muted-foreground truncate">
              {currentStep === 'select-tasks' && 'Select tasks requiring immediate priority increase'}
              {currentStep === 'set-priority' && 'Configure override settings and justification'}
              {currentStep === 'confirm-override' && 'Review changes before applying'}
              {currentStep === 'processing' && 'Applying priority changes'}
              {currentStep === 'completed' && 'Priority override completed successfully'}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="flex-shrink-0">
          </Button>
        </div>
        
        {/* Progress Bar */}
        {!overrideComplete && (
          <div className="space-y-2">
            <Progress value={getStepProgress()} className="h-2" />
            <div className="grid grid-cols-5 text-xs text-muted-foreground">
              <span className="text-center">Select</span>
              <span className="text-center">Configure</span>
              <span className="text-center">Confirm</span>
              <span className="text-center">Process</span>
              <span className="text-center">Complete</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <div className="h-full overflow-y-auto">
          <div className="p-4 pb-6">
            {currentStep === 'select-tasks' ? renderSelectTasks() :
             currentStep === 'set-priority' ? renderSetPriority() :
             currentStep === 'confirm-override' ? renderConfirmOverride() :
             currentStep === 'processing' ? renderProcessing() :
             currentStep === 'completed' ? renderCompleted() : null}
          </div>
        </div>
      </div>
      </div>
    </AsyncDataContainer>
  );
}
