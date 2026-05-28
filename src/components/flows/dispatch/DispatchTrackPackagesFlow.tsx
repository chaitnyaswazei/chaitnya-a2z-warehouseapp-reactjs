import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Route, 
  User,
  Phone,
  Mail,
  Navigation,
  History,
  Camera,
  MessageSquare,
  Share,
  Download,
  RefreshCw,
  X
} from "lucide-react";
import { UserRole } from "../../../App";

interface TimelineEvent {
  time: string;
  status: string;
  completed: boolean;
}

interface Package {
  id: string;
  orderNumber: string;
  trackingNumber: string;
  merchant: string;
  driver: string;
  vehicle: string;
  packages: number;
  destination: string;
  distance: string;
  estimatedDelivery: string;
  status: string;
  priority: string;
  departureTime: string;
  route: string;
  contact: string;
  notes: string;
  timeline: TimelineEvent[];
  currentLocation: string;
  deliveryInstructions: string;
}

interface DispatchTrackPackagesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function DispatchTrackPackagesFlow({ onBack, onClose, currentRole }: DispatchTrackPackagesFlowProps) {
  const [selectedShipment, setSelectedShipment] = useState<Package | null>(null);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const myPackages = [
    {
      id: "SHP-001",
      orderNumber: "ORD-001",
      trackingNumber: "TRK-001234567",
      merchant: "Blue Sky Coffee",
      driver: "Mike Johnson",
      vehicle: "VAN-101",
      packages: 3,
      destination: "123 Main St, Downtown, City 12345",
      distance: "12.5 km",
      estimatedDelivery: "2:30 PM",
      status: "in-transit",
      priority: "high",
      departureTime: "9:15 AM",
      route: "Route A",
      contact: "+1 (555) 123-4567",
      notes: "Fragile items - handle with care",
      timeline: [
        { time: "8:00 AM", status: "Package prepared", completed: true },
        { time: "9:15 AM", status: "Out for delivery", completed: true },
        { time: "11:30 AM", status: "In transit", completed: true },
        { time: "2:30 PM", status: "Estimated delivery", completed: false }
      ],
      currentLocation: "Downtown District",
      deliveryInstructions: "Ring doorbell, leave at front door if no answer"
    },
    {
      id: "SHP-003",
      orderNumber: "ORD-003",
      trackingNumber: "TRK-003456789",
      merchant: "Tech Repair Shop",
      driver: "Sarah Wilson",
      vehicle: "TRK-205",
      packages: 8,
      destination: "789 Oak Ave, Suburb, City 67890",
      distance: "8.2 km",
      estimatedDelivery: "4:15 PM",
      status: "loading",
      priority: "medium",
      departureTime: "1:45 PM",
      route: "Route B",
      contact: "+1 (555) 789-0123",
      notes: "Business delivery - ask for manager",
      timeline: [
        { time: "7:30 AM", status: "Package prepared", completed: true },
        { time: "1:45 PM", status: "Loading in progress", completed: false },
        { time: "2:15 PM", status: "Out for delivery", completed: false },
        { time: "4:15 PM", status: "Estimated delivery", completed: false }
      ],
      currentLocation: "Warehouse Loading Bay",
      deliveryInstructions: "Business hours delivery, ask for receiving manager"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "loading": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "in-transit": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
      case "delivered": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "delayed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled": return <Clock className="w-4 h-4" />;
      case "loading": return <Package className="w-4 h-4" />;
      case "in-transit": return <Truck className="w-4 h-4" />;
      case "delivered": return <CheckCircle className="w-4 h-4" />;
      case "delayed": return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const handleTrackByNumber = () => {
    const foundPackage = myPackages.find(p => p.trackingNumber === trackingNumber);
    if (foundPackage) {
      setSelectedShipment(foundPackage);
      setViewMode('detail');
    }
  };

  const handleViewDetails = (shipment: Package) => {
    setSelectedShipment(shipment);
    setViewMode('detail');
  };

  const handleContactDriver = (shipment: Package) => {
    // Simulate contact action
    alert(`Contacting driver ${shipment.driver} at ${shipment.contact}`);
  };

  const handleShareTracking = (shipment: Package) => {
    // Simulate share tracking
    navigator.clipboard.writeText(shipment.trackingNumber);
    alert(`Tracking number ${shipment.trackingNumber} copied to clipboard`);
  };

  const renderPackageList = () => (
    <div className="space-y-6">
      {/* Quick Track by Number */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Quick Track by Number
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter tracking number..."
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleTrackByNumber} className="bg-gradient-to-r from-blue-600 to-indigo-600">
              Track
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* My Packages */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5" />
            My Packages ({myPackages.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={myPackages.length === 0}
            skeletonType="list"
            skeletonCount={3}
            emptyState={{
              title: "No Packages",
              description: "You don't have any packages assigned yet.",
              icon: Package
            }}
          >
            <div className="divide-y">
              {myPackages.map((pkg) => (
              <div key={pkg.id} className="p-4 hover:bg-muted transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <Truck className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{pkg.id}</span>
                        <Badge className={`text-xs ${getStatusColor(pkg.status)}`}>
                          {getStatusIcon(pkg.status)}
                          <span className="ml-1 capitalize">{pkg.status.replace('-', ' ')}</span>
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{pkg.orderNumber} • {pkg.merchant}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {pkg.driver}
                        </span>
                        <span className="flex items-center gap-1">
                          <Package className="w-3 h-3" />
                          {pkg.packages} packages
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {pkg.distance}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">{pkg.estimatedDelivery}</div>
                      <div className="text-xs text-muted-foreground">ETA</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleViewDetails(pkg)}>
                        <Navigation className="w-4 h-4 mr-1" />
                        Track
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleContactDriver(pkg)}>
                        <Phone className="w-4 h-4 mr-1" />
                        Contact
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderPackageDetail = () => (
    <div className="space-y-6">
      {/* Package Header */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-foreground">{selectedShipment?.id}</h3>
                  <Badge className={`${getStatusColor(selectedShipment?.status || '')}`}>
                    {getStatusIcon(selectedShipment?.status || '')}
                    <span className="ml-1 capitalize">{selectedShipment?.status?.replace('-', ' ')}</span>
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{selectedShipment?.trackingNumber}</p>
                <p className="text-sm text-muted-foreground">{selectedShipment?.orderNumber} • {selectedShipment?.merchant}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => selectedShipment && handleShareTracking(selectedShipment)}>
                <Share className="w-4 h-4 mr-1" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-1" />
                Receipt
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Real-time Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="w-5 h-5" />
            Real-time Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Current Location</p>
                <p className="text-sm text-muted-foreground">{selectedShipment?.currentLocation}</p>
              </div>
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-1" />
                Refresh
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Driver</p>
                <p className="font-medium">{selectedShipment?.driver}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Vehicle</p>
                <p className="font-medium">{selectedShipment?.vehicle}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ETA</p>
                <p className="font-medium">{selectedShipment?.estimatedDelivery}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Distance</p>
                <p className="font-medium">{selectedShipment?.distance}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            Delivery Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {selectedShipment?.timeline.map((event: TimelineEvent, index: number) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${event.completed ? 'bg-transparent dark:bg-green-950/200' : 'bg-gray-300'}`} />
                <div className="flex-1 flex items-center justify-between">
                  <div>
                    <p className={`font-medium ${event.completed ? 'text-green-700' : 'text-muted-foreground'}`}>
                      {event.status}
                    </p>
                    <p className="text-sm text-muted-foreground">{event.time}</p>
                  </div>
                  {event.completed && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Delivery Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Delivery Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Destination</p>
              <p className="font-medium">{selectedShipment?.destination}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Delivery Instructions</p>
              <p className="font-medium">{selectedShipment?.deliveryInstructions}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Package Count</p>
              <p className="font-medium">{selectedShipment?.packages} packages</p>
            </div>
            {selectedShipment?.notes && (
              <div>
                <p className="text-sm text-muted-foreground">Special Notes</p>
                <p className="font-medium">{selectedShipment?.notes}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Contact Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Contact Options
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => selectedShipment && handleContactDriver(selectedShipment)}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Driver
            </Button>
            <Button variant="outline" className="flex-1">
              <Mail className="w-4 h-4 mr-2" />
              Email Updates
            </Button>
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
              <h2 className="text-xl font-semibold text-foreground">
                {viewMode === 'detail' ? 'Package Details' : 'Track My Packages'}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {viewMode === 'detail' 
                  ? 'Real-time tracking and delivery information' 
                  : 'Monitor packages you prepared for delivery'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {viewMode === 'list' ? renderPackageList() : renderPackageDetail()}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t bg-card px-6 py-4">
        <div className="flex justify-between">
          <div className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => window.location.reload()}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            {viewMode === 'detail' && selectedShipment && (
              <Button 
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
                onClick={() => handleContactDriver(selectedShipment)}
              >
                <Phone className="w-4 h-4 mr-2" />
                Contact Driver
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
