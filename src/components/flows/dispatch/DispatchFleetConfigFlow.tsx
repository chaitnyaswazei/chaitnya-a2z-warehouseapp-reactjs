import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Switch } from "../../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Settings, 
  Truck, 
  Wrench, 
  Gauge, 
  MapPin, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Activity,
  Battery,
  Fuel,
  Route,
  User,
  Calendar,
  X,
  Save,
  RefreshCw,
  Download,
  Globe
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

interface DispatchFleetConfigFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function DispatchFleetConfigFlow({ onBack, onClose, currentRole }: DispatchFleetConfigFlowProps) {
  const [activeTab, setActiveTab] = useState("vehicles");
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [configChanges, setConfigChanges] = useState<any>({});

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const vehicles = [
    {
      id: "VAN-101",
      type: "Van",
      model: "Ford Transit",
      year: 2022,
      status: "active",
      location: "Warehouse A",
      capacity: "500 lbs",
      fuel: 85,
      mileage: 45230,
      lastMaintenance: "2024-01-10",
      nextMaintenance: "2024-02-10",
      driver: "Mike Johnson",
      route: "Downtown",
      health: 95,
      issues: []
    },
    {
      id: "TRK-205",
      type: "Truck",
      model: "Isuzu NPR",
      year: 2021,
      status: "maintenance",
      location: "Service Center",
      capacity: "1200 lbs",
      fuel: 60,
      mileage: 78450,
      lastMaintenance: "2024-01-15",
      nextMaintenance: "2024-01-20",
      driver: null,
      route: null,
      health: 75,
      issues: ["Brake pads", "Oil change"]
    },
    {
      id: "VAN-102",
      type: "Van",
      model: "Mercedes Sprinter",
      year: 2023,
      status: "active",
      location: "Route B",
      capacity: "750 lbs",
      fuel: 72,
      mileage: 12890,
      lastMaintenance: "2024-01-05",
      nextMaintenance: "2024-02-05",
      driver: "Sarah Wilson",
      route: "Business District",
      health: 98,
      issues: []
    }
  ];

  const systemConfig = {
    routeOptimization: {
      enabled: true,
      algorithm: "genetic",
      maxStops: 15,
      timeWindow: 30,
      trafficConsideration: true
    },
    maintenance: {
      autoScheduling: true,
      reminderDays: 7,
      preventiveMaintenance: true,
      maintenanceInterval: 30
    },
    tracking: {
      gpsEnabled: true,
      updateInterval: 30,
      geofencing: true,
      speedMonitoring: true
    },
    notifications: {
      emailAlerts: true,
      smsAlerts: false,
      pushNotifications: true,
      deliveryUpdates: true
    }
  };

