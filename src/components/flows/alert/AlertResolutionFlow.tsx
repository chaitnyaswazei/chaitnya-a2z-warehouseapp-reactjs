import React, { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Textarea } from "../../ui/textarea";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  User, 
  Calendar, 
  MessageSquare,
  FileText,
  Save,
  RefreshCw,
  XCircle,
  Eye,
  Bell,
  Settings,
  Target,
  Activity,
  Zap,
  Shield,
  TrendingUp,
  Database,
  Server,
  Upload
} from "lucide-react";
import { UserRole } from "../../../App";

interface AlertMetrics {
  queueLength?: number | string;
  avgProcessingTime?: string;
  errorRate?: string;
  throughput?: string;
  [key: string]: unknown;
}

interface AlertData {
  id?: number | string;
  timestamp?: string;
  title?: string;
  description?: string;
  severity?: string;
  resolved?: boolean;
  action?: string;
  systemAffected?: string;
  priority?: string;
  category?: string;
  occurrenceCount?: number;
  lastOccurrence?: string;
  firstOccurrence?: string;
  affectedUsers?: number;
  estimatedImpact?: string;
  relatedMetrics?: AlertMetrics;
  [key: string]: unknown;
}

interface AlertResolutionFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  alertData?: AlertData;
}

type ResolutionStep = 'alert-details' | 'investigation' | 'resolution-action' | 'verification' | 'completion';

