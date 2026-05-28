import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Pause,
  Play,
  Clock,
  AlertTriangle,
  CheckCircle,
  Wrench,
  Coffee,
  Phone,
  User,
  HelpCircle,
  FileText,
  Timer,
  Calendar,
  MapPin,
  Package,
  ArrowLeft,
  Save,
  RefreshCw,
  AlertCircle,
  Info,
  Activity
} from "lucide-react";
import { UserRole } from "../../../App";

interface PicklistPauseFlowProps {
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
  };
}

interface PauseReason {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'break' | 'issue' | 'assistance';
  requiresNote: boolean;
  estimatedDuration?: number;
  color: string;
}

interface PauseSession {
  id: string;
  reason: string;
  startTime: string;
  endTime?: string;
  duration?: number;
  notes?: string;
  status: 'active' | 'completed';
}

type FlowStep = 'select-reason' | 'add-details' | 'confirm-pause' | 'paused' | 'resume-confirmation';

const pauseReasons: PauseReason[] = [
  {
    id: "scheduled-break",
    label: "Scheduled Break",
    description: "Lunch break or scheduled rest period",
    icon: Coffee,
    category: "break",
    requiresNote: false,
    estimatedDuration: 30,
    color: "bg-transparent dark:bg-blue-950/20 text-blue-700 border-blue-200 dark:border-blue-800"
  },
  {
    id: "emergency",
    label: "Emergency",
    description: "Urgent personal or safety matter",
    icon: AlertTriangle,
    category: "issue",
    requiresNote: true,
    color: "bg-transparent dark:bg-red-950/20 text-red-700 border-red-200 dark:border-red-800"
  },
  {
    id: "equipment-issue",
    label: "Equipment Issue",
    description: "Scanner, cart, or equipment malfunction",
    icon: Wrench,
    category: "issue",
    requiresNote: true,
    estimatedDuration: 15,
    color: "bg-transparent dark:bg-orange-950/20 text-orange-700 border-orange-200 dark:border-orange-800"
  },
  {
    id: "inventory-discrepancy",
    label: "Inventory Issue",
    description: "Item not found or quantity mismatch",
    icon: Package,
    category: "issue",
    requiresNote: true,
    estimatedDuration: 10,
    color: "bg-transparent dark:bg-yellow-950/20 text-yellow-700 border-yellow-200 dark:border-yellow-800"
  },
  {
    id: "need-assistance",
    label: "Need Assistance",
    description: "Require help with process or location",
    icon: User,
    category: "assistance",
    requiresNote: false,
    estimatedDuration: 5,
    color: "bg-transparent dark:bg-purple-950/20 text-purple-700 border-purple-200 dark:border-purple-800"
  },
  {
    id: "training",
    label: "Training/Learning",
    description: "Training session or learning new process",
    icon: HelpCircle,
    category: "assistance",
    requiresNote: false,
    estimatedDuration: 20,
    color: "bg-transparent dark:bg-indigo-950/20 text-indigo-700 border-indigo-200 dark:border-indigo-800"
  },
  {
    id: "communication",
    label: "Important Communication",
    description: "Manager discussion or important call",
    icon: Phone,
    category: "assistance",
    requiresNote: false,
    estimatedDuration: 10,
    color: "bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800"
  },
  {
    id: "other",
    label: "Other Reason",
    description: "Custom reason not listed above",
    icon: FileText,
    category: "issue",
    requiresNote: true,
    color: "bg-muted text-muted-foreground border-border"
  }
];

