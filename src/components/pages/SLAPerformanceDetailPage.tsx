import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Target,
  BarChart3,
  Calendar,
  Activity,
  Timer,
  Award
} from "lucide-react";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";
import { useSLAPerformance } from "../../hooks/useDashboard";

interface SLAPerformanceDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

// Role-specific SLA performance data
const getRoleSLAMetrics = (role: UserRole) => {
  const baseMetrics = {
    "fulfillment-staff": {
      overall: {
        score: 96.8,
        target: 95.0,
        trend: { value: 2.1, isPositive: true },
        status: "excellent",
        lastUpdated: "1 hour ago"
      },
      title: "My SLA Performance",
      subtitle: "Your individual Service Level Agreement compliance and performance metrics"
    },
    "warehouse-manager": {
      overall: {
        score: 94.2,
        target: 95.0,
        trend: { value: 1.5, isPositive: true },
        status: "good",
        lastUpdated: "30 minutes ago"
      },
      title: "Team SLA Performance",
      subtitle: "SLA compliance metrics for your managed team and operations"
    },
    "super-admin": {
      overall: {
        score: 93.8,
        target: 95.0,
        trend: { value: 0.7, isPositive: true },
        status: "good",
        lastUpdated: "15 minutes ago"
      },
      title: "Global SLA Performance",
      subtitle: "System-wide Service Level Agreement metrics across all warehouse operations"
    }
  };
  
  return baseMetrics[role];
};

// Mock SLA performance data
const slaMetrics = {
  keyMetrics: [
    {
      name: "Order Processing Time",
      current: "2.3 hrs",
      target: "2.5 hrs",
      score: 92.0,
      trend: { value: 8.2, isPositive: true },
      description: "Average time from order receipt to picking completion",
      threshold: "Must complete within 3 hours",
      breaches: 3,
      weight: 30
    },
    {
      name: "Picking Accuracy",
      current: "99.2%",
      target: "99.0%",
      score: 100.2,
      trend: { value: 0.3, isPositive: true },
      description: "Percentage of items picked correctly without errors",
      threshold: "Minimum 98.5% accuracy required",
      breaches: 0,
      weight: 25
    },
    {
      name: "Shipping Timeline",
      current: "4.1 hrs",
      target: "4.0 hrs",
      score: 97.5,
      trend: { value: -1.2, isPositive: false },
      description: "Time from picking completion to shipment dispatch",
      threshold: "Same-day shipment required",
      breaches: 1,
      weight: 25
    },
    {
      name: "Quality Compliance",
      current: "97.8%",
      target: "95.0%",
      score: 102.9,
      trend: { value: 2.8, isPositive: true },
      description: "Adherence to quality control procedures and standards",
      threshold: "Minimum 95% compliance rate",
      breaches: 0,
      weight: 20
    }
  ],
  recentBreaches: [
    {
      type: "warning",
      metric: "Order Processing Time",
      message: "Processing time exceeded 3-hour threshold for Order #WH-2024-8901",
      timestamp: "2 hours ago",
      severity: "medium",
      resolved: false
    },
    {
      type: "resolved",
      metric: "Shipping Timeline",
      message: "Shipping delay resolved for batch SH-240611-04",
      timestamp: "4 hours ago",
      severity: "low",
      resolved: true
    },
    {
      type: "info",
      metric: "Quality Compliance",
      message: "Quality audit completed with 100% compliance score",
      timestamp: "6 hours ago",
      severity: "low",
      resolved: true
    }
  ],
  monthlyTrends: [
    { month: "Jan", score: 91.5, breaches: 12 },
    { month: "Feb", score: 93.2, breaches: 8 },
    { month: "Mar", score: 92.8, breaches: 9 },
    { month: "Apr", score: 94.1, breaches: 6 },
    { month: "May", score: 95.7, breaches: 4 },
    { month: "Jun", score: 96.8, breaches: 3 }
  ]
};

