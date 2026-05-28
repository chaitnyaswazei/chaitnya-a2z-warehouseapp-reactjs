import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Clock,
  Target,
  BarChart3,
  Activity,
  Users,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface ProductivityDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

interface ProductivityMetric {
  name: string;
  current: number;
  target: number;
  unit: string;
  trend: {
    isPositive: boolean;
    value: number;
  };
  description: string;
  weight: number;
}

interface ProductivityData {
  overall: {
    score: number;
    target: number;
    trend: {
      isPositive: boolean;
      value: number;
    };
    lastUpdated: string;
  };
  metrics: ProductivityMetric[];
  monthlyTrends: {
    month: string;
    score: number;
    ordersProcessed: number;
  }[];
  insights: {
    type: 'improvement' | 'warning' | 'achievement';
    message: string;
    timestamp: string;
  }[];
}

export function ProductivityDetailPage({ currentRole, onBack }: ProductivityDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [hoveredDataPoint, setHoveredDataPoint] = useState<{
    month: string;
    score: number;
    ordersProcessed: number;
    position: { x: number; y: number };
  } | null>(null);

  // Role-specific productivity data
  const getProductivityData = (): ProductivityData => {
    const baseData = {
      overall: {
        score: 87.3,
        target: 85.0,
        trend: { isPositive: true, value: 2.4 },
        lastUpdated: "2 hours ago"
      },
      monthlyTrends: [
        { month: "Jan", score: 82.1, ordersProcessed: 1240 },
        { month: "Feb", score: 84.3, ordersProcessed: 1380 },
        { month: "Mar", score: 83.7, ordersProcessed: 1290 },
        { month: "Apr", score: 85.9, ordersProcessed: 1450 },
        { month: "May", score: 87.3, ordersProcessed: 1520 },
        { month: "Jun", score: 88.1, ordersProcessed: 1580 }
      ]
    };

    if (currentRole === 'fulfillment-staff') {
      return {
        ...baseData,
        metrics: [
          {
            name: "Orders Processed per Hour",
            current: 12.4,
            target: 12.0,
            unit: "orders/hr",
            trend: { isPositive: true, value: 3.2 },
            description: "Average orders processed per working hour",
            weight: 35
          },
          {
            name: "Pick Accuracy Rate",
            current: 99.2,
            target: 98.5,
            unit: "%",
            trend: { isPositive: true, value: 0.7 },
            description: "Percentage of items picked correctly",
            weight: 25
          },
          {
            name: "Task Completion Time",
            current: 8.3,
            target: 10.0,
            unit: "minutes",
            trend: { isPositive: true, value: 12.5 },
            description: "Average time to complete assigned tasks",
            weight: 25
          },
          {
            name: "Quality Score",
            current: 94.1,
            target: 90.0,
            unit: "%",
            trend: { isPositive: true, value: 1.8 },
            description: "Overall quality rating for completed work",
            weight: 15
          }
        ],
        insights: [
          {
            type: 'achievement',
            message: "Exceeded hourly processing target for 5 consecutive days",
            timestamp: "Today, 3:30 PM"
          },
          {
            type: 'improvement',
            message: "Pick accuracy improved by 0.7% this month",
            timestamp: "Yesterday, 5:45 PM"
          },
          {
            type: 'warning',
            message: "Task completion time slightly increased during peak hours",
            timestamp: "2 days ago"
          }
        ]
      };
    } else if (currentRole === 'warehouse-manager') {
      return {
        ...baseData,
        overall: { ...baseData.overall, score: 89.7, target: 88.0 },
        metrics: [
          {
            name: "Team Productivity Rate",
            current: 89.7,
            target: 85.0,
            unit: "%",
            trend: { isPositive: true, value: 4.2 },
            description: "Overall team productivity score",
            weight: 30
          },
          {
            name: "Orders per Staff Hour",
            current: 11.8,
            target: 10.5,
            unit: "orders/hr",
            trend: { isPositive: true, value: 5.3 },
            description: "Average orders processed per staff hour",
            weight: 25
          },
          {
            name: "Resource Utilization",
            current: 92.4,
            target: 90.0,
            unit: "%",
            trend: { isPositive: true, value: 2.1 },
            description: "Efficiency of resource allocation",
            weight: 25
          },
          {
            name: "Process Optimization",
            current: 87.6,
            target: 85.0,
            unit: "%",
            trend: { isPositive: true, value: 1.9 },
            description: "Workflow and process efficiency score",
            weight: 20
          }
        ],
        insights: [
          {
            type: 'achievement',
            message: "Team exceeded monthly productivity targets by 5.5%",
            timestamp: "Today, 4:15 PM"
          },
          {
            type: 'improvement',
            message: "Resource utilization improved through better task allocation",
            timestamp: "Yesterday, 2:20 PM"
          },
          {
            type: 'warning',
            message: "Some staff showing signs of productivity decline during afternoon shifts",
            timestamp: "2 days ago"
          }
        ]
      };
    } else {
      return {
        ...baseData,
        overall: { ...baseData.overall, score: 91.2, target: 90.0 },
        metrics: [
          {
            name: "Warehouse Efficiency",
            current: 91.2,
            target: 88.0,
            unit: "%",
            trend: { isPositive: true, value: 3.8 },
            description: "Overall warehouse operational efficiency",
            weight: 35
          },
          {
            name: "Cost per Order",
            current: 3.42,
            target: 3.80,
            unit: "$",
            trend: { isPositive: true, value: 10.0 },
            description: "Average cost to process each order",
            weight: 25
          },
          {
            name: "Throughput Rate",
            current: 1580,
            target: 1400,
            unit: "orders/day",
            trend: { isPositive: true, value: 12.9 },
            description: "Daily order processing capacity",
            weight: 25
          },
          {
            name: "System Uptime",
            current: 99.8,
            target: 99.5,
            unit: "%",
            trend: { isPositive: true, value: 0.3 },
            description: "Warehouse management system availability",
            weight: 15
          }
        ],
        insights: [
          {
            type: 'achievement',
            message: "Warehouse efficiency reached highest level in 6 months",
            timestamp: "Today, 5:00 PM"
          },
          {
            type: 'improvement',
            message: "Cost optimization initiatives reduced per-order costs by 10%",
            timestamp: "Yesterday, 11:30 AM"
          },
          {
            type: 'warning',
            message: "Monitor capacity as we approach peak season volumes",
            timestamp: "3 days ago"
          }
        ]
      };
    }
  };

  const productivityData = getProductivityData();

  const formatScoreDisplay = (score: number): string => {
    return score.toFixed(1);
  };

  const getRoleMetrics = () => {
    if (currentRole === 'fulfillment-staff') {
      return {
        title: "My Productivity Performance",
        subtitle: "Personal productivity metrics and performance trends"
      };
    } else if (currentRole === 'warehouse-manager') {
      return {
        title: "Team Productivity Overview",
        subtitle: "Team performance metrics and productivity insights"
      };
    } else {
      return {
        title: "Warehouse Productivity Analytics",
        subtitle: "System-wide productivity performance and optimization"
      };
    }
  };

  const roleMetrics = getRoleMetrics();

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-6">
      <div className="mx-auto space-y-6">

        {/* Header */}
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
            Updated {productivityData.overall.lastUpdated}
          </Badge>
        </div>

        {/* Overall Productivity Score */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-[#747ED1]" />
              Overall Productivity Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-foreground">
                    {formatScoreDisplay(productivityData.overall.score)}%
                  </span>
                  <span className="text-lg text-muted-foreground">
                    / {formatScoreDisplay(productivityData.overall.target)}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {productivityData.overall.trend.isPositive ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ${productivityData.overall.trend.isPositive ? "text-green-600" : "text-red-600"}`}>
                    {productivityData.overall.trend.isPositive ? "+" : ""}{productivityData.overall.trend.value}% vs last month
                  </span>
                </div>
              </div>

            </div>
          </CardContent>
        </Card>

        {/* Productivity Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[#747ED1]" />
              Key Productivity Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {productivityData.metrics.map((metric, index) => {
                const progressPercentage = metric.unit === '%' ? metric.current : 
                  metric.name === "Task Completion Time" ? ((metric.target / metric.current) * 100) :
                  metric.name === "Cost per Order" ? ((metric.target / metric.current) * 100) :
                  (metric.current / metric.target) * 100;
                
                return (
                  <div key={index} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-foreground">{metric.name}</h4>
                        <p className="text-sm text-muted-foreground">{metric.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-foreground">
                          {metric.current}{metric.unit}
                        </div>
                        <div className="text-sm text-muted-foreground">Target: {metric.target}{metric.unit}</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{metric.weight}% weight</span>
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
                        value={Math.min(progressPercentage, 100)} 
                        className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Performance Trends & Insights */}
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
                {productivityData.monthlyTrends.map((point, index) => (
                  <div key={index} className="flex flex-col items-center gap-2 flex-1">
                    <div 
                      className="w-full bg-gradient-to-t from-[#568EF5] to-[#4B36BF] rounded-sm min-h-[20px] flex items-end justify-center text-white text-xs font-medium relative"
                      style={{ height: `${(point.score / 100) * 120}px` }}
                      title={`${point.month}: ${point.score}% productivity, ${point.ordersProcessed} orders processed`}
                    >
                      {point.score}%
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-transparent dark:bg-blue-950/200 text-white text-xs px-1 py-0.5 rounded">
                        {point.ordersProcessed}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{point.month}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Blue badges: Orders processed</span>
                <div className="flex items-center gap-1 text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>Consistent improvement</span>
                </div>
              </div>
            </div>
            
            {/* Key Insights */}
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Recent Insights</h4>
              {productivityData.insights.map((insight, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  {insight.type === 'achievement' ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : insight.type === 'improvement' ? (
                    <TrendingUp className="h-4 w-4 text-blue-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{insight.message}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{insight.timestamp}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
