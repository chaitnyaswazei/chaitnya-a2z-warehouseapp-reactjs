import React, { useState, useCallback, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { Textarea } from "../../ui/textarea";
import { SLAConfigurationFlow } from "../config/SLAConfigurationFlow";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  X, 
  Target, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  BarChart3, 
  Calendar, 
  Filter, 
  RefreshCw, 
  Download, 
  User, 
  Package, 
  Zap,
  Users,
  MapPin,
  Activity,
  Monitor,
  Shield,
  Bell,
  MessageSquare,
  Phone,
  Mail,
  ExternalLink,
  Copy,
  Share2,
  FileText,
  Upload,
  Loader2,
  Search,
  ArrowRight,
  Settings,
  Eye,
  PlusCircle,
  Edit,
  Trash2,
  MoreHorizontal,
  LineChart,
  PieChart,
  Globe,
  Building,
  Truck,
  DollarSign,
  Calculator,
  TimerIcon,
  Gauge,
  Compass,
  Flag,
  Info,
  XCircle,
  PlayCircle,
  PauseCircle,
  StopCircle,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Layers,
  Database,
  Network,
  Server
} from "lucide-react";
import { UserRole } from "../../../App";

interface SLAComplianceFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface SLAMetric {
  id: string;
  category: "picking" | "packing" | "dispatch" | "delivery" | "returns";
  name: string;
  target: number;
  current: number;
  trend: "up" | "down" | "stable";
  timeframe: string;
  status: "exceeding" | "meeting" | "at_risk" | "missing" | "critical";
  breaches: number;
  description: string;
  priority: "low" | "medium" | "high";
  owner: string;
  escalationLevel: number;
  lastBreach: string;
  nextReview: string;
  automatedActions: boolean;
  costImpact: number;
  merchantImpact: "low" | "medium" | "high";
  businessImpact: "low" | "medium" | "high";
  remedyPlan?: string;
  stakeholders: string[];
}

const mockSLAMetrics: SLAMetric[] = [
  {
    id: "SLA-001",
    category: "picking",
    name: "Order Picking SLA",
    target: 30, // 30 minutes
    current: 94.2,
    trend: "up",
    timeframe: "Last 7 days",
    status: "exceeding",
    breaches: 3,
    description: "Complete order picking within 30 minutes of task assignment",
    priority: "high",
    owner: "Warehouse Staff",
    escalationLevel: 0,
    lastBreach: "2024-01-10T14:30:00Z",
    nextReview: "2024-01-20T09:00:00Z",
    automatedActions: true,
    costImpact: 1200,
    merchantImpact: "high",
    businessImpact: "high",
    stakeholders: ["Warehouse Team", "Operations Manager"]
  },
  {
    id: "SLA-002",
    category: "packing",
    name: "Order Packing SLA",
    target: 20, // 20 minutes
    current: 97.8,
    trend: "stable",
    timeframe: "Last 7 days",
    status: "exceeding",
    breaches: 1,
    description: "Complete order packing within 20 minutes of receiving picked items",
    priority: "high",
    owner: "Packing Team",
    escalationLevel: 0,
    lastBreach: "2024-01-12T16:45:00Z",
    nextReview: "2024-01-18T10:00:00Z",
    automatedActions: true,
    costImpact: 800,
    merchantImpact: "medium",
    businessImpact: "high",
    stakeholders: ["Packing Team", "Quality Control"]
  },
  {
    id: "SLA-003",
    category: "dispatch",
    name: "Dispatch Processing SLA",
    target: 45, // 45 minutes
    current: 89.6,
    trend: "down",
    timeframe: "Last 14 days",
    status: "at_risk",
    breaches: 12,
    description: "Process and dispatch orders within 45 minutes of completion",
    priority: "high",
    owner: "Dispatch Team",
    escalationLevel: 1,
    lastBreach: "2024-01-14T18:30:00Z",
    nextReview: "2024-01-16T14:00:00Z",
    automatedActions: true,
    costImpact: 2500,
    merchantImpact: "high",
    businessImpact: "high",
    remedyPlan: "Optimize dispatch workflows and increase staffing during peak hours",
    stakeholders: ["Dispatch Team", "Logistics Manager", "Operations"]
  },
  {
    id: "SLA-004",
    category: "delivery",
    name: "Delivery Completion SLA",
    target: 480, // 8 hours
    current: 92.4,
    trend: "stable",
    timeframe: "Last 30 days",
    status: "meeting",
    breaches: 8,
    description: "Complete delivery within 8 hours of dispatch during business hours",
    priority: "high",
    owner: "Delivery Team",
    escalationLevel: 0,
    lastBreach: "2024-01-11T15:20:00Z",
    nextReview: "2024-01-21T11:00:00Z",
    automatedActions: false,
    costImpact: 3000,
    merchantImpact: "high",
    businessImpact: "medium",
    stakeholders: ["Delivery Team", "Merchant Service", "Logistics"]
  },
  {
    id: "SLA-005",
    category: "returns",
    name: "Returns Processing SLA",
    target: 240, // 4 hours
    current: 85.7,
    trend: "down",
    timeframe: "Last 30 days",
    status: "missing",
    breaches: 18,
    description: "Process returned items within 4 hours of receipt",
    priority: "medium",
    owner: "Returns Team",
    escalationLevel: 2,
    lastBreach: "2024-01-15T13:45:00Z",
    nextReview: "2024-01-17T09:00:00Z",
    automatedActions: false,
    costImpact: 1800,
    merchantImpact: "medium",
    businessImpact: "medium",
    remedyPlan: "Streamline returns inspection process and add dedicated staff",
    stakeholders: ["Returns Team", "Quality Control", "Merchant Service"]
  }
];

