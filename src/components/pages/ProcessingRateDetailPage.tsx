import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  ArrowLeft, 
  TrendingUp,
  TrendingDown,
  Clock,
  Package,
  Users,
  BarChart3,
  AlertTriangle,
  Zap,
  CheckCircle,
  Timer,
  Target,
  Activity
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface ProcessingRateDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

// Base data sets for different time ranges and zones
const dataByTimeRange = {
  today: {
    hourly: [
      { hour: "06:00", orders: 45, target: 50, efficiency: 90 },
      { hour: "07:00", orders: 68, target: 65, efficiency: 104.6 },
      { hour: "08:00", orders: 82, target: 75, efficiency: 109.3 },
      { hour: "09:00", orders: 94, target: 85, efficiency: 110.6 },
      { hour: "10:00", orders: 88, target: 85, efficiency: 103.5 },
      { hour: "11:00", orders: 76, target: 80, efficiency: 95 },
      { hour: "12:00", orders: 58, target: 60, efficiency: 96.7 },
      { hour: "13:00", orders: 72, target: 70, efficiency: 102.9 },
      { hour: "14:00", orders: 89, target: 80, efficiency: 111.3 },
      { hour: "15:00", orders: 91, target: 85, efficiency: 107.1 },
      { hour: "16:00", orders: 84, target: 80, efficiency: 105 },
      { hour: "17:00", orders: 67, target: 65, efficiency: 103.1 }
    ],
    trend: [
      { day: "00:00", orders: 23, target: 25, avgTime: 9.2 },
      { day: "04:00", orders: 18, target: 20, avgTime: 9.8 },
      { day: "08:00", orders: 89, target: 80, avgTime: 7.8 },
      { day: "12:00", orders: 72, target: 70, avgTime: 8.1 },
      { day: "16:00", orders: 84, target: 80, avgTime: 7.5 },
      { day: "20:00", orders: 45, target: 50, avgTime: 8.9 }
    ],
    metrics: {
      efficiency: 102.8,
      processed: 1247,
      target: 1200,
      avgTime: 7.8,
      achievement: 94.7
    }
  },
  week: {
    hourly: [
      { hour: "Mon", orders: 1247, target: 1200, efficiency: 103.9 },
      { hour: "Tue", orders: 1389, target: 1250, efficiency: 111.1 },
      { hour: "Wed", orders: 1456, target: 1300, efficiency: 112.0 },
      { hour: "Thu", orders: 1523, target: 1350, efficiency: 112.8 },
      { hour: "Fri", orders: 1678, target: 1400, efficiency: 119.9 },
      { hour: "Sat", orders: 892, target: 900, efficiency: 99.1 },
      { hour: "Sun", orders: 634, target: 650, efficiency: 97.5 }
    ],
    trend: [
      { day: "Mon", orders: 1247, target: 1200, avgTime: 8.2 },
      { day: "Tue", orders: 1389, target: 1250, avgTime: 7.8 },
      { day: "Wed", orders: 1456, target: 1300, avgTime: 7.5 },
      { day: "Thu", orders: 1523, target: 1350, avgTime: 7.3 },
      { day: "Fri", orders: 1678, target: 1400, avgTime: 6.9 },
      { day: "Sat", orders: 892, target: 900, avgTime: 8.1 },
      { day: "Sun", orders: 634, target: 650, avgTime: 8.7 }
    ],
    metrics: {
      efficiency: 108.7,
      processed: 8819,
      target: 8050,
      avgTime: 7.6,
      achievement: 109.6
    }
  },
  month: {
    hourly: [
      { hour: "Week 1", orders: 8819, target: 8050, efficiency: 109.6 },
      { hour: "Week 2", orders: 9245, target: 8500, efficiency: 108.8 },
      { hour: "Week 3", orders: 8967, target: 8200, efficiency: 109.4 },
      { hour: "Week 4", orders: 9156, target: 8300, efficiency: 110.3 }
    ],
    trend: [
      { day: "Week 1", orders: 8819, target: 8050, avgTime: 7.6 },
      { day: "Week 2", orders: 9245, target: 8500, avgTime: 7.4 },
      { day: "Week 3", orders: 8967, target: 8200, avgTime: 7.8 },
      { day: "Week 4", orders: 9156, target: 8300, avgTime: 7.2 }
    ],
    metrics: {
      efficiency: 109.5,
      processed: 36187,
      target: 33050,
      avgTime: 7.5,
      achievement: 109.5
    }
  }
};

const dataByZone = {
  all: { multiplier: 1.0, efficiency: 102.8, name: "All Zones" },
  a: { multiplier: 1.15, efficiency: 108.2, name: "Zone A" },
  b: { multiplier: 0.95, efficiency: 98.7, name: "Zone B" }, 
  c: { multiplier: 0.88, efficiency: 94.1, name: "Zone C" }
};

