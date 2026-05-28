import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Settings, 
  Save, 
  X, 
  Shield, 
  Bell, 
  Globe, 
  Database, 
  Zap, 
  Users, 
  Truck, 
  Route, 
  Clock,
  MapPin,
  Target,
  Activity,
  AlertTriangle,
  CheckCircle,
  Info,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Upload,
  Download,
  RefreshCw,
  Eye,
  EyeOff,
  Lock,
  Key,
  Monitor,
  Smartphone,
  Mail,
  MessageSquare,
  Gauge,
  BarChart3
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Badge } from "../../ui/badge";
import { Slider } from "../../ui/slider";
import { UserRole } from "../../../App";

interface DispatchSystemConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function DispatchSystemConfigFlow({ onBack, onClose, currentRole }: DispatchSystemConfigFlowProps) {
  const [activeTab, setActiveTab] = useState("general");
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Configuration States
  const [generalConfig, setGeneralConfig] = useState({
    systemName: "A2Z POS Dispatch System",
    timezone: "America/Los_Angeles",
    language: "en-US",
    currency: "USD",
    autoRefreshInterval: 30,
    enableRealTimeTracking: true,
    enableNotifications: true,
    enableAuditLogging: true
  });

  const [routingConfig, setRoutingConfig] = useState({
    defaultRoutingEngine: "google-maps",
    enableTrafficOptimization: true,
    enableDynamicRerouting: true,
    maxDeliveryRadius: 50,
    maxStopsPerRoute: 25,
    bufferTimePerStop: 5,
    speedLimitBuffer: 5,
    avoidTolls: false,
    avoidHighways: false
  });

