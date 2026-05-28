import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Activity, 
  Package, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Truck,
  BarChart3,
  Filter,
  Search,
  RefreshCw,
  Download,
  Eye,
  Play,
  Pause,
  RotateCcw,
  ArrowRight,
  MapPin,
  Calendar,
  User
} from "lucide-react";
import { UserRole } from "../../../App";

interface OrderPipelineFlowProps {
  onClose: () => void;
  onBack: () => void;
  currentRole: UserRole;
}

interface Order {
  id: string;
  merchantName: string;
  orderNumber: string;
  status: "pending" | "picking" | "packing" | "quality_check" | "ready_to_ship" | "shipped" | "delayed";
  priority: "low" | "medium" | "high";
  items: number;
  value: number;
  assignedTo?: string;
  createdAt: string;
  estimatedCompletion: string;
  currentStage: string;
  progress: number;
  location: string;
  alerts?: string[];
}

const mockOrders: Order[] = [
  {
    id: "ORD-001",
    merchantName: "TechStore Pro",
    orderNumber: "TSP-2024-001",
    status: "picking",
    priority: "high",
    items: 15,
    value: 2450.00,
    assignedTo: "Sarah Chen",
    createdAt: "2024-01-15T08:30:00Z",
    estimatedCompletion: "2024-01-15T14:30:00Z",
    currentStage: "Zone A - Hardware Collection",
    progress: 65,
    location: "Zone A",
    alerts: ["Missing POS terminal - Variant XP200"]
  },
  {
    id: "ORD-002",
    merchantName: "QuickBite Restaurants",
    orderNumber: "QBR-2024-087",
    status: "quality_check",
    priority: "medium",
    items: 8,
    value: 1820.00,
    assignedTo: "Marcus Johnson",
    createdAt: "2024-01-15T07:45:00Z",
    estimatedCompletion: "2024-01-15T13:00:00Z",
    currentStage: "Quality Inspection",
    progress: 85,
    location: "QC Station 2"
  },
  {
    id: "ORD-003",
    merchantName: "Fashion Forward",
    orderNumber: "FF-2024-156",
    status: "ready_to_ship",
    priority: "low",
    items: 12,
    value: 950.00,
    assignedTo: "Elena Rodriguez",
    createdAt: "2024-01-15T06:15:00Z",
    estimatedCompletion: "2024-01-15T12:15:00Z",
    currentStage: "Awaiting Dispatch",
    progress: 100,
    location: "Shipping Bay 3"
  },
  {
    id: "ORD-004",
    merchantName: "Metro Coffee Co",
    orderNumber: "MCC-2024-223",
    status: "delayed",
    priority: "high",
    items: 22,
    value: 3200.00,
    assignedTo: "David Park",
    createdAt: "2024-01-14T16:30:00Z",
    estimatedCompletion: "2024-01-15T10:30:00Z",
    currentStage: "Delayed - Equipment Issue",
    progress: 45,
    location: "Zone B",
    alerts: ["Equipment malfunction", "SLA breach risk"]
  },
  {
    id: "ORD-005",
    merchantName: "Urban Fitness",
    orderNumber: "UF-2024-089",
    status: "packing",
    priority: "medium",
    items: 6,
    value: 1150.00,
    assignedTo: "Jennifer Liu",
    createdAt: "2024-01-15T09:00:00Z",
    estimatedCompletion: "2024-01-15T15:00:00Z",
    currentStage: "Packing Station 1",
    progress: 75,
    location: "Packing Area"
  }
];

