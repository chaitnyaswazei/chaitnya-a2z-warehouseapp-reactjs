import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Progress } from "./ui/progress";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Target,
  Gauge,
  Zap,
  Award,
  AlertTriangle,
  Info,
  ChevronRight,
  BarChart3,
  LineChart,
  PieChart,
  Lightbulb,
  Clock,
  Users,
  Trophy,
  Star,
  Download,
  FileText,
  Image,
  FileSpreadsheet,
  Calendar,
  CheckCircle,
  RefreshCw,
  X,
  Filter,
  Settings,
  Shield
} from "lucide-react";
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadialBarChart,
  RadialBar,
  Legend,
  Pie,
  PieChart as RechartsPieChart,
  Cell
} from "recharts";
import { UserRole } from "../App";
import { PerformanceAnalyticsApplyFlow } from "./flows/analytics/PerformanceAnalyticsApplyFlow";
import { FulfillmentPerformanceCard } from "./FulfillmentPerformanceCard";
import { ManagerPerformanceCard } from "./ManagerPerformanceCard";
import { AdminPerformanceCard } from "./AdminPerformanceCard";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";

interface PerformanceAnalyticsProps {
  currentRole: UserRole;
  timePeriod: string;
}

interface HourlyPerformanceData {
  timestamp: string;
  productivity: number;
  quality: number;
  ordersProcessed: number;
  errorsCount: number;
  breakDuration: number;
  efficiency: number;
  target: number;
}

interface TrendAnalysis {
  metric: string;
  trend: 'improving' | 'declining' | 'stable';
  duration: string;
  projection: number;
  confidence: number;
  impact: 'positive' | 'negative' | 'neutral';
}

interface PerformancePattern {
  type: 'peak_hours' | 'low_periods' | 'consistency' | 'fatigue';
  description: string;
  impact: 'positive' | 'negative' | 'neutral';
  suggestion: string;
  timeRange: string;
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: 'productivity' | 'quality' | 'efficiency' | 'wellbeing';
  estimatedImpact: number;
  timeToImplement: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt: Date;
  type: 'milestone' | 'streak' | 'improvement' | 'excellence';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

export function PerformanceAnalytics({ currentRole, timePeriod }: PerformanceAnalyticsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [selectedMetric, setSelectedMetric] = useState("productivity");
  const [timeRange, setTimeRange] = useState("today");
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showApplyFlow, setShowApplyFlow] = useState(false);
  const [currentApplyFlowType, setCurrentApplyFlowType] = useState<'filter' | 'recommendation' | 'pattern' | 'export' | 'settings'>('filter');
  const [applyFlowContext, setApplyFlowContext] = useState<Record<string, unknown> | null>(null);
  const [exportConfig, setExportConfig] = useState({
    format: "xlsx",
    dateRange: "today",
    includeCharts: true,
    includeRecommendations: true,
    includeTrends: true,
    includePatterns: true,
    includeAchievements: false,
    customDateFrom: "",
    customDateTo: "",
    fileName: ""
  });
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  // Realistic warehouse performance data generation based on role
  const generateHourlyData = (): HourlyPerformanceData[] => {
    // More realistic warehouse performance patterns with actual productivity dips
    const baseData = [
      { time: "08:00", base: 72, target: 75 }, // Slow start as staff arrive
      { time: "09:00", base: 89, target: 75 }, // Peak morning productivity
      { time: "10:00", base: 92, target: 75 }, // Continued high performance
      { time: "11:00", base: 88, target: 75 }, // Slight decline pre-lunch
      { time: "12:00", base: 65, target: 75 }, // Lunch hour dip
      { time: "13:00", base: 71, target: 75 }, // Post-lunch recovery
      { time: "14:00", base: 86, target: 75 }, // Afternoon peak
      { time: "15:00", base: 83, target: 75 }, // Maintaining productivity
      { time: "16:00", base: 78, target: 75 }, // End-of-day fatigue
      { time: "17:00", base: 74, target: 75 }  // Day wrap-up
    ];

    return baseData.map(item => ({
      timestamp: item.time,
      productivity: Math.max(45, Math.min(100, item.base + (Math.random() * 6 - 3))),
      quality: Math.max(85, Math.min(100, 94 + (Math.random() * 4 - 2))), // Quality typically high in warehouse ops
      ordersProcessed: Math.floor((item.base / 12) + (Math.random() * 4)), // More realistic order volumes
      errorsCount: Math.floor(Math.random() * 2 + (item.base < 75 ? 1 : 0)), // More errors during low productivity
      breakDuration: item.time === "12:00" ? 30 : Math.random() * 10, // Proper lunch break
      efficiency: Math.max(50, Math.min(100, item.base + (Math.random() * 6 - 3))),
      target: item.target
    }));
  };

