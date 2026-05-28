import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Award, 
  AlertTriangle,
  CheckCircle2,
  Target,
  BarChart3,
  Calendar,
  Users,
  Activity,
  Clock,
  FileText
} from "lucide-react";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface QualityScoreDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

// Role-specific quality metrics data
const getRoleQualityMetrics = (role: UserRole) => {
  const baseMetrics = {
    "fulfillment-staff": {
      overall: {
        score: 94.2,
        target: 95.0,
        trend: { value: 2.3, isPositive: true },
        status: "excellent",
        lastUpdated: "2 hours ago"
      },
      title: "Personal Quality Performance",
      subtitle: "Your individual quality metrics and performance insights"
    },
    "warehouse-manager": {
      overall: {
        score: 91.8,
        target: 92.0,
        trend: { value: 1.2, isPositive: true },
        status: "good",
        lastUpdated: "1 hour ago"
      },
      title: "Team Quality Performance",
      subtitle: "Quality metrics for your managed team and operations"
    },
    "super-admin": {
      overall: {
        score: 93.5,
        target: 94.0,
        trend: { value: 0.8, isPositive: true },
        status: "excellent",
        lastUpdated: "30 minutes ago"
      },
      title: "Global Quality Performance",
      subtitle: "System-wide quality metrics across all warehouse operations"
    }
  };
  
  return baseMetrics[role];
};

// Mock data for quality metrics
const qualityMetrics = {
  overall: {
    score: 94.2,
    target: 95.0,
    trend: { value: 2.3, isPositive: true },
    status: "excellent",
    lastUpdated: "2 hours ago"
  },
  components: [
    {
      name: "Order Accuracy",
      score: 96.8,
      target: 98.0,
      trend: { value: 1.2, isPositive: true },
      weight: 35,
      description: "Percentage of orders processed without errors"
    },
    {
      name: "Processing Speed",
      score: 92.1,
      target: 90.0,
      trend: { value: 3.5, isPositive: true },
      weight: 25,
      description: "Efficiency in order processing times"
    },
    {
      name: "Compliance Rate",
      score: 94.5,
      target: 95.0,
      trend: { value: -0.8, isPositive: false },
      weight: 20,
      description: "Adherence to quality protocols and procedures"
    },
    {
      name: "Merchant Satisfaction",
      score: 93.7,
      target: 92.0,
      trend: { value: 4.2, isPositive: true },
      weight: 20,
      description: "Merchant feedback and satisfaction scores"
    }
  ],
  historicalData: [
    { month: "Jan", score: 91.2 },
    { month: "Feb", score: 92.8 },
    { month: "Mar", score: 91.5 },
    { month: "Apr", score: 93.1 },
    { month: "May", score: 94.7 },
    { month: "Jun", score: 94.2 }
  ],
  improvements: [
    {
      area: "Order Accuracy",
      suggestion: "Implement double-check system for high-value orders",
      impact: "High",
      timeframe: "2 weeks"
    },
    {
      area: "Processing Speed",
      suggestion: "Optimize warehouse layout for frequently picked items",
      impact: "Medium",
      timeframe: "1 month"
    },
    {
      area: "Compliance Rate",
      suggestion: "Additional training on quality protocols",
      impact: "High",
      timeframe: "1 week"
    }
  ],
  benchmarks: [
    { category: "Industry Average", score: 89.5, status: "above" },
    { category: "Top Performers", score: 97.2, status: "below" },
    { category: "Regional Average", score: 91.8, status: "above" }
  ],
  recentAlerts: [
    {
      type: "warning",
      message: "Compliance rate dropped below target in Sector C",
      timestamp: "1 hour ago",
      severity: "medium"
    },
    {
      type: "info",
      message: "Order accuracy improved by 2.1% this week",
      timestamp: "3 hours ago",
      severity: "low"
    }
  ]
};

export function QualityScoreDetailPage({ currentRole, onBack }: QualityScoreDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [hoveredDataPoint, setHoveredDataPoint] = useState<{
    month: string;
    score: number;
    position: { x: number; y: number };
    trend?: string;
  } | null>(null);
  
  const roleMetrics = getRoleQualityMetrics(currentRole);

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

          {/* Simplified Overall Score */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#747ED1]" />
                Overall Quality Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-foreground">
                      {formatScoreDisplay(roleMetrics.overall.score)}
                    </span>
                    <span className="text-lg text-muted-foreground">
                      / {formatScoreDisplay(roleMetrics.overall.target)}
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
                  <div className="text-2xl font-bold text-[#4B36BF] mb-1">
                    {Math.round((roleMetrics.overall.score / roleMetrics.overall.target) * 100)}%
                  </div>
                  <div className="text-sm text-muted-foreground">of target</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quality Components - Simplified */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-[#747ED1]" />
                Quality Components
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {qualityMetrics.components.map((component, index) => {
                  const progressPercentage = (component.score / component.target) * 100;
                  return (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-foreground">{component.name}</h4>
                          <p className="text-sm text-muted-foreground">{component.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-foreground">
                            {formatScoreDisplay(component.score)}
                          </div>
                          <div className="flex items-center gap-1">
                            {component.trend.isPositive ? (
                              <TrendingUp className="h-3 w-3 text-green-500" />
                            ) : (
                              <TrendingDown className="h-3 w-3 text-red-500" />
                            )}
                            <span className={`text-xs ${component.trend.isPositive ? "text-green-600" : "text-red-600"}`}>
                              {component.trend.isPositive ? "+" : ""}{component.trend.value}%
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{component.weight}% weight</span>
                          <span>{progressPercentage.toFixed(1)}% of target</span>
                        </div>
                        <Progress 
                          value={progressPercentage} 
                          className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Simplified Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-[#747ED1]" />
                6-Month Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 bg-muted rounded-lg p-4 mb-6">
                <div className="h-full flex items-end justify-between gap-4">
                  {[
                    { month: "Jan", score: 91.2 },
                    { month: "Feb", score: 92.8 },
                    { month: "Mar", score: 91.5 },
                    { month: "Apr", score: 93.1 },
                    { month: "May", score: 94.7 },
                    { month: "Jun", score: 94.2 }
                  ].map((point, index) => (
                    <div key={index} className="flex flex-col items-center gap-2 flex-1">
                      <div 
                        className="w-full bg-gradient-to-t from-[#568EF5] to-[#4B36BF] rounded-sm min-h-[20px] flex items-end justify-center text-white text-xs font-medium"
                        style={{ height: `${(point.score / 100) * 120}px` }}
                      >
                        {point.score}%
                      </div>
                      <span className="text-xs text-muted-foreground">{point.month}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Target: 95%</span>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+3.0% vs Q1</span>
                  </div>
                </div>
              </div>
              
              {/* Key Insights */}
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">Key Insights</h4>
                {qualityMetrics.recentAlerts.slice(0, 2).map((alert, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <AlertTriangle className={`h-4 w-4 ${alert.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'}`} />
                    <p className="text-sm text-foreground flex-1">{alert.message}</p>
                    <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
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
