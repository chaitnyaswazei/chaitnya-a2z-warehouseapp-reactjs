import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Bell, 
  AlertTriangle, 
  Users, 
  MessageSquare, 
  Clock, 
  CheckCircle,
  X,
  Send,
  Eye,
  FileText,
  Target,
  Activity
} from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { toast } from "sonner";

interface EscalationHistoryEvent {
  timestamp: string;
  action: string;
  user: string;
}

interface EscalationData {
  id: string;
  orderId: string;
  ruleId: string;
  ruleName: string;
  level: number;
  escalatedTo: string;
  timestamp: string;
  status: string;
  description: string;
  currentAssignee: string;
  timeElapsed: string;
  expectedCompletion: string;
  merchantImpact: string;
  businessImpact: string;
  history: EscalationHistoryEvent[];
}

interface EscalationManagementFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  escalation?: EscalationData;
  mode?: "view" | "respond" | "resolve";
}

export function EscalationManagementFlow({
  open,
  onOpenChange,
  escalation,
  mode = "view"
}: EscalationManagementFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [responseData, setResponseData] = useState({
    action: "",
    assignee: "",
    message: "",
    priority: "medium",
    estimatedResolution: "",
    followUpRequired: false
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const escalationLevels: Record<number, { label: string; color: string; urgency: string }> = {
    1: { label: "Level 1", color: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400", urgency: "Low" },
    2: { label: "Level 2", color: "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400", urgency: "Medium" },
    3: { label: "Level 3", color: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400", urgency: "High" }
  };

  const mockEscalation = escalation || {
    id: "ESC-001",
    orderId: "ORD-2024-156",
    ruleId: "SLA-001",
    ruleName: "Order Picking SLA",
    level: 2,
    escalatedTo: "Manager: Sarah Chen",
    timestamp: "2024-01-15 14:23",
    status: "open",
    description: "Order picking exceeded 60% threshold (18 minutes)",
    currentAssignee: "John Smith",
    timeElapsed: "23 minutes",
    expectedCompletion: "30 minutes",
    merchantImpact: "Medium",
    businessImpact: "Low",
    history: [
      {
        timestamp: "2024-01-15 14:00",
        action: "Order assigned to John Smith",
        user: "System"
      },
      {
        timestamp: "2024-01-15 14:06",
        action: "Level 1 escalation triggered",
        user: "System"
      },
      {
        timestamp: "2024-01-15 14:18",
        action: "Level 2 escalation triggered",
        user: "System"
      }
    ]
  };

  const availableActions = [
    { value: "reassign", label: "Reassign to another user" },
    { value: "priority_override", label: "Override priority to urgent" },
    { value: "manual_intervention", label: "Manual intervention required" },
    { value: "extend_deadline", label: "Extend SLA deadline" },
    { value: "resolve", label: "Mark as resolved" }
  ];

  const availableAssignees = [
    { value: "john_smith", label: "John Smith (Fulfillment Staff)" },
    { value: "sarah_chen", label: "Sarah Chen (Manager)" },
    { value: "mike_davis", label: "Mike Davis (Senior Staff)" },
    { value: "automated", label: "Auto-assign to available staff" }
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    setResponseData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmitResponse = () => {
    toast.success("Escalation response submitted", {
      description: `Action "${responseData.action}" has been applied to ${mockEscalation.orderId}`
    });
    onOpenChange(false);
    setCurrentStep(1);
  };

  const handleResolve = () => {
    toast.success("Escalation resolved", {
      description: `Escalation ${mockEscalation.id} has been marked as resolved`
    });
    onOpenChange(false);
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return "Escalation Details";
      case 2: return "Response Action";
      case 3: return "Confirmation";
      default: return "Escalation Management";
    }
  };

  const levelInfo = escalationLevels[mockEscalation.level];

  return (
    <UnifiedDialog 
      open={open} 
      onOpenChange={onOpenChange}
      title={`Escalation ${mockEscalation.id}`}
      description={getStepTitle()}
      maxWidth="3xl"
    >
      <div className="space-y-6">
        {mode === "view" && (
          <div className="space-y-6">
            {/* Escalation Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                    Escalation Overview
                  </CardTitle>
                  <Badge className={levelInfo.color}>
                    {levelInfo.label} - {levelInfo.urgency} Priority
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Order ID</p>
                      <p className="font-semibold text-foreground">{mockEscalation.orderId}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">SLA Rule</p>
                      <p className="font-medium">{mockEscalation.ruleName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Current Assignee</p>
                      <p className="font-medium">{mockEscalation.currentAssignee}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Time Elapsed</p>
                      <p className="font-medium text-red-600">{mockEscalation.timeElapsed}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Escalated To</p>
                      <p className="font-medium">{mockEscalation.escalatedTo}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Timestamp</p>
                      <p className="font-medium">{mockEscalation.timestamp}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Merchant Impact</p>
                      <Badge variant={mockEscalation.merchantImpact === "High" ? "destructive" : "secondary"}>
                        {mockEscalation.merchantImpact}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Expected Completion</p>
                      <p className="font-medium">{mockEscalation.expectedCompletion}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
                  <p className="text-sm font-medium text-orange-900">Description</p>
                  <p className="text-sm text-orange-800 dark:text-orange-400">{mockEscalation.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Escalation Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockEscalation.history.map((event, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-transparent dark:bg-blue-950/200 rounded-full mt-2 flex-shrink-0"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{event.action}</p>
                        <p className="text-xs text-muted-foreground">{event.timestamp} • {event.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button onClick={() => setCurrentStep(2)}>
                <MessageSquare className="w-4 h-4 mr-2" />
                Respond to Escalation
              </Button>
              <Button variant="outline" onClick={handleResolve}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Mark as Resolved
              </Button>
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                View Order Details
              </Button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center justify-between">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`flex items-center ${step < 3 ? 'flex-1' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= currentStep 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-200 text-muted-foreground'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`flex-1 h-0.5 mx-2 ${
                      step < currentStep ? 'bg-primary' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Response Form */}
            <Card>
              <CardHeader>
                <CardTitle>Response Action</CardTitle>
                <CardDescription>
                  Choose how to respond to this escalation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="action">Select Action</Label>
                  <Select
                    value={responseData.action}
                    onValueChange={(value) => handleInputChange("action", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose an action..." />
                    </SelectTrigger>
                    <SelectContent>
                      {availableActions.map((action) => (
                        <SelectItem key={action.value} value={action.value}>
                          {action.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {responseData.action === "reassign" && (
                  <div>
                    <Label htmlFor="assignee">Reassign To</Label>
                    <Select
                      value={responseData.assignee}
                      onValueChange={(value) => handleInputChange("assignee", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select assignee..." />
                      </SelectTrigger>
                      <SelectContent>
                        {availableAssignees.map((assignee) => (
                          <SelectItem key={assignee.value} value={assignee.value}>
                            {assignee.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select
                    value={responseData.priority}
                    onValueChange={(value) => handleInputChange("priority", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="estimatedResolution">Estimated Resolution Time</Label>
                  <Input
                    id="estimatedResolution"
                    value={responseData.estimatedResolution}
                    onChange={(e) => handleInputChange("estimatedResolution", e.target.value)}
                    placeholder="e.g., 15 minutes"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Response Message</Label>
                  <Textarea
                    id="message"
                    value={responseData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Add any additional notes or instructions..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep(1)}>
                Back to Details
              </Button>
              <Button onClick={handleNext} disabled={!responseData.action}>
                Review Response
              </Button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            {/* Confirmation */}
            <Card>
              <CardHeader>
                <CardTitle>Confirm Response</CardTitle>
                <CardDescription>
                  Please review your response before submitting
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Action</p>
                    <p className="font-medium">
                      {availableActions.find(a => a.value === responseData.action)?.label}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Priority</p>
                    <p className="font-medium capitalize">{responseData.priority}</p>
                  </div>
                  {responseData.assignee && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Assignee</p>
                      <p className="font-medium">
                        {availableAssignees.find(a => a.value === responseData.assignee)?.label}
                      </p>
                    </div>
                  )}
                  {responseData.estimatedResolution && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Estimated Resolution</p>
                      <p className="font-medium">{responseData.estimatedResolution}</p>
                    </div>
                  )}
                </div>

                {responseData.message && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Message</p>
                    <p className="text-sm text-foreground p-3 bg-muted rounded">
                      {responseData.message}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button variant="outline" onClick={handlePrevious}>
                Back
              </Button>
              <Button onClick={handleSubmitResponse}>
                <Send className="w-4 h-4 mr-2" />
                Submit Response
              </Button>
            </div>
          </div>
        )}

        {/* Close Button for View Mode */}
        {mode === "view" && currentStep === 1 && (
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              <X className="w-4 h-4 mr-2" />
              Close
            </Button>
          </div>
        )}
      </div>
    </UnifiedDialog>
  );
}
