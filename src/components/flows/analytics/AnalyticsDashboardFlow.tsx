import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import {
  BarChart3,
  TrendingUp,
  Users,
  Package,
  Activity,
  Clock,
  DollarSign,
  Truck,
  AlertTriangle,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Download,
  Target,
  Zap,
  Eye
} from "lucide-react";
import { UserRole } from "../../../App";

interface AnalyticsDashboardFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function AnalyticsDashboardFlow({ onBack, onClose, currentRole }: AnalyticsDashboardFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [dateRange, setDateRange] = useState("7d");
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Mock data that would come from APIs
  const mockData = {
    overview: {
      totalOrders: { current: 2847, previous: 2654, trend: 'up' },
      revenue: { current: 485690, previous: 456780, trend: 'up' },
      activeUsers: { current: 156, previous: 142, trend: 'up' },
      avgProcessing: { current: 4.2, previous: 4.8, trend: 'down' },
      systemUptime: { current: 99.9, previous: 99.7, trend: 'up' },
      completionRate: { current: 94.5, previous: 91.2, trend: 'up' }
    },
    operations: {
      todayOrders: 847,
      inventoryMoves: 1234,
      dispatched: 523,
      pending: 324,
      zones: [
        { name: 'Zone A', utilization: 87, items: 450, efficiency: 94 },
        { name: 'Zone B', utilization: 73, items: 320, efficiency: 91 },
        { name: 'Zone C', utilization: 65, items: 280, efficiency: 88 }
      ]
    },
    performance: {
      pickingEfficiency: 87.5,
      errorRate: 2.1,
      avgPickTime: 3.4,
      teamProductivity: 92,
      topPerformers: [
        { name: 'John Smith', score: 97, tasks: 45 },
        { name: 'Sarah Johnson', score: 94, tasks: 42 },
        { name: 'Mike Davis', score: 91, tasks: 38 }
      ]
    }
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? <ArrowUp className="h-4 w-4 text-green-600" /> : <ArrowDown className="h-4 w-4 text-red-600" />;
  };

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-slate-50 to-gray-50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Analytics Dashboard</h2>
            <p className="text-sm text-muted-foreground">Comprehensive business intelligence and system insights</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1d">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Business Overview</TabsTrigger>
              <TabsTrigger value="operations">Operations</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="insights">AI Insights</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 dark:border-blue-800">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-blue-700">Total Orders</p>
                            <p className="text-2xl font-semibold text-blue-900">{formatNumber(mockData.overview.totalOrders.current)}</p>
                            <div className="flex items-center gap-1 mt-1">
                              {getTrendIcon(mockData.overview.totalOrders.trend)}
                              <span className={`text-xs ${getTrendColor(mockData.overview.totalOrders.trend)}`}>
                                +{((mockData.overview.totalOrders.current - mockData.overview.totalOrders.previous) / mockData.overview.totalOrders.previous * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <Package className="w-8 h-8 text-blue-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 dark:border-green-800">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-green-700">Revenue</p>
                            <p className="text-2xl font-semibold text-green-900">{formatCurrency(mockData.overview.revenue.current)}</p>
                            <div className="flex items-center gap-1 mt-1">
                              {getTrendIcon(mockData.overview.revenue.trend)}
                              <span className={`text-xs ${getTrendColor(mockData.overview.revenue.trend)}`}>
                                +{((mockData.overview.revenue.current - mockData.overview.revenue.previous) / mockData.overview.revenue.previous * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <DollarSign className="w-8 h-8 text-green-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 dark:border-purple-800">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-purple-700">Active Users</p>
                            <p className="text-2xl font-semibold text-purple-900">{mockData.overview.activeUsers.current}</p>
                            <div className="flex items-center gap-1 mt-1">
                              {getTrendIcon(mockData.overview.activeUsers.trend)}
                              <span className={`text-xs ${getTrendColor(mockData.overview.activeUsers.trend)}`}>
                                +{((mockData.overview.activeUsers.current - mockData.overview.activeUsers.previous) / mockData.overview.activeUsers.previous * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <Users className="w-8 h-8 text-purple-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 dark:border-orange-800">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-orange-700">Avg Processing</p>
                            <p className="text-2xl font-semibold text-orange-900">{mockData.overview.avgProcessing.current}min</p>
                            <div className="flex items-center gap-1 mt-1">
                              {getTrendIcon(mockData.overview.avgProcessing.trend)}
                              <span className={`text-xs ${getTrendColor(mockData.overview.avgProcessing.trend)}`}>
                                -{((mockData.overview.avgProcessing.previous - mockData.overview.avgProcessing.current) / mockData.overview.avgProcessing.previous * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <Clock className="w-8 h-8 text-orange-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-cyan-50 to-teal-50 border-cyan-200">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-cyan-700">System Uptime</p>
                            <p className="text-2xl font-semibold text-cyan-900">{mockData.overview.systemUptime.current}%</p>
                            <div className="flex items-center gap-1 mt-1">
                              {getTrendIcon(mockData.overview.systemUptime.trend)}
                              <span className={`text-xs ${getTrendColor(mockData.overview.systemUptime.trend)}`}>
                                +{((mockData.overview.systemUptime.current - mockData.overview.systemUptime.previous) / mockData.overview.systemUptime.previous * 100).toFixed(2)}%
                              </span>
                            </div>
                          </div>
                          <Activity className="w-8 h-8 text-cyan-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-rose-700">Completion Rate</p>
                            <p className="text-2xl font-semibold text-rose-900">{mockData.overview.completionRate.current}%</p>
                            <div className="flex items-center gap-1 mt-1">
                              {getTrendIcon(mockData.overview.completionRate.trend)}
                              <span className={`text-xs ${getTrendColor(mockData.overview.completionRate.trend)}`}>
                                +{((mockData.overview.completionRate.current - mockData.overview.completionRate.previous) / mockData.overview.completionRate.previous * 100).toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <Target className="w-8 h-8 text-rose-600" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Performance Chart */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-5 h-5" />
                          Performance Trends
                        </CardTitle>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg border border-border flex items-center justify-center">
                        <div className="text-center space-y-3">
                          <div className="flex items-center justify-center space-x-4">
                            <div className="w-3 h-3 bg-transparent dark:bg-blue-950/200 rounded-full animate-pulse"></div>
                            <div className="w-3 h-3 bg-transparent dark:bg-green-950/200 rounded-full animate-pulse delay-75"></div>
                            <div className="w-3 h-3 bg-transparent dark:bg-purple-950/200 rounded-full animate-pulse delay-150"></div>
                          </div>
                          <div>
                            <p className="font-medium text-foreground">Live Analytics Chart</p>
                            <p className="text-sm text-muted-foreground">Real-time data visualization would be displayed here</p>
                            <p className="text-xs text-muted-foreground mt-1">Powered by advanced analytics engine</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="w-5 h-5" />
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <Button variant="outline" className="h-auto p-3 flex flex-col items-center gap-2">
                          <Package className="w-5 h-5 text-blue-600" />
                          <span className="text-xs">Order Report</span>
                        </Button>
                        <Button variant="outline" className="h-auto p-3 flex flex-col items-center gap-2">
                          <Users className="w-5 h-5 text-green-600" />
                          <span className="text-xs">Team Report</span>
                        </Button>
                        <Button variant="outline" className="h-auto p-3 flex flex-col items-center gap-2">
                          <Activity className="w-5 h-5 text-purple-600" />
                          <span className="text-xs">System Status</span>
                        </Button>
                        <Button variant="outline" className="h-auto p-3 flex flex-col items-center gap-2">
                          <Download className="w-5 h-5 text-orange-600" />
                          <span className="text-xs">Export All</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="operations" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* Operational Overview */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
                      <CardContent className="p-4 text-center">
                        <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-blue-900">{mockData.operations.todayOrders}</p>
                        <p className="text-sm text-blue-700">Orders Today</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
                      <CardContent className="p-4 text-center">
                        <Activity className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-green-900">{mockData.operations.inventoryMoves}</p>
                        <p className="text-sm text-green-700">Inventory Moves</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-transparent dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
                      <CardContent className="p-4 text-center">
                        <Truck className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-purple-900">{mockData.operations.dispatched}</p>
                        <p className="text-sm text-purple-700">Dispatched</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-transparent dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
                      <CardContent className="p-4 text-center">
                        <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-orange-900">{mockData.operations.pending}</p>
                        <p className="text-sm text-orange-700">Pending</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Zone Performance */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        Zone Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockData.operations.zones.map((zone, index) => (
                          <div key={zone.name} className="p-4 border rounded-lg bg-gradient-to-r from-gray-50 to-slate-50">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium text-foreground">{zone.name}</h4>
                              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                                {zone.efficiency}% Efficient
                              </Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Utilization</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Progress value={zone.utilization} className="h-2 flex-1" />
                                  <span className="font-medium">{zone.utilization}%</span>
                                </div>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Items Processed</p>
                                <p className="font-semibold text-foreground mt-1">{zone.items}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Efficiency Score</p>
                                <p className="font-semibold text-foreground mt-1">{zone.efficiency}%</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Real-time Status */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-5 h-5" />
                        Real-time Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3 p-3 border rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium text-foreground">Systems Online</p>
                            <p className="text-sm text-muted-foreground">All services operational</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 border rounded-lg">
                          <Users className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="font-medium text-foreground">45 Active Users</p>
                            <p className="text-sm text-muted-foreground">Currently online</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 border rounded-lg">
                          <Clock className="w-5 h-5 text-orange-600" />
                          <div>
                            <p className="font-medium text-foreground">2.3min Avg Response</p>
                            <p className="text-sm text-muted-foreground">System response time</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="performance" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* Performance Overview */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 dark:border-blue-800">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-blue-900">{mockData.performance.pickingEfficiency}%</p>
                        <p className="text-sm text-blue-700">Picking Efficiency</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 dark:border-green-800">
                      <CardContent className="p-4 text-center">
                        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-green-900">{mockData.performance.errorRate}%</p>
                        <p className="text-sm text-green-700">Error Rate</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 dark:border-purple-800">
                      <CardContent className="p-4 text-center">
                        <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-purple-900">{mockData.performance.avgPickTime}min</p>
                        <p className="text-sm text-purple-700">Avg Pick Time</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 dark:border-orange-800">
                      <CardContent className="p-4 text-center">
                        <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                        <p className="text-2xl font-semibold text-orange-900">{mockData.performance.teamProductivity}%</p>
                        <p className="text-sm text-orange-700">Team Productivity</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Top Performers */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Top Performers
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {mockData.performance.topPerformers.map((performer, index) => (
                          <div key={performer.name} className="flex items-center gap-4 p-3 border rounded-lg bg-gradient-to-r from-gray-50 to-slate-50">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-foreground">{performer.name}</h4>
                              <p className="text-sm text-muted-foreground">{performer.tasks} tasks completed</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-foreground">{performer.score}%</p>
                              <p className="text-xs text-muted-foreground">Performance Score</p>
                            </div>
                            <div className="w-12">
                              <Progress value={performer.score} className="h-2" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Trends Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="w-5 h-5" />
                        Performance Trends
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-48 bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg border border-border flex items-center justify-center">
                        <div className="text-center space-y-2">
                          <div className="flex items-center justify-center space-x-2">
                            <div className="w-2 h-8 bg-transparent dark:bg-blue-950/200 rounded animate-pulse"></div>
                            <div className="w-2 h-12 bg-transparent dark:bg-green-950/200 rounded animate-pulse delay-75"></div>
                            <div className="w-2 h-6 bg-transparent dark:bg-purple-950/200 rounded animate-pulse delay-150"></div>
                            <div className="w-2 h-10 bg-transparent dark:bg-orange-950/200 rounded animate-pulse delay-200"></div>
                          </div>
                          <p className="text-sm text-muted-foreground">Performance trend visualization</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="insights" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200 dark:border-purple-800">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-purple-900">
                        <Zap className="w-5 h-5" />
                        AI-Powered Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-card rounded-lg border border-purple-200 dark:border-purple-800">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-foreground">Peak Efficiency Detected</h4>
                              <p className="text-sm text-muted-foreground mt-1">Zone A is operating at 97% efficiency - highest this month. Consider replicating Zone A practices in other areas.</p>
                              <Badge className="mt-2 bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">High Impact</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-card rounded-lg border border-purple-200 dark:border-purple-800">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center">
                              <AlertTriangle className="w-4 h-4 text-orange-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-foreground">Inventory Optimization Opportunity</h4>
                              <p className="text-sm text-muted-foreground mt-1">30% of picks are concentrated in aisle B-2. Consider redistributing high-frequency items to reduce congestion.</p>
                              <Badge className="mt-2 bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 text-xs">Medium Impact</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-card rounded-lg border border-purple-200 dark:border-purple-800">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                              <TrendingUp className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-foreground">Productivity Trend</h4>
                              <p className="text-sm text-muted-foreground mt-1">Team productivity has increased 15% this week. Training initiatives are showing positive results.</p>
                              <Badge className="mt-2 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs">Positive Trend</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Predictive Analytics */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-5 h-5" />
                        Predictive Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 border rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50">
                            <h4 className="font-medium text-blue-900 mb-2">Expected Peak Hours</h4>
                            <p className="text-sm text-blue-700">2:00 PM - 4:00 PM today</p>
                            <p className="text-xs text-blue-600 mt-1">Based on historical patterns</p>
                          </div>
                          <div className="p-4 border rounded-lg bg-gradient-to-r from-green-50 to-emerald-50">
                            <h4 className="font-medium text-green-900 mb-2">Capacity Forecast</h4>
                            <p className="text-sm text-green-700">85% utilization expected</p>
                            <p className="text-xs text-green-600 mt-1">Within optimal range</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Action Recommendations */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        Recommended Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors">
                          <div className="w-6 h-6 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                            <span className="text-xs font-semibold text-blue-600">1</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">Reallocate staff to Zone C during peak hours</p>
                            <p className="text-sm text-muted-foreground">Estimated 12% efficiency improvement</p>
                          </div>
                          <Button size="sm" variant="outline">Implement</Button>
                        </div>
                        <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors">
                          <div className="w-6 h-6 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                            <span className="text-xs font-semibold text-green-600">2</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">Schedule maintenance for scanner fleet</p>
                            <p className="text-sm text-muted-foreground">Prevent downtime during busy periods</p>
                          </div>
                          <Button size="sm" variant="outline">Schedule</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
