import { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  Eye, 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle, 
  TrendingUp, 
  BarChart3, 
  Timer, 
  Target, 
  UserCheck, 
  Settings, 
  Download, 
  CheckCircle, 
  User, 
  Package, 
  MapPin, 
  Clock, 
  Star,
  Monitor,
  Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import { UnifiedDialog } from "../ui/unified-dialog";
import { ScrollArea } from "../ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { UserRole } from "../../App";
import { PicklistPauseFlow } from "../flows/task/PicklistPauseFlow";
import { PicklistContinueFlow } from "../flows/task/PicklistContinueFlow";
import { PicklistReassignTasksFlow } from "../flows/task/PicklistReassignTasksFlow";
import { PicklistTeamReportFlow } from "../flows/support/PicklistTeamReportFlow";
import { PicklistPriorityOverrideFlow } from "../flows/task/PicklistPriorityOverrideFlow";
import { ViewCompletedPicklistDetailsFlow } from "../flows/support/ViewCompletedPicklistDetailsFlow";
import { PicklistSystemConfigFlow } from "../flows/config/PicklistSystemConfigFlow";
import { PicklistExportAnalyticsFlow } from "../flows/analytics/PicklistExportAnalyticsFlow";
import { PicklistOptimizeRoutesFlow } from "../flows/task/PicklistOptimizeRoutesFlow";
import { MonitorPicklistFlow } from "../flows/support/MonitorPicklistFlow";
import { ConfigurePicklistFlow } from "../flows/config/ConfigurePicklistFlow";
import { PicklistDetailsFlow } from "../flows/task/PicklistDetailsFlow";
import { ViewMyTasksFlow } from "../flows/task/ViewMyTasksFlow";
import { PicklistDialogs } from "./components/PicklistDialogs";
import { pickListsData, generateDataInitial } from "./constants/picklistsData";
import {
  getStatusColor,
  getStatusIcon,
  getPriorityColor,
  getCompletionPercentage,
  getPageTitle,
  getPageDescription,
  getStatsForRole,
  shouldShowPicklist
} from "./utils/picklistsUtils";
import { AsyncDataContainer } from "../ui/async-data-container";

// Picklist Type Definitions
type PicklistStatus = "pending" | "in-progress" | "completed" | "paused";
type PicklistPriority = "low" | "medium" | "high";
type PickingType = "Standard" | "Bulk" | "Express";
type ItemStatus = "pending" | "in-progress" | "picked";
type RouteStatus = "pending" | "active" | "completed";
type QualityCheckStatus = "passed" | "failed" | "pending";

interface QualityIssue {
  item: string;
  issue: string;
  resolution: string;
  reportedAt: string;
}

interface QualityMetrics {
  visualInspection: number;
  barcodeAccuracy: number;
  locationAccuracy: number;
  overallRating: number;
  issuesReported: QualityIssue[];
}

interface PerformanceMetrics {
  totalPickTime: string;
  averagePickTime: string;
  travelTime: string;
  qualityChecks: number;
  errorsFound: number;
  slaCompliance: boolean;
  bonusEarned: number;
}

interface RouteLocation {
  location: string;
  item: string;
  status: RouteStatus;
  timeSpent?: string;
  distance?: string;
}

interface PicklistItem {
  sku: string;
  name: string;
  quantity: number;
  picked: number;
  location: string;
  status: ItemStatus;
  pickedAt?: string;
  verifiedBy?: string;
  qualityCheck?: QualityCheckStatus;
}

interface Picklist {
  id: string;
  orderNumber: string;
  merchant: string;
  assignedTo: string;
  items: number;
  completed: number;
  priority: PicklistPriority;
  status: PicklistStatus;
  created: string;
  estimatedTime: string;
  timeElapsed: string;
  zone: string;
  dueTime: string;
  pickingType: PickingType;
  itemsList: PicklistItem[];
  route: RouteLocation[];
  completedAt?: string;
  accuracy?: number;
  qualityScore?: number;
  efficiency?: number;
  performanceMetrics?: PerformanceMetrics;
  qualityMetrics?: QualityMetrics;
}

interface GeneratePicklistData {
  orderNumber: string;
  priority: PicklistPriority;
  zone: string;
  estimatedTime: string;
  items: unknown[];
}

interface PicklistsPageProps {
  currentRole: UserRole;
}

export function PicklistsPage({ currentRole }: PicklistsPageProps) {
  const [pageIsLoading, setPageIsLoading] = useState(true);
  const [pageError, setPageError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setPageIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [zoneFilter, setZoneFilter] = useState("all");
  const [selectedPicklist, setSelectedPicklist] = useState<Picklist | null>(null);
  const [showPicklistDetails, setShowPicklistDetails] = useState(false);
  const [showStartPicking, setShowStartPicking] = useState(false);
  const [showReassignDialog, setShowReassignDialog] = useState(false);
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [showConfigDialog, setShowConfigDialog] = useState(false);
  const [showScanningInterface, setShowScanningInterface] = useState(false);
  const [showPauseFlow, setShowPauseFlow] = useState(false);
  const [showContinueFlow, setShowContinueFlow] = useState(false);
  const [showReassignTasksFlow, setShowReassignTasksFlow] = useState(false);
  const [showTeamReportFlow, setShowTeamReportFlow] = useState(false);
  const [showPriorityOverrideFlow, setShowPriorityOverrideFlow] = useState(false);
  const [showSystemConfigFlow, setShowSystemConfigFlow] = useState(false);
  const [showExportAnalyticsFlow, setShowExportAnalyticsFlow] = useState(false);
  const [showOptimizeRoutesFlow, setShowOptimizeRoutesFlow] = useState(false);
  const [showCompletedPicklistDetails, setShowCompletedPicklistDetails] = useState(false);
  const [showMonitorPicklistFlow, setShowMonitorPicklistFlow] = useState(false);
  const [showConfigurePicklistFlow, setShowConfigurePicklistFlow] = useState(false);
  const [showPicklistDetailsFlow, setShowPicklistDetailsFlow] = useState(false);
  const [showViewMyTasksFlow, setShowViewMyTasksFlow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generateData, setGenerateData] = useState<GeneratePicklistData>(generateDataInitial as GeneratePicklistData);

  const pickLists = pickListsData;

  // Event Handlers
  const handleViewMyTasks = () => {
    setShowViewMyTasksFlow(true);
  };

  const handleAssignTasks = () => setShowReassignDialog(true);
  const handleGeneratePicklist = () => setShowGenerateDialog(true);
  const handleReassignTasks = () => setShowReassignTasksFlow(true);
  const handleTeamReport = () => setShowTeamReportFlow(true);
  const handlePriorityOverride = () => setShowPriorityOverrideFlow(true);
  const handleSystemConfig = () => setShowSystemConfigFlow(true);
  const handleExportAnalytics = () => setShowExportAnalyticsFlow(true);
  const handleOptimizeRoutes = () => setShowOptimizeRoutesFlow(true);

  const handleStartPicking = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowStartPicking(true);
  };

  const handleContinuePicking = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowContinueFlow(true);
  };

  const handlePausePicking = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowPauseFlow(true);
  };

  const handleReassignPicklist = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowReassignDialog(true);
  };

  const handleMonitorPicklist = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowMonitorPicklistFlow(true);
  };

  const handleConfigurePicklist = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowConfigurePicklistFlow(true);
  };

  const handleViewDetails = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowPicklistDetailsFlow(true);
  };

  const handleViewCompletedDetails = (picklist: Picklist) => {
    setSelectedPicklist(picklist);
    setShowCompletedPicklistDetails(true);
  };

  // Handle actions from ViewMyTasksFlow
  const handleStartTaskFromFlow = (task: Picklist) => {
    setSelectedPicklist(task);
    setShowViewMyTasksFlow(false);
    setShowStartPicking(true);
  };

  const handleContinueTaskFromFlow = (task: Picklist) => {
    setSelectedPicklist(task);
    setShowViewMyTasksFlow(false);
    setShowContinueFlow(true);
  };

  const handlePauseTaskFromFlow = (task: Picklist) => {
    setSelectedPicklist(task);
    setShowViewMyTasksFlow(false);
    setShowPauseFlow(true);
  };

  const handleViewDetailsFromFlow = (task: Picklist) => {
    setSelectedPicklist(task);
    setShowViewMyTasksFlow(false);
    setShowCompletedPicklistDetails(true);
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const getActionButtons = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return (
          <Button variant="outline" size="sm" onClick={handleViewMyTasks}>
            <Eye className="w-4 h-4 mr-2" />
            View My Tasks
          </Button>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">

            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" onClick={handleGeneratePicklist}>
              <Plus className="w-4 h-4 mr-2" />
              Generate Picklist
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" onClick={handleGeneratePicklist}>
            <Plus className="w-4 h-4 mr-2" />
            Generate Picklist
          </Button>
        );
      default:
        return (
          <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" onClick={handleGeneratePicklist}>
            <Plus className="w-4 h-4 mr-2" />
            Generate Picklist
          </Button>
        );
    }
  };

  const getPicklistActions = (picklist: Picklist) => {
    switch (currentRole) {
      case "fulfillment-staff":
        if (picklist.assignedTo !== "John Smith") {
          return (
            <Button variant="outline" size="sm" disabled>
              Not Assigned
            </Button>
          );
        }
        if (picklist.status === "in-progress") {
          return (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handlePausePicking(picklist)}>
                <Pause className="w-4 h-4 mr-1" />
                Pause
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" onClick={() => handleContinuePicking(picklist)}>
                Continue
              </Button>
            </div>
          );
        }
        if (picklist.status === "pending") {
          return (
            <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white" onClick={() => handleStartPicking(picklist)}>
              <Play className="w-4 h-4 mr-1" />
              Start
            </Button>
          );
        }
        return (
          <Button variant="outline" size="sm" onClick={() => handleViewDetails(picklist)}>
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleReassignPicklist(picklist)}>
              <UserCheck className="w-4 h-4 mr-1" />
              Reassign
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleMonitorPicklist(picklist)}>
              <Monitor className="w-4 h-4 mr-1" />
              Monitor
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleConfigurePicklist(picklist)}>
              <Settings className="w-4 h-4 mr-1" />
              Configure
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleViewDetails(picklist)}>
              <Eye className="w-4 h-4 mr-1" />
              Details
            </Button>
          </div>
        );
      default:
        return (
          <Button variant="outline" size="sm" onClick={() => handleViewDetails(picklist)}>
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
        );
    }
  };

  const filteredPicklists = pickLists.filter(picklist => 
    shouldShowPicklist(picklist, currentRole, searchTerm, statusFilter, priorityFilter, zoneFilter)
  );
  const activePicklists = filteredPicklists.filter(pl => pl.status === "in-progress" || pl.status === "pending");
  const completedPicklists = filteredPicklists.filter(pl => pl.status === "completed");
  const stats = getStatsForRole(currentRole);

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError}>
    <div className="flex-1 bg-muted/30 min-h-full w-full">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 3xl:px-16 py-4 sm:py-6 lg:py-8">
        <div className="mx-auto space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10 max-w-none xl:max-w-[1400px] 2xl:max-w-[1600px] 3xl:max-w-[1800px]">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">{getPageTitle(currentRole)}</h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">{getPageDescription(currentRole)}</p>
            </div>
          </div>
          {getActionButtons()}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border border-border/60 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Performance Overview - Only for managers and admins */}
        {currentRole !== "fulfillment-staff" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2 border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  {currentRole === "warehouse-manager" ? "Team Performance" : "System Performance"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Daily Target Progress</span>
                    <span className="font-medium">
                      {currentRole === "warehouse-manager" ? "47 of 60 completed (78%)" : "156 of 200 completed (78%)"}
                    </span>
                  </div>
                  <Progress 
                    value={78} 
                    className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                  />
                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-600">
                        {currentRole === "warehouse-manager" ? "47" : "156"}
                      </div>
                      <div className="text-xs text-muted-foreground">Completed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-blue-600">
                        {currentRole === "warehouse-manager" ? "8" : "18"}
                      </div>
                      <div className="text-xs text-muted-foreground">In Progress</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-yellow-600">
                        {currentRole === "warehouse-manager" ? "5" : "26"}
                      </div>
                      <div className="text-xs text-muted-foreground">Pending</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentRole === "warehouse-manager" ? (
                  <>
                    <Button variant="outline" className="w-full justify-start" onClick={handleReassignTasks}>
                      <UserCheck className="w-4 h-4 mr-2" />
                      Reassign Tasks
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={handleTeamReport}>
                      <Download className="w-4 h-4 mr-2" />
                      Team Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={handlePriorityOverride}>
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Priority Override
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" className="w-full justify-start" onClick={handleSystemConfig}>
                      <Settings className="w-4 h-4 mr-2" />
                      System Config
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={handleExportAnalytics}>
                      <Download className="w-4 h-4 mr-2" />
                      Export Analytics
                    </Button>
                    <Button variant="outline" className="w-full justify-start" onClick={handleOptimizeRoutes}>
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Optimize Routes
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filters and Search */}
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder={currentRole === "fulfillment-staff" ? "Search my tasks..." : "Search by picklist ID, order number, or merchant..."} 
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
                    <SelectItem value="pending">To-Do</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                
                {currentRole !== "fulfillment-staff" && (
                  <Select value={zoneFilter} onValueChange={setZoneFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Zones</SelectItem>
                      <SelectItem value="zone a">Zone A</SelectItem>
                      <SelectItem value="zone b">Zone B</SelectItem>
                      <SelectItem value="zone c">Zone C</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Picklists Tabs */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">
                  {currentRole === "fulfillment-staff" ? "My Active Tasks" : "Active Picklists"} ({activePicklists.length})
                </TabsTrigger>
                <TabsTrigger value="completed">Completed ({completedPicklists.length})</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="active" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {activePicklists.map((picklist) => (
                    <div key={picklist.id} className="p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground">{picklist.id}</span>
                              {(() => {
                                const StatusIcon = getStatusIcon(picklist.status);
                                return (
                                  <Badge className={`text-xs ${getStatusColor(picklist.status)}`}>
                                    <StatusIcon className="w-3 h-3 mr-1" />
                                    <span className="capitalize">{picklist.status === 'pending' ? 'To-Do' : picklist.status.replace('-', ' ')}</span>
                                  </Badge>
                                );
                              })()}
                              <Badge className={`text-xs ${getPriorityColor(picklist.priority)}`}>
                                {picklist.priority.toUpperCase()}
                              </Badge>
                            </div>
                            <span className="text-sm text-muted-foreground">{picklist.orderNumber} • {picklist.merchant}</span>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                              {currentRole !== "fulfillment-staff" && (
                                <span className="flex items-center gap-1">
                                  <User className="w-3 h-3" />
                                  {picklist.assignedTo}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {picklist.zone}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Due: {picklist.dueTime}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <div className="text-sm font-medium text-foreground">
                              {picklist.completed}/{picklist.items}
                            </div>
                            <div className="text-xs text-muted-foreground">Items</div>
                            <div className="w-16 mt-1">
                              <Progress 
                                value={getCompletionPercentage(picklist.completed, picklist.items)} 
                                className="h-1 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                              />
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-foreground">{picklist.timeElapsed}</div>
                            <div className="text-xs text-muted-foreground">Elapsed</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium text-foreground">{picklist.estimatedTime}</div>
                            <div className="text-xs text-muted-foreground">Estimated</div>
                          </div>
                          {getPicklistActions(picklist as Picklist)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="completed" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {completedPicklists.map((picklist) => (
                    <div key={picklist.id} className="p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground">{picklist.id}</span>
                              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Completed
                              </Badge>
                              {picklist.qualityScore && picklist.qualityScore >= 95 && (
                                <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 text-xs">
                                  <Star className="w-3 h-3 mr-1" />
                                  High Quality
                                </Badge>
                              )}
                            </div>
                            <span className="text-sm text-muted-foreground">{picklist.orderNumber} • {picklist.merchant}</span>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                              {currentRole !== "fulfillment-staff" && (
                                <span className="flex items-center gap-1">
                                  <User className="w-3 h-3" />
                                  {picklist.assignedTo}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Package className="w-3 h-3" />
                                {picklist.items} items
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {picklist.timeElapsed}
                              </span>
                              {picklist.accuracy && (
                                <span className="flex items-center gap-1">
                                  <Target className="w-3 h-3" />
                                  {picklist.accuracy}% accuracy
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <div className="text-sm font-medium text-green-600">100%</div>
                            <div className="text-xs text-muted-foreground">Complete</div>
                          </div>
                          {picklist.qualityScore && (
                            <div className="text-center">
                              <div className="text-sm font-medium text-purple-600">{picklist.qualityScore}</div>
                              <div className="text-xs text-muted-foreground">Quality</div>
                            </div>
                          )}
                          <Button variant="outline" size="sm" onClick={() => handleViewCompletedDetails(picklist as Picklist)}>
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* View My Tasks Flow */}
      <ViewMyTasksFlow
        open={showViewMyTasksFlow}
        onOpenChange={setShowViewMyTasksFlow}
        currentRole={currentRole}
        onStartTask={handleStartTaskFromFlow as any}
        onContinueTask={handleContinueTaskFromFlow as any}
        onPauseTask={handlePauseTaskFromFlow as any}
        onViewDetails={handleViewDetailsFromFlow as any}
      />

      {/* Dialogs */}
      <PicklistDialogs
        showStartPicking={showStartPicking}
        setShowStartPicking={setShowStartPicking}
        selectedPicklist={selectedPicklist}
        setShowScanningInterface={setShowScanningInterface}
        pickLists={pickLists}
        showScanningInterface={showScanningInterface}
        showGenerateDialog={showGenerateDialog}
        setShowGenerateDialog={setShowGenerateDialog}
        generateData={generateData}
        setGenerateData={setGenerateData as any}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        showReassignDialog={showReassignDialog}
        setShowReassignDialog={setShowReassignDialog}
        showConfigDialog={showConfigDialog}
        setShowConfigDialog={setShowConfigDialog}
      />

      {/* Monitor Picklist Dialog - Modern Design */}
      <UnifiedDialog
        open={showMonitorPicklistFlow}
        onOpenChange={setShowMonitorPicklistFlow}
        title={`Monitor Picklist ${selectedPicklist?.id || ''}`}
        subtitle="Real-time Monitoring"
        description={`Track real-time progress and performance for ${selectedPicklist?.orderNumber || ''} • ${selectedPicklist?.merchant || ''}`}
        size="6xl"
        hideFooter={true}
        contentPadding={false}
        badge={{
          text: selectedPicklist?.status === 'in-progress' ? "Live Monitoring" : "Active Session",
          variant: "secondary"
        }}
        lastUpdated={getCurrentTime()}
        onRefresh={() => {
          // Refresh monitoring data
          console.log("Refreshing monitoring data...");
        }}
      >
        {selectedPicklist && (
          <MonitorPicklistFlow
            onClose={() => setShowMonitorPicklistFlow(false)}
            currentRole={currentRole}
            selectedPicklist={selectedPicklist as any}
          />
        )}
      </UnifiedDialog>

      {/* Other Flow Dialogs */}
      <Dialog open={showPauseFlow} onOpenChange={setShowPauseFlow}>
        <DialogContent className="max-w-2xl">
          <DialogTitle className="sr-only">Pause Picklist</DialogTitle>
          <DialogDescription className="sr-only">
            Pause the current picklist and record reason for pausing.
          </DialogDescription>
          {selectedPicklist && (
            <PicklistPauseFlow
              onClose={() => setShowPauseFlow(false)}
              currentRole={currentRole}
              {...{selectedPicklist: selectedPicklist} as any}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showContinueFlow} onOpenChange={setShowContinueFlow}>
        <DialogContent className="max-w-2xl">
          <DialogTitle className="sr-only">Continue Picklist</DialogTitle>
          <DialogDescription className="sr-only">
            Continue working on the paused picklist session.
          </DialogDescription>
          {selectedPicklist && (
            <PicklistContinueFlow
              onClose={() => setShowContinueFlow(false)}
              currentRole={currentRole}
              {...{selectedPicklist: selectedPicklist} as any}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showReassignTasksFlow} onOpenChange={setShowReassignTasksFlow}>
        <DialogContent className="max-w-[922px] h-[70vh] max-h-[616px] flex flex-col">
          <DialogTitle className="sr-only">Reassign Tasks</DialogTitle>
          <DialogDescription className="sr-only">
            Reassign picklist tasks to different team members.
          </DialogDescription>
          <div className="flex-1 overflow-hidden">
            <PicklistReassignTasksFlow
              onClose={() => setShowReassignTasksFlow(false)}
              currentRole={currentRole}
            />
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showTeamReportFlow} onOpenChange={setShowTeamReportFlow}>
        <DialogContent className="h-[63vh] max-h-[504px] flex flex-col">
          <DialogTitle className="sr-only">Team Report</DialogTitle>
          <DialogDescription className="sr-only">
            Generate and view team performance reports.
          </DialogDescription>
          <div className="flex-1 overflow-hidden">
            <PicklistTeamReportFlow
              onClose={() => setShowTeamReportFlow(false)}
              currentRole={currentRole}
            />
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showPriorityOverrideFlow} onOpenChange={setShowPriorityOverrideFlow}>
        <DialogContent className="max-w-2xl h-[63vh] max-h-[504px] flex flex-col">
          <DialogTitle className="sr-only">Priority Override</DialogTitle>
          <DialogDescription className="sr-only">
            Override priority settings for urgent picklist items.
          </DialogDescription>
          <div className="flex-1 overflow-hidden">
            <PicklistPriorityOverrideFlow
              onBack={() => setShowPriorityOverrideFlow(false)}
              onClose={() => setShowPriorityOverrideFlow(false)}
              currentRole={currentRole}
            />
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showSystemConfigFlow} onOpenChange={setShowSystemConfigFlow}>
        <DialogContent className="max-w-4xl">
          <DialogTitle className="sr-only">System Configuration</DialogTitle>
          <DialogDescription className="sr-only">
            Configure system settings and parameters for picklist operations.
          </DialogDescription>
          <PicklistSystemConfigFlow
            onBack={() => setShowSystemConfigFlow(false)}
            onClose={() => setShowSystemConfigFlow(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showExportAnalyticsFlow} onOpenChange={setShowExportAnalyticsFlow}>
        <DialogContent className="max-w-3xl">
          <DialogTitle className="sr-only">Export Analytics</DialogTitle>
          <DialogDescription className="sr-only">
            Export picklist analytics and performance data.
          </DialogDescription>
          <PicklistExportAnalyticsFlow
            onBack={() => setShowExportAnalyticsFlow(false)}
            onClose={() => setShowExportAnalyticsFlow(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showOptimizeRoutesFlow} onOpenChange={setShowOptimizeRoutesFlow}>
        <DialogContent className="max-w-4xl">
          <DialogTitle className="sr-only">Optimize Routes</DialogTitle>
          <DialogDescription className="sr-only">
            Optimize picking routes for better efficiency.
          </DialogDescription>
          <PicklistOptimizeRoutesFlow
            onBack={() => setShowOptimizeRoutesFlow(false)}
            onClose={() => setShowOptimizeRoutesFlow(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showCompletedPicklistDetails} onOpenChange={setShowCompletedPicklistDetails}>
        <DialogContent className="max-w-4xl">
          <DialogTitle className="sr-only">Completed Picklist Details</DialogTitle>
          <DialogDescription className="sr-only">
            View detailed information about completed picklist.
          </DialogDescription>
          {selectedPicklist && (
            <ViewCompletedPicklistDetailsFlow
              onClose={() => setShowCompletedPicklistDetails(false)}
              currentRole={currentRole}
              {...{selectedPicklist: selectedPicklist} as any}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showConfigurePicklistFlow} onOpenChange={setShowConfigurePicklistFlow}>
        <DialogContent className="max-w-3xl">
          <DialogTitle className="sr-only">Configure Picklist</DialogTitle>
          <DialogDescription className="sr-only">
            Configure specific picklist settings and parameters.
          </DialogDescription>
          {selectedPicklist && (
            <ConfigurePicklistFlow
              onBack={() => setShowConfigurePicklistFlow(false)}
              onClose={() => setShowConfigurePicklistFlow(false)}
              currentRole={currentRole}
              selectedPicklist={selectedPicklist as any}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showPicklistDetailsFlow} onOpenChange={setShowPicklistDetailsFlow}>
        <DialogContent className="max-w-4xl">
          <DialogTitle className="sr-only">Picklist Details</DialogTitle>
          <DialogDescription className="sr-only">
            View detailed information about the selected picklist.
          </DialogDescription>
          {selectedPicklist && (
            <PicklistDetailsFlow
              onBack={() => setShowPicklistDetailsFlow(false)}
              onClose={() => setShowPicklistDetailsFlow(false)}
              currentRole={currentRole}
              selectedPicklist={selectedPicklist as any}
            />
          )}
        </DialogContent>
      </Dialog>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
