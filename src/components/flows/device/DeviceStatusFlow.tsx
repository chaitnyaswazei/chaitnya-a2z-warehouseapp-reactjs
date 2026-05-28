import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Activity,
  ArrowLeft,
  Wifi,
  WifiOff,
  Wrench,
  XCircle,
  CheckCircle,
  AlertTriangle,
  Monitor,
  Settings,
  Clock,
  User,
  Calendar,
  FileText,
  Send,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  Zap,
  Shield,
  TrendingUp,
  BarChart3,
  Pause,
  Play,
  Square,
  History,
  Bell,
  MessageSquare,
  MapPin,
  Battery,
  Signal,
  Thermometer,
  Save,
  RotateCcw
} from "lucide-react";
import { UserRole } from "../../../App";

interface DeviceStatusFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface StatusAction {
  deviceId: string;
  currentStatus: string;
  newStatus: string;
  reason: string;
  notes: string;
  scheduledTime?: string;
  notifyTech: boolean;
  priority: string;
}

interface StatusRule {
  id: string;
  condition: string;
  action: string;
  enabled: boolean;
}

export function DeviceStatusFlow({ onBack, onClose, currentRole }: DeviceStatusFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [bulkAction, setBulkAction] = useState<StatusAction | null>(null);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoRules, setAutoRules] = useState<StatusRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const statusTypes = [
    { 
      value: "online", 
      label: "Online", 
      color: "green", 
      icon: Wifi, 
      description: "Device is active and responding",
      count: 187,
      avgUptime: "99.2%",
      lastChange: "2 minutes ago"
    },
    { 
      value: "offline", 
      label: "Offline", 
      color: "red", 
      icon: WifiOff, 
      description: "Device is not responding or unreachable",
      count: 23,
      avgUptime: "0%",
      lastChange: "1 hour ago"
    },
    { 
      value: "maintenance", 
      label: "Maintenance", 
      color: "yellow", 
      icon: Wrench, 
      description: "Device is under scheduled maintenance",
      count: 12,
      avgUptime: "N/A",
      lastChange: "3 hours ago"
    },
    { 
      value: "error", 
      label: "Error", 
      color: "red", 
      icon: XCircle, 
      description: "Device has critical errors requiring attention",
      count: 8,
      avgUptime: "12%",
      lastChange: "30 minutes ago"
    },
    {
      value: "standby",
      label: "Standby", 
      color: "blue", 
      icon: Pause, 
      description: "Device is in standby mode",
      count: 15,
      avgUptime: "95%",
      lastChange: "45 minutes ago"
    },
    {
      value: "updating",
      label: "Updating", 
      color: "purple", 
      icon: RefreshCw, 
      description: "Device is receiving updates",
      count: 5,
      avgUptime: "N/A",
      lastChange: "10 minutes ago"
    }
  ];

  const mockDevices = [
    {
      id: "DEV-001",
      name: "POS Terminal Alpha",
      type: "terminal",
      status: "online",
      health: "healthy",
      location: "Zone A",
      assignedTech: "John Smith",
      lastStatusChange: "2 hours ago",
      uptime: "15 days",
      issues: 0
    },
    {
      id: "DEV-002", 
      name: "Receipt Printer B",
      type: "printer",
      status: "offline",
      health: "error",
      location: "Zone B",
      assignedTech: "Sarah Johnson",
      lastStatusChange: "30 minutes ago",
      uptime: "0 days",
      issues: 2
    },
    {
      id: "DEV-003",
      name: "Barcode Scanner C",
      type: "scanner",
      status: "maintenance",
      health: "warning",
      location: "Zone C",
      assignedTech: "Mike Chen",
      lastStatusChange: "1 hour ago",
      uptime: "N/A",
      issues: 1
    },
    {
      id: "DEV-004",
      name: "Payment Terminal D",
      type: "payment",
      status: "error",
      health: "error",
      location: "Zone D",
      assignedTech: "Lisa Wang",
      lastStatusChange: "5 minutes ago",
      uptime: "3 days",
      issues: 3
    }
  ];

  const statusReasons = {
    online: [
      { value: "restored", label: "Service Restored" },
      { value: "reboot", label: "After Reboot" },
      { value: "maintenance-complete", label: "Maintenance Complete" },
      { value: "manual", label: "Manual Override" }
    ],
    offline: [
      { value: "network", label: "Network Issues" },
      { value: "power", label: "Power Loss" },
      { value: "hardware", label: "Hardware Failure" },
      { value: "scheduled", label: "Scheduled Downtime" }
    ],
    maintenance: [
      { value: "scheduled", label: "Scheduled Maintenance" },
      { value: "repair", label: "Repair Work" },
      { value: "upgrade", label: "Hardware Upgrade" },
      { value: "cleaning", label: "Routine Cleaning" }
    ],
    error: [
      { value: "critical", label: "Critical System Error" },
      { value: "connectivity", label: "Connectivity Issues" },
      { value: "performance", label: "Performance Degradation" },
      { value: "security", label: "Security Alert" }
    ]
  };

  const getStatusIcon = (status: string) => {
    const statusType = statusTypes.find(s => s.value === status);
    return statusType?.icon || Monitor;
  };

  const getStatusColor = (status: string) => {
    const statusType = statusTypes.find(s => s.value === status);
    return statusType?.color || "gray";
  };

  const handleBulkStatusChange = (newStatus: string) => {
    if (selectedDevices.length === 0) return;
    
    setBulkAction({
      deviceId: "",
      currentStatus: "",
      newStatus,
      reason: "",
      notes: "",
      notifyTech: true,
      priority: "medium"
    });
    setShowBulkModal(true);
  };

  const applyBulkAction = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setShowBulkModal(false);
    setBulkAction(null);
    setSelectedDevices([]);
  };

  const toggleDeviceSelection = (deviceId: string) => {
    setSelectedDevices(prev => 
      prev.includes(deviceId) 
        ? prev.filter(id => id !== deviceId)
        : [...prev, deviceId]
    );
  };

  const selectAllDevices = () => {
    setSelectedDevices(mockDevices.map(d => d.id));
  };

  const clearSelection = () => {
    setSelectedDevices([]);
  };

  const getStatusDistribution = () => {
    const total = statusTypes.reduce((sum, status) => sum + status.count, 0);
    return statusTypes.map(status => ({
      ...status,
      percentage: Math.round((status.count / total) * 100)
    }));
  };

  interface Device {
    id: string;
    name: string;
    type: string;
    status: string;
    health: string;
    location: string;
    assignedTech: string;
    lastStatusChange: string;
    uptime: string;
    issues: number;
  }

  const canManageDevice = (device: Device): boolean => {
    if (currentRole === "super-admin") return true;
    if (currentRole === "warehouse-manager") return true;
    if (currentRole === "fulfillment-staff") return device.assignedTech === "John Smith";
    return false;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Device Status Management</h1>
                <p className="text-sm text-muted-foreground">
                  Monitor and manage device status across your fleet
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {selectedDevices.length > 0 && (
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {selectedDevices.length} selected
              </Badge>
            )}
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full max-w-md grid-cols-3 mx-0">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="devices">Devices</TabsTrigger>
              <TabsTrigger value="automation">Automation</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Status Overview */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4" />
                          Status Distribution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <AsyncDataContainer
                          isLoading={isLoading}
                        >
                          <div className="space-y-4">
                            {getStatusDistribution().map((status: any) => {
                              const StatusIcon = status.icon;
                              return (
                                <div key={status.value} className="flex items-center gap-4">
                                  <div className={`w-8 h-8 bg-${status.color}-100 rounded-lg flex items-center justify-center`}>
                                    <StatusIcon className={`w-4 h-4 text-${status.color}-600`} />
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm font-medium text-foreground">{status.label}</span>
                                      <span className="text-sm text-muted-foreground">{status.count} devices</span>
                                    </div>
                                    <Progress 
                                      value={status.percentage} 
                                      className="h-2"
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </AsyncDataContainer>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          Status Trends (24h)
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-transparent dark:bg-green-950/200 rounded-full"></div>
                              <span className="text-sm font-medium text-green-800 dark:text-green-400">Online</span>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-900">+12</div>
                              <div className="text-xs text-green-600">↑ 6.8%</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 bg-transparent dark:bg-red-950/20 rounded-lg">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-transparent dark:bg-red-950/200 rounded-full"></div>
                              <span className="text-sm font-medium text-red-800 dark:text-red-400">Offline</span>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-red-900">-5</div>
                              <div className="text-xs text-red-600">↓ 17.9%</div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-transparent dark:bg-yellow-950/200 rounded-full"></div>
                              <span className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Maintenance</span>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-yellow-900">+3</div>
                              <div className="text-xs text-yellow-600">↑ 33.3%</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>



                  {/* Status Details */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {statusTypes.map((status) => {
                      const StatusIcon = status.icon;
                      return (
                        <Card key={status.value} className="border border-border/60 shadow-sm">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className={`w-6 h-6 bg-${status.color}-100 rounded-lg flex items-center justify-center`}>
                                  <StatusIcon className={`w-3 h-3 text-${status.color}-600`} />
                                </div>
                                <span className="font-medium text-foreground">{status.label}</span>
                              </div>
                              <Badge className={`bg-${status.color}-100 text-${status.color}-800 text-xs`}>
                                {status.count}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <p className="text-xs text-muted-foreground mb-3">{status.description}</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Avg Uptime:</span>
                                <span className="font-medium">{status.avgUptime}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Last Change:</span>
                                <span className="font-medium">{status.lastChange}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="devices" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Device Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={selectedDevices.length === mockDevices.length}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              selectAllDevices();
                            } else {
                              clearSelection();
                            }
                          }}
                        />
                        <Label className="text-sm font-medium">
                          Select All ({mockDevices.length})
                        </Label>
                      </div>
                      {selectedDevices.length > 0 && (
                        <Button variant="outline" size="sm" onClick={clearSelection}>
                          Clear Selection
                        </Button>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedDevices.length > 0 && (
                        <>
                          <Select onValueChange={handleBulkStatusChange}>
                            <SelectTrigger className="w-48">
                              <SelectValue placeholder="Change status to..." />
                            </SelectTrigger>
                            <SelectContent>
                              {statusTypes.map((status) => {
                                const StatusIcon = status.icon;
                                return (
                                  <SelectItem key={status.value} value={status.value}>
                                    <div className="flex items-center gap-2">
                                      <StatusIcon className="w-4 h-4" />
                                      {status.label}
                                    </div>
                                  </SelectItem>
                                );
                              })}
                            </SelectContent>
                          </Select>
                        </>
                      )}
                      <Button variant="outline" size="sm">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Device List */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="divide-y divide-gray-200">
                      {mockDevices.map((device) => {
                        const StatusIcon = getStatusIcon(device.status);
                        const statusColor = getStatusColor(device.status);
                        const canManage = canManageDevice(device);
                        
                        return (
                          <div key={device.id} className="p-4 hover:bg-muted/50 transition-colors">
                            <div className="flex items-center gap-4">
                              <Checkbox
                                checked={selectedDevices.includes(device.id)}
                                onCheckedChange={() => toggleDeviceSelection(device.id)}
                                disabled={!canManage}
                              />
                              
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                                      <Monitor className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <span className="font-medium text-foreground">{device.name}</span>
                                        <Badge className={`text-xs bg-${statusColor}-100 text-${statusColor}-800`}>
                                          <StatusIcon className="w-3 h-3 mr-1" />
                                          {device.status}
                                        </Badge>
                                        {device.issues > 0 && (
                                          <Badge className="text-xs bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                                            {device.issues} issue{device.issues > 1 ? 's' : ''}
                                          </Badge>
                                        )}
                                      </div>
                                      <div className="text-sm text-muted-foreground mt-1">
                                        {device.location} • {device.assignedTech}
                                      </div>
                                      <div className="text-xs text-muted-foreground mt-1">
                                        Status changed: {device.lastStatusChange} • Uptime: {device.uptime}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="flex items-center gap-2">
                                    <Button 
                                      variant="outline" 
                                      size="sm"
                                      disabled={!canManage}
                                    >
                                      <Eye className="w-4 h-4 mr-1" />
                                      Monitor
                                    </Button>
                                    <Button 
                                      variant="outline" 
                                      size="sm"
                                      disabled={!canManage}
                                    >
                                      <Edit className="w-4 h-4 mr-1" />
                                      Change Status
                                    </Button>
                                  </div>
                                </div>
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

            <TabsContent value="automation" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-foreground">Automation Rules</h3>
                      <p className="text-sm text-muted-foreground">Configure automatic status changes based on conditions</p>
                    </div>
                    <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                      <Settings className="w-4 h-4 mr-2" />
                      Create Rule
                    </Button>
                  </div>

                  {/* Automation Rules */}
                  <div className="space-y-4">
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-sm">Auto-Offline Detection</CardTitle>
                            <p className="text-xs text-muted-foreground mt-1">
                              Automatically mark devices as offline if no response for 15 minutes
                            </p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Last triggered: 30 minutes ago</span>
                          <span>Affected 3 devices today</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-sm">Low Battery Alert</CardTitle>
                            <p className="text-xs text-muted-foreground mt-1">
                              Set status to warning when battery drops below 20%
                            </p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Last triggered: 2 hours ago</span>
                          <span>Monitoring 67 battery-powered devices</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-sm">Scheduled Maintenance</CardTitle>
                            <p className="text-xs text-muted-foreground mt-1">
                              Automatically enter maintenance mode during scheduled windows
                            </p>
                          </div>
                          <Switch />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Next maintenance: Sunday 2:00 AM</span>
                          <span>12 devices scheduled</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Status Change History */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Recent Status Changes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          {
                            device: "POS Terminal Alpha",
                            from: "maintenance",
                            to: "online",
                            time: "5 minutes ago",
                            reason: "Maintenance Complete",
                            user: "John Smith"
                          },
                          {
                            device: "Receipt Printer B", 
                            from: "online",
                            to: "offline",
                            time: "30 minutes ago",
                            reason: "Network Issues",
                            user: "Auto-Detection"
                          },
                          {
                            device: "Scanner Unit C",
                            from: "error",
                            to: "maintenance", 
                            time: "1 hour ago",
                            reason: "Repair Required",
                            user: "Sarah Johnson"
                          }
                        ].map((change, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-2">
                                <Badge className={`text-xs bg-${getStatusColor(change.from)}-100 text-${getStatusColor(change.from)}-800`}>
                                  {change.from}
                                </Badge>
                                <span className="text-muted-foreground">→</span>
                                <Badge className={`text-xs bg-${getStatusColor(change.to)}-100 text-${getStatusColor(change.to)}-800`}>
                                  {change.to}
                                </Badge>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-foreground">{change.device}</div>
                                <div className="text-xs text-muted-foreground">{change.reason} • by {change.user}</div>
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground">{change.time}</div>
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

      {/* Bulk Action Modal */}
      {showBulkModal && bulkAction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-lg shadow-xl w-full max-w-md m-4">
            <div className="p-6">
              <h3 className="text-lg font-medium text-foreground mb-4">
                Change Status for {selectedDevices.length} Device{selectedDevices.length > 1 ? 's' : ''}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">New Status</Label>
                  <div className="mt-1 flex items-center gap-2">
                    <div className={`w-6 h-6 bg-${getStatusColor(bulkAction.newStatus)}-100 rounded-lg flex items-center justify-center`}>
                      {(() => {
                        const StatusIcon = getStatusIcon(bulkAction.newStatus);
                        return <StatusIcon className={`w-4 h-4 text-${getStatusColor(bulkAction.newStatus)}-600`} />;
                      })()}
                    </div>
                    <span className="font-medium capitalize">{bulkAction.newStatus}</span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="reason" className="text-sm font-medium text-muted-foreground">Reason</Label>
                  <Select
                    value={bulkAction.reason}
                    onValueChange={(value) => setBulkAction(prev => prev ? {...prev, reason: value} : null)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a reason..." />
                    </SelectTrigger>
                    <SelectContent>
                      {(statusReasons[bulkAction.newStatus as keyof typeof statusReasons] || []).map((reason) => (
                        <SelectItem key={reason.value} value={reason.value}>
                          {reason.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="notes" className="text-sm font-medium text-muted-foreground">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={bulkAction.notes}
                    onChange={(e) => setBulkAction(prev => prev ? {...prev, notes: e.target.value} : null)}
                    placeholder="Add any additional notes..."
                    className="mt-1"
                    rows={3}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="notify"
                    checked={bulkAction.notifyTech}
                    onCheckedChange={(checked) => setBulkAction(prev => prev ? {...prev, notifyTech: Boolean(checked)} : null)}
                  />
                  <Label htmlFor="notify" className="text-sm font-medium text-muted-foreground">
                    Notify assigned technicians
                  </Label>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowBulkModal(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                  onClick={applyBulkAction}
                  disabled={!bulkAction.reason || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <RotateCcw className="w-4 h-4 mr-2 animate-spin" />
                      Applying...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Apply Changes
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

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
