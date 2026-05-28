import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { 
  Truck, 
  Package,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  Route,
  User,
  Fuel,
  Wrench,
  Phone,
  Navigation,
  Calendar,
  BarChart3,
  Play,
  Pause,
  RotateCcw,
  Save,
  Download,
  Upload,
  Settings,
  Zap,
  Activity,
  MapPinned,
  Timer,
  MessageSquare,
  RefreshCw,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Plus,
  X,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Star,
  Warning,
  Info,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Radio,
  Wifi,
  WifiOff,
  Battery,
  BatteryLow,
  Thermometer,
  Gauge
} from "lucide-react";
import { UserRole } from "../../../App";
import { TrackShipmentFlow } from "./TrackShipmentFlow";
import { ContactShipmentFlow } from "./ContactShipmentFlow";
import { DriverContactFlow } from "./DriverContactFlow";
import { VehicleMaintenanceFlow } from "./VehicleMaintenanceFlow";
import { EmergencyAlertFlow } from "./EmergencyAlertFlow";
import { RouteDetailsFlow } from "./RouteDetailsFlow";
import { RouteEditFlow } from "./RouteEditFlow";
import { RouteNavigationFlow } from "./RouteNavigationFlow";

interface Shipment {
  id: string;
  orderId: string;
  status: string;
  location?: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
  carrier?: string;
  recipient?: string;
}

interface DispatchControlFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function DispatchControlFlow({ onBack, onClose, currentRole }: DispatchControlFlowProps) {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  const [showVehicleDetails, setShowVehicleDetails] = useState(false);
  const [showRouteDetails, setShowRouteDetails] = useState(false);
  const [showMaintenanceDialog, setShowMaintenanceDialog] = useState(false);
  const [showDriverDialog, setShowDriverDialog] = useState(false);
  const [showRouteOptimizer, setShowRouteOptimizer] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [optimizingRoute, setOptimizingRoute] = useState(false);
  
  // New states for Track and Contact flows
  const [showTrackingFlow, setShowTrackingFlow] = useState(false);
  const [showContactFlow, setShowContactFlow] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  
  // New states for Fleet Management flows
  const [showDriverContactFlow, setShowDriverContactFlow] = useState(false);
  const [showMaintenanceFlow, setShowMaintenanceFlow] = useState(false);
  const [showEmergencyFlow, setShowEmergencyFlow] = useState(false);
  const [selectedVehicleForFlow, setSelectedVehicleForFlow] = useState<any>(null);
  
  // New states for Route Management flows
  const [showRouteDetailsFlow, setShowRouteDetailsFlow] = useState(false);
  const [showRouteEditFlow, setShowRouteEditFlow] = useState(false);
  const [showRouteNavigationFlow, setShowRouteNavigationFlow] = useState(false);
  const [selectedRouteForFlow, setSelectedRouteForFlow] = useState<any>(null);
  
  const [fleetFilters, setFleetFilters] = useState({
    status: "all",
    driver: "all",
    location: "all"
  });
  const [routeFilters, setRouteFilters] = useState({
    priority: "all",
    status: "all",
    date: "today"
  });

  const shipments = [
    {
      id: "SHP-001",
      orderId: "ORD-001",
      destination: "123 Main St, New York, NY 10001",
      driver: "Mike Johnson",
      vehicle: "VAN-101",
      status: "in-transit",
      departedAt: "2024-01-15T08:30:00Z",
      estimatedArrival: "2024-01-15T16:45:00Z",
      packages: 5,
      priority: "high",
      progress: 65
    },
    {
      id: "SHP-002",
      orderId: "ORD-003", 
      destination: "456 Oak Ave, Los Angeles, CA 90210",
      driver: "Sarah Wilson",
      vehicle: "TRK-205",
      status: "loading",
      departedAt: null,
      estimatedArrival: "2024-01-15T18:30:00Z",
      packages: 12,
      priority: "medium",
      progress: 15
    },
    {
      id: "SHP-003",
      orderId: "ORD-007",
      destination: "789 Pine St, Chicago, IL 60601",
      driver: "Alex Rodriguez",
      vehicle: "VAN-103",
      status: "delivered",
      departedAt: "2024-01-15T06:15:00Z",
      estimatedArrival: "2024-01-15T14:30:00Z",
      packages: 8,
      priority: "low",
      progress: 100
    }
  ];

