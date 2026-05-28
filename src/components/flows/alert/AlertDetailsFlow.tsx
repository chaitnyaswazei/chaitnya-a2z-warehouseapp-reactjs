import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { ScrollArea } from "../../ui/scroll-area";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Separator } from "../../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  ArrowLeft,
  Eye,
  MapPin,
  User,
  Activity,
  MessageSquare,
  History,
  Settings,
  AlertTriangle,
  CheckCircle,
  FileText,
  TrendingUp,
  Send,
  Bell
} from "lucide-react";
import { UserRole } from "../../../App";
import { DeviceAlert } from "../constants/deviceMonitorData";

interface AlertDetailsFlowProps {
  alert: DeviceAlert;
  onBack: () => void;
  onClose: () => void;
  onEscalate: () => void;
  onReassign: () => void;
  currentRole: UserRole;
}

interface AlertActionDetails {
  attachments?: string[];
  from?: string;
  to?: string;
  assignedTo?: string;
  reason?: string;
  [key: string]: unknown;
}

interface AlertAction {
  id: string;
  type: 'comment' | 'status_change' | 'assignment' | 'escalation' | 'resolution';
  timestamp: string;
  user: string;
  title: string;
  description: string;
  details?: AlertActionDetails;
}



const MOCK_ALERT_HISTORY: AlertAction[] = [
  {
    id: "action-1",
    type: "comment",
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    user: "Sarah Johnson",
    title: "Added diagnostic information",
    description: "Device shows intermittent connectivity issues. Signal strength drops to 20% every 15 minutes.",
    details: { attachments: ["diagnostic_log.txt"] }
  },
  {
    id: "action-2", 
    type: "status_change",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    user: "Mike Chen",
    title: "Status changed to Acknowledged",
    description: "Alert acknowledged and investigation started.",
    details: { from: "active", to: "acknowledged" }
  },
  {
    id: "action-3",
    type: "assignment",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    user: "System",
    title: "Alert created and assigned",
    description: "Alert automatically assigned based on device location and current workload.",
    details: { assignedTo: "Sarah Johnson", reason: "automatic_assignment" }
  }
];