export function SLAPerformanceDetailPage({ currentRole, onBack }: SLAPerformanceDetailPageProps) {
  // API hook for SLA performance data
  const { slaPerformance: apiSlaData, isLoading: isLoadingApi, error: apiError } = useSLAPerformance();

  // Use API data if available, otherwise use mock data
  const isLoading = isLoadingApi;

  const [hoveredDataPoint, setHoveredDataPoint] = useState<{
    month: string;
    score: number;
    breaches: number;
    position: { x: number; y: number };
  } | null>(null);
  
  const roleMetrics = getRoleSLAMetrics(currentRole);

  const getScoreStatus = (score: number, target: number) => {
    const percentage = (score / target) * 100;
    if (percentage >= 100) return { status: "excellent", color: "green" };
    if (percentage >= 95) return { status: "good", color: "blue" };
    if (percentage >= 90) return { status: "average", color: "yellow" };
    return { status: "needs improvement", color: "red" };
  };

  const formatScoreDisplay = (score: number) => {
    return `${score.toFixed(1)}%`;
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-transparent dark:bg-red-950/20';
      case 'medium': return 'text-yellow-600 bg-transparent dark:bg-yellow-950/20';
      case 'low': return 'text-blue-600 bg-transparent dark:bg-blue-950/20';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="flex-1 bg-muted/30 min-h-full w-full">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 3xl:px-16 py-4 sm:py-6 lg:py-8">
        <div className="mx-auto space-y-6">

          {/* Simplified Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost" 
                size="sm"
                onClick={onBack}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-foreground">{roleMetrics.title}</h1>
                <p className="text-sm text-muted-foreground">{roleMetrics.subtitle}</p>
              </div>
            </div>
            <Badge variant="outline" className="text-muted-foreground">
              Updated {roleMetrics.overall.lastUpdated}
            </Badge>
          </div>

          {/* Simplified Overall SLA Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-[#747ED1]" />
                Overall SLA Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-foreground">
                      {formatScoreDisplay(roleMetrics.overall.score)}%
                    </span>
                    <span className="text-lg text-muted-foreground">
                      / {formatScoreDisplay(roleMetrics.overall.target)}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {roleMetrics.overall.trend.isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-sm font-medium ${roleMetrics.overall.trend.isPositive ? "text-green-600" : "text-red-600"}`}>
                      {roleMetrics.overall.trend.isPositive ? "+" : ""}{roleMetrics.overall.trend.value}% vs last month
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-red-600 mb-1">
                    {slaMetrics.monthlyTrends[slaMetrics.monthlyTrends.length - 1].breaches}
                  </div>
                  <div className="text-sm text-muted-foreground">breaches this month</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Simplified Key SLA Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#747ED1]" />
                Key SLA Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {slaMetrics.keyMetrics.map((metric, index) => (
                  <div key={index} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-foreground">{metric.name}</h4>
                          {metric.breaches > 0 && (
                            <Badge variant="destructive" className="text-xs">
                              {metric.breaches} breach{metric.breaches > 1 ? 'es' : ''}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{metric.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-foreground">
                          {metric.current}
                        </div>
                        <div className="text-sm text-muted-foreground">Target: {metric.target}</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{metric.threshold}</span>
                        <div className="flex items-center gap-1">
                          {metric.trend.isPositive ? (
                            <TrendingUp className="h-3 w-3 text-green-500" />
                          ) : (
                            <TrendingDown className="h-3 w-3 text-red-500" />
                          )}
                          <span className={`${metric.trend.isPositive ? "text-green-600" : "text-red-600"}`}>
                            {metric.trend.isPositive ? "+" : ""}{metric.trend.value}%
                          </span>
                        </div>
                      </div>
                      <Progress 
                        value={Math.min(metric.score, 100)} 
                        className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Simplified Performance Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-[#747ED1]" />
                6-Month Performance Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 bg-muted rounded-lg p-4 mb-6">
                <div className="h-full flex items-end justify-between gap-4">
                  {slaMetrics.monthlyTrends.map((point, index) => (
                    <div key={index} className="flex flex-col items-center gap-2 flex-1">
                      <div 
                        className="w-full bg-gradient-to-t from-[#568EF5] to-[#4B36BF] rounded-sm min-h-[20px] flex items-end justify-center text-white text-xs font-medium relative"
                        style={{ height: `${(point.score / 100) * 120}px` }}
                      >
                        {point.score}%
                        {point.breaches > 0 && (
                          <div 
                            className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-transparent dark:bg-red-950/200 text-white text-xs px-1 py-0.5 rounded"
                            title={`${point.breaches} SLA breach${point.breaches !== 1 ? 'es' : ''} in ${point.month}`}
                          >
                            {point.breaches}
                          </div>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">{point.month}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Target: 95%</span>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>Improving compliance</span>
                  </div>
                </div>
              </div>
              
              {/* Critical SLA Events */}
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">Critical SLA Events</h4>
                {slaMetrics.recentBreaches.filter(breach => breach.severity === 'critical' || breach.severity === 'high').slice(0, 3).map((breach, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    {breach.type === 'resolved' ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : breach.type === 'warning' ? (
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    ) : (
                      <Timer className="h-4 w-4 text-red-500" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{breach.metric}</span>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${breach.severity === 'critical' ? 'bg-transparent dark:bg-red-950/20 text-red-700' : 'bg-transparent dark:bg-yellow-950/20 text-yellow-700'}`}
                        >
                          {breach.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{breach.message}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{breach.timestamp}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