  const vehicles = [
    {
      id: "VAN-101",
      type: "Delivery Van",
      driver: "Mike Johnson",
      status: "active",
      location: "Downtown Area",
      fuelLevel: 75,
      batteryLevel: 88,
      mileage: 145234,
      lastMaintenance: "2024-01-10",
      nextMaintenance: "2024-02-10",
      temperature: 22,
      speed: 35,
      connectivity: "strong",
      emergencyStatus: false,
      route: "Route A",
      packages: 5,
      deliveries: { completed: 3, remaining: 2 },
      coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    {
      id: "TRK-205",
      type: "Box Truck",
      driver: "Sarah Wilson",
      status: "loading",
      location: "Warehouse Bay 3",
      fuelLevel: 82,
      batteryLevel: 95,
      mileage: 89567,
      lastMaintenance: "2024-01-08",
      nextMaintenance: "2024-02-08",
      temperature: 20,
      speed: 0,
      connectivity: "strong",
      emergencyStatus: false,
      route: "Route B",
      packages: 12,
      deliveries: { completed: 0, remaining: 8 },
      coordinates: { lat: 40.7505, lng: -73.9934 }
    },
    {
      id: "VAN-103",
      type: "Delivery Van",
      driver: "Alex Rodriguez",
      status: "maintenance",
      location: "Service Center",
      fuelLevel: 45,
      batteryLevel: 65,
      mileage: 178923,
      lastMaintenance: "2024-01-15",
      nextMaintenance: "2024-02-15",
      temperature: 18,
      speed: 0,
      connectivity: "weak",
      emergencyStatus: false,
      route: null,
      packages: 0,
      deliveries: { completed: 8, remaining: 0 },
      coordinates: { lat: 40.7282, lng: -74.0776 }
    }
  ];

  const routes = [
    {
      id: "RT-001",
      name: "Downtown Express",
      status: "active",
      priority: "high",
      assignedVehicle: "VAN-101",
      driver: "Mike Johnson",
      stops: 5,
      completedStops: 3,
      estimatedTime: "8h 30m",
      actualTime: "6h 15m",
      distance: "45.2 miles",
      efficiency: 92,
      fuelConsumption: "3.2 gal",
      deliveries: ["SHP-001", "SHP-004", "SHP-007"],
      startTime: "08:00",
      endTime: "16:30",
      traffic: "moderate",
      weather: "clear"
    },
    {
      id: "RT-002", 
      name: "Suburban Circuit",
      status: "planned",
      priority: "medium",
      assignedVehicle: "TRK-205",
      driver: "Sarah Wilson",
      stops: 8,
      completedStops: 0,
      estimatedTime: "10h 15m",
      actualTime: null,
      distance: "78.5 miles", 
      efficiency: null,
      fuelConsumption: "5.8 gal",
      deliveries: ["SHP-002", "SHP-005", "SHP-008"],
      startTime: "09:00",
      endTime: "19:15",
      traffic: "heavy",
      weather: "rain"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': case 'completed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'active': case 'in-transit': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'loading': case 'planned': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'delayed': case 'maintenance': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'idle': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getConnectivityIcon = (strength: string) => {
    switch (strength) {
      case 'strong': return <Wifi className="w-4 h-4 text-green-600" />;
      case 'weak': return <Radio className="w-4 h-4 text-yellow-600" />;
      case 'none': return <WifiOff className="w-4 h-4 text-red-600" />;
      default: return <Radio className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const handleOptimizeRoute = async (routeId: string) => {
    setOptimizingRoute(true);
    setSelectedRoute(routeId);
    
    // Simulate route optimization
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setOptimizingRoute(false);
    setShowRouteOptimizer(false);
  };

  // New handlers for Track and Contact flows
  const handleTrackShipment = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setShowTrackingFlow(true);
  };

  const handleContactShipment = (shipment: Shipment) => {
    setSelectedShipment(shipment);
    setShowContactFlow(true);
  };

  // New handlers for Fleet Management flows
  const handleDriverContact = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
      setSelectedVehicleForFlow({
        ...vehicle,
        phone: "+1 (555) 123-4567",
        email: `${vehicle.driver.toLowerCase().replace(' ', '.')}@company.com`,
        emergencyContact: "+1 (555) 987-6543",
        shift: "Day Shift (6AM - 6PM)",
        rating: 4.8,
        completedDeliveries: 23,
        onTimeRate: 94
      });
      setShowDriverContactFlow(true);
    }
  };

  const handleVehicleMaintenance = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
      setSelectedVehicleForFlow(vehicle);
      setShowMaintenanceFlow(true);
    }
  };

