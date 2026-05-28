import { useState, useEffect } from "react";
import {
  Navigation,
  ArrowLeft,
  MapPin,
  Clock,
  Route,
  Target,
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Compass,
  Eye,
  Share,
  Map,
  TrendingUp,
  Timer,
  Footprints,
  Camera,
  Phone,
  MessageSquare,
  Zap,
  Package,
  Star,
  Info,
  Settings,
  Volume2,
  VolumeX,
  Bookmark,
  RefreshCw,
  Activity,
  Waypoints
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Progress } from "../../ui/progress";
import { Separator } from "../../ui/separator";
import { Switch } from "../../ui/switch";
import { Alert, AlertDescription } from "../../ui/alert";
import { UserRole } from "../../../App";

interface SelectedItem {
  name: string;
  location: string;
  sku: string;
  quantity: number;
  status: string;
  zone?: string;
  aisle?: string;
  shelf?: string;
  bin?: string;
}

interface LocateItemNavigationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: SelectedItem | null;
}

interface NavigationStep {
  id: string;
  instruction: string;
  direction: 'straight' | 'left' | 'right' | 'up' | 'down';
  distance: string;
  landmark?: string;
  completed: boolean;
  estimatedTime: string;
  priority: 'medium' | 'important' | 'critical';
}

interface NavigationData {
  totalDistance: string;
  estimatedTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
  routeType: 'shortest' | 'fastest' | 'easiest';
  steps: NavigationStep[];
  currentStep: number;
  isActive: boolean;
  isPaused: boolean;
  waypointsCompleted: number;
}

