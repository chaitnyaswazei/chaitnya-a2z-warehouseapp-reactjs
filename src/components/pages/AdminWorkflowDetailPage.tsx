import { useState, useEffect } from "react";
import {
  Shield,
  Settings,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  BarChart3,
  TrendingUp,
  ArrowLeft,
  User,
  Target,
  Activity,
  Zap,
  Bell,
  ArrowRight,
  Hash,
  Calendar,
  Route,
  ExternalLink,
  FileText,
  Download,
  Upload,
  RefreshCw,
  Play,
  Pause,
  Square,
  Edit,
  Save,
  X,
  Plus,
  Minus,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Star,
  AlertCircle,
  CheckSquare,
  Filter,
  Search,
  Mail,
  Phone,
  MessageCircle,
  Monitor,
  Database,
  Server,
  Cpu,
  HardDrive,
  Wifi,
  Package,
  Truck,
  MapPin,
  Timer,
  Gauge,
  PieChart,
  LineChart,
  AreaChart,
  TrendingDown
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Alert, AlertDescription } from "../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Slider } from "../ui/slider";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface AdminWorkflowDetailPageProps {
  currentRole: UserRole;
  orderId?: string;
  onBack?: () => void;
}

interface WorkflowRule {
  id: string;
  name: string;
  category: "validation" | "assignment" | "picking" | "packing" | "dispatch";
  description: string;
  enabled: boolean;
  priority: number;
  conditions: WorkflowCondition[];
  actions: WorkflowAction[];
  lastModified: string;
  modifiedBy: string;
}

interface WorkflowCondition {
  id: string;
  type: "order_value" | "priority" | "item_count" | "merchant_type" | "location";
  operator: "equals" | "greater_than" | "less_than" | "contains";
  value: string | number;
}

interface WorkflowAction {
  id: string;
  type: "auto_assign" | "escalate" | "notify" | "require_approval" | "set_priority";
  parameters: Record<string, any>;
}

interface SLAConfiguration {
  processStage: "validation" | "assignment" | "picking" | "packing" | "dispatch";
  targetMinutes: number;
  warningThreshold: number; // percentage
  escalationLevel1: number; // percentage
  escalationLevel2: number; // percentage
  escalationLevel3: number; // percentage (100% breach)
  autoEscalation: boolean;
  businessHoursOnly: boolean;
  weekendsExcluded: boolean;
}

interface HighPriorityOrder {
  id: string;
  merchantName: string;
  orderValue: number;
  requestedBy: string;
  requestedAt: string;
  reason: string;
  urgencyLevel: "expedited" | "critical" | "emergency";
  approvalStatus: "pending" | "approved" | "rejected";
  approvedBy?: string;
  approvedAt?: string;
  businessJustification: string;
  estimatedImpact: string;
  resourceRequirements: string[];
}

interface FulfillmentKPI {
  metric: string;
  current: number;
  target: number;
  trend: "up" | "down" | "stable";
  period: "daily" | "weekly" | "monthly";
  unit: string;
  status: "good" | "warning" | "critical";
}

interface InventoryImpactAnalysis {
  category: string;
  currentStock: number;
  projectedDemand: number;
  daysOfStock: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  recommendedAction: string;
  affectedOrders: number;
}

interface CriticalEscalation {
  id: string;
  orderId: string;
  escalationLevel: 100;
  triggeredAt: string;
  processStage: string;
  timeBreach: number; // minutes over SLA
  businessImpact: "low" | "medium" | "high" | "critical";
  merchantImpact: "low" | "medium" | "high" | "critical";
  autoActions: string[];
  requiresAdminAction: boolean;
  status: "open" | "acknowledged" | "resolving" | "resolved";
  assignedTo: string;
  resolutionNotes?: string;
}