  const getTrendAnalysis = (): TrendAnalysis[] => {
    const roleBasedTrends = {
      'fulfillment-staff': [
        {
          metric: "Pick Rate",
          trend: 'improving' as const,
          duration: "Last 7 days",
          projection: 84.2,
          confidence: 87,
          impact: 'positive' as const
        },
        {
          metric: "Order Accuracy",
          trend: 'stable' as const,
          duration: "Last 14 days",
          projection: 96.8,
          confidence: 92,
          impact: 'positive' as const
        },
        {
          metric: "Items per Hour",
          trend: 'improving' as const,
          duration: "Last 30 days",
          projection: 127.5,
          confidence: 85,
          impact: 'positive' as const
        }
      ],
      'warehouse-manager': [
        {
          metric: "Team Throughput",
          trend: 'improving' as const,
          duration: "Last 7 days",
          projection: 87.4,
          confidence: 89,
          impact: 'positive' as const
        },
        {
          metric: "Warehouse Capacity Utilization",
          trend: 'stable' as const,
          duration: "Last 14 days",
          projection: 78.3,
          confidence: 91,
          impact: 'positive' as const
        },
        {
          metric: "On-Time Shipment Rate",
          trend: 'improving' as const,
          duration: "Last 30 days",
          projection: 94.2,
          confidence: 94,
          impact: 'positive' as const
        }
      ],
      'super-admin': [
        {
          metric: "WMS System Uptime",
          trend: 'stable' as const,
          duration: "Last 7 days",
          projection: 99.7,
          confidence: 96,
          impact: 'positive' as const
        },
        {
          metric: "Cross-Dock Efficiency",
          trend: 'improving' as const,
          duration: "Last 14 days",
          projection: 89.1,
          confidence: 88,
          impact: 'positive' as const
        },
        {
          metric: "Inventory Accuracy",
          trend: 'stable' as const,
          duration: "Last 30 days",
          projection: 98.4,
          confidence: 97,
          impact: 'positive' as const
        }
      ]
    };

    return roleBasedTrends[currentRole];
  };

  const getPerformancePatterns = (): PerformancePattern[] => {
    const roleBasedPatterns = {
      'fulfillment-staff': [
        {
          type: 'peak_hours' as const,
          description: "Highest pick rates during 9-11 AM and 2-4 PM shifts",
          impact: 'positive' as const,
          suggestion: "Schedule complex tasks during peak hours",
          timeRange: "9:00 AM - 11:00 AM, 2:00 PM - 4:00 PM"
        },
        {
          type: 'low_periods' as const,
          description: "Lower throughput during lunch rotation (12-1 PM)",
          impact: 'negative' as const,
          suggestion: "Consider light tasks or team meetings post-lunch",
          timeRange: "12:30 PM - 1:30 PM"
        },
        {
          type: 'consistency' as const,
          description: "Consistent pick accuracy across all time periods",
          impact: 'positive' as const,
          suggestion: "Maintain current workflow patterns",
          timeRange: "All working hours"
        }
      ],
      'warehouse-manager': [
        {
          type: 'peak_hours' as const,
          description: "Team performs best during morning hours",
          impact: 'positive' as const,
          suggestion: "Assign priority orders during 8-11 AM window",
          timeRange: "8:00 AM - 11:00 AM"
        },
        {
          type: 'fatigue' as const,
          description: "Team efficiency drops in late afternoon",
          impact: 'negative' as const,
          suggestion: "Implement rotating schedules or additional breaks",
          timeRange: "4:00 PM - 5:00 PM"
        }
      ],
      'super-admin': [
        {
          type: 'consistency' as const,
          description: "System performance remains stable across all hours",
          impact: 'positive' as const,
          suggestion: "Continue current monitoring and maintenance schedule",
          timeRange: "24/7"
        },
        {
          type: 'peak_hours' as const,
          description: "Highest system utilization during business hours",
          impact: 'positive' as const,
          suggestion: "Schedule maintenance during off-peak hours",
          timeRange: "9:00 AM - 5:00 PM"
        }
      ]
    };

    return roleBasedPatterns[currentRole];
  };

