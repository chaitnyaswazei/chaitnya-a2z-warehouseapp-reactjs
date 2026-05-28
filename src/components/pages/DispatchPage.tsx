import { useState, useEffect } from 'react';
import { 
  Truck, 
  Search, 
  Filter, 
  Plus, 
  BarChart3,
  Activity,
  UserCheck,
  Settings,
  Download,
  Eye,
  Phone,
  Navigation,
  MapPin,
  Route,
  Calendar,
  AlertTriangle,
  Package,
  User,
  Clock
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import { UserRole } from "../../App";
import { shipments } from "../dispatch/dispatchData";
import { 
  getPageTitle, 
  getPageDescription, 
  getStatsForRole, 
  getActionButtons,
  shouldShowShipment,
  getStatusColor,
  getStatusIcon,
  getPriorityColor
} from "../dispatch/dispatchUtils";
import { ShipmentItem } from "../dispatch/ShipmentItem";

// Import the new flow components
import { DispatchTrackPackagesFlow } from "../flows/dispatch/DispatchTrackPackagesFlow";
import { DispatchScheduleDeliveryFlow } from "../flows/dispatch/DispatchScheduleDeliveryFlow";
import { DispatchAssignRoutesFlow } from "../flows/dispatch/DispatchAssignRoutesFlow";
import { DispatchFleetConfigFlow } from "../flows/dispatch/DispatchFleetConfigFlow";
import { TrackAndContactFlow } from "../flows/dispatch/TrackAndContactFlow";
import { DispatchManageTeamFlow } from "../flows/dispatch/DispatchManageTeamFlow";
import { DispatchMonitorShipmentFlow } from "../flows/dispatch/DispatchMonitorShipmentFlow";
import { DispatchSystemConfigFlow } from "../flows/dispatch/DispatchSystemConfigFlow";
import { DispatchShipmentDetailsFlow } from "../flows/dispatch/DispatchShipmentDetailsFlow";
import { AsyncDataContainer } from "../ui/async-data-container";

interface DispatchPageProps {
  currentRole: UserRole;
}

interface Shipment {
  id: string;
  orderNumber: string;
  merchant: string;
  status: string;
  priority: string;
  driver: string;
  vehicle: string;
  packages: number;
  distance: string;
  estimatedDelivery: string;
  destination: string;
  route: string;
  notes?: string;
}

export function DispatchPage({ currentRole }: DispatchPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [routeFilter, setRouteFilter] = useState("all");

  // Flow dialog states
  const [showTrackPackages, setShowTrackPackages] = useState(false);
  const [showScheduleDelivery, setShowScheduleDelivery] = useState(false);
  const [showAssignRoutes, setShowAssignRoutes] = useState(false);
  const [showFleetConfig, setShowFleetConfig] = useState(false);
  const [showShipmentDetails, setShowShipmentDetails] = useState(false);
  const [showManageTeam, setShowManageTeam] = useState(false);
  const [showSystemConfig, setShowSystemConfig] = useState(false);
  const [showTrackAndContact, setShowTrackAndContact] = useState(false);
  const [showMonitorShipment, setShowMonitorShipment] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  const filteredShipments = shipments.filter(s => {
    if (!shouldShowShipment(s, currentRole)) return false;
    
    // Search filter
    if (searchTerm && !s.id.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !s.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !s.destination.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Status filter
    if (statusFilter !== "all" && s.status !== statusFilter) {
      return false;
    }
    
    // Priority filter
    if (priorityFilter !== "all" && s.priority !== priorityFilter) {
      return false;
    }
    
    // Route filter
    if (routeFilter !== "all" && !s.route.toLowerCase().includes(routeFilter.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  const activeShipments = filteredShipments.filter(s => s.status === "scheduled" || s.status === "loading" || s.status === "in-transit");
  const completedShipments = filteredShipments.filter(s => s.status === "delivered");
  const stats = getStatsForRole(currentRole);
  const actionButtons = getActionButtons(currentRole);

  // Action handlers
  const handleTrackPackages = () => setShowTrackAndContact(true);
  const handleScheduleDelivery = () => setShowScheduleDelivery(true);
  const handleAssignRoutes = () => setShowAssignRoutes(true);
  const handleFleetConfig = () => setShowFleetConfig(true);
  const handleManageTeam = () => setShowManageTeam(true);
  const handleSystemConfig = () => setShowSystemConfig(true);

  const handleShipmentTrack = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setShowTrackAndContact(true);
  };

  const handleShipmentReassign = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setShowAssignRoutes(true);
  };

  const handleShipmentMonitor = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setShowMonitorShipment(true);
  };

  const handleShipmentConfigure = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setShowFleetConfig(true);
  };

  const handleShipmentContact = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setShowTrackAndContact(true);
  };

  const renderActionButtons = () => {
    if (actionButtons.length === 1) {
      const button = actionButtons[0];
      return (
        <Button 
          variant={button.variant === "primary" ? "default" : "outline"} 
          size="sm"
          onClick={button.label === "Track My Packages" ? handleTrackPackages : handleScheduleDelivery}
          className={button.variant === "primary" ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" : ""}
        >
          <button.icon className="w-4 h-4 mr-2" />
          {button.label}
        </Button>
      );
    }

    return (
      <div className="flex gap-2">
        {actionButtons.map((button, index) => (
          <Button 
            key={index}
            variant={button.variant === "primary" ? "default" : "outline"}
            size="sm"
            onClick={
              button.label === "Track My Packages" ? handleTrackPackages :
              button.label === "Schedule Delivery" ? handleScheduleDelivery :
              button.label === "Assign Routes" ? handleAssignRoutes :
              button.label === "Fleet Config" ? handleFleetConfig :
              handleScheduleDelivery
            }
            className={button.variant === "primary" ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" : ""}
          >
            <button.icon className="w-4 h-4 mr-2" />
            {button.label}
          </Button>
        ))}
      </div>
    );
  };

  const renderPerformanceOverview = () => {
    if (currentRole === "fulfillment-staff") return null;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              {currentRole === "warehouse-manager" ? "Team Performance" : "Fleet Performance"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Daily Target Progress</span>
                <span className="font-medium">
                  {currentRole === "warehouse-manager" 
                    ? "47 of 60 deliveries (78%)" 
                    : "234 of 300 deliveries (78%)"
                  }
                </span>
              </div>
              <Progress 
                value={78} 
                className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
              />
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">
                    {currentRole === "warehouse-manager" ? "47" : "234"}
                  </div>
                  <div className="text-xs text-muted-foreground">Delivered</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-blue-600">
                    {currentRole === "warehouse-manager" ? "12" : "45"}
                  </div>
                  <div className="text-xs text-muted-foreground">In Transit</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-yellow-600">
                    {currentRole === "warehouse-manager" ? "6" : "21"}
                  </div>
                  <div className="text-xs text-muted-foreground">Loading</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              {currentRole === "warehouse-manager" ? "Team Status" : "Fleet Status"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentRole === "warehouse-manager" ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Drivers</span>
                  <span className="font-medium text-green-600">8/10</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Vehicles in Use</span>
                  <span className="font-medium text-blue-600">7/12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Route Efficiency</span>
                  <span className="font-medium text-purple-600">88%</span>
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={handleManageTeam}>
                  <UserCheck className="w-4 h-4 mr-2" />
                  Manage Team
                </Button>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Vehicles Active</span>
                  <span className="font-medium text-green-600">45/52</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Drivers On Duty</span>
                  <span className="font-medium text-blue-600">48/55</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">System Health</span>
                  <span className="font-medium text-purple-600">99.8%</span>
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={handleSystemConfig}>
                  <Settings className="w-4 h-4 mr-2" />
                  System Config
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  // Enhanced ShipmentItem with interactive buttons
  const EnhancedShipmentItem = ({ shipment }: { shipment: Shipment }) => {
    const StatusIcon = getStatusIcon(shipment.status);

    const getShipmentActions = () => {
      switch (currentRole) {
        case "fulfillment-staff":
          return (
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShipmentTrack(shipment)}
                className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
              >
                <Eye className="w-4 h-4 mr-1" />
                Track
              </Button>
            </div>
          );
        case "warehouse-manager":
          return (
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShipmentReassign(shipment)}
                className="hover:bg-transparent dark:bg-orange-950/20 dark:hover:bg-orange-950/20 dark:bg-orange-950/20 hover:border-orange-300"
              >
                <UserCheck className="w-4 h-4 mr-1" />
                Reassign
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShipmentMonitor(shipment)}
                className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
              >
                <Eye className="w-4 h-4 mr-1" />
                Monitor
              </Button>
            </div>
          );
        case "super-admin":
          return (
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShipmentConfigure(shipment)}
                className="hover:bg-transparent dark:bg-purple-950/20 dark:hover:bg-purple-950/20 dark:bg-purple-950/20 hover:border-purple-300"
              >
                <Settings className="w-4 h-4 mr-1" />
                Configure
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  setSelectedShipment(shipment);
                  setShowShipmentDetails(true);
                }}
                className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
              >
                <Eye className="w-4 h-4 mr-1" />
                Details
              </Button>
            </div>
          );
        default:
          return (
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShipmentTrack(shipment)}
                className="hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
              >
                <Eye className="w-4 h-4 mr-1" />
                Track
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShipmentContact(shipment)}
                className="hover:bg-transparent dark:bg-green-950/20 dark:hover:bg-green-950/20 dark:bg-green-950/20 hover:border-green-300"
              >
                <Phone className="w-4 h-4 mr-1" />
                Contact
              </Button>
            </div>
          );
      }
    };

    return (
      <div className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{shipment.id}</span>
                <Badge className={`text-xs ${getStatusColor(shipment.status)}`}>
                  <StatusIcon className="w-3 h-3 mr-1" />
                  <span className="capitalize">{shipment.status.replace('-', ' ')}</span>
                </Badge>
                <Badge className={`text-xs ${getPriorityColor(shipment.priority)}`}>
                  {shipment.priority.toUpperCase()}
                </Badge>
              </div>
              <span className="text-sm text-muted-foreground">{shipment.orderNumber} • {shipment.merchant}</span>
              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                {currentRole !== "fulfillment-staff" && (
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {shipment.driver}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3" />
                  {shipment.vehicle}
                </span>
                <span className="flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  {shipment.packages} packages
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-sm font-medium text-foreground">{shipment.distance}</div>
              <div className="text-xs text-muted-foreground">Distance</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-foreground">{shipment.estimatedDelivery}</div>
              <div className="text-xs text-muted-foreground">ETA</div>
            </div>
            <div className="text-right max-w-48">
              <div className="text-sm font-medium text-foreground truncate">{shipment.destination}</div>
              <div className="text-xs text-muted-foreground">Destination</div>
            </div>
            {getShipmentActions()}
          </div>
        </div>
        {shipment.notes && (
          <div className="mt-2 ml-14 text-xs text-muted-foreground bg-muted p-2 rounded">
            <strong>Notes:</strong> {shipment.notes}
          </div>
        )}
      </div>
    );
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="flex-1 bg-muted/30 min-h-full w-full">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 3xl:px-16 py-4 sm:py-6 lg:py-8">
        <div className="mx-auto space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10 max-w-none xl:max-w-[1400px] 2xl:max-w-[1600px] 3xl:max-w-[1800px]">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Truck className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">{getPageTitle(currentRole)}</h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">{getPageDescription(currentRole)}</p>
            </div>
          </div>
          {renderActionButtons()}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Performance Overview */}
        {renderPerformanceOverview()}

        {/* Filters and Search */}
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder={
                      currentRole === "fulfillment-staff" 
                        ? "Search my packages..." 
                        : "Search by shipment ID, tracking number, or destination..."
                    } 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="loading">Loading</SelectItem>
                    <SelectItem value="in-transit">In Transit</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="delayed">Delayed</SelectItem>
                  </SelectContent>
                </Select>
                
                {currentRole !== "fulfillment-staff" && (
                  <>
                    <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Priority</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={routeFilter} onValueChange={setRouteFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Route" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Routes</SelectItem>
                        <SelectItem value="route a">Route A</SelectItem>
                        <SelectItem value="route b">Route B</SelectItem>
                        <SelectItem value="route c">Route C</SelectItem>
                      </SelectContent>
                    </Select>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shipments Tabs */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">
                  {currentRole === "fulfillment-staff" ? "My Packages" : "Active Shipments"} ({activeShipments.length})
                </TabsTrigger>
                <TabsTrigger value="completed">Completed ({completedShipments.length})</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="active" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {activeShipments.map((shipment) => (
                    <EnhancedShipmentItem key={shipment.id} shipment={shipment} />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="completed" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {completedShipments.map((shipment) => (
                    <EnhancedShipmentItem key={shipment.id} shipment={shipment} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Flow Dialogs */}
      <Dialog open={showTrackPackages} onOpenChange={setShowTrackPackages}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Track Packages</DialogTitle>
          <DialogDescription className="sr-only">Track and monitor package deliveries</DialogDescription>
          <DispatchTrackPackagesFlow
            onBack={() => setShowTrackPackages(false)}
            onClose={() => setShowTrackPackages(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showScheduleDelivery} onOpenChange={setShowScheduleDelivery}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Schedule Delivery</DialogTitle>
          <DialogDescription className="sr-only">Create and schedule new deliveries</DialogDescription>
          <DispatchScheduleDeliveryFlow
            onBack={() => setShowScheduleDelivery(false)}
            onClose={() => setShowScheduleDelivery(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showAssignRoutes} onOpenChange={setShowAssignRoutes}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Assign Routes</DialogTitle>
          <DialogDescription className="sr-only">Assign delivery routes to drivers</DialogDescription>
          <DispatchAssignRoutesFlow
            onBack={() => setShowAssignRoutes(false)}
            onClose={() => setShowAssignRoutes(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={showFleetConfig} onOpenChange={setShowFleetConfig}>
        <DialogContent className="w-[96vw] h-[88vh] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Fleet Configuration</DialogTitle>
          <DialogDescription className="sr-only">Configure fleet settings and vehicle management</DialogDescription>
          <DispatchFleetConfigFlow
            onBack={() => setShowFleetConfig(false)}
            onClose={() => setShowFleetConfig(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Track and Contact Flow Dialog */}
      <Dialog open={showTrackAndContact} onOpenChange={setShowTrackAndContact}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Track and Contact</DialogTitle>
          <DialogDescription className="sr-only">Track shipment and contact driver, merchant, or support</DialogDescription>
          <TrackAndContactFlow
            onBack={() => setShowTrackAndContact(false)}
            onClose={() => setShowTrackAndContact(false)}
            currentRole={currentRole}
            shipmentData={selectedShipment as any}
          />
        </DialogContent>
      </Dialog>

      {/* Manage Team Flow Dialog */}
      <Dialog open={showManageTeam} onOpenChange={setShowManageTeam}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Manage Team</DialogTitle>
          <DialogDescription className="sr-only">Manage dispatch team, drivers, and resource allocation</DialogDescription>
          <DispatchManageTeamFlow
            onBack={() => setShowManageTeam(false)}
            onClose={() => setShowManageTeam(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>



      {/* Monitor Shipment Flow Dialog */}
      <Dialog open={showMonitorShipment} onOpenChange={setShowMonitorShipment}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Monitor Shipment</DialogTitle>
          <DialogDescription className="sr-only">Real-time shipment monitoring and analytics</DialogDescription>
          <DispatchMonitorShipmentFlow
            onBack={() => setShowMonitorShipment(false)}
            onClose={() => setShowMonitorShipment(false)}
            currentRole={currentRole}
            shipmentData={selectedShipment as any}
          />
        </DialogContent>
      </Dialog>

      {/* System Config Flow Dialog */}
      <Dialog open={showSystemConfig} onOpenChange={setShowSystemConfig}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">System Configuration</DialogTitle>
          <DialogDescription className="sr-only">Configure dispatch system settings and preferences</DialogDescription>
          <DispatchSystemConfigFlow
            onBack={() => setShowSystemConfig(false)}
            onClose={() => setShowSystemConfig(false)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Shipment Details Flow Dialog */}
      <Dialog open={showShipmentDetails} onOpenChange={setShowShipmentDetails}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">Shipment Details</DialogTitle>
          <DialogDescription className="sr-only">Complete shipment information and management</DialogDescription>
          <DispatchShipmentDetailsFlow
            onBack={() => setShowShipmentDetails(false)}
            onClose={() => setShowShipmentDetails(false)}
            currentRole={currentRole}
            shipmentData={selectedShipment as any}
          />
        </DialogContent>
      </Dialog>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
