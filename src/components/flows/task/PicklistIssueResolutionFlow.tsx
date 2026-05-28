import { useState, useEffect } from "react";
import {
  AlertTriangle,
  Clock,
  Target,
  Zap,
  Shield,
  Package,
  CheckCircle,
  XCircle,
  User,
  MessageSquare,
  Phone,
  Camera,
  FileText,
  Send,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface PicklistData {
  id: string;
  orderId: string;
  status: string;
  priority: string;
  assignedTo?: string;
  [key: string]: string | number | boolean | undefined;
}

interface IssueData {
  id?: string;
  type?: string;
  message?: string;
  timestamp?: string;
  severity?: string;
  impact?: string;
  estimatedResolution?: string;
  reportedBy?: string;
  affectedPicklists?: number;
  [key: string]: string | number | boolean | undefined;
}

interface PicklistIssueResolutionFlowProps {
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: PicklistData;
  selectedIssue: IssueData;
}

export function PicklistIssueResolutionFlow({ 
  onClose, 
  currentRole, 
  selectedPicklist, 
  selectedIssue 
}: PicklistIssueResolutionFlowProps) {
  const [activeStep, setActiveStep] = useState<'assessment' | 'action' | 'verification' | 'closure'>('assessment');
  const [resolutionType, setResolutionType] = useState("");
  const [resolutionNotes, setResolutionNotes] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [priority, setPriority] = useState(selectedIssue?.severity || "medium");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const issueTypes = {
    delay: { icon: Clock, color: "orange", label: "Delay" },
    quality: { icon: Target, color: "yellow", label: "Quality" },
    equipment: { icon: Zap, color: "red", label: "Equipment" },
    location: { icon: Package, color: "blue", label: "Location" },
    safety: { icon: Shield, color: "red", label: "Safety" },
    inventory: { icon: Package, color: "purple", label: "Inventory" }
  };

  const currentIssueType = issueTypes[selectedIssue?.type as keyof typeof issueTypes] || issueTypes.delay;

  const handleResolve = async () => {
    setIsProcessing(true);
    
    // Simulate resolution processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setActiveStep('verification');
    setIsProcessing(false);
  };

  const renderAssessment = () => (
    <div className="space-y-6">
      {/* Issue Details */}
      <Card className="border-l-4 border-l-orange-500">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 bg-${currentIssueType.color}-100 rounded-lg flex items-center justify-center`}>
                <currentIssueType.icon className={`w-6 h-6 text-${currentIssueType.color}-600`} />
              </div>
              <div>
                <CardTitle className="text-lg">{selectedIssue?.message || "Issue Description"}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {currentIssueType.label} Issue • {selectedIssue?.timestamp || "5 mins ago"}
                </p>
              </div>
            </div>
            <Badge className={`bg-${currentIssueType.color}-100 text-${currentIssueType.color}-800`}>
              {selectedIssue?.severity?.toUpperCase() || "MEDIUM"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-muted-foreground">Impact</span>
              <div className="font-medium text-foreground">{selectedIssue?.impact || "Moderate productivity impact"}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Estimated Resolution</span>
              <div className="font-medium text-foreground">{selectedIssue?.estimatedResolution || "10-15 minutes"}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Assigned To</span>
              <div className="font-medium text-foreground">{selectedIssue?.assignedTo || "Unassigned"}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Created</span>
              <div className="font-medium text-foreground">{selectedIssue?.timestamp || "5 mins ago"}</div>
            </div>
          </div>

          {selectedIssue?.photos && Array.isArray(selectedIssue.photos) && selectedIssue.photos.length > 0 && (
            <div>
              <span className="text-sm font-medium text-muted-foreground">Evidence Photos</span>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {(selectedIssue.photos as string[]).map((photo: string, index: number) => (
                  <div key={index} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <Camera className="w-8 h-8 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Resolution Options */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resolution Strategy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Button
              variant={resolutionType === 'immediate' ? 'default' : 'outline'}
              className={`w-full justify-start h-auto py-4 ${resolutionType === 'immediate' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' : ''}`}
              onClick={() => setResolutionType('immediate')}
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">Immediate Resolution</div>
                  <div className="text-sm opacity-75">Resolve issue directly with current resources</div>
                </div>
              </div>
            </Button>

            <Button
              variant={resolutionType === 'escalate' ? 'default' : 'outline'}
              className={`w-full justify-start h-auto py-4 ${resolutionType === 'escalate' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' : ''}`}
              onClick={() => setResolutionType('escalate')}
            >
              <div className="flex items-center gap-3">
                <User className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">Escalate to Manager</div>
                  <div className="text-sm opacity-75">Requires manager intervention or approval</div>
                </div>
              </div>
            </Button>

            <Button
              variant={resolutionType === 'reassign' ? 'default' : 'outline'}
              className={`w-full justify-start h-auto py-4 ${resolutionType === 'reassign' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' : ''}`}
              onClick={() => setResolutionType('reassign')}
            >
              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">Reassign Task</div>
                  <div className="text-sm opacity-75">Assign to different team member or specialist</div>
                </div>
              </div>
            </Button>

            <Button
              variant={resolutionType === 'defer' ? 'default' : 'outline'}
              className={`w-full justify-start h-auto py-4 ${resolutionType === 'defer' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' : ''}`}
              onClick={() => setResolutionType('defer')}
            >
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-medium">Schedule Resolution</div>
                  <div className="text-sm opacity-75">Plan resolution for later with minimal impact</div>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Priority Adjustment */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Priority Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Current Priority</label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Assign To</label>
              <Select value={assignedTo} onValueChange={setAssignedTo}>
                <SelectTrigger>
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current">Current Picker</SelectItem>
                  <SelectItem value="manager">Warehouse Manager</SelectItem>
                  <SelectItem value="maintenance">Maintenance Team</SelectItem>
                  <SelectItem value="quality">Quality Control</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAction = () => (
    <div className="space-y-6">
      {resolutionType === 'immediate' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Immediate Resolution
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Resolution Steps</label>
              <Textarea 
                placeholder="Describe the actions taken to resolve this issue..."
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Time to Resolve</label>
                <Select defaultValue="5">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 minutes</SelectItem>
                    <SelectItem value="10">10 minutes</SelectItem>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Impact on SLA</label>
                <Select defaultValue="none">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Impact</SelectItem>
                    <SelectItem value="minor">Minor Delay</SelectItem>
                    <SelectItem value="moderate">Moderate Delay</SelectItem>
                    <SelectItem value="significant">Significant Delay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900">Ready to Mark as Resolved</p>
                    <p className="text-sm text-green-700">This issue will be marked as resolved and the picker can continue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}

      {resolutionType === 'escalate' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Manager Escalation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Escalation Reason</label>
              <Select defaultValue="approval">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="approval">Requires Manager Approval</SelectItem>
                  <SelectItem value="expertise">Needs Specialized Expertise</SelectItem>
                  <SelectItem value="authority">Beyond Staff Authority</SelectItem>
                  <SelectItem value="policy">Policy Exception Required</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Urgency Level</label>
              <Select defaultValue="high">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="routine">Routine (End of Shift)</SelectItem>
                  <SelectItem value="standard">Standard (Within 1 Hour)</SelectItem>
                  <SelectItem value="high">High (Within 30 Minutes)</SelectItem>
                  <SelectItem value="immediate">Immediate (Call Now)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Detailed Description</label>
              <Textarea 
                placeholder="Provide detailed context for the manager..."
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                rows={4}
              />
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <Phone className="w-4 h-4 mr-2" />
                Call Manager
              </Button>
              <Button variant="outline" className="flex-1">
                <MessageSquare className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {resolutionType === 'reassign' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5" />
              Task Reassignment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Reassign To</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="picker1">Sarah Johnson (Zone B)</SelectItem>
                    <SelectItem value="picker2">Mike Chen (Zone A)</SelectItem>
                    <SelectItem value="specialist">Equipment Specialist</SelectItem>
                    <SelectItem value="quality">Quality Control Team</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Priority</label>
                <Select defaultValue="high">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Handover Notes</label>
              <Textarea 
                placeholder="Provide context and instructions for the new assignee..."
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                rows={4}
              />
            </div>

            <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <RefreshCw className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">Reassignment Impact</p>
                    <p className="text-sm text-blue-700">Current picker can continue with other tasks while this issue is handled by the specialist</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}

      {resolutionType === 'defer' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Schedule Resolution
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Schedule For</label>
                <Select defaultValue="end-shift">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="end-shift">End of Shift</SelectItem>
                    <SelectItem value="next-shift">Next Shift</SelectItem>
                    <SelectItem value="maintenance">Maintenance Window</SelectItem>
                    <SelectItem value="custom">Custom Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Assign To</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">Current Team</SelectItem>
                    <SelectItem value="next-shift">Next Shift Team</SelectItem>
                    <SelectItem value="maintenance">Maintenance Team</SelectItem>
                    <SelectItem value="manager">Shift Manager</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Workaround Instructions</label>
              <Textarea 
                placeholder="Describe temporary workaround until issue is resolved..."
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                rows={3}
              />
            </div>

            <Card className="bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-900">Temporary Resolution</p>
                    <p className="text-sm text-yellow-700">Issue will be tracked and resolved during scheduled time with minimal operational impact</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderVerification = () => (
    <div className="space-y-6">
      <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <CheckCircle className="w-16 h-16 mx-auto text-green-600" />
            <div>
              <h3 className="text-lg font-semibold text-green-900">Resolution Initiated</h3>
              <p className="text-sm text-green-700 mt-1">
                {resolutionType === 'immediate' ? 'Issue marked as resolved and picker notified' :
                 resolutionType === 'escalate' ? 'Issue escalated to manager for review' :
                 resolutionType === 'reassign' ? 'Issue reassigned to appropriate team member' :
                 'Issue scheduled for resolution during planned timeframe'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resolution Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-muted-foreground">Resolution Type</span>
              <div className="font-medium text-foreground capitalize">{resolutionType.replace('-', ' ')}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Priority</span>
              <div className="font-medium text-foreground capitalize">{priority}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Assigned To</span>
              <div className="font-medium text-foreground">{assignedTo || 'Current Team'}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Status</span>
              <div className="font-medium text-green-600">In Progress</div>
            </div>
          </div>

          {resolutionNotes && (
            <div>
              <span className="text-sm text-muted-foreground">Notes</span>
              <div className="font-medium text-foreground mt-1 p-3 bg-muted rounded border text-sm">
                {resolutionNotes}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Follow-up Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm">Monitor resolution progress</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="text-sm">Verify issue resolution with picker</span>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-600" />
            <span className="text-sm">Update issue documentation</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="flex flex-col h-full bg-card">
        {/* Header */}
        <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <currentIssueType.icon className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Issue Resolution</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Resolving {currentIssueType.label.toLowerCase()} issue for {selectedPicklist?.id || 'PL-001'}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mt-4">
          {['assessment', 'action', 'verification'].map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                activeStep === step 
                  ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white'
                  : index < ['assessment', 'action', 'verification'].indexOf(activeStep)
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-muted-foreground'
              }`}>
                {index < ['assessment', 'action', 'verification'].indexOf(activeStep) ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  index + 1
                )}
              </div>
              <span className={`text-sm font-medium capitalize ${
                activeStep === step ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {step}
              </span>
              {index < 2 && <div className="w-8 h-0.5 bg-gray-300" />}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {activeStep === 'assessment' && renderAssessment()}
        {activeStep === 'action' && renderAction()}
        {activeStep === 'verification' && renderVerification()}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {activeStep !== 'assessment' && (
              <Button 
                variant="outline" 
                onClick={() => {
                  if (activeStep === 'action') setActiveStep('assessment');
                  if (activeStep === 'verification') setActiveStep('action');
                }}
              >
                Back
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            {activeStep === 'verification' ? (
              <Button 
                onClick={onClose}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              >
                Complete
              </Button>
            ) : activeStep === 'assessment' ? (
              <Button 
                onClick={() => setActiveStep('action')}
                disabled={!resolutionType}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              >
                Continue
              </Button>
            ) : (
              <Button 
                onClick={handleResolve}
                disabled={isProcessing}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  'Execute Resolution'
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
      </div>
    </AsyncDataContainer>
  );
}
