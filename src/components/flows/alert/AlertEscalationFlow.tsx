import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  ArrowLeft,
  AlertTriangle,
  Clock,
  MessageSquare,
  ShieldAlert,
  TrendingUp,
  CheckCircle,
  Send,
  Plus,
  X
} from "lucide-react";
import { UserRole } from "../../../App";
import { DeviceAlert } from "../constants/deviceMonitorData";

interface AlertEscalationFlowProps {
  alert: DeviceAlert;
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface EscalationLevel {
  id: string;
  name: string;
  description: string;
  responseTime: string;
  roles: string[];
}

interface EscalationPath {
  currentLevel: number;
  levels: EscalationLevel[];
}

const ESCALATION_LEVELS: EscalationLevel[] = [
  {
    id: "level-1",
    name: "Team Lead",
    description: "Immediate supervisor or team lead",
    responseTime: "15 minutes",
    roles: ["warehouse-manager"]
  },
  {
    id: "level-2", 
    name: "Department Manager",
    description: "Department manager or shift supervisor",
    responseTime: "30 minutes",
    roles: ["warehouse-manager", "super-admin"]
  },
  {
    id: "level-3",
    name: "Operations Manager",
    description: "Operations manager or facility supervisor",
    responseTime: "1 hour",
    roles: ["super-admin"]
  },
  {
    id: "level-4",
    name: "IT Support",
    description: "Technical support team",
    responseTime: "2 hours",
    roles: ["super-admin"]
  },
  {
    id: "level-5",
    name: "Emergency Response",
    description: "Critical escalation to emergency response team",
    responseTime: "Immediate",
    roles: ["super-admin"]
  }
];

const URGENCY_OPTIONS = [
  { value: "low", label: "Low", description: "Can wait for regular business hours" },
  { value: "medium", label: "Medium", description: "Should be addressed within current shift" },
  { value: "high", label: "High", description: "Requires immediate attention" },
  { value: "critical", label: "Critical", description: "Emergency - stops all operations" }
];

export function AlertEscalationFlow({ alert, onBack, onClose, currentRole }: AlertEscalationFlowProps) {
  const [currentStep, setCurrentStep] = useState<'select-level' | 'configure' | 'confirm' | 'success'>('select-level');
  const [selectedLevel, setSelectedLevel] = useState<EscalationLevel | null>(null);
  const [urgency, setUrgency] = useState(alert.severity);
  const [reason, setReason] = useState("");
  const [additionalContacts, setAdditionalContacts] = useState<string[]>([]);
  const [newContact, setNewContact] = useState("");
  const [comments, setComments] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoEscalate, setAutoEscalate] = useState(false);
  const [escalationTime, setEscalationTime] = useState("30");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getCurrentEscalationPath = (): EscalationPath => {
    const availableLevels = ESCALATION_LEVELS.filter(level => 
      level.roles.includes(currentRole) || currentRole === 'super-admin'
    );
    
    // Determine current level based on alert severity
    let currentLevel = 0;
    if (alert.severity === 'high') currentLevel = 1;
    if (alert.severity === 'critical') currentLevel = 2;
    
    return {
      currentLevel,
      levels: availableLevels
    };
  };

  const escalationPath = getCurrentEscalationPath();

  const handleAddContact = () => {
    if (newContact.trim() && !additionalContacts.includes(newContact.trim())) {
      setAdditionalContacts([...additionalContacts, newContact.trim()]);
      setNewContact("");
    }
  };

  const handleRemoveContact = (contact: string) => {
    setAdditionalContacts(additionalContacts.filter(c => c !== contact));
  };