  const getRecommendations = (): Recommendation[] => {
    const roleBasedRecommendations = {
      'fulfillment-staff': [
        {
          id: "rec_001",
          title: "Optimize Break Timing",
          description: "Take breaks before productivity naturally dips to maintain consistent performance",
          priority: 'medium' as const,
          category: 'wellbeing' as const,
          estimatedImpact: 8,
          timeToImplement: "Immediate"
        },
        {
          id: "rec_002",
          title: "Prioritize Multi-SKU Orders Early",
          description: "Process complex multi-item orders during 9-11 AM when accuracy is highest",
          priority: 'high' as const,
          category: 'productivity' as const,
          estimatedImpact: 12,
          timeToImplement: "Tomorrow"
        },
        {
          id: "rec_003",
          title: "Implement Cycle Count Verification",
          description: "Add spot-check verification for picks after 3 PM to maintain accuracy",
          priority: 'medium' as const,
          category: 'quality' as const,
          estimatedImpact: 8,
          timeToImplement: "This week"
        }
      ],
      'warehouse-manager': [
        {
          id: "rec_001",
          title: "Shift Overlap Optimization",
          description: "Implement 30-min overlap between shifts to reduce productivity gaps",
          priority: 'high' as const,
          category: 'efficiency' as const,
          estimatedImpact: 15,
          timeToImplement: "Next week"
        },
        {
          id: "rec_002",
          title: "Wave Planning Enhancement",
          description: "Schedule critical/express orders during morning peak hours (9-11 AM)",
          priority: 'high' as const,
          category: 'productivity' as const,
          estimatedImpact: 18,
          timeToImplement: "Tomorrow"
        }
      ],
      'super-admin': [
        {
          id: "rec_001",
          title: "Predictive Maintenance Window",
          description: "Schedule system maintenance during identified low-usage periods",
          priority: 'medium' as const,
          category: 'efficiency' as const,
          estimatedImpact: 25,
          timeToImplement: "Next maintenance cycle"
        },
        {
          id: "rec_002",
          title: "Resource Auto-Scaling",
          description: "Implement auto-scaling during peak business hours for optimal performance",
          priority: 'high' as const,
          category: 'productivity' as const,
          estimatedImpact: 30,
          timeToImplement: "Next sprint"
        }
      ]
    };

    return roleBasedRecommendations[currentRole];
  };

  const getAchievements = (): Achievement[] => {
    const roleBasedAchievements = {
      'fulfillment-staff': [
        {
          id: "ach_001",
          title: "Pick Rate Champion",
          description: "Exceeded 120 items/hour for 5 consecutive days",
          unlockedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          type: 'streak' as const,
          icon: Trophy,
          color: "text-amber-600"
        },
        {
          id: "ach_002",
          title: "Zero Error Week",
          description: "Perfect order accuracy - no mispicks for 7 days",
          unlockedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
          type: 'excellence' as const,
          icon: Star,
          color: "text-blue-600"
        }
      ],
      'warehouse-manager': [
        {
          id: "ach_001",
          title: "Team Performance Leader",
          description: "Led team to 95%+ SLA compliance this month",
          unlockedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
          type: 'milestone' as const,
          icon: Award,
          color: "text-violet-600"
        },
        {
          id: "ach_002",
          title: "Cost Optimization Expert",
          description: "Reduced operational costs by 8% through process improvements",
          unlockedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
          type: 'improvement' as const,
          icon: Trophy,
          color: "text-emerald-600"
        }
      ],
      'super-admin': [
        {
          id: "ach_001",
          title: "System Reliability Expert",
          description: "Maintained 99.9% WMS uptime for the quarter",
          unlockedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
          type: 'excellence' as const,
          icon: Star,
          color: "text-blue-600"
        },
        {
          id: "ach_002",
          title: "Innovation Driver",
          description: "Successfully deployed 3 automation improvements this quarter",
          unlockedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 2 weeks ago
          type: 'milestone' as const,
          icon: Award,
          color: "text-violet-600"
        }
      ]
    };

    return roleBasedAchievements[currentRole] || roleBasedAchievements['fulfillment-staff'];
  };