const bottleneckData = [
  { stage: "Order Validation", avgTime: 3.2, target: 2.5, impact: "high" },
  { stage: "Item Picking", avgTime: 12.4, target: 10.0, impact: "critical" },
  { stage: "Quality Check", avgTime: 4.1, target: 3.5, impact: "medium" },
  { stage: "Packaging", avgTime: 8.7, target: 7.0, impact: "high" },
  { stage: "Label Creation", avgTime: 2.1, target: 2.0, impact: "low" },
  { stage: "Final Inspection", avgTime: 3.8, target: 3.0, impact: "medium" }
];

const performanceByCategory = [
  { category: "Electronics", processed: 342, target: 350, rate: 97.7, color: "#568EF5" },
  { category: "Clothing", processed: 567, target: 520, rate: 109.0, color: "#4B36BF" },
  { category: "Home & Garden", processed: 189, target: 200, rate: 94.5, color: "#747ED1" },
  { category: "Books", processed: 445, target: 400, rate: 111.3, color: "#8b5cf6" },
  { category: "Sports", processed: 223, target: 230, rate: 97.0, color: "#a855f7" }
];

const staffPerformanceData = [
  { name: "Sarah Johnson", orders: 89, target: 80, efficiency: 111.3, zone: "A" },
  { name: "Michael Chen", orders: 94, target: 85, efficiency: 110.6, zone: "B" },
  { name: "Emily Rodriguez", orders: 78, target: 75, efficiency: 104.0, zone: "C" },
  { name: "David Park", orders: 82, target: 80, efficiency: 102.5, zone: "A" },
  { name: "Lisa Wong", orders: 67, target: 70, efficiency: 95.7, zone: "B" },
  { name: "Robert Kim", orders: 73, target: 75, efficiency: 97.3, zone: "C" }
];

const COLORS = ['#568EF5', '#4B36BF', '#747ED1', '#8b5cf6', '#a855f7'];

