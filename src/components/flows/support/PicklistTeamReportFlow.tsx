import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Alert, AlertDescription } from "../../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  Download,
  BarChart3,
  Users,
  Calendar,
  Clock,
  Target,
  TrendingUp,
  TrendingDown,
  Activity,
  CheckCircle,
  AlertTriangle,
  FileText,
  FileSpreadsheet,
  Image,
  X,
  RefreshCw,
  Info,
  Star,
  Zap,
  Timer,
  Package,
  MapPin
} from "lucide-react";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface PicklistTeamReportFlowProps {
  onClose: () => void;
  currentRole: UserRole;
}

interface ReportConfig {
  dateRange: string;
  customDateFrom: string;
  customDateTo: string;
  format: string;
  includeCharts: boolean;
  includePersonalData: boolean;
  includePerformanceMetrics: boolean;
  includeTaskBreakdown: boolean;
  includeEfficiencyAnalysis: boolean;
  includeZoneAnalysis: boolean;
  includeRecommendations: boolean;
  selectedTeamMembers: string[];
  fileName: string;
}

interface TeamMetrics {
  totalTasks: number;
  completedTasks: number;
  averageCompletionTime: number;
  efficiency: number;
  accuracy: number;
  targetAchievement: number;
}

type FlowStep = 'configure-report' | 'preview-data' | 'generating' | 'completed';

const mockTeamMembers = [
  { id: "1", name: "John Smith", efficiency: 94, tasksCompleted: 12, zone: "Zone A" },
  { id: "2", name: "Sarah Johnson", efficiency: 89, tasksCompleted: 8, zone: "Zone B" },
  { id: "3", name: "Mike Chen", efficiency: 96, tasksCompleted: 15, zone: "Zone A" },
  { id: "4", name: "Lisa Wang", efficiency: 91, tasksCompleted: 6, zone: "Zone C" },
  { id: "5", name: "David Kim", efficiency: 87, tasksCompleted: 10, zone: "Zone B" }
];

const mockTeamMetrics: TeamMetrics = {
  totalTasks: 87,
  completedTasks: 51,
  averageCompletionTime: 42,
  efficiency: 89.4,
  accuracy: 96.8,
  targetAchievement: 94.2
};