export function OrderPipelineFlow({ onClose, onBack, currentRole }: OrderPipelineFlowProps) {
  const [selectedTab, setSelectedTab] = useState("active");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const pipelineStats = {
    totalOrders: mockOrders.length,
    activeOrders: mockOrders.filter(o => !["shipped", "delayed"].includes(o.status)).length,
    delayedOrders: mockOrders.filter(o => o.status === "delayed").length,
    urgentOrders: mockOrders.filter(o => o.priority === "high").length,
    avgCompletionTime: "4.2 hours",
    onTimeDeliveryRate: 94.2
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-muted text-muted-foreground border-border";
      case "picking": return "bg-transparent dark:bg-blue-950/30 text-blue-700 border-blue-200 dark:border-blue-800";
      case "packing": return "bg-transparent dark:bg-yellow-950/30 text-yellow-700 border-yellow-200 dark:border-yellow-800";
      case "quality_check": return "bg-transparent dark:bg-purple-950/30 text-purple-700 border-purple-200 dark:border-purple-800";
      case "ready_to_ship": return "bg-transparent dark:bg-green-950/30 text-green-700 border-green-200 dark:border-green-800";
      case "shipped": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "delayed": return "bg-transparent dark:bg-red-950/30 text-red-700 border-red-200 dark:border-red-800";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low": return "bg-muted text-muted-foreground";
      case "medium": return "bg-transparent dark:bg-blue-950/30 text-blue-600";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-600";
      case "urgent": return "bg-transparent dark:bg-red-950/30 text-red-600";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-3 h-3" />;
      case "picking": return <Package className="w-3 h-3" />;
      case "packing": return <Package className="w-3 h-3" />;
      case "quality_check": return <CheckCircle className="w-3 h-3" />;
      case "ready_to_ship": return <Truck className="w-3 h-3" />;
      case "shipped": return <CheckCircle className="w-3 h-3" />;
      case "delayed": return <AlertTriangle className="w-3 h-3" />;
      default: return <Activity className="w-3 h-3" />;
    }
  };

  const filteredOrders = mockOrders
    .filter(order => {
      if (filterStatus !== "all" && order.status !== filterStatus) return false;
      if (filterPriority !== "all" && order.priority !== filterPriority) return false;
      if (searchTerm && !order.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    });

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Pipeline Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-transparent dark:bg-blue-950/20 rounded-lg">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Orders</p>
                <p className="text-2xl font-bold">{pipelineStats.activeOrders}</p>
                <p className="text-xs text-muted-foreground">of {pipelineStats.totalOrders} total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-transparent dark:bg-red-950/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Delayed Orders</p>
                <p className="text-2xl font-bold">{pipelineStats.delayedOrders}</p>
                <p className="text-xs text-red-600">Requires attention</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-transparent dark:bg-orange-950/20 rounded-lg">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Completion</p>
                <p className="text-2xl font-bold">{pipelineStats.avgCompletionTime}</p>
                <p className="text-xs text-green-600">Within SLA</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-transparent dark:bg-green-950/20 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">On-Time Rate</p>
                <p className="text-2xl font-bold">{pipelineStats.onTimeDeliveryRate}%</p>
                <p className="text-xs text-green-600">Target: 95%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pipeline Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Order Pipeline Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Stage Progress */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
              {[
                { stage: "Pending", count: mockOrders.filter(o => o.status === "pending").length, color: "gray" },
                { stage: "Picking", count: mockOrders.filter(o => o.status === "picking").length, color: "blue" },
                { stage: "Packing", count: mockOrders.filter(o => o.status === "packing").length, color: "yellow" },
                { stage: "QC", count: mockOrders.filter(o => o.status === "quality_check").length, color: "purple" },
                { stage: "Ready", count: mockOrders.filter(o => o.status === "ready_to_ship").length, color: "green" },
                { stage: "Shipped", count: mockOrders.filter(o => o.status === "shipped").length, color: "emerald" }
              ].map((stage, index) => (
                <div key={stage.stage} className="text-center">
                  <div className={`w-12 h-12 mx-auto rounded-full bg-${stage.color}-100 flex items-center justify-center mb-2`}>
                    <span className={`text-${stage.color}-600 font-bold`}>{stage.count}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{stage.stage}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderOrdersList = () => (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-border rounded-lg text-sm"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-border rounded-lg px-3 py-2 text-sm"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="picking">Picking</option>
            <option value="packing">Packing</option>
            <option value="quality_check">Quality Check</option>
            <option value="ready_to_ship">Ready to Ship</option>
            <option value="delayed">Delayed</option>
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="border border-border rounded-lg px-3 py-2 text-sm"
          >
            <option value="all">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
        <Badge variant="secondary">{filteredOrders.length} orders</Badge>
      </div>

      {/* Orders List */}
      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={filteredOrders.length === 0}
        error={error ? toAppError(error) : null}
        skeletonType="list"
        skeletonCount={5}
        emptyState={{
          icon: Package,
          title: "No orders in pipeline",
          description: searchTerm || filterStatus !== "all" || filterPriority !== "all"
            ? "Try adjusting your filters"
            : "Orders will appear here once created",
          variant: "default" as const,
        }}
      >
      <div className="space-y-3">
        {filteredOrders.map((order) => (
          <Card key={order.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedOrder(order)}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {order.merchantName.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground">{order.merchantName}</h4>
                      <Badge variant="outline" className={getPriorityColor(order.priority)}>
                        {order.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{order.orderNumber} • {order.items} items • ${order.value.toFixed(2)}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {order.location}
                      </span>
                      {order.assignedTo && (
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {order.assignedTo}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        ETA: {new Date(order.estimatedCompletion).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    {order.alerts && order.alerts.length > 0 && (
                      <div className="mt-2">
                        {order.alerts.map((alert, index) => (
                          <div key={index} className="flex items-center gap-1 text-xs text-red-600">
                            <AlertTriangle className="w-3 h-3" />
                            {alert}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <Badge variant="outline" className={getStatusColor(order.status)}>
                    {getStatusIcon(order.status)}
                    <span className="ml-1 capitalize">{order.status.replace('_', ' ')}</span>
                  </Badge>
                  <div className="mt-2 w-24">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Progress</span>
                      <span>{order.progress}%</span>
                    </div>
                    <Progress value={order.progress} className="h-1" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{order.currentStage}</p>
                </div>

                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      </AsyncDataContainer>
    </div>
  );

  const renderOrderDetail = () => {
    if (!selectedOrder) return null;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setSelectedOrder(null)}>
            ← Back to Orders List
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Pause className="w-4 h-4 mr-2" />
              Pause Order
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reassign
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
              <Play className="w-4 h-4 mr-2" />
              Resume
            </Button>
          </div>
        </div>

        {/* Order Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                {selectedOrder.merchantName.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-foreground">{selectedOrder.merchantName}</h3>
                  <Badge variant="outline" className={getPriorityColor(selectedOrder.priority)}>
                    {selectedOrder.priority.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(selectedOrder.status)}>
                    {getStatusIcon(selectedOrder.status)}
                    <span className="ml-1 capitalize">{selectedOrder.status.replace('_', ' ')}</span>
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-3">{selectedOrder.orderNumber} • {selectedOrder.items} items • ${selectedOrder.value.toFixed(2)}</p>
                <div className="grid grid-cols-3 gap-6 text-sm">
                  <div>
                    <p className="text-muted-foreground">Current Location</p>
                    <p className="font-medium">{selectedOrder.location}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Assigned To</p>
                    <p className="font-medium">{selectedOrder.assignedTo || "Unassigned"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Est. Completion</p>
                    <p className="font-medium">{new Date(selectedOrder.estimatedCompletion).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Order Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">Overall Progress</span>
                <span className="font-medium">{selectedOrder.progress}%</span>
              </div>
              <Progress value={selectedOrder.progress} className="h-2 mb-4" />
              <div className="space-y-3">
                {[
                  { stage: "Order Received", status: "completed", time: "08:30 AM" },
                  { stage: "Picking Started", status: selectedOrder.progress >= 25 ? "completed" : "pending", time: "09:15 AM" },
                  { stage: "Items Collected", status: selectedOrder.progress >= 50 ? "completed" : selectedOrder.progress >= 25 ? "in_progress" : "pending", time: "10:45 AM" },
                  { stage: "Quality Check", status: selectedOrder.progress >= 85 ? "completed" : selectedOrder.progress >= 75 ? "in_progress" : "pending", time: "11:30 AM" },
                  { stage: "Ready to Ship", status: selectedOrder.progress === 100 ? "completed" : "pending", time: "12:15 PM" }
                ].map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      step.status === "completed" ? "bg-transparent dark:bg-green-950/30" :
                      step.status === "in_progress" ? "bg-transparent dark:bg-blue-950/30" : "bg-muted"
                    }`}>
                      {step.status === "completed" && <CheckCircle className="w-3 h-3 text-green-600" />}
                      {step.status === "in_progress" && <Activity className="w-3 h-3 text-blue-600" />}
                      {step.status === "pending" && <Clock className="w-3 h-3 text-muted-foreground" />}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${step.status === "completed" ? "text-green-700" : step.status === "in_progress" ? "text-blue-700" : "text-muted-foreground"}`}>
                        {step.stage}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">{step.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alerts & Issues */}
        {selectedOrder.alerts && selectedOrder.alerts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-700">
                <AlertTriangle className="w-5 h-5" />
                Active Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {selectedOrder.alerts.map((alert, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-transparent dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-red-700">{alert}</span>
                    <Button variant="outline" size="sm" className="ml-auto">
                      Resolve
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Order Pipeline Management</h2>
          <p className="text-muted-foreground">Track and manage order processing status</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {selectedOrder ? (
        renderOrderDetail()
      ) : (
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active">Active Orders</TabsTrigger>
            <TabsTrigger value="overview">Pipeline Overview</TabsTrigger>
          </TabsList>
          
          <TabsContent value="active" className="mt-6">
            {renderOrdersList()}
          </TabsContent>
          
          <TabsContent value="overview" className="mt-6">
            {renderOverview()}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