  const handleEscalate = async () => {
    if (!selectedLevel || !reason.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setCurrentStep('success');
  };

  const canEscalate = () => {
    return selectedLevel && reason.trim().length > 0;
  };

  const renderSelectLevel = () => (
    <div className="space-y-6">
      <div className="text-center">
        <ShieldAlert className="w-12 h-12 text-orange-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Escalate Alert</h3>
        <p className="text-sm text-muted-foreground">
          Select the appropriate escalation level for this alert
        </p>
      </div>

      <Card className="border-l-4 border-l-orange-500">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Current Alert</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">{alert.title}</span>
              <Badge className={
                alert.severity === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                alert.severity === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                alert.severity === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
              }>
                {alert.severity}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{alert.description}</p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Device: {alert.deviceName}</span>
              <span>Assigned: {alert.assignedTo}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Label>Select Escalation Level</Label>
        <AsyncDataContainer
          isLoading={isLoading}
          data={escalationPath.levels}
          loadingMessage="Loading escalation levels..."
          emptyMessage="No escalation levels available"
          icon={AlertTriangle}
        >
          {escalationPath.levels.map((level, index) => (
          <Card 
            key={level.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedLevel?.id === level.id ? 'ring-2 ring-blue-500' : ''
            } ${index <= escalationPath.currentLevel ? 'opacity-50' : ''}`}
            onClick={() => index > escalationPath.currentLevel && setSelectedLevel(level)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium text-foreground">{level.name}</span>
                    {index <= escalationPath.currentLevel && (
                      <Badge variant="outline" className="text-xs">Current Level</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{level.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Response: {level.responseTime}</span>
                    </div>
                  </div>
                </div>
                {selectedLevel?.id === level.id && (
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                )}
              </div>
            </CardContent>
          </Card>
          ))}
        </AsyncDataContainer>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={() => setCurrentStep('configure')} 
          disabled={!selectedLevel}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          Next
        </Button>
      </div>
    </div>
  );

  const renderConfigure = () => (
    <div className="space-y-6">
      <div className="text-center">
        <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Configure Escalation</h3>
        <p className="text-sm text-muted-foreground">
          Provide details for the escalation to {selectedLevel?.name}
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="urgency">Escalation Urgency</Label>
          <Select value={urgency} onValueChange={setUrgency}>
            <SelectTrigger>
              <SelectValue placeholder="Select urgency level" />
            </SelectTrigger>
            <SelectContent>
              {URGENCY_OPTIONS.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-xs text-muted-foreground">{option.description}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="reason">Escalation Reason *</Label>
          <Textarea
            id="reason"
            placeholder="Explain why this alert needs to be escalated..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="min-h-[100px]"
          />
        </div>

        <div>
          <Label htmlFor="comments">Additional Comments</Label>
          <Textarea
            id="comments"
            placeholder="Any additional context or instructions..."
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        <div>
          <Label>Additional Contacts</Label>
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                placeholder="Enter email or username"
                value={newContact}
                onChange={(e) => setNewContact(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddContact()}
              />
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={handleAddContact}
                disabled={!newContact.trim()}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {additionalContacts.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {additionalContacts.map(contact => (
                  <Badge key={contact} variant="secondary" className="flex items-center gap-1">
                    {contact}
                    <button
                      onClick={() => handleRemoveContact(contact)}
                      className="ml-1 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              id="auto-escalate"
              checked={autoEscalate}
              onChange={(e) => setAutoEscalate(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="auto-escalate" className="text-sm">Enable auto-escalation</Label>
          </div>
          {autoEscalate && (
            <div className="ml-6">
              <Label htmlFor="escalation-time" className="text-xs">Auto-escalate if no response in:</Label>
              <div className="flex items-center gap-2 mt-1">
                <Input
                  id="escalation-time"
                  type="number"
                  value={escalationTime}
                  onChange={(e) => setEscalationTime(e.target.value)}
                  className="w-20 text-sm"
                  min="5"
                  max="120"
                />
                <span className="text-xs text-muted-foreground">minutes</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setCurrentStep('select-level')} className="flex-1">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={() => setCurrentStep('confirm')} 
          disabled={!canEscalate()}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          Review
        </Button>
      </div>
    </div>
  );

  const renderConfirm = () => (
    <div className="space-y-6">
      <div className="text-center">
        <AlertTriangle className="w-12 h-12 text-orange-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Confirm Escalation</h3>
        <p className="text-sm text-muted-foreground">
          Review the escalation details before proceeding
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Escalation Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Alert:</span>
              <p className="font-medium">{alert.title}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Escalating to:</span>
              <p className="font-medium">{selectedLevel?.name}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Urgency:</span>
              <Badge className={
                urgency === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                urgency === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                urgency === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
              }>
                {urgency}
              </Badge>
            </div>
            <div>
              <span className="text-muted-foreground">Expected Response:</span>
              <p className="font-medium">{selectedLevel?.responseTime}</p>
            </div>
          </div>
          
          <div>
            <span className="text-muted-foreground text-sm">Reason:</span>
            <p className="text-sm mt-1 p-2 bg-muted rounded">{reason}</p>
          </div>

          {comments && (
            <div>
              <span className="text-muted-foreground text-sm">Comments:</span>
              <p className="text-sm mt-1 p-2 bg-muted rounded">{comments}</p>
            </div>
          )}

          {additionalContacts.length > 0 && (
            <div>
              <span className="text-muted-foreground text-sm">Additional Contacts:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {additionalContacts.map(contact => (
                  <Badge key={contact} variant="outline" className="text-xs">
                    {contact}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {autoEscalate && (
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Auto-escalate enabled ({escalationTime} minutes)</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          This escalation will notify the {selectedLevel?.name} team and create a high-priority ticket.
          Make sure all information is accurate before proceeding.
        </AlertDescription>
      </Alert>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setCurrentStep('configure')} className="flex-1">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={handleEscalate}
          disabled={isSubmitting}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Escalating...
            </div>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Escalate Alert
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="text-center space-y-6">
      <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Escalation Successful</h3>
        <p className="text-muted-foreground">
          Alert has been escalated to {selectedLevel?.name}. The team will be notified immediately.
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Escalation ID:</span>
              <span className="font-mono">ESC-{Date.now().toString().slice(-6)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Priority:</span>
              <Badge variant="destructive">{urgency}</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Expected Response:</span>
              <span>{selectedLevel?.responseTime}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Button 
          onClick={onClose} 
          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          Return to Alerts
        </Button>
        <Button variant="outline" onClick={onBack} className="w-full">
          View Alert Details
        </Button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-gradient-to-r from-orange-50 to-red-50">
        <div className="p-4 lg:p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Alert Escalation</h2>
              <p className="text-sm text-muted-foreground">
                Escalate alert to appropriate personnel for immediate attention
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 lg:p-6 max-w-2xl mx-auto">
            {currentStep === 'select-level' && renderSelectLevel()}
            {currentStep === 'configure' && renderConfigure()}
            {currentStep === 'confirm' && renderConfirm()}
            {currentStep === 'success' && renderSuccess()}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
