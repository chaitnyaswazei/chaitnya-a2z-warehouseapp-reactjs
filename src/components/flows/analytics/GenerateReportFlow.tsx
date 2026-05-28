import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label"; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { ScrollArea } from "../../ui/scroll-area";
import { Progress } from "../../ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Textarea } from "../../ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { 
  BarChart3, 
  FileText, 
  Download, 
  Calendar, 
  Users, 
  TrendingUp, 
  Clock,
  CheckCircle,
  RefreshCw,
  Filter,
  Settings,
  Mail,
  X
} from "lucide-react";
import { UserRole } from "../../../App";

interface GenerateReportFlowProps {
  open?: boolean;
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function GenerateReportFlow({ open = true, onBack, onClose, currentRole }: GenerateReportFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [reportConfig, setReportConfig] = useState({
    type: "",
    dateRange: "",
    customFromDate: "",
    customToDate: "",
    includeTeamMetrics: true,
    includeProductivity: true,
    includeQuality: true,
    includeExceptions: false,
    includeTrends: true,
    format: "pdf",
    recipients: "",
    notes: "",
    title: ""
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const reportTypes = [
    { 
      value: "daily-summary", 
      label: "Daily Summary Report", 
      description: "Complete overview of daily operations",
      estimatedTime: "2 minutes"
    },
    { 
      value: "team-performance", 
      label: "Team Performance Analysis", 
      description: "Detailed team productivity metrics",
      estimatedTime: "3 minutes"
    },
    { 
      value: "inventory-status", 
      label: "Inventory Status Report", 
      description: "Current stock levels and movements",
      estimatedTime: "2 minutes"
    },
    { 
      value: "sla-compliance", 
      label: "SLA Compliance Report", 
      description: "Service level agreement performance",
      estimatedTime: "4 minutes"
    },
    { 
      value: "exception-analysis", 
      label: "Exception Analysis Report", 
      description: "Issues and resolution tracking",
      estimatedTime: "3 minutes"
    },
    { 
      value: "custom", 
      label: "Custom Report", 
      description: "Build your own report template",
      estimatedTime: "5 minutes"
    }
  ];

  const dateRanges = [
    { value: "today", label: "Today" },
    { value: "yesterday", label: "Yesterday" },
    { value: "this-week", label: "This Week" },
    { value: "last-week", label: "Last Week" },
    { value: "this-month", label: "This Month" },
    { value: "last-month", label: "Last Month" },
    { value: "custom", label: "Custom Range" }
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    setCurrentStep(3);
    setProgress(0);

    // Simulate report generation steps
    const steps = [
      { progress: 20, message: "Collecting data..." },
      { progress: 40, message: "Processing metrics..." },
      { progress: 60, message: "Generating charts..." },
      { progress: 80, message: "Formatting report..." },
      { progress: 100, message: "Report complete!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProgress(step.progress);
    }

    setIsGenerating(false);
    setCurrentStep(4);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Choose Report Type</h3>
              <AsyncDataContainer
                isLoading={isLoading}
                isEmpty={reportTypes.length === 0}
                error={null}
                skeletonType="list"
                skeletonCount={6}
                emptyState={{
                  icon: FileText,
                  title: "No Report Types",
                  description: "No report types available",
                  variant: "default" as const,
                }}
              >
                <div className="grid gap-3">
                  {reportTypes.map((type) => (
                    <div
                      key={type.value}
                      className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                        reportConfig.type === type.value
                          ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                          : 'border-border hover:border-border hover:shadow-sm'
                      }`}
                      onClick={() => setReportConfig(prev => ({ ...prev, type: type.value }))}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-foreground">{type.label}</h4>
                            {reportConfig.type === type.value && (
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{type.description}</p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {type.estimatedTime}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </AsyncDataContainer>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Report Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reportTitle">Report Title</Label>
                  <Input
                    id="reportTitle"
                    value={reportConfig.title}
                    onChange={(e) => setReportConfig(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter custom report title (optional)"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Date Range</Label>
                  <Select 
                    value={reportConfig.dateRange} 
                    onValueChange={(value) => setReportConfig(prev => ({ ...prev, dateRange: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select date range" />
                    </SelectTrigger>
                    <SelectContent>
                      {dateRanges.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {reportConfig.dateRange === "custom" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fromDate">From Date</Label>
                      <Input
                        id="fromDate"
                        type="date"
                        value={reportConfig.customFromDate}
                        onChange={(e) => setReportConfig(prev => ({ ...prev, customFromDate: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="toDate">To Date</Label>
                      <Input
                        id="toDate"
                        type="date"
                        value={reportConfig.customToDate}
                        onChange={(e) => setReportConfig(prev => ({ ...prev, customToDate: e.target.value }))}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Content Options</h3>
              <div className="space-y-4">
                {[
                  { key: "includeTeamMetrics", label: "Team Performance Metrics", description: "Individual and team productivity data" },
                  { key: "includeProductivity", label: "Productivity Analysis", description: "Efficiency trends and benchmarks" },
                  { key: "includeQuality", label: "Quality Metrics", description: "Accuracy rates and quality scores" },
                  { key: "includeExceptions", label: "Exception Reports", description: "Issues and resolution tracking" },
                  { key: "includeTrends", label: "Trend Analysis", description: "Historical comparisons and forecasts" }
                ].map((option) => (
                  <div key={option.key} className="flex items-start space-x-4 p-3 border rounded-lg">
                    <Checkbox
                      id={option.key}
                      checked={reportConfig[option.key as keyof typeof reportConfig] as boolean}
                      onCheckedChange={(checked) => 
                        setReportConfig(prev => ({ ...prev, [option.key]: checked }))
                      }
                    />
                    <div className="space-y-1">
                      <Label htmlFor={option.key} className="font-medium cursor-pointer">
                        {option.label}
                      </Label>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Output Settings</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Export Format</Label>
                  <Select 
                    value={reportConfig.format} 
                    onValueChange={(value) => setReportConfig(prev => ({ ...prev, format: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Document</SelectItem>
                      <SelectItem value="xlsx">Excel Spreadsheet</SelectItem>
                      <SelectItem value="csv">CSV Data</SelectItem>
                      <SelectItem value="html">HTML Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recipients">Email Recipients (Optional)</Label>
                  <Input
                    id="recipients"
                    value={reportConfig.recipients}
                    onChange={(e) => setReportConfig(prev => ({ ...prev, recipients: e.target.value }))}
                    placeholder="Enter email addresses separated by commas"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={reportConfig.notes}
                    onChange={(e) => setReportConfig(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Add any additional context or notes for this report"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-full flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/25">
              <RefreshCw className="w-8 h-8 text-white animate-spin" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Generating Report</h3>
              <p className="text-muted-foreground mb-4">
                Please wait while we compile your {reportTypes.find(t => t.value === reportConfig.type)?.label}
              </p>
              <div className="space-y-3 max-w-md mx-auto">
                <Progress value={progress} className="w-full" />
                <p className="text-sm text-muted-foreground">{progress}% complete</p>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">Report Generated Successfully!</h3>
              <p className="text-muted-foreground">
                Your {reportTypes.find(t => t.value === reportConfig.type)?.label} is ready for download.
              </p>
            </div>
            <Card className="max-w-md mx-auto text-left">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Report Details
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium">{reportTypes.find(t => t.value === reportConfig.type)?.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Format:</span>
                  <span className="font-medium">{reportConfig.format.toUpperCase()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date Range:</span>
                  <span className="font-medium">{dateRanges.find(r => r.value === reportConfig.dateRange)?.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Generated:</span>
                  <span className="font-medium">{new Date().toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
            <div className="flex gap-3 justify-center">
              <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
              {reportConfig.recipients && (
                <Button variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return reportConfig.type && reportConfig.dateRange;
      case 2:
        return true;
      default:
        return false;
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Create Report
          </DialogTitle>
          <DialogDescription>
            Generate custom reports with advanced analytics and insights
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col" style={{ height: "calc(90vh - 140px)" }}>
          {/* Progress Steps */}
          <div className="flex-shrink-0 border-b bg-card px-6 py-4">
            {/* Progress Steps */}
            <div className="flex items-center justify-between max-w-md mx-auto">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step 
                      ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white' 
                      : 'bg-gray-200 text-muted-foreground'
                  }`}>
                    {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                  </div>
                  {step < 4 && (
                    <div className={`w-12 h-0.5 mx-2 ${
                      currentStep > step ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center mt-2">
              <p className="text-sm text-muted-foreground">
                {currentStep === 1 && "Configure Report"}
                {currentStep === 2 && "Customize Content"}
                {currentStep === 3 && "Generating"}
                {currentStep === 4 && "Complete"}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-6">
                {renderStepContent()}
              </div>
            </ScrollArea>
          </div>

          {/* Footer Actions */}
          {currentStep < 3 && (
            <div className="flex-shrink-0 border-t px-6 py-4">
              <div className="flex justify-between">
                {currentStep !== 1 && (
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                  >
                    Previous
                  </Button>
                )}
                <div className={`flex gap-2 ${currentStep === 1 ? 'ml-auto' : ''}`}>
                  {currentStep === 2 ? (
                    <Button
                      onClick={handleGenerate}
                      disabled={!canProceed()}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Generate Report
                    </Button>
                  ) : (
                    <Button
                      onClick={() => setCurrentStep(currentStep + 1)}
                      disabled={!canProceed()}
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                    >
                      Next
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