export function PicklistTeamReportFlow({
  onClose,
  currentRole
}: PicklistTeamReportFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<FlowStep>('configure-report');
  const [reportConfig, setReportConfig] = useState<ReportConfig>({
    dateRange: "today",
    customDateFrom: "",
    customDateTo: "",
    format: "pdf",
    includeCharts: true,
    includePersonalData: true,
    includePerformanceMetrics: true,
    includeTaskBreakdown: true,
    includeEfficiencyAnalysis: true,
    includeZoneAnalysis: true,
    includeRecommendations: true,
    selectedTeamMembers: mockTeamMembers.map(m => m.id),
    fileName: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [reportComplete, setReportComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Set default filename
    const dateStr = new Date().toISOString().split('T')[0];
    setReportConfig(prev => ({
      ...prev,
      fileName: `team_performance_report_${dateStr}`
    }));
  }, []);

  const handleTeamMemberToggle = (memberId: string) => {
    setReportConfig(prev => ({
      ...prev,
      selectedTeamMembers: prev.selectedTeamMembers.includes(memberId)
        ? prev.selectedTeamMembers.filter(id => id !== memberId)
        : [...prev.selectedTeamMembers, memberId]
    }));
  };

  const generateReport = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setCurrentStep('generating');

    const steps = [
      { progress: 15, message: "Collecting team data..." },
      { progress: 30, message: "Analyzing performance metrics..." },
      { progress: 45, message: "Generating charts and graphs..." },
      { progress: 60, message: "Compiling task breakdowns..." },
      { progress: 75, message: "Creating efficiency analysis..." },
      { progress: 90, message: "Finalizing report..." },
      { progress: 100, message: "Report generated successfully!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setGenerationProgress(step.progress);
    }

    // Simulate file download
    const blob = new Blob(['Sample team report data'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportConfig.fileName}.${reportConfig.format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setIsGenerating(false);
    setReportComplete(true);
    setCurrentStep('completed');
  };

  const getDateRangeOptions = () => [
    { value: "today", label: "Today" },
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "quarter", label: "This Quarter" },
    { value: "custom", label: "Custom Range" }
  ];

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'pdf': return <FileText className="w-4 h-4" />;
      case 'xlsx': return <FileSpreadsheet className="w-4 h-4" />;
      case 'csv': return <FileText className="w-4 h-4" />;
      case 'png': return <Image className="w-4 h-4" />;
      default: return <Download className="w-4 h-4" />;
    }
  };

  const renderConfigureReport = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Configure Team Report</h3>
        <p className="text-muted-foreground">
          Customize your team performance report with the metrics and data that matter most.
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="export">Export</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Date Range
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="dateRange">Report Period</Label>
                <Select 
                  value={reportConfig.dateRange} 
                  onValueChange={(value) => setReportConfig(prev => ({ ...prev, dateRange: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {getDateRangeOptions().map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {reportConfig.dateRange === "custom" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dateFrom">From Date</Label>
                    <Input
                      id="dateFrom"
                      type="date"
                      value={reportConfig.customDateFrom}
                      onChange={(e) => setReportConfig(prev => ({ ...prev, customDateFrom: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dateTo">To Date</Label>
                    <Input
                      id="dateTo"
                      type="date"
                      value={reportConfig.customDateTo}
                      onChange={(e) => setReportConfig(prev => ({ ...prev, customDateTo: e.target.value }))}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Report Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { key: 'includeCharts', label: 'Performance Charts', description: 'Visual charts and graphs' },
                { key: 'includePersonalData', label: 'Individual Performance', description: 'Per-person metrics and rankings' },
                { key: 'includePerformanceMetrics', label: 'Team Metrics', description: 'Overall team performance statistics' },
                { key: 'includeTaskBreakdown', label: 'Task Breakdown', description: 'Detailed task completion analysis' },
                { key: 'includeEfficiencyAnalysis', label: 'Efficiency Analysis', description: 'Time and productivity insights' },
                { key: 'includeZoneAnalysis', label: 'Zone Performance', description: 'Zone-based performance comparison' },
                { key: 'includeRecommendations', label: 'AI Recommendations', description: 'Actionable improvement suggestions' }
              ].map((option) => (
                <div key={option.key} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <Checkbox
                    id={option.key}
                    checked={reportConfig[option.key as keyof ReportConfig] as boolean}
                    onCheckedChange={(checked) => 
                      setReportConfig(prev => ({ ...prev, [option.key]: checked }))
                    }
                  />
                  <div className="flex-1">
                    <Label htmlFor={option.key} className="font-medium cursor-pointer">
                      {option.label}
                    </Label>
                    <div className="text-sm text-muted-foreground">{option.description}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Team Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Include in Report</span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setReportConfig(prev => ({ 
                        ...prev, 
                        selectedTeamMembers: mockTeamMembers.map(m => m.id) 
                      }))}
                    >
                      Select All
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setReportConfig(prev => ({ 
                        ...prev, 
                        selectedTeamMembers: [] 
                      }))}
                    >
                      Clear All
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {mockTeamMembers.map((member) => (
                    <div 
                      key={member.id} 
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          checked={reportConfig.selectedTeamMembers.includes(member.id)}
                          onCheckedChange={() => handleTeamMemberToggle(member.id)}
                        />
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium">{member.name}</div>
                          <div className="text-sm text-muted-foreground">{member.zone}</div>
                        </div>
                      </div>
                      <div className="text-right text-sm">
                        <div className="font-medium">{member.efficiency}% efficiency</div>
                        <div className="text-muted-foreground">{member.tasksCompleted} tasks today</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="export" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5" />
                Export Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="format">Export Format</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {[
                    { value: "pdf", label: "PDF Report", description: "Formatted document with charts" },
                    { value: "xlsx", label: "Excel Spreadsheet", description: "Data tables with calculations" },
                    { value: "csv", label: "CSV Data", description: "Raw data for analysis" },
                    { value: "png", label: "Chart Images", description: "Visual charts only" }
                  ].map((format) => (
                    <div
                      key={format.value}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        reportConfig.format === format.value
                          ? 'border-[#568EF5] bg-[#568EF5]/5'
                          : 'border-border hover:border-border'
                      }`}
                      onClick={() => setReportConfig(prev => ({ ...prev, format: format.value }))}
                    >
                      <div className="flex items-center gap-3">
                        {getFormatIcon(format.value)}
                        <div className="flex-1">
                          <div className="font-medium text-sm">{format.label}</div>
                          <div className="text-xs text-muted-foreground">{format.description}</div>
                        </div>
                        {reportConfig.format === format.value && (
                          <CheckCircle className="w-4 h-4 text-[#568EF5]" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="fileName">File Name</Label>
                <Input
                  id="fileName"
                  value={reportConfig.fileName}
                  onChange={(e) => setReportConfig(prev => ({ ...prev, fileName: e.target.value }))}
                  placeholder="Enter report filename"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  File will be saved as: {reportConfig.fileName}.{reportConfig.format}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>


    </div>
  );

  const renderPreviewData = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Report Preview</h3>
        <p className="text-muted-foreground">
          Review the data that will be included in your team performance report.
        </p>
      </div>

      {/* Report Summary */}
      <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Report Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="font-medium text-foreground">Period</div>
              <div className="text-muted-foreground">
                {getDateRangeOptions().find(opt => opt.value === reportConfig.dateRange)?.label}
              </div>
            </div>
            <div>
              <div className="font-medium text-foreground">Team Members</div>
              <div className="text-muted-foreground">{reportConfig.selectedTeamMembers.length} selected</div>
            </div>
            <div>
              <div className="font-medium text-foreground">Format</div>
              <div className="text-muted-foreground uppercase">{reportConfig.format}</div>
            </div>
            <div>
              <div className="font-medium text-foreground">Sections</div>
              <div className="text-muted-foreground">
                {[
                  reportConfig.includeCharts && "Charts",
                  reportConfig.includePersonalData && "Individual",
                  reportConfig.includePerformanceMetrics && "Team Metrics",
                  reportConfig.includeTaskBreakdown && "Tasks",
                  reportConfig.includeEfficiencyAnalysis && "Efficiency",
                  reportConfig.includeZoneAnalysis && "Zones",
                  reportConfig.includeRecommendations && "AI Tips"
                ].filter(Boolean).length} included
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Performance Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Team Performance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{mockTeamMetrics.completedTasks}</div>
              <div className="text-sm text-muted-foreground">Tasks Completed</div>
              <div className="text-xs text-muted-foreground">of {mockTeamMetrics.totalTasks} total</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{mockTeamMetrics.efficiency}%</div>
              <div className="text-sm text-muted-foreground">Team Efficiency</div>
              <div className="text-xs text-green-500">+2.1% vs last week</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{mockTeamMetrics.accuracy}%</div>
              <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              <div className="text-xs text-purple-500">Above target</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Individual Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTeamMembers
              .filter(member => reportConfig.selectedTeamMembers.includes(member.id))
              .map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-medium">{member.name}</div>
                      <div className="text-sm text-muted-foreground">{member.zone}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <div className="font-medium">{member.efficiency}%</div>
                        <div className="text-muted-foreground">Efficiency</div>
                      </div>
                      <div>
                        <div className="font-medium">{member.tasksCompleted}</div>
                        <div className="text-muted-foreground">Tasks</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Sample Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Key Insights Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm">Team efficiency improved by 12% this week</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <span className="text-sm">Zone C showing 15% lower productivity than other zones</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <Star className="w-4 h-4 text-blue-600" />
              <span className="text-sm">Mike Chen maintains consistently high performance</span>
            </div>
          </div>
        </CardContent>
      </Card>


    </div>
  );

  const renderGenerating = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Generating Report</h3>
        <p className="text-muted-foreground">
          Compiling team performance data and creating your report...
        </p>
      </div>

      <div className="space-y-2">
        <Progress value={generationProgress} className="w-full max-w-md mx-auto" />
        <div className="text-sm text-muted-foreground">{generationProgress}% complete</div>
      </div>
    </div>
  );

  const renderCompleted = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-green-900 mb-2">Report Generated!</h3>
        <p className="text-muted-foreground">
          Your team performance report has been successfully created and downloaded.
        </p>
      </div>

      <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">
                {reportConfig.selectedTeamMembers.length}
              </div>
              <div className="text-sm text-green-700">Team Members</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {reportConfig.format.toUpperCase()}
              </div>
              <div className="text-sm text-blue-700">Format</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          The report includes performance metrics, task breakdowns, and actionable recommendations for team improvement.
        </AlertDescription>
      </Alert>


    </div>
  );

  const getStepProgress = () => {
    const steps = ['configure-report', 'preview-data', 'generating', 'completed'];
    const currentIndex = steps.indexOf(currentStep);
    return ((currentIndex + 1) / steps.length) * 100;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Download className="w-5 h-5" />
              Team Performance Report
            </h2>
            <p className="text-sm text-muted-foreground">
              {currentStep === 'configure-report' && 'Configure report settings and content'}
              {currentStep === 'preview-data' && 'Review data before generation'}
              {currentStep === 'generating' && 'Creating your team report'}
              {currentStep === 'completed' && 'Report generated successfully'}
            </p>
          </div>
        </div>
        
        {/* Progress Bar */}
        {!reportComplete && (
          <div className="space-y-2">
            <Progress value={getStepProgress()} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Configure</span>
              <span>Preview</span>
              <span>Generate</span>
              <span>Complete</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 pb-6">
            {currentStep === 'configure-report' ? renderConfigureReport() :
             currentStep === 'preview-data' ? renderPreviewData() :
             currentStep === 'generating' ? renderGenerating() :
             currentStep === 'completed' ? renderCompleted() : null}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      {currentStep === 'configure-report' && (
        <div className="flex-shrink-0 border-t px-6 py-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              onClick={() => setCurrentStep('preview-data')}
            >
              Preview Report Data
            </Button>
          </div>
        </div>
      )}

      {currentStep === 'preview-data' && (
        <div className="flex-shrink-0 border-t px-6 py-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setCurrentStep('configure-report')}
              className="flex-1"
            >
              Back to Config
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
              onClick={generateReport}
              disabled={reportConfig.selectedTeamMembers.length === 0}
            >
              <Download className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>
      )}

      {currentStep === 'completed' && (
        <div className="flex-shrink-0 border-t px-6 py-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setCurrentStep('configure-report');
                setReportComplete(false);
                setGenerationProgress(0);
              }}
              className="flex-1"
            >
              Generate Another
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
