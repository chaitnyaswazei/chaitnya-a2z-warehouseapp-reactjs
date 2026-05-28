import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Activity, 
  Clock, 
  User, 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  Target, 
  BarChart3,
  Gauge,
  Eye,
  Pause,
  Play,
  Phone,
  MessageSquare,
  RefreshCw,
  Zap,
  ThermometerSun,
  Wifi,
  Battery,
  Bell,
  AlertCircle,
  ChevronRight,
  Shield,
  Download,
  CheckCircle2,
  XCircle,
  Clock3,
  Settings,
  Filter,
  Search,
  MoreVertical,
  Calendar,
  Printer
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Progress } from "../../ui/progress";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { UserRole } from "../../../App";
import { PicklistContactPickerFlow } from "./PicklistContactPickerFlow";
import { PicklistEquipmentAlertFlow } from "./PicklistEquipmentAlertFlow";
import { PicklistIssueResolutionFlow } from "./PicklistIssueResolutionFlow";

interface PicklistData {
  id: string;
  orderId: string;
  status: string;
  priority: string;
  assignedTo?: string;
  picker?: string;
  totalItems?: number;
  completedItems?: number;
  [key: string]: string | number | boolean | undefined;
}

interface MonitorPicklistFlowProps {
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: PicklistData;
}

interface PerformanceMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
  target?: string;
}

interface IssueAlert {
  id: string;
  type: 'delay' | 'quality' | 'equipment' | 'location' | 'safety' | 'inventory';
  severity: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
  resolved: boolean;
  assignedTo?: string;
  estimatedResolution?: string;
  impact: string;
}

interface RealtimeUpdate {
  id: string;
  timestamp: string;
  action: string;
  item: string;
  location: string;
  duration: string;
  efficiency?: number;
  notes?: string;
}

