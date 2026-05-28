import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Checkbox } from "../../ui/checkbox";
import { Alert, AlertDescription } from "../../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  UserCheck, 
  Route, 
  User, 
  Truck, 
  Clock, 
  MapPin, 
  Package,
  AlertCircle,
  CheckCircle,
  Navigation,
  Calendar,
  BarChart3,
  Target,
  X,
  Search,
  Filter
} from "lucide-react";
import { UserRole } from "../../../App";
import { RouteOptimizationFlow } from "./RouteOptimizationFlow";
import { AutoAssignAllRoutesFlow } from "../task/AutoAssignAllRoutesFlow";

interface DispatchAssignRoutesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function DispatchAssignRoutesFlow({ onBack, onClose, currentRole }: DispatchAssignRoutesFlowProps) {
  const [activeTab, setActiveTab] = useState("assign");
  const [selectedDriver, setSelectedDriver] = useState("");
  const [selectedRoutes, setSelectedRoutes] = useState<string[]>([]);
  const [bulkAction, setBulkAction] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showOptimizationFlow, setShowOptimizationFlow] = useState(false);
  const [showAutoAssignFlow, setShowAutoAssignFlow] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const drivers = [
    {
      id: "DRV-001",
      name: "Mike Johnson",
      status: "available",
      currentRoute: null,
      performance: {
        deliveriesCompleted: 15,
        onTimeRate: 94,
        efficiency: 88
      },
      workload: "light",
      specializations: ["Fragile", "Express"]
    },
    {
      id: "DRV-002",
      name: "Sarah Wilson",
      status: "active",
      currentRoute: "Route A",
      performance: {
        deliveriesCompleted: 22,
        onTimeRate: 97,
        efficiency: 92
      },
      workload: "heavy",
      specializations: ["Bulk", "Electronics"]
    },
    {
      id: "DRV-003",
      name: "David Chen",
      status: "available",
      currentRoute: null,
      performance: {
        deliveriesCompleted: 18,
        onTimeRate: 89,
        efficiency: 85
      },
      workload: "medium",
      specializations: ["Residential", "Express"]
    }
  ];

  const routes = [
    {
      id: "RT-001",
      name: "Downtown District",
      status: "unassigned",
      orders: ["ORD-104", "ORD-107", "ORD-112"],
      estimatedDuration: "4.5 hours",
      totalDistance: "32.5 km",
      priority: "high",
      difficulty: "medium",
      specialRequirements: ["Fragile items"]
    },
    {
      id: "RT-002",
      name: "Business Complex",
      status: "assigned",
      assignedTo: "Sarah Wilson",
      orders: ["ORD-108", "ORD-110"],
      estimatedDuration: "3.2 hours",
      totalDistance: "28.1 km",
      priority: "medium",
      difficulty: "easy",
      specialRequirements: ["Heavy equipment"]
    },
    {
      id: "RT-003",
      name: "Residential Area",
      status: "unassigned",
      orders: ["ORD-105", "ORD-109", "ORD-111", "ORD-113"],
      estimatedDuration: "5.8 hours",
      totalDistance: "45.2 km",
      priority: "low",
      difficulty: "high",
      specialRequirements: ["Multiple stops"]
    }
  ];

  const handleRouteSelection = (routeId: string) => {
    setSelectedRoutes(prev => 
      prev.includes(routeId) 
        ? prev.filter(id => id !== routeId)
        : [...prev, routeId]
    );
  };

  const handleAssignRoute = (routeId: string, driverId: string) => {
    // Simulate route assignment
    alert(`Route ${routeId} assigned to ${drivers.find(d => d.id === driverId)?.name}`);
  };

  const handleBulkAssignment = () => {
    if (selectedRoutes.length > 0 && bulkAction) {
      alert(`Bulk action "${bulkAction}" applied to ${selectedRoutes.length} routes`);
    }
  };

  const handleOptimizationClick = () => {
    setShowOptimizationFlow(true);
  };

  const handleOptimizationBack = () => {
    setShowOptimizationFlow(false);
  };

  const handleAutoAssignClick = () => {
    setShowAutoAssignFlow(true);
  };

  const handleAutoAssignBack = () => {
    setShowAutoAssignFlow(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "assigned": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "unassigned": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "completed": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getWorkloadColor = (workload: string) => {
    switch (workload) {
      case "heavy": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "light": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  // If sub-flows are active, render them instead
  if (showOptimizationFlow) {
    return (
      <RouteOptimizationFlow 
        onBack={handleOptimizationBack}
        onClose={onClose}
        currentRole={currentRole}
      />
    );
  }

  if (showAutoAssignFlow) {
    return (
      <AutoAssignAllRoutesFlow 
        onBack={handleAutoAssignBack}
        onClose={onClose}
        currentRole={currentRole}
      />
    );
  }

  const renderRouteAssignment = () => (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search routes or orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="unassigned">Unassigned</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedRoutes.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                {selectedRoutes.length} route{selectedRoutes.length > 1 ? 's' : ''} selected
              </span>
              <Select value={bulkAction} onValueChange={setBulkAction}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Bulk actions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto-assign">Auto-assign</SelectItem>
                  <SelectItem value="prioritize">Set high priority</SelectItem>
                  <SelectItem value="reschedule">Reschedule</SelectItem>
                  <SelectItem value="unassign">Unassign</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                onClick={handleBulkAssignment}
                disabled={!bulkAction}
              >
                Apply
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Routes List */}
      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={routes.filter(route =>
          (filterStatus === "all" || route.status === filterStatus) &&
          (searchQuery === "" ||
           route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           route.orders.some(order => order.toLowerCase().includes(searchQuery.toLowerCase()))
          )
        ).length === 0}
        skeletonType="list"
        skeletonCount={3}
        emptyState={{
          title: "No Routes Found",
          description: "No routes match your search criteria.",
          icon: Route
        }}
      >
        <div className="space-y-4">
          {routes
            .filter(route =>
              (filterStatus === "all" || route.status === filterStatus) &&
              (searchQuery === "" ||
               route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
               route.orders.some(order => order.toLowerCase().includes(searchQuery.toLowerCase()))
              )
            )
            .map((route) => (
            <Card key={route.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Checkbox 
                      checked={selectedRoutes.includes(route.id)}
                      onCheckedChange={() => handleRouteSelection(route.id)}
                    />
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <Route className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-foreground">{route.id}</h4>
                        <Badge className={getStatusColor(route.status)}>
                          {route.status}
                        </Badge>
                        <Badge className={getPriorityColor(route.priority)}>
                          {route.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{route.name}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Package className="w-3 h-3" />
                          {route.orders.length} orders
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {route.totalDistance}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {route.estimatedDuration}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">
                        {route.status === "assigned" ? route.assignedTo : "Unassigned"}
                      </p>
                      <p className="text-xs text-muted-foreground">{route.specialRequirements.join(", ")}</p>
                    </div>
                    <div className="flex gap-2">
                      {route.status === "unassigned" && (
                        <Select 
                          value={selectedDriver} 
                          onValueChange={(value) => {
                            setSelectedDriver(value);
                            handleAssignRoute(route.id, value);
                          }}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Assign to..." />
                          </SelectTrigger>
                          <SelectContent>
                            {drivers
                              .filter(d => d.status === "available")
                              .map(driver => (
                                <SelectItem key={driver.id} value={driver.id}>
                                  {driver.name}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      )}
                      <Button variant="outline" size="sm">
                        <Navigation className="w-4 h-4 mr-1" />
                        View Route
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </AsyncDataContainer>
    </div>
  );

  const renderDriverManagement = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Driver Performance & Workload
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={drivers.length === 0}
            skeletonType="list"
            skeletonCount={3}
            emptyState={{
              title: "No Drivers",
              description: "No drivers available in the system.",
              icon: User
            }}
          >
            <div className="space-y-4">
              {drivers.map((driver) => (
              <div key={driver.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-foreground">{driver.name}</h4>
                        <Badge className={`text-xs ${
                          driver.status === "available" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                          driver.status === "active" ? "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" :
                          "bg-muted text-foreground"
                        }`}>
                          {driver.status}
                        </Badge>
                        <Badge className={`text-xs ${getWorkloadColor(driver.workload)}`}>
                          {driver.workload} workload
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {driver.currentRoute || "Available for assignment"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Specializes in: {driver.specializations.join(", ")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-600">
                        {driver.performance.deliveriesCompleted}
                      </div>
                      <div className="text-xs text-muted-foreground">Deliveries</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-blue-600">
                        {driver.performance.onTimeRate}%
                      </div>
                      <div className="text-xs text-muted-foreground">On Time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-purple-600">
                        {driver.performance.efficiency}%
                      </div>
                      <div className="text-xs text-muted-foreground">Efficiency</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        Schedule
                      </Button>
                      <Button variant="outline" size="sm">
                        <BarChart3 className="w-4 h-4 mr-1" />
                        Analytics
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderOptimization = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Route Optimization & Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">87%</div>
              <div className="text-sm text-muted-foreground">Route Efficiency</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-2xl font-bold text-green-600">94%</div>
              <div className="text-sm text-muted-foreground">On-Time Delivery</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">$2.45</div>
              <div className="text-sm text-muted-foreground">Cost per Mile</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">Optimization Recommendations</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Combine RT-001 and RT-003 for better efficiency</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="w-4 h-4 text-yellow-500" />
                  <span>Mike Johnson has capacity for 2 more routes</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span>Sarah Wilson approaching maximum workload</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
                onClick={handleOptimizationClick}
              >
                <Target className="w-4 h-4 mr-2" />
                Apply Optimization
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Assign Routes</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Manage driver assignments and optimize delivery routes
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="assign">Route Assignment</TabsTrigger>
              <TabsTrigger value="drivers">Driver Management</TabsTrigger>
              <TabsTrigger value="optimization">Optimization</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="assign" className="mt-0">
                {renderRouteAssignment()}
              </TabsContent>
              <TabsContent value="drivers" className="mt-0">
                {renderDriverManagement()}
              </TabsContent>
              <TabsContent value="optimization" className="mt-0">
                {renderOptimization()}
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t bg-card px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            {routes.filter(r => r.status === "unassigned").length} unassigned routes • 
            {drivers.filter(d => d.status === "available").length} available drivers
          </div>
          <div className="flex gap-3">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-indigo-600"
              onClick={handleAutoAssignClick}
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Auto-assign All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
