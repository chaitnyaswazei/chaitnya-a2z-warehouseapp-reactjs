import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Alert, AlertDescription } from "../../ui/alert";
import { Progress } from "../../ui/progress";
import { 
  Route, 
  MapPin,
  Clock,
  User,
  Truck,
  Package,
  Navigation,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Timer,
  Fuel,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Activity,
  Calendar,
  Star,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Download,
  Share,
  Edit,
  Play,
  Pause,
  Settings,
  Info,
  Zap,
  Eye,
  Phone,
  MessageSquare,
  Flag,
  Copy,
  ExternalLink,
  Gauge,
  Battery,
  Thermometer,
  CloudRain,
  Sun,
  Cloud,
  Wind,
  Target,
  MapPinned,
  ChevronRight,
  ChevronDown,
  Search,
  Filter,
  MoreHorizontal,
  Mail
} from "lucide-react";
import { UserRole } from "../../../App";

interface RouteDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  routeId?: string;
  routeData?: {
    id: string;
    name: string;
    status: string;
    priority: string;
    assignedVehicle: string;
    driver: string;
    stops: number;
    completedStops: number;
    estimatedTime: string;
    actualTime: string | null;
    distance: string;
    efficiency: number | null;
    fuelConsumption: string;
    deliveries: string[];
    startTime: string;
    endTime: string;
    traffic: string;
    weather: string;
  };
}

interface RouteStop {
  id: string;
  sequence: number;
  address: string;
  coordinates: { lat: number; lng: number };
  type: 'pickup' | 'delivery' | 'checkpoint';
  status: 'pending' | 'in-progress' | 'completed' | 'skipped';
  estimatedArrival: string;
  actualArrival?: string;
  estimatedDeparture: string;
  actualDeparture?: string;
  packages: number;
  merchantName?: string;
  merchantPhone?: string;
  instructions?: string;
  timeWindow: { start: string; end: string };
  priority: 'low' | 'medium' | 'high';
  difficulty: 'easy' | 'medium' | 'hard';
  notes?: string;
}

interface RouteMetrics {
  totalDistance: number;
  totalTime: number;
  fuelUsed: number;
  fuelCost: number;
  averageSpeed: number;
  onTimePercentage: number;
  merchantSatisfaction: number;
  driverRating: number;
  deliverySuccess: number;
  costPerMile: number;
  emissions: number;
  weatherImpact: string;
  trafficDelay: number;
}

interface RouteHistory {
  id: string;
  date: string;
  performance: {
    efficiency: number;
    onTime: number;
    fuelUsage: number;
    merchantRating: number;
  };
  issues: string[];
  improvements: string[];
}

const mockRouteStops: RouteStop[] = [
  {
    id: "stop-1",
    sequence: 1,
    address: "Warehouse - Loading Bay 3",
    coordinates: { lat: 40.7505, lng: -73.9934 },
    type: "pickup",
    status: "completed",
    estimatedArrival: "08:00",
    actualArrival: "08:00",
    estimatedDeparture: "08:30",
    actualDeparture: "08:25",
    packages: 15,
    instructions: "Load all packages for downtown route",
    timeWindow: { start: "08:00", end: "08:30" },
    priority: "medium",
    difficulty: "easy"
  },
  {
    id: "stop-2",
    sequence: 2,
    address: "123 Main St, New York, NY 10001",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    type: "delivery",
    status: "completed",
    estimatedArrival: "09:15",
    actualArrival: "09:20",
    estimatedDeparture: "09:30",
    actualDeparture: "09:35",
    packages: 3,
    merchantName: "John Smith",
    merchantPhone: "+1 (555) 123-4567",
    instructions: "Deliver to reception desk, ask for John",
    timeWindow: { start: "09:00", end: "10:00" },
    priority: "high",
    difficulty: "medium",
    notes: "Merchant requested early delivery"
  },
  {
    id: "stop-3",
    sequence: 3,
    address: "456 Park Ave, New York, NY 10016",
    coordinates: { lat: 40.7614, lng: -73.9776 },
    type: "delivery",
    status: "in-progress",
    estimatedArrival: "10:45",
    estimatedDeparture: "11:00",
    packages: 5,
    merchantName: "Sarah Johnson",
    merchantPhone: "+1 (555) 987-6543",
    instructions: "Call upon arrival, back door delivery preferred",
    timeWindow: { start: "10:30", end: "11:30" },
    priority: "medium",
    difficulty: "easy"
  },
  {
    id: "stop-4",
    sequence: 4,
    address: "789 Broadway, New York, NY 10003",
    coordinates: { lat: 40.7305, lng: -73.9911 },
    type: "delivery",
    status: "pending",
    estimatedArrival: "12:15",
    estimatedDeparture: "12:30",
    packages: 4,
    merchantName: "Mike Wilson",
    merchantPhone: "+1 (555) 456-7890",
    instructions: "Fragile items, handle with care",
    timeWindow: { start: "12:00", end: "13:00" },
    priority: "high",
    difficulty: "hard",
    notes: "Narrow delivery access, use hand truck"
  },
  {
    id: "stop-5",
    sequence: 5,
    address: "321 5th Ave, New York, NY 10016",
    coordinates: { lat: 40.7505, lng: -73.9808 },
    type: "delivery",
    status: "pending",
    estimatedArrival: "13:45",
    estimatedDeparture: "14:00",
    packages: 3,
    merchantName: "Emily Davis",
    merchantPhone: "+1 (555) 321-0987",
    instructions: "Signature required, ID verification needed",
    timeWindow: { start: "13:30", end: "14:30" },
    priority: "medium",
    difficulty: "medium"
  }
];

