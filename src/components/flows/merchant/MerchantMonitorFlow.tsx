import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  Activity, 
  Monitor, 
  Eye, 
  X, 
  RefreshCw, 
  Play, 
  Pause, 
  Upload, 
  Download, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  FileText,
  Image,
  Archive,
  File,
  User,
  Calendar,
  Bell,
  Settings,
  BarChart3,
  TrendingUp,
  Target,
  Zap,
  Database,
  Server,
  Cpu,
  HardDrive,
  Wifi,
  Shield,
  Globe,
  MessageSquare,
  Phone,
  Mail
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { UserRole } from "../../../App";
import { AlertResolutionFlow } from "./AlertResolutionFlow";
import { AlertSupportFlow } from "./AlertSupportFlow";

interface UploadData {
  fileName?: string;
  merchant?: string;
  uploadDate?: string;
  status?: string;
  [key: string]: string | number | boolean | undefined;
}

interface AlertData {
  id: number;
  timestamp: string;
  title: string;
  description: string;
  severity: "info" | "warning" | "error";
  resolved: boolean;
  action: string;
  systemAffected: string;
  priority: "low" | "medium" | "high";
  category: string;
  occurrenceCount: number;
  lastOccurrence: string;
  firstOccurrence: string;
  affectedUsers: number;
  estimatedImpact: string;
  relatedMetrics: Record<string, string | number>;
}

interface MerchantMonitorFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  uploadData?: UploadData;
}

type FlowStep = 'monitor' | 'alert-resolution' | 'alert-support';

