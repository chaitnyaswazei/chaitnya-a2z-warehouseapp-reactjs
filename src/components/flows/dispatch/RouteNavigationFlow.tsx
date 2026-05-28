import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Alert, AlertDescription } from "../../ui/alert";
import { Progress } from "../../ui/progress";
import { 
  Navigation, 
  MapPin,
  Clock,
  Route,
  Truck,
  User,
  Package,
  ArrowLeft,
  Play,
  Pause,
  StopCircle,
  RotateCcw,
  RefreshCw,
  Zap,
  Activity,
  Target,
  Flag,
  CheckCircle,
  AlertTriangle,
  Timer,
  MapPinned,
  Gauge,
  Fuel,
  Battery,
  Thermometer,
  Radio,
  Wifi,
  WifiOff,
  Phone,
  MessageSquare,
  Camera,
  FileText,
  Settings,
  Eye,
  Share,
  Download,
  Copy,
  ExternalLink,
  Bell,
  Mail,
  Info,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Star,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Search,
  Filter,
  Calendar
} from "lucide-react";
import { UserRole } from "../../../App";

interface RouteNavigationFlowProps {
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

interface NavigationStep {
  id: string;
  instruction: string;
  distance: string;
  duration: string;
  icon: 'straight' | 'left' | 'right' | 'u-turn' | 'destination';
  streetName?: string;
  isCompleted: boolean;
}

interface LiveUpdate {
  id: string;
  timestamp: string;
  type: 'location' | 'traffic' | 'weather' | 'arrival' | 'departure' | 'alert';
  message: string;
  severity: 'info' | 'warning' | 'critical';
  location?: string;
}

interface RouteProgress {
  currentStop: number;
  totalStops: number;
  completedDistance: number;
  totalDistance: number;
  elapsedTime: number;
  estimatedTimeRemaining: number;
  averageSpeed: number;
  nextStopETA: string;
  routeCompletion: number;
}

const mockNavigationSteps: NavigationStep[] = [
  {
    id: "step-1",
    instruction: "Head northeast on Broadway toward E 14th St",
    distance: "0.3 mi",
    duration: "2 min",
    icon: "straight",
    streetName: "Broadway",
    isCompleted: true
  },
  {
    id: "step-2",
    instruction: "Turn right onto E 14th St",
    distance: "0.5 mi",
    duration: "3 min",
    icon: "right",
    streetName: "E 14th St",
    isCompleted: true
  },
  {
    id: "step-3",
    instruction: "Turn left onto Park Ave S",
    distance: "0.8 mi",
    duration: "5 min",
    icon: "left",
    streetName: "Park Ave S",
    isCompleted: false
  },
  {
    id: "step-4",
    instruction: "Continue straight to destination",
    distance: "0.2 mi",
    duration: "1 min",
    icon: "destination",
    streetName: "Park Ave S",
    isCompleted: false
  }
];

const mockLiveUpdates: LiveUpdate[] = [
  {
    id: "update-1",
    timestamp: "2024-01-15T11:45:00Z",
    type: "location",
    message: "Vehicle location updated: Park Ave & E 23rd St",
    severity: "info",
    location: "Park Ave & E 23rd St"
  },
  {
    id: "update-2",
    timestamp: "2024-01-15T11:42:00Z",
    type: "traffic",
    message: "Traffic delay detected on Park Ave - ETA updated +5 minutes",
    severity: "warning",
    location: "Park Ave S"
  },
  {
    id: "update-3",
    timestamp: "2024-01-15T11:40:00Z",
    type: "arrival",
    message: "Arrived at stop #2: 123 Main St",
    severity: "info",
    location: "123 Main St"
  },
  {
    id: "update-4",
    timestamp: "2024-01-15T11:35:00Z",
    type: "departure",
    message: "Departed from stop #2 after successful delivery",
    severity: "info",
    location: "123 Main St"
  }
];

const mockRouteProgress: RouteProgress = {
  currentStop: 3,
  totalStops: 5,
  completedDistance: 12.5,
  totalDistance: 45.2,
  elapsedTime: 3.5,
  estimatedTimeRemaining: 5.0,
  averageSpeed: 28.5,
  nextStopETA: "12:15 PM",
  routeCompletion: 60
};

export function RouteNavigationFlow({ onBack, onClose, currentRole, routeId, routeData }: RouteNavigationFlowProps) {
  const [activeTab, setActiveTab] = useState("navigation");
  const [navigationSteps] = useState<NavigationStep[]>(mockNavigationSteps);
  const [liveUpdates, setLiveUpdates] = useState<LiveUpdate[]>(mockLiveUpdates);
  const [routeProgress] = useState<RouteProgress>(mockRouteProgress);
  const [isNavigationActive, setIsNavigationActive] = useState(true);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [currentLocation, setCurrentLocation] = useState("Park Ave & E 23rd St");
  const [nextInstruction, setNextInstruction] = useState("Turn left onto Park Ave S in 0.8 miles");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newUpdate: LiveUpdate = {
        id: `update-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: 'location',
        message: `Vehicle location updated: ${currentLocation}`,
        severity: 'info',
        location: currentLocation
      };

      setLiveUpdates(prev => [newUpdate, ...prev.slice(0, 9)]);
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [currentLocation]);

  const handleStartNavigation = () => {
    setIsNavigationActive(true);
  };

  const handlePauseNavigation = () => {
    setIsNavigationActive(false);
  };

  const handleStopNavigation = () => {
    setIsNavigationActive(false);
    // Additional cleanup logic
  };

  const handleRecenterMap = () => {
    // Logic to recenter map to current location
  };

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'location': return MapPin;
      case 'traffic': return AlertTriangle;
      case 'weather': return Activity;
      case 'arrival': return CheckCircle;
      case 'departure': return Flag;
      case 'alert': return Bell;
      default: return Info;
    }
  };

  const getUpdateColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-transparent dark:bg-red-950/30';
      case 'warning': return 'text-yellow-600 bg-transparent dark:bg-yellow-950/30';
      case 'info': return 'text-blue-600 bg-transparent dark:bg-blue-950/30';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getDirectionIcon = (icon: string) => {
    switch (icon) {
      case 'straight': return ChevronUp;
      case 'left': return ChevronLeft;
      case 'right': return ChevronRight;
      case 'u-turn': return RotateCcw;
      case 'destination': return Target;
      default: return ChevronUp;
    }
  };

  const renderNavigation = () => (
    <div className="space-y-4">
      {/* Current Navigation Status */}
      <Card className={`${isNavigationActive ? 'border-green-300 bg-transparent dark:bg-green-950/20' : 'border-border'}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                isNavigationActive ? 'bg-transparent dark:bg-green-950/30' : 'bg-muted'
              }`}>
                <Navigation className={`w-6 h-6 ${
                  isNavigationActive ? 'text-green-600' : 'text-muted-foreground'
                }`} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  {isNavigationActive ? 'Navigation Active' : 'Navigation Paused'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Current Location: {currentLocation}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {!isNavigationActive ? (
                <Button 
                  onClick={handleStartNavigation}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start
                </Button>
              ) : (
                <Button 
                  variant="outline"
                  onClick={handlePauseNavigation}
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </Button>
              )}
              <Button 
                variant="outline"
                onClick={handleStopNavigation}
              >
                <StopCircle className="w-4 h-4 mr-2" />
                Stop
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Instruction */}
      <Card className="border-blue-300 bg-transparent dark:bg-blue-950/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
              {(() => {
                const IconComponent = getDirectionIcon(navigationSteps.find(s => !s.isCompleted)?.icon || 'straight');
                return <IconComponent className="w-8 h-8 text-blue-600" />;
              })()}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">Next Instruction</h3>
              <p className="text-muted-foreground">{nextInstruction}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>ETA: {routeProgress.nextStopETA}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  <span>Stop {routeProgress.currentStop}/{routeProgress.totalStops}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
              >
                {isVoiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleRecenterMap}
              >
                <MapPinned className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Progress */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            Route Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Overall Progress: {routeProgress.routeCompletion}%
              </span>
              <span className="text-sm text-muted-foreground">
                {routeProgress.completedDistance}/{routeProgress.totalDistance} miles
              </span>
            </div>
            <Progress value={routeProgress.routeCompletion} className="w-full h-3" />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">
                  {routeProgress.elapsedTime.toFixed(1)}h
                </div>
                <div className="text-xs text-muted-foreground">Elapsed</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">
                  {routeProgress.estimatedTimeRemaining.toFixed(1)}h
                </div>
                <div className="text-xs text-muted-foreground">Remaining</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-purple-600">
                  {routeProgress.averageSpeed.toFixed(0)}
                </div>
                <div className="text-xs text-muted-foreground">Avg Speed (mph)</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-orange-600">
                  {routeProgress.currentStop}/{routeProgress.totalStops}
                </div>
                <div className="text-xs text-muted-foreground">Stops</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Turn-by-Turn Directions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Route className="w-5 h-5 text-green-600" />
            Turn-by-Turn Directions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {navigationSteps.map((step, index) => {
              const DirectionIcon = getDirectionIcon(step.icon);
              const isNext = !step.isCompleted && !navigationSteps.slice(0, index).some(s => !s.isCompleted);

              return (
                <div 
                  key={step.id} 
                  className={`flex items-center gap-4 p-3 rounded-lg ${
                    step.isCompleted ? 'bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800' :
                    isNext ? 'bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800' :
                    'bg-muted border border-border'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.isCompleted ? 'bg-transparent dark:bg-green-950/30' :
                    isNext ? 'bg-transparent dark:bg-blue-950/30' :
                    'bg-muted'
                  }`}>
                    {step.isCompleted ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <DirectionIcon className={`w-5 h-5 ${
                        isNext ? 'text-blue-600' : 'text-muted-foreground'
                      }`} />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <p className={`font-medium ${
                      step.isCompleted ? 'text-green-900' :
                      isNext ? 'text-blue-900' :
                      'text-foreground'
                    }`}>
                      {step.instruction}
                    </p>
                    {step.streetName && (
                      <p className="text-sm text-muted-foreground">{step.streetName}</p>
                    )}
                  </div>
                  
                  <div className="text-right text-sm">
                    <div className={`font-medium ${
                      step.isCompleted ? 'text-green-700' :
                      isNext ? 'text-blue-700' :
                      'text-muted-foreground'
                    }`}>
                      {step.distance}
                    </div>
                    <div className="text-muted-foreground">{step.duration}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderLiveUpdates = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Live Updates</h3>
        <Button variant="outline" size="sm">
          <RefreshCw className="w-4 h-4 mr-1" />
          Refresh
        </Button>
      </div>

      <div className="space-y-3">
        {liveUpdates.map((update) => {
          const UpdateIcon = getUpdateIcon(update.type);
          
          return (
            <Card key={update.id} className="transition-all duration-200 hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getUpdateColor(update.severity)}`}>
                    <UpdateIcon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground">{update.message}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                      <span>{new Date(update.timestamp).toLocaleTimeString()}</span>
                      {update.location && (
                        <>
                          <span>•</span>
                          <span>{update.location}</span>
                        </>
                      )}
                      <span>•</span>
                      <Badge variant="outline" className={`${
                        update.severity === 'critical' ? 'border-red-200 dark:border-red-800 text-red-800 dark:text-red-400' :
                        update.severity === 'warning' ? 'border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400' :
                        'border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-400'
                      }`}>
                        {update.type.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderVehicleStatus = () => (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-blue-600" />
            Vehicle Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Fuel className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-semibold text-green-600">75%</div>
              <div className="text-xs text-muted-foreground">Fuel Level</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-transparent dark:bg-purple-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Battery className="w-6 h-6 text-purple-600" />
              </div>
              <div className="font-semibold text-purple-600">88%</div>
              <div className="text-xs text-muted-foreground">Battery</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Thermometer className="w-6 h-6 text-orange-600" />
              </div>
              <div className="font-semibold text-orange-600">22°C</div>
              <div className="text-xs text-muted-foreground">Temperature</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Wifi className="w-6 h-6 text-blue-600" />
              </div>
              <div className="font-semibold text-blue-600">Strong</div>
              <div className="text-xs text-muted-foreground">GPS Signal</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Driver Communication */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-600" />
            Driver Communication
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-indigo-950/30 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{routeData?.driver || 'Mike Johnson'}</h4>
                <p className="text-sm text-muted-foreground">Driver • {routeData?.assignedVehicle || 'VAN-101'}</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <Phone className="w-4 h-4 mr-2" />
                Call Driver
              </Button>
              <Button variant="outline" className="flex-1">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Settings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-muted-foreground" />
            Navigation Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Voice Guidance</span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
            >
              {isVoiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </Button>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Fullscreen Map</span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </Button>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Auto-Recenter</span>
            <Button variant="outline" size="sm">
              <MapPinned className="w-4 h-4" />
            </Button>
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
              <h2 className="font-semibold text-foreground">Route Navigation</h2>
              <p className="text-sm text-muted-foreground">
                Real-time GPS navigation and tracking for {routeData?.name || routeId}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowShareDialog(true)}>
              <Share className="w-4 h-4 mr-1" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
            {!isNavigationActive ? (
              <Button 
                size="sm"
                onClick={handleStartNavigation}
                className="bg-green-600 hover:bg-green-700"
              >
                <Play className="w-4 h-4 mr-1" />
                Start Navigation
              </Button>
            ) : (
              <Button 
                variant="outline"
                size="sm"
                onClick={handlePauseNavigation}
              >
                <Pause className="w-4 h-4 mr-1" />
                Pause
              </Button>
            )}
          </div>
        </div>
        
        {routeData && (
          <div className="flex items-center gap-4 mt-3">
            <Badge className={`${
              isNavigationActive ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-muted text-foreground'
            }`}>
              {isNavigationActive ? 'ACTIVE' : 'PAUSED'}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="w-3 h-3" />
              <span>{routeData.driver}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Truck className="w-3 h-3" />
              <span>{routeData.assignedVehicle}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{currentLocation}</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <AsyncDataContainer isLoading={isLoading}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="navigation">Navigation</TabsTrigger>
              <TabsTrigger value="updates">Live Updates</TabsTrigger>
              <TabsTrigger value="vehicle">Vehicle Status</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="navigation" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderNavigation()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="updates" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderLiveUpdates()}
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
          </div>
        </Tabs>
        </AsyncDataContainer>
      </div>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Share Navigation</DialogTitle>
            <DialogDescription>
              Share real-time navigation status with team members
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-2">
                Live Tracking URL
              </label>
              <div className="flex items-center gap-2">
                <Input 
                  value={`https://track.a2z.com/live/${routeData?.id || routeId}`}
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
    </div>
  );
}
