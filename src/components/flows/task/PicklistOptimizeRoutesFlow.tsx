import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  Route, 
  Zap, 
  MapPin, 
  TrendingUp, 
  BarChart3, 
  Clock, 
  Target, 
  Users, 
  Package, 
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Info,
  Play,
  Pause,
  Settings,
  Eye,
  Navigation,
  Activity,
  Award,
  Lightbulb,
  Compass,
  Timer,
  ChevronRight,
  ChevronDown,
  Filter,
  Download,
  Save,
  RotateCcw
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { Separator } from "../../ui/separator";
import { Progress } from "../../ui/progress";
import { Slider } from "../../ui/slider";
import { UserRole } from "../../../App";

interface PicklistOptimizeRoutesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function PicklistOptimizeRoutesFlow({ 
  onBack, 
  onClose, 
  currentRole 
}: PicklistOptimizeRoutesFlowProps) {
  const [activeTab, setActiveTab] = useState("analysis");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [expandedZone, setExpandedZone] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [optimizationConfig, setOptimizationConfig] = useState({
    priorityWeight: 40,
    distanceWeight: 35,
    timeWeight: 25,
    includeCrossDocking: true,
    enableBatchOptimization: true,
    considerTrafficPatterns: false,
    optimizeBreakTimes: true,
    maxRouteTime: 480, // minutes
    zones: ["Zone A", "Zone B", "Zone C"],
    algorithm: "ai-enhanced"
  });

  const currentMetrics = {
    averagePickTime: 42,
    totalDistance: 2.4,
    routeEfficiency: 73,
    crossZoneTravel: 18,
    bottlenecks: 3,
    slaCompliance: 89
  };

  const optimizedMetrics = {
    averagePickTime: 35,
    totalDistance: 1.8,
    routeEfficiency: 92,
    crossZoneTravel: 8,
    bottlenecks: 1,
    slaCompliance: 96
  };

  const improvements = {
    timeReduction: Math.round(((currentMetrics.averagePickTime - optimizedMetrics.averagePickTime) / currentMetrics.averagePickTime) * 100),
    distanceReduction: Math.round(((currentMetrics.totalDistance - optimizedMetrics.totalDistance) / currentMetrics.totalDistance) * 100),
    efficiencyImprovement: optimizedMetrics.routeEfficiency - currentMetrics.routeEfficiency,
    slaImprovement: optimizedMetrics.slaCompliance - currentMetrics.slaCompliance
  };

  const zoneAnalysis = [
    {
      zone: "Zone A",
      currentEfficiency: 78,
      optimizedEfficiency: 94,
      bottlenecks: ["Location A-14", "Location A-28"],
      suggestions: [
        "Relocate high-frequency items closer to zone entrance",
        "Implement one-way traffic flow in narrow aisles",
        "Add secondary pickup point for bulk items"
      ],
      estimatedImprovement: "16% faster picking"
    },
    {
      zone: "Zone B", 
      currentEfficiency: 85,
      optimizedEfficiency: 92,
      bottlenecks: ["Location B-05"],
      suggestions: [
        "Optimize shelf height for ergonomic picking",
        "Reduce congestion at central junction",
        "Add express lane for priority items"
      ],
      estimatedImprovement: "7% faster picking"
    },
    {
      zone: "Zone C",
      currentEfficiency: 65,
      optimizedEfficiency: 89,
      bottlenecks: ["Location C-12", "Location C-20", "Location C-31"],
      suggestions: [
        "Redesign layout to reduce backtracking",
        "Install additional pick points",
        "Create dedicated paths for different item types"
      ],
      estimatedImprovement: "24% faster picking"
    }
  ];

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    const analysisSteps = [
      { step: "Scanning current routes...", progress: 15 },
      { step: "Analyzing historical data...", progress: 30 },
      { step: "Identifying bottlenecks...", progress: 50 },
      { step: "Calculating optimal paths...", progress: 70 },
      { step: "Validating improvements...", progress: 85 },
      { step: "Analysis complete!", progress: 100 }
    ];

    for (const { step, progress } of analysisSteps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setAnalysisProgress(progress);
    }

    setIsAnalyzing(false);
  };

  const handleOptimize = async () => {
    setIsOptimizing(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsOptimizing(false);
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return "text-green-600 bg-transparent dark:bg-green-950/30";
    if (efficiency >= 75) return "text-yellow-600 bg-transparent dark:bg-yellow-950/30";
    return "text-red-600 bg-transparent dark:bg-red-950/30";
  };

  const getImprovementColor = (improvement: number) => {
    if (improvement > 0) return "text-green-600";
    if (improvement < 0) return "text-red-600";
    return "text-muted-foreground";
  };

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="h-full flex flex-col bg-card">
        {/* Fixed Header */}
        <div className="flex-shrink-0 border-b bg-card p-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                AI Route Optimization
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Optimize picking routes with AI-powered analysis and recommendations
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              <Zap className="w-3 h-3 mr-1" />
              AI Enhanced
            </Badge>
            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs">
              {optimizationConfig.zones.length} Zones
            </Badge>
          </div>
        </div>

        {/* Quick Metrics */}
        <div className="mt-4 grid grid-cols-4 gap-4">
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <Timer className="w-4 h-4 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Avg Pick Time</p>
                <p className="text-xs text-muted-foreground">{currentMetrics.averagePickTime} min</p>
              </div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-green-600" />
              <div>
                <p className="text-sm font-medium">Route Distance</p>
                <p className="text-xs text-muted-foreground">{currentMetrics.totalDistance} km</p>
              </div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-600" />
              <div>
                <p className="text-sm font-medium">Efficiency</p>
                <p className="text-xs text-muted-foreground">{currentMetrics.routeEfficiency}%</p>
              </div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <div>
                <p className="text-sm font-medium">Bottlenecks</p>
                <p className="text-xs text-muted-foreground">{currentMetrics.bottlenecks} identified</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Analysis Progress */}
        {isAnalyzing && (
          <div className="mt-4 p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
              <p className="font-medium text-blue-800 dark:text-blue-400">Analyzing Current Routes</p>
            </div>
            <Progress value={analysisProgress} className="h-2 mb-2" />
            <p className="text-sm text-blue-700">
              {analysisProgress < 100 ? "Analyzing route patterns and identifying optimization opportunities..." : "Analysis completed successfully!"}
            </p>
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="analysis">Analysis</TabsTrigger>
                <TabsTrigger value="optimization">Optimization</TabsTrigger>
                <TabsTrigger value="zones">Zone Details</TabsTrigger>
                <TabsTrigger value="implementation">Implementation</TabsTrigger>
              </TabsList>

              <TabsContent value="analysis" className="space-y-6">
                {/* Current Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Current Route Performance
                    </CardTitle>
                    <CardDescription>
                      Analysis of current picking route efficiency and bottlenecks
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-1">{currentMetrics.averagePickTime}m</div>
                        <div className="text-sm text-muted-foreground">Average Pick Time</div>
                        <div className="text-xs text-muted-foreground mt-1">Per picklist completion</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-1">{currentMetrics.totalDistance}km</div>
                        <div className="text-sm text-muted-foreground">Total Distance</div>
                        <div className="text-xs text-muted-foreground mt-1">Average per route</div>
                      </div>
                      
                      <div className="text-center">
                        <div className={`text-3xl font-bold mb-1 ${getEfficiencyColor(currentMetrics.routeEfficiency).split(' ')[0]}`}>
                          {currentMetrics.routeEfficiency}%
                        </div>
                        <div className="text-sm text-muted-foreground">Route Efficiency</div>
                        <div className="text-xs text-muted-foreground mt-1">Overall optimization score</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-3xl font-bold text-orange-600 mb-1">{currentMetrics.crossZoneTravel}%</div>
                        <div className="text-sm text-muted-foreground">Cross-zone Travel</div>
                        <div className="text-xs text-muted-foreground mt-1">Time spent between zones</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-3xl font-bold text-red-600 mb-1">{currentMetrics.bottlenecks}</div>
                        <div className="text-sm text-muted-foreground">Active Bottlenecks</div>
                        <div className="text-xs text-muted-foreground mt-1">Areas needing attention</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600 mb-1">{currentMetrics.slaCompliance}%</div>
                        <div className="text-sm text-muted-foreground">SLA Compliance</div>
                        <div className="text-xs text-muted-foreground mt-1">On-time completion rate</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Analysis Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      Route Analysis
                    </CardTitle>
                    <CardDescription>
                      Run comprehensive analysis to identify optimization opportunities
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">AI-Powered Route Analysis</p>
                        <p className="text-sm text-muted-foreground">
                          Analyze current routes and identify improvement opportunities using machine learning algorithms
                        </p>
                      </div>
                      <Button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing}
                        className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                      >
                        {isAnalyzing ? (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 mr-2" />
                            Start Analysis
                          </>
                        )}
                      </Button>
                    </div>

                    {analysisProgress === 100 && (
                      <div className="p-4 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <p className="font-medium text-green-800 dark:text-green-400">Analysis Completed</p>
                        </div>
                        <p className="text-sm text-green-700 mb-3">
                          Route analysis identified significant optimization opportunities across all zones.
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-green-700">Potential time savings:</span>
                            <span className="ml-2 font-medium">{improvements.timeReduction}%</span>
                          </div>
                          <div>
                            <span className="text-green-700">Distance reduction:</span>
                            <span className="ml-2 font-medium">{improvements.distanceReduction}%</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Key Insights */}
                {analysisProgress === 100 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Key Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-blue-800 dark:text-blue-400">High Cross-Zone Movement</p>
                            <p className="text-sm text-blue-700">
                              18% of picking time is spent traveling between zones. Optimizing zone assignments could reduce this significantly.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-yellow-800 dark:text-yellow-400">Zone C Inefficiency</p>
                            <p className="text-sm text-yellow-700">
                              Zone C shows 35% lower efficiency than optimal. Layout redesign and item repositioning recommended.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-green-800 dark:text-green-400">Optimization Potential</p>
                            <p className="text-sm text-green-700">
                              AI models predict up to 25% improvement in overall efficiency with recommended optimizations.
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="optimization" className="space-y-6">
                {/* Optimization Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      Optimization Parameters
                    </CardTitle>
                    <CardDescription>
                      Configure optimization weights and preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Label>Priority Weight</Label>
                          <span className="text-sm text-muted-foreground">{optimizationConfig.priorityWeight}%</span>
                        </div>
                        <Slider
                          value={[optimizationConfig.priorityWeight]}
                          onValueChange={([value]) => setOptimizationConfig(prev => ({ ...prev, priorityWeight: value }))}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <p className="text-xs text-muted-foreground mt-1">How much to prioritize high-priority items in route planning</p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Label>Distance Weight</Label>
                          <span className="text-sm text-muted-foreground">{optimizationConfig.distanceWeight}%</span>
                        </div>
                        <Slider
                          value={[optimizationConfig.distanceWeight]}
                          onValueChange={([value]) => setOptimizationConfig(prev => ({ ...prev, distanceWeight: value }))}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Importance of minimizing travel distance</p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Label>Time Weight</Label>
                          <span className="text-sm text-muted-foreground">{optimizationConfig.timeWeight}%</span>
                        </div>
                        <Slider
                          value={[optimizationConfig.timeWeight]}
                          onValueChange={([value]) => setOptimizationConfig(prev => ({ ...prev, timeWeight: value }))}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Focus on minimizing total picking time</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium">Advanced Options</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Cross-docking Optimization</p>
                            <p className="text-sm text-muted-foreground">Optimize routes for cross-docking operations</p>
                          </div>
                          <Switch
                            checked={optimizationConfig.includeCrossDocking}
                            onCheckedChange={(checked) => setOptimizationConfig(prev => ({ ...prev, includeCrossDocking: checked }))}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Batch Optimization</p>
                            <p className="text-sm text-muted-foreground">Optimize multiple picklists simultaneously</p>
                          </div>
                          <Switch
                            checked={optimizationConfig.enableBatchOptimization}
                            onCheckedChange={(checked) => setOptimizationConfig(prev => ({ ...prev, enableBatchOptimization: checked }))}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Traffic Pattern Analysis</p>
                            <p className="text-sm text-muted-foreground">Consider warehouse traffic patterns in optimization</p>
                          </div>
                          <Switch
                            checked={optimizationConfig.considerTrafficPatterns}
                            onCheckedChange={(checked) => setOptimizationConfig(prev => ({ ...prev, considerTrafficPatterns: checked }))}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">Break Time Optimization</p>
                            <p className="text-sm text-muted-foreground">Optimize routes around scheduled break times</p>
                          </div>
                          <Switch
                            checked={optimizationConfig.optimizeBreakTimes}
                            onCheckedChange={(checked) => setOptimizationConfig(prev => ({ ...prev, optimizeBreakTimes: checked }))}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Optimization Algorithm</Label>
                      <Select
                        value={optimizationConfig.algorithm}
                        onValueChange={(value) => setOptimizationConfig(prev => ({ ...prev, algorithm: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ai-enhanced">AI-Enhanced (Recommended)</SelectItem>
                          <SelectItem value="genetic">Genetic Algorithm</SelectItem>
                          <SelectItem value="nearest-neighbor">Nearest Neighbor</SelectItem>
                          <SelectItem value="ant-colony">Ant Colony Optimization</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">Choose the optimization algorithm for route calculation</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Optimization Results */}
                {analysisProgress === 100 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Award className="w-5 h-5" />
                        Optimization Results
                      </CardTitle>
                      <CardDescription>
                        Projected improvements with optimized routes
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-6">
                        {/* Current vs Optimized */}
                        <div className="space-y-4">
                          <h4 className="font-medium">Current Performance</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">Pick Time:</span>
                              <span className="font-medium">{currentMetrics.averagePickTime} min</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">Distance:</span>
                              <span className="font-medium">{currentMetrics.totalDistance} km</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">Efficiency:</span>
                              <span className="font-medium">{currentMetrics.routeEfficiency}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">SLA Compliance:</span>
                              <span className="font-medium">{currentMetrics.slaCompliance}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-medium">Optimized Performance</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">Pick Time:</span>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{optimizedMetrics.averagePickTime} min</span>
                                <span className={`text-xs ${getImprovementColor(improvements.timeReduction)}`}>
                                  (-{improvements.timeReduction}%)
                                </span>
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">Distance:</span>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{optimizedMetrics.totalDistance} km</span>
                                <span className={`text-xs ${getImprovementColor(improvements.distanceReduction)}`}>
                                  (-{improvements.distanceReduction}%)
                                </span>
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">Efficiency:</span>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{optimizedMetrics.routeEfficiency}%</span>
                                <span className={`text-xs ${getImprovementColor(improvements.efficiencyImprovement)}`}>
                                  (+{improvements.efficiencyImprovement}%)
                                </span>
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-muted-foreground">SLA Compliance:</span>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{optimizedMetrics.slaCompliance}%</span>
                                <span className={`text-xs ${getImprovementColor(improvements.slaImprovement)}`}>
                                  (+{improvements.slaImprovement}%)
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Separator className="my-6" />

                      <div className="text-center">
                        <Button
                          onClick={handleOptimize}
                          disabled={isOptimizing}
                          size="lg"
                          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                        >
                          {isOptimizing ? (
                            <>
                              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                              Optimizing Routes...
                            </>
                          ) : (
                            <>
                              <Zap className="w-4 h-4 mr-2" />
                              Apply Optimization
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="zones" className="space-y-6">
                {/* Zone Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Zone-by-Zone Analysis
                    </CardTitle>
                    <CardDescription>
                      Detailed optimization analysis for each warehouse zone
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {zoneAnalysis.map((zone) => (
                        <div key={zone.zone} className="border rounded-lg">
                          <div
                            className="p-4 cursor-pointer hover:bg-muted"
                            onClick={() => setExpandedZone(expandedZone === zone.zone ? null : zone.zone)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div>
                                  <h4 className="font-medium">{zone.zone}</h4>
                                  <p className="text-sm text-muted-foreground">{zone.estimatedImprovement}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-center">
                                  <div className="text-sm font-medium">Current</div>
                                  <div className={`text-lg font-bold ${getEfficiencyColor(zone.currentEfficiency).split(' ')[0]}`}>
                                    {zone.currentEfficiency}%
                                  </div>
                                </div>
                                <div className="text-center">
                                  <div className="text-sm font-medium">Optimized</div>
                                  <div className={`text-lg font-bold ${getEfficiencyColor(zone.optimizedEfficiency).split(' ')[0]}`}>
                                    {zone.optimizedEfficiency}%
                                  </div>
                                </div>
                                {expandedZone === zone.zone ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                              </div>
                            </div>
                          </div>

                          {expandedZone === zone.zone && (
                            <div className="px-4 pb-4 border-t">
                              <div className="mt-4 space-y-4">
                                <div>
                                  <h5 className="font-medium mb-2">Identified Bottlenecks</h5>
                                  <div className="flex flex-wrap gap-2">
                                    {zone.bottlenecks.map((bottleneck, index) => (
                                      <Badge key={index} variant="outline" className="text-xs">
                                        <AlertTriangle className="w-3 h-3 mr-1" />
                                        {bottleneck}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h5 className="font-medium mb-2">Optimization Suggestions</h5>
                                  <div className="space-y-2">
                                    {zone.suggestions.map((suggestion, index) => (
                                      <div key={index} className="flex items-start gap-2 text-sm">
                                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span>{suggestion}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="text-center">
                                  <Button variant="outline" size="sm">
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Zone Layout
                                  </Button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="implementation" className="space-y-6">
                {/* Implementation Plan */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Play className="w-5 h-5" />
                      Implementation Plan
                    </CardTitle>
                    <CardDescription>
                      Step-by-step plan to implement route optimizations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          phase: "Phase 1: Immediate Improvements",
                          duration: "1-2 days",
                          items: [
                            "Update route calculation algorithm",
                            "Implement optimized zone assignments",
                            "Deploy new picking sequences"
                          ]
                        },
                        {
                          phase: "Phase 2: Layout Adjustments",
                          duration: "1-2 weeks",
                          items: [
                            "Relocate high-frequency items",
                            "Optimize shelf layouts in Zone C",
                            "Install additional waypoint markers"
                          ]
                        },
                        {
                          phase: "Phase 3: Advanced Features",
                          duration: "2-4 weeks",
                          items: [
                            "Implement traffic pattern analysis",
                            "Deploy AI-powered dynamic routing",
                            "Install zone transition optimization"
                          ]
                        }
                      ].map((phase, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium">{phase.phase}</h4>
                            <Badge variant="secondary">{phase.duration}</Badge>
                          </div>
                          <div className="space-y-2">
                            {phase.items.map((item, itemIndex) => (
                              <div key={itemIndex} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Assessment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      Risk Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                        <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-800 dark:text-yellow-400">Training Required</p>
                          <p className="text-sm text-yellow-700">Staff will need training on new routes and procedures</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                        <Info className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-800 dark:text-blue-400">Adjustment Period</p>
                          <p className="text-sm text-blue-700">Expect 1-2 weeks for full adaptation to optimized routes</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-green-800 dark:text-green-400">Rollback Plan</p>
                          <p className="text-sm text-green-700">Previous routes can be restored within 24 hours if needed</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Implementation Controls */}
                <Card>
                  <CardHeader>
                    <CardTitle>Implementation Controls</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="justify-start">
                        <Download className="w-4 h-4 mr-2" />
                        Export Implementation Plan
                      </Button>
                      <Button variant="outline" className="justify-start">
                        <Save className="w-4 h-4 mr-2" />
                        Save Configuration
                      </Button>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Gradual Rollout</p>
                        <p className="text-sm text-muted-foreground">Implement changes gradually across zones</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Performance Monitoring</p>
                        <p className="text-sm text-muted-foreground">Monitor performance during implementation</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Route className="w-4 h-4" />
            <span>AI Route Optimization System</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              disabled={analysisProgress === 0}
            >
              <Zap className="w-4 h-4 mr-2" />
              Deploy Optimization
            </Button>
          </div>
        </div>
      </div>
      </div>
    </AsyncDataContainer>
  );
}
