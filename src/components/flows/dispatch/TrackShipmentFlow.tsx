import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Navigation, 
  MapPin, 
  Clock, 
  Truck,
  Package,
  Route,
  User,
  Phone,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  ArrowLeft,
  Share,
  Download,
  Eye,
  Calendar,
  Gauge,
  Fuel,
  Thermometer,
  Battery,
  Wifi,
  Radio,
  WifiOff,
  Timer,
  Activity,
  TrendingUp,
  MapPinned,
  MessageSquare,
  Bell,
  Info,
  Warning,
  Zap,
  Star,
  Copy,
  ExternalLink,
  Mail
} from "lucide-react";
import { UserRole } from "../../../App";

interface TrackShipmentFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  shipmentId?: string;
  shipmentData?: {
    id: string;
    orderId: string;
    destination: string;
    driver: string;
    vehicle: string;
    status: string;
    departedAt: string | null;
    estimatedArrival: string;
    packages: number;
    priority: string;
    progress: number;
  };
}

interface TrackingPoint {
  id: string;
  timestamp: string;
  location: string;
  coordinates: { lat: number; lng: number };
  status: string;
  description: string;
  estimatedArrival?: string;
  actualArrival?: string;
  delay?: number;
  notes?: string;
}

interface VehicleTelemetry {
  speed: number;
  fuelLevel: number;
  batteryLevel: number;
  temperature: number;
  connectivity: 'strong' | 'weak' | 'none';
  lastUpdate: string;
  engineStatus: 'running' | 'idle' | 'off';
  doorStatus: 'locked' | 'unlocked';
  gpsAccuracy: number;
}

const mockTrackingPoints: TrackingPoint[] = [
  {
    id: "track-1",
    timestamp: "2024-01-15T08:30:00Z",
    location: "Warehouse - Loading Bay 3",
    coordinates: { lat: 40.7505, lng: -73.9934 },
    status: "departed",
    description: "Package loaded and departed from warehouse",
    actualArrival: "2024-01-15T08:30:00Z"
  },
  {
    id: "track-2",
    timestamp: "2024-01-15T09:15:00Z",
    location: "Interstate 95 - Mile Marker 45",
    coordinates: { lat: 40.7843, lng: -73.9123 },
    status: "in-transit",
    description: "En route - Highway travel",
    actualArrival: "2024-01-15T09:15:00Z"
  },
  {
    id: "track-3",
    timestamp: "2024-01-15T10:30:00Z",
    location: "Brooklyn Distribution Center",
    coordinates: { lat: 40.6782, lng: -73.9442 },
    status: "checkpoint",
    description: "Checkpoint scan completed",
    actualArrival: "2024-01-15T10:30:00Z"
  },
  {
    id: "track-4",
    timestamp: "2024-01-15T12:00:00Z",
    location: "Downtown Brooklyn - Delivery Area",
    coordinates: { lat: 40.6922, lng: -73.9901 },
    status: "approaching",
    description: "Approaching delivery destination",
    estimatedArrival: "2024-01-15T12:15:00Z"
  },
  {
    id: "track-5",
    timestamp: "2024-01-15T12:15:00Z",
    location: "123 Main St, Brooklyn, NY",
    coordinates: { lat: 40.6934, lng: -73.9857 },
    status: "delivered",
    description: "Package delivered successfully",
    estimatedArrival: "2024-01-15T12:15:00Z"
  }
];

const mockVehicleTelemetry: VehicleTelemetry = {
  speed: 35,
  fuelLevel: 75,
  batteryLevel: 88,
  temperature: 22,
  connectivity: 'strong',
  lastUpdate: "2024-01-15T11:45:00Z",
  engineStatus: 'running',
  doorStatus: 'locked',
  gpsAccuracy: 98
};