  const handleSaveConfig = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    alert("Configuration saved successfully!");
  };

  const handleVehicleAction = (vehicleId: string, action: string) => {
    alert(`${action} applied to vehicle ${vehicleId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "maintenance": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "offline": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "idle": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 90) return "text-green-600";
    if (health >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const renderVehicleManagement = () => (
    <div className="space-y-6">
      {/* Vehicle Fleet Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5" />
            Fleet Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{vehicles.filter(v => v.status === "active").length}</div>
              <div className="text-sm text-muted-foreground">Active Vehicles</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-yellow-950/20 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{vehicles.filter(v => v.status === "maintenance").length}</div>
              <div className="text-sm text-muted-foreground">In Maintenance</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {Math.round(vehicles.reduce((sum, v) => sum + v.health, 0) / vehicles.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Avg Health</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(vehicles.reduce((sum, v) => sum + v.fuel, 0) / vehicles.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Avg Fuel</div>
            </div>
          </div>

          <AsyncDataContainer
            isLoading={isLoading}
            data={vehicles}
            loadingMessage="Loading fleet vehicles..."
            emptyMessage="No vehicles available"
            icon={Truck}
          >
            <div className="space-y-4">
              {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <Truck className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-foreground">{vehicle.id}</h4>
                        <Badge className={getStatusColor(vehicle.status)}>
                          {vehicle.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{vehicle.model} ({vehicle.year})</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {vehicle.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {vehicle.driver || "Unassigned"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Route className="w-3 h-3" />
                          {vehicle.route || "No route"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className={`text-lg font-semibold ${getHealthColor(vehicle.health)}`}>
                        {vehicle.health}%
                      </div>
                      <div className="text-xs text-muted-foreground">Health</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-blue-600">
                        {vehicle.fuel}%
                      </div>
                      <div className="text-xs text-muted-foreground">Fuel</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-purple-600">
                        {vehicle.mileage.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">Miles</div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleVehicleAction(vehicle.id, "Diagnostics")}
                      >
                        <Activity className="w-4 h-4 mr-1" />
                        Diagnostics
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleVehicleAction(vehicle.id, "Maintenance")}
                      >
                        <Wrench className="w-4 h-4 mr-1" />
                        Maintenance
                      </Button>
                    </div>
                  </div>
                </div>
                {vehicle.issues.length > 0 && (
                  <div className="mt-3 p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Issues:</span>
                      <span className="text-sm text-yellow-700">{vehicle.issues.join(", ")}</span>
                    </div>
                  </div>
                )}
              </div>
              ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      {/* Route Optimization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="w-5 h-5" />
            Route Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Enable Route Optimization</Label>
                <p className="text-sm text-muted-foreground">Automatically optimize delivery routes for efficiency</p>
              </div>
              <Switch 
                checked={systemConfig.routeOptimization.enabled}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  routeOptimization: { ...prev.routeOptimization, enabled: checked }
                }))}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Algorithm</Label>
                <Select value={systemConfig.routeOptimization.algorithm}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="genetic">Genetic Algorithm</SelectItem>
                    <SelectItem value="nearest">Nearest Neighbor</SelectItem>
                    <SelectItem value="simulated">Simulated Annealing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Max Stops per Route</Label>
                <Input 
                  type="number" 
                  value={systemConfig.routeOptimization.maxStops}
                  onChange={(e) => setConfigChanges(prev => ({
                    ...prev,
                    routeOptimization: { ...prev.routeOptimization, maxStops: parseInt(e.target.value) }
                  }))}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Traffic Consideration</Label>
                <p className="text-sm text-muted-foreground">Factor in real-time traffic data</p>
              </div>
              <Switch 
                checked={systemConfig.routeOptimization.trafficConsideration}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  routeOptimization: { ...prev.routeOptimization, trafficConsideration: checked }
                }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Maintenance Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5" />
            Maintenance Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Auto-schedule Maintenance</Label>
                <p className="text-sm text-muted-foreground">Automatically schedule maintenance based on usage</p>
              </div>
              <Switch 
                checked={systemConfig.maintenance.autoScheduling}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  maintenance: { ...prev.maintenance, autoScheduling: checked }
                }))}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Reminder Days</Label>
                <Input 
                  type="number" 
                  value={systemConfig.maintenance.reminderDays}
                  onChange={(e) => setConfigChanges(prev => ({
                    ...prev,
                    maintenance: { ...prev.maintenance, reminderDays: parseInt(e.target.value) }
                  }))}
                />
              </div>
              <div>
                <Label>Maintenance Interval (days)</Label>
                <Input 
                  type="number" 
                  value={systemConfig.maintenance.maintenanceInterval}
                  onChange={(e) => setConfigChanges(prev => ({
                    ...prev,
                    maintenance: { ...prev.maintenance, maintenanceInterval: parseInt(e.target.value) }
                  }))}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Preventive Maintenance</Label>
                <p className="text-sm text-muted-foreground">Schedule maintenance before issues occur</p>
              </div>
              <Switch 
                checked={systemConfig.maintenance.preventiveMaintenance}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  maintenance: { ...prev.maintenance, preventiveMaintenance: checked }
                }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tracking Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Vehicle Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>GPS Tracking</Label>
                <p className="text-sm text-muted-foreground">Enable real-time GPS tracking</p>
              </div>
              <Switch 
                checked={systemConfig.tracking.gpsEnabled}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  tracking: { ...prev.tracking, gpsEnabled: checked }
                }))}
              />
            </div>
            
            <div>
              <Label>Update Interval (seconds)</Label>
              <Select value={systemConfig.tracking.updateInterval.toString()}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 seconds</SelectItem>
                  <SelectItem value="30">30 seconds</SelectItem>
                  <SelectItem value="60">1 minute</SelectItem>
                  <SelectItem value="300">5 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Geofencing</Label>
                <p className="text-sm text-muted-foreground">Alert when vehicles enter/exit zones</p>
              </div>
              <Switch 
                checked={systemConfig.tracking.geofencing}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  tracking: { ...prev.tracking, geofencing: checked }
                }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Speed Monitoring</Label>
                <p className="text-sm text-muted-foreground">Monitor vehicle speed and alerts</p>
              </div>
              <Switch 
                checked={systemConfig.tracking.speedMonitoring}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  tracking: { ...prev.tracking, speedMonitoring: checked }
                }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Notification Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Alerts</Label>
                <p className="text-sm text-muted-foreground">Send notifications via email</p>
              </div>
              <Switch 
                checked={systemConfig.notifications.emailAlerts}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, emailAlerts: checked }
                }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>SMS Alerts</Label>
                <p className="text-sm text-muted-foreground">Send notifications via SMS</p>
              </div>
              <Switch 
                checked={systemConfig.notifications.smsAlerts}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, smsAlerts: checked }
                }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">Send app push notifications</p>
              </div>
              <Switch 
                checked={systemConfig.notifications.pushNotifications}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, pushNotifications: checked }
                }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Delivery Updates</Label>
                <p className="text-sm text-muted-foreground">Notify merchants of delivery status</p>
              </div>
              <Switch 
                checked={systemConfig.notifications.deliveryUpdates}
                onCheckedChange={(checked) => setConfigChanges(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, deliveryUpdates: checked }
                }))}
              />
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
              <h2 className="text-xl font-semibold text-foreground">Fleet Configuration</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Manage vehicles, system settings, and fleet operations
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="vehicles" className="mt-0">
                {renderVehicleManagement()}
              </TabsContent>
              <TabsContent value="settings" className="mt-0">
                {renderSystemSettings()}
              </TabsContent>
              <TabsContent value="notifications" className="mt-0">
                {renderNotifications()}
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t bg-card px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleString()}
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Config
            </Button>
            <Button 
              onClick={handleSaveConfig}
              disabled={isLoading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Configuration
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
