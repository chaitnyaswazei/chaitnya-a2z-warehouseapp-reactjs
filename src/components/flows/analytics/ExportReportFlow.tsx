import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Download,
  FileText,
  Calendar,
  Filter,
  Settings,
  CheckCircle,
  Info,
  BarChart3,
  PieChart,
  Table,
  Mail,
  Clock,
  Monitor,
  Activity,
  TrendingUp,
  FileSpreadsheet,
  X,
  Check,
  Eye,
  Share,
  RefreshCw
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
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
import { Checkbox } from "../../ui/checkbox";
import { UserRole } from "../../../App";

interface ExportReportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function ExportReportFlow({ onBack, onClose, currentRole }: ExportReportFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedReportType, setSelectedReportType] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("excel");
  const [selectedDateRange, setSelectedDateRange] = useState("7days");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeSummary, setIncludeSummary] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const reportTypes = [
    {
      id: "device-health",
      title: "Device Health Report",
      description: "Comprehensive health status and performance metrics",
      icon: Monitor,
      estimatedSize: "2.4 MB",
      estimatedTime: "30 seconds",
      includes: ["Health status", "Performance metrics", "Error logs", "Maintenance history"]
    },
    {
      id: "fleet-overview",
      title: "Fleet Overview Report",
      description: "Complete fleet status and distribution analysis",
      icon: BarChart3,
      estimatedSize: "1.8 MB",
      estimatedTime: "25 seconds",
      includes: ["Device distribution", "Status summary", "Utilization rates", "Geographic spread"]
    },
    {
      id: "performance-analytics",
      title: "Performance Analytics",
      description: "Detailed performance trends and analytics",
      icon: TrendingUp,
      estimatedSize: "3.2 MB",
      estimatedTime: "45 seconds",
      includes: ["Performance trends", "Efficiency metrics", "Comparison data", "Recommendations"]
    },
    {
      id: "maintenance-schedule",
      title: "Maintenance & Service Report",
      description: "Maintenance schedules and service history",
      icon: Settings,
      estimatedSize: "1.5 MB",
      estimatedTime: "20 seconds",
      includes: ["Service history", "Upcoming maintenance", "Cost analysis", "Vendor information"]
    },
    {
      id: "utilization-report",
      title: "Device Utilization Report",
      description: "Usage patterns and utilization statistics",
      icon: Activity,
      estimatedSize: "2.1 MB",
      estimatedTime: "35 seconds",
      includes: ["Usage patterns", "Peak times", "Idle periods", "Efficiency scores"]
    },
    {
      id: "custom-report",
      title: "Custom Report",
      description: "Build a custom report with selected metrics",
      icon: FileText,
      estimatedSize: "Variable",
      estimatedTime: "Variable",
      includes: ["Custom metrics", "Selected timeframes", "Filtered data", "Personalized insights"]
    }
  ];

  const exportFormats = [
    {
      id: "excel",
      title: "Excel Spreadsheet",
      description: "Full-featured spreadsheet with charts and pivot tables",
      icon: FileSpreadsheet,
      extension: ".xlsx",
      features: ["Multiple sheets", "Charts", "Pivot tables", "Formulas"]
    },
    {
      id: "pdf",
      title: "PDF Document",
      description: "Professional formatted document for presentations",
      icon: FileText,
      extension: ".pdf",
      features: ["Professional layout", "Charts included", "Print-ready", "Secure"]
    },
    {
      id: "csv",
      title: "CSV Data",
      description: "Raw data for analysis in other tools",
      icon: Table,
      extension: ".csv",
      features: ["Raw data", "Universal format", "Lightweight", "Import-friendly"]
    }
  ];

  const dateRangeOptions = [
    { id: "today", label: "Today", value: "1 day" },
    { id: "7days", label: "Last 7 Days", value: "7 days" },
    { id: "30days", label: "Last 30 Days", value: "30 days" },
    { id: "90days", label: "Last 3 Months", value: "90 days" },
    { id: "year", label: "Last Year", value: "365 days" },
    { id: "custom", label: "Custom Range", value: "custom" }
  ];

  const filterOptions = [
    { id: "online-only", label: "Online Devices Only", category: "status" },
    { id: "offline-only", label: "Offline Devices Only", category: "status" },
    { id: "maintenance", label: "In Maintenance", category: "status" },
    { id: "critical-health", label: "Critical Health Issues", category: "health" },
    { id: "warning-health", label: "Health Warnings", category: "health" },
    { id: "terminals", label: "POS Terminals", category: "type" },
    { id: "printers", label: "Receipt Printers", category: "type" },
    { id: "scanners", label: "Barcode Scanners", category: "type" },
    { id: "payment", label: "Payment Devices", category: "type" },
    { id: "assigned-devices", label: "My Assigned Devices", category: "assignment" },
    { id: "unassigned", label: "Unassigned Devices", category: "assignment" }
  ];

  const recentReports = [
    {
      id: 1,
      title: "Device Health Report - Weekly",
      type: "device-health",
      format: "excel",
      dateGenerated: "2 hours ago",
      size: "2.1 MB",
      downloadCount: 3
    },
    {
      id: 2,
      title: "Fleet Overview - Monthly",
      type: "fleet-overview",
      format: "pdf",
      dateGenerated: "1 day ago",
      size: "1.8 MB",
      downloadCount: 7
    },
    {
      id: 3,
      title: "Performance Analytics - Q4",
      type: "performance-analytics",
      format: "excel",
      dateGenerated: "3 days ago",
      size: "3.5 MB",
      downloadCount: 12
    }
  ];

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    // Simulate report generation
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setCurrentStep(4);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Select Report Type</h2>
          <p className="text-sm text-muted-foreground">Choose the type of report you want to generate</p>
        </div>
        <Button variant="outline" size="sm">
          <Eye className="w-4 h-4 mr-2" />
          Preview Templates
        </Button>
      </div>

      {/* Report Type Selection */}
      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={reportTypes.length === 0}
        error={null}
        skeletonType="grid"
        skeletonCount={6}
        emptyState={{
          icon: FileText,
          title: "No Report Types",
          description: "No report types available",
          variant: "default" as const,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            const isSelected = selectedReportType === report.id;

            return (
              <Card
                key={report.id}
                className={`cursor-pointer transition-all border ${
                  isSelected
                    ? "border-indigo-300 bg-transparent dark:bg-indigo-950/20/50 shadow-md"
                    : "border-border/60 hover:border-indigo-200 dark:border-indigo-800"
                }`}
                onClick={() => setSelectedReportType(report.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected
                          ? "bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] shadow-lg shadow-indigo-500/25"
                          : "bg-muted"
                      }`}>
                        <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-muted-foreground"}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{report.title}</CardTitle>
                        <CardDescription className="text-sm">{report.description}</CardDescription>
                      </div>
                    </div>
                    {isSelected && (
                      <CheckCircle className="w-5 h-5 text-indigo-600" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Estimated Size</span>
                      <span className="font-medium">{report.estimatedSize}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Generation Time</span>
                      <span className="font-medium">{report.estimatedTime}</span>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-muted-foreground mb-2">Includes:</p>
                      <div className="grid grid-cols-2 gap-1">
                        {report.includes.map((item, index) => (
                          <div key={index} className="flex items-center gap-1">
                            <Check className="w-3 h-3 text-green-600" />
                            <span className="text-xs text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </AsyncDataContainer>

      {/* Recent Reports */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Recent Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-sm">{report.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {report.format.toUpperCase()} • {report.size} • {report.dateGenerated}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    Downloaded {report.downloadCount}x
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Download className="w-3 h-3 mr-1" />
                    Re-download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Configure Report Settings</h2>
          <p className="text-sm text-muted-foreground">Customize your report format and data parameters</p>
        </div>
        <Badge variant="outline" className="text-indigo-700 bg-transparent dark:bg-indigo-950/20">
          {reportTypes.find(r => r.id === selectedReportType)?.title}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Export Format */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Export Format</CardTitle>
            <CardDescription>Choose how you want to receive your report</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {exportFormats.map((format) => {
              const Icon = format.icon;
              const isSelected = selectedFormat === format.id;
              
              return (
                <div
                  key={format.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-all ${
                    isSelected 
                      ? "border-indigo-300 bg-transparent dark:bg-indigo-950/20/50" 
                      : "border-border hover:border-indigo-200 dark:border-indigo-800"
                  }`}
                  onClick={() => setSelectedFormat(format.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${isSelected ? "text-indigo-600" : "text-muted-foreground"}`} />
                      <div>
                        <div className="font-medium text-sm">{format.title}</div>
                        <div className="text-xs text-muted-foreground">{format.description}</div>
                      </div>
                    </div>
                    {isSelected && <CheckCircle className="w-4 h-4 text-indigo-600" />}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {format.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Date Range */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Date Range</CardTitle>
            <CardDescription>Select the time period for your report</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
              <SelectTrigger>
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {dateRangeOptions.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.label} {option.value !== "custom" && `(${option.value})`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {selectedDateRange === "custom" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="start-date" className="text-xs">Start Date</Label>
                  <Input id="start-date" type="date" />
                </div>
                <div>
                  <Label htmlFor="end-date" className="text-xs">End Date</Label>
                  <Input id="end-date" type="date" />
                </div>
              </div>
            )}

            <div className="pt-3 border-t">
              <div className="flex items-center justify-between mb-3">
                <Label className="text-sm">Report Options</Label>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Include Charts & Graphs</span>
                  </div>
                  <Switch 
                    checked={includeCharts} 
                    onCheckedChange={setIncludeCharts}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Include Executive Summary</span>
                  </div>
                  <Switch 
                    checked={includeSummary} 
                    onCheckedChange={setIncludeSummary}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Data Filters
          </CardTitle>
          <CardDescription>Apply filters to include specific data in your report</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {["status", "health", "type", "assignment"].map((category) => (
              <div key={category}>
                <h4 className="text-sm font-medium text-muted-foreground mb-2 capitalize">
                  {category === "type" ? "Device Types" : category}
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {filterOptions
                    .filter(option => option.category === category)
                    .map((option) => (
                      <div key={option.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={option.id}
                          checked={selectedFilters.includes(option.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedFilters([...selectedFilters, option.id]);
                            } else {
                              setSelectedFilters(selectedFilters.filter(f => f !== option.id));
                            }
                          }}
                        />
                        <Label htmlFor={option.id} className="text-sm">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Review & Generate</h2>
          <p className="text-sm text-muted-foreground">Review your report configuration before generating</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentStep(1)}
        >
          <Settings className="w-4 h-4 mr-2" />
          Modify Settings
        </Button>
      </div>

      {/* Report Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Report Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Report Type</span>
                <span className="text-sm font-medium">
                  {reportTypes.find(r => r.id === selectedReportType)?.title}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Export Format</span>
                <span className="text-sm font-medium">
                  {exportFormats.find(f => f.id === selectedFormat)?.title}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Date Range</span>
                <span className="text-sm font-medium">
                  {dateRangeOptions.find(d => d.id === selectedDateRange)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Include Charts</span>
                <span className="text-sm font-medium">{includeCharts ? "Yes" : "No"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Include Summary</span>
                <span className="text-sm font-medium">{includeSummary ? "Yes" : "No"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Applied Filters</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedFilters.length > 0 ? (
              <div className="space-y-2">
                {selectedFilters.map((filterId) => {
                  const filter = filterOptions.find(f => f.id === filterId);
                  return (
                    <Badge key={filterId} variant="outline" className="mr-1 mb-1">
                      {filter?.label}
                    </Badge>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No filters applied - including all data</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Estimated Output */}
      <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-blue-900 mb-2">Report Estimate</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-blue-600 block">Estimated Size</span>
                  <span className="font-medium text-blue-900">
                    {reportTypes.find(r => r.id === selectedReportType)?.estimatedSize}
                  </span>
                </div>
                <div>
                  <span className="text-blue-600 block">Generation Time</span>
                  <span className="font-medium text-blue-900">
                    {reportTypes.find(r => r.id === selectedReportType)?.estimatedTime}
                  </span>
                </div>
                <div>
                  <span className="text-blue-600 block">Data Points</span>
                  <span className="font-medium text-blue-900">~12,450</span>
                </div>
                <div>
                  <span className="text-blue-600 block">Pages/Sheets</span>
                  <span className="font-medium text-blue-900">
                    {selectedFormat === "pdf" ? "15-20 pages" : "5-7 sheets"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generation Progress */}
      {isGenerating && (
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin" />
              Generating Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={generationProgress} className="h-3" />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {generationProgress < 30 ? "Collecting data..." :
                   generationProgress < 60 ? "Processing analytics..." :
                   generationProgress < 90 ? "Generating charts..." : "Finalizing report..."}
                </span>
                <span className="font-medium">{generationProgress}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Report Generated Successfully!</h2>
          <p className="text-sm text-muted-foreground">Your report is ready for download</p>
        </div>
      </div>

      {/* Download Options */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Download Your Report</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-medium">
                  {reportTypes.find(r => r.id === selectedReportType)?.title}
                </div>
                <div className="text-sm text-muted-foreground">
                  {exportFormats.find(f => f.id === selectedFormat)?.extension} • 2.4 MB • Generated just now
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="justify-start">
              <Mail className="w-4 h-4 mr-2" />
              Email Report
            </Button>
            <Button variant="outline" className="justify-start">
              <Share className="w-4 h-4 mr-2" />
              Share Link
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Summary */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Report Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">847</div>
              <div className="text-muted-foreground">Total Devices</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-green-600">734</div>
              <div className="text-muted-foreground">Online</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-red-600">24</div>
              <div className="text-muted-foreground">Issues</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-600">92%</div>
              <div className="text-muted-foreground">Health Score</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Actions */}
      <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-2">What's Next?</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                <li>• Schedule automatic report generation for regular updates</li>
                <li>• Share insights with your team or stakeholders</li>
                <li>• Set up alerts for critical metrics identified in the report</li>
                <li>• Use the data to optimize device deployment and maintenance</li>
              </ul>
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
            <Download className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Export Device Report</h1>
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 ? "Select Report Type" : 
               currentStep === 2 ? "Configure Settings" :
               currentStep === 3 ? "Review & Generate" : "Download Complete"}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((step) => (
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
              Step {currentStep} of 4
            </span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep > 1 && currentStep < 4 && (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={isGenerating}
              >
                Previous
              </Button>
            )}
            {currentStep === 1 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={() => setCurrentStep(2)}
                disabled={!selectedReportType}
              >
                Next
              </Button>
            )}
            {currentStep === 2 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={() => setCurrentStep(3)}
              >
                Review
              </Button>
            )}
            {currentStep === 3 && !isGenerating && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={handleGenerateReport}
              >
                <Download className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            )}
            {currentStep === 4 && (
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