export function TrackShipmentFlow({ onBack, onClose, currentRole, shipmentId, shipmentData }: TrackShipmentFlowProps) {
  const [activeTab, setActiveTab] = useState("timeline");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [trackingPoints, setTrackingPoints] = useState<TrackingPoint[]>(mockTrackingPoints);
  const [vehicleTelemetry, setVehicleTelemetry] = useState<VehicleTelemetry>(mockVehicleTelemetry);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicleTelemetry(prev => ({
        ...prev,
        speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 10),
        lastUpdate: new Date().toISOString()
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'in-transit': case 'approaching': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'departed': case 'checkpoint': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'delayed': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      default: return 'bg-muted text-foreground border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'in-transit': return Truck;
      case 'approaching': return Navigation;
      case 'departed': return Package;
      case 'checkpoint': return MapPin;
      case 'delayed': return AlertTriangle;
      default: return Clock;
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

  const renderTrackingTimeline = () => (
    <div className="space-y-4">
      {trackingPoints.map((point, index) => {
        const StatusIcon = getStatusIcon(point.status);
        const isLast = index === trackingPoints.length - 1;
        const isCompleted = point.actualArrival !== undefined;

        return (
          <div key={point.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`p-2 rounded-full border-2 ${
                isCompleted 
                  ? 'bg-transparent dark:bg-blue-950/30 border-blue-300' 
                  : 'bg-muted border-border'
              }`}>
                <StatusIcon className={`w-4 h-4 ${
                  isCompleted ? 'text-blue-600' : 'text-muted-foreground'
                }`} />
              </div>
              {!isLast && (
                <div className={`w-px h-16 ${
                  isCompleted ? 'bg-blue-300' : 'bg-gray-200'
                }`} />
              )}
            </div>
            
            <div className="flex-1 pb-8">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium text-foreground">{point.location}</h4>
                <Badge variant="outline" className={getStatusColor(point.status)}>
                  {point.status.replace('-', ' ').toUpperCase()}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground mb-2">{point.description}</p>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {point.actualArrival && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Actual: {new Date(point.actualArrival).toLocaleTimeString()}</span>
                  </div>
                )}
                {point.estimatedArrival && !point.actualArrival && (
                  <div className="flex items-center gap-1">
                    <Timer className="w-3 h-3" />
                    <span>ETA: {new Date(point.estimatedArrival).toLocaleTimeString()}</span>
                  </div>
                )}
                {point.delay && point.delay > 0 && (
                  <div className="flex items-center gap-1 text-red-600">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Delayed by {point.delay} min</span>
                  </div>
                )}
              </div>
              
              {point.notes && (
                <p className="text-xs text-muted-foreground mt-2 p-2 bg-muted rounded">
                  {point.notes}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderVehicleStatus = () => (
    <div className="space-y-4">
      {/* Real-time Status */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            Real-time Vehicle Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Gauge className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Speed</p>
                <p className="text-lg font-bold text-blue-600">{vehicleTelemetry.speed.toFixed(0)} mph</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <Fuel className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Fuel Level</p>
                <div className="flex items-center gap-2">
                  <Progress value={vehicleTelemetry.fuelLevel} className="w-16 h-2" />
                  <span className="text-sm font-medium">{vehicleTelemetry.fuelLevel}%</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <Battery className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Battery</p>
                <div className="flex items-center gap-2">
                  <Progress value={vehicleTelemetry.batteryLevel} className="w-16 h-2" />
                  <span className="text-sm font-medium">{vehicleTelemetry.batteryLevel}%</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                <Thermometer className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Temperature</p>
                <p className="text-lg font-bold text-orange-600">{vehicleTelemetry.temperature}°C</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t">
            <div className="flex items-center gap-2">
              {getConnectivityIcon(vehicleTelemetry.connectivity)}
              <span className="text-sm text-muted-foreground">
                {vehicleTelemetry.connectivity} connection
              </span>
            </div>
            <div className="text-xs text-muted-foreground">
              Last update: {new Date(vehicleTelemetry.lastUpdate).toLocaleTimeString()}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Engine and Security Status */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-green-600" />
            Engine & Security
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Engine Status</span>
              <Badge className={
                vehicleTelemetry.engineStatus === 'running' 
                  ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' 
                  : 'bg-muted text-foreground'
              }>
                {vehicleTelemetry.engineStatus.toUpperCase()}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Door Status</span>
              <Badge className={
                vehicleTelemetry.doorStatus === 'locked' 
                  ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' 
                  : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'
              }>
                {vehicleTelemetry.doorStatus.toUpperCase()}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between col-span-2">
              <span className="text-sm text-muted-foreground">GPS Accuracy</span>
              <div className="flex items-center gap-2">
                <Progress value={vehicleTelemetry.gpsAccuracy} className="w-16 h-2" />
                <span className="text-sm font-medium">{vehicleTelemetry.gpsAccuracy}%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDeliveryDetails = () => (
    <div className="space-y-4">
      {shipmentData && (
        <>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                Delivery Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Shipment ID</label>
                  <p className="text-foreground">{shipmentData.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Order ID</label>
                  <p className="text-foreground">{shipmentData.orderId}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Driver</label>
                  <p className="text-foreground">{shipmentData.driver}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Vehicle</label>
                  <p className="text-foreground">{shipmentData.vehicle}</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium text-muted-foreground">Destination</label>
                  <p className="text-foreground">{shipmentData.destination}</p>
                </div>
              </div>
              
              <div className="pt-3 border-t">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Delivery Progress</span>
                  <span className="text-sm font-medium">{shipmentData.progress}%</span>
                </div>
                <Progress value={shipmentData.progress} className="w-full h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                Timing Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                {shipmentData.departedAt && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Departed At</label>
                    <p className="text-foreground">{new Date(shipmentData.departedAt).toLocaleString()}</p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Estimated Arrival</label>
                  <p className="text-foreground">{new Date(shipmentData.estimatedArrival).toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Package Count</label>
                  <p className="text-foreground">{shipmentData.packages} packages</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Priority</label>
                  <Badge className={
                    shipmentData.priority === 'high' 
                      ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' 
                      : shipmentData.priority === 'medium'
                      ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400'
                      : 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                  }>
                    {shipmentData.priority.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Merchant Communication */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-600" />
            Merchant Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Dispatch Notification</span>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">In-Transit Update</span>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Approaching Notification</span>
              <Clock className="w-4 h-4 text-yellow-600" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Delivery Confirmation</span>
              <Clock className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
          
          <Button variant="outline" className="w-full mt-4">
            <MessageSquare className="w-4 h-4 mr-2" />
            Send Custom Update
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-foreground">Track Shipment</h2>
            <p className="text-sm text-muted-foreground">
              Real-time tracking for {shipmentData?.id || shipmentId}
            </p>
          </div>

        </div>
        
        {shipmentData && (
          <div className="flex items-center gap-4 mt-3">
            <Badge className={getStatusColor(shipmentData.status)}>
              {shipmentData.status.replace('-', ' ').toUpperCase()}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{shipmentData.destination}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="w-3 h-3" />
              <span>{shipmentData.driver}</span>
            </div>
          </div>
        )}
      </div>

      {/* Tabs Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="vehicle">Vehicle Status</TabsTrigger>
              <TabsTrigger value="details">Delivery Details</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="timeline" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  <AsyncDataContainer
                    isLoading={isLoading}
                    isEmpty={trackingPoints.length === 0}
                    skeletonType="list"
                    skeletonCount={3}
                    emptyState={{
                      icon: Navigation,
                      title: "No Tracking Data",
                      description: "Tracking information is not yet available for this shipment",
                      variant: "default" as const,
                    }}
                  >
                    {renderTrackingTimeline()}
                  </AsyncDataContainer>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="vehicle" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderVehicleStatus()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="details" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderDeliveryDetails()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Share Tracking Information</DialogTitle>
            <DialogDescription>
              Share real-time tracking details with merchants or team members
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-2">
                Tracking URL
              </label>
              <div className="flex items-center gap-2">
                <Input 
                  value={`https://track.a2z.com/${shipmentData?.id || shipmentId}`}
                  readOnly 
                  className="font-mono text-xs"
                />
                <Button variant="outline" size="sm">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <MessageSquare className="w-4 h-4 mr-2" />
                SMS
              </Button>
              <Button variant="outline" className="flex-1">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </Button>
              <Button variant="outline" className="flex-1">
                <ExternalLink className="w-4 h-4 mr-2" />
                Link
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