export function MonitorPicklistFlow({ onClose, currentRole, selectedPicklist }: MonitorPicklistFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [filterPriority, setFilterPriority] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Dialog states for interactive flows
  const [showContactPicker, setShowContactPicker] = useState(false);
  const [contactType, setContactType] = useState<'call' | 'message' | 'alert'>('call');
  const [showEquipmentAlert, setShowEquipmentAlert] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [showIssueResolution, setShowIssueResolution] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLiveMode) return;
    
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, [isLiveMode]);

  const performanceMetrics: PerformanceMetric[] = [
    {
      label: "Pick Rate",
      value: "47.8/hr",
      change: "+15%",
      trend: 'up',
      color: "green",
      target: "45/hr"
    },
    {
      label: "Accuracy",
      value: "98.5%",
      change: "+0.8%",
      trend: 'up',
      color: "blue",
      target: "98%"
    },
    {
      label: "Travel Efficiency",
      value: "89%",
      change: "-3%",
      trend: 'down',
      color: "yellow",
      target: "92%"
    },
    {
      label: "Error Rate",
      value: "0.2%",
      change: "-50%",
      trend: 'up',
      color: "green",
      target: "0.5%"
    }
  ];

  const issueAlerts: IssueAlert[] = [
    {
      id: "1",
      type: "equipment",
      severity: "critical",
      message: "Scanner battery critically low (8%) - immediate replacement required",
      timestamp: "2 mins ago",
      resolved: false,
      assignedTo: "Tech Support",
      estimatedResolution: "5 minutes",
      impact: "Productivity may decrease by 40%"
    },
    {
      id: "2",
      type: "delay",
      severity: "high",
      message: "Picker behind schedule by 12 minutes on current zone",
      timestamp: "5 mins ago",
      resolved: false,
      impact: "May miss delivery deadline"
    },
    {
      id: "3",
      type: "quality",
      severity: "medium",
      message: "Item verification taking 45s longer than average",
      timestamp: "8 mins ago",
      resolved: false,
      impact: "Slight efficiency reduction"
    }
  ];

  const realtimeUpdates: RealtimeUpdate[] = [
    {
      id: "1",
      timestamp: "13:45:32",
      action: "Picked",
      item: "SKU: PT-9012 - Wireless Headphones",
      location: "A3-B2-04",
      duration: "42s",
      efficiency: 108,
      notes: "Verified barcode successfully"
    },
    {
      id: "2",
      timestamp: "13:44:18",
      action: "Scanned",
      item: "SKU: PT-9011 - Phone Case",
      location: "A3-B2-03",
      duration: "8s",
      efficiency: 125
    },
    {
      id: "3",
      timestamp: "13:43:45",
      action: "Travelled",
      item: "Zone A3 → Zone A4",
      location: "Aisle 3-4 Transition",
      duration: "1m 12s",
      efficiency: 95
    }
  ];

  const handleContactPicker = (type: 'call' | 'message' | 'alert') => {
    setContactType(type);
    setShowContactPicker(true);
  };

  const handleEquipmentAlert = (equipmentType: string) => {
    setSelectedEquipment(equipmentType);
    setShowEquipmentAlert(true);
  };

  const handleResolveIssue = (issue: IssueAlert) => {
    setSelectedIssue(issue);
    setShowIssueResolution(true);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-transparent dark:bg-red-950/20 text-red-900 border-red-200 dark:border-red-800';
      case 'high': return 'bg-transparent dark:bg-orange-950/20 text-orange-900 border-orange-200 dark:border-orange-800';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/20 text-yellow-900 border-yellow-200 dark:border-yellow-800';
      case 'low': return 'bg-transparent dark:bg-blue-950/20 text-blue-900 border-blue-200 dark:border-blue-800';
      default: return 'bg-muted text-foreground border-border';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'high': return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'medium': return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'low': return <Clock3 className="w-4 h-4 text-blue-600" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'delay': return <Clock className="w-4 h-4" />;
      case 'quality': return <Target className="w-4 h-4" />;
      case 'equipment': return <Zap className="w-4 h-4" />;
      case 'location': return <Clock className="w-4 h-4" />;
      case 'safety': return <Shield className="w-4 h-4" />;
      case 'inventory': return <Package className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const filteredIssues = issueAlerts.filter(issue => {
    const matchesPriority = filterPriority === "all" || issue.severity === filterPriority;
    const matchesSearch = issue.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  const completionRate = Math.round(((selectedPicklist?.completed || 12) / (selectedPicklist?.items || 15)) * 100);
  const timeElapsed = selectedPicklist?.timeElapsed || "45 min";
  const estimatedCompletion = "16:45";

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Eye className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Monitor Picklist</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time tracking for {selectedPicklist?.id || 'PL-001'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={isLiveMode ? "default" : "secondary"} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isLiveMode ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`} />
              {isLiveMode ? 'Live' : 'Paused'}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLiveMode(!isLiveMode)}
            >
              {isLiveMode ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isLiveMode ? 'Pause' : 'Resume'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLastUpdate(new Date())}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 dark:border-blue-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 mb-1">Progress</p>
                  <p className="text-2xl font-bold text-blue-900">{completionRate}%</p>
                  <p className="text-xs text-blue-700">{selectedPicklist?.completed || 12} of {selectedPicklist?.items || 15} items</p>
                </div>
                <Target className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 mb-1">Performance</p>
                  <p className="text-2xl font-bold text-green-900">112%</p>
                  <p className="text-xs text-green-700">Efficiency vs target</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 dark:border-orange-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-600 mb-1">Time Elapsed</p>
                  <p className="text-2xl font-bold text-orange-900">{timeElapsed}</p>
                  <p className="text-xs text-orange-700">Est. completion: {estimatedCompletion}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200 dark:border-red-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-600 mb-1">Active Issues</p>
                  <p className="text-2xl font-bold text-red-900">{issueAlerts.filter(issue => !issue.resolved).length}</p>
                  <p className="text-xs text-red-700">{issueAlerts.filter(issue => issue.severity === 'critical').length} critical</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full max-w-3xl grid-cols-4 mt-4">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="performance" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Performance
              </TabsTrigger>
              <TabsTrigger value="activity" className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Live Activity
              </TabsTrigger>
              <TabsTrigger value="issues" className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Issues
                {issueAlerts.filter(issue => !issue.resolved).length > 0 && (
                  <Badge variant="destructive" className="ml-1 text-xs">
                    {issueAlerts.filter(issue => !issue.resolved).length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            {/* Overview Tab */}
            <TabsContent value="overview" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {/* Picker Information */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <User className="w-5 h-5" />
                          Picker Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white">
                              {selectedPicklist?.assignedTo?.split(' ').map((n: string) => n[0]).join('') || 'JS'}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-foreground">{selectedPicklist?.assignedTo || 'John Smith'}</p>
                            <p className="text-sm text-muted-foreground">Senior Picker • Zone {selectedPicklist?.zone || 'A'}</p>
                            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 mt-1">Active</Badge>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Experience</p>
                            <p className="font-semibold">3.2 years</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Tasks Today</p>
                            <p className="font-semibold">8 completed</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Efficiency</p>
                            <p className="font-semibold text-green-600">112%</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Accuracy Rate</p>
                            <p className="font-semibold text-blue-600">98.5%</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1" onClick={() => handleContactPicker('call')}>
                            <Phone className="w-4 h-4 mr-1" />
                            Call
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1" onClick={() => handleContactPicker('message')}>
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Message
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1" onClick={() => handleContactPicker('alert')}>
                            <Bell className="w-4 h-4 mr-1" />
                            Alert
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Progress Tracking */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Target className="w-5 h-5" />
                          Progress Tracking
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-foreground mb-2">
                            {completionRate}%
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">
                            {selectedPicklist?.completed || 12} of {selectedPicklist?.items || 15} items completed
                          </p>
                          <Progress 
                            value={completionRate} 
                            className="h-3"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Started</p>
                            <p className="font-semibold">1:15 PM</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Due Time</p>
                            <p className="font-semibold text-orange-600">{selectedPicklist?.dueTime || '4:00 PM'}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Elapsed</p>
                            <p className="font-semibold">{timeElapsed}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Est. Completion</p>
                            <p className="font-semibold text-green-600">{estimatedCompletion}</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Zone Progress</span>
                            <span className="font-medium">Zone A: 85%</span>
                          </div>
                          <Progress value={85} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Equipment Status */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Gauge className="w-5 h-5" />
                          Equipment Status
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div 
                          className="flex items-center justify-between p-3 bg-transparent dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800 cursor-pointer hover:bg-red-100 dark:hover:bg-red-950/30 dark:bg-red-950/30 transition-colors"
                          onClick={() => handleEquipmentAlert('scanner')}
                        >
                          <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-red-600" />
                            <span className="text-sm">Scanner Battery</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">8% Critical</Badge>
                            <ChevronRight className="w-4 h-4 text-red-600" />
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                          <div className="flex items-center gap-2">
                            <Wifi className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Network Signal</span>
                          </div>
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Excellent</Badge>
                        </div>
                        
                        <div 
                          className="flex items-center justify-between p-3 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800 cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-950/30 dark:bg-blue-950/30 transition-colors"
                          onClick={() => handleEquipmentAlert('cart')}
                        >
                          <div className="flex items-center gap-2">
                            <Battery className="w-4 h-4 text-blue-600" />
                            <span className="text-sm">Cart Battery</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">78%</Badge>
                            <ChevronRight className="w-4 h-4 text-blue-600" />
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                          <div className="flex items-center gap-2">
                            <ThermometerSun className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Temperature</span>
                          </div>
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Normal (22°C)</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Performance Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Performance Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {performanceMetrics.map((metric, index) => (
                          <div key={index} className="text-center p-4 bg-muted rounded-lg">
                            <div className="text-lg font-bold text-foreground">{metric.value}</div>
                            <div className="text-sm text-muted-foreground">{metric.label}</div>
                            <div className={`text-xs mt-1 ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'}`}>
                              {metric.change}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Performance Controls */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">Performance Analytics</h3>
                    <div className="flex items-center gap-3">
                      <Select defaultValue="today">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="today">Today</SelectItem>
                          <SelectItem value="week">This Week</SelectItem>
                          <SelectItem value="month">This Month</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Performance Trends Chart */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Performance Trends</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                          <div className="text-center text-muted-foreground">
                            <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                            <p>Performance chart would be displayed here</p>
                            <p className="text-xs mt-1">Real-time data visualization</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Key Metrics Detail */}
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Key Metrics</CardTitle>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {performanceMetrics.map((metric, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted transition-colors cursor-pointer">
                              <div>
                                <p className="font-medium">{metric.label}</p>
                                <p className="text-sm text-muted-foreground">Target: {metric.target}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold">{metric.value}</p>
                                <p className={`text-sm ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'}`}>
                                  {metric.change}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Comparison View */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Performance Comparison</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                            <div>
                              <p className="font-medium">vs. Team Average</p>
                              <p className="text-sm text-muted-foreground">Current picker performance</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">+12%</p>
                              <p className="text-sm text-green-600">Above average</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                            <div>
                              <p className="font-medium">vs. Personal Best</p>
                              <p className="text-sm text-muted-foreground">Today vs. best performance</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">+5%</p>
                              <p className="text-sm text-green-600">New record</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                            <div>
                              <p className="font-medium">vs. Target SLA</p>
                              <p className="text-sm text-muted-foreground">SLA compliance rate</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-yellow-600">-3%</p>
                              <p className="text-sm text-yellow-600">Slight delay</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Real-time Metrics */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Real-time Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                              <div className="text-xl font-bold text-blue-900">2.3</div>
                              <div className="text-sm text-blue-700">Items/min</div>
                            </div>
                            <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                              <div className="text-xl font-bold text-green-900">98.5%</div>
                              <div className="text-sm text-green-700">Accuracy</div>
                            </div>
                            <div className="text-center p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
                              <div className="text-xl font-bold text-orange-900">45s</div>
                              <div className="text-sm text-orange-700">Avg. pick time</div>
                            </div>
                            <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                              <div className="text-xl font-bold text-purple-900">89%</div>
                              <div className="text-sm text-purple-700">Route efficiency</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            {/* Live Activity Tab */}
            <TabsContent value="activity" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  {/* Activity Controls */}
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-foreground">Live Activity Stream</h3>
                    <div className="flex items-center gap-3">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Actions</SelectItem>
                          <SelectItem value="picks">Picks Only</SelectItem>
                          <SelectItem value="scans">Scans Only</SelectItem>
                          <SelectItem value="travel">Travel Only</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        Timeline
                      </Button>
                    </div>
                  </div>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Activity className="w-5 h-5" />
                          Live Activity Stream
                        </CardTitle>
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                          <Activity className="w-3 h-3 mr-1" />
                          Live
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {realtimeUpdates.map((update) => (
                          <div key={update.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg hover:bg-muted transition-colors">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium">{update.action}</span>
                                <span className="text-sm text-muted-foreground">{update.timestamp}</span>
                              </div>
                              <p className="text-sm text-muted-foreground">{update.item}</p>
                              <p className="text-xs text-muted-foreground">{update.location} • {update.duration}</p>
                              {update.notes && (
                                <p className="text-xs text-muted-foreground mt-1 italic">{update.notes}</p>
                              )}
                            </div>
                            {update.efficiency && (
                              <Badge className={`${update.efficiency > 100 ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400'}`}>
                                {update.efficiency}%
                              </Badge>
                            )}
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                      
                      {/* Activity Timeline */}
                      <div className="mt-6 p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-blue-900">Activity Timeline</p>
                            <p className="text-sm text-blue-700">View complete activity history</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Calendar className="w-4 h-4 mr-2" />
                            View Timeline
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            {/* Issues Tab */}
            <TabsContent value="issues" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  {/* Issues Controls */}
                  <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search issues..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={filterPriority} onValueChange={setFilterPriority}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Filter by priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Priorities</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filters
                    </Button>
                  </div>

                  <AsyncDataContainer
                    isLoading={isLoading}
                    isEmpty={filteredIssues.length === 0}
                    error={error ? toAppError(error) : null}
                    skeletonType="list"
                    skeletonCount={3}
                    emptyState={{
                      icon: CheckCircle2,
                      title: "No issues found",
                      description: searchQuery || filterPriority !== 'all' ? "No issues match your current filters." : "All systems are running smoothly!",
                      variant: "default" as const,
                    }}
                  >
                    <div className="space-y-4">
                      {filteredIssues.map((issue) => (
                      <Card key={issue.id} className={`border-l-4 ${
                        issue.severity === 'critical' ? 'border-l-red-500' :
                        issue.severity === 'high' ? 'border-l-orange-500' :
                        issue.severity === 'medium' ? 'border-l-yellow-500' :
                        'border-l-blue-500'
                      }`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getSeverityColor(issue.severity)}`}>
                                {getIssueIcon(issue.type)}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h4 className="font-medium text-foreground">{issue.message}</h4>
                                  <Badge className={`text-xs ${getSeverityColor(issue.severity)}`}>
                                    {getSeverityIcon(issue.severity)}
                                    <span className="ml-1">{issue.severity.toUpperCase()}</span>
                                  </Badge>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-muted-foreground">
                                  <div>
                                    <span className="text-muted-foreground">Time:</span> {issue.timestamp}
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Impact:</span> {issue.impact}
                                  </div>
                                  {issue.assignedTo && (
                                    <div>
                                      <span className="text-muted-foreground">Assigned:</span> {issue.assignedTo}
                                    </div>
                                  )}
                                  {issue.estimatedResolution && (
                                    <div>
                                      <span className="text-muted-foreground">ETA:</span> {issue.estimatedResolution}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleResolveIssue(issue)}
                              >
                                Resolve
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      ))}
                    </div>
                  </AsyncDataContainer>
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Contact Picker Dialog */}
      <UnifiedDialog
        open={showContactPicker}
        onOpenChange={setShowContactPicker}
        title="Contact Picker"
        description="Communicate with the picker"
        size="lg"
        hideFooter={true}
      >
        <PicklistContactPickerFlow
          onClose={() => setShowContactPicker(false)}
          currentRole={currentRole}
          selectedPicklist={selectedPicklist}
          pickerName={selectedPicklist?.assignedTo || 'John Smith'}
          contactType={contactType}
        />
      </UnifiedDialog>

      {/* Equipment Alert Dialog */}
      <UnifiedDialog
        open={showEquipmentAlert}
        onOpenChange={setShowEquipmentAlert}
        title="Equipment Alert"
        description="Handle equipment issues"
        size="xl"
        hideFooter={true}
      >
        <PicklistEquipmentAlertFlow
          onClose={() => setShowEquipmentAlert(false)}
          currentRole={currentRole}
          selectedPicklist={selectedPicklist}
          equipmentType={selectedEquipment}
          alertSeverity="critical"
        />
      </UnifiedDialog>

      {/* Issue Resolution Dialog */}
      <UnifiedDialog
        open={showIssueResolution}
        onOpenChange={setShowIssueResolution}
        title="Issue Resolution"
        description="Resolve picklist issues"
        size="xl"
        hideFooter={true}
      >
        <PicklistIssueResolutionFlow
          onClose={() => setShowIssueResolution(false)}
          currentRole={currentRole}
          selectedPicklist={selectedPicklist}
          selectedIssue={selectedIssue}
        />
      </UnifiedDialog>
    </div>
  );
}