export function MerchantMonitorFlow({ onBack, onClose, currentRole, uploadData }: MerchantMonitorFlowProps) {
  const [activeTab, setActiveTab] = useState("realtime");
  const [monitoringActive, setMonitoringActive] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [currentFlow, setCurrentFlow] = useState<FlowStep>('monitor');
  const [selectedAlert, setSelectedAlert] = useState<AlertData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Real-time processing data
  const processingQueue = [
    {
      id: "PROC-001",
      fileName: "business_license.pdf",
      merchant: "TechCorp Solutions",
      status: "processing",
      stage: "virus-scan",
      progress: 65,
      startTime: "14:23:15",
      estimatedCompletion: "14:26:30",
      fileSize: "2.4 MB",
      queuePosition: 1
    },
    {
      id: "PROC-002", 
      fileName: "store_photos.zip",
      merchant: "Quick Mart",
      status: "processing",
      stage: "extraction",
      progress: 32,
      startTime: "14:24:10",
      estimatedCompletion: "14:28:45",
      fileSize: "15.7 MB",
      queuePosition: 2
    },
    {
      id: "PROC-003",
      fileName: "tax_certificate.pdf", 
      merchant: "Retail Express",
      status: "queued",
      stage: "pending",
      progress: 0,
      startTime: null,
      estimatedCompletion: "14:30:00",
      fileSize: "1.8 MB",
      queuePosition: 3
    },
    {
      id: "PROC-004",
      fileName: "menu_images.zip",
      merchant: "Food Haven", 
      status: "completed",
      stage: "review-ready",
      progress: 100,
      startTime: "14:18:30",
      estimatedCompletion: "14:22:15",
      fileSize: "8.3 MB",
      queuePosition: null
    }
  ];

  const systemMetrics = {
    cpu: 34,
    memory: 56,
    storage: 78,
    network: 23,
    activeProcesses: 12,
    queueLength: 8,
    throughput: "2.3 docs/min",
    uptime: "99.8%",
    errorRate: 0.2,
    avgProcessingTime: "3.2 min"
  };

  const realtimeEvents = [
    {
      id: 1,
      timestamp: "14:25:34",
      type: "processing",
      message: "PROC-001: Virus scan completed successfully",
      severity: "info",
      details: "business_license.pdf passed security validation"
    },
    {
      id: 2,
      timestamp: "14:25:15",
      type: "upload",
      message: "New document uploaded by Food Haven",
      severity: "info", 
      details: "insurance_policy.pdf (3.1 MB) added to queue"
    },
    {
      id: 3,
      timestamp: "14:24:58",
      type: "completion",
      message: "PROC-004: Processing completed",
      severity: "success",
      details: "menu_images.zip ready for review"
    },
    {
      id: 4,
      timestamp: "14:24:32",
      type: "error",
      message: "PROC-005: Processing failed",
      severity: "error",
      details: "File format not supported: .txt file detected"
    },
    {
      id: 5,
      timestamp: "14:24:10",
      type: "processing",
      message: "PROC-002: Archive extraction started",
      severity: "info",
      details: "store_photos.zip (15.7 MB) being processed"
    }
  ];

  const alertsHistory: AlertData[] = [
    {
      id: 1,
      timestamp: "14:20:15",
      title: "High Queue Length Detected",
      description: "Processing queue has reached 12 items",
      severity: "warning",
      resolved: false,
      action: "Consider adding more processing resources",
      systemAffected: "Document Processing Engine",
      priority: "high",
      category: "Performance",
      occurrenceCount: 3,
      lastOccurrence: "14:20:15",
      firstOccurrence: "13:45:30",
      affectedUsers: 45,
      estimatedImpact: "Medium",
      relatedMetrics: {
        queueLength: 12,
        avgProcessingTime: "4.2 min",
        errorRate: "0.3%",
        throughput: "1.8 docs/min"
      }
    },
    {
      id: 2,
      timestamp: "14:15:30",
      title: "Storage Usage Warning",
      description: "Document storage is at 78% capacity",
      severity: "warning", 
      resolved: false,
      action: "Archive old documents or expand storage",
      systemAffected: "Storage Management",
      priority: "medium",
      category: "Storage",
      occurrenceCount: 1,
      lastOccurrence: "14:15:30",
      firstOccurrence: "14:15:30",
      affectedUsers: 20,
      estimatedImpact: "Low",
      relatedMetrics: {
        storageUsage: "78%",
        freeSpace: "2.1 GB",
        growthRate: "1.2% daily",
        estimatedFull: "18 days"
      }
    },
    {
      id: 3,
      timestamp: "14:10:45",
      title: "Processing Error Spike",
      description: "Error rate increased to 2.1% in last hour",
      severity: "error",
      resolved: true,
      action: "Issue resolved - malformed files rejected",
      systemAffected: "Document Parser",
      priority: "high",
      category: "Processing",
      occurrenceCount: 5,
      lastOccurrence: "14:10:45",
      firstOccurrence: "13:30:15",
      affectedUsers: 12,
      estimatedImpact: "Medium",
      relatedMetrics: {
        errorRate: "2.1%",
        successfulDocs: "89",
        failedDocs: "7",
        processingTime: "5.3 min"
      }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "queued": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "failed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getEventColor = (severity: string) => {
    switch (severity) {
      case "success": return "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-400";
      case "error": return "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400";
      default: return "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-400";
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case "processing": return Activity;
      case "upload": return Upload;
      case "completion": return CheckCircle;
      case "error": return XCircle;
      default: return Bell;
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const handleMarkResolved = (alert: AlertData) => {
    setSelectedAlert(alert);
    setCurrentFlow('alert-resolution');
  };

  const handleContactSupport = (alert: AlertData) => {
    setSelectedAlert(alert);
    setCurrentFlow('alert-support');
  };

  const handleBackToMonitor = () => {
    setCurrentFlow('monitor');
    setSelectedAlert(null);
  };

  const renderRealtimeTab = () => (
    <div className="space-y-6">
      {/* System Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Processes</p>
                <p className="text-2xl font-bold text-blue-600">{systemMetrics.activeProcesses}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Queue Length</p>
                <p className="text-2xl font-bold text-orange-600">{systemMetrics.queueLength}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Throughput</p>
                <p className="text-2xl font-bold text-green-600">{systemMetrics.throughput}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Error Rate</p>
                <p className="text-2xl font-bold text-red-600">{systemMetrics.errorRate}%</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Processing Queue */}
      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Active Processing Queue
            </CardTitle>
            <div className="flex items-center gap-2">
              {monitoringActive && (
                <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                  <Activity className="w-3 h-3 mr-1" />
                  Live
                </Badge>
              )}
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            error={null}
            isEmpty={processingQueue.length === 0}
            emptyState={{
              icon: Activity,
              title: "No items in processing queue",
              description: "Queue is empty - no documents being processed"
            }}
          >
            <div className="space-y-4">
              {processingQueue.map((item) => (
              <div key={item.id} className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{item.fileName}</h4>
                      <p className="text-sm text-muted-foreground">{item.merchant} • {item.fileSize}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                    {item.queuePosition && (
                      <Badge variant="outline">
                        #{item.queuePosition} in queue
                      </Badge>
                    )}
                  </div>
                </div>
                
                {item.status === "processing" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Stage: {item.stage}</span>
                      <span className="font-medium">{item.progress}%</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Started: {item.startTime}</span>
                      <span>ETA: {item.estimatedCompletion}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>

      {/* Live Events Stream */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            Live Event Stream
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {realtimeEvents.map((event) => {
              const EventIcon = getEventIcon(event.type);
              return (
                <div key={event.id} className={`p-3 rounded-lg border ${getEventColor(event.severity)}`}>
                  <div className="flex items-start gap-3">
                    <EventIcon className="w-5 h-5 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{event.message}</span>
                        <span className="text-xs">{event.timestamp}</span>
                      </div>
                      <p className="text-sm opacity-90">{event.details}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSystemHealthTab = () => (
    <div className="space-y-6">
      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">CPU Usage</span>
              <Cpu className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{systemMetrics.cpu}%</div>
            <Progress value={systemMetrics.cpu} className="h-2" />
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Memory Usage</span>
              <Database className="w-4 h-4 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{systemMetrics.memory}%</div>
            <Progress value={systemMetrics.memory} className="h-2" />
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Storage Usage</span>
              <HardDrive className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{systemMetrics.storage}%</div>
            <Progress value={systemMetrics.storage} className="h-2" />
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Network I/O</span>
              <Wifi className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{systemMetrics.network}%</div>
            <Progress value={systemMetrics.network} className="h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Service Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-4 h-4" />
              Service Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Upload Service", status: "healthy", uptime: "99.9%" },
                { name: "Processing Engine", status: "healthy", uptime: "99.8%" },
                { name: "Virus Scanner", status: "healthy", uptime: "100%" },
                { name: "Document Parser", status: "degraded", uptime: "97.2%" },
                { name: "Review Queue", status: "healthy", uptime: "99.5%" },
                { name: "Notification Service", status: "healthy", uptime: "98.9%" }
              ].map((service, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="font-medium">{service.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{service.uptime}</span>
                    <Badge className={
                      service.status === "healthy" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                      service.status === "degraded" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                      "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
                    }>
                      {service.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">System Uptime</span>
                <span className="font-medium text-green-600">{systemMetrics.uptime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Processing Time</span>
                <span className="font-medium">{systemMetrics.avgProcessingTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Throughput</span>
                <span className="font-medium">{systemMetrics.throughput}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Error Rate (24h)</span>
                <span className={`font-medium ${systemMetrics.errorRate < 1 ? 'text-green-600' : 'text-red-600'}`}>
                  {systemMetrics.errorRate}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Queue Backlog</span>
                <span className="font-medium">{systemMetrics.queueLength} items</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAlertsTab = () => (
    <div className="space-y-6">
      {/* Alert Controls */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Alert Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Real-time Alerts</p>
                <p className="text-sm text-muted-foreground">Receive instant notifications</p>
              </div>
              <Switch checked={alertsEnabled} onCheckedChange={setAlertsEnabled} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Send alerts via email</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">SMS Alerts</p>
                <p className="text-sm text-muted-foreground">Critical alerts via SMS</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Alerts */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alertsHistory.filter(alert => !alert.resolved).map((alert) => (
              <div key={alert.id} className={`p-4 rounded-lg border ${
                alert.severity === "error" ? "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800" :
                alert.severity === "warning" ? "bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800" :
                "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium">{alert.title}</h4>
                  <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                </div>
                <p className="text-sm mb-2">{alert.description}</p>
                <p className="text-sm font-medium">Recommended Action: {alert.action}</p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleMarkResolved(alert)}>
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Mark Resolved
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleContactSupport(alert)}>
                    <MessageSquare className="w-4 h-4 mr-1" />
                    Contact Support
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alert History */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Alert History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alertsHistory.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <h4 className="font-medium">{alert.title}</h4>
                  <p className="text-sm text-muted-foreground">{alert.description}</p>
                  <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                </div>
                <Badge className={alert.resolved ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"}>
                  {alert.resolved ? "Resolved" : "Active"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      {/* Processing Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Processing Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                <p>Processing trends chart would be displayed here</p>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-transparent dark:bg-blue-950/30 p-2 rounded">
                    <div className="font-medium text-blue-800 dark:text-blue-400">Today</div>
                    <div className="text-blue-600">67 processed</div>
                  </div>
                  <div className="bg-transparent dark:bg-green-950/30 p-2 rounded">
                    <div className="font-medium text-green-800 dark:text-green-400">Success Rate</div>
                    <div className="text-green-600">94.2%</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Performance Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Daily Processing Target</span>
                  <span>67/85 (79%)</span>
                </div>
                <Progress value={79} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>SLA Compliance</span>
                  <span>94/100 (94%)</span>
                </div>
                <Progress value={94} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Error Rate Goal</span>
                  <span>0.2/1.0% (On Target)</span>
                </div>
                <Progress value={20} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Throughput Goal</span>
                  <span>2.3/3.0 docs/min (77%)</span>
                </div>
                <Progress value={77} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>System Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">1,247</div>
              <div className="text-sm text-muted-foreground">Documents Processed Today</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-2xl font-bold text-green-600">3.2 min</div>
              <div className="text-sm text-muted-foreground">Average Processing Time</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">94.2%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Show specific flows
  if (currentFlow === 'alert-resolution') {
    return (
      <AlertResolutionFlow
        onBack={handleBackToMonitor}
        onClose={onClose}
        currentRole={currentRole}
        alertData={selectedAlert}
      />
    );
  }

  if (currentFlow === 'alert-support') {
    return (
      <AlertSupportFlow
        onBack={handleBackToMonitor}
        onClose={onClose}
        currentRole={currentRole}
        alertData={selectedAlert}
      />
    );
  }

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">

          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Monitor className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Upload Monitor</h1>
            <p className="text-sm text-muted-foreground">Real-time monitoring of document processing</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setMonitoringActive(!monitoringActive)}
          >
            {monitoringActive ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Resume
              </>
            )}
          </Button>

        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="realtime">Real-time</TabsTrigger>
              <TabsTrigger value="health">System Health</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="realtime" className="mt-0">
                {renderRealtimeTab()}
              </TabsContent>
              <TabsContent value="health" className="mt-0">
                {renderSystemHealthTab()}
              </TabsContent>
              <TabsContent value="alerts" className="mt-0">
                {renderAlertsTab()}
              </TabsContent>
              <TabsContent value="analytics" className="mt-0">
                {renderAnalyticsTab()}
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Activity className={`w-4 h-4 ${monitoringActive ? 'text-green-500' : 'text-muted-foreground'}`} />
              <span className="text-sm text-muted-foreground">
                {monitoringActive ? "Live monitoring active" : "Monitoring paused"}
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Logs
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              size="sm"
            >
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
