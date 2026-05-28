import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  AlertTriangle, 
  Clock, 
  Shield, 
  Users, 
  Bell, 
  CheckCircle, 
  X,
  ArrowLeft,
  ArrowRight,
  Phone,
  MessageCircle,
  Mail,
  Target,
  Activity,
  Timer,
  BarChart3,
  Zap,
  ExternalLink,
  FileText,
  Settings
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface SLAEscalationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  orderId?: string;
  escalationLevel?: 20 | 60;
}

interface EscalationRecord {
  id: string;
  orderId: string;
  breachType: "picking" | "packing" | "dispatch";
  breachLevel: 20 | 60;
  breachPercentage: number;
  triggeredAt: string;
  escalatedTo: "manager" | "admin";
  assignedUser: string;
  currentAssignee?: string;
  status: "open" | "acknowledged" | "resolved" | "escalated";
  priority: "low" | "medium" | "high";
  slaTarget: number; // minutes
  slaElapsed: number; // minutes
  timeRemaining: number; // minutes
  merchantImpact: "low" | "medium" | "high";
  businessImpact: "low" | "medium" | "high";
  escalationNotes?: string;
  actionsTaken?: EscalationAction[];
  resolutionPlan?: string;
  estimatedResolution?: string;
}

interface EscalationAction {
  id: string;
  type: "reassign" | "escalate" | "notify" | "resource-allocation" | "process-override";
  description: string;
  takenBy: string;
  takenAt: string;
  result?: string;
}

const mockEscalations: EscalationRecord[] = [
  {
    id: "ESC-001",
    orderId: "ORD-2024-001",
    breachType: "picking",
    breachLevel: 20,
    breachPercentage: 25,
    triggeredAt: "2024-01-15 09:30",
    escalatedTo: "manager",
    assignedUser: "John Smith",
    currentAssignee: "Sarah Chen",
    status: "acknowledged",
    priority: "high",
    slaTarget: 30,
    slaElapsed: 37,
    timeRemaining: -7,
    merchantImpact: "medium",
    businessImpact: "medium",
    escalationNotes: "Picker reporting equipment malfunction causing delays",
    actionsTaken: [
      {
        id: "ACT-001",
        type: "reassign",
        description: "Reassigned to Sarah Chen due to equipment issue",
        takenBy: "Manager",
        takenAt: "2024-01-15 09:35",
        result: "Order now progressing normally"
      }
    ],
    resolutionPlan: "Replace faulty equipment and complete order within next 15 minutes",
    estimatedResolution: "2024-01-15 10:00"
  },
  {
    id: "ESC-002",
    orderId: "ORD-2024-002",
    breachType: "dispatch",
    breachLevel: 60,
    breachPercentage: 75,
    triggeredAt: "2024-01-15 14:15",
    escalatedTo: "admin",
    assignedUser: "Mike Davis",
    status: "escalated",
    priority: "high",
    slaTarget: 60,
    slaElapsed: 90,
    timeRemaining: -30,
    merchantImpact: "high",
    businessImpact: "high",
    escalationNotes: "Delivery partner failed to arrive, merchant VIP status",
    actionsTaken: [
      {
        id: "ACT-002",
        type: "escalate",
        description: "Escalated to admin due to 60% SLA breach",
        takenBy: "Manager",
        takenAt: "2024-01-15 14:20",
        result: "Admin intervention requested"
      },
      {
        id: "ACT-003",
        type: "notify",
        description: "Merchant notified of delay with compensation offer",
        takenBy: "Merchant Service",
        takenAt: "2024-01-15 14:25"
      }
    ],
    resolutionPlan: "Alternative delivery partner engaged, expedited shipping",
    estimatedResolution: "2024-01-15 16:00"
  }
];

