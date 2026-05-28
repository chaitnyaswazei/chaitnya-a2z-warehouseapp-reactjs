import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Label } from "../../ui/label";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  Search,
  Plus,
  FileText,
  Calendar,
  MapPin,
  User,
  Save,
  X,
  ArrowRight,
  Loader2,
  Settings,
  Filter,
  Target,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  FileSpreadsheet,
  Image,
  Lightbulb,
  Zap,
  Award,
  Star,
  Trophy,
  RefreshCw,
  CheckSquare,
  AlertCircle,
  Info
} from "lucide-react";
import { UserRole } from "../../../App";

type ContextType = Partial<FilterConfig> | Partial<RecommendationConfig> | Partial<PatternConfig> | Partial<ExportConfig> | Partial<SettingsConfig>;

interface PerformanceAnalyticsApplyFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  flowType: 'filter' | 'recommendation' | 'pattern' | 'export' | 'settings';
  context?: ContextType;
}

interface FilterConfig {
  dateRange: string;
  customDateFrom: string;
  customDateTo: string;
  metrics: string[];
  departments: string[];
  performanceThreshold: number;
  includeWeekends: boolean;
  includeHolidays: boolean;
}

interface RecommendationConfig {
  priority: 'all' | 'high' | 'medium' | 'low';
  category: 'all' | 'productivity' | 'quality' | 'efficiency' | 'wellbeing';
  implementationTime: 'all' | 'immediate' | 'today' | 'week' | 'month';
  estimatedImpact: number;
  autoApply: boolean;
  notificationPreference: string;
}

interface PatternConfig {
  patternType: 'all' | 'peak_hours' | 'low_periods' | 'consistency' | 'fatigue';
  impact: 'all' | 'positive' | 'negative' | 'neutral';
  applyToScheduling: boolean;
  autoOptimize: boolean;
  alertThreshold: number;
}

interface ExportConfig {
  format: string;
  dateRange: string;
  includeCharts: boolean;
  includeRecommendations: boolean;
  includeTrends: boolean;
  includePatterns: boolean;
  includeAchievements: boolean;
  customDateFrom: string;
  customDateTo: string;
  fileName: string;
}

interface SettingsConfig {
  refreshInterval: number;
  alertsEnabled: boolean;
  emailNotifications: boolean;
  performanceTargets: {
    productivity: number;
    quality: number;
    efficiency: number;
  };
  displayPreferences: {
    showTrends: boolean;
    showPatterns: boolean;
    showRecommendations: boolean;
    compactView: boolean;
  };
}

type FlowStep = 'configure' | 'preview' | 'apply' | 'complete';

