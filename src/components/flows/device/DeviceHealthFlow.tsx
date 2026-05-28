import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Heart,
  ArrowLeft,
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Activity,
  TrendingUp,
  Calendar,
  Clock,
  Battery,
  Signal,
  Thermometer,
  Wrench,
  Eye,
  Download,
  RefreshCw,
  Play,
  Pause,
  Settings,
  Search,
  Filter,
  BarChart3,
  LineChart,
  PieChart,
  Wifi,
  WifiOff,
  Monitor,
  Printer,
  Scan,
  CreditCard,
  MapPin,
  User,
  Building2,
  Zap,
  Target,
  Bell,
  FileText,
  Save,
  Send,
  History,
  Wrench as Tool,
  Clipboard,
  AlertCircle
} from "lucide-react";
import { UserRole } from "../../../App";

interface DeviceHealthFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface HealthMetric {
  id: string;
  name: string;
  value: number;
  status: "healthy" | "warning" | "critical";
  unit: string;
  threshold: {
    warning: number;
    critical: number;
  };
  lastUpdated: string;
}

interface HealthIssue {
  id: string;
  deviceId: string;
  deviceName: string;
  severity: "low" | "medium" | "high";
  category: "hardware" | "software" | "network" | "performance";
  title: string;
  description: string;
  impact: string;
  detectedAt: string;
  resolvedAt?: string;
  assignedTo?: string;
  status: "open" | "in-progress" | "resolved" | "acknowledged";
  recommendedAction: string;
}

