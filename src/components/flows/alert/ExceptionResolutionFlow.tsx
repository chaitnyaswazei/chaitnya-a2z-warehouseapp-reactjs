import React, { useState, useCallback, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Separator } from "../../ui/separator";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  X, 
  AlertTriangle, 
  Clock, 
  User, 
  MapPin, 
  Package, 
  Settings, 
  CheckCircle, 
  ArrowRight,
  Search,
  Filter,
  RefreshCw,
  UserCheck,
  MessageSquare,
  FileText,
  Send,
  Phone,
  Monitor,
  Truck,
  Database,
  Wifi,
  Shield,
  Wrench,
  ExternalLink,
  Zap,
  TrendingUp,
  Calendar,
  Flag,
  History,
  Camera,
  Upload,
  Download,
  Copy,
  Share2,
  Eye,
  Loader2,
  CheckSquare,
  AlertCircle,
  XCircle,
  PlayCircle,
  PauseCircle,
  MoreHorizontal
} from "lucide-react";
import { UserRole } from "../../../App";

interface ExceptionItem {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  assignedTo: string;
  reportedBy: string;
  createdAt: string;
  lastUpdate: string;
  affectedDevices?: number;
  location?: string;
  impact: string;
  category: string;
  estimatedResolution: string;
  escalationLevel: number;
  orderNumber?: string;
  merchant?: string;
  missingItems?: number;
  totalValue?: string;
  duplicateCount?: number;
  affectedSystems?: string[];
  affectedUsers?: number;
  affectedSKUs?: number;
  discrepancyValue?: string;
  comments?: ExceptionComment[];
  [key: string]: unknown;
}

interface ExceptionComment {
  id: number | string;
  text: string;
  author: string;
  timestamp: string;
}

interface ExceptionResolutionFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

// Mock data for different exception types
const mockExceptions = {
  hardware: [
    {
      id: "HW-001",
      title: "POS Terminal Connectivity Issue",
      description: "Multiple POS terminals in Zone A losing network connection intermittently",
      priority: "high",
      status: "open",
      assignedTo: "Tech Support Team",
      reportedBy: "John Smith",
      createdAt: "2 hours ago",
      lastUpdate: "45 minutes ago",
      affectedDevices: 12,
      location: "Zone A - Sections 1-4",
      impact: "High - Order processing delays",
      category: "Connectivity",
      estimatedResolution: "3 hours",
      escalationLevel: 2
    },
    {
      id: "HW-002", 
      title: "Receipt Printer Paper Jam",
      description: "Thermal printer TP-005 experiencing frequent paper jams affecting order completion",
      priority: "medium",
      status: "in-progress",
      assignedTo: "Mike Chen",
      reportedBy: "Sarah Johnson",
      createdAt: "4 hours ago",
      lastUpdate: "1 hour ago",
      affectedDevices: 1,
      location: "Zone B - Section 7",
      impact: "Medium - Manual receipt processing required",
      category: "Hardware Malfunction",
      estimatedResolution: "1 hour",
      escalationLevel: 1
    }
  ],
  order: [
    {
      id: "ORD-EX-001",
      title: "Missing Inventory for High Priority Order",
      description: "Order ORD-2024-001 cannot be fulfilled due to insufficient stock of item SKU-12345",
      priority: "high",
      status: "open", 
      assignedTo: "Inventory Team",
      reportedBy: "Automated System",
      createdAt: "1 hour ago",
      lastUpdate: "30 minutes ago",
      orderNumber: "ORD-2024-001",
      merchant: "TechCorp Solutions",
      missingItems: 3,
      totalValue: "$2,450",
      impact: "High - Merchant SLA at risk",
      category: "Inventory Shortage",
      estimatedResolution: "4 hours",
      escalationLevel: 2
    },
    {
      id: "ORD-EX-002",
      title: "Duplicate Order Processing",
      description: "Order ORD-2024-002 appears to have been processed twice in the system",
      priority: "medium",
      status: "investigating",
      assignedTo: "Order Management Team",
      reportedBy: "Lisa Wang",
      createdAt: "3 hours ago",
      lastUpdate: "2 hours ago",
      orderNumber: "ORD-2024-002",
      merchant: "Retail Express",
      duplicateCount: 2,
      totalValue: "$1,200",
      impact: "Medium - Potential overcharging",
      category: "System Error",
      estimatedResolution: "2 hours",
      escalationLevel: 1
    }
  ],
  system: [
    {
      id: "SYS-001",
      title: "Database Performance Degradation",
      description: "Query response times have increased by 400% affecting overall system performance",
      priority: "high",
      status: "escalated",
      assignedTo: "Database Admin Team",
      reportedBy: "System Monitor",
      createdAt: "30 minutes ago",
      lastUpdate: "15 minutes ago",
      affectedSystems: ["Order Management", "Inventory", "Reporting"],
      impact: "Critical - System-wide slowdown",
      category: "Performance",
      estimatedResolution: "2 hours",
      escalationLevel: 3
    },
    {
      id: "SYS-002",
      title: "Authentication Service Timeout",
      description: "Users experiencing login timeouts and session disconnections",
      priority: "high",
      status: "open",
      assignedTo: "Security Team",
      reportedBy: "Multiple Users",
      createdAt: "1.5 hours ago",
      lastUpdate: "1 hour ago",
      affectedUsers: 23,
      impact: "High - User access issues",
      category: "Authentication",
      estimatedResolution: "1.5 hours",
      escalationLevel: 2
    }
  ],
  inventory: [
    {
      id: "INV-001",
      title: "Stock Count Discrepancy",
      description: "Physical count doesn't match system records for multiple SKUs in Zone C",
      priority: "medium",
      status: "open",
      assignedTo: "Inventory Control Team",
      reportedBy: "Daily Audit System",
      createdAt: "6 hours ago",
      lastUpdate: "4 hours ago",
      affectedSKUs: 15,
      location: "Zone C - All Sections",
      discrepancyValue: "$3,200",
      impact: "Medium - Inventory accuracy issues",
      category: "Count Variance",
      estimatedResolution: "8 hours",
      escalationLevel: 1
    }
  ]
};

