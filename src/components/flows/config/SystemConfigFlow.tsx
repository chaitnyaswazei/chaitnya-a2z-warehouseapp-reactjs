import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  Settings, 
  Save, 
  RotateCcw, 
  CheckCircle, 
  AlertTriangle,
  Info,
  Shield,
  Database,
  Network,
  Bell,
  Clock,
  Users,
  Monitor,
  Zap,
  Globe,
  Lock,
  Activity,
  RefreshCw,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  Edit,
  Check,
  X
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Switch } from "../../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { UserRole } from "../../../App";

interface ConfigSetting {
  id: string;
  label: string;
  type: "text" | "number" | "switch" | "select";
  value: string | number | boolean;
  category: string;
}

interface SystemConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function SystemConfigFlow({ onBack, onClose, currentRole }: SystemConfigFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [activeSection, setActiveSection] = useState("general");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const configSections = [
    {
      id: "general",
      title: "General Settings",
      icon: Settings,
      description: "Basic system configuration and preferences",
      settings: [
        { id: "system_name", label: "System Name", type: "text", value: "A2Z POS Warehouse System", category: "basic" },
        { id: "timezone", label: "System Timezone", type: "select", value: "UTC-8", category: "basic" },
        { id: "language", label: "Default Language", type: "select", value: "en-US", category: "basic" },
        { id: "auto_backup", label: "Auto Backup", type: "switch", value: true, category: "backup" },
        { id: "backup_frequency", label: "Backup Frequency", type: "select", value: "daily", category: "backup" }
      ]
    },
    {
      id: "devices",
      title: "Device Management",
      icon: Monitor,
      description: "Configure device defaults and policies",
      settings: [
        { id: "auto_assign", label: "Auto-assign New Devices", type: "switch", value: true, category: "assignment" },
        { id: "health_check_interval", label: "Health Check Interval (minutes)", type: "number", value: 5, category: "monitoring" },
        { id: "offline_threshold", label: "Offline Threshold (minutes)", type: "number", value: 15, category: "monitoring" },
        { id: "battery_warning", label: "Battery Warning Level (%)", type: "number", value: 20, category: "alerts" },
        { id: "temp_threshold", label: "Temperature Alert (°C)", type: "number", value: 70, category: "alerts" }
      ]
    },
    {
      id: "security",
      title: "Security & Access",
      icon: Shield,
      description: "Security policies and access controls",
      settings: [
        { id: "require_2fa", label: "Require Two-Factor Authentication", type: "switch", value: true, category: "auth" },
        { id: "session_timeout", label: "Session Timeout (hours)", type: "number", value: 8, category: "auth" },
        { id: "api_rate_limit", label: "API Rate Limit (requests/min)", type: "number", value: 1000, category: "api" },
        { id: "audit_retention", label: "Audit Log Retention (days)", type: "number", value: 90, category: "logging" },
        { id: "encryption_level", label: "Data Encryption Level", type: "select", value: "AES-256", category: "encryption" }
      ]
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      description: "Alert and notification preferences",
      settings: [
        { id: "email_alerts", label: "Email Alerts Enabled", type: "switch", value: true, category: "email" },
        { id: "sms_alerts", label: "SMS Alerts Enabled", type: "switch", value: false, category: "sms" },
        { id: "critical_only", label: "Critical Alerts Only", type: "switch", value: false, category: "filtering" },
        { id: "alert_frequency", label: "Alert Frequency Limit", type: "select", value: "5min", category: "frequency" },
        { id: "escalation_time", label: "Escalation Time (minutes)", type: "number", value: 30, category: "escalation" }
      ]
    },
    {
      id: "performance",
      title: "Performance",
      icon: Zap,
      description: "System performance and optimization",
      settings: [
        { id: "cache_enabled", label: "Enable Caching", type: "switch", value: true, category: "cache" },
        { id: "cache_duration", label: "Cache Duration (minutes)", type: "number", value: 30, category: "cache" },
        { id: "max_concurrent", label: "Max Concurrent Users", type: "number", value: 500, category: "limits" },
        { id: "db_pool_size", label: "Database Pool Size", type: "number", value: 20, category: "database" },
        { id: "auto_optimize", label: "Auto Performance Optimization", type: "switch", value: true, category: "optimization" }
      ]
    },
    {
      id: "integration",
      title: "Integrations",
      icon: Globe,
      description: "External system integrations",
      settings: [
        { id: "api_enabled", label: "External API Access", type: "switch", value: true, category: "api" },
        { id: "webhook_enabled", label: "Webhook Notifications", type: "switch", value: true, category: "webhooks" },
        { id: "sync_interval", label: "Data Sync Interval (minutes)", type: "number", value: 15, category: "sync" },
        { id: "retry_attempts", label: "Sync Retry Attempts", type: "number", value: 3, category: "sync" },
        { id: "timeout_duration", label: "API Timeout (seconds)", type: "number", value: 30, category: "timeouts" }
      ]
    }
  ];

  const recentChanges = [
    { id: 1, setting: "Health Check Interval", oldValue: "10 minutes", newValue: "5 minutes", user: "Admin", timestamp: "2 hours ago" },
    { id: 2, setting: "Battery Warning Level", oldValue: "15%", newValue: "20%", user: "System", timestamp: "1 day ago" },
    { id: 3, setting: "Auto Backup", oldValue: "Disabled", newValue: "Enabled", user: "Admin", timestamp: "3 days ago" }
  ];

  const systemStatus = {
    health: "healthy",
    uptime: "99.9%",
    lastRestart: "7 days ago",
    configVersion: "v2.4.1",
    pendingUpdates: 3
  };

  const filteredSections = configSections.filter(section => {
    if (filterCategory !== "all" && !section.settings.some(s => s.category === filterCategory)) {
      return false;
    }
    if (searchQuery) {
      return section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
             section.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
             section.settings.some(s => s.label.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return true;
  });

  const getSettingsByCategory = (sectionSettings: ConfigSetting[]) => {
    if (filterCategory === "all") return sectionSettings;
    return sectionSettings.filter(s => s.category === filterCategory);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">System Configuration</h2>
          <p className="text-sm text-muted-foreground">Manage system-wide settings and preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-green-700 bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            System Healthy
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentStep(3)}
          >
            <Activity className="w-4 h-4 mr-2" />
            System Status
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search configuration settings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="basic">Basic Settings</SelectItem>
            <SelectItem value="monitoring">Monitoring</SelectItem>
            <SelectItem value="alerts">Alerts</SelectItem>
            <SelectItem value="auth">Authentication</SelectItem>
            <SelectItem value="backup">Backup</SelectItem>
            <SelectItem value="performance">Performance</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Configuration Sections */}
      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={filteredSections.length === 0}
        error={error ? toAppError(error) : null}
        skeletonType="form"
        skeletonCount={6}
        emptyState={{
          icon: Settings,
          title: "No Configuration Sections",
          description: "No configuration sections match your search criteria",
          variant: "default" as const,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSections.map((section) => {
          const Icon = section.icon;
          const sectionSettings = getSettingsByCategory(section.settings as ConfigSetting[]);
          
          if (sectionSettings.length === 0 && filterCategory !== "all") return null;

          return (
            <Card 
              key={section.id} 
              className="border border-border/60 hover:border-indigo-200 dark:border-indigo-800 transition-all cursor-pointer group"
              onClick={() => {
                setActiveSection(section.id);
                setCurrentStep(2);
              }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{section.title}</CardTitle>
                    <CardDescription className="text-sm">{section.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Settings Available</span>
                    <span className="font-medium">{filterCategory === "all" ? section.settings.length : sectionSettings.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Last Modified</span>
                    <span className="font-medium">
                      {section.id === "devices" ? "2 hours ago" :
                       section.id === "security" ? "1 day ago" :
                       section.id === "notifications" ? "3 days ago" : "1 week ago"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
          })}
        </div>
      </AsyncDataContainer>

      {/* Recent Changes */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Recent Configuration Changes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentChanges.map((change) => (
              <div key={change.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-sm">{change.setting}</div>
                  <div className="text-xs text-muted-foreground">
                    Changed from <span className="font-medium">{change.oldValue}</span> to{" "}
                    <span className="font-medium text-indigo-600">{change.newValue}</span>
                  </div>
                </div>
                <div className="text-right text-xs text-muted-foreground">
                  <div>By {change.user}</div>
                  <div>{change.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep2 = () => {
    const currentSection = configSections.find(s => s.id === activeSection);
    if (!currentSection) return null;

    const Icon = currentSection.icon;

    return (
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{currentSection.title}</h2>
              <p className="text-sm text-muted-foreground">{currentSection.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {hasUnsavedChanges && (
              <Badge variant="outline" className="text-yellow-700 bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Unsaved Changes
              </Badge>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setHasUnsavedChanges(false)}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              size="sm"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {currentSection.settings.map((setting) => (
            <Card key={setting.id} className="border border-border/60">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor={setting.id} className="text-sm font-medium">
                      {setting.label}
                    </Label>
                    <Badge variant="outline" className="text-xs">
                      {setting.category}
                    </Badge>
                  </div>
                  
                  {setting.type === "text" && (
                    <Input
                      id={setting.id}
                      value={String(setting.value)}
                      onChange={() => setHasUnsavedChanges(true)}
                    />
                  )}
                  
                  {setting.type === "number" && (
                    <Input
                      id={setting.id}
                      type="number"
                      value={Number(setting.value)}
                      onChange={() => setHasUnsavedChanges(true)}
                    />
                  )}
                  
                  {setting.type === "switch" && (
                    <div className="flex items-center space-x-2">
                      <Switch
                        id={setting.id}
                        checked={Boolean(setting.value)}
                        onCheckedChange={() => setHasUnsavedChanges(true)}
                      />
                      <span className="text-sm text-muted-foreground">
                        {setting.value ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  )}
                  
                  {setting.type === "select" && (
                    <Select defaultValue={String(setting.value)} onValueChange={() => setHasUnsavedChanges(true)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {setting.id === "timezone" && (
                          <>
                            <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                            <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                            <SelectItem value="UTC+0">UTC</SelectItem>
                          </>
                        )}
                        {setting.id === "language" && (
                          <>
                            <SelectItem value="en-US">English (US)</SelectItem>
                            <SelectItem value="en-GB">English (UK)</SelectItem>
                            <SelectItem value="es-ES">Spanish</SelectItem>
                          </>
                        )}
                        {setting.id === "backup_frequency" && (
                          <>
                            <SelectItem value="hourly">Hourly</SelectItem>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                          </>
                        )}
                        {setting.id === "encryption_level" && (
                          <>
                            <SelectItem value="AES-128">AES-128</SelectItem>
                            <SelectItem value="AES-256">AES-256</SelectItem>
                            <SelectItem value="RSA-2048">RSA-2048</SelectItem>
                          </>
                        )}
                        {setting.id === "alert_frequency" && (
                          <>
                            <SelectItem value="immediate">Immediate</SelectItem>
                            <SelectItem value="5min">Every 5 minutes</SelectItem>
                            <SelectItem value="15min">Every 15 minutes</SelectItem>
                            <SelectItem value="hourly">Hourly</SelectItem>
                          </>
                        )}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Configuration Tips */}
        <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 mb-2">Configuration Tips</h4>
                <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                  {activeSection === "devices" && (
                    <>
                      <li>• Lower health check intervals provide faster issue detection but use more resources</li>
                      <li>• Battery warnings should be set based on device usage patterns</li>
                      <li>• Temperature thresholds may need adjustment for different environments</li>
                    </>
                  )}
                  {activeSection === "security" && (
                    <>
                      <li>• Two-factor authentication significantly improves security</li>
                      <li>• Session timeouts should balance security with user convenience</li>
                      <li>• Audit log retention should comply with your data retention policies</li>
                    </>
                  )}
                  {activeSection === "performance" && (
                    <>
                      <li>• Enable caching for better performance with large datasets</li>
                      <li>• Monitor database pool size based on concurrent user load</li>
                      <li>• Auto-optimization helps maintain performance automatically</li>
                    </>
                  )}
                  {activeSection === "notifications" && (
                    <>
                      <li>• Critical alerts only mode reduces notification fatigue</li>
                      <li>• Set appropriate escalation times for your team structure</li>
                      <li>• Test alert configurations before deploying to production</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderStep3 = () => (
    <div className="space-y-6">
      {/* System Status Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">System Status & Health</h2>
          <p className="text-sm text-muted-foreground">Real-time system performance and configuration status</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Status
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">System Health</p>
                <p className="text-2xl font-bold text-green-600">Healthy</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Uptime</p>
                <p className="text-2xl font-bold text-foreground">{systemStatus.uptime}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Config Version</p>
                <p className="text-2xl font-bold text-foreground">{systemStatus.configVersion}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Updates</p>
                <p className="text-2xl font-bold text-yellow-600">{systemStatus.pendingUpdates}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Database Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Connection Status</span>
                <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Connected</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Pool Utilization</span>
                <span className="text-sm font-medium">65%</span>
              </div>
              <Progress value={65} className="h-2" />
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Query Response Time</span>
                <span className="text-sm font-medium">12ms avg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Active Connections</span>
                <span className="text-sm font-medium">13/20</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="w-4 h-4" />
              Network & API Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">API Gateway</span>
                <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Operational</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Request Rate</span>
                <span className="text-sm font-medium">850/min</span>
              </div>
              <Progress value={85} className="h-2" />
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Error Rate</span>
                <span className="text-sm font-medium">0.02%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Response Time</span>
                <span className="text-sm font-medium">145ms</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Configuration Validation */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Configuration Validation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {configSections.map((section) => {
                const Icon = section.icon;
                const isValid = Math.random() > 0.1; // Simulate validation
                return (
                  <div key={section.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{section.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isValid ? (
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                          <Check className="w-3 h-3 mr-1" />
                          Valid
                        </Badge>
                      ) : (
                        <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                          <X className="w-3 h-3 mr-1" />
                          Invalid
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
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
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">System Configuration</h1>
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 ? "Overview" : 
               currentStep === 2 ? "Configuration Settings" : "System Status"}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-2 h-2 rounded-full ${
                    step === currentStep
                      ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF]"
                      : step < currentStep
                      ? "bg-transparent dark:bg-green-950/200"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of 3
            </span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep > 1 && (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
              >
                Previous
              </Button>
            )}
            {currentStep < 3 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={() => setCurrentStep(currentStep + 1)}
              >
                Next
              </Button>
            )}
            {currentStep === 3 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={onClose}
              >
                Done
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
