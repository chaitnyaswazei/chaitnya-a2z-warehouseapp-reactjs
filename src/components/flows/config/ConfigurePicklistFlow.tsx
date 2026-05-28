import { useState, useEffect } from "react";
import {
  Settings,
  ArrowLeft,
  Save,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Zap,
  Target,
  Clock,
  Route,
  Users,
  BarChart3,
  Shield,
  Database,
  Cpu,
  Globe,
  Bell,
  Eye,
  Lock,
  Unlock,
  RefreshCw,
  Download,
  Upload,
  Copy,
  Trash2
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Switch } from "../../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Slider } from "../../ui/slider";
import { Separator } from "../../ui/separator";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { UserRole } from "../../../App";

interface SelectedPicklist {
  id: string;
  orderNumber?: string;
  merchant?: string;
  [key: string]: unknown;
}

interface ConfigurePicklistFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: SelectedPicklist;
}

interface ConfigSection {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  status: 'active' | 'inactive' | 'warning';
  lastModified: string;
}

interface ConfigurationChange {
  id: string;
  section: string;
  field: string;
  oldValue: string;
  newValue: string;
  timestamp: string;
}

export function ConfigurePicklistFlow({ onBack, onClose, currentRole, selectedPicklist }: ConfigurePicklistFlowProps) {
  const [activeTab, setActiveTab] = useState("general");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Configuration state
  const [config, setConfig] = useState({
    general: {
      priority: "medium",
      autoAssignment: true,
      batchSize: 25,
      timeLimit: 120,
      zone: "A",
      category: "standard"
    },
    routing: {
      algorithm: "shortest_path",
      optimization: true,
      multiZone: false,
      returnToStart: true,
      avoidCongestion: true,
      dynamicRouting: false
    },
    quality: {
      verificationRequired: true,
      doubleCheck: false,
      photoEvidence: false,
      accuracyThreshold: 98,
      maxErrors: 2,
      qualityGates: true
    },
    performance: {
      targetPickRate: 45,
      maxTimePerItem: 90,
      breakFrequency: 120,
      efficiencyTarget: 95,
      alertThresholds: true,
      realTimeMonitoring: true
    },
    notifications: {
      delayAlerts: true,
      completionNotify: true,
      errorNotify: true,
      escalationRules: true,
      slackIntegration: false,
      emailNotify: true
    },
    security: {
      accessControl: true,
      auditLogging: true,
      dataEncryption: true,
      backupEnabled: true,
      retentionPeriod: 90,
      complianceMode: false
    }
  });

  const configSections: ConfigSection[] = [
    {
      id: "general",
      title: "General Settings",
      description: "Basic picklist configuration and assignment rules",
      icon: Settings,
      status: "active",
      lastModified: "2 hours ago"
    },
    {
      id: "routing",
      title: "Routing & Optimization",
      description: "Path optimization and route planning algorithms",
      icon: Route,
      status: "active",
      lastModified: "1 day ago"
    },
    {
      id: "quality",
      title: "Quality Control",
      description: "Verification rules and accuracy requirements",
      icon: Target,
      status: "warning",
      lastModified: "3 hours ago"
    },
    {
      id: "performance",
      title: "Performance Metrics",
      description: "KPI targets and efficiency parameters",
      icon: BarChart3,
      status: "active",
      lastModified: "5 hours ago"
    },
    {
      id: "notifications",
      title: "Notifications & Alerts",
      description: "Alert rules and communication settings",
      icon: Bell,
      status: "inactive",
      lastModified: "1 week ago"
    },
    {
      id: "security",
      title: "Security & Compliance",
      description: "Access control and audit configurations",
      icon: Shield,
      status: "active",
      lastModified: "2 days ago"
    }
  ];

  const recentChanges: ConfigurationChange[] = [
    {
      id: "1",
      section: "Quality Control",
      field: "Accuracy Threshold",
      oldValue: "95%",
      newValue: "98%",
      timestamp: "3 hours ago"
    },
    {
      id: "2",
      section: "Routing",
      field: "Algorithm",
      oldValue: "Basic",
      newValue: "Shortest Path",
      timestamp: "1 day ago"
    },
    {
      id: "3",
      section: "Performance",
      field: "Target Pick Rate",
      oldValue: "40/hr",
      newValue: "45/hr",
      timestamp: "2 days ago"
    }
  ];

  const handleConfigChange = (section: string, field: string, value: string | number | boolean) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
    setHasUnsavedChanges(true);
  };

  const handleSave = async () => {
    const saving = true;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setHasUnsavedChanges(false);
  };

  const handleReset = () => {
    // Reset to original values
    setHasUnsavedChanges(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'warning': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'inactive': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Configure Picklist {selectedPicklist?.id}</h1>
                <p className="text-sm text-muted-foreground">
                  Advanced configuration • {selectedPicklist?.orderNumber} • {selectedPicklist?.merchant}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {hasUnsavedChanges && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-orange-400" />
                Unsaved Changes
              </Badge>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              {showAdvanced ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
              {showAdvanced ? 'Basic' : 'Advanced'}
            </Button>
          </div>
        </div>

        {hasUnsavedChanges && (
          <div className="px-6 pb-4">
            <Alert>
              <AlertTriangle className="w-4 h-4" />
              <AlertDescription>
                You have unsaved changes. Make sure to save your configuration before leaving this page.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-white/50">
            <div className="px-6 pt-4">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="routing">Routing</TabsTrigger>
                <TabsTrigger value="quality">Quality</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="notifications">Alerts</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="general" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        General Configuration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="priority">Priority Level</Label>
                          <Select 
                            value={config.general.priority} 
                            onValueChange={(value) => handleConfigChange('general', 'priority', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low Priority</SelectItem>
                              <SelectItem value="medium">Medium Priority</SelectItem>
                              <SelectItem value="high">High Priority</SelectItem>
                              <SelectItem value="critical">Critical Priority</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="zone">Warehouse Zone</Label>
                          <Select 
                            value={config.general.zone} 
                            onValueChange={(value) => handleConfigChange('general', 'zone', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="A">Zone A - Electronics</SelectItem>
                              <SelectItem value="B">Zone B - Accessories</SelectItem>
                              <SelectItem value="C">Zone C - Peripherals</SelectItem>
                              <SelectItem value="ALL">All Zones</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="batchSize">Batch Size</Label>
                          <div className="space-y-2">
                            <Slider
                              value={[config.general.batchSize]}
                              onValueChange={(value) => handleConfigChange('general', 'batchSize', value[0])}
                              max={100}
                              min={5}
                              step={5}
                              className="w-full"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                              <span>5 items</span>
                              <span className="font-medium">{config.general.batchSize} items</span>
                              <span>100 items</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="timeLimit">Time Limit (minutes)</Label>
                          <Input
                            type="number"
                            value={config.general.timeLimit}
                            onChange={(e) => handleConfigChange('general', 'timeLimit', parseInt(e.target.value))}
                            min="30"
                            max="480"
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Auto Assignment</Label>
                            <p className="text-sm text-muted-foreground">
                              Automatically assign picklists to available staff
                            </p>
                          </div>
                          <Switch
                            checked={config.general.autoAssignment}
                            onCheckedChange={(checked) => handleConfigChange('general', 'autoAssignment', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {showAdvanced && (
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Cpu className="w-4 h-4" />
                          Advanced Settings
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="category">Picklist Category</Label>
                          <Select 
                            value={config.general.category} 
                            onValueChange={(value) => handleConfigChange('general', 'category', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="standard">Standard Processing</SelectItem>
                              <SelectItem value="express">Express Processing</SelectItem>
                              <SelectItem value="bulk">Bulk Processing</SelectItem>
                              <SelectItem value="special">Special Handling</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="notes">Configuration Notes</Label>
                          <Textarea
                            placeholder="Add any special instructions or notes for this configuration..."
                            className="h-20"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="routing" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Route className="w-4 h-4" />
                        Routing Algorithm
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label>Optimization Algorithm</Label>
                        <Select 
                          value={config.routing.algorithm} 
                          onValueChange={(value) => handleConfigChange('routing', 'algorithm', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="basic">Basic Sequential</SelectItem>
                            <SelectItem value="shortest_path">Shortest Path</SelectItem>
                            <SelectItem value="zone_based">Zone-Based Optimization</SelectItem>
                            <SelectItem value="ai_optimized">AI-Optimized Routing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Route Optimization</Label>
                            <p className="text-sm text-muted-foreground">
                              Enable intelligent route optimization
                            </p>
                          </div>
                          <Switch
                            checked={config.routing.optimization}
                            onCheckedChange={(checked) => handleConfigChange('routing', 'optimization', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Multi-Zone Picking</Label>
                            <p className="text-sm text-muted-foreground">
                              Allow picking across multiple zones
                            </p>
                          </div>
                          <Switch
                            checked={config.routing.multiZone}
                            onCheckedChange={(checked) => handleConfigChange('routing', 'multiZone', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Return to Start</Label>
                            <p className="text-sm text-muted-foreground">
                              Return to starting point after completion
                            </p>
                          </div>
                          <Switch
                            checked={config.routing.returnToStart}
                            onCheckedChange={(checked) => handleConfigChange('routing', 'returnToStart', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Avoid Congestion</Label>
                            <p className="text-sm text-muted-foreground">
                              Dynamically avoid crowded areas
                            </p>
                          </div>
                          <Switch
                            checked={config.routing.avoidCongestion}
                            onCheckedChange={(checked) => handleConfigChange('routing', 'avoidCongestion', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {showAdvanced && (
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Zap className="w-4 h-4" />
                          Dynamic Routing
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Real-time Adjustments</Label>
                            <p className="text-sm text-muted-foreground">
                              Adjust routes based on real-time conditions
                            </p>
                          </div>
                          <Switch
                            checked={config.routing.dynamicRouting}
                            onCheckedChange={(checked) => handleConfigChange('routing', 'dynamicRouting', checked)}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="quality" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Quality Control
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label>Accuracy Threshold (%)</Label>
                        <div className="space-y-2">
                          <Slider
                            value={[config.quality.accuracyThreshold]}
                            onValueChange={(value) => handleConfigChange('quality', 'accuracyThreshold', value[0])}
                            max={100}
                            min={80}
                            step={1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>80%</span>
                            <span className="font-medium">{config.quality.accuracyThreshold}%</span>
                            <span>100%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Maximum Errors Allowed</Label>
                        <Input
                          type="number"
                          value={config.quality.maxErrors}
                          onChange={(e) => handleConfigChange('quality', 'maxErrors', parseInt(e.target.value))}
                          min="0"
                          max="10"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Verification Required</Label>
                            <p className="text-sm text-muted-foreground">
                              Require verification for each item
                            </p>
                          </div>
                          <Switch
                            checked={config.quality.verificationRequired}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'verificationRequired', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Double Check</Label>
                            <p className="text-sm text-muted-foreground">
                              Require second verification for high-value items
                            </p>
                          </div>
                          <Switch
                            checked={config.quality.doubleCheck}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'doubleCheck', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Photo Evidence</Label>
                            <p className="text-sm text-muted-foreground">
                              Require photo confirmation for items
                            </p>
                          </div>
                          <Switch
                            checked={config.quality.photoEvidence}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'photoEvidence', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Quality Gates</Label>
                            <p className="text-sm text-muted-foreground">
                              Enable quality checkpoints
                            </p>
                          </div>
                          <Switch
                            checked={config.quality.qualityGates}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'qualityGates', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="performance" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" />
                        Performance Targets
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label>Target Pick Rate (items/hour)</Label>
                          <Input
                            type="number"
                            value={config.performance.targetPickRate}
                            onChange={(e) => handleConfigChange('performance', 'targetPickRate', parseInt(e.target.value))}
                            min="20"
                            max="100"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Max Time Per Item (seconds)</Label>
                          <Input
                            type="number"
                            value={config.performance.maxTimePerItem}
                            onChange={(e) => handleConfigChange('performance', 'maxTimePerItem', parseInt(e.target.value))}
                            min="30"
                            max="300"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Break Frequency (minutes)</Label>
                          <Input
                            type="number"
                            value={config.performance.breakFrequency}
                            onChange={(e) => handleConfigChange('performance', 'breakFrequency', parseInt(e.target.value))}
                            min="60"
                            max="240"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Efficiency Target (%)</Label>
                          <Input
                            type="number"
                            value={config.performance.efficiencyTarget}
                            onChange={(e) => handleConfigChange('performance', 'efficiencyTarget', parseInt(e.target.value))}
                            min="70"
                            max="100"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Alert Thresholds</Label>
                            <p className="text-sm text-muted-foreground">
                              Enable performance threshold alerts
                            </p>
                          </div>
                          <Switch
                            checked={config.performance.alertThresholds}
                            onCheckedChange={(checked) => handleConfigChange('performance', 'alertThresholds', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Real-time Monitoring</Label>
                            <p className="text-sm text-muted-foreground">
                              Enable live performance tracking
                            </p>
                          </div>
                          <Switch
                            checked={config.performance.realTimeMonitoring}
                            onCheckedChange={(checked) => handleConfigChange('performance', 'realTimeMonitoring', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="notifications" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        Notification Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Delay Alerts</Label>
                            <p className="text-sm text-muted-foreground">
                              Alert when tasks are behind schedule
                            </p>
                          </div>
                          <Switch
                            checked={config.notifications.delayAlerts}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'delayAlerts', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Completion Notifications</Label>
                            <p className="text-sm text-muted-foreground">
                              Notify when picklists are completed
                            </p>
                          </div>
                          <Switch
                            checked={config.notifications.completionNotify}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'completionNotify', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Error Notifications</Label>
                            <p className="text-sm text-muted-foreground">
                              Alert on picking errors or issues
                            </p>
                          </div>
                          <Switch
                            checked={config.notifications.errorNotify}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'errorNotify', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Escalation Rules</Label>
                            <p className="text-sm text-muted-foreground">
                              Auto-escalate critical issues
                            </p>
                          </div>
                          <Switch
                            checked={config.notifications.escalationRules}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'escalationRules', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">
                              Send notifications via email
                            </p>
                          </div>
                          <Switch
                            checked={config.notifications.emailNotify}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'emailNotify', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Slack Integration</Label>
                            <p className="text-sm text-muted-foreground">
                              Send alerts to Slack channels
                            </p>
                          </div>
                          <Switch
                            checked={config.notifications.slackIntegration}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'slackIntegration', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="security" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Security & Compliance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Access Control</Label>
                            <p className="text-sm text-muted-foreground">
                              Enable role-based access controls
                            </p>
                          </div>
                          <Switch
                            checked={config.security.accessControl}
                            onCheckedChange={(checked) => handleConfigChange('security', 'accessControl', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Audit Logging</Label>
                            <p className="text-sm text-muted-foreground">
                              Log all configuration changes
                            </p>
                          </div>
                          <Switch
                            checked={config.security.auditLogging}
                            onCheckedChange={(checked) => handleConfigChange('security', 'auditLogging', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Data Encryption</Label>
                            <p className="text-sm text-muted-foreground">
                              Encrypt sensitive data at rest
                            </p>
                          </div>
                          <Switch
                            checked={config.security.dataEncryption}
                            onCheckedChange={(checked) => handleConfigChange('security', 'dataEncryption', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Backup Enabled</Label>
                            <p className="text-sm text-muted-foreground">
                              Regular configuration backups
                            </p>
                          </div>
                          <Switch
                            checked={config.security.backupEnabled}
                            onCheckedChange={(checked) => handleConfigChange('security', 'backupEnabled', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Compliance Mode</Label>
                            <p className="text-sm text-muted-foreground">
                              Enable regulatory compliance features
                            </p>
                          </div>
                          <Switch
                            checked={config.security.complianceMode}
                            onCheckedChange={(checked) => handleConfigChange('security', 'complianceMode', checked)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Data Retention Period (days)</Label>
                        <Input
                          type="number"
                          value={config.security.retentionPeriod}
                          onChange={(e) => handleConfigChange('security', 'retentionPeriod', parseInt(e.target.value))}
                          min="30"
                          max="365"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {showAdvanced && (
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Database className="w-4 h-4" />
                          Data Management
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Download className="w-4 h-4 mr-2" />
                            Export Config
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Upload className="w-4 h-4 mr-2" />
                            Import Config
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Copy className="w-4 h-4 mr-2" />
                            Clone Config
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Configuration History Sidebar */}
      <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Recent Changes</h3>
            <Button variant="ghost" size="sm">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={recentChanges.length === 0}
            error={null}
            skeletonType="list"
            skeletonCount={3}
            emptyState={{
              icon: Clock,
              title: "No Recent Changes",
              description: "No configuration changes have been made recently",
              variant: "default" as const,
            }}
          >
            <div className="space-y-2">
              {recentChanges.slice(0, 3).map((change) => (
                <div key={change.id} className="text-xs bg-muted p-2 rounded">
                  <div className="font-medium">{change.section}</div>
                  <div className="text-muted-foreground">{change.field}: {change.oldValue} → {change.newValue}</div>
                  <div className="text-muted-foreground">{change.timestamp}</div>
                </div>
              ))}
            </div>
          </AsyncDataContainer>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm p-4">
        <div className="flex items-center justify-between max-w-none mx-auto">
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Configuration for Picklist {selectedPicklist?.id}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleReset} disabled={!hasUnsavedChanges}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button variant="outline" onClick={onBack}>
              Cancel
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={handleSave}
              disabled={!hasUnsavedChanges || isLoading}
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {isLoading ? 'Saving...' : 'Save Configuration'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
