import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Checkbox } from "../../ui/checkbox";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Truck, 
  User,
  Package,
  CheckCircle,
  X,
  Phone,
  MapPin,
  Clock,
  FileText,
  Camera,
  Signature,
  QrCode
} from "lucide-react";
import { UserRole } from "../../../App";

interface DeliveryOrder {
  id: string;
  merchantName: string;
  items: number;
  value: number;
}

interface DeliveryHandoverFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: DeliveryOrder | null;
  currentRole: UserRole;
}

export function DeliveryHandoverFlow({ open, onOpenChange, order, currentRole }: DeliveryHandoverFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCarrier, setSelectedCarrier] = useState("");
  const [driverInfo, setDriverInfo] = useState({
    name: "",
    phone: "",
    vehicleId: "",
    licenseNumber: ""
  });
  const [handoverChecks, setHandoverChecks] = useState({
    packageIntact: false,
    documentsComplete: false,
    driverVerified: false,
    vehicleInspected: false
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!open || !order) return null;

  const carriers = [
    { 
      id: "fedex", 
      name: "FedEx", 
      eta: "2 hours",
      contact: "+1-800-FEDEX",
      status: "On Route"
    },
    { 
      id: "ups", 
      name: "UPS", 
      eta: "1.5 hours",
      contact: "+1-800-PICK-UPS",
      status: "Available"
    },
    { 
      id: "dhl", 
      name: "DHL Express", 
      eta: "3 hours",
      contact: "+1-800-CALL-DHL",
      status: "Available"
    }
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Order ID:</span>
                    <div className="font-medium">{order.id}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Merchant:</span>
                    <div className="font-medium">{order.merchantName}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Items:</span>
                    <div className="font-medium">{order.items} items</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Value:</span>
                    <div className="font-medium">${order.value}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Select Delivery Partner</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {carriers.map((carrier) => (
                    <div 
                      key={carrier.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedCarrier === carrier.id
                          ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                          : 'border-border hover:border-border'
                      }`}
                      onClick={() => setSelectedCarrier(carrier.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-foreground">{carrier.name}</div>
                          <div className="text-sm text-muted-foreground">ETA: {carrier.eta}</div>
                          <div className="text-sm text-muted-foreground">{carrier.contact}</div>
                        </div>
                        <div className="text-right">
                          <Badge className={`text-xs ${
                            carrier.status === "Available" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                            "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
                          }`}>
                            {carrier.status}
                          </Badge>
                          {selectedCarrier === carrier.id && (
                            <CheckCircle className="w-5 h-5 text-blue-600 mt-1" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">Driver Information</h3>
              <p className="text-muted-foreground">Record delivery driver details</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Driver Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="driverName">Driver Name</Label>
                    <Input
                      id="driverName"
                      value={driverInfo.name}
                      onChange={(e) => setDriverInfo(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter driver name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="driverPhone">Phone Number</Label>
                    <Input
                      id="driverPhone"
                      value={driverInfo.phone}
                      onChange={(e) => setDriverInfo(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div>
                    <Label htmlFor="vehicleId">Vehicle ID</Label>
                    <Input
                      id="vehicleId"
                      value={driverInfo.vehicleId}
                      onChange={(e) => setDriverInfo(prev => ({ ...prev, vehicleId: e.target.value }))}
                      placeholder="Enter vehicle ID"
                    />
                  </div>
                  <div>
                    <Label htmlFor="licenseNumber">License Number</Label>
                    <Input
                      id="licenseNumber"
                      value={driverInfo.licenseNumber}
                      onChange={(e) => setDriverInfo(prev => ({ ...prev, licenseNumber: e.target.value }))}
                      placeholder="Enter license number"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Camera className="w-4 h-4 mr-2" />
                    Photo ID
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <QrCode className="w-4 h-4 mr-2" />
                    Scan Badge
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">Handover Checklist</h3>
              <p className="text-muted-foreground">Complete all checks before handover</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Pre-Handover Verification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { key: "packageIntact", label: "Package is intact and sealed", icon: Package },
                    { key: "documentsComplete", label: "All shipping documents attached", icon: FileText },
                    { key: "driverVerified", label: "Driver identity verified", icon: User },
                    { key: "vehicleInspected", label: "Vehicle condition acceptable", icon: Truck }
                  ].map((check) => (
                    <div key={check.key} className="flex items-center gap-3 p-3 border rounded-lg">
                      <Checkbox
                        checked={handoverChecks[check.key as keyof typeof handoverChecks]}
                        onCheckedChange={(checked) => 
                          setHandoverChecks(prev => ({ ...prev, [check.key]: checked as boolean }))
                        }
                      />
                      <check.icon className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{check.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Digital Signature</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg h-32 flex items-center justify-center">
                  <div className="text-center">
                    <Signature className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Driver signature required</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Capture Signature
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Handover Complete!</h3>
              <p className="text-muted-foreground">
                Order {order.id} has been successfully handed over to the delivery partner.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Handover Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Carrier:</span>
                    <div className="font-medium">{carriers.find(c => c.id === selectedCarrier)?.name}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Driver:</span>
                    <div className="font-medium">{driverInfo.name}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Vehicle:</span>
                    <div className="font-medium">{driverInfo.vehicleId}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Time:</span>
                    <div className="font-medium">{new Date().toLocaleTimeString()}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <FileText className="w-4 h-4 mr-2" />
                Print Receipt
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                <MapPin className="w-4 h-4 mr-2" />
                Track Shipment
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Delivery Handover</h2>
              <p className="text-sm text-muted-foreground">Order {order?.id}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b bg-muted">
          <div className="flex items-center justify-between max-w-lg mx-auto">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white' 
                    : 'bg-gray-200 text-muted-foreground'
                }`}>
                  {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-8 h-0.5 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-blue-500 to-blue-700' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-2">
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 && "Select Carrier"}
              {currentStep === 2 && "Driver Info"} 
              {currentStep === 3 && "Verification"}
              {currentStep === 4 && "Complete"}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              <AsyncDataContainer isLoading={isLoading}>
                {renderStepContent()}
              </AsyncDataContainer>
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        {currentStep < 4 && (
          <div className="border-t p-6">
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <div className="flex gap-2">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                    Previous
                  </Button>
                )}
                <Button 
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={
                    (currentStep === 1 && !selectedCarrier) ||
                    (currentStep === 2 && !driverInfo.name) ||
                    (currentStep === 3 && !Object.values(handoverChecks).every(check => check))
                  }
                  className="bg-gradient-to-r from-blue-500 to-blue-700 text-white"
                >
                  {currentStep === 1 ? "Continue" : 
                   currentStep === 2 ? "Verify" :
                   currentStep === 3 ? "Complete Handover" : "Finish"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