export function PerformanceAnalyticsApplyFlow({
  onBack,
  onClose,
  currentRole,
  flowType,
  context
}: PerformanceAnalyticsApplyFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>('configure');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  const [filterConfig, setFilterConfig] = useState<FilterConfig>({
    dateRange: 'today',
    customDateFrom: '',
    customDateTo: '',
    metrics: ['productivity', 'quality'],
    departments: ['fulfillment'],
    performanceThreshold: 80,
    includeWeekends: false,
    includeHolidays: false
  });

  const [recommendationConfig, setRecommendationConfig] = useState<RecommendationConfig>({
    priority: 'all',
    category: 'all',
    implementationTime: 'all',
    estimatedImpact: 5,
    autoApply: false,
    notificationPreference: 'email'
  });

  const [patternConfig, setPatternConfig] = useState<PatternConfig>({
    patternType: 'all',
    impact: 'all',
    applyToScheduling: false,
    autoOptimize: false,
    alertThreshold: 15
  });

  const [exportConfig, setExportConfig] = useState<ExportConfig>({
    format: 'xlsx',
    dateRange: 'today',
    includeCharts: true,
    includeRecommendations: true,
    includeTrends: true,
    includePatterns: true,
    includeAchievements: false,
    customDateFrom: '',
    customDateTo: '',
    fileName: ''
  });

  const [settingsConfig, setSettingsConfig] = useState<SettingsConfig>({
    refreshInterval: 30,
    alertsEnabled: true,
    emailNotifications: true,
    performanceTargets: {
      productivity: 85,
      quality: 95,
      efficiency: 90
    },
    displayPreferences: {
      showTrends: true,
      showPatterns: true,
      showRecommendations: true,
      compactView: false
    }
  });

  useEffect(() => {
    // Initialize with context if provided
    if (context) {
      switch (flowType) {
        case 'filter':
          setFilterConfig(prev => ({ ...prev, ...context }));
          break;
        case 'recommendation':
          setRecommendationConfig(prev => ({ ...prev, ...context }));
          break;
        case 'pattern':
          setPatternConfig(prev => ({ ...prev, ...context }));
          break;
        case 'export':
          setExportConfig(prev => ({ ...prev, ...context }));
          break;
        case 'settings':
          setSettingsConfig(prev => ({ ...prev, ...context }));
          break;
      }
    }

    // Set default filename for export
    if (flowType === 'export') {
      const dateStr = new Date().toISOString().split('T')[0];
      const rolePrefix = currentRole.replace('-', '_');
      setExportConfig(prev => ({
        ...prev,
        fileName: `${rolePrefix}_performance_analytics_${dateStr}`
      }));
    }
  }, [flowType, context, currentRole]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getFlowTitle = () => {
    switch (flowType) {
      case 'filter': return 'Apply Analytics Filters';
      case 'recommendation': return 'Apply Recommendations';
      case 'pattern': return 'Apply Performance Patterns';
      case 'export': return 'Export Analytics Data';
      case 'settings': return 'Analytics Settings';
      default: return 'Analytics Configuration';
    }
  };

  const getFlowDescription = () => {
    switch (flowType) {
      case 'filter': return 'Configure analytics filters and data parameters';
      case 'recommendation': return 'Apply performance improvement recommendations';
      case 'pattern': return 'Implement performance pattern optimizations';
      case 'export': return 'Export performance data and analytics';
      case 'settings': return 'Configure analytics display and notification preferences';
      default: return 'Configure analytics options';
    }
  };

  const getFlowIcon = () => {
    switch (flowType) {
      case 'filter': return <Filter className="w-5 h-5" />;
      case 'recommendation': return <Lightbulb className="w-5 h-5" />;
      case 'pattern': return <Target className="w-5 h-5" />;
      case 'export': return <Download className="w-5 h-5" />;
      case 'settings': return <Settings className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  const handleApply = async () => {
    setIsProcessing(true);
    setProcessProgress(0);
    setCurrentStep('apply');

    const steps = [
      { progress: 20, message: 'Validating configuration...' },
      { progress: 40, message: 'Processing analytics data...' },
      { progress: 60, message: 'Applying changes...' },
      { progress: 80, message: 'Updating dashboard...' },
      { progress: 100, message: 'Changes applied successfully!' }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessProgress(step.progress);
    }

    setIsProcessing(false);
    setCurrentStep('complete');

    // Auto-close after 2 seconds
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  const renderFilterConfiguration = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Data Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Date Range */}
          <div className="space-y-2">
            <Label>Date Range</Label>
            <Select value={filterConfig.dateRange} onValueChange={(value) => 
              setFilterConfig(prev => ({ ...prev, dateRange: value }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
            {filterConfig.dateRange === 'custom' && (
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Input
                  type="date"
                  placeholder="From Date"
                  value={filterConfig.customDateFrom}
                  onChange={(e) => setFilterConfig(prev => ({ 
                    ...prev, customDateFrom: e.target.value 
                  }))}
                />
                <Input
                  type="date"
                  placeholder="To Date"
                  value={filterConfig.customDateTo}
                  onChange={(e) => setFilterConfig(prev => ({ 
                    ...prev, customDateTo: e.target.value 
                  }))}
                />
              </div>
            )}
          </div>

          {/* Metrics Selection */}
          <div className="space-y-2">
            <Label>Metrics to Display</Label>
            <div className="grid grid-cols-2 gap-3">
              {['productivity', 'quality', 'efficiency', 'orders'].map((metric) => (
                <div key={metric} className="flex items-center space-x-2">
                  <Checkbox
                    id={metric}
                    checked={filterConfig.metrics.includes(metric)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFilterConfig(prev => ({ 
                          ...prev, 
                          metrics: [...prev.metrics, metric] 
                        }));
                      } else {
                        setFilterConfig(prev => ({ 
                          ...prev, 
                          metrics: prev.metrics.filter(m => m !== metric) 
                        }));
                      }
                    }}
                  />
                  <Label htmlFor={metric} className="capitalize">{metric}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Threshold */}
          <div className="space-y-2">
            <Label>Performance Threshold (%)</Label>
            <Input
              type="number"
              min="0"
              max="100"
              value={filterConfig.performanceThreshold}
              onChange={(e) => setFilterConfig(prev => ({ 
                ...prev, performanceThreshold: parseInt(e.target.value) || 0 
              }))}
            />
          </div>

          {/* Additional Options */}
          <div className="space-y-2">
            <Label>Additional Options</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="weekends"
                  checked={filterConfig.includeWeekends}
                  onCheckedChange={(checked) => setFilterConfig(prev => ({ 
                    ...prev, includeWeekends: !!checked 
                  }))}
                />
                <Label htmlFor="weekends">Include Weekends</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="holidays"
                  checked={filterConfig.includeHolidays}
                  onCheckedChange={(checked) => setFilterConfig(prev => ({ 
                    ...prev, includeHolidays: !!checked 
                  }))}
                />
                <Label htmlFor="holidays">Include Holidays</Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderRecommendationConfiguration = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Recommendation Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Priority Filter */}
          <div className="space-y-2">
            <Label>Priority Level</Label>
            <Select value={recommendationConfig.priority} onValueChange={(value) => 
              setRecommendationConfig(prev => ({ ...prev, priority: value as any }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="high">High Priority Only</SelectItem>
                <SelectItem value="medium">Medium Priority Only</SelectItem>
                <SelectItem value="low">Low Priority Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={recommendationConfig.category} onValueChange={(value) => 
              setRecommendationConfig(prev => ({ ...prev, category: value as any }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="productivity">Productivity</SelectItem>
                <SelectItem value="quality">Quality</SelectItem>
                <SelectItem value="efficiency">Efficiency</SelectItem>
                <SelectItem value="wellbeing">Wellbeing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Implementation Time */}
          <div className="space-y-2">
            <Label>Implementation Time</Label>
            <Select value={recommendationConfig.implementationTime} onValueChange={(value) => 
              setRecommendationConfig(prev => ({ ...prev, implementationTime: value as any }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Timeframes</SelectItem>
                <SelectItem value="immediate">Immediate</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Minimum Impact */}
          <div className="space-y-2">
            <Label>Minimum Estimated Impact (%)</Label>
            <Input
              type="number"
              min="0"
              max="100"
              value={recommendationConfig.estimatedImpact}
              onChange={(e) => setRecommendationConfig(prev => ({ 
                ...prev, estimatedImpact: parseInt(e.target.value) || 0 
              }))}
            />
          </div>

          {/* Auto Apply */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="autoApply"
              checked={recommendationConfig.autoApply}
              onCheckedChange={(checked) => setRecommendationConfig(prev => ({ 
                ...prev, autoApply: !!checked 
              }))}
            />
            <Label htmlFor="autoApply">Auto-apply low-risk recommendations</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPatternConfiguration = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Pattern Application
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Pattern Type */}
          <div className="space-y-2">
            <Label>Pattern Type</Label>
            <Select value={patternConfig.patternType} onValueChange={(value) => 
              setPatternConfig(prev => ({ ...prev, patternType: value as any }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patterns</SelectItem>
                <SelectItem value="peak_hours">Peak Hours</SelectItem>
                <SelectItem value="low_periods">Low Periods</SelectItem>
                <SelectItem value="consistency">Consistency</SelectItem>
                <SelectItem value="fatigue">Fatigue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Impact Filter */}
          <div className="space-y-2">
            <Label>Impact Filter</Label>
            <Select value={patternConfig.impact} onValueChange={(value) => 
              setPatternConfig(prev => ({ ...prev, impact: value as any }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Impact Types</SelectItem>
                <SelectItem value="positive">Positive Impact</SelectItem>
                <SelectItem value="negative">Negative Impact</SelectItem>
                <SelectItem value="neutral">Neutral Impact</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Apply to Scheduling */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="applyScheduling"
              checked={patternConfig.applyToScheduling}
              onCheckedChange={(checked) => setPatternConfig(prev => ({ 
                ...prev, applyToScheduling: !!checked 
              }))}
            />
            <Label htmlFor="applyScheduling">Apply patterns to task scheduling</Label>
          </div>

          {/* Auto Optimize */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="autoOptimize"
              checked={patternConfig.autoOptimize}
              onCheckedChange={(checked) => setPatternConfig(prev => ({ 
                ...prev, autoOptimize: !!checked 
              }))}
            />
            <Label htmlFor="autoOptimize">Enable automatic optimization</Label>
          </div>

          {/* Alert Threshold */}
          <div className="space-y-2">
            <Label>Performance Drop Alert Threshold (%)</Label>
            <Input
              type="number"
              min="0"
              max="50"
              value={patternConfig.alertThreshold}
              onChange={(e) => setPatternConfig(prev => ({ 
                ...prev, alertThreshold: parseInt(e.target.value) || 0 
              }))}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderExportConfiguration = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Export Format */}
          <div className="space-y-2">
            <Label>Export Format</Label>
            <Select value={exportConfig.format} onValueChange={(value) => 
              setExportConfig(prev => ({ ...prev, format: value }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
                <SelectItem value="csv">CSV (.csv)</SelectItem>
                <SelectItem value="pdf">PDF Report (.pdf)</SelectItem>
                <SelectItem value="png">Chart Image (.png)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range */}
          <div className="space-y-2">
            <Label>Date Range</Label>
            <Select value={exportConfig.dateRange} onValueChange={(value) => 
              setExportConfig(prev => ({ ...prev, dateRange: value }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Include Options */}
          <div className="space-y-2">
            <Label>Include in Export</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="charts"
                  checked={exportConfig.includeCharts}
                  onCheckedChange={(checked) => setExportConfig(prev => ({ 
                    ...prev, includeCharts: !!checked 
                  }))}
                />
                <Label htmlFor="charts">Charts and Graphs</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="recommendations"
                  checked={exportConfig.includeRecommendations}
                  onCheckedChange={(checked) => setExportConfig(prev => ({ 
                    ...prev, includeRecommendations: !!checked 
                  }))}
                />
                <Label htmlFor="recommendations">Recommendations</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="trends"
                  checked={exportConfig.includeTrends}
                  onCheckedChange={(checked) => setExportConfig(prev => ({ 
                    ...prev, includeTrends: !!checked 
                  }))}
                />
                <Label htmlFor="trends">Trend Analysis</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="patterns"
                  checked={exportConfig.includePatterns}
                  onCheckedChange={(checked) => setExportConfig(prev => ({ 
                    ...prev, includePatterns: !!checked 
                  }))}
                />
                <Label htmlFor="patterns">Performance Patterns</Label>
              </div>
            </div>
          </div>

          {/* File Name */}
          <div className="space-y-2">
            <Label>File Name</Label>
            <Input
              value={exportConfig.fileName}
              onChange={(e) => setExportConfig(prev => ({ 
                ...prev, fileName: e.target.value 
              }))}
              placeholder="Enter filename"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettingsConfiguration = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Analytics Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Refresh Interval */}
          <div className="space-y-2">
            <Label>Auto Refresh Interval (seconds)</Label>
            <Select value={settingsConfig.refreshInterval.toString()} onValueChange={(value) => 
              setSettingsConfig(prev => ({ ...prev, refreshInterval: parseInt(value) }))
            }>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 seconds</SelectItem>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
                <SelectItem value="300">5 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Performance Targets */}
          <div className="space-y-2">
            <Label>Performance Targets</Label>
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between">
                <span>Productivity Target (%)</span>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={settingsConfig.performanceTargets.productivity}
                  onChange={(e) => setSettingsConfig(prev => ({
                    ...prev,
                    performanceTargets: {
                      ...prev.performanceTargets,
                      productivity: parseInt(e.target.value) || 0
                    }
                  }))}
                  className="w-20"
                />
              </div>
              <div className="flex items-center justify-between">
                <span>Quality Target (%)</span>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={settingsConfig.performanceTargets.quality}
                  onChange={(e) => setSettingsConfig(prev => ({
                    ...prev,
                    performanceTargets: {
                      ...prev.performanceTargets,
                      quality: parseInt(e.target.value) || 0
                    }
                  }))}
                  className="w-20"
                />
              </div>
              <div className="flex items-center justify-between">
                <span>Efficiency Target (%)</span>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={settingsConfig.performanceTargets.efficiency}
                  onChange={(e) => setSettingsConfig(prev => ({
                    ...prev,
                    performanceTargets: {
                      ...prev.performanceTargets,
                      efficiency: parseInt(e.target.value) || 0
                    }
                  }))}
                  className="w-20"
                />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-2">
            <Label>Notifications</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="alerts"
                  checked={settingsConfig.alertsEnabled}
                  onCheckedChange={(checked) => setSettingsConfig(prev => ({ 
                    ...prev, alertsEnabled: !!checked 
                  }))}
                />
                <Label htmlFor="alerts">Enable Performance Alerts</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="email"
                  checked={settingsConfig.emailNotifications}
                  onCheckedChange={(checked) => setSettingsConfig(prev => ({ 
                    ...prev, emailNotifications: !!checked 
                  }))}
                />
                <Label htmlFor="email">Email Notifications</Label>
              </div>
            </div>
          </div>

          {/* Display Preferences */}
          <div className="space-y-2">
            <Label>Display Preferences</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="trends"
                  checked={settingsConfig.displayPreferences.showTrends}
                  onCheckedChange={(checked) => setSettingsConfig(prev => ({
                    ...prev,
                    displayPreferences: {
                      ...prev.displayPreferences,
                      showTrends: !!checked
                    }
                  }))}
                />
                <Label htmlFor="trends">Show Trends Tab</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="patterns"
                  checked={settingsConfig.displayPreferences.showPatterns}
                  onCheckedChange={(checked) => setSettingsConfig(prev => ({
                    ...prev,
                    displayPreferences: {
                      ...prev.displayPreferences,
                      showPatterns: !!checked
                    }
                  }))}
                />
                <Label htmlFor="patterns">Show Patterns Tab</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="recommendations"
                  checked={settingsConfig.displayPreferences.showRecommendations}
                  onCheckedChange={(checked) => setSettingsConfig(prev => ({
                    ...prev,
                    displayPreferences: {
                      ...prev.displayPreferences,
                      showRecommendations: !!checked
                    }
                  }))}
                />
                <Label htmlFor="recommendations">Show Recommendations</Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPreviewStep = () => {
    const getPreviewContent = () => {
      switch (flowType) {
        case 'filter':
          return (
            <div className="space-y-4">
              <h4 className="font-medium">Filter Summary</h4>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <p><span className="font-medium">Date Range:</span> {filterConfig.dateRange}</p>
                <p><span className="font-medium">Metrics:</span> {filterConfig.metrics.join(', ')}</p>
                <p><span className="font-medium">Threshold:</span> {filterConfig.performanceThreshold}%</p>
              </div>
            </div>
          );
        case 'recommendation':
          return (
            <div className="space-y-4">
              <h4 className="font-medium">Recommendation Settings</h4>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <p><span className="font-medium">Priority:</span> {recommendationConfig.priority}</p>
                <p><span className="font-medium">Category:</span> {recommendationConfig.category}</p>
                <p><span className="font-medium">Auto Apply:</span> {recommendationConfig.autoApply ? 'Yes' : 'No'}</p>
              </div>
            </div>
          );
        case 'export':
          return (
            <div className="space-y-4">
              <h4 className="font-medium">Export Configuration</h4>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <p><span className="font-medium">Format:</span> {exportConfig.format.toUpperCase()}</p>
                <p><span className="font-medium">Date Range:</span> {exportConfig.dateRange}</p>
                <p><span className="font-medium">File Name:</span> {exportConfig.fileName}</p>
              </div>
            </div>
          );
        default:
          return <p>Configuration ready to apply</p>;
      }
    };

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Configuration Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            {getPreviewContent()}
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button 
            onClick={handleApply}
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF]"
          >
            Apply Configuration
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" onClick={() => setCurrentStep('configure')}>
            Back to Configure
          </Button>
        </div>
      </div>
    );
  };

  const renderApplyStep = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            Applying Changes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={processProgress} className="w-full" />
            <p className="text-center text-muted-foreground">
              {processProgress < 100 ? 'Processing...' : 'Configuration applied successfully!'}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderCompleteStep = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Configuration Applied Successfully
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-900">Changes Applied!</h3>
              <p className="text-muted-foreground">
                Your analytics configuration has been updated successfully.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const getStepProgress = () => {
    const steps = ['configure', 'preview', 'apply', 'complete'];
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100;
  };

  return (
    <div className="h-full flex flex-col max-h-[90vh]">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-slate-50 to-gray-50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              {getFlowIcon()}
              {getFlowTitle()}
            </h2>
            <p className="text-sm text-muted-foreground">{getFlowDescription()}</p>
          </div>
          <Badge variant="secondary" className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
            Step {['configure', 'preview', 'apply', 'complete'].indexOf(currentStep) + 1} of 4
          </Badge>
        </div>
        
        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={getStepProgress()} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Configure</span>
            <span>Preview</span>
            <span>Apply</span>
            <span>Complete</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden min-h-0">
        <ScrollArea className="h-full">
          <div className="p-4 pb-6">
            {currentStep === 'configure' && (
              <>
                {flowType === 'filter' && renderFilterConfiguration()}
                {flowType === 'recommendation' && renderRecommendationConfiguration()}
                {flowType === 'pattern' && renderPatternConfiguration()}
                {flowType === 'export' && renderExportConfiguration()}
                {flowType === 'settings' && renderSettingsConfiguration()}
                
                {currentStep === 'configure' && (
                  <div className="mt-6 flex gap-3">
                    <Button 
                      onClick={() => setCurrentStep('preview')}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600"
                    >
                      Preview Configuration
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button variant="outline" onClick={onBack}>
                      Cancel
                    </Button>
                  </div>
                )}
              </>
            )}
            {currentStep === 'preview' && renderPreviewStep()}
            {currentStep === 'apply' && renderApplyStep()}
            {currentStep === 'complete' && renderCompleteStep()}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