  const handleEmergencyAlert = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
      setSelectedVehicleForFlow(vehicle);
      setShowEmergencyFlow(true);
    }
  };

  // New handlers for Route Management flows
  const handleRouteDetails = (routeId: string) => {
    const route = routes.find(r => r.id === routeId);
    if (route) {
      setSelectedRouteForFlow(route);
      setShowRouteDetailsFlow(true);
    }
  };

  const handleRouteEdit = (routeId: string) => {
    const route = routes.find(r => r.id === routeId);
    if (route) {
      setSelectedRouteForFlow(route);
      setShowRouteEditFlow(true);
    }
  };

  const handleRouteNavigation = (routeId: string) => {
    const route = routes.find(r => r.id === routeId);
    if (route) {
      setSelectedRouteForFlow(route);
      setShowRouteNavigationFlow(true);
    }
  };

  const filteredVehicles = vehicles.filter(vehicle => {
    if (fleetFilters.status !== "all" && vehicle.status !== fleetFilters.status) return false;
    if (fleetFilters.driver !== "all" && vehicle.driver !== fleetFilters.driver) return false;
    return true;
  });

  const filteredRoutes = routes.filter(route => {
    if (routeFilters.status !== "all" && route.status !== routeFilters.status) return false;
    if (routeFilters.priority !== "all" && route.priority !== routeFilters.priority) return false;
    return true;
  });

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Dispatch Control</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Monitor and manage active deliveries, fleet status, and route planning
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="active">Active Shipments</TabsTrigger>
              <TabsTrigger value="vehicles">Fleet Status</TabsTrigger>
              <TabsTrigger value="routes">Route Planning</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            {/* Active Shipments Tab */}
            <TabsContent value="active" className="h-full mt-0">
              <ScrollArea className="h-full">
                <AsyncDataContainer
                  isLoading={isLoading}
                  isEmpty={shipments.length === 0}
                  skeletonType="list"
                  skeletonCount={3}
                  emptyState={{
                    title: "No Active Shipments",
                    description: "There are no active shipments at the moment.",
                    icon: Package
                  }}
                >
                  <div className="p-4 space-y-3">
                    {shipments.map((shipment) => (
                    <Card key={shipment.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                              <Package className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-medium text-foreground">{shipment.id}</h3>
                                <Badge className={getStatusColor(shipment.status)}>
                                  {shipment.status.replace('-', ' ').toUpperCase()}
                                </Badge>
                                <Badge className={getPriorityColor(shipment.priority)}>
                                  {shipment.priority.toUpperCase()}
                                </Badge>
                              </div>
                              <div className="text-sm text-muted-foreground space-y-1">
                                <p className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {shipment.destination}
                                </p>
                                <p className="flex items-center gap-1">
                                  <User className="w-3 h-3" />
                                  {shipment.driver} • {shipment.vehicle}
                                </p>
                                <p className="flex items-center gap-1">
                                  <Package className="w-3 h-3" />
                                  {shipment.packages} packages
                                </p>
                              </div>
                              <div className="mt-2">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                                  <span>Progress: {shipment.progress}%</span>
                                </div>
                                <Progress value={shipment.progress} className="w-48 h-1" />
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-foreground mb-1">
                              ETA: {new Date(shipment.estimatedArrival).toLocaleTimeString()}
                            </div>
                            {shipment.departedAt && (
                              <div className="text-xs text-muted-foreground mb-2">
                                Departed: {new Date(shipment.departedAt).toLocaleTimeString()}
                              </div>
                            )}
                            <div className="flex gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleTrackShipment(shipment)}
                              >
                                <Navigation className="w-4 h-4 mr-1" />
                                Track
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleContactShipment(shipment)}
                              >
                                <MessageSquare className="w-4 h-4 mr-1" />
                                Contact
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  </div>
                </AsyncDataContainer>
              </ScrollArea>
            </TabsContent>

            {/* Fleet Status Tab */}
            <TabsContent value="vehicles" className="h-full mt-0">
              <div className="h-full flex flex-col">
                {/* Fleet Filters */}
                <div className="flex-shrink-0 p-4 border-b bg-muted">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-muted-foreground" />
                      <Label className="text-sm">Filters:</Label>
                    </div>
                    <Select 
                      value={fleetFilters.status} 
                      onValueChange={(value) => setFleetFilters(prev => ({ ...prev, status: value }))}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="idle">Idle</SelectItem>
                        <SelectItem value="loading">Loading</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select 
                      value={fleetFilters.driver} 
                      onValueChange={(value) => setFleetFilters(prev => ({ ...prev, driver: value }))}
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Drivers</SelectItem>
                        <SelectItem value="Mike Johnson">Mike Johnson</SelectItem>
                        <SelectItem value="Sarah Wilson">Sarah Wilson</SelectItem>
                        <SelectItem value="Alex Rodriguez">Alex Rodriguez</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Search className="w-4 h-4 mr-1" />
                      Search
                    </Button>
                  </div>
                </div>

                {/* Fleet Overview Stats */}
                <div className="flex-shrink-0 p-4 bg-transparent dark:bg-blue-950/20 border-b">
                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{vehicles.filter(v => v.status === 'active').length}</div>
                      <div className="text-sm text-blue-800 dark:text-blue-400">Active</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-600">{vehicles.filter(v => v.status === 'idle').length}</div>
                      <div className="text-sm text-yellow-800 dark:text-yellow-400">Idle</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">{vehicles.filter(v => v.status === 'maintenance').length}</div>
                      <div className="text-sm text-red-800 dark:text-red-400">Maintenance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{Math.round(vehicles.reduce((acc, v) => acc + v.fuelLevel, 0) / vehicles.length)}%</div>
                      <div className="text-sm text-green-800 dark:text-green-400">Avg Fuel</div>
                    </div>
                  </div>
                </div>

                {/* Fleet List */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <AsyncDataContainer
                      isLoading={isLoading}
                      isEmpty={filteredVehicles.length === 0}
                      skeletonType="list"
                      skeletonCount={3}
                      emptyState={{
                        title: "No Vehicles",
                        description: "No vehicles match your filter criteria.",
                        icon: Truck
                      }}
                    >
                      <div className="p-4 space-y-3">
                        {filteredVehicles.map((vehicle) => (
                        <Card key={vehicle.id} className="hover:shadow-md transition-shadow cursor-pointer">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                                  <Truck className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-medium text-foreground">{vehicle.id}</h3>
                                    <Badge className={getStatusColor(vehicle.status)}>
                                      {vehicle.status.toUpperCase()}
                                    </Badge>
                                    {vehicle.emergencyStatus && (
                                      <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                                        <AlertTriangle className="w-3 h-3 mr-1" />
                                        EMERGENCY
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="text-sm text-muted-foreground space-y-1">
                                    <p className="flex items-center gap-1">
                                      <User className="w-3 h-3" />
                                      {vehicle.driver} • {vehicle.type}
                                    </p>
                                    <p className="flex items-center gap-1">
                                      <MapPin className="w-3 h-3" />
                                      {vehicle.location}
                                    </p>
                                    {vehicle.route && (
                                      <p className="flex items-center gap-1">
                                        <Route className="w-3 h-3" />
                                        {vehicle.route} • {vehicle.deliveries.completed}/{vehicle.deliveries.completed + vehicle.deliveries.remaining} deliveries
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right space-y-2">
                                <div className="flex items-center gap-4">
                                  <div className="text-center">
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                      <Fuel className="w-3 h-3" />
                                      {vehicle.fuelLevel}%
                                    </div>
                                    <Progress value={vehicle.fuelLevel} className="w-16 h-1" />
                                  </div>
                                  <div className="text-center">
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                      <Battery className="w-3 h-3" />
                                      {vehicle.batteryLevel}%
                                    </div>
                                    <Progress value={vehicle.batteryLevel} className="w-16 h-1" />
                                  </div>
                                  <div className="text-center">
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                      <Thermometer className="w-3 h-3" />
                                      {vehicle.temperature}°C
                                    </div>
                                  </div>
                                  {getConnectivityIcon(vehicle.connectivity)}
                                </div>
                                <div className="flex gap-1">
                                  <Button variant="outline" size="sm" onClick={(e) => {
                                    e.stopPropagation();
                                    handleDriverContact(vehicle.id);
                                  }}>
                                    <Phone className="w-3 h-3" />
                                  </Button>
                                  <Button variant="outline" size="sm" onClick={(e) => {
                                    e.stopPropagation();
                                    handleVehicleMaintenance(vehicle.id);
                                  }}>
                                    <Wrench className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      </div>
                    </AsyncDataContainer>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            {/* Route Planning Tab */}
            <TabsContent value="routes" className="h-full mt-0">
              <div className="h-full flex flex-col">
                {/* Route Filters */}
                <div className="flex-shrink-0 p-4 border-b bg-muted">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-muted-foreground" />
                      <Label className="text-sm">Filters:</Label>
                    </div>
                    <Select 
                      value={routeFilters.priority} 
                      onValueChange={(value) => setRouteFilters(prev => ({ ...prev, priority: value }))}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Priority</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select 
                      value={routeFilters.status} 
                      onValueChange={(value) => setRouteFilters(prev => ({ ...prev, status: value }))}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Route
                    </Button>
                  </div>
                </div>

                {/* Routes List */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <AsyncDataContainer
                      isLoading={isLoading}
                      isEmpty={filteredRoutes.length === 0}
                      skeletonType="list"
                      skeletonCount={3}
                      emptyState={{
                        title: "No Routes",
                        description: "No routes match your filter criteria.",
                        icon: Route
                      }}
                    >
                      <div className="p-4 space-y-3">
                        {filteredRoutes.map((route) => (
                        <Card key={route.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                                  <Route className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-medium text-foreground">{route.name}</h3>
                                    <Badge className={getStatusColor(route.status)}>
                                      {route.status.toUpperCase()}
                                    </Badge>
                                    <Badge className={getPriorityColor(route.priority)}>
                                      {route.priority.toUpperCase()}
                                    </Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground space-y-1">
                                    <p className="flex items-center gap-1">
                                      <User className="w-3 h-3" />
                                      {route.driver} • {route.assignedVehicle}
                                    </p>
                                    <p className="flex items-center gap-1">
                                      <MapPinned className="w-3 h-3" />
                                      {route.completedStops}/{route.stops} stops • {route.distance}
                                    </p>
                                    <p className="flex items-center gap-1">
                                      <Clock className="w-3 h-3" />
                                      {route.startTime} - {route.endTime} • Est: {route.estimatedTime}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right space-y-2">
                                <div className="flex items-center gap-4">
                                  {route.efficiency && (
                                    <div className="text-center">
                                      <div className="text-lg font-semibold text-green-600">{route.efficiency}%</div>
                                      <div className="text-xs text-muted-foreground">Efficiency</div>
                                    </div>
                                  )}
                                  <div className="text-center">
                                    <div className="text-lg font-semibold text-blue-600">{route.fuelConsumption}</div>
                                    <div className="text-xs text-muted-foreground">Fuel</div>
                                  </div>
                                </div>
                                <div className="flex gap-1">
                                  <Button variant="outline" size="sm" onClick={() => handleRouteDetails(route.id)}>
                                    <Eye className="w-3 h-3" />
                                  </Button>
                                  <Button variant="outline" size="sm" onClick={() => handleRouteEdit(route.id)}>
                                    <Edit className="w-3 h-3" />
                                  </Button>
                                  <Button variant="outline" size="sm" onClick={() => handleRouteNavigation(route.id)}>
                                    <Navigation className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      </div>
                    </AsyncDataContainer>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Sub-flows */}
      {showTrackingFlow && selectedShipment && (
        <TrackShipmentFlow 
          onBack={() => setShowTrackingFlow(false)}
          onClose={() => setShowTrackingFlow(false)}
          currentRole={currentRole}
          shipmentData={selectedShipment}
        />
      )}

      {showContactFlow && selectedShipment && (
        <ContactShipmentFlow 
          onBack={() => setShowContactFlow(false)}
          onClose={() => setShowContactFlow(false)}
          currentRole={currentRole}
          shipmentData={selectedShipment}
        />
      )}

      {showDriverContactFlow && selectedVehicleForFlow && (
        <DriverContactFlow 
          onBack={() => setShowDriverContactFlow(false)}
          onClose={() => setShowDriverContactFlow(false)}
          currentRole={currentRole}
          driverData={selectedVehicleForFlow}
        />
      )}

      {showMaintenanceFlow && selectedVehicleForFlow && (
        <VehicleMaintenanceFlow 
          onBack={() => setShowMaintenanceFlow(false)}
          onClose={() => setShowMaintenanceFlow(false)}
          currentRole={currentRole}
          vehicleData={selectedVehicleForFlow}
        />
      )}

      {showEmergencyFlow && selectedVehicleForFlow && (
        <EmergencyAlertFlow 
          onBack={() => setShowEmergencyFlow(false)}
          onClose={() => setShowEmergencyFlow(false)}
          currentRole={currentRole}
          vehicleData={selectedVehicleForFlow}
        />
      )}

      {showRouteDetailsFlow && selectedRouteForFlow && (
        <RouteDetailsFlow 
          onBack={() => setShowRouteDetailsFlow(false)}
          onClose={() => setShowRouteDetailsFlow(false)}
          currentRole={currentRole}
          routeData={selectedRouteForFlow}
        />
      )}

      {showRouteEditFlow && selectedRouteForFlow && (
        <RouteEditFlow 
          onBack={() => setShowRouteEditFlow(false)}
          onClose={() => setShowRouteEditFlow(false)}
          currentRole={currentRole}
          routeData={selectedRouteForFlow}
        />
      )}

      {showRouteNavigationFlow && selectedRouteForFlow && (
        <RouteNavigationFlow 
          onBack={() => setShowRouteNavigationFlow(false)}
          onClose={() => setShowRouteNavigationFlow(false)}
          currentRole={currentRole}
          routeData={selectedRouteForFlow}
        />
      )}
    </div>
  );
}