  const hourlyData = generateHourlyData();
  const trends = getTrendAnalysis();
  const patterns = getPerformancePatterns();
  const recommendations = getRecommendations();
  const achievements = getAchievements();

  const getCurrentMetrics = () => {
    const latest = hourlyData[hourlyData.length - 1];
    return {
      productivity: latest?.productivity || 0,
      quality: latest?.quality || 0,
      efficiency: latest?.efficiency || 0,
      ordersProcessed: hourlyData.reduce((sum, item) => sum + item.ordersProcessed, 0)
    };
  };

  const currentMetrics = getCurrentMetrics();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-200 dark:border-red-800/50 bg-transparent dark:bg-red-950/20/80 text-red-700';
      case 'medium': return 'border-orange-200 dark:border-orange-800/50 bg-transparent dark:bg-orange-950/20/80 text-orange-700';
      case 'low': return 'border-blue-200 dark:border-blue-800/50 bg-transparent dark:bg-blue-950/20/80 text-blue-700';
      default: return 'border-border/50 bg-muted/80 text-muted-foreground';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-emerald-600" />;
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-600" />;
      case 'stable': return <Target className="w-4 h-4 text-blue-600" />;
      default: return <Target className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getPatternIcon = (type: string) => {
    switch (type) {
      case 'peak_hours': return <Zap className="w-4 h-4 text-amber-600" />;
      case 'low_periods': return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'consistency': return <Target className="w-4 h-4 text-emerald-600" />;
      case 'fatigue': return <Clock className="w-4 h-4 text-red-600" />;
      default: return <Info className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const handleExportClick = () => {
    setShowExportDialog(true);
    // Set default filename based on current role and date
    const dateStr = new Date().toISOString().split('T')[0];
    const rolePrefix = currentRole.replace('-', '_');
    setExportConfig(prev => ({
      ...prev,
      fileName: `${rolePrefix}_performance_analytics_${dateStr}`
    }));
  };

  const handleApplyFlow = (flowType: 'filter' | 'recommendation' | 'pattern' | 'export' | 'settings', context?: Record<string, unknown>) => {
    setCurrentApplyFlowType(flowType);
    setApplyFlowContext(context ?? null);
    setShowApplyFlow(true);
  };

  const closeApplyFlow = () => {
    setShowApplyFlow(false);
    setApplyFlowContext(null);
  };

  const getExportFormatIcon = (format: string) => {
    switch (format) {
      case 'xlsx': return <FileSpreadsheet className="w-4 h-4" />;
      case 'csv': return <FileText className="w-4 h-4" />;
      case 'pdf': return <FileText className="w-4 h-4" />;
      case 'png': return <Image className="w-4 h-4" />;
      default: return <Download className="w-4 h-4" />;
    }
  };

  const simulateExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    setExportComplete(false);

    // Simulate export progress
    const steps = [
      { progress: 15, message: "Collecting performance data..." },
      { progress: 30, message: "Processing analytics..." },
      { progress: 45, message: "Generating charts..." },
      { progress: 60, message: "Compiling trends..." },
      { progress: 75, message: "Formatting report..." },
      { progress: 90, message: "Finalizing export..." },
      { progress: 100, message: "Export complete!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setExportProgress(step.progress);
    }

    // Simulate file download
    const blob = new Blob(['Sample export data'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exportConfig.fileName}.${exportConfig.format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setIsExporting(false);
    setExportComplete(true);

    // Auto-close after 2 seconds
    setTimeout(() => {
      setShowExportDialog(false);
      setExportComplete(false);
      setExportProgress(0);
    }, 2000);
  };

  const getDateRangeOptions = () => {
    switch (currentRole) {
      case 'fulfillment-staff':
        return [
          { value: "today", label: "Today" },
          { value: "week", label: "This Week" },
          { value: "month", label: "This Month" },
          { value: "custom", label: "Custom Range" }
        ];
      case 'warehouse-manager':
        return [
          { value: "today", label: "Today" },
          { value: "week", label: "This Week" },
          { value: "month", label: "This Month" },
          { value: "quarter", label: "This Quarter" },
          { value: "custom", label: "Custom Range" }
        ];
      case 'super-admin':
        return [
          { value: "today", label: "Today" },
          { value: "week", label: "This Week" },
          { value: "month", label: "This Month" },
          { value: "quarter", label: "This Quarter" },
          { value: "year", label: "This Year" },
          { value: "custom", label: "Custom Range" }
        ];
      default:
        return [
          { value: "today", label: "Today" },
          { value: "week", label: "This Week" },
          { value: "custom", label: "Custom Range" }
        ];
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading} minHeight="auto">
    <>
      {/* Render role-specific performance card */}
      {currentRole === "fulfillment-staff" && <FulfillmentPerformanceCard currentRole={currentRole} timePeriod={timePeriod} />}
      {currentRole === "warehouse-manager" && <ManagerPerformanceCard currentRole={currentRole} timePeriod={timePeriod} />}
      {currentRole === "super-admin" && <AdminPerformanceCard currentRole={currentRole} timePeriod={timePeriod} />}

      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col p-0">
          <DialogTitle className="sr-only">Export Performance Analytics</DialogTitle>
          <DialogDescription className="sr-only">
            Configure and export your performance analytics data in various formats with customizable options.
          </DialogDescription>

          {/* Fixed Header */}
          <div className="flex-shrink-0 border-b bg-card p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
                  <Download className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    Export Analytics Report
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Customize your performance data export
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <ScrollArea className="h-[500px]">
                <div className="p-6 space-y-6">
                  {!isExporting && !exportComplete ? (
                    <>
                      {/* Export Format Selection */}
                      <div className="space-y-4">
                        <h3 className="font-medium text-foreground">Export Format</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { value: "xlsx", label: "Excel Spreadsheet", description: "Comprehensive data with charts" },
                            { value: "csv", label: "CSV File", description: "Raw data for analysis" },
                            { value: "pdf", label: "PDF Report", description: "Formatted report document" },
                            { value: "png", label: "Chart Image", description: "Visual charts only" }
                          ].map((format) => (
                            <div key={format.value}
                                 className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                                   exportConfig.format === format.value
                                     ? 'border-[#568EF5] bg-[#568EF5]/5'
                                     : 'border-border hover:border-border'
                                 }`}
                                 onClick={() => setExportConfig(prev => ({ ...prev, format: format.value }))}
                            >
                              <div className="flex items-center gap-3">
                                {getExportFormatIcon(format.value)}
                                <div className="flex-1">
                                  <div className="font-medium text-sm">{format.label}</div>
                                  <div className="text-xs text-muted-foreground">{format.description}</div>
                                </div>
                                {exportConfig.format === format.value && (
                                  <CheckCircle className="w-4 h-4 text-[#568EF5]" />
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Date Range Selection */}
                      <div className="space-y-4">
                        <h3 className="font-medium text-foreground">Date Range</h3>
                        <Select
                          value={exportConfig.dateRange}
                          onValueChange={(value: string) => setExportConfig(prev => ({ ...prev, dateRange: value }))}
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

                        {exportConfig.dateRange === "custom" && (
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="dateFrom">From Date</Label>
                              <Input
                                id="dateFrom"
                                type="date"
                                value={exportConfig.customDateFrom}
                                onChange={(e) => setExportConfig(prev => ({ ...prev, customDateFrom: e.target.value }))}
                              />
                            </div>
                            <div>
                              <Label htmlFor="dateTo">To Date</Label>
                              <Input
                                id="dateTo"
                                type="date"
                                value={exportConfig.customDateTo}
                                onChange={(e) => setExportConfig(prev => ({ ...prev, customDateTo: e.target.value }))}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Content Options */}
                      <div className="space-y-4">
                        <h3 className="font-medium text-foreground">Include in Export</h3>
                        <div className="space-y-3">
                          {[
                            { key: "includeCharts", label: "Performance Charts", description: "Visual charts and graphs" },
                            { key: "includeRecommendations", label: "AI Recommendations", description: "Actionable insights and suggestions" },
                            { key: "includeTrends", label: "Trend Analysis", description: "Performance trend data" },
                            { key: "includePatterns", label: "Performance Patterns", description: "Behavioral patterns and insights" },
                            { key: "includeAchievements", label: "Achievements", description: "Recent achievements and milestones" }
                          ].map((option) => (
                            <div key={option.key} className="flex items-start space-x-3 p-3 border rounded-lg">
                              <Checkbox
                                id={option.key}
                                checked={exportConfig[option.key as keyof typeof exportConfig] as boolean}
                                onCheckedChange={(checked: boolean) =>
                                  setExportConfig(prev => ({ ...prev, [option.key]: checked }))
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
                        </div>
                      </div>

                      {/* File Name */}
                      <div className="space-y-2">
                        <Label htmlFor="fileName">File Name</Label>
                        <Input
                          id="fileName"
                          value={exportConfig.fileName}
                          onChange={(e) => setExportConfig(prev => ({ ...prev, fileName: e.target.value }))}
                          placeholder="Enter file name"
                        />
                        <div className="text-xs text-muted-foreground">
                          File will be saved as: {exportConfig.fileName}.{exportConfig.format}
                        </div>
                      </div>

                      {/* Export Summary */}
                      <div className="p-4 bg-muted rounded-lg border">
                        <h4 className="font-medium text-foreground mb-2">Export Summary</h4>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div>Format: {exportConfig.format.toUpperCase()}</div>
                          <div>Date Range: {getDateRangeOptions().find(opt => opt.value === exportConfig.dateRange)?.label}</div>
                          <div>Role: {currentRole.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</div>
                          <div>
                            Sections: {[
                              exportConfig.includeCharts && "Charts",
                              exportConfig.includeRecommendations && "Recommendations",
                              exportConfig.includeTrends && "Trends",
                              exportConfig.includePatterns && "Patterns",
                              exportConfig.includeAchievements && "Achievements"
                            ].filter(Boolean).join(", ")}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : isExporting ? (
                    /* Export Progress */
                    <div className="space-y-6 text-center py-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-full flex items-center justify-center mx-auto">
                        <RefreshCw className="w-8 h-8 text-white animate-spin" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-foreground mb-2">Exporting Your Report</h3>
                        <p className="text-muted-foreground mb-4">
                          {exportProgress < 100 ? "Please wait while we prepare your analytics report..." : "Export complete!"}
                        </p>
                        <div className="space-y-3">
                          <Progress value={exportProgress} className="w-full max-w-md mx-auto" />
                          <div className="text-sm text-muted-foreground">{exportProgress}% complete</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Export Complete */
                    <div className="space-y-6 text-center py-8">
                      <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-foreground mb-2">Export Successful!</h3>
                        <p className="text-muted-foreground mb-4">
                          Your performance analytics report has been downloaded successfully.
                        </p>
                        <div className="p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800 text-sm text-green-800 dark:text-green-400">
                          File: {exportConfig.fileName}.{exportConfig.format}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </ScrollArea>
          </div>

          {/* Fixed Footer */}
          {!isExporting && !exportComplete && (
            <div className="flex-shrink-0 border-t p-4">
              <div className="flex gap-3 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setShowExportDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={simulateExport}
                  disabled={!exportConfig.fileName}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Apply Flow Dialog */}
      <Dialog open={showApplyFlow} onOpenChange={setShowApplyFlow}>
        <DialogContent className="max-w-4xl h-[85vh] p-0">
          <DialogTitle className="sr-only">
            Apply Analytics Configuration
          </DialogTitle>
          <DialogDescription className="sr-only">
            Configure and apply analytics settings, filters, and recommendations
          </DialogDescription>
          <PerformanceAnalyticsApplyFlow
            onBack={closeApplyFlow}
            onClose={closeApplyFlow}
            currentRole={currentRole}
            flowType={currentApplyFlowType}
            context={applyFlowContext ?? undefined}
          />
        </DialogContent>
      </Dialog>
    </>
    </AsyncDataContainer>
  );
}