// Mock data
const mockWorkflowRules: WorkflowRule[] = [
  {
    id: "WR-001",
    name: "High Value Order Auto-Escalation",
    category: "validation",
    description: "Automatically escalate orders over $5000 for admin approval",
    enabled: true,
    priority: 1,
    conditions: [
      { id: "C1", type: "order_value", operator: "greater_than", value: 5000 }
    ],
    actions: [
      { id: "A1", type: "require_approval", parameters: { approver_role: "admin" } }
    ],
    lastModified: "2024-01-15 10:30",
    modifiedBy: "Admin User"
  },
  {
    id: "WR-002",
    name: "VIP Merchant Priority Assignment",
    category: "assignment",
    description: "Assign VIP merchant orders to senior staff members",
    enabled: true,
    priority: 2,
    conditions: [
      { id: "C2", type: "merchant_type", operator: "equals", value: "VIP" }
    ],
    actions: [
      { id: "A2", type: "auto_assign", parameters: { staff_level: "senior" } }
    ],
    lastModified: "2024-01-14 16:45",
    modifiedBy: "Admin User"
  }
];

const mockSLAConfig: SLAConfiguration[] = [
  {
    processStage: "validation",
    targetMinutes: 15,
    warningThreshold: 80,
    escalationLevel1: 20,
    escalationLevel2: 60,
    escalationLevel3: 100,
    autoEscalation: true,
    businessHoursOnly: false,
    weekendsExcluded: false
  },
  {
    processStage: "picking",
    targetMinutes: 30,
    warningThreshold: 75,
    escalationLevel1: 20,
    escalationLevel2: 60,
    escalationLevel3: 100,
    autoEscalation: true,
    businessHoursOnly: true,
    weekendsExcluded: true
  },
  {
    processStage: "dispatch",
    targetMinutes: 60,
    warningThreshold: 85,
    escalationLevel1: 20,
    escalationLevel2: 60,
    escalationLevel3: 100,
    autoEscalation: true,
    businessHoursOnly: false,
    weekendsExcluded: false
  }
];

const mockHighPriorityOrders: HighPriorityOrder[] = [
  {
    id: "HPO-001",
    merchantName: "TechCorp Solutions",
    orderValue: 15000,
    requestedBy: "Sales Manager",
    requestedAt: "2024-01-15 09:30",
    reason: "Client requires equipment for urgent project deployment",
    urgencyLevel: "critical",
    approvalStatus: "pending",
    businessJustification: "Client threatens to cancel $100k annual contract if not delivered by EOD",
    estimatedImpact: "Potential loss of major account relationship",
    resourceRequirements: ["Dedicated picker", "Express shipping", "Quality check bypass"]
  },
  {
    id: "HPO-002",
    merchantName: "Retail Solutions Inc",
    orderValue: 8500,
    requestedBy: "Account Manager",
    requestedAt: "2024-01-15 08:15",
    reason: "Equipment needed for peak shopping season",
    urgencyLevel: "expedited",
    approvalStatus: "approved",
    approvedBy: "Admin User",
    approvedAt: "2024-01-15 08:30",
    businessJustification: "Critical for seasonal revenue generation",
    estimatedImpact: "Supports client's busiest sales period",
    resourceRequirements: ["Priority queue", "Standard shipping"]
  }
];

const mockKPIs: FulfillmentKPI[] = [
  {
    metric: "Order Fulfillment Rate",
    current: 94.2,
    target: 96.0,
    trend: "up",
    period: "daily",
    unit: "%",
    status: "warning"
  },
  {
    metric: "Average Processing Time",
    current: 87,
    target: 90,
    trend: "stable",
    period: "daily",
    unit: "minutes",
    status: "good"
  },
  {
    metric: "SLA Compliance",
    current: 91.8,
    target: 95.0,
    trend: "down",
    period: "weekly",
    unit: "%",
    status: "warning"
  },
  {
    metric: "Error Rate",
    current: 2.1,
    target: 1.5,
    trend: "up",
    period: "daily",
    unit: "%",
    status: "critical"
  }
];

const mockInventoryImpact: InventoryImpactAnalysis[] = [
  {
    category: "POS Terminals",
    currentStock: 45,
    projectedDemand: 60,
    daysOfStock: 8,
    riskLevel: "high",
    recommendedAction: "Expedite reorder - stock will deplete in 8 days",
    affectedOrders: 12
  },
  {
    category: "Card Readers",
    currentStock: 120,
    projectedDemand: 80,
    daysOfStock: 18,
    riskLevel: "medium",
    recommendedAction: "Monitor closely - reorder in 2 weeks",
    affectedOrders: 5
  },
  {
    category: "Receipt Printers",
    currentStock: 200,
    projectedDemand: 45,
    daysOfStock: 53,
    riskLevel: "low",
    recommendedAction: "Stock levels adequate",
    affectedOrders: 0
  }
];