export function ProcessingRateDetailPage({ currentRole, onBack }: ProcessingRateDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const [selectedZone, setSelectedZone] = useState("all");

  // Dynamic data based on selections
  const currentTimeData = dataByTimeRange[selectedTimeRange as keyof typeof dataByTimeRange];
  const currentZoneData = dataByZone[selectedZone as keyof typeof dataByZone];

  // Apply zone multiplier to the data
  const getFilteredData = () => {
    const baseData = currentTimeData;
    const zoneMultiplier = currentZoneData.multiplier;
    
    return {
      hourly: baseData.hourly.map(item => ({
        ...item,
        orders: Math.round(item.orders * zoneMultiplier),
        target: Math.round(item.target * zoneMultiplier),
        efficiency: item.efficiency * (zoneMultiplier > 1 ? 1.05 : zoneMultiplier < 1 ? 0.95 : 1)
      })),
      trend: baseData.trend.map(item => ({
        ...item,
        orders: Math.round(item.orders * zoneMultiplier),
        target: Math.round(item.target * zoneMultiplier),
        avgTime: item.avgTime * (zoneMultiplier > 1 ? 0.95 : zoneMultiplier < 1 ? 1.1 : 1)
      })),
      metrics: {
        efficiency: selectedZone === "all" ? baseData.metrics.efficiency : currentZoneData.efficiency,
        processed: Math.round(baseData.metrics.processed * zoneMultiplier),
        target: Math.round(baseData.metrics.target * zoneMultiplier),
        avgTime: baseData.metrics.avgTime * (zoneMultiplier > 1 ? 0.95 : zoneMultiplier < 1 ? 1.1 : 1),
        achievement: selectedZone === "all" ? baseData.metrics.achievement : (currentZoneData.efficiency / 100) * 100
      }
    };
  };

  const filteredData = getFilteredData();
  const hourlyProcessingData = filteredData.hourly;
  const weeklyTrendData = filteredData.trend;
  
  // Dynamic metrics
  const currentEfficiency = filteredData.metrics.efficiency;
  const todayProcessed = filteredData.metrics.processed;
  const todayTarget = filteredData.metrics.target;
  const avgProcessingTime = filteredData.metrics.avgTime;
  const targetAchievement = filteredData.metrics.achievement;

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const formatTime = (minutes: number) => {
    return `${minutes.toFixed(1)} min`;
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-muted p-4 sm:p-6 lg:p-8">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Processing Rate Analysis</h1>
              <p className="text-muted-foreground">Monitor order processing efficiency and identify optimization opportunities</p>
            </div>
          </div>

        </div>
        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  {currentEfficiency >= 100 ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium text-green-600">+{(currentEfficiency - 100).toFixed(1)}%</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4 text-red-500" />
                      <span className="text-sm font-medium text-red-600">{(currentEfficiency - 100).toFixed(1)}%</span>
                    </>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{formatPercentage(currentEfficiency)}</h3>
                <p className="text-sm text-muted-foreground">Processing Efficiency</p>
                <div className={`text-xs ${currentEfficiency >= 100 ? 'text-green-700' : 'text-red-700'}`}>
                  {currentEfficiency >= 100 
                    ? `Above target by ${(currentEfficiency - 100).toFixed(1)}%`
                    : `Below target by ${(100 - currentEfficiency).toFixed(1)}%`
                  }
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-transparent dark:bg-blue-950/200 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  {todayProcessed >= todayTarget ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium text-green-600">+{(((todayProcessed - todayTarget) / todayTarget) * 100).toFixed(1)}%</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-4 h-4 text-red-500" />
                      <span className="text-sm font-medium text-red-600">{(((todayProcessed - todayTarget) / todayTarget) * 100).toFixed(1)}%</span>
                    </>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{todayProcessed.toLocaleString()}</h3>
                <p className="text-sm text-muted-foreground">Orders Processed {selectedTimeRange === 'today' ? 'Today' : selectedTimeRange === 'week' ? 'This Week' : 'This Month'}</p>
                <div className={`text-xs ${todayProcessed >= todayTarget ? 'text-green-700' : 'text-amber-700'}`}>
                  Target: {todayTarget.toLocaleString()}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  {avgProcessingTime <= 8.0 ? (
                    <>
                      <TrendingDown className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium text-green-600">-{(8.0 - avgProcessingTime).toFixed(1)}m</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4 text-red-500" />
                      <span className="text-sm font-medium text-red-600">+{(avgProcessingTime - 8.0).toFixed(1)}m</span>
                    </>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{formatTime(avgProcessingTime)}</h3>
                <p className="text-sm text-muted-foreground">Avg Processing Time</p>
                <div className={`text-xs ${avgProcessingTime <= 8.0 ? 'text-green-700' : 'text-red-700'}`}>
                  {avgProcessingTime <= 8.0 
                    ? `${(8.0 - avgProcessingTime).toFixed(1)} min faster than target`
                    : `${(avgProcessingTime - 8.0).toFixed(1)} min slower than target`
                  }
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">On Track</span>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">{formatPercentage(targetAchievement)}</h3>
                <p className="text-sm text-muted-foreground">Target Achievement</p>
                <div className={`text-xs ${targetAchievement >= 100 ? 'text-green-700' : 'text-amber-700'}`}>
                  {targetAchievement >= 100 ? 'Exceeding targets' : 'Below target'}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Processing Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              {selectedTimeRange === 'today' ? 'Hourly Processing Rate' : 
               selectedTimeRange === 'week' ? 'Daily Processing Rate' : 'Weekly Processing Rate'}
              {selectedZone !== 'all' && (
                <Badge variant="outline" className="ml-2 text-xs">
                  {dataByZone[selectedZone as keyof typeof dataByZone].name}
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyProcessingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="hour" 
                    tick={{ fontSize: 12 }}
                    tickLine={{ stroke: '#e0e0e0' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickLine={{ stroke: '#e0e0e0' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value, name) => [
                      name === 'orders' ? `${value} orders` : 
                      name === 'target' ? `${value} target` : 
                      `${value}% efficiency`,
                      name === 'orders' ? 'Processed' : 
                      name === 'target' ? 'Target' : 'Efficiency'
                    ]}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="orders"
                    stackId="1"
                    stroke="#568EF5"
                    fill="url(#gradient1)"
                    name="orders"
                  />
                  <Area
                    type="monotone"
                    dataKey="target"
                    stackId="2"
                    stroke="#4B36BF"
                    fill="url(#gradient2)"
                    name="target"
                  />
                  <defs>
                    <linearGradient id="gradient1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#568EF5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#568EF5" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="gradient2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4B36BF" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#4B36BF" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Processing Bottlenecks Analysis */}
        {/* Staff Performance Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Staff Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {staffPerformanceData.map((staff, index) => (
                <div key={index} className="p-4 bg-muted rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-foreground">{staff.name}</h4>
                      <p className="text-sm text-muted-foreground">Zone {staff.zone}</p>
                    </div>
                    <Badge 
                      variant={staff.efficiency >= 100 ? "default" : "secondary"}
                      className={staff.efficiency >= 100 ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-muted text-foreground"}
                    >
                      {formatPercentage(staff.efficiency)}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Orders Processed:</span>
                      <span className="font-medium">{staff.orders}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Target:</span>
                      <span className="text-muted-foreground">{staff.target}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className={`h-2 rounded-full ${
                          staff.efficiency >= 100 ? 'bg-transparent dark:bg-green-950/200' : 'bg-transparent dark:bg-blue-950/200'
                        }`}
                        style={{ width: `${Math.min(staff.efficiency, 100)}%` }}
                      />
                    </div>
                  </div>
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
