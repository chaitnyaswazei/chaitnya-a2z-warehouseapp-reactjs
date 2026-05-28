import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  Settings, 
  Save, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  Clock, 
  MapPin, 
  Target, 
  Zap,
  Users,
  Package,
  BarChart3,
  Shield,
  Bell,
  Database,
  Wifi,
  Smartphone,
  QrCode,
  Route,
  Timer,
  Award,
  TrendingUp,
  Activity,
  FileText,
  Download,
  Upload,
  RotateCcw
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { Textarea } from "../../ui/textarea";
import { Separator } from "../../ui/separator";
import { Progress } from "../../ui/progress";
import { UserRole } from "../../../App";

interface PicklistSystemConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function PicklistSystemConfigFlow({ 
  onBack, 
  onClose, 
  currentRole
}: PicklistSystemConfigFlowProps) {
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  const [configData, setConfigData] = useState({
    general: {
      defaultPickTimePerItem: 45,
      breakInterval: 120,
      priorityEscalationThreshold: 85,
      maxPicklistsPerUser: 5,
      autoAssignPicklists: true,
      enableQualityChecks: true,
      requireLocationScan: true,
      enablePerformanceTracking: true
    },
    zones: {
      autoOptimizeRoutes: true,
      maxZoneCapacity: 50,
      zoneTransitionTime: 3,
      priorityZoneHandling: true,
      crossZonePickingAllowed: false,
      zoneMaintenanceMode: false
    },
    devices: {
      scannerTimeout: 30,
      enableOfflineMode: true,
      autoSyncInterval: 5,
      batteryWarningLevel: 20,
      requireDeviceAuth: true,
      enableVoiceCommands: false
    },
    quality: {
      mandatoryPhotoCapture: false,
      doubleScanValidation: true,
      qualityScoreThreshold: 90,
      enableRandomAudits: true,
      auditFrequency: 10,
      requireSupervisorApproval: false
    },
    performance: {
      enableRealTimeTracking: true,
      showLeaderboards: true,
      enableBonusTracking: true,
      slaWarningThreshold: 80,
      performanceReportingInterval: "daily",
      enablePredictiveAnalytics: true
    },
    notifications: {
      enableEmailAlerts: true,
      enableSMSAlerts: false,
      enablePushNotifications: true,
      priorityAlertThreshold: "high",
      delayedPicklistAlerts: true,
      performanceAnomalyAlerts: true
    }
  });

  const handleConfigChange = (section: string, key: string, value: string | number | boolean) => {
    setConfigData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSaving(false);
    setHasChanges(false);
    // Simulate save success
  };

  const handleReset = () => {
    // Reset to default values
    setHasChanges(false);
  };

  const getConfigStatus = () => {
    const totalConfigs = Object.values(configData).reduce((acc, section) => acc + Object.keys(section).length, 0);
    const enabledConfigs = Object.values(configData).reduce((acc, section) => {
      return acc + Object.values(section).filter(value => value === true).length;
    }, 0);
    
    return {
      total: totalConfigs,
      enabled: enabledConfigs,
      percentage: Math.round((enabledConfigs / totalConfigs) * 100)
    };
  };

  const status = getConfigStatus();

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card p-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Picklist System Configuration
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Configure system settings and operational parameters
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              <Activity className="w-3 h-3 mr-1" />
              {status.enabled}/{status.total} Active
            </Badge>
            {hasChanges && (
              <Badge variant="outline" className="text-yellow-600 border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Unsaved Changes
              </Badge>
            )}
          </div>
        </div>

        {/* Quick Status Overview */}
        <div className="mt-4 grid grid-cols-4 gap-4">
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Configuration</p>
                <p className="text-xs text-muted-foreground">{status.percentage}% Complete</p>
              </div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-600" />
              <div>
                <p className="text-sm font-medium">Security</p>
                <p className="text-xs text-muted-foreground">Enhanced</p>
              </div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-600" />
              <div>
                <p className="text-sm font-medium">Performance</p>
                <p className="text-xs text-muted-foreground">Optimized</p>
              </div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <div>
                <p className="text-sm font-medium">Status</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="zones">Zones</TabsTrigger>
                <TabsTrigger value="devices">Devices</TabsTrigger>
                <TabsTrigger value="quality">Quality</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="notifications">Alerts</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      General Settings
                    </CardTitle>
                    <CardDescription>
                      Configure basic operational parameters for the picking system
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="pickTime">Default Pick Time per Item (seconds)</Label>
                        <Input
                          id="pickTime"
                          type="number"
                          value={configData.general.defaultPickTimePerItem}
                          onChange={(e) => handleConfigChange('general', 'defaultPickTimePerItem', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Used for time estimation and performance tracking</p>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="breakInterval">Break Interval (minutes)</Label>
                        <Input
                          id="breakInterval"
                          type="number"
                          value={configData.general.breakInterval}
                          onChange={(e) => handleConfigChange('general', 'breakInterval', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Recommended break interval for staff</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="escalationThreshold">Priority Escalation Threshold (%)</Label>
                        <Input
                          id="escalationThreshold"
                          type="number"
                          min="0"
                          max="100"
                          value={configData.general.priorityEscalationThreshold}
                          onChange={(e) => handleConfigChange('general', 'priorityEscalationThreshold', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Auto-escalate when SLA drops below this threshold</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="maxPicklists">Max Picklists per User</Label>
                        <Input
                          id="maxPicklists"
                          type="number"
                          min="1"
                          max="20"
                          value={configData.general.maxPicklistsPerUser}
                          onChange={(e) => handleConfigChange('general', 'maxPicklistsPerUser', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Maximum concurrent picklists per staff member</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">System Behavior</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Auto-assign Picklists</p>
                            <p className="text-sm text-muted-foreground">Automatically assign new picklists to available staff</p>
                          </div>
                          <Switch
                            checked={configData.general.autoAssignPicklists}
                            onCheckedChange={(checked) => handleConfigChange('general', 'autoAssignPicklists', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Enable Quality Checks</p>
                            <p className="text-sm text-muted-foreground">Enforce quality validation during picking</p>
                          </div>
                          <Switch
                            checked={configData.general.enableQualityChecks}
                            onCheckedChange={(checked) => handleConfigChange('general', 'enableQualityChecks', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Require Location Scan</p>
                            <p className="text-sm text-muted-foreground">Mandatory location scanning for each pick</p>
                          </div>
                          <Switch
                            checked={configData.general.requireLocationScan}
                            onCheckedChange={(checked) => handleConfigChange('general', 'requireLocationScan', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Performance Tracking</p>
                            <p className="text-sm text-muted-foreground">Track and analyze staff performance metrics</p>
                          </div>
                          <Switch
                            checked={configData.general.enablePerformanceTracking}
                            onCheckedChange={(checked) => handleConfigChange('general', 'enablePerformanceTracking', checked)}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="zones" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Zone Configuration
                    </CardTitle>
                    <CardDescription>
                      Configure zone-specific settings and route optimization
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="zoneCapacity">Max Zone Capacity</Label>
                        <Input
                          id="zoneCapacity"
                          type="number"
                          value={configData.zones.maxZoneCapacity}
                          onChange={(e) => handleConfigChange('zones', 'maxZoneCapacity', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Maximum items that can be picked from a zone simultaneously</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="transitionTime">Zone Transition Time (minutes)</Label>
                        <Input
                          id="transitionTime"
                          type="number"
                          value={configData.zones.zoneTransitionTime}
                          onChange={(e) => handleConfigChange('zones', 'zoneTransitionTime', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Average time to move between zones</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Zone Behavior</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Auto-optimize Routes</p>
                            <p className="text-sm text-muted-foreground">Automatically calculate optimal picking routes</p>
                          </div>
                          <Switch
                            checked={configData.zones.autoOptimizeRoutes}
                            onCheckedChange={(checked) => handleConfigChange('zones', 'autoOptimizeRoutes', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Priority Zone Handling</p>
                            <p className="text-sm text-muted-foreground">Prioritize high-priority items in route optimization</p>
                          </div>
                          <Switch
                            checked={configData.zones.priorityZoneHandling}
                            onCheckedChange={(checked) => handleConfigChange('zones', 'priorityZoneHandling', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Cross-zone Picking</p>
                            <p className="text-sm text-muted-foreground">Allow staff to pick items across multiple zones</p>
                          </div>
                          <Switch
                            checked={configData.zones.crossZonePickingAllowed}
                            onCheckedChange={(checked) => handleConfigChange('zones', 'crossZonePickingAllowed', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Zone Maintenance Mode</p>
                            <p className="text-sm text-muted-foreground">Temporarily disable zones for maintenance</p>
                          </div>
                          <Switch
                            checked={configData.zones.zoneMaintenanceMode}
                            onCheckedChange={(checked) => handleConfigChange('zones', 'zoneMaintenanceMode', checked)}
                          />
                        </div>
                      </div>
                    </div>

                    {configData.zones.zoneMaintenanceMode && (
                      <div className="p-4 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-600" />
                          <p className="font-medium text-yellow-800 dark:text-yellow-400">Zone Maintenance Active</p>
                        </div>
                        <p className="text-sm text-yellow-700">
                          Some zones are currently in maintenance mode. New picklists will be adjusted accordingly.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="devices" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Smartphone className="w-5 h-5" />
                      Device Configuration
                    </CardTitle>
                    <CardDescription>
                      Configure handheld devices and scanning equipment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="scannerTimeout">Scanner Timeout (seconds)</Label>
                        <Input
                          id="scannerTimeout"
                          type="number"
                          value={configData.devices.scannerTimeout}
                          onChange={(e) => handleConfigChange('devices', 'scannerTimeout', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Scanner auto-sleep timeout</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="syncInterval">Auto-sync Interval (minutes)</Label>
                        <Input
                          id="syncInterval"
                          type="number"
                          value={configData.devices.autoSyncInterval}
                          onChange={(e) => handleConfigChange('devices', 'autoSyncInterval', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Frequency of automatic data synchronization</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="batteryWarning">Battery Warning Level (%)</Label>
                        <Input
                          id="batteryWarning"
                          type="number"
                          min="0"
                          max="100"
                          value={configData.devices.batteryWarningLevel}
                          onChange={(e) => handleConfigChange('devices', 'batteryWarningLevel', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Show low battery warning at this level</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Device Features</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Offline Mode</p>
                            <p className="text-sm text-muted-foreground">Allow operation without network connection</p>
                          </div>
                          <Switch
                            checked={configData.devices.enableOfflineMode}
                            onCheckedChange={(checked) => handleConfigChange('devices', 'enableOfflineMode', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Device Authentication</p>
                            <p className="text-sm text-muted-foreground">Require device authentication for access</p>
                          </div>
                          <Switch
                            checked={configData.devices.requireDeviceAuth}
                            onCheckedChange={(checked) => handleConfigChange('devices', 'requireDeviceAuth', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Voice Commands</p>
                            <p className="text-sm text-muted-foreground">Enable voice-guided picking assistance</p>
                          </div>
                          <Switch
                            checked={configData.devices.enableVoiceCommands}
                            onCheckedChange={(checked) => handleConfigChange('devices', 'enableVoiceCommands', checked)}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="quality" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Quality Control
                    </CardTitle>
                    <CardDescription>
                      Configure quality assurance and validation settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="qualityThreshold">Quality Score Threshold (%)</Label>
                        <Input
                          id="qualityThreshold"
                          type="number"
                          min="0"
                          max="100"
                          value={configData.quality.qualityScoreThreshold}
                          onChange={(e) => handleConfigChange('quality', 'qualityScoreThreshold', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Minimum quality score required for completion</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="auditFrequency">Audit Frequency (%)</Label>
                        <Input
                          id="auditFrequency"
                          type="number"
                          min="0"
                          max="100"
                          value={configData.quality.auditFrequency}
                          onChange={(e) => handleConfigChange('quality', 'auditFrequency', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Percentage of picks to audit randomly</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Quality Controls</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Mandatory Photo Capture</p>
                            <p className="text-sm text-muted-foreground">Require photos for quality verification</p>
                          </div>
                          <Switch
                            checked={configData.quality.mandatoryPhotoCapture}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'mandatoryPhotoCapture', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Double-scan Validation</p>
                            <p className="text-sm text-muted-foreground">Require double-scanning for verification</p>
                          </div>
                          <Switch
                            checked={configData.quality.doubleScanValidation}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'doubleScanValidation', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Random Audits</p>
                            <p className="text-sm text-muted-foreground">Enable random quality audits</p>
                          </div>
                          <Switch
                            checked={configData.quality.enableRandomAudits}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'enableRandomAudits', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Supervisor Approval</p>
                            <p className="text-sm text-muted-foreground">Require supervisor approval for quality issues</p>
                          </div>
                          <Switch
                            checked={configData.quality.requireSupervisorApproval}
                            onCheckedChange={(checked) => handleConfigChange('quality', 'requireSupervisorApproval', checked)}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="performance" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Performance Tracking
                    </CardTitle>
                    <CardDescription>
                      Configure performance monitoring and analytics
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="slaWarning">SLA Warning Threshold (%)</Label>
                        <Input
                          id="slaWarning"
                          type="number"
                          min="0"
                          max="100"
                          value={configData.performance.slaWarningThreshold}
                          onChange={(e) => handleConfigChange('performance', 'slaWarningThreshold', parseInt(e.target.value))}
                        />
                        <p className="text-xs text-muted-foreground">Show warning when SLA drops below this level</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="reportingInterval">Reporting Interval</Label>
                        <Select
                          value={configData.performance.performanceReportingInterval}
                          onValueChange={(value) => handleConfigChange('performance', 'performanceReportingInterval', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hourly">Hourly</SelectItem>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">Frequency of performance report generation</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Performance Features</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Real-time Tracking</p>
                            <p className="text-sm text-muted-foreground">Monitor performance in real-time</p>
                          </div>
                          <Switch
                            checked={configData.performance.enableRealTimeTracking}
                            onCheckedChange={(checked) => handleConfigChange('performance', 'enableRealTimeTracking', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Leaderboards</p>
                            <p className="text-sm text-muted-foreground">Show performance leaderboards</p>
                          </div>
                          <Switch
                            checked={configData.performance.showLeaderboards}
                            onCheckedChange={(checked) => handleConfigChange('performance', 'showLeaderboards', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Bonus Tracking</p>
                            <p className="text-sm text-muted-foreground">Track and calculate performance bonuses</p>
                          </div>
                          <Switch
                            checked={configData.performance.enableBonusTracking}
                            onCheckedChange={(checked) => handleConfigChange('performance', 'enableBonusTracking', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Predictive Analytics</p>
                            <p className="text-sm text-muted-foreground">Enable AI-powered performance predictions</p>
                          </div>
                          <Switch
                            checked={configData.performance.enablePredictiveAnalytics}
                            onCheckedChange={(checked) => handleConfigChange('performance', 'enablePredictiveAnalytics', checked)}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      Notification Settings
                    </CardTitle>
                    <CardDescription>
                      Configure alerts and notification preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="priorityThreshold">Priority Alert Threshold</Label>
                      <Select
                        value={configData.notifications.priorityAlertThreshold}
                        onValueChange={(value) => handleConfigChange('notifications', 'priorityAlertThreshold', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Priorities</SelectItem>
                          <SelectItem value="medium">Medium & High</SelectItem>
                          <SelectItem value="high">High Only</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">Minimum priority level for alerts</p>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Notification Channels</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Email Alerts</p>
                            <p className="text-sm text-muted-foreground">Send notifications via email</p>
                          </div>
                          <Switch
                            checked={configData.notifications.enableEmailAlerts}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'enableEmailAlerts', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">SMS Alerts</p>
                            <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                          </div>
                          <Switch
                            checked={configData.notifications.enableSMSAlerts}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'enableSMSAlerts', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Push Notifications</p>
                            <p className="text-sm text-muted-foreground">Send push notifications to devices</p>
                          </div>
                          <Switch
                            checked={configData.notifications.enablePushNotifications}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'enablePushNotifications', checked)}
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Alert Types</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Delayed Picklist Alerts</p>
                            <p className="text-sm text-muted-foreground">Alert when picklists are behind schedule</p>
                          </div>
                          <Switch
                            checked={configData.notifications.delayedPicklistAlerts}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'delayedPicklistAlerts', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Performance Anomaly Alerts</p>
                            <p className="text-sm text-muted-foreground">Alert on unusual performance patterns</p>
                          </div>
                          <Switch
                            checked={configData.notifications.performanceAnomalyAlerts}
                            onCheckedChange={(checked) => handleConfigChange('notifications', 'performanceAnomalyAlerts', checked)}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!hasChanges || isSaving}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              {isSaving ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Configuration
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
