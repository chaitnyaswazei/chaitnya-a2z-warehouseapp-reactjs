import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Alert, AlertDescription } from "../../ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { Switch } from "../../ui/switch";
import { 
  Edit, 
  Save,
  X,
  ArrowLeft,
  Plus,
  Minus,
  ChevronUp,
  ChevronDown,
  Route,
  MapPin,
  Clock,
  User,
  Truck,
  Package,
  Navigation,
  Settings,
  Zap,
  AlertTriangle,
  CheckCircle,
  RotateCcw,
  Copy,
  Trash2,
  Eye,
  Search,
  Filter,
  Calendar,
  Timer,
  Star,
  Target,
  Activity,
  Gauge,
  Fuel,
  Battery,
  Thermometer,
  RefreshCw,
  Download,
  Upload,
  Share,
  Flag,
  Info,
  Bell,
  Phone,
  MessageSquare,
  Mail,
  ExternalLink
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

interface RouteEditFlowProps {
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

interface EditableRouteStop {
  id: string;
  sequence: number;
  address: string;
  coordinates: { lat: number; lng: number };
  type: 'pickup' | 'delivery' | 'checkpoint';
  status: 'pending' | 'in-progress' | 'completed' | 'skipped';
  estimatedArrival: string;
  estimatedDeparture: string;
  packages: number;
  merchantName?: string;
  merchantPhone?: string;
  instructions?: string;
  timeWindow: { start: string; end: string };
  priority: 'low' | 'medium' | 'high';
  difficulty: 'easy' | 'medium' | 'hard';
  notes?: string;
  isEdited?: boolean;
  isNew?: boolean;
}

interface RouteSettings {
  optimization: 'time' | 'distance' | 'fuel' | 'custom';
  avoidTolls: boolean;
  avoidHighways: boolean;
  allowUTurns: boolean;
  maxDrivingTime: number;
  restBreakInterval: number;
  weightLimit: number;
  heightLimit: number;
  serviceTimeDefault: number;
  bufferTime: number;
}

const mockEditableStops: EditableRouteStop[] = [
  {
    id: "stop-1",
    sequence: 1,
    address: "Warehouse - Loading Bay 3",
    coordinates: { lat: 40.7505, lng: -73.9934 },
    type: "pickup",
    status: "completed",
    estimatedArrival: "08:00",
    estimatedDeparture: "08:30",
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
    estimatedDeparture: "09:30",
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
  }
];

const mockRouteSettings: RouteSettings = {
  optimization: 'time',
  avoidTolls: false,
  avoidHighways: false,
  allowUTurns: true,
  maxDrivingTime: 10,
  restBreakInterval: 4,
  weightLimit: 10000,
  heightLimit: 13,
  serviceTimeDefault: 15,
  bufferTime: 10
};

export function RouteEditFlow({ onBack, onClose, currentRole, routeId, routeData }: RouteEditFlowProps) {
  const [activeTab, setActiveTab] = useState("details");
  const [routeStops, setRouteStops] = useState<EditableRouteStop[]>(mockEditableStops);
  const [routeSettings, setRouteSettings] = useState<RouteSettings>(mockRouteSettings);
  const [editingStop, setEditingStop] = useState<EditableRouteStop | null>(null);
  const [showStopDialog, setShowStopDialog] = useState(false);
  const [showOptimizeDialog, setShowOptimizeDialog] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isDragMode, setIsDragMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Route basic details
  const [routeName, setRouteName] = useState(routeData?.name || "");
  const [routePriority, setRoutePriority] = useState(routeData?.priority || "medium");
  const [routeDriver, setRouteDriver] = useState(routeData?.driver || "");
  const [routeVehicle, setRouteVehicle] = useState(routeData?.assignedVehicle || "");
  const [routeStartTime, setRouteStartTime] = useState(routeData?.startTime || "");
  const [routeEndTime, setRouteEndTime] = useState(routeData?.endTime || "");

  // New stop form
  const [newStop, setNewStop] = useState<{
    address: string;
    type: 'pickup' | 'delivery' | 'checkpoint';
    packages: number;
    merchantName: string;
    merchantPhone: string;
    instructions: string;
    timeWindowStart: string;
    timeWindowEnd: string;
    priority: 'low' | 'medium' | 'high';
    difficulty: 'easy' | 'medium' | 'hard';
    notes: string;
  }>({
    address: '',
    type: 'delivery',
    packages: 1,
    merchantName: '',
    merchantPhone: '',
    instructions: '',
    timeWindowStart: '',
    timeWindowEnd: '',
    priority: 'medium',
    difficulty: 'easy',
    notes: ''
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleSaveRoute = async () => {
    console.log('Saving route:', {
      name: routeName,
      priority: routePriority,
      driver: routeDriver,
      vehicle: routeVehicle,
      startTime: routeStartTime,
      endTime: routeEndTime,
      stops: routeStops,
      settings: routeSettings
    });
    
    setHasUnsavedChanges(false);
    setShowSaveDialog(false);
  };

  const handleOptimizeRoute = async () => {
    setIsOptimizing(true);
    
    // Simulate route optimization
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock optimization results
    const optimizedStops = [...routeStops].map((stop, index) => ({
      ...stop,
      sequence: index + 1,
      isEdited: true
    }));
    
    setRouteStops(optimizedStops);
    setHasUnsavedChanges(true);
    setIsOptimizing(false);
    setShowOptimizeDialog(false);
  };

  const handleAddStop = () => {
    const newStopData: EditableRouteStop = {
      id: `stop-${Date.now()}`,
      sequence: routeStops.length + 1,
      address: newStop.address,
      coordinates: { lat: 40.7589, lng: -73.9851 }, // Mock coordinates
      type: newStop.type,
      status: 'pending',
      estimatedArrival: '',
      estimatedDeparture: '',
      packages: newStop.packages,
      merchantName: newStop.merchantName || undefined,
      merchantPhone: newStop.merchantPhone || undefined,
      instructions: newStop.instructions || undefined,
      timeWindow: { 
        start: newStop.timeWindowStart, 
        end: newStop.timeWindowEnd 
      },
      priority: newStop.priority,
      difficulty: newStop.difficulty,
      notes: newStop.notes || undefined,
      isNew: true
    };

    setRouteStops([...routeStops, newStopData]);
    setHasUnsavedChanges(true);
    setShowStopDialog(false);
    
    // Reset form
    setNewStop({
      address: '',
      type: 'delivery',
      packages: 1,
      merchantName: '',
      merchantPhone: '',
      instructions: '',
      timeWindowStart: '',
      timeWindowEnd: '',
      priority: 'medium',
      difficulty: 'easy',
      notes: ''
    });
  };

  const handleEditStop = (stop: EditableRouteStop) => {
    setEditingStop(stop);
    setShowStopDialog(true);
  };

  const handleDeleteStop = (stopId: string) => {
    const updatedStops = routeStops
      .filter(stop => stop.id !== stopId)
      .map((stop, index) => ({
        ...stop,
        sequence: index + 1,
        isEdited: true
      }));
    
    setRouteStops(updatedStops);
    setHasUnsavedChanges(true);
  };

  const handleMoveStop = (stopId: string, direction: 'up' | 'down') => {
    const currentIndex = routeStops.findIndex(stop => stop.id === stopId);
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (newIndex < 0 || newIndex >= routeStops.length) return;
    
    const updatedStops = [...routeStops];
    [updatedStops[currentIndex], updatedStops[newIndex]] = 
    [updatedStops[newIndex], updatedStops[currentIndex]];
    
    // Update sequences
    updatedStops.forEach((stop, index) => {
      stop.sequence = index + 1;
      stop.isEdited = true;
    });
    
    setRouteStops(updatedStops);
    setHasUnsavedChanges(true);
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pickup': return Package;
      case 'delivery': return MapPin;
      case 'checkpoint': return Target;
      default: return MapPin;
    }
  };

  const renderRouteDetails = () => (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            Route Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Route Name</Label>
              <Input 
                value={routeName}
                onChange={(e) => {
                  setRouteName(e.target.value);
                  setHasUnsavedChanges(true);
                }}
                placeholder="Enter route name..."
              />
            </div>
            <div>
              <Label>Priority</Label>
              <Select 
                value={routePriority} 
                onValueChange={(value) => {
                  setRoutePriority(value);
                  setHasUnsavedChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Assigned Driver</Label>
              <Select 
                value={routeDriver} 
                onValueChange={(value) => {
                  setRouteDriver(value);
                  setHasUnsavedChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mike Johnson">Mike Johnson</SelectItem>
                  <SelectItem value="Sarah Wilson">Sarah Wilson</SelectItem>
                  <SelectItem value="Alex Rodriguez">Alex Rodriguez</SelectItem>
                  <SelectItem value="Jessica Chen">Jessica Chen</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Assigned Vehicle</Label>
              <Select 
                value={routeVehicle} 
                onValueChange={(value) => {
                  setRouteVehicle(value);
                  setHasUnsavedChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="VAN-101">VAN-101</SelectItem>
                  <SelectItem value="VAN-103">VAN-103</SelectItem>
                  <SelectItem value="TRK-205">TRK-205</SelectItem>
                  <SelectItem value="TRK-301">TRK-301</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Start Time</Label>
              <Input 
                type="time"
                value={routeStartTime}
                onChange={(e) => {
                  setRouteStartTime(e.target.value);
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
            <div>
              <Label>End Time</Label>
              <Input 
                type="time"
                value={routeEndTime}
                onChange={(e) => {
                  setRouteEndTime(e.target.value);
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStopsEditor = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Route Stops</h3>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsDragMode(!isDragMode)}
          >
            {isDragMode ? 'Exit Reorder' : 'Reorder Stops'}
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowOptimizeDialog(true)}
          >
            <Zap className="w-4 h-4 mr-1" />
            Optimize
          </Button>
          <Button 
            size="sm"
            onClick={() => setShowStopDialog(true)}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Stop
          </Button>
        </div>
      </div>

      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={routeStops.length === 0}
        emptyState={{
          title: "No stops in this route",
          icon: MapPin
        }}
      >
        <div className="space-y-3">
          {routeStops.map((stop, index) => {
          const TypeIcon = getTypeIcon(stop.type);
          const isLast = index === routeStops.length - 1;

          return (
            <Card 
              key={stop.id} 
              className={`transition-all duration-200 ${
                stop.isEdited ? 'border-blue-300 bg-transparent dark:bg-blue-950/20' :
                stop.isNew ? 'border-green-300 bg-transparent dark:bg-green-950/20' :
                'hover:shadow-md'
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Stop Number & Controls */}
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                      <TypeIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-xs font-medium mt-1">#{stop.sequence}</div>
                    
                    {isDragMode && (
                      <div className="flex flex-col gap-1 mt-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          disabled={index === 0}
                          onClick={() => handleMoveStop(stop.id, 'up')}
                        >
                          <ChevronUp className="w-3 h-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          disabled={isLast}
                          onClick={() => handleMoveStop(stop.id, 'down')}
                        >
                          <ChevronDown className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                    
                    {!isLast && (
                      <div className="w-px h-16 bg-gray-200 mt-2" />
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
                      {stop.isEdited && (
                        <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                          MODIFIED
                        </Badge>
                      )}
                      {stop.isNew && (
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                          NEW
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-muted-foreground">
                      <div>
                        <span className="font-medium">Type:</span> {stop.type}
                      </div>
                      <div>
                        <span className="font-medium">Packages:</span> {stop.packages}
                      </div>
                      <div>
                        <span className="font-medium">ETA:</span> {stop.estimatedArrival || 'TBD'}
                      </div>
                      <div>
                        <span className="font-medium">Window:</span> {stop.timeWindow.start} - {stop.timeWindow.end}
                      </div>
                    </div>

                    {stop.merchantName && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Merchant: {stop.merchantName}
                      </p>
                    )}

                    {stop.instructions && (
                      <div className="mt-2 p-2 bg-muted rounded text-xs text-muted-foreground">
                        <span className="font-medium">Instructions:</span> {stop.instructions}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-1">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleEditStop(stop)}
                    >
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDeleteStop(stop.id)}
                      disabled={stop.status === 'completed'}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
          })}
        </div>
      </AsyncDataContainer>
    </div>
  );

  const renderRouteSettings = () => (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-600" />
            Route Optimization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Optimization Priority</Label>
            <Select
              value={routeSettings.optimization}
              onValueChange={(value: 'time' | 'distance' | 'fuel' | 'custom') => {
                setRouteSettings(prev => ({ ...prev, optimization: value }));
                setHasUnsavedChanges(true);
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="time">Minimize Time</SelectItem>
                <SelectItem value="distance">Minimize Distance</SelectItem>
                <SelectItem value="fuel">Minimize Fuel</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="avoid-tolls"
                checked={routeSettings.avoidTolls}
                onCheckedChange={(checked) => {
                  setRouteSettings(prev => ({ ...prev, avoidTolls: !!checked }));
                  setHasUnsavedChanges(true);
                }}
              />
              <Label htmlFor="avoid-tolls">Avoid Tolls</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="avoid-highways"
                checked={routeSettings.avoidHighways}
                onCheckedChange={(checked) => {
                  setRouteSettings(prev => ({ ...prev, avoidHighways: !!checked }));
                  setHasUnsavedChanges(true);
                }}
              />
              <Label htmlFor="avoid-highways">Avoid Highways</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="allow-uturns"
                checked={routeSettings.allowUTurns}
                onCheckedChange={(checked) => {
                  setRouteSettings(prev => ({ ...prev, allowUTurns: !!checked }));
                  setHasUnsavedChanges(true);
                }}
              />
              <Label htmlFor="allow-uturns">Allow U-Turns</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-orange-600" />
            Timing Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Max Driving Time (hours)</Label>
              <Input 
                type="number"
                value={routeSettings.maxDrivingTime}
                onChange={(e) => {
                  setRouteSettings(prev => ({ ...prev, maxDrivingTime: parseInt(e.target.value) }));
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Rest Break Interval (hours)</Label>
              <Input 
                type="number"
                value={routeSettings.restBreakInterval}
                onChange={(e) => {
                  setRouteSettings(prev => ({ ...prev, restBreakInterval: parseInt(e.target.value) }));
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Default Service Time (minutes)</Label>
              <Input 
                type="number"
                value={routeSettings.serviceTimeDefault}
                onChange={(e) => {
                  setRouteSettings(prev => ({ ...prev, serviceTimeDefault: parseInt(e.target.value) }));
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Buffer Time (minutes)</Label>
              <Input 
                type="number"
                value={routeSettings.bufferTime}
                onChange={(e) => {
                  setRouteSettings(prev => ({ ...prev, bufferTime: parseInt(e.target.value) }));
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-green-600" />
            Vehicle Constraints
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Weight Limit (lbs)</Label>
              <Input 
                type="number"
                value={routeSettings.weightLimit}
                onChange={(e) => {
                  setRouteSettings(prev => ({ ...prev, weightLimit: parseInt(e.target.value) }));
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
            <div>
              <Label>Height Limit (feet)</Label>
              <Input 
                type="number"
                value={routeSettings.heightLimit}
                onChange={(e) => {
                  setRouteSettings(prev => ({ ...prev, heightLimit: parseInt(e.target.value) }));
                  setHasUnsavedChanges(true);
                }}
              />
            </div>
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
              <h2 className="font-semibold text-foreground">Edit Route</h2>
              <p className="text-sm text-muted-foreground">
                Modify route details, stops, and settings
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {hasUnsavedChanges && (
              <Alert className="p-2 border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800 dark:text-yellow-400 text-xs">
                  Unsaved changes
                </AlertDescription>
              </Alert>
            )}
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowOptimizeDialog(true)}
              disabled={isOptimizing}
            >
              <Zap className={`w-4 h-4 mr-1 ${isOptimizing ? 'animate-spin' : ''}`} />
              Optimize
            </Button>
            <Button 
              size="sm"
              onClick={() => setShowSaveDialog(true)}
              disabled={!hasUnsavedChanges}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
            >
              <Save className="w-4 h-4 mr-1" />
              Save Changes
            </Button>
          </div>
        </div>
        
        {routeData && (
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Route className="w-3 h-3" />
              <span>{routeData.name}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="w-3 h-3" />
              <span>{routeDriver}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Truck className="w-3 h-3" />
              <span>{routeVehicle}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{routeStops.length} stops</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Route Details</TabsTrigger>
              <TabsTrigger value="stops">Stops Editor</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="details" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderRouteDetails()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="stops" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderStopsEditor()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="settings" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderRouteSettings()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Add/Edit Stop Dialog */}
      <Dialog open={showStopDialog} onOpenChange={setShowStopDialog}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingStop ? 'Edit Stop' : 'Add New Stop'}
            </DialogTitle>
            <DialogDescription>
              {editingStop ? 'Modify stop details' : 'Add a new stop to the route'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Address</Label>
              <Input 
                value={newStop.address}
                onChange={(e) => setNewStop(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Enter stop address..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Stop Type</Label>
                <Select
                  value={newStop.type}
                  onValueChange={(value: 'pickup' | 'delivery' | 'checkpoint') => setNewStop(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pickup">Pickup</SelectItem>
                    <SelectItem value="delivery">Delivery</SelectItem>
                    <SelectItem value="checkpoint">Checkpoint</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Package Count</Label>
                <Input 
                  type="number"
                  value={newStop.packages}
                  onChange={(e) => setNewStop(prev => ({ ...prev, packages: parseInt(e.target.value) }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Merchant Name</Label>
                <Input 
                  value={newStop.merchantName}
                  onChange={(e) => setNewStop(prev => ({ ...prev, merchantName: e.target.value }))}
                  placeholder="Merchant name..."
                />
              </div>
              <div>
                <Label>Merchant Phone</Label>
                <Input 
                  value={newStop.merchantPhone}
                  onChange={(e) => setNewStop(prev => ({ ...prev, merchantPhone: e.target.value }))}
                  placeholder="Phone number..."
                />
              </div>
            </div>

            <div>
              <Label>Delivery Instructions</Label>
              <Textarea 
                value={newStop.instructions}
                onChange={(e) => setNewStop(prev => ({ ...prev, instructions: e.target.value }))}
                placeholder="Special delivery instructions..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Time Window Start</Label>
                <Input 
                  type="time"
                  value={newStop.timeWindowStart}
                  onChange={(e) => setNewStop(prev => ({ ...prev, timeWindowStart: e.target.value }))}
                />
              </div>
              <div>
                <Label>Time Window End</Label>
                <Input 
                  type="time"
                  value={newStop.timeWindowEnd}
                  onChange={(e) => setNewStop(prev => ({ ...prev, timeWindowEnd: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Priority</Label>
                <Select
                  value={newStop.priority}
                  onValueChange={(value: 'low' | 'medium' | 'high') => setNewStop(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Difficulty</Label>
                <Select
                  value={newStop.difficulty}
                  onValueChange={(value: 'easy' | 'medium' | 'hard') => setNewStop(prev => ({ ...prev, difficulty: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Notes</Label>
              <Textarea 
                value={newStop.notes}
                onChange={(e) => setNewStop(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional notes..."
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleAddStop} className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                {editingStop ? 'Update Stop' : 'Add Stop'}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowStopDialog(false);
                  setEditingStop(null);
                }}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Optimize Route Dialog */}
      <Dialog open={showOptimizeDialog} onOpenChange={setShowOptimizeDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Optimize Route</DialogTitle>
            <DialogDescription>
              Automatically optimize the route for better efficiency
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Alert className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
              <Zap className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800 dark:text-blue-400">
                This will reorder stops and adjust timing for optimal efficiency based on your settings.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Optimization Type</span>
                <Badge className="bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400">
                  {routeSettings.optimization.toUpperCase()}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Current Stops</span>
                <span className="font-medium">{routeStops.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Estimated Improvement</span>
                <span className="font-medium text-green-600">15-25%</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                onClick={handleOptimizeRoute} 
                className="flex-1"
                disabled={isOptimizing}
              >
                {isOptimizing ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Optimize Route
                  </>
                )}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowOptimizeDialog(false)}
                disabled={isOptimizing}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Save Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Save Route Changes</DialogTitle>
            <DialogDescription>
              Confirm saving all changes to the route
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Changes Summary:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Route details updated</li>
                <li>• {routeStops.filter(s => s.isEdited).length} stops modified</li>
                <li>• {routeStops.filter(s => s.isNew).length} new stops added</li>
                <li>• Route settings configured</li>
              </ul>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSaveRoute} className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Save All Changes
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowSaveDialog(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