export function DeviceHealthFlow({ onBack, onClose, currentRole }: DeviceHealthFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTimeRange, setSelectedTimeRange] = useState("24h");
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [showOnlyIssues, setShowOnlyIssues] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isRunningDiagnostics, setIsRunningDiagnostics] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const healthMetrics: HealthMetric[] = [
    {
      id: "uptime",
      name: "System Uptime",
      value: 99.2,
      status: "healthy",
      unit: "%",
      threshold: { warning: 95, critical: 90 },
      lastUpdated: "2 minutes ago"
    },
    {
      id: "battery",
      name: "Average Battery",
      value: 67,
      status: "warning",
      unit: "%",
      threshold: { warning: 30, critical: 15 },
      lastUpdated: "5 minutes ago"
    },
    {
      id: "signal",
      name: "Signal Strength",
      value: 85,
      status: "healthy",
      unit: "%",
      threshold: { warning: 50, critical: 30 },
      lastUpdated: "1 minute ago"
    },
    {
      id: "temperature",
      name: "Avg Temperature",
      value: 42,
      status: "healthy",
      unit: "°C",
      threshold: { warning: 60, critical: 75 },
      lastUpdated: "3 minutes ago"
    },
    {
      id: "memory",
      name: "Memory Usage",
      value: 78,
      status: "warning",
      unit: "%",
      threshold: { warning: 80, critical: 95 },
      lastUpdated: "1 minute ago"
    },
    {
      id: "storage",
      name: "Storage Usage",
      value: 45,
      status: "healthy",
      unit: "%",
      threshold: { warning: 85, critical: 95 },
      lastUpdated: "4 minutes ago"
    }
  ];

  const healthIssues: HealthIssue[] = [
    {
      id: "ISS-001",
      deviceId: "DEV-003",
      deviceName: "Barcode Scanner C",
      severity: "high",
      category: "hardware",
      title: "Battery Level Critical",
      description: "Device battery level has dropped below critical threshold (12%)",
      impact: "Device may shut down unexpectedly, disrupting operations",
      detectedAt: "2 hours ago",
      assignedTo: "Mike Chen",
      status: "in-progress",
      recommendedAction: "Immediate battery replacement or charging required"
    },
    {
      id: "ISS-002",
      deviceId: "DEV-002",
      deviceName: "Receipt Printer B",
      severity: "medium",
      category: "performance",
      title: "High Temperature Alert",
      description: "Device operating temperature consistently above normal range (48°C)",
      impact: "Potential thermal throttling affecting print quality",
      detectedAt: "1 hour ago",
      assignedTo: "Sarah Johnson",
      status: "acknowledged",
      recommendedAction: "Check ventilation and reduce workload if possible"
    },
    {
      id: "ISS-003",
      deviceId: "DEV-004",
      deviceName: "Payment Terminal D",
      severity: "low",
      category: "software",
      title: "Firmware Update Available",
      description: "New firmware version v4.1.0 available with security patches",
      impact: "Missing latest security updates and bug fixes",
      detectedAt: "3 hours ago",
      status: "open",
      recommendedAction: "Schedule firmware update during next maintenance window"
    },
    {
      id: "ISS-004",
      deviceId: "DEV-001",
      deviceName: "POS Terminal Alpha",
      severity: "medium",
      category: "network",
      title: "Intermittent Connectivity",
      description: "Sporadic network disconnections detected over the past 6 hours",
      impact: "Transaction processing delays and potential data sync issues",
      detectedAt: "6 hours ago",
      assignedTo: "John Smith",
      status: "in-progress",
      recommendedAction: "Check network configuration and signal strength"
    }
  ];

  const mockDevices = [
    {
      id: "DEV-001",
      name: "POS Terminal Alpha",
      type: "terminal",
      location: "Zone A",
      status: "online",
      health: "healthy",
      healthScore: 92,
      lastHealthCheck: "2 minutes ago",
      assignedTech: "John Smith",
      issues: 1
    },
    {
      id: "DEV-002", 
      name: "Receipt Printer B",
      type: "printer",
      location: "Zone B",
      status: "online",
      health: "warning",
      healthScore: 74,
      lastHealthCheck: "5 minutes ago",
      assignedTech: "Sarah Johnson",
      issues: 1
    },
    {
      id: "DEV-003",
      name: "Barcode Scanner C",
      type: "scanner",
      location: "Zone C",
      status: "offline",
      health: "critical",
      healthScore: 23,
      lastHealthCheck: "2 hours ago",
      assignedTech: "Mike Chen",
      issues: 1
    },
    {
      id: "DEV-004",
      name: "Payment Terminal D",
      type: "payment",
      location: "Zone D",
      status: "maintenance",
      health: "warning",
      healthScore: 78,
      lastHealthCheck: "1 hour ago",
      assignedTech: "Lisa Wang",
      issues: 1
    }
  ];

  const getHealthColor = (status: string) => {
    switch (status) {
      case "healthy": return "green";
      case "warning": return "yellow";
      case "critical": return "red";
      default: return "gray";
    }
  };

  const getHealthIcon = (status: string) => {
    switch (status) {
      case "healthy": return CheckCircle;
      case "warning": return AlertTriangle;
      case "critical": return XCircle;
      default: return Shield;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "blue";
      case "medium": return "yellow";
      case "high": return "orange";
      case "critical": return "red";
      default: return "gray";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "hardware": return Tool;
      case "software": return Settings;
      case "network": return Wifi;
      case "performance": return Activity;
      default: return AlertCircle;
    }
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "terminal": return Monitor;
      case "printer": return Printer;
      case "scanner": return Scan;
      case "payment": return CreditCard;
      default: return Monitor;
    }
  };

  const runDiagnostics = async () => {
    setIsRunningDiagnostics(true);
    // Simulate diagnostics
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsRunningDiagnostics(false);
  };

  const getOverallHealthScore = () => {
    const totalDevices = mockDevices.length;
    const totalScore = mockDevices.reduce((sum, device) => sum + device.healthScore, 0);
    return Math.round(totalScore / totalDevices);
  };

  const getHealthDistribution = () => {
    const healthy = mockDevices.filter(d => d.health === "healthy").length;
    const warning = mockDevices.filter(d => d.health === "warning").length;
    const critical = mockDevices.filter(d => d.health === "critical").length;
    
    return { healthy, warning, critical };
  };

  const filteredDevices = mockDevices.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = showOnlyIssues ? device.issues > 0 : true;
    
    return matchesSearch && matchesFilter;
  });

  const filteredIssues = healthIssues.filter(issue =>
    issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    issue.deviceName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const overallHealthScore = getOverallHealthScore();
  const healthDistribution = getHealthDistribution();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Device Health Center</h1>
                <p className="text-sm text-muted-foreground">
                  Monitor and maintain device health across your fleet
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`bg-${overallHealthScore >= 90 ? 'green' : overallHealthScore >= 70 ? 'yellow' : 'red'}-100 text-${overallHealthScore >= 90 ? 'green' : overallHealthScore >= 70 ? 'yellow' : 'red'}-800`}>
              Overall Health: {overallHealthScore}%
            </Badge>
            <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">Last Hour</SelectItem>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full max-w-lg grid-cols-4 mx-0">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="devices">Devices</TabsTrigger>
              <TabsTrigger value="issues">Issues</TabsTrigger>
              <TabsTrigger value="diagnostics">Diagnostics</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Health Score Overview */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="lg:col-span-2 border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Fleet Health Overview
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div className="text-center">
                            <div className="text-4xl font-bold text-foreground mb-2">{overallHealthScore}%</div>
                            <div className="text-sm text-muted-foreground">Overall Fleet Health</div>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-600 mb-1">{healthDistribution.healthy}</div>
                              <div className="text-sm text-muted-foreground">Healthy</div>
                              <div className="text-xs text-muted-foreground">
                                {Math.round((healthDistribution.healthy / mockDevices.length) * 100)}%
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-yellow-600 mb-1">{healthDistribution.warning}</div>
                              <div className="text-sm text-muted-foreground">Warning</div>
                              <div className="text-xs text-muted-foreground">
                                {Math.round((healthDistribution.warning / mockDevices.length) * 100)}%
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-red-600 mb-1">{healthDistribution.critical}</div>
                              <div className="text-sm text-muted-foreground">Critical</div>
                              <div className="text-xs text-muted-foreground">
                                {Math.round((healthDistribution.critical / mockDevices.length) * 100)}%
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Activity className="w-4 h-4" />
                          Quick Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button 
                          variant="outline" 
                          className="w-full justify-start"
                          onClick={runDiagnostics}
                          disabled={isRunningDiagnostics}
                        >
                          {isRunningDiagnostics ? (
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          ) : (
                            <Play className="w-4 h-4 mr-2" />
                          )}
                          {isRunningDiagnostics ? 'Running...' : 'Run Diagnostics'}
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Export Health Report
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule Maintenance
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Bell className="w-4 h-4 mr-2" />
                          Configure Alerts
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Health Metrics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {healthMetrics.map((metric) => {
                      const HealthIcon = getHealthIcon(metric.status);
                      const color = getHealthColor(metric.status);
                      
                      return (
                        <Card key={metric.id} className="border border-border/60 shadow-sm">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className={`w-6 h-6 bg-${color}-100 rounded-lg flex items-center justify-center`}>
                                  <HealthIcon className={`w-3 h-3 text-${color}-600`} />
                                </div>
                                <span className="font-medium text-foreground">{metric.name}</span>
                              </div>
                              <Badge className={`bg-${color}-100 text-${color}-800 text-xs`}>
                                {metric.status}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="space-y-3">
                              <div className="text-2xl font-bold text-foreground">
                                {metric.value}{metric.unit}
                              </div>
                              
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                  <span>Warning: {metric.threshold.warning}{metric.unit}</span>
                                  <span>Critical: {metric.threshold.critical}{metric.unit}</span>
                                </div>
                                <Progress 
                                  value={metric.value} 
                                  className={`h-2 [&>*[data-slot='progress-indicator']]:bg-${color}-500`}
                                />
                              </div>
                              
                              <div className="text-xs text-muted-foreground">
                                Updated {metric.lastUpdated}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Recent Issues */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        Recent Health Issues
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <AsyncDataContainer
                        isLoading={isLoading}
                      >
                        <div className="space-y-3">
                          {healthIssues.slice(0, 3).map((issue: HealthIssue) => {
                            const CategoryIcon = getCategoryIcon(issue.category);
                            const severityColor = getSeverityColor(issue.severity);
                            
                            return (
                              <div key={issue.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                <div className="flex items-center gap-3">
                                  <div className={`w-8 h-8 bg-${severityColor}-100 rounded-lg flex items-center justify-center`}>
                                    <CategoryIcon className={`w-4 h-4 text-${severityColor}-600`} />
                                  </div>
                                  <div>
                                    <div className="font-medium text-foreground">{issue.title}</div>
                                    <div className="text-sm text-muted-foreground">{issue.deviceName}</div>
                                    <div className="text-xs text-muted-foreground">{issue.detectedAt}</div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className={`bg-${severityColor}-100 text-${severityColor}-800 text-xs`}>
                                    {issue.severity}
                                  </Badge>
                                  <Button variant="outline" size="sm">
                                    <Eye className="w-4 h-4 mr-1" />
                                    View
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </AsyncDataContainer>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="devices" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Device Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search devices..."
                          className="pl-10 w-64"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={showOnlyIssues}
                          onCheckedChange={setShowOnlyIssues}
                        />
                        <Label className="text-sm">Show only devices with issues</Label>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh Health
                    </Button>
                  </div>
                </div>

                {/* Device List */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="divide-y divide-gray-200">
                      {filteredDevices.map((device) => {
                        const DeviceIcon = getDeviceIcon(device.type);
                        const HealthIcon = getHealthIcon(device.health);
                        const healthColor = getHealthColor(device.health);
                        
                        return (
                          <div key={device.id} className="p-4 hover:bg-muted/50 transition-colors">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                                  <DeviceIcon className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-foreground">{device.name}</span>
                                    <Badge className={`text-xs bg-${healthColor}-100 text-${healthColor}-800`}>
                                      <HealthIcon className="w-3 h-3 mr-1" />
                                      {device.health}
                                    </Badge>
                                    {device.issues > 0 && (
                                      <Badge className="text-xs bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                                        {device.issues} issue{device.issues > 1 ? 's' : ''}
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="text-sm text-muted-foreground mt-1">
                                    {device.location} • Assigned to {device.assignedTech}
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-1">
                                    Health Score: {device.healthScore}% • Last check: {device.lastHealthCheck}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="text-center">
                                  <div className={`text-lg font-bold text-${healthColor}-600`}>
                                    {device.healthScore}%
                                  </div>
                                  <div className="text-xs text-muted-foreground">Health</div>
                                </div>
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4 mr-1" />
                                  Details
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Wrench className="w-4 h-4 mr-1" />
                                  Diagnose
                                </Button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="issues" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Issue Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search issues..."
                        className="pl-10 w-64"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Issues</SelectItem>
                          <SelectItem value="critical">Critical</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Issues List */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-6 space-y-4">
                      {filteredIssues.map((issue) => {
                        const CategoryIcon = getCategoryIcon(issue.category);
                        const severityColor = getSeverityColor(issue.severity);
                        
                        return (
                          <Card key={issue.id} className="border border-border/60 shadow-sm">
                            <CardHeader className="pb-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className={`w-10 h-10 bg-${severityColor}-100 rounded-lg flex items-center justify-center`}>
                                    <CategoryIcon className={`w-5 h-5 text-${severityColor}-600`} />
                                  </div>
                                  <div>
                                    <CardTitle className="text-lg">{issue.title}</CardTitle>
                                    <div className="text-sm text-muted-foreground mt-1">
                                      {issue.deviceName} • {issue.category}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className={`bg-${severityColor}-100 text-${severityColor}-800`}>
                                    {issue.severity} severity
                                  </Badge>
                                  <Badge variant="outline">
                                    {issue.status}
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                <div>
                                  <div className="font-medium text-foreground mb-1">Description</div>
                                  <div className="text-sm text-muted-foreground">{issue.description}</div>
                                </div>
                                
                                <div>
                                  <div className="font-medium text-foreground mb-1">Impact</div>
                                  <div className="text-sm text-muted-foreground">{issue.impact}</div>
                                </div>
                                
                                <div>
                                  <div className="font-medium text-foreground mb-1">Recommended Action</div>
                                  <div className="text-sm text-muted-foreground">{issue.recommendedAction}</div>
                                </div>
                                
                                <div className="flex items-center justify-between pt-2 border-t border-border">
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span>Detected: {issue.detectedAt}</span>
                                    {issue.assignedTo && <span>Assigned to: {issue.assignedTo}</span>}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm">
                                      <User className="w-4 h-4 mr-1" />
                                      Assign
                                    </Button>
                                    <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                                      <Wrench className="w-4 h-4 mr-1" />
                                      Resolve
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="diagnostics" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Diagnostics Controls */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        System Diagnostics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button 
                          variant="outline" 
                          className="h-auto p-4 justify-start"
                          onClick={runDiagnostics}
                          disabled={isRunningDiagnostics}
                        >
                          <div className="flex items-center gap-3">
                            {isRunningDiagnostics ? (
                              <RefreshCw className="w-6 h-6 animate-spin text-blue-600" />
                            ) : (
                              <Play className="w-6 h-6 text-blue-600" />
                            )}
                            <div className="text-left">
                              <div className="font-medium">Full System Scan</div>
                              <div className="text-sm text-muted-foreground">Comprehensive health check</div>
                            </div>
                          </div>
                        </Button>
                        
                        <Button variant="outline" className="h-auto p-4 justify-start">
                          <div className="flex items-center gap-3">
                            <Battery className="w-6 h-6 text-green-600" />
                            <div className="text-left">
                              <div className="font-medium">Battery Test</div>
                              <div className="text-sm text-muted-foreground">Check battery health</div>
                            </div>
                          </div>
                        </Button>
                        
                        <Button variant="outline" className="h-auto p-4 justify-start">
                          <div className="flex items-center gap-3">
                            <Wifi className="w-6 h-6 text-purple-600" />
                            <div className="text-left">
                              <div className="font-medium">Network Test</div>
                              <div className="text-sm text-muted-foreground">Connectivity diagnostics</div>
                            </div>
                          </div>
                        </Button>
                        
                        <Button variant="outline" className="h-auto p-4 justify-start">
                          <div className="flex items-center gap-3">
                            <Thermometer className="w-6 h-6 text-orange-600" />
                            <div className="text-left">
                              <div className="font-medium">Temperature Check</div>
                              <div className="text-sm text-muted-foreground">Thermal monitoring</div>
                            </div>
                          </div>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Diagnostic Results */}
                  {isRunningDiagnostics && (
                    <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                          <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />
                          <div>
                            <div className="font-medium text-blue-900">Running Diagnostics...</div>
                            <div className="text-sm text-blue-700">Scanning {mockDevices.length} devices</div>
                          </div>
                        </div>
                        <Progress value={65} className="mt-4 h-2" />
                      </CardContent>
                    </Card>
                  )}

                  {/* Historical Data */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Diagnostic History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          {
                            time: "2 hours ago",
                            type: "Full System Scan",
                            result: "4 issues found",
                            status: "warning"
                          },
                          {
                            time: "1 day ago",
                            type: "Battery Health Check",
                            result: "All devices OK",
                            status: "success"
                          },
                          {
                            time: "3 days ago",
                            type: "Network Diagnostics",
                            result: "2 connectivity issues",
                            status: "warning"
                          }
                        ].map((scan, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${
                                scan.status === 'success' ? 'bg-transparent dark:bg-green-950/200' : 'bg-transparent dark:bg-yellow-950/200'
                              }`}></div>
                              <div>
                                <div className="font-medium text-foreground">{scan.type}</div>
                                <div className="text-sm text-muted-foreground">{scan.time}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium text-foreground">{scan.result}</div>
                              <Button variant="ghost" size="sm" className="text-xs">
                                View Details
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button 
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
