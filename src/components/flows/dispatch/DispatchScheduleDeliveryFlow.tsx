import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Checkbox } from "../../ui/checkbox";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock, 
  User, 
  Calendar,
  Route,
  AlertCircle,
  CheckCircle,
  Plus,
  X,
  Search,
  Navigation,
  Phone,
  Settings
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

interface DispatchScheduleDeliveryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

type DeliveryStep = 'select-orders' | 'assign-driver' | 'route-planning' | 'schedule-confirmation' | 'dispatch-complete';

export function DispatchScheduleDeliveryFlow({ onBack, onClose, currentRole }: DispatchScheduleDeliveryFlowProps) {
  const [currentStep, setCurrentStep] = useState<DeliveryStep>('select-orders');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [selectedDriver, setSelectedDriver] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [routeOptimization, setRouteOptimization] = useState(true);
  const [isScheduling, setIsScheduling] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const pendingOrders = [
    {
      id: "ORD-104",
      merchant: "Green Valley Market",
      packages: 5,
      destination: "123 Main St, Downtown",
      priority: "high",
      weight: "25 lbs",
      estimatedDistance: "8.5 km",
      specialRequirements: "Fragile items"
    },
    {
      id: "ORD-105",
      merchant: "Tech Solutions Inc",
      packages: 12,
      destination: "456 Oak Ave, Business District",
      priority: "medium",
      weight: "45 lbs",
      estimatedDistance: "12.2 km",
      specialRequirements: "Heavy equipment"
    },
    {
      id: "ORD-106",
      merchant: "Coffee Corner",
      packages: 3,
      destination: "789 Pine St, Residential",
      priority: "low",
      weight: "15 lbs",
      estimatedDistance: "5.8 km",
      specialRequirements: "None"
    }
  ];

  const availableDrivers = [
    {
      id: "DRV-001",
      name: "Mike Johnson",
      status: "available",
      currentLocation: "Warehouse",
      rating: 4.8,
      completedDeliveries: 245,
      vehicle: "VAN-101",
      specializations: ["Fragile", "Heavy"]
    },
    {
      id: "DRV-002",
      name: "Sarah Wilson",
      status: "available",
      currentLocation: "Route A",
      rating: 4.9,
      completedDeliveries: 312,
      vehicle: "TRK-205",
      specializations: ["Electronics", "Bulk"]
    },
    {
      id: "DRV-003",
      name: "David Chen",
      status: "busy",
      currentLocation: "Downtown",
      rating: 4.7,
      completedDeliveries: 189,
      vehicle: "VAN-102",
      specializations: ["Express", "Residential"]
    }
  ];

  const availableVehicles = [
    {
      id: "VAN-101",
      type: "Van",
      capacity: "500 lbs",
      status: "available",
      fuelLevel: "85%",
      lastMaintenance: "2 days ago"
    },
    {
      id: "TRK-205",
      type: "Truck",
      capacity: "1200 lbs",
      status: "available",
      fuelLevel: "72%",
      lastMaintenance: "1 week ago"
    },
    {
      id: "VAN-102",
      type: "Van",
      capacity: "500 lbs",
      status: "in-use",
      fuelLevel: "60%",
      lastMaintenance: "5 days ago"
    }
  ];

  const handleOrderSelection = (orderId: string) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleScheduleDelivery = async () => {
    setIsScheduling(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsScheduling(false);
    setCurrentStep('dispatch-complete');
  };

  const getStepProgress = () => {
    const steps = ['select-orders', 'assign-driver', 'route-planning', 'schedule-confirmation', 'dispatch-complete'];
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100;
  };

  const renderSelectOrders = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Select Orders for Delivery
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            data={pendingOrders}
            loadingMessage="Loading pending orders..."
            emptyMessage="No pending orders"
            icon={Package}
          >
            <div className="space-y-4">
              {pendingOrders.map((order) => (
              <div 
                key={order.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedOrders.includes(order.id) 
                    ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                    : 'border-border hover:border-border'
                }`}
                onClick={() => handleOrderSelection(order.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox 
                      checked={selectedOrders.includes(order.id)}
                      onChange={() => handleOrderSelection(order.id)}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground">{order.id}</h4>
                        <Badge className={`text-xs ${
                          order.priority === 'high' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                          order.priority === 'medium' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                          'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                        }`}>
                          {order.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.merchant}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Package className="w-3 h-3" />
                          {order.packages} packages
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {order.estimatedDistance}
                        </span>
                        <span>{order.weight}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{order.destination}</p>
                    <p className="text-xs text-muted-foreground">{order.specialRequirements}</p>
                  </div>
                </div>
              </div>
              ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>

      {selectedOrders.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Selected Orders Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{selectedOrders.length}</div>
                <div className="text-sm text-muted-foreground">Orders</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {selectedOrders.reduce((sum, id) => {
                    const order = pendingOrders.find(o => o.id === id);
                    return sum + (order?.packages || 0);
                  }, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Packages</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {selectedOrders.reduce((sum, id) => {
                    const order = pendingOrders.find(o => o.id === id);
                    return sum + parseFloat(order?.estimatedDistance.replace(' km', '') || '0');
                  }, 0).toFixed(1)} km
                </div>
                <div className="text-sm text-muted-foreground">Total Distance</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderAssignDriver = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Assign Driver & Vehicle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>Select Driver</Label>
              <AsyncDataContainer
                isLoading={isLoading}
                data={availableDrivers}
                loadingMessage="Loading available drivers..."
                emptyMessage="No drivers available"
                icon={User}
              >
                <div className="grid gap-3 mt-2">
                  {availableDrivers.map((driver) => (
                  <div 
                    key={driver.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedDriver === driver.id 
                        ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                        : driver.status === 'available' 
                          ? 'border-border hover:border-border' 
                          : 'border-border bg-muted opacity-50'
                    }`}
                    onClick={() => driver.status === 'available' && setSelectedDriver(driver.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-foreground">{driver.name}</h4>
                            <Badge className={`text-xs ${
                              driver.status === 'available' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'
                            }`}>
                              {driver.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{driver.currentLocation}</p>
                          <p className="text-xs text-muted-foreground">{driver.completedDeliveries} deliveries • {driver.rating}⭐</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{driver.vehicle}</p>
                        <p className="text-xs text-muted-foreground">{driver.specializations.join(', ')}</p>
                      </div>
                    </div>
                  </div>
                  ))}
                </div>
              </AsyncDataContainer>
            </div>

            <div>
              <Label>Select Vehicle</Label>
              <AsyncDataContainer
                isLoading={isLoading}
                data={availableVehicles}
                loadingMessage="Loading available vehicles..."
                emptyMessage="No vehicles available"
                icon={Truck}
              >
                <div className="grid gap-3 mt-2">
                  {availableVehicles.map((vehicle) => (
                  <div 
                    key={vehicle.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedVehicle === vehicle.id 
                        ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                        : vehicle.status === 'available' 
                          ? 'border-border hover:border-border' 
                          : 'border-border bg-muted opacity-50'
                    }`}
                    onClick={() => vehicle.status === 'available' && setSelectedVehicle(vehicle.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-full flex items-center justify-center">
                          <Truck className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-foreground">{vehicle.id}</h4>
                            <Badge className={`text-xs ${
                              vehicle.status === 'available' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'
                            }`}>
                              {vehicle.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{vehicle.type} • {vehicle.capacity}</p>
                          <p className="text-xs text-muted-foreground">Fuel: {vehicle.fuelLevel}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Last maintenance:</p>
                        <p className="text-xs text-muted-foreground">{vehicle.lastMaintenance}</p>
                      </div>
                    </div>
                  </div>
                  ))}
                </div>
              </AsyncDataContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderRoutePlanning = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="w-5 h-5" />
            Route Planning & Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Checkbox 
                checked={routeOptimization}
                onCheckedChange={setRouteOptimization}
              />
              <div>
                <Label>Enable Route Optimization</Label>
                <p className="text-sm text-muted-foreground">Automatically optimize delivery sequence for efficiency</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Delivery Date</Label>
                <Input 
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                />
              </div>
              <div>
                <Label>Preferred Time</Label>
                <Select value={deliveryTime} onValueChange={setDeliveryTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (8:00 AM - 12:00 PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12:00 PM - 5:00 PM)</SelectItem>
                    <SelectItem value="evening">Evening (5:00 PM - 8:00 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Special Instructions</Label>
              <Textarea 
                placeholder="Add any special delivery instructions..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                rows={3}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Optimized Route Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="w-6 h-6 bg-transparent dark:bg-blue-950/200 rounded-full flex items-center justify-center text-white text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-medium">Warehouse (Starting Point)</p>
                <p className="text-sm text-muted-foreground">Departure: 9:00 AM</p>
              </div>
            </div>
            {selectedOrders.map((orderId, index) => {
              const order = pendingOrders.find(o => o.id === orderId);
              if (!order) return null;
              
              return (
                <div key={orderId} className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="w-6 h-6 bg-transparent dark:bg-green-950/200 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {index + 2}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{order.destination}</p>
                    <p className="text-sm text-muted-foreground">{order.id} • {order.merchant}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">ETA: {9 + (index + 1) * 2}:00 AM</p>
                    <p className="text-xs text-muted-foreground">{order.estimatedDistance}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderScheduleConfirmation = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Delivery Schedule Confirmation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Please review all details before confirming the delivery schedule.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Selected Orders</Label>
                <div className="mt-2 space-y-2">
                  {selectedOrders.map(orderId => {
                    const order = pendingOrders.find(o => o.id === orderId);
                    return (
                      <div key={orderId} className="flex items-center gap-2 p-2 bg-muted rounded">
                        <Package className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{order?.id} - {order?.merchant}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <Label>Assignment Details</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-muted rounded">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      {availableDrivers.find(d => d.id === selectedDriver)?.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-muted rounded">
                    <Truck className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{selectedVehicle}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-muted rounded">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{deliveryDate} - {deliveryTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {specialInstructions && (
              <div>
                <Label>Special Instructions</Label>
                <div className="mt-2 p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <p className="text-sm text-yellow-800 dark:text-yellow-400">{specialInstructions}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDispatchComplete = () => (
    <div className="space-y-6">
      <Card>
        <CardContent className="text-center p-8">
          <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">Delivery Scheduled Successfully!</h3>
          <p className="text-muted-foreground mb-4">
            {selectedOrders.length} orders have been assigned to {availableDrivers.find(d => d.id === selectedDriver)?.name} 
            for delivery on {deliveryDate}.
          </p>
          <div className="flex gap-3 justify-center">
            <Button 
              onClick={() => {
                setCurrentStep('select-orders');
                setSelectedOrders([]);
                setSelectedDriver('');
                setSelectedVehicle('');
              }}
              className="bg-gradient-to-r from-blue-600 to-indigo-600"
            >
              Schedule Another Delivery
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'select-orders':
        return renderSelectOrders();
      case 'assign-driver':
        return renderAssignDriver();
      case 'route-planning':
        return renderRoutePlanning();
      case 'schedule-confirmation':
        return renderScheduleConfirmation();
      case 'dispatch-complete':
        return renderDispatchComplete();
      default:
        return renderSelectOrders();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'select-orders':
        return selectedOrders.length > 0;
      case 'assign-driver':
        return selectedDriver && selectedVehicle;
      case 'route-planning':
        return deliveryDate && deliveryTime;
      case 'schedule-confirmation':
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    const steps: DeliveryStep[] = ['select-orders', 'assign-driver', 'route-planning', 'schedule-confirmation', 'dispatch-complete'];
    const currentIndex = steps.indexOf(currentStep);
    
    if (currentIndex < steps.length - 1) {
      if (currentStep === 'schedule-confirmation') {
        handleScheduleDelivery();
      } else {
        setCurrentStep(steps[currentIndex + 1]);
      }
    }
  };

  const handlePrevious = () => {
    const steps: DeliveryStep[] = ['select-orders', 'assign-driver', 'route-planning', 'schedule-confirmation', 'dispatch-complete'];
    const currentIndex = steps.indexOf(currentStep);
    
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="text-xl font-semibold text-foreground">Schedule Delivery</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Create and assign delivery routes for selected orders
              </p>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {['select-orders', 'assign-driver', 'route-planning', 'schedule-confirmation', 'dispatch-complete'].indexOf(currentStep) + 1} of 5</span>
            <span>{Math.round(getStepProgress())}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getStepProgress()}%` }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      {currentStep !== 'dispatch-complete' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div>
              {currentStep !== 'select-orders' && (
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
              >
                {isScheduling ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Scheduling...
                  </>
                ) : (
                  currentStep === 'schedule-confirmation' ? 'Confirm & Schedule' : 'Next'
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