export function LocateItemNavigationFlow({ onBack, onClose, currentRole, selectedItem }: LocateItemNavigationFlowProps) {
  const [navigationState, setNavigationState] = useState<NavigationData>({
    totalDistance: "89m",
    estimatedTime: "2m 30s",
    difficulty: "easy",
    routeType: "shortest",
    currentStep: 0,
    isActive: false,
    isPaused: false,
    waypointsCompleted: 0,
    steps: [
      {
        id: "1",
        instruction: "Head straight from current location toward Zone A",
        direction: "straight",
        distance: "18m",
        landmark: "Pass the receiving dock on your left",
        completed: false,
        estimatedTime: "25s",
        priority: "medium"
      },
      {
        id: "2",
        instruction: "Turn right at the Zone A entrance",
        direction: "right",
        distance: "12m",
        landmark: "Look for the large Zone A sign",
        completed: false,
        estimatedTime: "15s",
        priority: "medium"
      },
      {
        id: "3",
        instruction: "Walk straight down Aisle 1",
        direction: "straight",
        distance: "35m",
        landmark: "Electronics section on both sides",
        completed: false,
        estimatedTime: "40s",
        priority: "medium"
      },
      {
        id: "4",
        instruction: "Find Shelf B (third shelf from entrance)",
        direction: "right",
        distance: "8m",
        landmark: "Blue shelf markers clearly visible",
        completed: false,
        estimatedTime: "20s",
        priority: "medium"
      },
      {
        id: "5",
        instruction: "Locate Bin 15 on Shelf B",
        direction: "straight",
        distance: "16m",
        landmark: "Red numbered bin labels",
        completed: false,
        estimatedTime: "30s",
        priority: "high"
      }
    ]
  });

  const [preferences, setPreferences] = useState({
    voiceGuidance: true,
    vibrationAlerts: true,
    autoProgress: false,
    showLandmarks: true,
    stepByStep: true
  });

  const [elapsedTime, setElapsedTime] = useState(0);
  const [showDetailedMap, setShowDetailedMap] = useState(false);
  const [currentLocation, setCurrentLocation] = useState("Warehouse Entry");
  const [batteryLevel, setBatteryLevel] = useState(85);

  // Timer for elapsed time
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (navigationState.isActive && !navigationState.isPaused) {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [navigationState.isActive, navigationState.isPaused]);

  // Simulate battery drain during navigation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (navigationState.isActive) {
      interval = setInterval(() => {
        setBatteryLevel(prev => Math.max(0, prev - 0.1));
      }, 30000); // Drain 0.1% every 30 seconds
    }
    return () => clearInterval(interval);
  }, [navigationState.isActive]);

  const handleStartNavigation = () => {
    setNavigationState(prev => ({
      ...prev,
      isActive: true,
      isPaused: false
    }));
    setCurrentLocation("Navigation Started");
  };

  const handlePauseNavigation = () => {
    setNavigationState(prev => ({
      ...prev,
      isPaused: !prev.isPaused
    }));
  };

  const handleNextStep = () => {
    setNavigationState(prev => {
      const newSteps = [...prev.steps];
      if (prev.currentStep < newSteps.length) {
        newSteps[prev.currentStep].completed = true;
      }
      
      const nextStep = prev.currentStep + 1;
      const isCompleted = nextStep >= newSteps.length;
      
      return {
        ...prev,
        steps: newSteps,
        currentStep: isCompleted ? prev.currentStep : nextStep,
        isActive: !isCompleted,
        waypointsCompleted: prev.waypointsCompleted + 1
      };
    });

    // Update current location based on step
    const stepLocations = [
      "Near Receiving Dock",
      "Zone A Entrance", 
      "Aisle 1 - Electronics Section",
      "Shelf B Area",
      "Bin 15 - Destination Reached"
    ];
    
    if (navigationState.currentStep < stepLocations.length) {
      setCurrentLocation(stepLocations[navigationState.currentStep]);
    }
  };

  const handleResetNavigation = () => {
    setNavigationState(prev => ({
      ...prev,
      currentStep: 0,
      isActive: false,
      isPaused: false,
      waypointsCompleted: 0,
      steps: prev.steps.map(step => ({ ...step, completed: false }))
    }));
    setElapsedTime(0);
    setCurrentLocation("Warehouse Entry");
  };

  const handleReportIssue = () => {
    // This would typically open an issue reporting dialog
    console.log("Reporting navigation issue...");
  };

  const getDirectionIcon = (direction: string) => {
    switch (direction) {
      case 'left': return '←';
      case 'right': return '→';
      case 'straight': return '↑';
      case 'up': return '⬆';
      case 'down': return '⬇';
      default: return '•';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-transparent dark:bg-red-950/30';
      case 'important': return 'text-orange-600 bg-transparent dark:bg-orange-950/30';
      case 'normal': return 'text-blue-600 bg-transparent dark:bg-blue-950/30';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentProgress = () => {
    const completedSteps = navigationState.steps.filter(step => step.completed).length;
    return (completedSteps / navigationState.steps.length) * 100;
  };

  const isNavigationComplete = navigationState.currentStep >= navigationState.steps.length;

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Navigation className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Navigate to Location</h1>
                <p className="text-sm text-muted-foreground">
                  {selectedItem?.name} • {selectedItem?.location}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-xs">
              Current: {currentLocation}
            </Badge>
            {navigationState.isActive && (
              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                <div className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />
                Navigation Active
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <Card className="border border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Distance</p>
                      <p className="text-xl font-bold text-foreground">{navigationState.totalDistance}</p>
                    </div>
                    <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                      <Route className="w-4 h-4 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Est. Time</p>
                      <p className="text-xl font-bold text-foreground">{navigationState.estimatedTime}</p>
                    </div>
                    <div className="w-8 h-8 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Elapsed</p>
                      <p className="text-xl font-bold text-foreground">{formatTime(elapsedTime)}</p>
                    </div>
                    <div className="w-8 h-8 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                      <Timer className="w-4 h-4 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Waypoints</p>
                      <p className="text-xl font-bold text-foreground">{navigationState.waypointsCompleted}/{navigationState.steps.length}</p>
                    </div>
                    <div className="w-8 h-8 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                      <Waypoints className="w-4 h-4 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/60 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Battery</p>
                      <p className="text-xl font-bold text-foreground">{Math.round(batteryLevel)}%</p>
                    </div>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      batteryLevel > 20 ? 'bg-transparent dark:bg-green-950/30' : 'bg-transparent dark:bg-red-950/30'
                    }`}>
                      <Activity className={`w-4 h-4 ${
                        batteryLevel > 20 ? 'text-green-600' : 'text-red-600'
                      }`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Navigation Status */}
            {isNavigationComplete ? (
              <Alert className="border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <AlertDescription>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-green-800 dark:text-green-400">Navigation Complete!</p>
                      <p className="text-sm text-green-700">
                        You've arrived at {selectedItem?.location} in {formatTime(elapsedTime)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={handleResetNavigation}>
                        <RotateCcw className="w-4 h-4 mr-1" />
                        Reset
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Mark as Found
                      </Button>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-muted-foreground">Navigation Progress</span>
                    <span className="text-muted-foreground">{Math.round(getCurrentProgress())}% complete</span>
                  </div>
                  <Progress 
                    value={getCurrentProgress()} 
                    className="h-3 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                  />
                </div>

                {/* Current Step */}
                {navigationState.currentStep < navigationState.steps.length && (
                  <Card className="border-2 border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl">
                          {getDirectionIcon(navigationState.steps[navigationState.currentStep].direction)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-foreground">
                              Step {navigationState.currentStep + 1} of {navigationState.steps.length}
                            </h3>
                            <Badge className={`text-xs ${getPriorityColor(navigationState.steps[navigationState.currentStep].priority)}`}>
                              {navigationState.steps[navigationState.currentStep].priority}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-2">
                            {navigationState.steps[navigationState.currentStep].instruction}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Route className="w-4 h-4" />
                              {navigationState.steps[navigationState.currentStep].distance}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              ~{navigationState.steps[navigationState.currentStep].estimatedTime}
                            </span>
                            {navigationState.steps[navigationState.currentStep].landmark && preferences.showLandmarks && (
                              <span className="flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                {navigationState.steps[navigationState.currentStep].landmark}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* Navigation Controls */}
            <Card className="border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Compass className="w-4 h-4" />
                  Navigation Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  {!navigationState.isActive ? (
                    <Button
                      onClick={handleStartNavigation}
                      className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start Navigation
                    </Button>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        onClick={handlePauseNavigation}
                        className="flex-1"
                      >
                        {navigationState.isPaused ? (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Resume
                          </>
                        ) : (
                          <>
                            <Pause className="w-4 h-4 mr-2" />
                            Pause
                          </>
                        )}
                      </Button>
                      {!isNavigationComplete && (
                        <Button
                          onClick={handleNextStep}
                          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                          disabled={navigationState.isPaused}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Complete Step
                        </Button>
                      )}
                    </>
                  )}
                  <Button
                    variant="outline"
                    onClick={handleResetNavigation}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleReportIssue}>
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Report Issue
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowDetailedMap(!showDetailedMap)}>
                    <Map className="w-4 h-4 mr-2" />
                    {showDetailedMap ? 'Hide' : 'Show'} Map
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="w-4 h-4 mr-2" />
                    Share Location
                  </Button>
                </div>

                {/* Navigation Preferences */}
                <div className="space-y-3 pt-2 border-t">
                  <h4 className="font-medium text-muted-foreground">Navigation Preferences</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Voice Guidance</span>
                      </div>
                      <Switch
                        checked={preferences.voiceGuidance}
                        onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, voiceGuidance: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Vibration Alerts</span>
                      </div>
                      <Switch
                        checked={preferences.vibrationAlerts}
                        onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, vibrationAlerts: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Auto Progress</span>
                      </div>
                      <Switch
                        checked={preferences.autoProgress}
                        onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, autoProgress: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Show Landmarks</span>
                      </div>
                      <Switch
                        checked={preferences.showLandmarks}
                        onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, showLandmarks: checked }))}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Route Steps */}
            <Card className="border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Footprints className="w-4 h-4" />
                  Navigation Steps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {navigationState.steps.map((step, index) => (
                    <div key={step.id} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        step.completed 
                          ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' 
                          : index === navigationState.currentStep 
                          ? 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {step.completed ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className={`font-medium ${
                            step.completed 
                              ? 'text-green-700 line-through' 
                              : index === navigationState.currentStep 
                              ? 'text-blue-700' 
                              : 'text-muted-foreground'
                          }`}>
                            {step.instruction}
                          </p>
                          <Badge className={`text-xs ${getPriorityColor(step.priority)}`}>
                            {step.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{step.distance}</span>
                          <span>~{step.estimatedTime}</span>
                          {step.landmark && preferences.showLandmarks && (
                            <span className="italic">{step.landmark}</span>
                          )}
                        </div>
                      </div>
                      <div className="text-lg text-muted-foreground">
                        {getDirectionIcon(step.direction)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Destination Item Information */}
            <Card className="border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Destination Item Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Item Name</p>
                      <p className="text-foreground">{selectedItem?.name}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">SKU</p>
                      <p className="text-foreground font-mono">{selectedItem?.sku}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Quantity Available</p>
                      <p className="text-foreground">{selectedItem?.quantity} units</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Final Location</p>
                      <p className="text-foreground">{selectedItem?.location}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Zone Details</p>
                      <p className="text-foreground">
                        Zone {selectedItem?.zone}, Aisle {selectedItem?.aisle}, 
                        Shelf {selectedItem?.shelf}, Bin {selectedItem?.bin}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Status</p>
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                        {selectedItem?.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>

      {/* Footer Actions */}
      <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm p-4">
        <div className="flex items-center justify-between max-w-none mx-auto">
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Navigating to {selectedItem?.name}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Call Support
            </Button>
            <Button variant="outline" size="sm">
              <MessageSquare className="w-4 h-4 mr-2" />
              Request Help
            </Button>
            <Button variant="outline" onClick={onBack}>
              Back to Search
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={onClose}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Complete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
