import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  Eye, 
  MapPin, 
  Route, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Truck, 
  Package, 
  User, 
  Phone,
  Mail,
  Navigation,
  Zap,
  BarChart3,
  TrendingUp,
  Target,
  Gauge,
  X,
  RefreshCw,
  Settings,
  Download,
  Calendar,
  MessageSquare,
  Bell,
  Shield,
  Info,
  Play,
  Pause,
  Camera,
  FileText,
  Search,
  Filter
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { UserRole } from "../../../App";

interface MonitorShipmentData {
  id: string;
  orderNumber: string;
  merchant: string;
  destination: string;
  status: string;
  priority: string;
  driver: string;
  driverPhone: string;
  vehicle: string;
  packages: number;
  estimatedDelivery: string;
  distance: string;
  route: string;
  dispatchTime: string;
  progress: number;
  currentSpeed: number;
  avgSpeed: number;
  fuelLevel: number;
  nextStop: string;
  completedStops: number;
  totalStops: number;
  merchantName: string;
  merchantPhone: string;
}

interface DispatchMonitorShipmentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentData?: MonitorShipmentData;
}

export function DispatchMonitorShipmentFlow({ onBack, onClose, currentRole, shipmentData }: DispatchMonitorShipmentFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [refreshing, setRefreshing] = useState(false);
  const [monitoringActive, setMonitoringActive] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Default shipment data if none provided
  const shipment = shipmentData || {
    id: "SHIP-2024-001",
    orderNumber: "ORD-789456",
    merchant: "TechCorp Solutions",
    destination: "123 Business Ave, San Francisco, CA 94105",
    status: "in-transit",
    priority: "high",
    driver: "Mike Rodriguez",
    driverPhone: "+1 (555) 123-4567",
    vehicle: "VAN-004",
    packages: 3,
    estimatedDelivery: "Today 3:30 PM",
    distance: "12.5 km",
    route: "Route A",
    dispatchTime: "10:30 AM",
    progress: 65,
    currentSpeed: 35,
    avgSpeed: 28,
    fuelLevel: 78,
    nextStop: "456 Market St",
    completedStops: 8,
    totalStops: 12,
    merchantName: "Sarah Johnson",
    merchantPhone: "+1 (555) 987-6543"
  };

  const monitoringMetrics = {
    deliveryWindow: "On Time",
    trafficConditions: "Moderate",
    weatherConditions: "Clear",
    routeOptimization: 92,
    merchantSatisfaction: 4.8,
    fuelEfficiency: 23.5,
    driverScore: 94,
    vehicleHealth: 98
  };

  const realtimeEvents = [
    {
      id: 1,
      timestamp: "15:25:00",
      type: "location",
      title: "Location Update",
      description: "Vehicle VAN-004 reached intersection of Market St & 3rd St",
      severity: "info",
      icon: MapPin
    },
    {
      id: 2,
      timestamp: "15:20:00",
      type: "delivery",
      title: "Delivery Completed",
      description: "Successfully delivered package at 456 Market St",
      severity: "success",
      icon: CheckCircle
    },
    {
      id: 3,
      timestamp: "15:15:00",
      type: "traffic",
      title: "Traffic Alert",
      description: "Moderate traffic detected on current route, ETA updated",
      severity: "warning",
      icon: AlertTriangle
    },
    {
      id: 4,
      timestamp: "15:10:00",
      type: "merchant",
      title: "Merchant Contact",
      description: "Driver contacted merchant for delivery instructions",
      severity: "info",
      icon: Phone
    },
    {
      id: 5,
      timestamp: "15:05:00",
      type: "route",
      title: "Route Optimization",
      description: "Route automatically optimized to avoid construction",
      severity: "info",
      icon: Route
    }
  ];

  const performanceData = [
    { time: "10:00", speed: 0, efficiency: 0 },
    { time: "11:00", speed: 25, efficiency: 85 },
    { time: "12:00", speed: 32, efficiency: 92 },
    { time: "13:00", speed: 28, efficiency: 88 },
    { time: "14:00", speed: 35, efficiency: 94 },
    { time: "15:00", speed: 30, efficiency: 90 },
  ];

  const stops = [
    { id: 1, address: "123 Main St", status: "completed", time: "10:45", merchant: "John Doe" },
    { id: 2, address: "456 Market St", status: "completed", time: "11:30", merchant: "Jane Smith" },
    { id: 3, address: "789 Pine St", status: "completed", time: "12:15", merchant: "Bob Johnson" },
    { id: 4, address: "321 Oak Ave", status: "current", time: "15:30", merchant: "Sarah Johnson" },
    { id: 5, address: "654 Elm St", status: "pending", time: "16:00", merchant: "Mike Davis" },
    { id: 6, address: "987 Cedar Ln", status: "pending", time: "16:30", merchant: "Lisa Wilson" }
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case "location": return MapPin;
      case "delivery": return CheckCircle;
      case "traffic": return AlertTriangle;
      case "merchant": return Phone;
      case "route": return Route;
      default: return Info;
    }
  };

  const getEventColor = (severity: string) => {
    switch (severity) {
      case "success": return "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400";
      case "error": return "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-400";
      default: return "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-400";
    }
  };

  const getStopColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "current": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "pending": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Eye className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Shipment Monitor</h1>
            <p className="text-sm text-muted-foreground">Real-time tracking and analytics for {shipment.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setMonitoringActive(!monitoringActive)}
          >
            {monitoringActive ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Resume
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Shipment Status Header */}
          <Card className="border border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{shipment.id}</h3>
                    <p className="text-sm text-muted-foreground">{shipment.orderNumber} • {shipment.merchant}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                    {shipment.status.replace('-', ' ')}
                  </Badge>
                  <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                    {shipment.priority.toUpperCase()}
                  </Badge>
                  {monitoringActive && (
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                      <Activity className="w-3 h-3 mr-1" />
                      Live
                    </Badge>
                  )}
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Progress</span>
                  <span className="font-medium">{shipment.progress}% Complete</span>
                </div>
                <Progress 
                  value={shipment.progress} 
                  className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                />
              </div>

              {/* Key Metrics Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div className="text-center">
                  <div className="text-lg font-semibold text-blue-600">{shipment.currentSpeed} mph</div>
                  <div className="text-xs text-muted-foreground">Current Speed</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">{shipment.estimatedDelivery}</div>
                  <div className="text-xs text-muted-foreground">ETA</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-purple-600">{shipment.completedStops}/{shipment.totalStops}</div>
                  <div className="text-xs text-muted-foreground">Stops</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-orange-600">{shipment.distance}</div>
                  <div className="text-xs text-muted-foreground">Remaining</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="location">Live Location</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="events">Live Events</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="overview" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Driver & Vehicle Info */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Driver & Vehicle
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-full flex items-center justify-center text-white font-medium">
                            MR
                          </div>
                          <div>
                            <div className="font-medium">{shipment.driver}</div>
                            <div className="text-sm text-muted-foreground">{shipment.driverPhone}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Truck className="w-8 h-8 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{shipment.vehicle}</div>
                            <div className="text-sm text-muted-foreground">Ford Transit Van</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="text-center p-2 bg-transparent dark:bg-blue-950/20 rounded">
                            <div className="font-medium text-blue-600">{monitoringMetrics.fuelEfficiency} mpg</div>
                            <div className="text-xs text-muted-foreground">Fuel Efficiency</div>
                          </div>
                          <div className="text-center p-2 bg-transparent dark:bg-green-950/20 rounded">
                            <div className="font-medium text-green-600">{monitoringMetrics.vehicleHealth}%</div>
                            <div className="text-xs text-muted-foreground">Vehicle Health</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Current Status */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Current Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Delivery Window</span>
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">{monitoringMetrics.deliveryWindow}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Traffic</span>
                          <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400">{monitoringMetrics.trafficConditions}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Weather</span>
                          <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">{monitoringMetrics.weatherConditions}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Next Stop</span>
                          <span className="font-medium text-sm">{shipment.nextStop}</span>
                        </div>
                        <div className="pt-2">
                          <div className="text-sm text-muted-foreground mb-1">Route Optimization</div>
                          <Progress value={monitoringMetrics.routeOptimization} className="h-2" />
                          <div className="text-xs text-right text-muted-foreground mt-1">{monitoringMetrics.routeOptimization}%</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Summary */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gauge className="w-4 h-4" />
                        Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                          <div className="text-2xl font-bold text-purple-600">{monitoringMetrics.driverScore}</div>
                          <div className="text-sm text-muted-foreground">Driver Score</div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-2 bg-transparent dark:bg-green-950/20 rounded">
                            <div className="font-medium text-green-600">{monitoringMetrics.merchantSatisfaction}</div>
                            <div className="text-xs text-muted-foreground">Merchant Rating</div>
                          </div>
                          <div className="text-center p-2 bg-transparent dark:bg-blue-950/20 rounded">
                            <div className="font-medium text-blue-600">{shipment.avgSpeed} mph</div>
                            <div className="text-xs text-muted-foreground">Avg Speed</div>
                          </div>
                        </div>
                        <Button variant="outline" className="w-full">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="location" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Map View */}
                  <Card className="lg:col-span-2 border border-border/60">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Live Location Tracking
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
                        <div className="text-center text-muted-foreground">
                          <MapPin className="w-16 h-16 mx-auto mb-4" />
                          <p className="text-lg mb-2">Interactive Map</p>
                          <p className="text-sm">Real-time vehicle tracking would be displayed here</p>
                          <div className="mt-4 text-sm bg-transparent dark:bg-blue-950/20 p-3 rounded-lg">
                            <strong>Current Location:</strong> Market St & 3rd St, San Francisco<br />
                            <strong>Last Update:</strong> 2 minutes ago
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Location Details */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Navigation className="w-4 h-4" />
                        Location Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm text-muted-foreground">Current Position</Label>
                          <p className="font-medium">Market St & 3rd St</p>
                          <p className="text-sm text-muted-foreground">San Francisco, CA</p>
                        </div>
                        <div>
                          <Label className="text-sm text-muted-foreground">Next Stop</Label>
                          <p className="font-medium">{shipment.nextStop}</p>
                          <p className="text-sm text-muted-foreground">ETA: 15:30</p>
                        </div>
                        <div>
                          <Label className="text-sm text-muted-foreground">Route Status</Label>
                          <p className="font-medium text-green-600">On Track</p>
                          <p className="text-sm text-muted-foreground">Following optimized route</p>
                        </div>
                        <div className="pt-2 border-t">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">GPS Signal</span>
                            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Strong</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Last Update</span>
                            <span className="text-sm font-medium">2 min ago</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="performance" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Performance Chart */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Speed & Efficiency Trends
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                        <div className="text-center text-muted-foreground">
                          <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                          <p>Performance chart would be displayed here</p>
                          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-transparent dark:bg-blue-950/30 p-2 rounded">
                              <div className="font-medium text-blue-800 dark:text-blue-400">Avg Speed</div>
                              <div className="text-blue-600">{shipment.avgSpeed} mph</div>
                            </div>
                            <div className="bg-transparent dark:bg-green-950/30 p-2 rounded">
                              <div className="font-medium text-green-800 dark:text-green-400">Efficiency</div>
                              <div className="text-green-600">92%</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Delivery Progress */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Delivery Progress
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={stops.length === 0}
                        emptyMessage="No delivery stops found"
                        loadingMessage="Loading delivery progress..."
                      >
                        <div className="space-y-3">
                          {stops.slice(0, 6).map((stop) => (
                          <div key={stop.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                stop.status === "completed" ? "bg-transparent dark:bg-green-950/30" :
                                stop.status === "current" ? "bg-transparent dark:bg-blue-950/30" : "bg-muted"
                              }`}>
                                {stop.status === "completed" ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : stop.status === "current" ? (
                                  <Activity className="w-4 h-4 text-blue-600" />
                                ) : (
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                )}
                              </div>
                              <div>
                                <div className="font-medium text-sm">{stop.address}</div>
                                <div className="text-xs text-muted-foreground">{stop.merchant}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge className={getStopColor(stop.status)}>
                                {stop.status}
                              </Badge>
                              <div className="text-xs text-muted-foreground mt-1">{stop.time}</div>
                            </div>
                          </div>
                          ))}
                        </div>
                      </AsyncDataContainer>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="events" className="mt-0">
                <Card className="border border-border/60">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        Live Event Stream
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        {monitoringActive && (
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                            <Activity className="w-3 h-3 mr-1" />
                            Live
                          </Badge>
                        )}
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <AsyncDataContainer
                      isLoading={isLoading}
                      isEmpty={realtimeEvents.length === 0}
                      emptyMessage="No events to display"
                      loadingMessage="Loading events..."
                    >
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {realtimeEvents.map((event) => {
                        const EventIcon = getEventIcon(event.type);
                        return (
                          <div 
                            key={event.id} 
                            className={`p-3 rounded-lg border ${getEventColor(event.severity)}`}
                          >
                            <div className="flex items-start gap-3">
                              <EventIcon className="w-5 h-5 mt-0.5" />
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <h4 className="font-medium">{event.title}</h4>
                                  <span className="text-xs">{event.timestamp}</span>
                                </div>
                                <p className="text-sm opacity-90">{event.description}</p>
                              </div>
                            </div>
                          </div>
                        );
                        })}
                      </div>
                    </AsyncDataContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Key Metrics */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="text-base">Delivery Metrics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">On-time Rate</span>
                          <span className="font-medium text-green-600">94%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Avg Stop Time</span>
                          <span className="font-medium">4.2 min</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Route Deviation</span>
                          <span className="font-medium text-green-600">2.1%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Merchant Rating</span>
                          <span className="font-medium">{monitoringMetrics.merchantSatisfaction}/5.0</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Efficiency Score */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="text-base">Efficiency Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center mb-4">
                        <div className="text-3xl font-bold text-purple-600">{monitoringMetrics.driverScore}</div>
                        <div className="text-sm text-muted-foreground">Overall Score</div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Speed Consistency</span>
                            <span>92%</span>
                          </div>
                          <Progress value={92} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Route Adherence</span>
                            <span>96%</span>
                          </div>
                          <Progress value={96} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Fuel Efficiency</span>
                            <span>88%</span>
                          </div>
                          <Progress value={88} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Alerts & Recommendations */}
                  <Card className="border border-border/60">
                    <CardHeader>
                      <CardTitle className="text-base">Smart Insights</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-medium text-green-800 dark:text-green-400">On Track</span>
                          </div>
                          <p className="text-xs text-green-700">Delivery window will be met with current pace</p>
                        </div>
                        <div className="p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Zap className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-800 dark:text-blue-400">Optimization</span>
                          </div>
                          <p className="text-xs text-blue-700">Route optimized to save 8 minutes</p>
                        </div>
                        <div className="p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <AlertTriangle className="w-4 h-4 text-yellow-600" />
                            <span className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Traffic Alert</span>
                          </div>
                          <p className="text-xs text-yellow-700">Monitor traffic conditions ahead</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Activity className={`w-4 h-4 ${monitoringActive ? 'text-green-500' : 'text-muted-foreground'}`} />
              <span className="text-sm text-muted-foreground">
                {monitoringActive ? "Live monitoring active" : "Monitoring paused"}
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              size="sm"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Contact Driver
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
