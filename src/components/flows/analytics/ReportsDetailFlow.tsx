import React, { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import {
  FileText,
  Calendar,
  Clock,
  User,
  Mail,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  X,
  Maximize2,
  ChevronDown,
  ChevronRight,
  Target,
  Activity,
  Package,
  Truck,
  FileSpreadsheet
} from "lucide-react";
import { UserRole } from "../../../App";

interface ReportMetrics {
  ordersProcessed?: { value: number; change: string; trend: string };
  avgProcessingTime?: { value: string; change: string; trend: string };
  fulfillmentAccuracy?: { value: string; change: string; trend: string };
  deviceUptime?: { value: string; change: string; trend: string };
}

interface ReportSection {
  id: string;
  title: string;
  content?: string;
  expanded?: boolean;
}

interface ReportData {
  id?: string;
  title?: string;
  type?: string;
  description?: string;
  generatedAt?: string;
  generatedBy?: string;
  status?: string;
  size?: string;
  format?: string;
  schedule?: string;
  recipients?: string[];
  metrics?: ReportMetrics;
  sections?: ReportSection[];
}

interface ReportsDetailFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  reportData?: ReportData;
}

export function ReportsDetailFlow({ onBack, onClose, currentRole, reportData }: ReportsDetailFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["key-metrics"]));
  const [isLoading, setIsLoading] = useState(true);

  // Default metrics for fallback
  const defaultMetrics = {
    ordersProcessed: { value: 247, change: "+12.5%", trend: "up" },
    avgProcessingTime: { value: "2.4h", change: "-8.3%", trend: "down" },
    fulfillmentAccuracy: { value: "98.7%", change: "+2.1%", trend: "up" },
    deviceUptime: { value: "99.2%", change: "+0.5%", trend: "up" }
  };

  // Default sections for fallback
  const defaultSections = [
    {
      id: "executive-summary",
      title: "Executive Summary",
      content: "Today's operations showed strong performance across all key metrics..."
    },
    {
      id: "key-metrics",
      title: "Key Performance Indicators",
      expanded: true
    },
    {
      id: "operational-details",
      title: "Operational Details"
    },
    {
      id: "recommendations",
      title: "Recommendations & Action Items"
    }
  ];

  // Mock report data if not provided with proper fallbacks
  const report = {
    id: reportData?.id || "RPT-001",
    title: reportData?.title || "Daily Operations Summary",
    type: reportData?.type || "operational",
    description: reportData?.description || "Comprehensive daily warehouse operations report",
    generatedAt: reportData?.generatedAt || "2024-01-15 18:30:00",
    generatedBy: reportData?.generatedBy || "System Scheduler",
    status: reportData?.status || "completed",
    size: reportData?.size || "2.4 MB",
    format: reportData?.format || "PDF",
    schedule: reportData?.schedule || "Daily at 6:00 PM",
    recipients: reportData?.recipients || ["manager@warehouse.com", "ops@warehouse.com"],
    metrics: reportData?.metrics || defaultMetrics,
    sections: reportData?.sections || defaultSections
  };

  const drillDownData = {
    ordersProcessed: {
      hourly: [
        { hour: "06:00", value: 15, target: 12 },
        { hour: "07:00", value: 23, target: 20 },
        { hour: "08:00", value: 28, target: 25 },
        { hour: "09:00", value: 31, target: 28 },
        { hour: "10:00", value: 25, target: 30 },
        { hour: "11:00", value: 35, target: 32 },
        { hour: "12:00", value: 22, target: 28 },
        { hour: "13:00", value: 26, target: 30 },
        { hour: "14:00", value: 29, target: 32 },
        { hour: "15:00", value: 33, target: 30 },
        { hour: "16:00", value: 28, target: 28 },
        { hour: "17:00", value: 24, target: 25 }
      ],
      byCategory: [
        { category: "Hardware Orders", value: 156, percentage: 63.2 },
        { category: "Inventory Adjustments", value: 45, percentage: 18.2 },
        { category: "Device Requests", value: 32, percentage: 13.0 },
        { category: "Returns Processing", value: 14, percentage: 5.6 }
      ]
    }
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const renderMetricCard = (title: string, metric: { value: string | number; change: string; trend: string }, drillDownAvailable = false) => (
    <Card className={`border border-border ${drillDownAvailable ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{metric.value}</p>
            <div className="flex items-center gap-1 mt-1">
              {metric.trend === "up" ? (
                <TrendingUp className="w-3 h-3 text-green-600" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-600" />
              )}
              <span className={`text-xs font-medium ${
                metric.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                {metric.change}
              </span>
              <span className="text-xs text-muted-foreground">vs yesterday</span>
            </div>
          </div>
          {drillDownAvailable && (
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Report Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-xl">{report.title}</CardTitle>
                <p className="text-muted-foreground mt-1">{report.description}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(report.generatedAt).toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {report.generatedBy}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    {report.size}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                {report.status}
              </Badge>
              <Badge variant="outline">
                {report.format}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Key Metrics */}
      {report.metrics && (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Key Performance Metrics</h3>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {report.metrics.ordersProcessed && renderMetricCard("Orders Processed", report.metrics.ordersProcessed, true)}
              {report.metrics.avgProcessingTime && renderMetricCard("Avg Processing Time", report.metrics.avgProcessingTime)}
              {report.metrics.fulfillmentAccuracy && renderMetricCard("Fulfillment Accuracy", report.metrics.fulfillmentAccuracy)}
              {report.metrics.deviceUptime && renderMetricCard("Device Uptime", report.metrics.deviceUptime)}
            </div>
          </AsyncDataContainer>
        </div>
      )}

      {/* Report Sections */}
      {report.sections && report.sections.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Report Sections</h3>
          <div className="space-y-3">
            {report.sections.map(section => (
              <Card key={section.id}>
                <CardContent 
                  className="p-4 cursor-pointer hover:bg-muted transition-colors"
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {expandedSections.has(section.id) ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                      <h4 className="font-medium text-foreground">{section.title}</h4>
                    </div>

                  </div>
                  {expandedSections.has(section.id) && section.content && (
                    <div className="mt-3 ml-7 text-sm text-muted-foreground">
                      {section.content}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderDrillDown = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Orders Processed - Detailed Analysis</h3>
        
        {/* Hourly Breakdown */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Hourly Performance vs Target</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {drillDownData.ordersProcessed.hourly.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-sm font-medium text-muted-foreground">
                    {data.hour}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>Actual: {data.value}</span>
                      <span>Target: {data.target}</span>
                    </div>
                    <div className="relative h-2 bg-gray-200 rounded-full">
                      <div 
                        className={`absolute h-2 rounded-full ${
                          data.value >= data.target ? 'bg-transparent dark:bg-green-950/200' : 'bg-transparent dark:bg-orange-950/200'
                        }`}
                        style={{ width: `${Math.min((data.value / Math.max(data.target, data.value)) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  <div className={`text-sm font-medium ${
                    data.value >= data.target ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {data.value >= data.target ? '+' : ''}{data.value - data.target}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Breakdown by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {drillDownData.ordersProcessed.byCategory.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{category.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{category.value}</span>
                      <Badge variant="secondary" className="text-xs">
                        {category.percentage}%
                      </Badge>
                    </div>
                  </div>
                  <Progress value={category.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Report Generation History</h3>
        
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-200">
              {[
                { date: "2024-01-15 18:30", status: "completed", size: "2.4 MB", duration: "45s" },
                { date: "2024-01-14 18:30", status: "completed", size: "2.3 MB", duration: "42s" },
                { date: "2024-01-13 18:30", status: "completed", size: "2.1 MB", duration: "38s" },
                { date: "2024-01-12 18:30", status: "failed", size: "-", duration: "12s" },
                { date: "2024-01-11 18:30", status: "completed", size: "2.5 MB", duration: "48s" }
              ].map((entry, index) => (
                <div key={index} className="p-4 hover:bg-muted">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{new Date(entry.date).toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Generated in {entry.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <Badge className={
                          entry.status === 'completed' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'
                        }>
                          {entry.status}
                        </Badge>
                        <p className="text-sm text-muted-foreground mt-1">{entry.size}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );



  const renderTabContent = () => {
    switch (activeTab) {
      case "overview": return renderOverview();
      case "drill-down": return renderDrillDown();
      case "history": return renderHistory();
      default: return renderOverview();
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="text-xl font-semibold text-foreground">Report Details</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {report.title}
              </p>
            </div>
          </div>

        </div>

        {/* Tabs */}
        <div className="mt-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-lg grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="drill-down">Drill Down</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderTabContent()}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