export function SLAComplianceFlow({ onBack, onClose, currentRole }: SLAComplianceFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedMetric, setSelectedMetric] = useState<SLAMetric | null>(null);
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showPredictions, setShowPredictions] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  
  // SLA Configuration states
  const [showSLAConfiguration, setShowSLAConfiguration] = useState(false);
  const [selectedSLARule, setSelectedSLARule] = useState<any>(null);

  // Calculate comprehensive statistics
  const overallStats = {
    totalSLAs: mockSLAMetrics.length,
    meetingSLAs: mockSLAMetrics.filter(m => m.status === "meeting" || m.status === "exceeding").length,
    atRiskSLAs: mockSLAMetrics.filter(m => m.status === "at_risk").length,
    missingSLAs: mockSLAMetrics.filter(m => m.status === "missing" || m.status === "critical").length,
    totalBreaches: mockSLAMetrics.reduce((sum, m) => sum + m.breaches, 0),
    avgCompliance: Math.round(mockSLAMetrics.reduce((sum, m) => sum + m.current, 0) / mockSLAMetrics.length * 10) / 10,
    totalCostImpact: mockSLAMetrics.reduce((sum, m) => sum + m.costImpact, 0),
    // criticalSLAs removed - using high priority
    escalatedSLAs: mockSLAMetrics.filter(m => m.escalationLevel > 0).length,
    automatedSLAs: mockSLAMetrics.filter(m => m.automatedActions).length,
    openViolations: 2, // Simplified for this demo
    highRiskPredictions: 2 // Simplified for this demo
  };

  const handleRefreshData = useCallback(async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  }, []);

  const handleMetricClick = useCallback((metric: SLAMetric) => {
    setSelectedMetric(metric);
  }, []);

  // SLA Configuration handlers
  const handleCreateNewSLA = () => {
    setSelectedSLARule(null);
    setShowSLAConfiguration(true);
  };

  const handleEditSLA = (metric: SLAMetric) => {
    // Convert SLAMetric to compatible format for SLAConfigurationFlow
    const slaRule = {
      id: metric.id,
      name: metric.name,
      category: metric.category as any,
      threshold: Math.round(metric.target), // Convert percentage to minutes for approximation
      escalationLevels: {
        level1: Math.round(metric.target * 0.2),
        level2: Math.round(metric.target * 0.6),
        level3: metric.target
      },
      autoAssignTimeout: Math.round(metric.target * 1.2),
      status: metric.status === "exceeding" || metric.status === "meeting" ? "active" : "paused",
      compliance: metric.current
    };
    setSelectedSLARule(slaRule);
    setShowSLAConfiguration(true);
  };

  const handleSLAConfigurationComplete = () => {
    setShowSLAConfiguration(false);
    setSelectedSLARule(null);
  };

  const handleSLAConfigurationCancel = () => {
    setShowSLAConfiguration(false);
    setSelectedSLARule(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "exceeding": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      case "meeting": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800";
      case "at_risk": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "missing": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "picking": return <Package className="w-4 h-4" />;
      case "packing": return <CheckCircle className="w-4 h-4" />;
      case "dispatch": return <Truck className="w-4 h-4" />;
      case "delivery": return <Building className="w-4 h-4" />;
      case "returns": return <RotateCcw className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-3 h-3 text-green-500" />;
      case "down": return <TrendingDown className="w-3 h-3 text-red-500" />;
      case "stable": return <div className="w-3 h-3 bg-gray-400 rounded-full" />;
      default: return <div className="w-3 h-3 bg-gray-400 rounded-full" />;
    }
  };

  const filteredMetrics = mockSLAMetrics.filter(metric => {
    const matchesSearch = searchTerm === "" || 
      metric.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      metric.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      metric.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || metric.category === filterCategory;
    const matchesStatus = filterStatus === "all" || metric.status === filterStatus;
    const matchesPriority = filterPriority === "all" || metric.priority === filterPriority;
    
    return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
  });

  // Overview Tab
  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Executive Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overall Compliance</p>
                <p className="text-2xl font-bold text-foreground">{overallStats.avgCompliance}%</p>
                <p className="text-xs text-green-600">Target: 95%</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">SLAs at Risk</p>
                <p className="text-2xl font-bold text-foreground">{overallStats.atRiskSLAs + overallStats.missingSLAs}</p>
                <p className="text-xs text-red-600">Immediate attention required</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cost Impact</p>
                <p className="text-2xl font-bold text-foreground">${(overallStats.totalCostImpact / 1000).toFixed(1)}K</p>
                <p className="text-xs text-orange-600">Last 30 days</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Violations</p>
                <p className="text-2xl font-bold text-foreground">{overallStats.openViolations}</p>
                <p className="text-xs text-purple-600">Under investigation</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <XCircle className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              SLA Performance by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["picking", "packing", "dispatch", "delivery", "returns"].map((category) => {
                const categoryMetrics = mockSLAMetrics.filter(m => m.category === category);
                const avgPerformance = categoryMetrics.length > 0 
                  ? Math.round(categoryMetrics.reduce((sum, m) => sum + m.current, 0) / categoryMetrics.length)
                  : 0;
                
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(category)}
                        <span className="capitalize">{category}</span>
                      </div>
                      <span className="font-medium">{avgPerformance}%</span>
                    </div>
                    <Progress value={avgPerformance} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              SLA Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { status: "exceeding", count: mockSLAMetrics.filter(m => m.status === "exceeding").length, color: "bg-transparent dark:bg-green-950/200" },
                { status: "meeting", count: mockSLAMetrics.filter(m => m.status === "meeting").length, color: "bg-transparent dark:bg-blue-950/200" },
                { status: "at_risk", count: mockSLAMetrics.filter(m => m.status === "at_risk").length, color: "bg-transparent dark:bg-yellow-950/200" },
                { status: "missing", count: mockSLAMetrics.filter(m => m.status === "missing").length, color: "bg-transparent dark:bg-red-950/200" },
                { status: "critical", count: mockSLAMetrics.filter(m => m.status === "critical").length, color: "bg-transparent dark:bg-purple-950/200" }
              ].map(({ status, count, color }) => (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${color}`}></div>
                    <span className="capitalize text-sm">{status.replace('_', ' ')}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">{count}</span>
                    <span className="text-xs text-muted-foreground ml-1">
                      ({Math.round((count / mockSLAMetrics.length) * 100)}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Priority SLAs */}
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flag className="w-5 h-5" />
            Priority SLAs Requiring Attention
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockSLAMetrics
              .filter(m => m.status === "at_risk" || m.status === "missing" || m.status === "critical")
              .sort((a, b) => {
                const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
              })
              .slice(0, 5)
              .map((metric) => (
                <div 
                  key={metric.id} 
                  className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted cursor-pointer transition-colors"
                  onClick={() => handleMetricClick(metric)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      {getCategoryIcon(metric.category)}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{metric.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={`text-xs ${getStatusColor(metric.status)}`}>
                          {metric.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <Badge className={`text-xs ${getPriorityColor(metric.priority)}`}>
                          {metric.priority.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">{metric.current}%</p>
                    <p className="text-xs text-muted-foreground">Threshold: {metric.target} min</p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // SLA Management Tab
  const renderSLAManagementTab = () => (
    <div className="space-y-6">
      {/* Create SLA Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">SLA Rules Management</h3>
          <p className="text-sm text-muted-foreground">Create and edit service level agreement rules</p>
        </div>
        <Button 
          onClick={handleCreateNewSLA}
          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:from-[#4B36BF] hover:to-[#568EF5]"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          Create New SLA
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="border border-border/60 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-4 flex-1 w-full">
              <div className="flex-1">
                <Input
                  placeholder="Search SLA rules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="picking">Picking</SelectItem>
                  <SelectItem value="packing">Packing</SelectItem>
                  <SelectItem value="dispatch">Dispatch</SelectItem>
                  <SelectItem value="delivery">Delivery</SelectItem>
                  <SelectItem value="returns">Returns</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SLA Rules List */}
      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={filteredMetrics.length === 0}
        error={error ? toAppError(error) : null}
        skeletonType="list"
        skeletonCount={3}
        emptyState={{
          icon: Target,
          title: "No SLA metrics found",
          description: searchTerm || filterCategory !== 'all' || filterStatus !== 'all' || filterPriority !== 'all'
            ? "Try adjusting your filters"
            : "No SLA metrics configured",
          variant: "default" as const,
        }}
      >
        <div className="grid grid-cols-1 gap-4">
          {filteredMetrics.map((metric) => (
          <Card key={metric.id} className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                    {getCategoryIcon(metric.category)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{metric.name}</h4>
                    <p className="text-sm text-muted-foreground">{metric.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getCategoryIcon(metric.category) ? "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" : ""}>
                    {metric.category}
                  </Badge>
                  <Badge className={getStatusColor(metric.status)}>
                    {metric.status}
                  </Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEditSLA(metric)}
                    className="ml-2"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Threshold</p>
                  <p className="font-medium">{metric.target} minutes</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Compliance Rate</p>
                  <p className="font-medium">{metric.current}%</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Trend</p>
                  <div className="flex items-center gap-1">
                    {getTrendIcon(metric.trend)}
                    <span className="font-medium capitalize">{metric.trend}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      </AsyncDataContainer>
    </div>
  );

  // If SLA Configuration is open, show it instead of the main tabs
  if (showSLAConfiguration) {
    return (
      <div className="h-full">
        <SLAConfigurationFlow
          open={showSLAConfiguration}
          onClose={() => {
            handleSLAConfigurationCancel();
          }}
          rule={selectedSLARule}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full grid-cols-2 h-12">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="sla-management" className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                SLA Management
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-y-auto">
            <TabsContent value="overview" className="p-6 m-0">
              {renderOverviewTab()}
            </TabsContent>
            <TabsContent value="sla-management" className="p-6 m-0">
              {renderSLAManagementTab()}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