export function PicklistPauseFlow({ 
  onBack, 
  onClose, 
  currentRole,
  picklistData 
}: PicklistPauseFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>('select-reason');
  const [selectedReason, setSelectedReason] = useState<PauseReason | null>(null);
  const [pauseNotes, setPauseNotes] = useState("");
  const [estimatedDuration, setEstimatedDuration] = useState("");
  const [customReasonTitle, setCustomReasonTitle] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [pauseProgress, setPauseProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [pauseStartTime, setPauseStartTime] = useState<string | null>(null);
  const [currentPauseSession, setCurrentPauseSession] = useState<PauseSession | null>(null);
  const [pauseHistory, setPauseHistory] = useState<PauseSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock existing pause sessions for demonstration
  useEffect(() => {
    setPauseHistory([
      {
        id: "1",
        reason: "scheduled-break",
        startTime: "2024-01-15T11:30:00Z",
        endTime: "2024-01-15T12:00:00Z",
        duration: 30,
        status: "completed"
      },
      {
        id: "2",
        reason: "equipment-issue",
        startTime: "2024-01-15T14:15:00Z",
        endTime: "2024-01-15T14:25:00Z",
        duration: 10,
        notes: "Scanner not reading barcodes properly",
        status: "completed"
      }
    ]);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleReasonSelect = (reason: PauseReason) => {
    setSelectedReason(reason);
    if (reason.requiresNote || reason.id === 'other') {
      setCurrentStep('add-details');
    } else {
      setEstimatedDuration(reason.estimatedDuration?.toString() || "");
      setCurrentStep('confirm-pause');
    }
  };

  const handlePauseTask = async () => {
    if (!selectedReason) return;

    setIsProcessing(true);
    setPauseProgress(0);

    // Simulate pause processing steps
    const steps = [
      { progress: 25, message: "Saving current progress..." },
      { progress: 50, message: "Updating task status..." },
      { progress: 75, message: "Notifying team..." },
      { progress: 100, message: "Task paused successfully!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setPauseProgress(step.progress);
    }

    // Create pause session
    const pauseSession: PauseSession = {
      id: Date.now().toString(),
      reason: selectedReason.id,
      startTime: new Date().toISOString(),
      notes: pauseNotes || undefined,
      status: 'active'
    };

    setCurrentPauseSession(pauseSession);
    setPauseStartTime(new Date().toISOString());
    setIsPaused(true);
    setIsProcessing(false);
    setCurrentStep('paused');
  };

  const handleResumeTask = async () => {
    setIsProcessing(true);

    // Simulate resume processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (currentPauseSession) {
      const completedSession = {
        ...currentPauseSession,
        endTime: new Date().toISOString(),
        duration: Math.floor((Date.now() - new Date(currentPauseSession.startTime).getTime()) / 60000),
        status: 'completed' as const
      };
      
      setPauseHistory(prev => [...prev, completedSession]);
      setCurrentPauseSession(null);
    }

    setIsPaused(false);
    setIsProcessing(false);
    
    // Close the flow and return to picking
    onClose();
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getReasonLabel = (reasonId: string) => {
    const reason = pauseReasons.find(r => r.id === reasonId);
    return reason?.label || reasonId;
  };

  const getCurrentPauseDuration = () => {
    if (!pauseStartTime) return 0;
    return Math.floor((Date.now() - new Date(pauseStartTime).getTime()) / 60000);
  };

  const renderSelectReason = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Pause className="w-8 h-8 text-orange-600" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Pause Picking Task</h3>
        <p className="text-muted-foreground">
          Select the reason for pausing this task. This helps track productivity and identify issues.
        </p>
      </div>

      {/* Task Info */}
      {picklistData && (
        <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-blue-900">{picklistData.taskNumber}</h4>
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {picklistData.completedItems}/{picklistData.totalItems} items
              </Badge>
            </div>
            <p className="text-sm text-blue-700 mb-2">
              {picklistData.orderNumber} • {picklistData.merchant}
            </p>
            <div className="flex items-center gap-4 text-xs text-blue-600">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {picklistData.zone}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Due: {picklistData.dueTime}
              </span>
            </div>
            <Progress value={picklistData.progress} className="mt-3 h-2" />
          </CardContent>
        </Card>
      )}

      {/* Pause Reasons */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Select Pause Reason:</h4>
        <AsyncDataContainer
          isLoading={isLoading}
          error={null}
        >
          <div className="grid gap-3">
            {pauseReasons.map((reason) => (
            <Card 
              key={reason.id}
              className="cursor-pointer transition-all hover:shadow-md border-2 hover:border-blue-300"
              onClick={() => handleReasonSelect(reason)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${reason.color}`}>
                    <reason.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-medium text-foreground">{reason.label}</h5>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                  <div className="text-right">
                    {reason.estimatedDuration && (
                      <div className="text-sm text-muted-foreground">
                        ~{reason.estimatedDuration}m
                      </div>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {reason.category}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        </AsyncDataContainer>
      </div>

      {/* Recent Pause History */}
      {pauseHistory.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Recent Pauses Today:</h4>
          <div className="space-y-2">
            {pauseHistory.slice(-3).map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    {getReasonLabel(session.reason)}
                  </span>
                  {session.notes && (
                    <span className="text-xs text-muted-foreground">• {session.notes}</span>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {formatDuration(session.duration || 0)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderAddDetails = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => setCurrentStep('select-reason')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Pause Details</h3>
          <p className="text-muted-foreground">Provide additional information for the pause</p>
        </div>
      </div>

      {/* Selected Reason */}
      {selectedReason && (
        <Card className={`border-2 ${selectedReason.color}`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedReason.color}`}>
                <selectedReason.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-medium">{selectedReason.label}</h4>
                <p className="text-sm opacity-75">{selectedReason.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {/* Custom Title for "Other" reason */}
        {selectedReason?.id === 'other' && (
          <div className="space-y-2">
            <Label htmlFor="customTitle">Reason Title</Label>
            <Input
              id="customTitle"
              value={customReasonTitle}
              onChange={(e) => setCustomReasonTitle(e.target.value)}
              placeholder="Brief description of the reason"
              className="w-full"
            />
          </div>
        )}

        {/* Estimated Duration */}
        <div className="space-y-2">
          <Label htmlFor="duration">Estimated Duration (minutes)</Label>
          <Select value={estimatedDuration} onValueChange={setEstimatedDuration}>
            <SelectTrigger>
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">5 minutes</SelectItem>
              <SelectItem value="10">10 minutes</SelectItem>
              <SelectItem value="15">15 minutes</SelectItem>
              <SelectItem value="30">30 minutes</SelectItem>
              <SelectItem value="60">1 hour</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
          {estimatedDuration === 'custom' && (
            <Input
              type="number"
              placeholder="Enter minutes"
              onChange={(e) => setEstimatedDuration(e.target.value)}
              className="mt-2"
            />
          )}
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes">
            {selectedReason?.requiresNote ? 'Notes (Required)' : 'Notes (Optional)'}
          </Label>
          <Textarea
            id="notes"
            value={pauseNotes}
            onChange={(e) => setPauseNotes(e.target.value)}
            placeholder={
              selectedReason?.id === 'equipment-issue' 
                ? "Describe the equipment issue (e.g., scanner not working, cart wheel broken)"
                : selectedReason?.id === 'inventory-discrepancy'
                ? "Describe the inventory issue (e.g., item not found at location, quantity mismatch)"
                : "Additional notes or details about this pause"
            }
            className="min-h-20"
          />
          <div className="text-xs text-muted-foreground">
            {pauseNotes.length}/500 characters
          </div>
        </div>

        {selectedReason?.requiresNote && !pauseNotes && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Notes are required for this pause reason to help track and resolve issues.
            </AlertDescription>
          </Alert>
        )}
      </div>

      <div className="flex gap-3">
        <Button
          className="flex-1 bg-gradient-to-r from-orange-600 to-red-600"
          onClick={() => setCurrentStep('confirm-pause')}
          disabled={selectedReason?.requiresNote && !pauseNotes}
        >
          Continue to Confirmation
        </Button>
        <Button variant="outline" onClick={() => setCurrentStep('select-reason')}>
          Back
        </Button>
      </div>
    </div>
  );

  const renderConfirmPause = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setCurrentStep(selectedReason?.requiresNote ? 'add-details' : 'select-reason')}
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Confirm Pause</h3>
          <p className="text-muted-foreground">Review pause details before proceeding</p>
        </div>
      </div>

      {/* Pause Summary */}
      <Card className="border-2 border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pause className="w-5 h-5 text-orange-600" />
            Pause Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Reason */}
          <div className="flex justify-between">
            <span className="font-medium">Reason:</span>
            <span>{selectedReason?.id === 'other' ? customReasonTitle : selectedReason?.label}</span>
          </div>
          
          {/* Duration */}
          {estimatedDuration && (
            <div className="flex justify-between">
              <span className="font-medium">Estimated Duration:</span>
              <span>{estimatedDuration} minutes</span>
            </div>
          )}

          {/* Notes */}
          {pauseNotes && (
            <div>
              <span className="font-medium">Notes:</span>
              <p className="mt-1 text-sm bg-card p-2 rounded border">{pauseNotes}</p>
            </div>
          )}

          {/* Task Impact */}
          <div className="pt-2 border-t">
            <div className="flex justify-between text-sm">
              <span>Impact on completion:</span>
              <span className="text-orange-600">
                +{estimatedDuration}min delay
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Warnings */}
      {parseInt(estimatedDuration) > 30 && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Long pause detected. Consider reassigning the task if the delay will be extended.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex gap-3">
        <Button
          className="flex-1 bg-gradient-to-r from-orange-600 to-red-600"
          onClick={handlePauseTask}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Pausing Task...
            </>
          ) : (
            <>
              <Pause className="w-4 h-4 mr-2" />
              Pause Task
            </>
          )}
        </Button>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </div>
  );

  const renderPauseProgress = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw className="w-8 h-8 text-orange-600 animate-spin" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Pausing Task</h3>
        <p className="text-muted-foreground">Saving progress and updating status...</p>
      </div>

      <div className="space-y-2">
        <Progress value={pauseProgress} className="w-full max-w-md mx-auto" />
        <div className="text-sm text-muted-foreground">{pauseProgress}% complete</div>
      </div>
    </div>
  );

  const renderPausedState = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-yellow-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Pause className="w-8 h-8 text-yellow-600" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Task Paused</h3>
        <p className="text-muted-foreground">
          The picking task has been successfully paused
        </p>
      </div>

      {/* Current Pause Info */}
      {currentPauseSession && (
        <Card className="bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-yellow-900">Current Pause</h4>
              <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400">Active</Badge>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Reason:</span>
                <span className="font-medium">
                  {getReasonLabel(currentPauseSession.reason)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Started:</span>
                <span>{new Date(currentPauseSession.startTime).toLocaleTimeString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-medium text-yellow-700">
                  {formatDuration(getCurrentPauseDuration())}
                </span>
              </div>
              {currentPauseSession.notes && (
                <div>
                  <div className="font-medium">Notes:</div>
                  <div className="text-muted-foreground bg-card p-2 rounded border text-xs">
                    {currentPauseSession.notes}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Task Status */}
      {picklistData && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Task Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Progress when paused:</span>
              <span>{picklistData.completedItems}/{picklistData.totalItems} items</span>
            </div>
            <Progress value={picklistData.progress} className="h-2" />
            <div className="text-xs text-muted-foreground">
              Task will remain assigned to you during the pause
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <Button
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          onClick={handleResumeTask}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Resuming Task...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Resume Task
            </>
          )}
        </Button>
        
        <Button variant="outline" className="w-full" onClick={onClose}>
          Close (Keep Paused)
        </Button>
      </div>

      {/* Pause Guidelines */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription className="text-sm">
          <strong>Remember:</strong> Extended pauses may affect team performance metrics. 
          If you need more than {estimatedDuration} minutes, consider notifying your supervisor.
        </AlertDescription>
      </Alert>
    </div>
  );

  const getStepProgress = () => {
    const steps = ['select-reason', 'add-details', 'confirm-pause', 'paused'];
    const currentIndex = steps.indexOf(currentStep);
    return ((currentIndex + 1) / steps.length) * 100;
  };

  return (
    <div className="h-full flex flex-col max-h-[90vh]">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-orange-50 to-red-50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Pause className="w-5 h-5" />
              Pause Picking Task
            </h2>
            <p className="text-sm text-muted-foreground">
              {currentStep === 'select-reason' && 'Choose the reason for pausing'}
              {currentStep === 'add-details' && 'Provide additional details'}
              {currentStep === 'confirm-pause' && 'Review and confirm pause'}
              {currentStep === 'paused' && 'Task is currently paused'}
            </p>
          </div>

        </div>
        
        {/* Progress Bar */}
        {!isProcessing && currentStep !== 'paused' && (
          <div className="space-y-2">
            <Progress value={getStepProgress()} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Select Reason</span>
              <span>Add Details</span>
              <span>Confirm</span>
              <span>Paused</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden min-h-0">
        <ScrollArea className="h-full">
          <div className="p-4">
            {isProcessing && currentStep === 'confirm-pause' ? renderPauseProgress() :
             currentStep === 'select-reason' ? renderSelectReason() :
             currentStep === 'add-details' ? renderAddDetails() :
             currentStep === 'confirm-pause' ? renderConfirmPause() :
             currentStep === 'paused' ? renderPausedState() : null}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
