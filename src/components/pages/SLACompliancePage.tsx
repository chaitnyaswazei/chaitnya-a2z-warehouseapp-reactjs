import { useState, useEffect } from 'react';
import {
  Shield,
  Clock,
  AlertTriangle,
  CheckCircle,
  FileText,
  Settings,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  Target,
  Activity,
  BarChart3,
  RefreshCw,
  Filter,
  Search,
  Bell,
  Edit,
  Play,
  Pause,
  Eye,
  AlertCircle,
  ChevronRight,
  FileWarning,
  Timer,
  Zap,
  Building,
  Package,
  Truck,
  CheckSquare,
  RotateCcw,
  Lock,
  X,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Alert, AlertDescription } from "../ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { SLAConfigurationFlow } from "../flows/config/SLAConfigurationFlow";
import { UnifiedDialog } from "../ui/unified-dialog";


interface SLACompliancePageProps {
  currentRole: UserRole;
}

interface SLARule {
  id: string;
  name: string;
  category: "picking" | "packing" | "dispatch" | "delivery" | "returns";
  threshold: number; // in minutes
  escalationLevels: {
    level1: number; // 20% breach
    level2: number; // 60% breach
    level3: number; // 100% breach
  };
  autoAssignTimeout: number; // in minutes
  status: "active" | "paused" | "inactive";
  compliance: number; // percentage
}

interface EscalationEvent {
  id: string;
  orderId: string;
  ruleId: string;
  level: 1 | 2 | 3;
  escalatedTo: string;
  timestamp: string;
  status: "open" | "acknowledged" | "resolved";
  description: string;
}

interface ComplianceDocument {
  id: string;
  name: string;
  type: "policy" | "procedure" | "certification" | "training";
  uploadDate: string;
  expiryDate: string;
  status: "active" | "expiring" | "expired";
  uploadedBy: string;
  size: string;
}