const resolutionSteps = {
  "HW-001": [
    { id: 1, title: "Identify affected devices", status: "completed", assignee: "Tech Team" },
    { id: 2, title: "Check network infrastructure", status: "completed", assignee: "Network Team" },
    { id: 3, title: "Replace faulty network switch", status: "in-progress", assignee: "Mike Chen" },
    { id: 4, title: "Test connectivity restoration", status: "pending", assignee: "TBD" },
    { id: 5, title: "Monitor for 24 hours", status: "pending", assignee: "TBD" }
  ],
  "ORD-EX-001": [
    { id: 1, title: "Verify inventory shortage", status: "completed", assignee: "Inventory Team" },
    { id: 2, title: "Check pending deliveries", status: "completed", assignee: "Receiving Team" },
    { id: 3, title: "Contact supplier for emergency stock", status: "in-progress", assignee: "Procurement" },
    { id: 4, title: "Arrange expedited delivery", status: "pending", assignee: "TBD" },
    { id: 5, title: "Update merchant with ETA", status: "pending", assignee: "Merchant Service" }
  ],
  "SYS-001": [
    { id: 1, title: "Identify performance bottleneck", status: "completed", assignee: "DB Admin" },
    { id: 2, title: "Implement query optimization", status: "in-progress", assignee: "DB Admin" },
    { id: 3, title: "Scale database resources", status: "pending", assignee: "Infrastructure" },
    { id: 4, title: "Monitor performance metrics", status: "pending", assignee: "Operations" }
  ]
};

