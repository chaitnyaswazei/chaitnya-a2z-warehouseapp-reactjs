import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Package, 
  User, 
  MapPin, 
  BarChart3, 
  TrendingUp, 
  Download, 
  Eye, 
  Star,
  Target,
  Zap,
  Calendar,
  Award,
  FileText,
  Activity,
  AlertCircle,
  CheckSquare,
  Timer,
  Route,
  Scan,
  Camera,
  RefreshCw,
  Filter,
  PieChart,
  ThumbsUp,
  Navigation,
  Share2
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Input } from "../../ui/input";
import { UserRole } from "../../../App";

interface ViewCompletedPicklistDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  picklistData?: {
    id: string;
    orderNumber: string;
    merchant: string;
    assignedTo: string;
    items: number;
    completed: number;
    priority: string;
    status: string;
    created: string;
    estimatedTime: string;
    timeElapsed: string;
    zone: string;
    dueTime: string;
    pickingType: string;
    completedAt: string;
    accuracy: number;
    qualityScore: number;
    efficiency: number;
    itemsList: Array<{
      sku: string;
      name: string;
      quantity: number;
      picked: number;
      location: string;
      status: string;
      pickedAt: string;
      verifiedBy: string;
      qualityCheck: string;
    }>;
    route: Array<{
      location: string;
      item: string;
      status: string;
      timeSpent: string;
      distance: string;
    }>;
    performanceMetrics: {
      totalPickTime: string;
      averagePickTime: string;
      travelTime: string;
      qualityChecks: number;
      errorsFound: number;
      slaCompliance: boolean;
      bonusEarned: number;
    };
    qualityMetrics: {
      visualInspection: number;
      barcodeAccuracy: number;
      locationAccuracy: number;
      overallRating: number;
      issuesReported: Array<{
        item: string;
        issue: string;
        resolution: string;
        reportedAt: string;
      }>;
    };
  };
}