export function SLACompliancePage({ currentRole }: SLACompliancePageProps) {

  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSLAConfiguration, setShowSLAConfiguration] = useState(false);
  const [selectedSLARule, setSelectedSLARule] = useState<SLARule | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingAction, setPendingAction] = useState<{action: string, ruleId: string} | null>(null);
  const [showEscalationDetails, setShowEscalationDetails] = useState(false);
  const [selectedEscalation, setSelectedEscalation] = useState<EscalationEvent | null>(null);

  // Reset state when role changes
  useEffect(() => {
    setActiveTab("dashboard");
    setSearchTerm("");
    setShowSLAConfiguration(false);
    setSelectedSLARule(null);
    setShowConfirmDialog(false);
    setPendingAction(null);
    setShowEscalationDetails(false);
    setSelectedEscalation(null);
  }, [currentRole]);

  // Permission check - only super-admin can access
  if (currentRole !== "super-admin") {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center text-center p-8">
            <div className="w-16 h-16 bg-transparent dark:bg-red-950/30 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-4">
              This module is restricted to Warehouse Administrators only.
            </p>
            <Badge variant="destructive">Permission Required: Super Admin</Badge>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Mock data for SLA rules
  const [slaRules, setSlaRules] = useState<SLARule[]>([
    {
      id: "SLA-001",
      name: "Order Picking SLA",
      category: "picking",
      threshold: 30,
      escalationLevels: { level1: 6, level2: 18, level3: 30 },
      autoAssignTimeout: 35,
      status: "active",
      compliance: 94.2
    },
    {
      id: "SLA-002",
      name: "Order Packing SLA",
      category: "packing",
      threshold: 20,
      escalationLevels: { level1: 4, level2: 12, level3: 20 },
      autoAssignTimeout: 25,
      status: "active",
      compliance: 97.8
    },
    {
      id: "SLA-003",
      name: "Dispatch Processing SLA",
      category: "dispatch",
      threshold: 45,
      escalationLevels: { level1: 9, level2: 27, level3: 45 },
      autoAssignTimeout: 50,
      status: "active",
      compliance: 89.6
    },
    {
      id: "SLA-004",
      name: "Delivery Completion SLA",
      category: "delivery",
      threshold: 480, // 8 hours
      escalationLevels: { level1: 96, level2: 288, level3: 480 },
      autoAssignTimeout: 600,
      status: "active",
      compliance: 92.4
    },
    {
      id: "SLA-005",
      name: "Returns Processing SLA",
      category: "returns",
      threshold: 240, // 4 hours
      escalationLevels: { level1: 48, level2: 144, level3: 240 },
      autoAssignTimeout: 300,
      status: "paused",
      compliance: 85.7
    }
  ]);

  // Mock escalation events
  const escalationEvents: EscalationEvent[] = [
    {
      id: "ESC-001",
      orderId: "ORD-2024-156",
      ruleId: "SLA-001",
      level: 2,
      escalatedTo: "Manager: Sarah Chen",
      timestamp: "2024-01-15 14:23",
      status: "acknowledged",
      description: "Order picking exceeded 60% threshold (18 minutes)"
    },
    {
      id: "ESC-002",
      orderId: "ORD-2024-157",
      ruleId: "SLA-003",
      level: 3,
      escalatedTo: "Super Admin: System Alert",
      timestamp: "2024-01-15 13:45",
      status: "open",
      description: "Dispatch processing exceeded 100% threshold (45 minutes)"
    },
    {
      id: "ESC-003",
      orderId: "ORD-2024-158",
      ruleId: "SLA-002",
      level: 1,
      escalatedTo: "Manager: John Smith",
      timestamp: "2024-01-15 12:30",
      status: "resolved",
      description: "Order packing exceeded 20% threshold (4 minutes)"
    }
  ];

  // Mock compliance documents
  const complianceDocuments: ComplianceDocument[] = [
    {
      id: "DOC-001",
      name: "Warehouse Safety Protocol 2024",
      type: "policy",
      uploadDate: "2024-01-01",
      expiryDate: "2024-12-31",
      status: "active",
      uploadedBy: "Admin User",
      size: "2.4 MB"
    },
    {
      id: "DOC-002",
      name: "Quality Control Procedures",
      type: "procedure",
      uploadDate: "2023-12-15",
      expiryDate: "2024-02-15",
      status: "expiring",
      uploadedBy: "QC Manager",
      size: "1.8 MB"
    },
    {
      id: "DOC-003",
      name: "ISO 9001 Certification",
      type: "certification",
      uploadDate: "2023-06-01",
      expiryDate: "2024-01-01",
      status: "expired",
      uploadedBy: "Compliance Officer",
      size: "890 KB"
    }
  ];

  // Calculate overall metrics
  const overallCompliance = slaRules.length > 0
    ? slaRules.reduce((acc, rule) => acc + rule.compliance, 0) / slaRules.length
    : 0;
  const activeRules = slaRules.filter(rule => rule.status === "active").length;
  const pausedRules = slaRules.filter(rule => rule.status === "paused").length;
  const openEscalations = escalationEvents.filter(event => event.status === "open").length;
  const expiringDocs = complianceDocuments.filter(doc => doc.status === "expiring" || doc.status === "expired").length;

  // Helper functions
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "picking": return <Package className="w-4 h-4" />;
      case "packing": return <CheckSquare className="w-4 h-4" />;
      case "dispatch": return <Truck className="w-4 h-4" />;
      case "delivery": return <Building className="w-4 h-4" />;
      case "returns": return <RotateCcw className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "picking": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "packing": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
      case "dispatch": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "delivery": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "returns": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "paused": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "inactive": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getComplianceColor = (compliance: number) => {
    if (compliance >= 95) return "text-green-600";
    if (compliance >= 90) return "text-yellow-600";
    return "text-red-600";
  };

  const getEscalationLevelColor = (level: number) => {
    switch (level) {
      case 1: return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case 2: return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case 3: return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const handleRefreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Data refreshed successfully");
    }, 1000);
  };



  const handleSLAAction = (action: string, ruleId: string) => {
    if (action === "Edit") {
      const rule = slaRules.find(r => r.id === ruleId);
      if (rule) {
        setSelectedSLARule(rule);
        setShowSLAConfiguration(true);
        toast.info("Opening SLA rule editor", {
          description: `Editing ${rule.name}`
        });
      }
    } else if (action === "Pause" || action === "Activate") {
      setPendingAction({ action, ruleId });
      setShowConfirmDialog(true);
    } else {
      toast.success(`SLA rule ${action}`, {
        description: `Rule ${ruleId} has been ${action.toLowerCase()}`
      });
    }
  };

  const handleCreateNewSLA = () => {
    setSelectedSLARule(null);
    setShowSLAConfiguration(true);
    toast.info("Creating new SLA rule", {
      description: "Configure your new SLA rule settings"
    });
  };

  const handleConfirmAction = () => {
    if (!pendingAction) return;

    const { action, ruleId } = pendingAction;
    const rule = slaRules.find(r => r.id === ruleId);

    if (!rule) {
      toast.error("Rule not found", {
        description: "The selected SLA rule could not be found"
      });
      return;
    }

    setSlaRules(prevRules =>
      prevRules.map(r =>
        r.id === ruleId
          ? { ...r, status: action === "Pause" ? "paused" : "active" }
          : r
      )
    );

    const newStatus = action === "Pause" ? "paused" : "activated";
    toast.success(`SLA rule ${newStatus}`, {
      description: `${rule.name} has been ${newStatus} successfully`
    });

    setShowConfirmDialog(false);
    setPendingAction(null);
  };

  const handleCancelAction = () => {
    setShowConfirmDialog(false);
    setPendingAction(null);
  };

  const handleSLAConfigurationClose = () => {
    setShowSLAConfiguration(false);
    setSelectedSLARule(null);
  };

  const handleViewEscalation = (escalationId: string) => {
    const escalation = escalationEvents.find(e => e.id === escalationId);
    if (escalation) {
      setSelectedEscalation(escalation);
      setShowEscalationDetails(true);
      toast.info("Opening escalation details", {
        description: `Viewing details for ${escalation.orderId}`
      });
    }
  };

  const handleEscalationDetailsClose = () => {
    setShowEscalationDetails(false);
    setSelectedEscalation(null);
  };

  const filteredRules = slaRules.filter(rule => {
    const matchesSearch = rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rule.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
      <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="space-y-1">
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
                SLA & Compliance Management
                <span className="text-primary ml-2 text-sm font-medium">(Admin Only)</span>
              </h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">
                Service level agreements, escalation management, and compliance tracking
              </p>
            </div>
          </div>
        </div>

        {/* Main Content with Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Tab Navigation */}
          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <TabsList className="grid w-full grid-cols-2 h-12">
                <TabsTrigger value="dashboard" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Dashboard
                </TabsTrigger>
                <TabsTrigger value="sla-rules" className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  SLA Rules
                </TabsTrigger>
              </TabsList>
            </CardHeader>
          </Card>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Overall SLA Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Overall Compliance</p>
                    <p className="text-2xl font-bold text-green-600">92.1%</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-950/30 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Active Violations</p>
                    <p className="text-2xl font-bold text-red-600">29</p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-950/30 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Active SLA Rules</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold text-foreground">4 of 5</p>
                      <span className="text-xs text-muted-foreground">1 paused</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/30 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Avg Response Time</p>
                    <p className="text-2xl font-bold text-foreground">18.4 min</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/30 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </Card>
            </div>

            {/* SLA Compliance Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  7-Day Compliance Trend
                </CardTitle>
                <CardDescription>
                  Overall SLA compliance performance over the past week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={[
                    { day: 'Mon', compliance: 89.5, target: 90 },
                    { day: 'Tue', compliance: 91.2, target: 90 },
                    { day: 'Wed', compliance: 88.8, target: 90 },
                    { day: 'Thu', compliance: 92.4, target: 90 },
                    { day: 'Fri', compliance: 93.1, target: 90 },
                    { day: 'Sat', compliance: 91.8, target: 90 },
                    { day: 'Sun', compliance: 92.1, target: 90 },
                  ]}>
                    <defs>
                      <linearGradient id="complianceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} domain={[85, 95]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="compliance"
                      stroke="#10b981"
                      strokeWidth={2}
                      fill="url(#complianceGradient)"
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Active Escalations & SLA Rules Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Escalations Table */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      Active Escalations
                    </CardTitle>
                    <Badge variant="destructive">2 Open</Badge>
                  </div>
                  <CardDescription>
                    Real-time SLA violations requiring immediate attention
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {escalationEvents.filter(e => e.status !== "resolved").map((escalation) => (
                      <div
                        key={escalation.id}
                        className={`p-4 rounded-lg border border-border/60 border-l-4 cursor-pointer hover:bg-muted transition-colors ${
                          escalation.level === 3 ? 'border-red-500 bg-transparent dark:bg-red-950/20' :
                          escalation.level === 2 ? 'border-orange-500 bg-transparent dark:bg-orange-950/20' :
                          'border-yellow-500 bg-transparent dark:bg-yellow-950/20'
                        }`}
                        onClick={() => {
                          setSelectedEscalation(escalation);
                          setShowEscalationDetails(true);
                        }}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-foreground">{escalation.orderId}</span>
                              <Badge variant={escalation.status === "open" ? "destructive" : "default"} className="text-xs">
                                Level {escalation.level}
                              </Badge>
                              <Badge variant="outline" className="text-xs capitalize">
                                {escalation.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{escalation.description}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 ml-2" />
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            <Users className="w-3 h-3 inline mr-1" />
                            {escalation.escalatedTo}
                          </span>
                          <span className="text-muted-foreground">{escalation.timestamp}</span>
                        </div>
                      </div>
                    ))}

                    {escalationEvents.filter(e => e.status === "resolved").slice(0, 1).map((escalation) => (
                      <div
                        key={escalation.id}
                        className="p-4 rounded-lg border border-border/60 border-l-4 border-green-500 bg-transparent dark:bg-green-950/20 opacity-60"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-foreground">{escalation.orderId}</span>
                              <Badge variant="outline" className="text-xs bg-transparent dark:bg-green-950/30 border-green-300 text-green-700">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Resolved
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{escalation.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            <Users className="w-3 h-3 inline mr-1" />
                            {escalation.escalatedTo}
                          </span>
                          <span className="text-muted-foreground">{escalation.timestamp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* SLA Rules Status Overview */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    SLA Rules Status
                  </CardTitle>
                  <CardDescription>
                    Current status and configuration of all SLA rules
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Order Picking - Active */}
                    <div className="p-4 border rounded-lg hover:bg-muted transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4 text-blue-600" />
                          <div>
                            <span className="font-medium text-foreground">Order Picking</span>
                            <p className="text-xs text-muted-foreground">SLA-001</p>
                          </div>
                        </div>
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      </div>
                    </div>

                    {/* Order Packing - Active */}
                    <div className="p-3 border rounded-lg hover:bg-muted transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <CheckSquare className="w-4 h-4 text-purple-600" />
                          <div>
                            <span className="font-medium text-foreground">Order Packing</span>
                            <p className="text-xs text-muted-foreground">SLA-002</p>
                          </div>
                        </div>
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      </div>
                    </div>

                    {/* Dispatch - Active */}
                    <div className="p-3 border rounded-lg hover:bg-muted transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Truck className="w-4 h-4 text-indigo-600" />
                          <div>
                            <span className="font-medium text-foreground">Dispatch</span>
                            <p className="text-xs text-muted-foreground">SLA-003</p>
                          </div>
                        </div>
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      </div>
                    </div>

                    {/* Delivery - Active */}
                    <div className="p-3 border rounded-lg hover:bg-muted transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <div>
                            <span className="font-medium text-foreground">Delivery</span>
                            <p className="text-xs text-muted-foreground">SLA-004</p>
                          </div>
                        </div>
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      </div>
                    </div>

                    {/* Returns Processing - PAUSED */}
                    <div className="p-3 border-2 border-orange-200 dark:border-orange-800 rounded-lg bg-transparent dark:bg-orange-950/20 hover:bg-orange-100 dark:hover:bg-orange-950/30 dark:bg-orange-950/30 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <RotateCcw className="w-4 h-4 text-orange-600" />
                          <div>
                            <span className="font-medium text-foreground">Returns Processing</span>
                            <p className="text-xs text-muted-foreground">SLA-005</p>
                          </div>
                        </div>
                        <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-300">
                          <Pause className="w-3 h-3 mr-1" />
                          Paused
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* SLA Rules Tab */}
          <TabsContent value="sla-rules" className="space-y-6">
            {/* Filters and Actions */}
            <Card>
              <div className="flex flex-col sm:flex-row gap-6 items-center justify-between">
                <Input
                  placeholder="Search SLA rules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
                <Button
                  onClick={handleCreateNewSLA}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Create SLA Rule
                </Button>
              </div>
            </Card>

            {/* SLA Rules Table */}
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead className="w-[25%]">SLA Rule</TableHead>
                    <TableHead className="w-[20%]">Compliance</TableHead>
                    <TableHead className="w-[25%]">Escalation Levels (L1/L2/L3)</TableHead>
                    <TableHead className="w-[15%]">Status</TableHead>
                    <TableHead className="w-[15%]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRules.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                        No SLA rules found matching your filters
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredRules.map((rule) => (
                      <TableRow key={rule.id} className="hover:bg-muted/50">
                        <TableCell>
                          <p className="font-medium text-foreground">{rule.name}</p>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            rule.status === "paused" ? "text-muted-foreground" : "text-foreground"
                          }`}>
                            {rule.compliance}%
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <span className="font-medium text-foreground">{rule.escalationLevels.level1}min</span>
                            <span className="font-medium text-foreground">{rule.escalationLevels.level2}min</span>
                            <span className="font-medium text-foreground">{rule.escalationLevels.level3}min</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(rule.status)}>
                            {rule.status === "active" ? (
                              <CheckCircle className="w-3 h-3 mr-1" />
                            ) : rule.status === "paused" ? (
                              <Pause className="w-3 h-3 mr-1" />
                            ) : null}
                            {rule.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSLAAction("Edit", rule.id)}
                              className="h-8"
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleSLAAction(rule.status === "active" ? "Pause" : "Activate", rule.id)}
                              className="h-8"
                            >
                              {rule.status === "active" ? (
                                <>
                                  <Pause className="w-3 h-3 mr-1" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="w-3 h-3 mr-1" />
                                  Activate
                                </>
                              )}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>


      {/* Dialog Components */}
      <SLAConfigurationFlow
        open={showSLAConfiguration}
        onClose={handleSLAConfigurationClose}
        rule={selectedSLARule}
      />

        <UnifiedDialog
          open={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          title="Confirm Action"
          description={pendingAction ? `Are you sure you want to ${pendingAction.action.toLowerCase()} this SLA rule?` : ""}
          size="xs"
        >
          <div className="p-6">
            <div className="flex justify-end">
              <Button onClick={handleConfirmAction}>
                Confirm
              </Button>
            </div>
          </div>
        </UnifiedDialog>

        <UnifiedDialog
          open={showEscalationDetails}
          onOpenChange={setShowEscalationDetails}
          title="Escalation Details"
          description={selectedEscalation ? `Order ${selectedEscalation.orderId} escalation information` : ""}
        >
          {selectedEscalation && (
            <div className="flex flex-col h-full">
              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto scrollbar-thin mobile-scroll p-6 space-y-4">
                {/* Level Indicator */}
                <div className={`p-4 rounded-lg border ${
                  selectedEscalation.level === 3 ? 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800' :
                  selectedEscalation.level === 2 ? 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800' :
                  'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        selectedEscalation.level === 3 ? 'bg-red-100 dark:bg-red-900/50' :
                        selectedEscalation.level === 2 ? 'bg-orange-100 dark:bg-orange-900/50' :
                        'bg-yellow-100 dark:bg-yellow-900/50'
                      }`}>
                        <AlertTriangle className={`w-5 h-5 ${
                          selectedEscalation.level === 3 ? 'text-red-600 dark:text-red-400' :
                          selectedEscalation.level === 2 ? 'text-orange-600 dark:text-orange-400' :
                          'text-yellow-600 dark:text-yellow-400'
                        }`} />
                      </div>
                      <div>
                        <p className={`font-semibold ${
                          selectedEscalation.level === 3 ? 'text-red-900 dark:text-red-100' :
                          selectedEscalation.level === 2 ? 'text-orange-900 dark:text-orange-100' :
                          'text-yellow-900 dark:text-yellow-100'
                        }`}>
                          Level {selectedEscalation.level} Escalation
                        </p>
                        <p className={`text-xs ${
                          selectedEscalation.level === 3 ? 'text-red-600 dark:text-red-400' :
                          selectedEscalation.level === 2 ? 'text-orange-600 dark:text-orange-400' :
                          'text-yellow-600 dark:text-yellow-400'
                        }`}>
                          {selectedEscalation.level === 3 ? 'Critical - Admin Intervention Required' :
                           selectedEscalation.level === 2 ? 'High - Manager Review Required' :
                           'Medium - User Action Required'}
                        </p>
                      </div>
                    </div>
                    <Badge variant={selectedEscalation.status === "open" ? "destructive" : "default"} className="capitalize">
                      {selectedEscalation.status}
                    </Badge>
                  </div>
                </div>

                {/* Key Information */}
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                        <Package className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      Order Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Order ID</p>
                        <p className="font-medium text-foreground">{selectedEscalation.orderId}</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Priority</p>
                        <Badge className="bg-orange-100 dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800">
                          High Priority
                        </Badge>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Escalated To</p>
                        <p className="font-medium text-foreground">{selectedEscalation.escalatedTo}</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Timestamp</p>
                        <p className="font-medium text-foreground">{selectedEscalation.timestamp}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Description */}
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      Description
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{selectedEscalation.description}</p>
                  </CardContent>
                </Card>

                {/* Timeline Information */}
                <Card className="border-border/60">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-lg flex items-center justify-center">
                        <Clock className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      Timeline & SLA
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                        <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">Escalated At</p>
                        <p className="font-medium text-blue-900 dark:text-blue-100">{selectedEscalation.timestamp}</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">2 hours ago</p>
                      </div>
                      <div className="p-3 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                        <p className="text-xs text-orange-600 dark:text-orange-400 mb-1">Response SLA</p>
                        <p className="font-medium text-orange-900 dark:text-orange-100">15 minutes</p>
                        <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">Remaining</p>
                      </div>
                      <div className="p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <p className="text-xs text-green-600 dark:text-green-400 mb-1">Resolution SLA</p>
                        <p className="font-medium text-green-900 dark:text-green-100">2 hours</p>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">Target time</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Fixed Footer */}
              <div className="border-t border-border bg-background p-4 flex justify-end">
                <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Take Action
                </Button>
              </div>
            </div>
          )}
        </UnifiedDialog>
    </div>
  );
}