export function AlertResolutionFlow({ onBack, onClose, currentRole, alertData }: AlertResolutionFlowProps) {
  const [currentStep, setCurrentStep] = useState<ResolutionStep>('alert-details');
  const [resolutionType, setResolutionType] = useState<string>("");
  const [investigationNotes, setInvestigationNotes] = useState("");
  const [resolutionNotes, setResolutionNotes] = useState("");
  const [actionsTaken, setActionsTaken] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificationResults, setVerificationResults] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock alert data if not provided, with defensive fallbacks
  const defaultAlert = {
    id: 1,
    timestamp: "14:20:15",
    title: "High Queue Length Detected",
    description: "Processing queue has reached 12 items",
    severity: "warning",
    resolved: false,
    action: "Consider adding more processing resources",
    systemAffected: "Document Processing Engine",
    priority: "high",
    category: "Performance",
    occurrenceCount: 3,
    lastOccurrence: "14:20:15",
    firstOccurrence: "13:45:30",
    affectedUsers: 45,
    estimatedImpact: "Medium",
    relatedMetrics: {
      queueLength: 12,
      avgProcessingTime: "4.2 min",
      errorRate: "0.3%",
      throughput: "1.8 docs/min"
    }
  };

  // Merge with provided alert data and ensure required fields exist
  const alert = {
    ...defaultAlert,
    ...alertData,
    // Ensure relatedMetrics exists with fallback values
    relatedMetrics: {
      queueLength: 12,
      avgProcessingTime: "4.2 min",
      errorRate: "0.3%",
      throughput: "1.8 docs/min",
      ...(alertData?.relatedMetrics || {})
    },
    // Ensure other required fields have fallbacks
    systemAffected: alertData?.systemAffected || "System Component",
    priority: alertData?.priority || "medium",
    category: alertData?.category || "General",
    occurrenceCount: alertData?.occurrenceCount || 1,
    lastOccurrence: alertData?.lastOccurrence || alertData?.timestamp || "Unknown",
    firstOccurrence: alertData?.firstOccurrence || alertData?.timestamp || "Unknown",
    affectedUsers: alertData?.affectedUsers || 0,
    estimatedImpact: alertData?.estimatedImpact || "Low"
  };

  const investigationActions = [
    { id: "check-logs", label: "Check system logs", completed: false },
    { id: "verify-metrics", label: "Verify related metrics", completed: false },
    { id: "check-resources", label: "Check resource utilization", completed: false },
    { id: "contact-team", label: "Contact technical team", completed: false },
    { id: "run-diagnostics", label: "Run diagnostic tests", completed: false }
  ];

  const resolutionOptions = [
    { value: "resource-scaling", label: "Scale processing resources", description: "Add more processing capacity" },
    { value: "queue-optimization", label: "Optimize queue processing", description: "Improve queue efficiency" },
    { value: "system-restart", label: "Restart affected services", description: "Restart to clear issues" },
    { value: "configuration-update", label: "Update system configuration", description: "Modify system settings" },
    { value: "false-positive", label: "Mark as false positive", description: "Alert triggered incorrectly" },
    { value: "escalate", label: "Escalate to engineering", description: "Requires technical intervention" }
  ];

  const verificationChecks = [
    { id: "queue-status", label: "Queue length normalized", status: "pending" },
    { id: "processing-time", label: "Processing time improved", status: "pending" },
    { id: "error-rate", label: "Error rate within limits", status: "pending" },
    { id: "system-stability", label: "System stability confirmed", status: "pending" }
  ];

  const getAlertSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "error": return "bg-transparent dark:bg-red-950/20 text-red-700 border-red-100";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "info": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical": return XCircle;
      case "error": return AlertTriangle;
      case "warning": return AlertTriangle;
      case "info": return Bell;
      default: return Bell;
    }
  };

  const handleActionToggle = (actionId: string) => {
    setActionsTaken(prev => 
      prev.includes(actionId) 
        ? prev.filter(id => id !== actionId)
        : [...prev, actionId]
    );
  };

  const handleVerificationCheck = async (checkId: string) => {
    setVerificationResults(prev => ({
      ...prev,
      [checkId]: "checking"
    }));

    // Simulate verification check
    setTimeout(() => {
      setVerificationResults(prev => ({
        ...prev,
        [checkId]: Math.random() > 0.3 ? "passed" : "failed"
      }));
    }, 2000);
  };

  const handleSubmitResolution = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsSubmitting(false);
    setCurrentStep('completion');
  };

  const renderAlertDetailsStep = () => (
    <div className="space-y-6">
      {/* Alert Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {React.createElement(getSeverityIcon(alert.severity), { className: "w-5 h-5" })}
              Alert Details
            </CardTitle>
            <Badge className={getAlertSeverityColor(alert.severity)}>
              {alert.severity.toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg text-foreground mb-2">{alert.title}</h3>
              <p className="text-muted-foreground">{alert.description}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-foreground mb-2">Alert Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Alert ID</span>
                    <span className="font-medium">ALT-{alert.id.toString().padStart(3, '0')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">First Occurrence</span>
                    <span className="font-medium">{alert.firstOccurrence}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Occurrence</span>
                    <span className="font-medium">{alert.lastOccurrence}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Occurrence Count</span>
                    <span className="font-medium">{alert.occurrenceCount}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-foreground mb-2">Impact Assessment</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">System Affected</span>
                    <span className="font-medium">{alert.systemAffected}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Priority Level</span>
                    <Badge className={alert.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" : "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"}>
                      {alert.priority}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estimated Impact</span>
                    <span className="font-medium">{alert.estimatedImpact}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Affected Users</span>
                    <span className="font-medium">{alert.affectedUsers}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Related Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Related System Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="text-xl font-bold text-blue-600">{alert.relatedMetrics.queueLength}</div>
              <div className="text-sm text-muted-foreground">Queue Length</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
              <div className="text-xl font-bold text-orange-600">{alert.relatedMetrics.avgProcessingTime}</div>
              <div className="text-sm text-muted-foreground">Avg Processing Time</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-red-950/20 rounded-lg">
              <div className="text-xl font-bold text-red-600">{alert.relatedMetrics.errorRate}</div>
              <div className="text-sm text-muted-foreground">Error Rate</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-xl font-bold text-green-600">{alert.relatedMetrics.throughput}</div>
              <div className="text-sm text-muted-foreground">Throughput</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommended Action */}
      <Alert>
        <Target className="h-4 w-4" />
        <AlertDescription>
          <strong>Recommended Action:</strong> {alert.action}
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderInvestigationStep = () => (
    <div className="space-y-6">
      {/* Investigation Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Investigation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
          >
            <div className="space-y-3">
              {investigationActions.map((action) => (
              <div key={action.id} className="flex items-center gap-3 p-3 border rounded-lg">
                <input
                  type="checkbox"
                  id={action.id}
                  checked={actionsTaken.includes(action.id)}
                  onChange={() => handleActionToggle(action.id)}
                  className="w-4 h-4 text-blue-600"
                />
                <label htmlFor={action.id} className="flex-1 font-medium">
                  {action.label}
                </label>
                {actionsTaken.includes(action.id) && (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                )}
              </div>
              ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>

      {/* Investigation Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Investigation Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Document your investigation findings, observations, and any relevant details..."
            value={investigationNotes}
            onChange={(e) => setInvestigationNotes(e.target.value)}
            rows={6}
            className="w-full"
          />
          <p className="text-sm text-muted-foreground mt-2">
            Be thorough in documenting your investigation for future reference.
          </p>
        </CardContent>
      </Card>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Investigation Progress</span>
            <span className="text-sm text-muted-foreground">
              {actionsTaken.length}/{investigationActions.length} completed
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(actionsTaken.length / investigationActions.length) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderResolutionActionStep = () => (
    <div className="space-y-6">
      {/* Resolution Type Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Resolution Action
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Select Resolution Type
              </label>
              <Select value={resolutionType} onValueChange={setResolutionType}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose the appropriate resolution action" />
                </SelectTrigger>
                <SelectContent>
                  {resolutionOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{option.label}</span>
                        <span className="text-sm text-muted-foreground">{option.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {resolutionType && (
              <div className="p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-400">
                  <strong>Selected Action:</strong> {resolutionOptions.find(opt => opt.value === resolutionType)?.description}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Resolution Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Resolution Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Resolution Notes <span className="text-red-500">*</span>
              </label>
              <Textarea
                placeholder="Describe the specific actions taken to resolve this alert..."
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                rows={4}
                className={!resolutionNotes.trim() ? 'border-red-300' : ''}
              />
              {!resolutionNotes.trim() && (
                <p className="text-sm text-red-600 mt-1">Resolution notes are required</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Follow-up Required
              </label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select follow-up requirements" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No follow-up required</SelectItem>
                  <SelectItem value="monitor">Monitor for recurrence</SelectItem>
                  <SelectItem value="review">Schedule review in 24 hours</SelectItem>
                  <SelectItem value="escalate">Escalate for further investigation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Investigation Summary */}
      {investigationNotes && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Investigation Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-3 bg-muted border rounded-lg">
              <p className="text-sm whitespace-pre-wrap">{investigationNotes}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderVerificationStep = () => (
    <div className="space-y-6">
      {/* Verification Checks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Resolution Verification
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              Verify that the resolution has been effective by running these checks:
            </p>
            
            {verificationChecks.map((check) => {
              const status = verificationResults[check.id] || check.status;
              return (
                <div key={check.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{check.label}</span>
                  <div className="flex items-center gap-2">
                    {status === "checking" && (
                      <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                    )}
                    {status === "passed" && (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    )}
                    {status === "failed" && (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                    {status === "pending" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleVerificationCheck(check.id)}
                      >
                        Run Check
                      </Button>
                    )}
                    {status === "passed" && (
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Passed</Badge>
                    )}
                    {status === "failed" && (
                      <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">Failed</Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Verification Results */}
      {Object.keys(verificationResults).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Verification Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(verificationResults).map(([checkId, status]) => {
                const check = verificationChecks.find(c => c.id === checkId);
                return (
                  <div key={checkId} className={`p-2 rounded text-sm ${
                    status === "passed" ? "bg-transparent dark:bg-green-950/20 text-green-800 dark:text-green-400" :
                    status === "failed" ? "bg-transparent dark:bg-red-950/20 text-red-800 dark:text-red-400" : ""
                  }`}>
                    <strong>{check?.label}:</strong> {
                      status === "passed" ? "Verification successful" :
                      status === "failed" ? "Verification failed - may need additional action" :
                      "Checking..."
                    }
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderCompletionStep = () => (
    <div className="space-y-6">
      <Card>
        <CardContent className="text-center p-8">
          <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Alert Successfully Resolved!
          </h3>
          <p className="text-muted-foreground mb-4">
            Alert "{alert.title}" has been marked as resolved and documented.
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Resolution has been logged in the system</p>
            <p>• Affected teams have been notified</p>
            <p>• Monitoring will continue for recurrence</p>
            <p>• Resolution notes saved for future reference</p>
          </div>
        </CardContent>
      </Card>

      {/* Resolution Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resolution Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Resolution Type</p>
                <p className="font-medium">
                  {resolutionOptions.find(opt => opt.value === resolutionType)?.label || "Not specified"}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Resolved by</p>
                <p className="font-medium">{currentRole === 'super-admin' ? 'Admin User' : 'Current User'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Resolution Time</p>
                <p className="font-medium">{new Date().toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Investigation Actions</p>
                <p className="font-medium">{actionsTaken.length} completed</p>
              </div>
            </div>
            
            {resolutionNotes && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Resolution Notes</p>
                <div className="p-3 bg-muted border rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">{resolutionNotes}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'alert-details': return renderAlertDetailsStep();
      case 'investigation': return renderInvestigationStep();
      case 'resolution-action': return renderResolutionActionStep();
      case 'verification': return renderVerificationStep();
      case 'completion': return renderCompletionStep();
      default: return renderAlertDetailsStep();
    }
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 'alert-details': return true;
      case 'investigation': return actionsTaken.length > 0;
      case 'resolution-action': return resolutionType && resolutionNotes.trim();
      case 'verification': return Object.values(verificationResults).some(status => status === "passed");
      default: return false;
    }
  };

  const getNextStepLabel = () => {
    switch (currentStep) {
      case 'alert-details': return 'Start Investigation';
      case 'investigation': return 'Proceed to Resolution';
      case 'resolution-action': return 'Verify Resolution';
      case 'verification': return 'Complete Resolution';
      default: return 'Next';
    }
  };

  const handleNextStep = () => {
    switch (currentStep) {
      case 'alert-details': setCurrentStep('investigation'); break;
      case 'investigation': setCurrentStep('resolution-action'); break;
      case 'resolution-action': setCurrentStep('verification'); break;
      case 'verification': handleSubmitResolution(); break;
    }
  };

  const handlePreviousStep = () => {
    switch (currentStep) {
      case 'investigation': setCurrentStep('alert-details'); break;
      case 'resolution-action': setCurrentStep('investigation'); break;
      case 'verification': setCurrentStep('resolution-action'); break;
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {currentStep === 'completion' ? 'Resolution Complete' : 'Resolve Alert'}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {currentStep === 'alert-details' && 'Review alert details and impact'}
                {currentStep === 'investigation' && 'Investigate the root cause'}
                {currentStep === 'resolution-action' && 'Define and execute resolution'}
                {currentStep === 'verification' && 'Verify resolution effectiveness'}
                {currentStep === 'completion' && 'Alert has been successfully resolved'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {currentStep !== 'completion' && (
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                Step {['alert-details', 'investigation', 'resolution-action', 'verification'].indexOf(currentStep) + 1} of 4
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Footer */}
      {currentStep !== 'completion' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div>
              {currentStep !== 'alert-details' && (
                <Button variant="outline" onClick={handlePreviousStep}>
                  Previous Step
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleNextStep}
                disabled={!canProceedToNextStep() || isSubmitting}
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {getNextStepLabel()}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