export function ExceptionResolutionFlow({ onBack, onClose, currentRole }: ExceptionResolutionFlowProps) {
  const [activeTab, setActiveTab] = useState("hardware");
  const [selectedException, setSelectedException] = useState<ExceptionItem | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "detail">("list");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [showEscalateDialog, setShowEscalateDialog] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [assigneeSelection, setAssigneeSelection] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Get exceptions for current tab
  const getCurrentExceptions = useCallback(() => {
    const exceptions = mockExceptions[activeTab as keyof typeof mockExceptions] || [];
    return exceptions.filter(exception => {
      const matchesSearch = searchTerm === "" || 
        exception.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exception.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || exception.status === statusFilter;
      const matchesPriority = priorityFilter === "all" || exception.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [activeTab, searchTerm, statusFilter, priorityFilter]);

  const handleExceptionClick = useCallback((exception: ExceptionItem) => {
    setSelectedException(exception);
    setViewMode("detail");
  }, []);

  const handleBackToList = useCallback(() => {
    setSelectedException(null);
    setViewMode("list");
  }, []);

  const handleAssignException = useCallback(async () => {
    if (!selectedException || !assigneeSelection) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update exception assignment
    selectedException.assignedTo = assigneeSelection;
    selectedException.status = "assigned";
    selectedException.lastUpdate = "Just now";
    
    setIsLoading(false);
    setShowAssignDialog(false);
    setAssigneeSelection("");
  }, [selectedException, assigneeSelection]);

  const handleEscalateException = useCallback(async () => {
    if (!selectedException) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    selectedException.status = "escalated";
    selectedException.escalationLevel = (selectedException.escalationLevel || 1) + 1;
    selectedException.priority = "critical";
    selectedException.lastUpdate = "Just now";
    
    setIsLoading(false);
    setShowEscalateDialog(false);
  }, [selectedException]);

  const handleAddComment = useCallback(async () => {
    if (!newComment.trim()) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (selectedException) {
      selectedException.lastUpdate = "Just now";
      selectedException.comments = selectedException.comments || [];
      selectedException.comments.push({
        id: Date.now(),
        text: newComment,
        author: "Current User",
        timestamp: "Just now"
      });
    }
    
    setNewComment("");
    setIsLoading(false);
  }, [newComment, selectedException]);

  const handleResolveException = useCallback(async () => {
    if (!selectedException) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    selectedException.status = "resolved";
    selectedException.lastUpdate = "Just now";
    selectedException.resolvedAt = new Date().toLocaleString();
    
    setIsLoading(false);
    handleBackToList();
  }, [selectedException, handleBackToList]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "in-progress": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
      case "investigating": return "bg-transparent dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-400";
      case "escalated": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "assigned": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "resolved": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open": return <AlertCircle className="w-3 h-3" />;
      case "in-progress": return <PlayCircle className="w-3 h-3" />;
      case "investigating": return <Search className="w-3 h-3" />;
      case "escalated": return <AlertTriangle className="w-3 h-3" />;
      case "assigned": return <UserCheck className="w-3 h-3" />;
      case "resolved": return <CheckCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case "hardware": return Monitor;
      case "order": return Package;
      case "system": return Database;
      case "inventory": return Package;
      default: return AlertTriangle;
    }
  };

  const getCurrentExceptionStats = () => {
    const exceptions = getCurrentExceptions();
    const totalCount = exceptions.length;
    const openCount = exceptions.filter(e => e.status === "open").length;
    const criticalCount = exceptions.filter(e => e.priority === "high").length;
    const highCount = exceptions.filter(e => e.priority === "high").length;
    
    return { totalCount, openCount, criticalCount, highCount };
  };

  // Exception List View
  const renderExceptionList = () => {
    const exceptions = getCurrentExceptions();
    const stats = getCurrentExceptionStats();

    return (
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Exceptions</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalCount}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Open Issues</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.openCount}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Critical</p>
                  <p className="text-2xl font-bold text-red-600">{stats.criticalCount}</p>
                </div>
                <XCircle className="w-8 h-8 text-red-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">High Priority</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.highCount}</p>
                </div>
                <Flag className="w-8 h-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search exceptions by title or description..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="investigating">Investigating</SelectItem>
                    <SelectItem value="escalated">Escalated</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exception List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {React.createElement(getTabIcon(activeTab), { className: "w-5 h-5" })}
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Exceptions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <AsyncDataContainer
              isLoading={isLoading}
              isEmpty={exceptions.length === 0}
              error={error ? toAppError(error) : null}
              skeletonType="list"
              skeletonCount={3}
              emptyState={{
                icon: AlertTriangle,
                title: "No Exceptions",
                description: "No exceptions match your current filters",
                variant: "default" as const,
              }}
            >
              <div className="divide-y divide-gray-200">
                {exceptions.map((exception) => (
                  <div
                    key={exception.id}
                    className="p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => handleExceptionClick(exception)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-foreground truncate">{exception.title}</h3>
                          <Badge className={`text-xs ${getPriorityColor(exception.priority)}`}>
                            {exception.priority.toUpperCase()}
                          </Badge>
                          <Badge className={`text-xs ${getStatusColor(exception.status)}`}>
                            {getStatusIcon(exception.status)}
                            <span className="ml-1 capitalize">{exception.status.replace('-', ' ')}</span>
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{exception.description}</p>

                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {exception.createdAt}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {exception.assignedTo}
                          </span>
                          {(exception as any).location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {(exception as any).location}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {exception.impact}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        {exception.escalationLevel > 1 && (
                          <Badge variant="destructive" className="text-xs">
                            Level {exception.escalationLevel}
                          </Badge>
                        )}
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AsyncDataContainer>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Exception Detail View
  const renderExceptionDetail = () => {
    if (!selectedException) return null;

    const steps = (resolutionSteps as Record<string, { id: number; title: string; status: string; assignee: string }[]>)[selectedException.id] || [];
    const completedSteps = steps.filter((step: { id: number; title: string; status: string; assignee: string }) => step.status === "completed").length;
    const progressPercentage = steps.length > 0 ? (completedSteps / steps.length) * 100 : 0;

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackToList}
                className="h-8 w-8 p-0"
              >
                ← 
              </Button>
              <h2 className="text-xl font-semibold text-foreground">{selectedException.title}</h2>
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <Badge className={`text-xs ${getPriorityColor(selectedException.priority)}`}>
                {selectedException.priority.toUpperCase()}
              </Badge>
              <Badge className={`text-xs ${getStatusColor(selectedException.status)}`}>
                {getStatusIcon(selectedException.status)}
                <span className="ml-1 capitalize">{selectedException.status.replace('-', ' ')}</span>
              </Badge>
              {selectedException.escalationLevel > 1 && (
                <Badge variant="destructive" className="text-xs">
                  Escalation Level {selectedException.escalationLevel}
                </Badge>
              )}
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowAssignDialog(true)}>
              <UserCheck className="w-4 h-4 mr-2" />
              Reassign
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowEscalateDialog(true)}>
              <AlertTriangle className="w-4 h-4 mr-2" />
              Escalate
            </Button>
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              onClick={handleResolveException}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <CheckCircle className="w-4 h-4 mr-2" />
              )}
              Mark Resolved
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Exception Details */}
            <Card>
              <CardHeader>
                <CardTitle>Exception Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                  <p className="text-sm text-foreground mt-1">{selectedException.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Exception ID</Label>
                    <p className="text-sm font-mono text-foreground mt-1">{selectedException.id}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Category</Label>
                    <p className="text-sm text-foreground mt-1">{selectedException.category}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Impact</Label>
                    <p className="text-sm text-foreground mt-1">{selectedException.impact}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Estimated Resolution</Label>
                    <p className="text-sm text-foreground mt-1">{selectedException.estimatedResolution}</p>
                  </div>
                </div>
                
                {selectedException.location && (
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Location</Label>
                    <p className="text-sm text-foreground mt-1">{selectedException.location}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Resolution Steps */}
            {steps.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Resolution Progress
                    <span className="text-sm font-normal text-muted-foreground">
                      {completedSteps}/{steps.length} steps completed
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Progress value={progressPercentage} className="w-full" />
                    
                    <div className="space-y-3">
                      {steps.map((step: { id: number; title: string; status: string; assignee: string }, index: number) => (
                        <div key={step.id} className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                            step.status === "completed" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                            step.status === "in-progress" ? "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" :
                            "bg-muted text-muted-foreground"
                          }`}>
                            {step.status === "completed" ? (
                              <CheckCircle className="w-3 h-3" />
                            ) : step.status === "in-progress" ? (
                              <PlayCircle className="w-3 h-3" />
                            ) : (
                              index + 1
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">{step.title}</p>
                            <p className="text-xs text-muted-foreground">Assigned to: {step.assignee}</p>
                          </div>
                          <Badge className={`text-xs ${
                            step.status === "completed" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                            step.status === "in-progress" ? "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" :
                            "bg-muted text-muted-foreground"
                          }`}>
                            {step.status.replace('-', ' ')}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <CardTitle>Comments & Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Add Comment */}
                  <div className="flex gap-3">
                    <Textarea
                      placeholder="Add a comment or update..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="flex-1"
                      rows={3}
                    />
                    <Button 
                      onClick={handleAddComment}
                      disabled={!newComment.trim() || isLoading}
                      className="self-end"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  
                  <Separator />
                  
                  {/* Existing Comments */}
                  <div className="space-y-3">
                    {selectedException.comments?.map((comment: ExceptionComment) => (
                      <div key={comment.id} className="flex gap-3">
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-foreground">{comment.author}</span>
                            <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{comment.text}</p>
                        </div>
                      </div>
                    )) || (
                      <p className="text-sm text-muted-foreground text-center py-4">No comments yet</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Assignment Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Assignment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Assigned To</Label>
                  <p className="text-sm text-foreground mt-1">{selectedException.assignedTo}</p>
                </div>
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Reported By</Label>
                  <p className="text-sm text-foreground mt-1">{selectedException.reportedBy}</p>
                </div>
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Created</Label>
                  <p className="text-sm text-foreground mt-1">{selectedException.createdAt}</p>
                </div>
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Last Update</Label>
                  <p className="text-sm text-foreground mt-1">{selectedException.lastUpdate}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Reporter
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Camera className="w-4 h-4 mr-2" />
                  Add Photo/Video
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Update
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <History className="w-4 h-4 mr-2" />
                  View History
                </Button>
              </CardContent>
            </Card>

            {/* Related Information */}
            {(selectedException.orderNumber || selectedException.affectedDevices) && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Related Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedException.orderNumber && (
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Order Number</Label>
                      <p className="text-sm font-mono text-foreground mt-1">{selectedException.orderNumber}</p>
                    </div>
                  )}
                  {selectedException.merchant && (
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Merchant</Label>
                      <p className="text-sm text-foreground mt-1">{selectedException.merchant}</p>
                    </div>
                  )}
                  {selectedException.affectedDevices && (
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Affected Devices</Label>
                      <p className="text-sm text-foreground mt-1">{selectedException.affectedDevices}</p>
                    </div>
                  )}
                  {selectedException.totalValue && (
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Total Value</Label>
                      <p className="text-sm text-foreground mt-1">{selectedException.totalValue}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Assignment Dialog */}
        {showAssignDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-card rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-4">Reassign Exception</h3>
              <div className="space-y-4">
                <div>
                  <Label>Assign To</Label>
                  <Select value={assigneeSelection} onValueChange={setAssigneeSelection}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team member" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Tech Support Team">Tech Support Team</SelectItem>
                      <SelectItem value="Inventory Team">Inventory Team</SelectItem>
                      <SelectItem value="Order Management Team">Order Management Team</SelectItem>
                      <SelectItem value="Database Admin Team">Database Admin Team</SelectItem>
                      <SelectItem value="Mike Chen">Mike Chen</SelectItem>
                      <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
                      <SelectItem value="Lisa Wang">Lisa Wang</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowAssignDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAssignException}
                  disabled={!assigneeSelection || isLoading}
                  className="flex-1"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  Assign
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Escalation Dialog */}
        {showEscalateDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-card rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-4">Escalate Exception</h3>
              <p className="text-sm text-muted-foreground mb-4">
                This will escalate the exception to the next level and change priority to critical.
              </p>
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Escalating will immediately notify senior management and may trigger additional protocols.
                </AlertDescription>
              </Alert>
              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowEscalateDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleEscalateException}
                  disabled={isLoading}
                  className="flex-1"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  Escalate
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="text-xl font-semibold text-foreground">Exception Resolution</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {viewMode === "list" ? "Manage and resolve critical issues" : selectedException?.title}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">

            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Tabs - Only show in list view */}
        {viewMode === "list" && (
          <div className="mt-4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full max-w-2xl grid-cols-4">
                <TabsTrigger value="hardware" className="flex items-center gap-2">
                  <Monitor className="w-4 h-4" />
                  Hardware
                </TabsTrigger>
                <TabsTrigger value="order" className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Order
                </TabsTrigger>
                <TabsTrigger value="system" className="flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  System
                </TabsTrigger>
                <TabsTrigger value="inventory" className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Inventory
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {viewMode === "list" ? renderExceptionList() : renderExceptionDetail()}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