const mockRouteMetrics: RouteMetrics = {
  totalDistance: 45.2,
  totalTime: 8.5,
  fuelUsed: 3.2,
  fuelCost: 12.85,
  averageSpeed: 28.5,
  onTimePercentage: 92,
  merchantSatisfaction: 4.7,
  driverRating: 4.8,
  deliverySuccess: 96,
  costPerMile: 0.28,
  emissions: 15.8,
  weatherImpact: "minimal",
  trafficDelay: 12
};

const mockRouteHistory: RouteHistory[] = [
  {
    id: "history-1",
    date: "2024-01-14",
    performance: {
      efficiency: 94,
      onTime: 90,
      fuelUsage: 3.1,
      merchantRating: 4.6
    },
    issues: ["Traffic delay on Broadway", "Merchant not available at stop 3"],
    improvements: ["Optimized parking locations", "Updated merchant contact info"]
  },
  {
    id: "history-2",
    date: "2024-01-13",
    performance: {
      efficiency: 88,
      onTime: 85,
      fuelUsage: 3.5,
      merchantRating: 4.4
    },
    issues: ["Weather delays", "Vehicle maintenance required"],
    improvements: ["Route resequencing", "Better weather preparation"]
  }
];

export function RouteDetailsFlow({ onBack, onClose, currentRole, routeId, routeData }: RouteDetailsFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [routeStops] = useState<RouteStop[]>(mockRouteStops);
  const [routeMetrics] = useState<RouteMetrics>(mockRouteMetrics);
  const [routeHistory] = useState<RouteHistory[]>(mockRouteHistory);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [selectedStop, setSelectedStop] = useState<RouteStop | null>(null);
  const [showStopDetails, setShowStopDetails] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'in-progress': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'pending': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'skipped': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'high': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'normal': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'hard': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'easy': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pickup': return Package;
      case 'delivery': return MapPin;
      case 'checkpoint': return Target;
      default: return MapPin;
    }
  };

  const renderOverview = () => (
    <div className="space-y-4">
      {/* Route Summary */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Route className="w-5 h-5 text-blue-600" />
            Route Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          {routeData && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                  <MapPin className="w-8 h-8 text-blue-600" />
                </div>
                <div className="font-semibold text-blue-600">{routeData.stops}</div>
                <div className="text-xs text-muted-foreground">Total Stops</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div className="font-semibold text-green-600">{routeData.completedStops}</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-8 h-8 text-orange-600" />
                </div>
                <div className="font-semibold text-orange-600">{routeData.estimatedTime}</div>
                <div className="text-xs text-muted-foreground">Est. Time</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-transparent dark:bg-purple-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Gauge className="w-8 h-8 text-purple-600" />
                </div>
                <div className="font-semibold text-purple-600">{routeData.distance}</div>
                <div className="text-xs text-muted-foreground">Distance</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Route Progress */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-600" />
            Route Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          {routeData && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Progress: {routeData.completedStops}/{routeData.stops} stops
                </span>
                <span className="text-sm font-medium">
                  {Math.round((routeData.completedStops / routeData.stops) * 100)}%
                </span>
              </div>
              <Progress 
                value={(routeData.completedStops / routeData.stops) * 100} 
                className="w-full h-3" 
              />
              
              <div className="grid grid-cols-3 gap-4 pt-3 border-t">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">
                    {routeData.efficiency || 'N/A'}%
                  </div>
                  <div className="text-xs text-muted-foreground">Efficiency</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">
                    {routeMetrics.onTimePercentage}%
                  </div>
                  <div className="text-xs text-muted-foreground">On Time</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-600">
                    {routeMetrics.merchantSatisfaction.toFixed(1)}
                  </div>
                  <div className="text-xs text-muted-foreground">Rating</div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Driver & Vehicle Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-600" />
            Assignment Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          {routeData && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Driver</label>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-8 bg-transparent dark:bg-indigo-950/30 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{routeData.driver}</p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-3 h-3 ${
                            star <= routeMetrics.driverRating 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-muted-foreground'
                          }`} 
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">
                        {routeMetrics.driverRating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-muted-foreground">Vehicle</label>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                    <Truck className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{routeData.assignedVehicle}</p>
                    <p className="text-xs text-muted-foreground">Delivery Van</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Start Time</label>
                <p className="text-foreground mt-1">{routeData.startTime}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">End Time</label>
                <p className="text-foreground mt-1">{routeData.endTime}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Conditions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-muted-foreground" />
            Route Conditions
          </CardTitle>
        </CardHeader>
        <CardContent>
          {routeData && (
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Traffic</p>
                  <p className="text-foreground capitalize">{routeData.traffic}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                  <Sun className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Weather</p>
                  <p className="text-foreground capitalize">{routeData.weather}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderStops = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Route Stops</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <MapPinned className="w-4 h-4 mr-1" />
            View Map
          </Button>
          <Button variant="outline" size="sm">
            <Navigation className="w-4 h-4 mr-1" />
            Navigate
          </Button>
        </div>
      </div>

      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={routeStops.length === 0}
        skeletonType="list"
        skeletonCount={3}
        emptyState={{
          title: "No Stops",
          description: "This route has no stops assigned.",
          icon: MapPin
        }}
      >
        <div className="space-y-3">
          {routeStops.map((stop, index) => {
        const TypeIcon = getTypeIcon(stop.type);
        const isLast = index === routeStops.length - 1;

        return (
          <div key={stop.id} className="relative">
            <Card 
              className={`cursor-pointer transition-all duration-200 ${
                stop.status === 'completed' ? 'bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800' :
                stop.status === 'in-progress' ? 'bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800' :
                'hover:shadow-md'
              }`}
              onClick={() => {
                setSelectedStop(stop);
                setShowStopDetails(true);
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Stop Number & Type */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      stop.status === 'completed' ? 'bg-transparent dark:bg-green-950/30' :
                      stop.status === 'in-progress' ? 'bg-transparent dark:bg-blue-950/30' :
                      'bg-muted'
                    }`}>
                      <TypeIcon className={`w-5 h-5 ${
                        stop.status === 'completed' ? 'text-green-600' :
                        stop.status === 'in-progress' ? 'text-blue-600' :
                        'text-muted-foreground'
                      }`} />
                    </div>
                    <div className="text-xs font-medium mt-1">#{stop.sequence}</div>
                    {!isLast && (
                      <div className={`w-px h-16 mt-2 ${
                        stop.status === 'completed' ? 'bg-green-300' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>

                  {/* Stop Details */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium text-foreground">{stop.address}</h4>
                      <Badge className={getStatusColor(stop.status)}>
                        {stop.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                      <Badge className={getPriorityColor(stop.priority)}>
                        {stop.priority.toUpperCase()}
                      </Badge>
                      <Badge className={getDifficultyColor(stop.difficulty)}>
                        {stop.difficulty.toUpperCase()}
                      </Badge>
                    </div>

                    {stop.merchantName && (
                      <p className="text-sm text-muted-foreground mb-1">
                        Merchant: {stop.merchantName}
                      </p>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-muted-foreground">
                      <div>
                        <span className="font-medium">ETA:</span> {stop.estimatedArrival}
                        {stop.actualArrival && (
                          <span className="text-green-600 ml-1">
                            (Actual: {stop.actualArrival})
                          </span>
                        )}
                      </div>
                      <div>
                        <span className="font-medium">Packages:</span> {stop.packages}
                      </div>
                      <div>
                        <span className="font-medium">Window:</span> {stop.timeWindow.start} - {stop.timeWindow.end}
                      </div>
                      <div>
                        <span className="font-medium">Type:</span> {stop.type}
                      </div>
                    </div>

                    {stop.instructions && (
                      <div className="mt-2 p-2 bg-muted rounded text-xs text-muted-foreground">
                        <span className="font-medium">Instructions:</span> {stop.instructions}
                      </div>
                    )}

                    {stop.notes && (
                      <div className="mt-2 p-2 bg-transparent dark:bg-yellow-950/20 rounded text-xs text-yellow-800 dark:text-yellow-400">
                        <span className="font-medium">Notes:</span> {stop.notes}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-1">
                    <Button variant="outline" size="sm">
                      <Navigation className="w-3 h-3" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Phone className="w-3 h-3" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      })}
        </div>
      </AsyncDataContainer>
    </div>
  );

  const renderMetrics = () => (
    <div className="space-y-4">
      {/* Performance Metrics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-green-600" />
            Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {routeMetrics.totalDistance}
              </div>
              <div className="text-sm text-muted-foreground">Miles Traveled</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {routeMetrics.totalTime}h
              </div>
              <div className="text-sm text-muted-foreground">Total Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {routeMetrics.averageSpeed}
              </div>
              <div className="text-sm text-muted-foreground">Avg Speed (mph)</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {routeMetrics.onTimePercentage}%
              </div>
              <div className="text-sm text-muted-foreground">On-Time Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-600">
                {routeMetrics.deliverySuccess}%
              </div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">
                {routeMetrics.merchantSatisfaction.toFixed(1)}
              </div>
              <div className="text-sm text-muted-foreground">Merchant Rating</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cost & Efficiency */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Fuel className="w-5 h-5 text-orange-600" />
            Cost & Efficiency
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Fuel Used</label>
              <p className="text-lg font-bold text-orange-600">
                {routeMetrics.fuelUsed} gal
              </p>
              <p className="text-xs text-muted-foreground">
                Cost: ${routeMetrics.fuelCost.toFixed(2)}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Cost per Mile</label>
              <p className="text-lg font-bold text-green-600">
                ${routeMetrics.costPerMile.toFixed(2)}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">CO2 Emissions</label>
              <p className="text-lg font-bold text-red-600">
                {routeMetrics.emissions} lbs
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Traffic Delay</label>
              <p className="text-lg font-bold text-yellow-600">
                {routeMetrics.trafficDelay} min
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Historical Performance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Historical Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {routeHistory.map((history) => (
              <div key={history.id} className="border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">
                    {new Date(history.date).toLocaleDateString()}
                  </h4>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-muted-foreground">
                      Efficiency: {history.performance.efficiency}%
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-3 text-xs">
                  <div className="text-center">
                    <div className="font-medium text-blue-600">
                      {history.performance.onTime}%
                    </div>
                    <div className="text-muted-foreground">On Time</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-green-600">
                      {history.performance.fuelUsage}
                    </div>
                    <div className="text-muted-foreground">Fuel (gal)</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-purple-600">
                      {history.performance.merchantRating.toFixed(1)}
                    </div>
                    <div className="text-muted-foreground">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-orange-600">
                      {history.performance.efficiency}%
                    </div>
                    <div className="text-muted-foreground">Efficiency</div>
                  </div>
                </div>

                {history.issues.length > 0 && (
                  <div className="mt-2 text-xs">
                    <span className="font-medium text-red-600">Issues:</span>
                    <ul className="text-muted-foreground ml-2">
                      {history.issues.map((issue, idx) => (
                        <li key={idx}>• {issue}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {history.improvements.length > 0 && (
                  <div className="mt-2 text-xs">
                    <span className="font-medium text-green-600">Improvements:</span>
                    <ul className="text-muted-foreground ml-2">
                      {history.improvements.map((improvement, idx) => (
                        <li key={idx}>• {improvement}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            <div>
              <h2 className="font-semibold text-foreground">Route Details</h2>
              <p className="text-sm text-muted-foreground">
                Comprehensive route information for {routeData?.name || routeId}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowShareDialog(true)}>
              <Share className="w-4 h-4 mr-1" />
              Share
            </Button>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`w-4 h-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-1" />
              Edit Route
            </Button>
          </div>
        </div>
        
        {routeData && (
          <div className="flex items-center gap-4 mt-3">
            <Badge className={getStatusColor(routeData.status)}>
              {routeData.status.toUpperCase()}
            </Badge>
            <Badge className={getPriorityColor(routeData.priority)}>
              {routeData.priority.toUpperCase()}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="w-3 h-3" />
              <span>{routeData.driver}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Truck className="w-3 h-3" />
              <span>{routeData.assignedVehicle}</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="stops">Route Stops</TabsTrigger>
              <TabsTrigger value="metrics">Analytics</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderOverview()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="stops" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderStops()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="metrics" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderMetrics()}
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
            <DialogTitle>Share Route Details</DialogTitle>
            <DialogDescription>
              Share route information with team members or stakeholders
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-2">
                Route Link
              </label>
              <div className="flex items-center gap-2">
                <Input 
                  value={`https://routes.a2z.com/${routeData?.id || routeId}`}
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
                Message
              </Button>
              <Button variant="outline" className="flex-1">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </Button>
              <Button variant="outline" className="flex-1">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Stop Details Dialog */}
      <Dialog open={showStopDetails} onOpenChange={setShowStopDetails}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Stop Details</DialogTitle>
            <DialogDescription>
              Detailed information for route stop
            </DialogDescription>
          </DialogHeader>
          
          {selectedStop && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge className={getStatusColor(selectedStop.status)}>
                  {selectedStop.status.replace('-', ' ').toUpperCase()}
                </Badge>
                <Badge className={getPriorityColor(selectedStop.priority)}>
                  {selectedStop.priority.toUpperCase()}
                </Badge>
                <Badge className={getDifficultyColor(selectedStop.difficulty)}>
                  {selectedStop.difficulty.toUpperCase()}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Address</label>
                  <p className="text-foreground">{selectedStop.address}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Stop #</label>
                  <p className="text-foreground">#{selectedStop.sequence}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Type</label>
                  <p className="text-foreground capitalize">{selectedStop.type}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Packages</label>
                  <p className="text-foreground">{selectedStop.packages}</p>
                </div>
                {selectedStop.merchantName && (
                  <>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Merchant</label>
                      <p className="text-foreground">{selectedStop.merchantName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Phone</label>
                      <p className="text-foreground">{selectedStop.merchantPhone}</p>
                    </div>
                  </>
                )}
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Time Window</label>
                  <p className="text-foreground">
                    {selectedStop.timeWindow.start} - {selectedStop.timeWindow.end}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">ETA</label>
                  <p className="text-foreground">{selectedStop.estimatedArrival}</p>
                </div>
              </div>

              {selectedStop.instructions && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Instructions</label>
                  <p className="text-foreground p-2 bg-muted rounded text-sm mt-1">
                    {selectedStop.instructions}
                  </p>
                </div>
              )}

              {selectedStop.notes && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Notes</label>
                  <p className="text-foreground p-2 bg-transparent dark:bg-yellow-950/20 rounded text-sm mt-1">
                    {selectedStop.notes}
                  </p>
                </div>
              )}

              <div className="flex gap-2">
                <Button className="flex-1">
                  <Navigation className="w-4 h-4 mr-2" />
                  Navigate
                </Button>
                <Button variant="outline" className="flex-1">
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