export function AlertDetailsFlow({
  alert,
  onBack,
  onClose,
  onEscalate,
  onReassign,
  currentRole
}: AlertDetailsFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [newComment, setNewComment] = useState("");
  const [isAddingComment, setIsAddingComment] = useState(false);
  const [alertHistory, setAlertHistory] = useState<AlertAction[]>(MOCK_ALERT_HISTORY);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    
    setIsAddingComment(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newAction: AlertAction = {
      id: `action-${Date.now()}`,
      type: "comment",
      timestamp: new Date().toISOString(),
      user: getCurrentUserName(),
      title: "Added comment",
      description: newComment,
      details: {}
    };
    
    setAlertHistory([newAction, ...alertHistory]);
    setNewComment("");
    setIsAddingComment(false);
  };

  const getCurrentUserName = () => {
    switch (currentRole) {
      case 'fulfillment-staff': return 'John Smith';
      case 'warehouse-manager': return 'Manager User';
      case 'super-admin': return 'Admin User';
      default: return 'Current User';
    }
  };

  const formatRelativeTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': 
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'high': 
        return <AlertTriangle className="w-5 h-5 text-orange-600" />;
      case 'medium': 
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'low': 
        return <AlertTriangle className="w-5 h-5 text-blue-600" />;
      default: 
        return <AlertTriangle className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'comment': return <MessageSquare className="w-4 h-4 text-blue-600" />;
      case 'status_change': return <Settings className="w-4 h-4 text-green-600" />;
      case 'assignment': return <User className="w-4 h-4 text-purple-600" />;
      case 'escalation': return <TrendingUp className="w-4 h-4 text-orange-600" />;
      case 'resolution': return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Alert Details Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {getSeverityIcon(alert.severity)}
            Alert Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-muted-foreground">Alert Title</Label>
              <p className="font-medium text-foreground">{alert.title}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Alert ID</Label>
              <p className="font-mono text-sm">{alert.id}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Severity</Label>
              <Badge className={
                alert.severity === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                alert.severity === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                alert.severity === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
              }>
                {alert.severity}
              </Badge>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Status</Label>
              <Badge variant={
                alert.status === 'active' ? 'destructive' : 
                alert.status === 'resolved' ? 'secondary' : 'outline'
              }>
                {alert.status}
              </Badge>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Alert Type</Label>
              <p className="capitalize">{alert.type}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Created</Label>
              <p className="text-sm">{formatRelativeTime(alert.timestamp)}</p>
            </div>
          </div>

          <div>
            <Label className="text-sm text-muted-foreground">Description</Label>
            <p className="text-foreground mt-1">{alert.description}</p>
          </div>

          {alert.estimatedImpact && (
            <div>
              <Label className="text-sm text-muted-foreground">Estimated Impact</Label>
              <p className="text-foreground mt-1">{alert.estimatedImpact}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Device Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-muted-foreground" />
            Device Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-muted-foreground">Device Name</Label>
              <p className="font-medium text-foreground">{alert.deviceName}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Device ID</Label>
              <p className="font-mono text-sm">{alert.deviceId}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Location</Label>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{alert.location}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Assigned To</Label>
              <div className="flex items-center gap-1">
                <User className="w-4 h-4 text-muted-foreground" />
                <span>{alert.assignedTo}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>


    </div>
  );

  const renderActivity = () => (
    <div className="space-y-6">
      {/* Add Comment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            Add Comment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Add a comment about this alert..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[100px]"
          />
          <div className="flex justify-end">
            <Button
              onClick={handleAddComment}
              disabled={!newComment.trim() || isAddingComment}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
            >
              {isAddingComment ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Adding...
                </div>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Add Comment
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Activity Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5 text-muted-foreground" />
            Activity Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            data={alertHistory}
            loadingMessage="Loading activity timeline..."
            emptyMessage="No activity history available"
            icon={Bell}
          >
            <div className="space-y-4">
              {alertHistory.map((action, index) => (
              <div key={action.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    {getActionIcon(action.type)}
                  </div>
                  {index < alertHistory.length - 1 && (
                    <div className="w-px h-6 bg-gray-200 mt-2" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{action.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatRelativeTime(action.timestamp)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="text-xs bg-muted">
                        {action.user.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-muted-foreground">{action.user}</span>
                  </div>
                  <p className="text-sm text-foreground">{action.description}</p>
                  {action.details?.attachments && (
                    <div className="mt-2">
                      {action.details.attachments.map((attachment: string) => (
                        <Button key={attachment} variant="ghost" size="sm" className="text-xs">
                          <FileText className="w-3 h-3 mr-1" />
                          {attachment}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderDiagnostics = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-muted-foreground" />
            Device Diagnostics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <Label className="text-sm text-muted-foreground">Battery Level</Label>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 bg-transparent dark:bg-green-950/200 rounded-full" 
                    style={{ width: '15%' }}
                  />
                </div>
                <span className="text-sm font-medium">15%</span>
              </div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <Label className="text-sm text-muted-foreground">Signal Strength</Label>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 bg-transparent dark:bg-yellow-950/200 rounded-full" 
                    style={{ width: '78%' }}
                  />
                </div>
                <span className="text-sm font-medium">78%</span>
              </div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <Label className="text-sm text-muted-foreground">CPU Usage</Label>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 bg-transparent dark:bg-orange-950/200 rounded-full" 
                    style={{ width: '62%' }}
                  />
                </div>
                <span className="text-sm font-medium">62%</span>
              </div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <Label className="text-sm text-muted-foreground">Memory Usage</Label>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 bg-transparent dark:bg-red-950/200 rounded-full" 
                    style={{ width: '81%' }}
                  />
                </div>
                <span className="text-sm font-medium">81%</span>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-medium">Recent Error Logs</h4>
            <div className="space-y-2">
              <div className="p-3 bg-transparent dark:bg-red-950/20 rounded-lg border-l-4 border-l-red-500">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium">Connection Timeout</span>
                  <span className="text-xs text-muted-foreground">2 minutes ago</span>
                </div>
                <p className="text-sm text-muted-foreground">Failed to connect to warehouse WiFi network</p>
              </div>
              <div className="p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg border-l-4 border-l-yellow-500">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium">Low Battery Warning</span>
                  <span className="text-xs text-muted-foreground">5 minutes ago</span>
                </div>
                <p className="text-sm text-muted-foreground">Battery level dropped below 20%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-muted-foreground" />
            Device Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="text-muted-foreground">Firmware Version</Label>
                <p className="font-mono">v2.3.8</p>
              </div>
              <div>
                <Label className="text-muted-foreground">OS Version</Label>
                <p className="font-mono">Android 10</p>
              </div>
              <div>
                <Label className="text-muted-foreground">App Version</Label>
                <p className="font-mono">v3.1.9</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Last Update</Label>
                <p>2024-01-10</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="p-4 lg:p-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0 hover:bg-card hover:shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Alert Details</h2>
                <p className="text-sm text-muted-foreground">
                  Comprehensive view of alert #{alert.id}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 lg:px-6 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="activity" className="flex items-center gap-2">
                <History className="w-4 h-4" />
                <span className="hidden sm:inline">Activity</span>
              </TabsTrigger>
              <TabsTrigger value="diagnostics" className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                <span className="hidden sm:inline">Diagnostics</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4 lg:p-6">
                  {renderOverview()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="activity" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4 lg:p-6">
                  {renderActivity()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="diagnostics" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4 lg:p-6">
                  {renderDiagnostics()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