const mockCriticalEscalations: CriticalEscalation[] = [
  {
    id: "ESC-100-001",
    orderId: "ORD-2024-003",
    escalationLevel: 100,
    triggeredAt: "2024-01-15 11:45",
    processStage: "dispatch",
    timeBreach: 45,
    businessImpact: "critical",
    merchantImpact: "high",
    autoActions: ["Merchant notification sent", "Alternative delivery partner contacted"],
    requiresAdminAction: true,
    status: "open",
    assignedTo: "Super Admin"
  }
];

export function AdminWorkflowDetailPage({ currentRole, orderId, onBack }: AdminWorkflowDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [activeTab, setActiveTab] = useState("overview");
  const [workflowRules, setWorkflowRules] = useState<WorkflowRule[]>(mockWorkflowRules);
  const [slaConfig, setSlaConfig] = useState<SLAConfiguration[]>(mockSLAConfig);
  const [highPriorityOrders, setHighPriorityOrders] = useState<HighPriorityOrder[]>(mockHighPriorityOrders);
  const [kpis, setKpis] = useState<FulfillmentKPI[]>(mockKPIs);
  const [inventoryImpact, setInventoryImpact] = useState<InventoryImpactAnalysis[]>(mockInventoryImpact);
  const [criticalEscalations, setCriticalEscalations] = useState<CriticalEscalation[]>(mockCriticalEscalations);
  const [editingRule, setEditingRule] = useState<string | null>(null);
  const [editingSLA, setEditingSLA] = useState<string | null>(null);

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate KPI updates
      setKpis(prev => prev.map(kpi => ({
        ...kpi,
        current: kpi.current + (Math.random() - 0.5) * 0.1
      })));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getKPIColor = (status: string) => {
    switch (status) {
      case "good": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "warning": return "text-yellow-600 bg-transparent dark:bg-yellow-950/30";
      case "critical": return "text-red-600 bg-transparent dark:bg-red-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "medium": return "text-yellow-600 bg-transparent dark:bg-yellow-950/30";
      case "high": return "text-orange-600 bg-transparent dark:bg-orange-950/30";
      case "critical": return "text-red-600 bg-transparent dark:bg-red-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-green-600" />;
      case "down": return <TrendingDown className="w-4 h-4 text-red-600" />;
      case "stable": return <Activity className="w-4 h-4 text-muted-foreground" />;
      default: return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const handleApproveHighPriorityOrder = (orderId: string, approved: boolean) => {
    setHighPriorityOrders(prev => prev.map(order =>
      order.id === orderId
        ? {
            ...order,
            approvalStatus: approved ? "approved" : "rejected" as const,
            approvedBy: "Super Admin",
            approvedAt: new Date().toISOString()
          }
        : order
    ));

    toast.success(`Order ${approved ? "approved" : "rejected"}`, {
      description: `High priority order ${orderId} has been ${approved ? "approved" : "rejected"}`
    });
  };

  const handleUpdateSLA = (processStage: string, field: string, value: number | boolean) => {
    setSlaConfig(prev => prev.map(config =>
      config.processStage === processStage
        ? { ...config, [field]: value }
        : config
    ));

    toast.success("SLA Configuration Updated", {
      description: `${processStage} SLA settings have been updated`
    });
  };

  const handleToggleWorkflowRule = (ruleId: string) => {
    setWorkflowRules(prev => prev.map(rule =>
      rule.id === ruleId
        ? { ...rule, enabled: !rule.enabled }
        : rule
    ));

    const rule = workflowRules.find(r => r.id === ruleId);
    toast.success(`Rule ${rule?.enabled ? "Disabled" : "Enabled"}`, {
      description: `Workflow rule "${rule?.name}" has been ${rule?.enabled ? "disabled" : "enabled"}`
    });
  };

  const handleAcknowledgeCriticalEscalation = (escalationId: string) => {
    setCriticalEscalations(prev => prev.map(esc =>
      esc.id === escalationId
        ? { ...esc, status: "acknowledged" as const }
        : esc
    ));

    toast.success("Critical Escalation Acknowledged", {
      description: "You are now responsible for resolving this 100% SLA breach"
    });
  };

  const handleGenerateReport = (reportType: string) => {
    toast.success("Generating Report", {
      description: `${reportType} report is being generated. You'll be notified when it's ready.`
    });
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
              Admin Workflow Management
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">
              System-wide order workflow configuration and oversight
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onBack && (
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Orders
            </Button>
          )}
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Critical Escalations Alert */}
      {criticalEscalations.filter(esc => esc.status === "open").length > 0 && (
        <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-red-800 dark:text-red-400">
            <strong>CRITICAL ESCALATION:</strong> {criticalEscalations.filter(esc => esc.status === "open").length} Level 3 (100% SLA breach) escalation(s) require immediate admin attention.
            <Button
              variant="outline"
              size="sm"
              className="ml-2"
              onClick={() => setActiveTab("escalations")}
            >
              Review Now
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Main Tabs */}
      <Card>
        <CardHeader>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-7 h-12">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="rules">Workflow Rules</TabsTrigger>
              <TabsTrigger value="sla">SLA Config</TabsTrigger>
              <TabsTrigger value="escalations">Escalations</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="kpis">KPIs</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>

        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {/* System Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Monitor className="w-4 h-4" />
                      System Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Workflow Engine:</span>
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                        Active
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>SLA Monitoring:</span>
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                        Running
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Auto-Escalation:</span>
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                        Enabled
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Active Rules:</span>
                      <span className="font-semibold">{workflowRules.filter(r => r.enabled).length}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Critical Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Critical Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Open Escalations:</span>
                      <span className="font-semibold text-red-600">
                        {criticalEscalations.filter(e => e.status === "open").length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pending Approvals:</span>
                      <span className="font-semibold text-orange-600">
                        {highPriorityOrders.filter(o => o.approvalStatus === "pending").length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>SLA Breaches (24h):</span>
                      <span className="font-semibold text-yellow-600">7</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Critical Inventory:</span>
                      <span className="font-semibold text-red-600">
                        {inventoryImpact.filter(i => i.riskLevel === "critical").length}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Fulfillment Rate:</span>
                      <span className="font-semibold">94.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg Processing:</span>
                      <span className="font-semibold">87 min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SLA Compliance:</span>
                      <span className="font-semibold">91.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Error Rate:</span>
                      <span className="font-semibold text-red-600">2.1%</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Play className="w-4 h-4 mr-2" />
                      Run System Check
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Settings className="w-4 h-4 mr-2" />
                      Backup Config
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <FileText className="w-4 h-4 mr-2" />
                      Export Logs
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Bell className="w-4 h-4 mr-2" />
                      Test Alerts
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Administrative Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { time: "2 min ago", action: "SLA configuration updated for dispatch process", user: "Super Admin", type: "config" },
                      { time: "15 min ago", action: "High-priority order HPO-002 approved", user: "Super Admin", type: "approval" },
                      { time: "32 min ago", action: "Critical escalation ESC-100-001 acknowledged", user: "Super Admin", type: "escalation" },
                      { time: "1 hour ago", action: "Workflow rule WR-001 enabled", user: "Super Admin", type: "rule" }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.type === "escalation" ? "bg-transparent dark:bg-red-950/200" :
                          activity.type === "approval" ? "bg-transparent dark:bg-orange-950/200" :
                          activity.type === "config" ? "bg-transparent dark:bg-blue-950/200" :
                          "bg-transparent dark:bg-green-950/200"
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-foreground">{activity.action}</p>
                          <p className="text-xs text-muted-foreground">{activity.time} by {activity.user}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Workflow Rules Tab */}
            <TabsContent value="rules" className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Workflow Rule Management</h3>
                  <p className="text-sm text-muted-foreground">Configure automated workflow rules and conditions</p>
                </div>
                <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Rule
                </Button>
              </div>

              <div className="space-y-4">
                {workflowRules.map(rule => (
                  <Card key={rule.id} className={`${rule.enabled ? 'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20' : 'border-border bg-muted'}`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={rule.enabled}
                              onCheckedChange={() => handleToggleWorkflowRule(rule.id)}
                            />
                            <span className="font-semibold text-foreground">{rule.name}</span>
                          </div>
                          <Badge variant="outline" className="capitalize">
                            {rule.category}
                          </Badge>
                          <Badge variant="secondary">
                            Priority {rule.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">{rule.description}</p>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-muted-foreground">Conditions:</span>
                          <div className="mt-1">
                            {rule.conditions.map(condition => (
                              <div key={condition.id} className="text-muted-foreground">
                                {condition.type.replace('_', ' ')} {condition.operator.replace('_', ' ')} {condition.value}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="font-medium text-muted-foreground">Actions:</span>
                          <div className="mt-1">
                            {rule.actions.map(action => (
                              <div key={action.id} className="text-muted-foreground capitalize">
                                {action.type.replace('_', ' ')}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
                        Last modified: {rule.lastModified} by {rule.modifiedBy}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* SLA Configuration Tab */}
            <TabsContent value="sla" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">SLA Configuration Management</h3>
                <p className="text-sm text-muted-foreground">Configure Service Level Agreement parameters for all process stages</p>
              </div>

              <div className="space-y-4">
                {slaConfig.map(config => (
                  <Card key={config.processStage}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="capitalize">{config.processStage} SLA</span>
                        <Badge className={config.autoEscalation ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-muted text-foreground"}>
                          {config.autoEscalation ? "Auto-Escalation On" : "Manual Only"}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Target (minutes)</label>
                          <Input
                            type="number"
                            value={config.targetMinutes}
                            onChange={(e) => handleUpdateSLA(config.processStage, "targetMinutes", parseInt(e.target.value))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Warning (%)</label>
                          <Input
                            type="number"
                            value={config.warningThreshold}
                            onChange={(e) => handleUpdateSLA(config.processStage, "warningThreshold", parseInt(e.target.value))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Level 1 (%)</label>
                          <Input
                            type="number"
                            value={config.escalationLevel1}
                            onChange={(e) => handleUpdateSLA(config.processStage, "escalationLevel1", parseInt(e.target.value))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Level 2 (%)</label>
                          <Input
                            type="number"
                            value={config.escalationLevel2}
                            onChange={(e) => handleUpdateSLA(config.processStage, "escalationLevel2", parseInt(e.target.value))}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium text-muted-foreground">Auto-Escalation</label>
                          <Switch
                            checked={config.autoEscalation}
                            onCheckedChange={(checked) => handleUpdateSLA(config.processStage, "autoEscalation", checked)}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium text-muted-foreground">Business Hours Only</label>
                          <Switch
                            checked={config.businessHoursOnly}
                            onCheckedChange={(checked) => handleUpdateSLA(config.processStage, "businessHoursOnly", checked)}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium text-muted-foreground">Exclude Weekends</label>
                          <Switch
                            checked={config.weekendsExcluded}
                            onCheckedChange={(checked) => handleUpdateSLA(config.processStage, "weekendsExcluded", checked)}
                          />
                        </div>
                      </div>

                      <Alert className="border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-orange-800 dark:text-orange-400">
                          <strong>Level 3 Escalation:</strong> 100% SLA breach automatically escalates to Super Admin (you).
                          This cannot be disabled for compliance reasons.
                        </AlertDescription>
                      </Alert>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Critical Escalations Tab */}
            <TabsContent value="escalations" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">Level 3 Critical Escalations</h3>
                <p className="text-sm text-muted-foreground">100% SLA breaches requiring immediate admin intervention</p>
              </div>

              {criticalEscalations.length > 0 ? (
                <div className="space-y-4">
                  {criticalEscalations.map(escalation => (
                    <Card key={escalation.id} className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full bg-transparent dark:bg-red-950/200 animate-pulse" />
                            <div>
                              <h4 className="font-semibold text-red-900">
                                Critical Escalation: {escalation.id}
                              </h4>
                              <p className="text-sm text-red-700">
                                Order {escalation.orderId} • {escalation.processStage} • {escalation.timeBreach}min overdue
                              </p>
                            </div>
                          </div>
                          <Badge className="bg-red-200 text-red-800 dark:text-red-400">
                            Level 3 (100%)
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                          <div>
                            <span className="font-medium text-muted-foreground">Business Impact:</span>
                            <Badge className={escalation.businessImpact === "critical" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 ml-2" : "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 ml-2"}>
                              {escalation.businessImpact}
                            </Badge>
                          </div>
                          <div>
                            <span className="font-medium text-muted-foreground">Merchant Impact:</span>
                            <Badge className={escalation.merchantImpact === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 ml-2" : "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 ml-2"}>
                              {escalation.merchantImpact}
                            </Badge>
                          </div>
                          <div>
                            <span className="font-medium text-muted-foreground">Triggered:</span>
                            <p className="text-muted-foreground">{new Date(escalation.triggeredAt).toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="font-medium text-muted-foreground">Status:</span>
                            <Badge className={
                              escalation.status === "open" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 ml-2" :
                              escalation.status === "acknowledged" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 ml-2" :
                              "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 ml-2"
                            }>
                              {escalation.status}
                            </Badge>
                          </div>
                        </div>

                        <div className="mb-4">
                          <span className="font-medium text-muted-foreground">Automated Actions Taken:</span>
                          <ul className="mt-1 text-sm text-muted-foreground">
                            {escalation.autoActions.map((action, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-600" />
                                {action}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {escalation.status === "open" && (
                          <div className="flex gap-2">
                            <Button
                              onClick={() => handleAcknowledgeCriticalEscalation(escalation.id)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              <Shield className="w-4 h-4 mr-2" />
                              Acknowledge & Take Control
                            </Button>
                            <Button variant="outline">
                              <Phone className="w-4 h-4 mr-2" />
                              Contact Team
                            </Button>
                            <Button variant="outline">
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Merchant Service
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Critical Escalations</h3>
                    <p className="text-muted-foreground">All processes are running within acceptable SLA parameters</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* High Priority Approvals Tab */}
            <TabsContent value="approvals" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">High-Priority Order Approvals</h3>
                <p className="text-sm text-muted-foreground">Review and approve expedited and critical orders</p>
              </div>

              <div className="space-y-4">
                {highPriorityOrders.map(order => (
                  <Card key={order.id} className={`${
                    order.urgencyLevel === "emergency" ? "border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20" :
                    order.urgencyLevel === "critical" ? "border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20" :
                    "border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20"
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {order.merchantName} - {order.merchantName}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Order Value: ${order.orderValue.toLocaleString()} • Requested: {new Date(order.requestedAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={
                            order.urgencyLevel === "emergency" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                            order.urgencyLevel === "critical" ? "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" :
                            "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
                          }>
                            {order.urgencyLevel.toUpperCase()}
                          </Badge>
                          <Badge className={
                            order.approvalStatus === "pending" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                            order.approvalStatus === "approved" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                            "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
                          }>
                            {order.approvalStatus}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                        <div>
                          <span className="font-medium text-muted-foreground">Reason for Priority:</span>
                          <p className="text-sm text-muted-foreground mt-1">{order.reason}</p>
                        </div>
                        <div>
                          <span className="font-medium text-muted-foreground">Business Justification:</span>
                          <p className="text-sm text-muted-foreground mt-1">{order.businessJustification}</p>
                        </div>
                        <div>
                          <span className="font-medium text-muted-foreground">Estimated Impact:</span>
                          <p className="text-sm text-muted-foreground mt-1">{order.estimatedImpact}</p>
                        </div>
                        <div>
                          <span className="font-medium text-muted-foreground">Resource Requirements:</span>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {order.resourceRequirements.map((req, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {req}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {order.approvalStatus === "pending" ? (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleApproveHighPriorityOrder(order.id, true)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve Priority
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => handleApproveHighPriorityOrder(order.id, false)}
                            className="border-red-200 dark:border-red-800 text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Reject Request
                          </Button>
                          <Button variant="outline">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Request More Info
                          </Button>
                        </div>
                      ) : (
                        <div className="text-sm text-muted-foreground">
                          {order.approvalStatus === "approved" ? "Approved" : "Rejected"} by {order.approvedBy} on {order.approvedAt ? new Date(order.approvedAt).toLocaleString() : "N/A"}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* KPIs Tab */}
            <TabsContent value="kpis" className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Fulfillment KPIs & Analytics</h3>
                  <p className="text-sm text-muted-foreground">Real-time performance metrics and trend analysis</p>
                </div>
                <Button variant="outline">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh Data
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map(kpi => (
                  <Card key={kpi.metric}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">{kpi.metric}</span>
                        {getTrendIcon(kpi.trend)}
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl font-bold text-foreground">
                          {kpi.current.toFixed(1)}{kpi.unit}
                        </span>
                        <Badge className={getKPIColor(kpi.status)}>
                          {kpi.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Target: {kpi.target}{kpi.unit}</span>
                        <span className="capitalize">{kpi.period}</span>
                      </div>
                      <Progress
                        value={(kpi.current / kpi.target) * 100}
                        className="mt-2"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Inventory Impact Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    Inventory Impact Analysis
                  </CardTitle>
                  <CardDescription>
                    Current stock levels and projected demand impact on order fulfillment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {inventoryImpact.map(item => (
                      <div key={item.category} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-medium text-foreground">{item.category}</span>
                            <Badge className={getRiskColor(item.riskLevel)}>
                              {item.riskLevel} risk
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground grid grid-cols-3 gap-4">
                            <span>Stock: {item.currentStock}</span>
                            <span>Demand: {item.projectedDemand}</span>
                            <span>Days Left: {item.daysOfStock}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{item.recommendedAction}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Affected Orders</p>
                          <p className="text-lg font-semibold">{item.affectedOrders}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">Performance Reports & Analytics</h3>
                <p className="text-sm text-muted-foreground">Generate comprehensive operational and performance reports</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Operations Report */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      Operations Report
                    </CardTitle>
                    <CardDescription>
                      Daily/weekly/monthly operational metrics
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select defaultValue="weekly">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={() => handleGenerateReport("Operations")}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>

                {/* SLA Compliance Report */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      SLA Compliance
                    </CardTitle>
                    <CardDescription>
                      Service level agreement compliance analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Processes</SelectItem>
                        <SelectItem value="validation">Validation</SelectItem>
                        <SelectItem value="picking">Picking</SelectItem>
                        <SelectItem value="dispatch">Dispatch</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={() => handleGenerateReport("SLA Compliance")}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>

                {/* Team Performance Report */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Team Performance
                    </CardTitle>
                    <CardDescription>
                      Individual and team productivity metrics
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select defaultValue="team">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="team">Team Summary</SelectItem>
                        <SelectItem value="individual">Individual</SelectItem>
                        <SelectItem value="department">By Department</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={() => handleGenerateReport("Team Performance")}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>

                {/* Inventory Impact Report */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-4 h-4" />
                      Inventory Impact
                    </CardTitle>
                    <CardDescription>
                      Stock level impact on fulfillment capacity
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select defaultValue="summary">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="summary">Executive Summary</SelectItem>
                        <SelectItem value="detailed">Detailed Analysis</SelectItem>
                        <SelectItem value="forecast">Demand Forecast</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={() => handleGenerateReport("Inventory Impact")}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>

                {/* Escalation Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Escalation Analysis
                    </CardTitle>
                    <CardDescription>
                      Detailed analysis of escalations and resolutions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Select defaultValue="all-levels">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-levels">All Levels</SelectItem>
                        <SelectItem value="level-1">Level 1 Only</SelectItem>
                        <SelectItem value="level-2">Level 2 Only</SelectItem>
                        <SelectItem value="level-3">Level 3 (Critical)</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      onClick={() => handleGenerateReport("Escalation Analysis")}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>

                {/* Custom Report Builder */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Custom Report
                    </CardTitle>
                    <CardDescription>
                      Build custom reports with specific metrics
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Report Builder
                    </Button>
                    <Button
                      onClick={() => handleGenerateReport("Custom")}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generate Custom
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Scheduled Reports */}
              <Card>
                <CardHeader>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <CardDescription>
                    Automatically generated reports sent to stakeholders
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Daily Operations Summary", frequency: "Daily 9:00 AM", recipients: "Management Team", status: "Active" },
                      { name: "Weekly SLA Report", frequency: "Monday 8:00 AM", recipients: "Executives", status: "Active" },
                      { name: "Monthly Performance Review", frequency: "1st of month", recipients: "All Stakeholders", status: "Active" }
                    ].map((report, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-foreground">{report.name}</p>
                          <p className="text-sm text-muted-foreground">{report.frequency} • {report.recipients}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                            {report.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
    </AsyncDataContainer>
  );
}
