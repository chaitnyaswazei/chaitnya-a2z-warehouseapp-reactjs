import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Target, 
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  X,
  Clock,
  BarChart3,
  Users,
  Package,
  Truck,
  Bell,
  FileText,
  Calendar,
  Filter,
  Download,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";

interface SLAMonitoringFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
}

export function SLAMonitoringFlow({ open, onOpenChange, currentRole }: SLAMonitoringFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [timeRange, setTimeRange] = useState("today");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  // Mock SLA data
  const slaMetrics = {
    overall: {
      compliance: 94.2,
      trend: 2.1,
      target: 95.0,
      status: "warning"
    },
    picking: {
      average: 28.5,
      target: 30,
      compliance: 96.8,
      trend: -1.2
    },
    packing: {
      average: 12.3,
      target: 15,
      compliance: 98.1,
      trend: 0.5
    },
    shipping: {
      average: 45.2,
      target: 60,
      compliance: 92.4,
      trend: 3.2
    },
    total: {
      average: 98.7,
      target: 120,
      compliance: 94.2,
      trend: 1.8
    }
  };

  const atRiskOrders = [
    {
      id: "ORD-2024-001",
      merchant: "TechCorp Solutions",
      stage: "packing",
      timeRemaining: 12,
      slaTime: 30,
      priority: "high",
      risk: "medium"
    },
    {
      id: "ORD-2024-003",
      merchant: "Quick Mart",
      stage: "picking",
      timeRemaining: 8,
      slaTime: 30,
      priority: "high",
      risk: "high"
    },
    {
      id: "ORD-2024-005",
      merchant: "Retail Express",
      stage: "shipping",
      timeRemaining: 25,
      slaTime: 60,
      priority: "medium",
      risk: "low"
    }
  ];

  const slaBreaches = [
    {
      id: "ORD-2024-002",
      merchant: "Food Haven",
      stage: "total",
      breachTime: 15,
      reason: "Inventory shortage",
      action: "Escalated to manager",
      timestamp: "2024-01-15 14:30"
    },
    {
      id: "ORD-2024-004",
      merchant: "Tech Store",
      stage: "picking",
      breachTime: 8,
      reason: "Staff shortage",
      action: "Additional resources assigned",
      timestamp: "2024-01-15 12:15"
    }
  ];

  const teamPerformance = [
    {
      name: "John Smith",
      role: "Senior Picker",
      pickingTime: 25.4,
      packingTime: 10.2,
      compliance: 98.5,
      ordersCompleted: 12
    },
    {
      name: "Sarah Chen",
      role: "Picker",
      pickingTime: 29.8,
      packingTime: 13.1,
      compliance: 95.2,
      ordersCompleted: 9
    },
    {
      name: "Mike Davis",
      role: "Picker",
      pickingTime: 32.1,
      packingTime: 14.5,
      compliance: 91.8,
      ordersCompleted: 8
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getComplianceColor = (compliance: number, target: number = 95) => {
    if (compliance >= target) return "text-green-600";
    if (compliance >= target - 5) return "text-yellow-600";
    return "text-red-600";
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overall SLA</p>
                <p className={`text-2xl font-bold ${getComplianceColor(slaMetrics.overall.compliance)}`}>
                  {slaMetrics.overall.compliance}%
                </p>
                <div className="flex items-center gap-1 mt-1">
                  {slaMetrics.overall.trend > 0 ? (
                    <TrendingUp className="w-3 h-3 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-600" />
                  )}
                  <span className={`text-xs font-medium ${
                    slaMetrics.overall.trend > 0 ? "text-green-600" : "text-red-600"
                  }`}>
                    {Math.abs(slaMetrics.overall.trend)}%
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-blue-950/30 flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">At Risk Orders</p>
                <p className="text-2xl font-bold text-orange-600">{atRiskOrders.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Requiring attention</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-orange-950/30 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">SLA Breaches</p>
                <p className="text-2xl font-bold text-red-600">{slaBreaches.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Today</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-red-950/30 flex items-center justify-center">
                <X className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Fulfillment</p>
                <p className="text-2xl font-bold text-green-600">{slaMetrics.total.average} min</p>
                <p className="text-xs text-muted-foreground mt-1">Target: {slaMetrics.total.target} min</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-green-950/30 flex items-center justify-center">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Stage Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Picking", data: slaMetrics.picking, icon: Package },
                { name: "Packing", data: slaMetrics.packing, icon: Package },
                { name: "Shipping", data: slaMetrics.shipping, icon: Truck }
              ].map((stage, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <stage.icon className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{stage.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Avg: {stage.data.average} min | Target: {stage.data.target} min
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-medium ${getComplianceColor(stage.data.compliance)}`}>
                      {stage.data.compliance}%
                    </div>
                    <div className="flex items-center gap-1">
                      {stage.data.trend > 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-600" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" />
                      )}
                      <span className={`text-xs ${
                        stage.data.trend > 0 ? "text-green-600" : "text-red-600"
                      }`}>
                        {Math.abs(stage.data.trend)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-muted rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">SLA compliance chart would be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAtRiskOrders = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Orders at Risk</h3>
        <div className="flex gap-2">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk</SelectItem>
              <SelectItem value="high">High Risk</SelectItem>
              <SelectItem value="medium">Medium Risk</SelectItem>
              <SelectItem value="low">Low Risk</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={atRiskOrders.length === 0}
        error={null}
        skeletonType="list"
        skeletonCount={3}
        emptyState={{
          icon: AlertTriangle,
          title: "No At-Risk Orders",
          description: "No orders are currently at risk",
          variant: "default" as const,
        }}
      >
        <div className="space-y-3">
          {atRiskOrders.map((order) => (
          <Card key={order.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{order.id}</div>
                    <div className="text-sm text-muted-foreground">{order.merchant}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getRiskColor(order.risk)}>
                    {order.risk} risk
                  </Badge>
                  <Badge className={`text-xs ${
                    order.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                    order.priority === "high" ? "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" :
                    "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
                  }`}>
                    {order.priority}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Current Stage:</span>
                  <div className="font-medium capitalize">{order.stage}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Time Remaining:</span>
                  <div className="font-medium text-orange-600">{order.timeRemaining} min</div>
                </div>
                <div>
                  <span className="text-muted-foreground">SLA Time:</span>
                  <div className="font-medium">{order.slaTime} min</div>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>Time Progress</span>
                  <span>{Math.round(((order.slaTime - order.timeRemaining) / order.slaTime) * 100)}%</span>
                </div>
                <Progress 
                  value={((order.slaTime - order.timeRemaining) / order.slaTime) * 100} 
                  className="h-2"
                />
              </div>

              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline">
                  <Bell className="w-4 h-4 mr-1" />
                  Escalate
                </Button>
                <Button size="sm" variant="outline">
                  <Users className="w-4 h-4 mr-1" />
                  Reassign
                </Button>
                <Button size="sm" variant="outline">
                  <FileText className="w-4 h-4 mr-1" />
                  Details
                </Button>
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      </AsyncDataContainer>
    </div>
  );

  const renderBreaches = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">SLA Breaches</h3>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={slaBreaches.length === 0}
        error={null}
        skeletonType="list"
        skeletonCount={2}
        emptyState={{
          icon: CheckCircle,
          title: "No SLA Breaches",
          description: "All orders are meeting SLA requirements",
          variant: "default" as const,
        }}
      >
        <div className="space-y-3">
          {slaBreaches.map((breach) => (
          <Card key={breach.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                    <X className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{breach.id}</div>
                    <div className="text-sm text-muted-foreground">{breach.merchant}</div>
                  </div>
                </div>
                <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 text-xs">
                  Breach: +{breach.breachTime} min
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                <div>
                  <span className="text-muted-foreground">Stage:</span>
                  <div className="font-medium capitalize">{breach.stage}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Timestamp:</span>
                  <div className="font-medium">{breach.timestamp}</div>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Reason:</span>
                  <div className="font-medium">{breach.reason}</div>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Action Taken:</span>
                  <div className="font-medium text-blue-600">{breach.action}</div>
                </div>
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      </AsyncDataContainer>
    </div>
  );

  const renderTeamPerformance = () => (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground">Team Performance</h3>

      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={teamPerformance.length === 0}
        error={null}
        skeletonType="grid"
        skeletonCount={3}
        emptyState={{
          icon: Users,
          title: "No Team Data",
          description: "No team performance data available",
          variant: "default" as const,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamPerformance.map((member, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{member.name}</div>
                  <div className="text-sm text-muted-foreground">{member.role}</div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Picking Avg:</span>
                  <span className="font-medium">{member.pickingTime} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Packing Avg:</span>
                  <span className="font-medium">{member.packingTime} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Compliance:</span>
                  <span className={`font-medium ${getComplianceColor(member.compliance)}`}>
                    {member.compliance}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Orders Today:</span>
                  <span className="font-medium">{member.ordersCompleted}</span>
                </div>
              </div>

              <div className="mt-3">
                <Progress value={member.compliance} className="h-2" />
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      </AsyncDataContainer>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-4xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[90vw] max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">SLA Monitoring Dashboard</h2>
              <p className="text-sm text-muted-foreground">Monitor service level agreements and performance</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-4 w-full mb-6">
                  <TabsTrigger value="overview" className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="at-risk" className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    At Risk
                  </TabsTrigger>
                  <TabsTrigger value="breaches" className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    Breaches
                  </TabsTrigger>
                  <TabsTrigger value="team" className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Team
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview">{renderOverview()}</TabsContent>
                <TabsContent value="at-risk">{renderAtRiskOrders()}</TabsContent>
                <TabsContent value="breaches">{renderBreaches()}</TabsContent>
                <TabsContent value="team">{renderTeamPerformance()}</TabsContent>
              </Tabs>
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        <div className="border-t p-6">
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            <div className="flex gap-2">
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
              <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                <Bell className="w-4 h-4 mr-2" />
                Configure Alerts
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