  const [notificationConfig, setNotificationConfig] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    webhookNotifications: false,
    delayThreshold: 15,
    criticalAlertThreshold: 30,
    merchantUpdateInterval: 60,
    driverUpdateInterval: 30
  });

  const [securityConfig, setSecurityConfig] = useState({
    sessionTimeout: 480,
    passwordMinLength: 8,
    requireMFA: true,
    enableIPWhitelist: false,
    enableAuditTrail: true,
    dataRetentionDays: 365,
    encryptionEnabled: true,
    backupFrequency: "daily"
  });

  const [performanceConfig, setPerformanceConfig] = useState({
    maxConcurrentUsers: 100,
    cacheTimeout: 300,
    apiRateLimit: 1000,
    enableCompression: true,
    enableCDN: true,
    databaseConnectionPool: 20,
    monitoringEnabled: true,
    alertThresholds: {
      cpuUsage: 80,
      memoryUsage: 85,
      diskUsage: 90,
      responseTime: 2000
    }
  });

  const integrationServices = [
    {
      id: "google-maps",
      name: "Google Maps",
      type: "Mapping & Routing",
      status: "connected",
      lastSync: "2 minutes ago",
      config: { apiKey: "••••••••••••••••", enabled: true }
    },
    {
      id: "twilio",
      name: "Twilio",
      type: "SMS & Communications",
      status: "connected",
      lastSync: "5 minutes ago",
      config: { accountSid: "••••••••••••••••", enabled: true }
    },
    {
      id: "sendgrid",
      name: "SendGrid",
      type: "Email Service",
      status: "connected",
      lastSync: "1 hour ago",
      config: { apiKey: "••••••••••••••••", enabled: true }
    },
    {
      id: "webhook",
      name: "Custom Webhook",
      type: "External Integration",
      status: "disconnected",
      lastSync: "Never",
      config: { url: "", enabled: false }
    }
  ];

  const systemHealth = {
    overallStatus: "healthy",
    uptime: "99.9%",
    lastRestart: "2024-01-10 02:00:00",
    activeSessions: 45,
    systemLoad: {
      cpu: 25,
      memory: 42,
      disk: 35,
      network: 18
    },
    database: {
      status: "healthy",
      connections: 12,
      queryTime: "15ms",
      size: "2.4 GB"
    }
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setHasChanges(false);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "disconnected": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "error": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "healthy": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const renderGeneralTab = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>System Information</CardTitle>
          <CardDescription>Basic system configuration and preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="systemName">System Name</Label>
              <Input 
                id="systemName" 
                value={generalConfig.systemName}
                onChange={(e) => {
                  setGeneralConfig({...generalConfig, systemName: e.target.value});
                  setHasChanges(true);
                }}
              />
            </div>
            <div>
              <Label htmlFor="timezone">Timezone</Label>
              <Select 
                value={generalConfig.timezone}
                onValueChange={(value) => {
                  setGeneralConfig({...generalConfig, timezone: value});
                  setHasChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/Los_Angeles">Pacific (Los Angeles)</SelectItem>
                  <SelectItem value="America/New_York">Eastern (New York)</SelectItem>
                  <SelectItem value="America/Chicago">Central (Chicago)</SelectItem>
                  <SelectItem value="America/Denver">Mountain (Denver)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="language">Default Language</Label>
              <Select 
                value={generalConfig.language}
                onValueChange={(value) => {
                  setGeneralConfig({...generalConfig, language: value});
                  setHasChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en-US">English (US)</SelectItem>
                  <SelectItem value="en-GB">English (UK)</SelectItem>
                  <SelectItem value="es-ES">Spanish</SelectItem>
                  <SelectItem value="fr-FR">French</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Select 
                value={generalConfig.currency}
                onValueChange={(value) => {
                  setGeneralConfig({...generalConfig, currency: value});
                  setHasChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                  <SelectItem value="GBP">GBP (£)</SelectItem>
                  <SelectItem value="CAD">CAD (C$)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Auto Refresh Interval (seconds)</Label>
            <div className="mt-2 mb-4">
              <Slider
                value={[generalConfig.autoRefreshInterval]}
                onValueChange={([value]) => {
                  setGeneralConfig({...generalConfig, autoRefreshInterval: value});
                  setHasChanges(true);
                }}
                max={300}
                min={10}
                step={10}
                className="w-full"
              />
            </div>
            <div className="text-sm text-muted-foreground">
              Current: {generalConfig.autoRefreshInterval} seconds
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <Label>Real-time Tracking</Label>
                <p className="text-sm text-muted-foreground">Enable live vehicle tracking</p>
              </div>
              <Switch 
                checked={generalConfig.enableRealTimeTracking}
                onCheckedChange={(checked) => {
                  setGeneralConfig({...generalConfig, enableRealTimeTracking: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Notifications</Label>
                <p className="text-sm text-muted-foreground">Enable system notifications</p>
              </div>
              <Switch 
                checked={generalConfig.enableNotifications}
                onCheckedChange={(checked) => {
                  setGeneralConfig({...generalConfig, enableNotifications: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Audit Logging</Label>
                <p className="text-sm text-muted-foreground">Log all system activities</p>
              </div>
              <Switch 
                checked={generalConfig.enableAuditLogging}
                onCheckedChange={(checked) => {
                  setGeneralConfig({...generalConfig, enableAuditLogging: checked});
                  setHasChanges(true);
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderRoutingTab = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Route Optimization</CardTitle>
          <CardDescription>Configure routing engine and optimization parameters</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Routing Engine</Label>
              <Select 
                value={routingConfig.defaultRoutingEngine}
                onValueChange={(value) => {
                  setRoutingConfig({...routingConfig, defaultRoutingEngine: value});
                  setHasChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="google-maps">Google Maps</SelectItem>
                  <SelectItem value="mapbox">Mapbox</SelectItem>
                  <SelectItem value="here">HERE Maps</SelectItem>
                  <SelectItem value="osrm">OSRM</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Max Delivery Radius (km)</Label>
              <Input 
                type="number" 
                value={routingConfig.maxDeliveryRadius}
                onChange={(e) => {
                  setRoutingConfig({...routingConfig, maxDeliveryRadius: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Max Stops per Route</Label>
              <Input 
                type="number" 
                value={routingConfig.maxStopsPerRoute}
                onChange={(e) => {
                  setRoutingConfig({...routingConfig, maxStopsPerRoute: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Buffer Time per Stop (minutes)</Label>
              <Input 
                type="number" 
                value={routingConfig.bufferTimePerStop}
                onChange={(e) => {
                  setRoutingConfig({...routingConfig, bufferTimePerStop: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <Label>Traffic Optimization</Label>
                <p className="text-sm text-muted-foreground">Use real-time traffic data</p>
              </div>
              <Switch 
                checked={routingConfig.enableTrafficOptimization}
                onCheckedChange={(checked) => {
                  setRoutingConfig({...routingConfig, enableTrafficOptimization: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Dynamic Rerouting</Label>
                <p className="text-sm text-muted-foreground">Auto-adjust routes</p>
              </div>
              <Switch 
                checked={routingConfig.enableDynamicRerouting}
                onCheckedChange={(checked) => {
                  setRoutingConfig({...routingConfig, enableDynamicRerouting: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Avoid Tolls</Label>
                <p className="text-sm text-muted-foreground">Prefer toll-free routes</p>
              </div>
              <Switch 
                checked={routingConfig.avoidTolls}
                onCheckedChange={(checked) => {
                  setRoutingConfig({...routingConfig, avoidTolls: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Avoid Highways</Label>
                <p className="text-sm text-muted-foreground">Use local roads when possible</p>
              </div>
              <Switch 
                checked={routingConfig.avoidHighways}
                onCheckedChange={(checked) => {
                  setRoutingConfig({...routingConfig, avoidHighways: checked});
                  setHasChanges(true);
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
          <CardDescription>Configure how and when notifications are sent</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Notifications
                </Label>
                <p className="text-sm text-muted-foreground">Send updates via email</p>
              </div>
              <Switch 
                checked={notificationConfig.emailNotifications}
                onCheckedChange={(checked) => {
                  setNotificationConfig({...notificationConfig, emailNotifications: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  SMS Notifications
                </Label>
                <p className="text-sm text-muted-foreground">Send alerts via SMS</p>
              </div>
              <Switch 
                checked={notificationConfig.smsNotifications}
                onCheckedChange={(checked) => {
                  setNotificationConfig({...notificationConfig, smsNotifications: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  Push Notifications
                </Label>
                <p className="text-sm text-muted-foreground">Browser/app notifications</p>
              </div>
              <Switch 
                checked={notificationConfig.pushNotifications}
                onCheckedChange={(checked) => {
                  setNotificationConfig({...notificationConfig, pushNotifications: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Webhook Notifications
                </Label>
                <p className="text-sm text-muted-foreground">External system integration</p>
              </div>
              <Switch 
                checked={notificationConfig.webhookNotifications}
                onCheckedChange={(checked) => {
                  setNotificationConfig({...notificationConfig, webhookNotifications: checked});
                  setHasChanges(true);
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Delay Alert Threshold (minutes)</Label>
              <Input 
                type="number" 
                value={notificationConfig.delayThreshold}
                onChange={(e) => {
                  setNotificationConfig({...notificationConfig, delayThreshold: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
              <p className="text-sm text-muted-foreground mt-1">Alert when delivery is delayed by this amount</p>
            </div>
            <div>
              <Label>Critical Alert Threshold (minutes)</Label>
              <Input 
                type="number" 
                value={notificationConfig.criticalAlertThreshold}
                onChange={(e) => {
                  setNotificationConfig({...notificationConfig, criticalAlertThreshold: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
              <p className="text-sm text-muted-foreground mt-1">Escalate alerts after this delay</p>
            </div>
            <div>
              <Label>Merchant Update Interval (minutes)</Label>
              <Input 
                type="number" 
                value={notificationConfig.merchantUpdateInterval}
                onChange={(e) => {
                  setNotificationConfig({...notificationConfig, merchantUpdateInterval: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
              <p className="text-sm text-muted-foreground mt-1">How often to update merchants</p>
            </div>
            <div>
              <Label>Driver Update Interval (minutes)</Label>
              <Input 
                type="number" 
                value={notificationConfig.driverUpdateInterval}
                onChange={(e) => {
                  setNotificationConfig({...notificationConfig, driverUpdateInterval: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
              <p className="text-sm text-muted-foreground mt-1">How often to ping drivers</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Security & Access Control
          </CardTitle>
          <CardDescription>Configure authentication, authorization, and data protection</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Session Timeout (minutes)</Label>
              <Input 
                type="number" 
                value={securityConfig.sessionTimeout}
                onChange={(e) => {
                  setSecurityConfig({...securityConfig, sessionTimeout: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Minimum Password Length</Label>
              <Input 
                type="number" 
                value={securityConfig.passwordMinLength}
                onChange={(e) => {
                  setSecurityConfig({...securityConfig, passwordMinLength: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Data Retention Period (days)</Label>
              <Input 
                type="number" 
                value={securityConfig.dataRetentionDays}
                onChange={(e) => {
                  setSecurityConfig({...securityConfig, dataRetentionDays: parseInt(e.target.value)});
                  setHasChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Backup Frequency</Label>
              <Select 
                value={securityConfig.backupFrequency}
                onValueChange={(value) => {
                  setSecurityConfig({...securityConfig, backupFrequency: value});
                  setHasChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <Label>Multi-Factor Auth</Label>
                <p className="text-sm text-muted-foreground">Require 2FA for all users</p>
              </div>
              <Switch 
                checked={securityConfig.requireMFA}
                onCheckedChange={(checked) => {
                  setSecurityConfig({...securityConfig, requireMFA: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>IP Whitelist</Label>
                <p className="text-sm text-muted-foreground">Restrict access by IP</p>
              </div>
              <Switch 
                checked={securityConfig.enableIPWhitelist}
                onCheckedChange={(checked) => {
                  setSecurityConfig({...securityConfig, enableIPWhitelist: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Audit Trail</Label>
                <p className="text-sm text-muted-foreground">Log all user actions</p>
              </div>
              <Switch 
                checked={securityConfig.enableAuditTrail}
                onCheckedChange={(checked) => {
                  setSecurityConfig({...securityConfig, enableAuditTrail: checked});
                  setHasChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Data Encryption</Label>
                <p className="text-sm text-muted-foreground">Encrypt sensitive data</p>
              </div>
              <Switch 
                checked={securityConfig.encryptionEnabled}
                onCheckedChange={(checked) => {
                  setSecurityConfig({...securityConfig, encryptionEnabled: checked});
                  setHasChanges(true);
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderIntegrationsTab = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>External Integrations</CardTitle>
              <CardDescription>Manage connections to third-party services</CardDescription>
            </div>
            <Button variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Add Integration
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {integrationServices.map((service) => (
              <div key={service.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium">{service.name}</h4>
                    <p className="text-sm text-muted-foreground">{service.type}</p>
                    <p className="text-xs text-muted-foreground">Last sync: {service.lastSync}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getStatusColor(service.status)}>
                    {service.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-1" />
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSystemHealthTab = () => (
    <div className="space-y-6">
      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">System Status</p>
                <p className="text-lg font-bold text-green-600">Healthy</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Uptime</p>
                <p className="text-lg font-bold text-blue-600">{systemHealth.uptime}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Sessions</p>
                <p className="text-lg font-bold text-purple-600">{systemHealth.activeSessions}</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Database</p>
                <p className="text-lg font-bold text-orange-600">{systemHealth.database.size}</p>
              </div>
              <Database className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Load */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            System Load
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label>CPU Usage</Label>
                <span className="text-sm font-medium">{systemHealth.systemLoad.cpu}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${systemHealth.systemLoad.cpu}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label>Memory Usage</Label>
                <span className="text-sm font-medium">{systemHealth.systemLoad.memory}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full" 
                  style={{ width: `${systemHealth.systemLoad.memory}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label>Disk Usage</Label>
                <span className="text-sm font-medium">{systemHealth.systemLoad.disk}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-600 h-2 rounded-full" 
                  style={{ width: `${systemHealth.systemLoad.disk}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label>Network I/O</Label>
                <span className="text-sm font-medium">{systemHealth.systemLoad.network}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-600 h-2 rounded-full" 
                  style={{ width: `${systemHealth.systemLoad.network}%` }}
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Database Status */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-4 h-4" />
            Database Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="font-semibold text-lg text-green-600">{systemHealth.database.connections}</div>
              <div className="text-sm text-muted-foreground">Active Connections</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="font-semibold text-lg text-blue-600">{systemHealth.database.queryTime}</div>
              <div className="text-sm text-muted-foreground">Avg Query Time</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
              <div className="font-semibold text-lg text-purple-600">{systemHealth.database.size}</div>
              <div className="text-sm text-muted-foreground">Database Size</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">System Configuration</h1>
            <p className="text-sm text-muted-foreground">Manage dispatch system settings and preferences</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {hasChanges && (
            <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
              Unsaved Changes
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <AsyncDataContainer isLoading={isLoading}>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="routing">Routing</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="integrations">Integrations</TabsTrigger>
              <TabsTrigger value="health">System Health</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="general" className="mt-0">
                {renderGeneralTab()}
              </TabsContent>
              <TabsContent value="routing" className="mt-0">
                {renderRoutingTab()}
              </TabsContent>
              <TabsContent value="notifications" className="mt-0">
                {renderNotificationsTab()}
              </TabsContent>
              <TabsContent value="security" className="mt-0">
                {renderSecurityTab()}
              </TabsContent>
              <TabsContent value="integrations" className="mt-0">
                {renderIntegrationsTab()}
              </TabsContent>
              <TabsContent value="health" className="mt-0">
                {renderSystemHealthTab()}
              </TabsContent>
            </div>
          </Tabs>
          </AsyncDataContainer>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Last saved: {new Date().toLocaleString()}
            </div>
            {hasChanges && (
              <Badge variant="outline" className="text-orange-700 border-orange-200 dark:border-orange-800">
                You have unsaved changes
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={handleSave}
              disabled={!hasChanges || saving}
            >
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
