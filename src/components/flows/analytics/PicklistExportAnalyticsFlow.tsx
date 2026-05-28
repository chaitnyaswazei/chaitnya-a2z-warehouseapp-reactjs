import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  Download, 
  FileText, 
  Calendar, 
  Filter, 
  BarChart3, 
  TrendingUp, 
  Users, 
  Package, 
  Clock, 
  Target, 
  CheckCircle,
  RefreshCw,
  AlertTriangle,
  Info,
  FileSpreadsheet,
  Database,
  Mail,
  Share2,
  Eye,
  Settings,
  Activity,
  Zap,
  PieChart,
  LineChart,
  MapPin,
  Award
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Separator } from "../../ui/separator";
import { Progress } from "../../ui/progress";
import { DatePickerWithRange } from "../../ui/calendar";
import { UserRole } from "../../../App";

interface PicklistExportAnalyticsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function PicklistExportAnalyticsFlow({
  onBack,
  onClose,
  currentRole
}: PicklistExportAnalyticsFlowProps) {
  const [activeTab, setActiveTab] = useState("configure");
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [exportConfig, setExportConfig] = useState({
    format: "excel",
    dateRange: "last-30-days",
    customDateFrom: "",
    customDateTo: "",
    includeMetrics: {
      productivity: true,
      quality: true,
      efficiency: true,
      sla: true,
      errors: true,
      routes: false,
      devices: false,
      zones: true
    },
    filters: {
      zones: [],
      users: [],
      priorities: [],
      statuses: ["completed"]
    },
    groupBy: "date",
    includeCharts: true,
    includeRawData: false,
    emailDelivery: false,
    recipientEmails: "",
    reportName: `Picklist Analytics Report - ${new Date().toISOString().split('T')[0]}`
  });

  const availableMetrics = [
    { id: "productivity", label: "Productivity Metrics", description: "Pick rates, completion times, items per hour", icon: TrendingUp },
    { id: "quality", label: "Quality Metrics", description: "Accuracy scores, error rates, quality checks", icon: Award },
    { id: "efficiency", label: "Efficiency Metrics", description: "Time utilization, route efficiency, optimization", icon: Zap },
    { id: "sla", label: "SLA Performance", description: "On-time delivery, SLA compliance, escalations", icon: Target },
    { id: "errors", label: "Error Analysis", description: "Error types, frequencies, resolution times", icon: AlertTriangle },
    { id: "routes", label: "Route Analytics", description: "Route optimization, travel times, zone utilization", icon: MapPin },
    { id: "devices", label: "Device Performance", description: "Device usage, battery life, connectivity", icon: Activity },
    { id: "zones", label: "Zone Analytics", description: "Zone performance, capacity utilization, bottlenecks", icon: Package }
  ];

  const sampleData = {
    totalRecords: 15847,
    dateRange: "Last 30 days",
    estimatedSize: "12.4 MB",
    processingTime: "~3 minutes"
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    
    // Simulate export progress
    const progressSteps = [
      { step: "Validating parameters...", progress: 10 },
      { step: "Querying database...", progress: 25 },
      { step: "Processing analytics...", progress: 50 },
      { step: "Generating charts...", progress: 70 },
      { step: "Formatting data...", progress: 85 },
      { step: "Creating file...", progress: 95 },
      { step: "Export complete!", progress: 100 }
    ];

    for (const { step, progress } of progressSteps) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setExportProgress(progress);
    }

    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsExporting(false);
    
    if (exportConfig.emailDelivery) {
      // Simulate email delivery
    } else {
      // Simulate file download
    }
  };

  const handleConfigChange = (section: string, key: string, value: boolean | string) => {
    setExportConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "excel": return <FileSpreadsheet className="w-4 h-4 text-green-600" />;
      case "csv": return <FileText className="w-4 h-4 text-blue-600" />;
      case "pdf": return <FileText className="w-4 h-4 text-red-600" />;
      case "json": return <Database className="w-4 h-4 text-purple-600" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const selectedMetricsCount = Object.values(exportConfig.includeMetrics).filter(Boolean).length;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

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
                Export Analytics Report
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Generate comprehensive analytics and performance reports
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              <BarChart3 className="w-3 h-3 mr-1" />
              {selectedMetricsCount} Metrics Selected
            </Badge>
            <Badge variant="outline" className="text-xs">
              {exportConfig.format.toUpperCase()}
            </Badge>
          </div>
        </div>

        {/* Export Status */}
        {isExporting && (
          <div className="mt-4 p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
              <p className="font-medium text-blue-800 dark:text-blue-400">Exporting Analytics Report</p>
            </div>
            <Progress value={exportProgress} className="h-2 mb-2" />
            <p className="text-sm text-blue-700">
              {exportProgress < 100 ? "Processing data..." : "Export completed successfully!"}
            </p>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="configure">Configure</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="delivery">Delivery</TabsTrigger>
              </TabsList>

              <TabsContent value="configure" className="space-y-6">
                {/* Export Format */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Export Format
                    </CardTitle>
                    <CardDescription>
                      Choose the format for your analytics report
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { value: "excel", label: "Excel Workbook", description: "Detailed spreadsheet with multiple sheets", icon: FileSpreadsheet, color: "text-green-600" },
                        { value: "csv", label: "CSV Data", description: "Raw data in comma-separated format", icon: FileText, color: "text-blue-600" },
                        { value: "pdf", label: "PDF Report", description: "Formatted report with charts and analysis", icon: FileText, color: "text-red-600" },
                        { value: "json", label: "JSON Data", description: "Structured data for API integration", icon: Database, color: "text-purple-600" }
                      ].map((format) => (
                        <div
                          key={format.value}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            exportConfig.format === format.value
                              ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                              : 'border-border hover:border-border'
                          }`}
                          onClick={() => setExportConfig(prev => ({ ...prev, format: format.value }))}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <format.icon className={`w-5 h-5 ${format.color}`} />
                            <p className="font-medium">{format.label}</p>
                          </div>
                          <p className="text-xs text-muted-foreground">{format.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Date Range */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Date Range
                    </CardTitle>
                    <CardDescription>
                      Select the time period for your analytics report
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Time Period</Label>
                      <Select
                        value={exportConfig.dateRange}
                        onValueChange={(value) => setExportConfig(prev => ({ ...prev, dateRange: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="today">Today</SelectItem>
                          <SelectItem value="yesterday">Yesterday</SelectItem>
                          <SelectItem value="last-7-days">Last 7 days</SelectItem>
                          <SelectItem value="last-30-days">Last 30 days</SelectItem>
                          <SelectItem value="last-90-days">Last 90 days</SelectItem>
                          <SelectItem value="this-month">This month</SelectItem>
                          <SelectItem value="last-month">Last month</SelectItem>
                          <SelectItem value="custom">Custom range</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {exportConfig.dateRange === "custom" && (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>From Date</Label>
                          <Input
                            type="date"
                            value={exportConfig.customDateFrom}
                            onChange={(e) => setExportConfig(prev => ({ ...prev, customDateFrom: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>To Date</Label>
                          <Input
                            type="date"
                            value={exportConfig.customDateTo}
                            onChange={(e) => setExportConfig(prev => ({ ...prev, customDateTo: e.target.value }))}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Metrics Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Analytics Metrics
                    </CardTitle>
                    <CardDescription>
                      Select the metrics to include in your report
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AsyncDataContainer
                      isLoading={isLoading}
                      error={null}
                      onRetry={() => {
                        setIsLoading(true);
                        const timer = setTimeout(() => setIsLoading(false), 800);
                        return () => clearTimeout(timer);
                      }}
                      loadingMessage="Loading metrics..."
                      icon={BarChart3}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {availableMetrics.map((metric) => (
                          <div key={metric.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                            <Checkbox
                              id={metric.id}
                              checked={exportConfig.includeMetrics[metric.id as keyof typeof exportConfig.includeMetrics]}
                              onCheckedChange={(checked) =>
                                handleConfigChange('includeMetrics', metric.id, checked)
                              }
                            />
                            <div className="flex-1">
                              <Label htmlFor={metric.id} className="flex items-center gap-2 font-medium cursor-pointer">
                                <metric.icon className="w-4 h-4" />
                                {metric.label}
                              </Label>
                              <p className="text-sm text-muted-foreground mt-1">{metric.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </AsyncDataContainer>
                  </CardContent>
                </Card>

                {/* Filters */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="w-5 h-5" />
                      Data Filters
                    </CardTitle>
                    <CardDescription>
                      Apply filters to customize your report data
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Zones</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="All zones" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All zones</SelectItem>
                            <SelectItem value="zone-a">Zone A</SelectItem>
                            <SelectItem value="zone-b">Zone B</SelectItem>
                            <SelectItem value="zone-c">Zone C</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Priority</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="All priorities" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All priorities</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Status</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Completed only" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="completed">Completed only</SelectItem>
                            <SelectItem value="all">All statuses</SelectItem>
                            <SelectItem value="in-progress">In progress</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Group By</Label>
                        <Select
                          value={exportConfig.groupBy}
                          onValueChange={(value) => setExportConfig(prev => ({ ...prev, groupBy: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="date">Date</SelectItem>
                            <SelectItem value="user">User</SelectItem>
                            <SelectItem value="zone">Zone</SelectItem>
                            <SelectItem value="priority">Priority</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Additional Options */}
                <Card>
                  <CardHeader>
                    <CardTitle>Additional Options</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Include Charts</p>
                        <p className="text-sm text-muted-foreground">Add visual charts and graphs to the report</p>
                      </div>
                      <Checkbox
                        checked={exportConfig.includeCharts}
                        onCheckedChange={(checked) => setExportConfig(prev => ({ ...prev, includeCharts: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Include Raw Data</p>
                        <p className="text-sm text-muted-foreground">Include detailed raw data tables</p>
                      </div>
                      <Checkbox
                        checked={exportConfig.includeRawData}
                        onCheckedChange={(checked) => setExportConfig(prev => ({ ...prev, includeRawData: checked }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Report Name</Label>
                      <Input
                        value={exportConfig.reportName}
                        onChange={(e) => setExportConfig(prev => ({ ...prev, reportName: e.target.value }))}
                        placeholder="Enter report name"
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preview" className="space-y-6">
                {/* Data Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      Report Preview
                    </CardTitle>
                    <CardDescription>
                      Preview of your analytics report configuration
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{sampleData.totalRecords.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Total Records</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{sampleData.dateRange}</div>
                        <div className="text-sm text-muted-foreground">Date Range</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{sampleData.estimatedSize}</div>
                        <div className="text-sm text-muted-foreground">File Size</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">{sampleData.processingTime}</div>
                        <div className="text-sm text-muted-foreground">Process Time</div>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Report Configuration</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Format:</span>
                            <span className="ml-2 font-medium">{exportConfig.format.toUpperCase()}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Date Range:</span>
                            <span className="ml-2 font-medium">{exportConfig.dateRange}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Metrics:</span>
                            <span className="ml-2 font-medium">{selectedMetricsCount} selected</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Group By:</span>
                            <span className="ml-2 font-medium capitalize">{exportConfig.groupBy}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Included Metrics</h4>
                        <div className="flex flex-wrap gap-2">
                          {availableMetrics
                            .filter(metric => exportConfig.includeMetrics[metric.id as keyof typeof exportConfig.includeMetrics])
                            .map(metric => (
                              <Badge key={metric.id} variant="secondary" className="text-xs">
                                <metric.icon className="w-3 h-3 mr-1" />
                                {metric.label}
                              </Badge>
                            ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Report Features</h4>
                        <div className="flex flex-wrap gap-2">
                          {exportConfig.includeCharts && (
                            <Badge variant="outline" className="text-xs">
                              <PieChart className="w-3 h-3 mr-1" />
                              Charts Included
                            </Badge>
                          )}
                          {exportConfig.includeRawData && (
                            <Badge variant="outline" className="text-xs">
                              <Database className="w-3 h-3 mr-1" />
                              Raw Data
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Sample Charts Preview */}
                {exportConfig.includeCharts && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Sample Visualizations</CardTitle>
                      <CardDescription>
                        Preview of charts that will be included in your report
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 border rounded-lg text-center">
                          <LineChart className="w-12 h-12 text-blue-500 mx-auto mb-2" />
                          <p className="font-medium">Performance Trends</p>
                          <p className="text-sm text-muted-foreground">Daily performance over time</p>
                        </div>
                        <div className="p-4 border rounded-lg text-center">
                          <PieChart className="w-12 h-12 text-green-500 mx-auto mb-2" />
                          <p className="font-medium">Zone Distribution</p>
                          <p className="text-sm text-muted-foreground">Workload by zone</p>
                        </div>
                        <div className="p-4 border rounded-lg text-center">
                          <BarChart3 className="w-12 h-12 text-purple-500 mx-auto mb-2" />
                          <p className="font-medium">Quality Metrics</p>
                          <p className="text-sm text-muted-foreground">Accuracy and error rates</p>
                        </div>
                        <div className="p-4 border rounded-lg text-center">
                          <TrendingUp className="w-12 h-12 text-orange-500 mx-auto mb-2" />
                          <p className="font-medium">SLA Performance</p>
                          <p className="text-sm text-muted-foreground">On-time delivery rates</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="delivery" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      Delivery Options
                    </CardTitle>
                    <CardDescription>
                      Choose how you want to receive your analytics report
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          !exportConfig.emailDelivery
                            ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                            : 'border-border hover:border-border'
                        }`}
                        onClick={() => setExportConfig(prev => ({ ...prev, emailDelivery: false }))}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Download className="w-5 h-5 text-blue-600" />
                          <p className="font-medium">Direct Download</p>
                        </div>
                        <p className="text-sm text-muted-foreground">Download the report file immediately</p>
                      </div>

                      <div
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          exportConfig.emailDelivery
                            ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                            : 'border-border hover:border-border'
                        }`}
                        onClick={() => setExportConfig(prev => ({ ...prev, emailDelivery: true }))}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Mail className="w-5 h-5 text-green-600" />
                          <p className="font-medium">Email Delivery</p>
                        </div>
                        <p className="text-sm text-muted-foreground">Send the report to specified email addresses</p>
                      </div>
                    </div>

                    {exportConfig.emailDelivery && (
                      <div className="space-y-4 p-4 bg-muted rounded-lg">
                        <div className="space-y-2">
                          <Label>Email Recipients</Label>
                          <Input
                            value={exportConfig.recipientEmails}
                            onChange={(e) => setExportConfig(prev => ({ ...prev, recipientEmails: e.target.value }))}
                            placeholder="Enter email addresses separated by commas"
                          />
                          <p className="text-xs text-muted-foreground">
                            Separate multiple email addresses with commas
                          </p>
                        </div>

                        <div className="flex items-center gap-2 p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <Info className="w-4 h-4 text-blue-600" />
                          <p className="text-sm text-blue-700">
                            Large reports may take a few minutes to process and deliver
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Security Notice */}
                {currentRole === "super-admin" && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Info className="w-5 h-5" />
                        Security Notice
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p>• Reports contain sensitive operational data and should be handled securely</p>
                        <p>• Email delivery uses encrypted channels and expires after 7 days</p>
                        <p>• All export activities are logged for audit purposes</p>
                        <p>• Large datasets may be automatically compressed to reduce file size</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {getFormatIcon(exportConfig.format)}
            <span>{exportConfig.reportName}</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} disabled={isExporting}>
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              disabled={isExporting || selectedMetricsCount === 0}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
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
          </div>
        </div>
      </div>
    </div>
  );
}