export function ViewCompletedPicklistDetailsFlow({
  onBack,
  onClose,
  currentRole,
  picklistData
}: ViewCompletedPicklistDetailsFlowProps) {
  const [activeTab, setActiveTab] = useState("summary");
  const [isLoading, setIsLoading] = useState(true);
  const [exportFormat, setExportFormat] = useState("pdf");
  const [isExporting, setIsExporting] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Sample data if none provided
  const sampleData = {
    id: "PL-003",
    orderNumber: "ORD-005", 
    merchant: "Retail Express",
    assignedTo: "Mike Chen",
    items: 8,
    completed: 8,
    priority: "low",
    status: "completed",
    created: "4 hours ago",
    estimatedTime: "30 min",
    timeElapsed: "28 min",
    zone: "Zone A",
    dueTime: "Completed",
    pickingType: "Express",
    completedAt: "2024-01-15T16:30:00Z",
    accuracy: 100,
    qualityScore: 98,
    efficiency: 107,
    itemsList: [
      { 
        sku: "TAB-007", 
        name: "Tablet POS", 
        quantity: 4, 
        picked: 4, 
        location: "A-15-1", 
        status: "picked",
        pickedAt: "2024-01-15T16:15:00Z",
        verifiedBy: "Mike Chen",
        qualityCheck: "passed"
      },
      { 
        sku: "STD-008", 
        name: "Stand", 
        quantity: 4, 
        picked: 4, 
        location: "A-16-2", 
        status: "picked",
        pickedAt: "2024-01-15T16:28:00Z", 
        verifiedBy: "Mike Chen",
        qualityCheck: "passed"
      }
    ],
    route: [
      { location: "A-15-1", item: "Tablet POS", status: "completed", timeSpent: "12 min", distance: "0.2km" },
      { location: "A-16-2", item: "Stand", status: "completed", timeSpent: "14 min", distance: "0.15km" }
    ],
    performanceMetrics: {
      totalPickTime: "26 min",
      averagePickTime: "3.25 min/item",
      travelTime: "2 min",
      qualityChecks: 8,
      errorsFound: 0,
      slaCompliance: true,
      bonusEarned: 15
    },
    qualityMetrics: {
      visualInspection: 100,
      barcodeAccuracy: 100,
      locationAccuracy: 96,
      overallRating: 98,
      issuesReported: []
    }
  };

  const data = picklistData || sampleData;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "passed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "failed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400"; 
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getPerformanceRating = (score: number) => {
    if (score >= 95) return { label: "Excellent", color: "text-green-600", icon: Award };
    if (score >= 85) return { label: "Good", color: "text-blue-600", icon: ThumbsUp };
    if (score >= 75) return { label: "Average", color: "text-yellow-600", icon: Target };
    return { label: "Below Average", color: "text-red-600", icon: AlertCircle };
  };

  const handleExport = async () => {
    setIsExporting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate export logic
    const exportData = {
      picklist: data,
      exportedAt: new Date().toISOString(),
      exportedBy: currentRole,
      format: exportFormat
    };
    
    console.log("Exporting completed picklist data:", exportData);
    setIsExporting(false);
  };

  const getActionButtons = () => {
    const baseButtons = [
      <Button
        key="export"
        variant="outline"
        onClick={handleExport}
        disabled={isExporting}
        className="flex-1"
      >
        {isExporting ? (
          <>
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            Exporting...
          </>
        ) : (
          <>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </>
        )}
      </Button>
    ];

    switch (currentRole) {
      case "fulfillment-staff":
        return baseButtons;
      case "warehouse-manager":
        return [
          ...baseButtons,
          <Button
            key="share"
            variant="outline"
            className="flex-1"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Report
          </Button>
        ];
      case "super-admin":
        return [
          ...baseButtons,
          <Button
            key="analyze"
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Advanced Analytics
          </Button>
        ];
      default:
        return baseButtons;
    }
  };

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
                Completed Picklist Details
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {data.id} • {data.orderNumber} • {data.merchant}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
              <CheckCircle className="w-3 h-3 mr-1" />
              Completed
            </Badge>
            <Badge className={`${getPriorityColor(data.priority)} text-xs`}>
              {data.priority.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="quality">Quality</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
              </TabsList>

              <TabsContent value="summary" className="space-y-6">
                {/* Completion Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      Completion Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{data.completed}</div>
                        <div className="text-sm text-muted-foreground">Items Picked</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{data.accuracy}%</div>
                        <div className="text-sm text-muted-foreground">Accuracy</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{data.efficiency}%</div>
                        <div className="text-sm text-muted-foreground">Efficiency</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">{data.qualityScore}</div>
                        <div className="text-sm text-muted-foreground">Quality Score</div>
                      </div>
                    </div>
                    
                    <Separator className="my-4" />
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <Label className="text-muted-foreground">Completed At</Label>
                        <p className="font-medium">{formatDateTime(data.completedAt)}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Total Time</Label>
                        <p className="font-medium">{data.timeElapsed}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Assigned To</Label>
                        <p className="font-medium">{data.assignedTo}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Zone</Label>
                        <p className="font-medium">{data.zone}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Highlights */}
                {currentRole !== "fulfillment-staff" && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Performance Highlights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Award className="w-5 h-5 text-green-600" />
                            <span className="font-medium">SLA Compliance</span>
                          </div>
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                            {data.performanceMetrics.slaCompliance ? "Met" : "Missed"}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Zap className="w-5 h-5 text-blue-600" />
                            <span className="font-medium">Efficiency Bonus</span>
                          </div>
                          <span className="font-semibold text-blue-600">
                            +${data.performanceMetrics.bonusEarned}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                          <div className="flex items-center gap-2">
                            <CheckSquare className="w-5 h-5 text-purple-600" />
                            <span className="font-medium">Quality Checks</span>
                          </div>
                          <span className="font-semibold">
                            {data.performanceMetrics.qualityChecks}/{data.items}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      {getActionButtons()}
                    </div>
                    
                    {currentRole !== "fulfillment-staff" && (
                      <div className="mt-4 p-3 border rounded-lg">
                        <Label className="text-sm font-medium">Export Format</Label>
                        <Select value={exportFormat} onValueChange={setExportFormat}>
                          <SelectTrigger className="w-full mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pdf">PDF Report</SelectItem>
                            <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                            <SelectItem value="csv">CSV Data</SelectItem>
                            <SelectItem value="json">JSON Data</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="performance" className="space-y-6">
                {/* Performance Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Performance Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Time Analysis */}
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Time Performance</Label>
                        <div className="grid grid-cols-3 gap-4 mt-3">
                          <div className="text-center p-3 border rounded-lg">
                            <div className="text-lg font-semibold text-blue-600">
                              {data.performanceMetrics.totalPickTime}
                            </div>
                            <div className="text-xs text-muted-foreground">Total Pick Time</div>
                          </div>
                          <div className="text-center p-3 border rounded-lg">
                            <div className="text-lg font-semibold text-green-600">
                              {data.performanceMetrics.averagePickTime}
                            </div>
                            <div className="text-xs text-muted-foreground">Avg per Item</div>
                          </div>
                          <div className="text-center p-3 border rounded-lg">
                            <div className="text-lg font-semibold text-purple-600">
                              {data.performanceMetrics.travelTime}
                            </div>
                            <div className="text-xs text-muted-foreground">Travel Time</div>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Efficiency Rating */}
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Efficiency Rating</Label>
                        <div className="mt-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">Efficiency Score</span>
                            <span className="font-semibold">{data.efficiency}%</span>
                          </div>
                          <Progress 
                            value={data.efficiency} 
                            className="h-3 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                          />
                          <div className="flex justify-between text-xs text-muted-foreground mt-1">
                            <span>Target: 100%</span>
                            <span className={data.efficiency >= 100 ? "text-green-600" : "text-yellow-600"}>
                              {data.efficiency >= 100 ? "Above Target" : "Below Target"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Route Analysis */}
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Route Efficiency</Label>
                        <div className="mt-3 space-y-2">
                          {data.route.map((stop, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <div className="w-6 h-6 bg-transparent dark:bg-blue-950/30 text-blue-700 rounded-full flex items-center justify-center text-xs font-medium">
                                  {index + 1}
                                </div>
                                <div>
                                  <p className="font-medium">{stop.location}</p>
                                  <p className="text-sm text-muted-foreground">{stop.item}</p>
                                </div>
                              </div>
                              <div className="text-right text-sm">
                                <p className="font-medium">{stop.timeSpent}</p>
                                <p className="text-muted-foreground">{stop.distance}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Comparison */}
                {currentRole !== "fulfillment-staff" && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <PieChart className="w-5 h-5" />
                        Benchmark Comparison
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <span className="font-medium">vs. Team Average</span>
                          <span className="text-green-600 font-semibold">+12%</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <span className="font-medium">vs. Historical Best</span>
                          <span className="text-blue-600 font-semibold">-3%</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <span className="font-medium">vs. Target SLA</span>
                          <span className="text-green-600 font-semibold">+7%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="quality" className="space-y-6">
                {/* Quality Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="w-5 h-5" />
                      Quality Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Overall Rating */}
                      <div className="text-center p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                          {data.qualityMetrics.overallRating}/100
                        </div>
                        <div className="text-sm text-muted-foreground mb-3">Overall Quality Score</div>
                        <div className="flex items-center justify-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-5 h-5 ${
                                i < Math.floor(data.qualityMetrics.overallRating / 20) 
                                ? "text-yellow-400 fill-current" 
                                : "text-muted-foreground"
                              }`} 
                            />
                          ))}
                        </div>
                      </div>

                      {/* Quality Breakdown */}
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Visual Inspection</span>
                            <span className="text-sm font-semibold">{data.qualityMetrics.visualInspection}%</span>
                          </div>
                          <Progress 
                            value={data.qualityMetrics.visualInspection} 
                            className="h-2 [&>*[data-slot='progress-indicator']]:bg-transparent dark:bg-green-950/200"
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Barcode Accuracy</span>
                            <span className="text-sm font-semibold">{data.qualityMetrics.barcodeAccuracy}%</span>
                          </div>
                          <Progress 
                            value={data.qualityMetrics.barcodeAccuracy} 
                            className="h-2 [&>*[data-slot='progress-indicator']]:bg-transparent dark:bg-blue-950/200"
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Location Accuracy</span>
                            <span className="text-sm font-semibold">{data.qualityMetrics.locationAccuracy}%</span>
                          </div>
                          <Progress 
                            value={data.qualityMetrics.locationAccuracy} 
                            className="h-2 [&>*[data-slot='progress-indicator']]:bg-transparent dark:bg-purple-950/200"
                          />
                        </div>
                      </div>

                      {/* Quality Summary */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 border rounded-lg text-center">
                          <div className="text-lg font-semibold text-green-600">
                            {data.performanceMetrics.qualityChecks}
                          </div>
                          <div className="text-xs text-muted-foreground">Quality Checks</div>
                        </div>
                        <div className="p-3 border rounded-lg text-center">
                          <div className="text-lg font-semibold text-red-600">
                            {data.performanceMetrics.errorsFound}
                          </div>
                          <div className="text-xs text-muted-foreground">Errors Found</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Issues Reported */}
                {data.qualityMetrics.issuesReported.length > 0 ? (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" />
                        Issues Reported
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {data.qualityMetrics.issuesReported.map((issue, index) => (
                          <div key={index} className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">{issue.item}</span>
                              <Badge variant="secondary">{formatDateTime(issue.reportedAt)}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">Issue: {issue.issue}</p>
                            <p className="text-sm text-green-600">Resolution: {issue.resolution}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="text-center py-8">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">No Issues Reported</h3>
                      <p className="text-muted-foreground">All items passed quality checks without any issues.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="details" className="space-y-6">
                {/* Item Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Item Details
                    </CardTitle>
                    <CardDescription>
                      Detailed information for each picked item
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AsyncDataContainer
                      isLoading={isLoading}
                      isEmpty={data.itemsList.length === 0}
                      error={error ? toAppError(error) : null}
                      skeletonType="list"
                      skeletonCount={3}
                      emptyState={{
                        icon: Package,
                        title: "No items",
                        description: "No items found in this picklist",
                        variant: "default" as const,
                      }}
                    >
                      <div className="space-y-3">
                        {data.itemsList.map((item, index) => (
                        <div key={index} className="border rounded-lg">
                          <div 
                            className="p-4 cursor-pointer hover:bg-muted"
                            onClick={() => setExpandedItem(expandedItem === item.sku ? null : item.sku)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3">
                                  <div>
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                                    <p className="text-xs text-muted-foreground">Location: {item.location}</p>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right mr-4">
                                <p className="font-medium">{item.picked}/{item.quantity}</p>
                                <p className="text-xs text-muted-foreground">Picked</p>
                              </div>
                              <Badge className={`text-xs ${getStatusColor(item.qualityCheck)}`}>
                                {item.qualityCheck}
                              </Badge>
                            </div>
                          </div>
                          
                          {expandedItem === item.sku && (
                            <div className="px-4 pb-4 border-t">
                              <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                                <div>
                                  <Label className="text-muted-foreground">Picked At</Label>
                                  <p className="font-medium">{formatDateTime(item.pickedAt)}</p>
                                </div>
                                <div>
                                  <Label className="text-muted-foreground">Verified By</Label>
                                  <p className="font-medium">{item.verifiedBy}</p>
                                </div>
                              </div>
                              
                              <div className="flex gap-2 mt-3">
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4 mr-1" />
                                  View Photos
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Scan className="w-4 h-4 mr-1" />
                                  Scan History
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                        ))}
                      </div>
                    </AsyncDataContainer>
                  </CardContent>
                </Card>

                {/* Additional Information */}
                {currentRole !== "fulfillment-staff" && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Additional Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Activity className="w-4 h-4 text-blue-600" />
                            <span className="font-medium">System Notes</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Picklist completed ahead of schedule with excellent quality metrics. 
                            Team member demonstrated efficient route optimization and attention to detail.
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <Label className="text-muted-foreground">Picking Method</Label>
                            <p className="font-medium">{data.pickingType}</p>
                          </div>
                          <div>
                            <Label className="text-muted-foreground">Equipment Used</Label>
                            <p className="font-medium">Handheld Scanner, Cart #47</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