export function SLAEscalationFlow({
  onBack,
  onClose,
  currentRole,
  orderId,
  escalationLevel
}: SLAEscalationFlowProps) {
  const [escalations, setEscalations] = useState<EscalationRecord[]>(mockEscalations);
  const [selectedEscalation, setSelectedEscalation] = useState<EscalationRecord | null>(
    escalations.find(esc => esc.orderId === orderId) || escalations[0]
  );
  const [activeTab, setActiveTab] = useState("overview");
  const [newAction, setNewAction] = useState({
    type: "",
    description: "",
    assignee: ""
  });
  const [escalationNotes, setEscalationNotes] = useState(selectedEscalation?.escalationNotes || "");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getEscalationColor = (level: number, status: string) => {
    if (status === "resolved") return "text-green-600 bg-transparent dark:bg-green-950/30 border-green-200 dark:border-green-800";
    if (level >= 60) return "text-red-600 bg-transparent dark:bg-red-950/30 border-red-200 dark:border-red-800";
    if (level >= 20) return "text-yellow-600 bg-transparent dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800";
    return "text-blue-600 bg-transparent dark:bg-blue-950/30 border-blue-200 dark:border-blue-800";
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "text-red-600 bg-transparent dark:bg-red-950/30 border-red-200 dark:border-red-800";
      case "high": return "text-orange-600 bg-transparent dark:bg-orange-950/30 border-orange-200 dark:border-orange-800";
      case "medium": return "text-yellow-600 bg-transparent dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800";
      default: return "text-blue-600 bg-transparent dark:bg-blue-950/30 border-blue-200 dark:border-blue-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved": return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "escalated": return <Shield className="w-4 h-4 text-red-600" />;
      case "acknowledged": return <Clock className="w-4 h-4 text-yellow-600" />;
      default: return <AlertTriangle className="w-4 h-4 text-orange-600" />;
    }
  };

  const handleAcknowledgeEscalation = (escalationId: string) => {
    setEscalations(prev => prev.map(esc =>
      esc.id === escalationId
        ? { ...esc, status: "acknowledged" as const }
        : esc
    ));

    toast.success("Escalation acknowledged", {
      description: "You are now responsible for resolving this SLA breach"
    });
  };

  const handleTakeAction = () => {
    if (!selectedEscalation || !newAction.type || !newAction.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    const action: EscalationAction = {
      id: `ACT-${Date.now()}`,
      type: newAction.type as any,
      description: newAction.description,
      takenBy: "Current Manager",
      takenAt: new Date().toISOString()
    };

    setEscalations(prev => prev.map(esc =>
      esc.id === selectedEscalation.id
        ? {
            ...esc,
            actionsTaken: [...(esc.actionsTaken || []), action],
            status: newAction.type === "escalate" ? "escalated" as const : esc.status
          }
        : esc
    ));

    setNewAction({ type: "", description: "", assignee: "" });

    toast.success("Action recorded", {
      description: `${newAction.type} action has been logged and executed`
    });
  };

  const handleEscalateToAdmin = (escalationId: string) => {
    setEscalations(prev => prev.map(esc =>
      esc.id === escalationId
        ? {
            ...esc,
            status: "escalated" as const,
            escalatedTo: "admin" as const,
            priority: "high" as const
          }
        : esc
    ));

    toast.warning("Escalated to Admin", {
      description: "This breach has been escalated to system administrators"
    });
  };

  const handleResolveEscalation = (escalationId: string) => {
    setEscalations(prev => prev.map(esc =>
      esc.id === escalationId
        ? { ...esc, status: "resolved" as const }
        : esc
    ));

    toast.success("Escalation resolved", {
      description: "SLA breach has been successfully resolved"
    });
  };

  return (
    <div className="h-full flex flex-col bg-muted">
      {/* Header */}
      <div className="flex-shrink-0 bg-card border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">SLA Escalation Management</h2>
                <p className="text-sm text-muted-foreground">Monitor and resolve SLA breaches</p>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex">
        {/* Escalation List Sidebar */}
        <div className="w-80 bg-card border-r flex flex-col overflow-hidden">
          <div className="p-4 border-b flex-shrink-0">
            <h3 className="font-semibold text-foreground mb-3">Active Escalations</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <AsyncDataContainer
              isLoading={isLoading}
              isEmpty={escalations.filter(esc => esc.status !== "resolved").length === 0}
              error={error ? toAppError(error) : null}
              skeletonType="list"
              skeletonCount={3}
              emptyState={{
                icon: Shield,
                title: "No Active Escalations",
                description: "All SLA escalations have been resolved",
                variant: "default" as const,
              }}
            >
              <div className="space-y-2">
                {escalations.filter(esc => esc.status !== "resolved").map(escalation => (
                  <Card
                    key={escalation.id}
                    className={`cursor-pointer transition-all ${
                      selectedEscalation?.id === escalation.id
                        ? "border-blue-500 bg-transparent dark:bg-blue-950/20"
                        : "hover:border-border"
                    }`}
                    onClick={() => setSelectedEscalation(escalation)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={getEscalationColor(escalation.breachLevel, escalation.status)}>
                          {escalation.breachLevel}% Breach
                        </Badge>
                        <Badge className={getPriorityColor(escalation.priority)}>
                          {escalation.priority}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm">{escalation.orderId}</span>
                          {getStatusIcon(escalation.status)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {escalation.breachType} • {escalation.assignedUser}
                        </div>
                        <div className="text-xs text-red-600">
                          {escalation.timeRemaining < 0 ? `${Math.abs(escalation.timeRemaining)}m overdue` : `${escalation.timeRemaining}m remaining`}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </AsyncDataContainer>
          </div>

          <div className="p-4 border-t flex-shrink-0 bg-muted/50">
            <h4 className="font-medium text-muted-foreground mb-2">Quick Stats</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Open Escalations:</span>
                <span className="font-medium text-red-600">
                  {escalations.filter(esc => esc.status === "open").length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Critical Priority:</span>
                <span className="font-medium text-red-600">
                  {escalations.filter(esc => esc.priority === "high").length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Admin Escalated:</span>
                <span className="font-medium text-purple-600">
                  {escalations.filter(esc => esc.escalatedTo === "admin").length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {selectedEscalation && (
            <>
              {/* Escalation Header */}
              <div className="bg-card border-b p-4 flex-shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      Escalation: {selectedEscalation.id}
                    </h3>
                    <p className="text-muted-foreground">
                      Order {selectedEscalation.orderId} • {selectedEscalation.breachType} SLA Breach
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getEscalationColor(selectedEscalation.breachLevel, selectedEscalation.status)}>
                      {selectedEscalation.breachLevel}% SLA Breach
                    </Badge>
                    <Badge className={getPriorityColor(selectedEscalation.priority)}>
                      {selectedEscalation.priority} Priority
                    </Badge>
                  </div>
                </div>

                {/* Critical Alert for 60% Breaches */}
                {selectedEscalation.breachLevel >= 60 && (
                  <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20 mb-4">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="text-red-800 dark:text-red-400">
                      <strong>CRITICAL ESCALATION:</strong> 60% SLA breach detected. This has been automatically escalated to App Admin per company policy.
                    </AlertDescription>
                  </Alert>
                )}

                {/* SLA Progress */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-3 text-center">
                      <div className="text-lg font-bold text-red-600">
                        {selectedEscalation.breachPercentage}%
                      </div>
                      <div className="text-xs text-muted-foreground">Breach Level</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3 text-center">
                      <div className="text-lg font-bold text-foreground">
                        {selectedEscalation.slaElapsed}m
                      </div>
                      <div className="text-xs text-muted-foreground">Time Elapsed</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3 text-center">
                      <div className={`text-lg font-bold ${selectedEscalation.timeRemaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {selectedEscalation.timeRemaining < 0 ? '-' : ''}{Math.abs(selectedEscalation.timeRemaining)}m
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {selectedEscalation.timeRemaining < 0 ? 'Overdue' : 'Remaining'}
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3 text-center">
                      <div className="text-lg font-bold text-purple-600">
                        {selectedEscalation.merchantImpact.toUpperCase()}
                      </div>
                      <div className="text-xs text-muted-foreground">Merchant Impact</div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Tabs */}
              <div className="bg-card border-b flex-shrink-0">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="w-full justify-start h-12 bg-transparent border-b">
                    <TabsTrigger value="overview" className="data-[state=active]:bg-transparent dark:bg-blue-950/20">
                      Overview
                    </TabsTrigger>
                    <TabsTrigger value="actions" className="data-[state=active]:bg-transparent dark:bg-blue-950/20">
                      Actions
                    </TabsTrigger>
                    <TabsTrigger value="timeline" className="data-[state=active]:bg-transparent dark:bg-blue-950/20">
                      Timeline
                    </TabsTrigger>
                    <TabsTrigger value="resolution" className="data-[state=active]:bg-transparent dark:bg-blue-950/20">
                      Resolution
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-4">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsContent value="overview" className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Escalation Details */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Target className="w-4 h-4" />
                            Escalation Details
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <span className="font-medium text-muted-foreground">Triggered:</span>
                              <p>{new Date(selectedEscalation.triggeredAt).toLocaleString()}</p>
                            </div>
                            <div>
                              <span className="font-medium text-muted-foreground">Breach Type:</span>
                              <p className="capitalize">{selectedEscalation.breachType}</p>
                            </div>
                            <div>
                              <span className="font-medium text-muted-foreground">Assigned User:</span>
                              <p>{selectedEscalation.assignedUser}</p>
                            </div>
                            <div>
                              <span className="font-medium text-muted-foreground">Current Assignee:</span>
                              <p>{selectedEscalation.currentAssignee || "Unassigned"}</p>
                            </div>
                          </div>

                          {selectedEscalation.escalationNotes && (
                            <div>
                              <span className="font-medium text-muted-foreground">Notes:</span>
                              <p className="text-sm text-muted-foreground mt-1 p-2 bg-muted rounded">
                                {selectedEscalation.escalationNotes}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      {/* Impact Assessment */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="w-4 h-4" />
                            Impact Assessment
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium">Merchant Impact</span>
                                <Badge className={
                                  selectedEscalation.merchantImpact === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                                  selectedEscalation.merchantImpact === "medium" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                                  "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400"
                                }>
                                  {selectedEscalation.merchantImpact}
                                </Badge>
                              </div>
                              <Progress 
                                value={
                                  selectedEscalation.merchantImpact === "high" ? 90 :
                                  selectedEscalation.merchantImpact === "medium" ? 60 : 30
                                } 
                                className="h-2"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium">Business Impact</span>
                                <Badge className={
                                  selectedEscalation.businessImpact === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                                  selectedEscalation.businessImpact === "medium" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                                  "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400"
                                }>
                                  {selectedEscalation.businessImpact}
                                </Badge>
                              </div>
                              <Progress 
                                value={
                                  selectedEscalation.businessImpact === "high" ? 90 :
                                  selectedEscalation.businessImpact === "medium" ? 60 : 30
                                } 
                                className="h-2"
                              />
                            </div>
                          </div>

                          <div className="pt-3 border-t text-sm">
                            <p className="text-muted-foreground">
                              <strong>Recommendation:</strong> 
                              {selectedEscalation.breachLevel >= 60 ? " Immediate admin intervention required" :
                               selectedEscalation.priority === "high" ? " Expedited resolution recommended" :
                               " Standard escalation procedures apply"}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="actions" className="space-y-4">
                    {/* Quick Actions */}
                    {selectedEscalation.status !== "resolved" && (
                      <Card>
                        <CardHeader>
                          <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {selectedEscalation.status === "open" && (
                              <Button 
                                onClick={() => handleAcknowledgeEscalation(selectedEscalation.id)}
                                className="flex-1"
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Acknowledge
                              </Button>
                            )}
                            
                            {selectedEscalation.breachLevel < 60 && currentRole === "warehouse-manager" && (
                              <Button 
                                variant="outline"
                                onClick={() => handleEscalateToAdmin(selectedEscalation.id)}
                                className="flex-1"
                              >
                                <Shield className="w-4 h-4 mr-2" />
                                Escalate to Admin
                              </Button>
                            )}
                            
                            <Button variant="outline" className="flex-1">
                              <Phone className="w-4 h-4 mr-2" />
                              Call Team
                            </Button>
                            
                            <Button variant="outline" className="flex-1">
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Send Alert
                            </Button>
                            
                            {selectedEscalation.status === "acknowledged" && (
                              <Button 
                                onClick={() => handleResolveEscalation(selectedEscalation.id)}
                                className="bg-green-600 hover:bg-green-700 flex-1"
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Mark Resolved
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Record New Action */}
                    {selectedEscalation.status !== "resolved" && (
                      <Card>
                        <CardHeader>
                          <CardTitle>Record Action</CardTitle>
                          <CardDescription>
                            Document actions taken to resolve this escalation
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <label className="font-medium text-muted-foreground text-sm">Action Type</label>
                            <Select value={newAction.type} onValueChange={(value) => setNewAction(prev => ({ ...prev, type: value }))}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select action type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="reassign">Reassign Task</SelectItem>
                                <SelectItem value="escalate">Escalate Further</SelectItem>
                                <SelectItem value="notify">Send Notification</SelectItem>
                                <SelectItem value="resource-allocation">Allocate Resources</SelectItem>
                                <SelectItem value="process-override">Process Override</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <label className="font-medium text-muted-foreground text-sm">Description</label>
                            <Textarea
                              value={newAction.description}
                              onChange={(e) => setNewAction(prev => ({ ...prev, description: e.target.value }))}
                              placeholder="Describe the action taken and expected outcome"
                              rows={3}
                            />
                          </div>

                          {newAction.type === "reassign" && (
                            <div>
                              <label className="font-medium text-muted-foreground text-sm">New Assignee</label>
                              <Select value={newAction.assignee} onValueChange={(value) => setNewAction(prev => ({ ...prev, assignee: value }))}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select team member" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="john-smith">John Smith</SelectItem>
                                  <SelectItem value="sarah-chen">Sarah Chen</SelectItem>
                                  <SelectItem value="mike-davis">Mike Davis</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}

                          <Button onClick={handleTakeAction} disabled={!newAction.type || !newAction.description}>
                            <Zap className="w-4 h-4 mr-2" />
                            Record Action
                          </Button>
                        </CardContent>
                      </Card>
                    )}

                    {/* Previous Actions */}
                    {selectedEscalation.actionsTaken && selectedEscalation.actionsTaken.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle>Actions Taken</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {selectedEscalation.actionsTaken.map(action => (
                              <div key={action.id} className="border-l-4 border-l-blue-500 pl-4 py-2">
                                <div className="flex items-center justify-between mb-1">
                                  <Badge variant="secondary" className="capitalize">
                                    {action.type.replace('-', ' ')}
                                  </Badge>
                                  <span className="text-sm text-muted-foreground">
                                    {new Date(action.takenAt).toLocaleString()}
                                  </span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-1">{action.description}</p>
                                <p className="text-xs text-muted-foreground">By: {action.takenBy}</p>
                                {action.result && (
                                  <p className="text-xs text-green-600 mt-1">Result: {action.result}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>

                  <TabsContent value="timeline" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Escalation Timeline</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-transparent dark:bg-red-950/30 rounded-full flex items-center justify-center flex-shrink-0">
                              <AlertTriangle className="w-4 h-4 text-red-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">SLA Breach Detected</h4>
                              <p className="text-sm text-muted-foreground">
                                {selectedEscalation.breachLevel}% breach in {selectedEscalation.breachType} process
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(selectedEscalation.triggeredAt).toLocaleString()}
                              </p>
                            </div>
                          </div>

                          {selectedEscalation.actionsTaken?.map((action, index) => (
                            <div key={action.id} className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center flex-shrink-0">
                                <Activity className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-medium capitalize">{action.type.replace('-', ' ')}</h4>
                                <p className="text-sm text-muted-foreground">{action.description}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(action.takenAt).toLocaleString()} by {action.takenBy}
                                </p>
                              </div>
                            </div>
                          ))}

                          {selectedEscalation.status === "resolved" && (
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center flex-shrink-0">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              </div>
                              <div>
                                <h4 className="font-medium">Escalation Resolved</h4>
                                <p className="text-sm text-muted-foreground">SLA breach successfully resolved</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date().toLocaleString()}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="resolution" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Resolution Plan</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="font-medium text-muted-foreground text-sm">Current Plan</label>
                          <p className="text-sm text-foreground p-3 bg-muted rounded mt-1">
                            {selectedEscalation.resolutionPlan || "No resolution plan defined yet"}
                          </p>
                        </div>

                        {selectedEscalation.estimatedResolution && (
                          <div>
                            <label className="font-medium text-muted-foreground text-sm">Estimated Resolution</label>
                            <p className="text-sm text-foreground mt-1">
                              {new Date(selectedEscalation.estimatedResolution).toLocaleString()}
                            </p>
                          </div>
                        )}

                        {selectedEscalation.status !== "resolved" && (
                          <div className="pt-4 border-t">
                            <h4 className="font-medium text-muted-foreground mb-3">Recommended Next Steps</h4>
                            <div className="space-y-2 text-sm">
                              {selectedEscalation.breachLevel >= 60 ? (
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-red-600" />
                                    <span>Critical: Immediate admin intervention required</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-blue-600" />
                                    <span>Contact merchant service for merchant notification</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-purple-600" />
                                    <span>Document incident for post-mortem review</span>
                                  </div>
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-orange-600" />
                                    <span>Reassign to available team member</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-blue-600" />
                                    <span>Monitor progress closely</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Bell className="w-4 h-4 text-green-600" />
                                    <span>Set up automated alerts for similar issues</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
