import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Truck,
  Calendar,
  Clock,
  MapPin,
  Package,
  CheckCircle,
  AlertTriangle,
  Phone,
  User,
  FileText,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  ExternalLink,
  Info,
  Star
} from "lucide-react";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { Button } from "../../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Alert, AlertDescription } from "../../ui/alert";
import { Checkbox } from "../../ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Label } from "../../ui/label";
import { toast } from "sonner";

interface OrderDetails {
  id: string;
  merchantName: string;
  shippingAddress: string;
  itemCount: number;
  totalWeight: string;
  dimensions: string;
  value: string;
}

interface RequestPickupFlowProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: OrderDetails;
}

interface PickupRequest {
  carrier: string;
  serviceType: string;
  pickupDate: string;
  timeSlot: string;
  contactPerson: string;
  contactPhone: string;
  specialInstructions: string;
  packageCount: number;
  estimatedWeight: string;
  packageType: string;
  priority: string;
  insurance: boolean;
  signatureRequired: boolean;
  accessInstructions: string;
}

export function RequestPickupFlow({
  isOpen,
  onClose,
  orderId = "ORD-2024-001",
  orderDetails
}: RequestPickupFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [pickupRequest, setPickupRequest] = useState<PickupRequest>({
    carrier: '',
    serviceType: '',
    pickupDate: '',
    timeSlot: '',
    contactPerson: 'John Smith',
    contactPhone: '+1 (555) 123-4567',
    specialInstructions: '',
    packageCount: 1,
    estimatedWeight: '5-10 lbs',
    packageType: 'box',
    priority: 'standard',
    insurance: false,
    signatureRequired: true,
    accessInstructions: ''
  });

  const carriers = [
    {
      id: 'ups',
      name: 'UPS',
      logo: '📦',
      rating: 4.8,
      estimatedCost: '$15.99',
      services: ['Ground', 'Next Day Air', '2nd Day Air', 'SurePost']
    },
    {
      id: 'fedex',
      name: 'FedEx',
      logo: '🚚',
      rating: 4.7,
      estimatedCost: '$18.50',
      services: ['Ground', 'Express', 'Priority Overnight', 'Standard Overnight']
    },
    {
      id: 'dhl',
      name: 'DHL Express',
      logo: '✈️',
      rating: 4.6,
      estimatedCost: '$22.00',
      services: ['Express', 'Express Worldwide', 'Economy Select']
    },
    {
      id: 'usps',
      name: 'USPS',
      logo: '📮',
      rating: 4.3,
      estimatedCost: '$12.75',
      services: ['Priority Mail', 'Ground Advantage', 'Priority Express']
    }
  ];

  const timeSlots = [
    { id: 'morning', label: 'Morning (8:00 AM - 12:00 PM)', available: true },
    { id: 'afternoon', label: 'Afternoon (12:00 PM - 5:00 PM)', available: true },
    { id: 'evening', label: 'Evening (5:00 PM - 8:00 PM)', available: false },
    { id: 'anytime', label: 'Anytime (8:00 AM - 8:00 PM)', available: true }
  ];

  const packageTypes = [
    { id: 'box', label: 'Box', description: 'Standard cardboard box' },
    { id: 'envelope', label: 'Envelope', description: 'Document or small item envelope' },
    { id: 'tube', label: 'Tube', description: 'Cylindrical packaging' },
    { id: 'pallet', label: 'Pallet', description: 'Large pallet shipment' }
  ];

  // Mock order data
  const mockOrderData = {
    id: orderId,
    merchantName: "Tech Solutions Inc",
    shippingAddress: "123 Business St, Downtown, NY 10001",
    itemCount: 3,
    totalWeight: "8.5 lbs",
    dimensions: "12\" x 8\" x 6\"",
    value: "$1,250.00"
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmitRequest = async () => {
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Pickup request submitted successfully", {
        description: `Request #PU-${Date.now().toString().slice(-6)} has been sent to ${carriers.find(c => c.id === pickupRequest.carrier)?.name}`
      });
      onClose();
      setCurrentStep(1);
    }, 2500);
  };

  const selectedCarrier = carriers.find(c => c.id === pickupRequest.carrier);

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return "Package Details";
      case 2: return "Select Carrier";
      case 3: return "Schedule Pickup";
      case 4: return "Review & Confirm";
      default: return "Request Pickup";
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return pickupRequest.packageCount > 0 && pickupRequest.estimatedWeight;
      case 2: return pickupRequest.carrier && pickupRequest.serviceType;
      case 3: return pickupRequest.pickupDate && pickupRequest.timeSlot;
      case 4: return true;
      default: return false;
    }
  };

  return (
    <UnifiedDialog
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      title={`${getStepTitle()} - Order ${mockOrderData.id}`}
      size="lg"
    >
      <div className="space-y-6">
        <AsyncDataContainer isLoading={isLoading}>
        {/* Progress Indicator */}
        <div className="flex items-center justify-between">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-muted-foreground'
              }`}>
                {step < currentStep ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  step
                )}
              </div>
              {step < 4 && (
                <div className={`w-16 h-0.5 mx-2 ${
                  step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Package Details */}
        {currentStep === 1 && (
          <div className="space-y-6">
            {/* Order Summary */}
            <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-blue-900 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-blue-700 font-medium">Merchant:</span>
                    <p className="text-blue-900">{mockOrderData.merchantName}</p>
                  </div>
                  <div>
                    <span className="text-blue-700 font-medium">Items:</span>
                    <p className="text-blue-900">{mockOrderData.itemCount} items</p>
                  </div>
                  <div>
                    <span className="text-blue-700 font-medium">Weight:</span>
                    <p className="text-blue-900">{mockOrderData.totalWeight}</p>
                  </div>
                  <div>
                    <span className="text-blue-700 font-medium">Dimensions:</span>
                    <p className="text-blue-900">{mockOrderData.dimensions}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <span className="text-blue-700 font-medium">Delivery Address:</span>
                      <p className="text-blue-900 text-sm">{mockOrderData.shippingAddress}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Package Configuration */}
            <div className="space-y-4">
              <h3 className="font-medium text-foreground">Package Configuration</h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Number of Packages</Label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={pickupRequest.packageCount}
                    onChange={(e) => setPickupRequest(prev => ({
                      ...prev,
                      packageCount: parseInt(e.target.value) || 1
                    }))}
                  />
                </div>
                <div>
                  <Label>Estimated Weight</Label>
                  <Select
                    value={pickupRequest.estimatedWeight}
                    onValueChange={(value) => setPickupRequest(prev => ({ ...prev, estimatedWeight: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select weight range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-5 lbs">0-5 lbs</SelectItem>
                      <SelectItem value="5-10 lbs">5-10 lbs</SelectItem>
                      <SelectItem value="10-25 lbs">10-25 lbs</SelectItem>
                      <SelectItem value="25-50 lbs">25-50 lbs</SelectItem>
                      <SelectItem value="50+ lbs">50+ lbs</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Package Type</Label>
                <RadioGroup
                  value={pickupRequest.packageType}
                  onValueChange={(value) => setPickupRequest(prev => ({ ...prev, packageType: value }))}
                  className="mt-2"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {packageTypes.map((type) => (
                      <div key={type.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={type.id} id={type.id} />
                        <Label htmlFor={type.id} className="flex-1 cursor-pointer">
                          <div className="font-medium">{type.label}</div>
                          <div className="text-sm text-muted-foreground">{type.description}</div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Select Carrier */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Choose Your Carrier</h3>

            <div className="space-y-3">
              {carriers.map((carrier) => (
                <Card
                  key={carrier.id}
                  className={`cursor-pointer transition-all duration-200 ${
                    pickupRequest.carrier === carrier.id
                      ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                      : 'border-border hover:border-border'
                  }`}
                  onClick={() => {
                    setPickupRequest(prev => ({
                      ...prev,
                      carrier: carrier.id,
                      serviceType: carrier.services[0] // Auto-select first service
                    }));
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-xl">
                          {carrier.logo}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-foreground">{carrier.name}</h4>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm text-muted-foreground">{carrier.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">Est. {carrier.estimatedCost}</p>
                        </div>
                      </div>
                      {pickupRequest.carrier === carrier.id && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Service Type Selection */}
            {pickupRequest.carrier && (
              <div className="space-y-3">
                <Label>Service Type</Label>
                <Select
                  value={pickupRequest.serviceType}
                  onValueChange={(value) => setPickupRequest(prev => ({ ...prev, serviceType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedCarrier?.services.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Priority Level */}
            <div className="space-y-3">
              <Label>Priority Level</Label>
              <Select
                value={pickupRequest.priority}
                onValueChange={(value) => setPickupRequest(prev => ({ ...prev, priority: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Step 3: Schedule Pickup */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="font-medium text-foreground">Schedule Your Pickup</h3>

            {/* Date Selection */}
            <div className="space-y-3">
              <Label>Pickup Date</Label>
              <Input
                type="date"
                value={pickupRequest.pickupDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setPickupRequest(prev => ({ ...prev, pickupDate: e.target.value }))}
              />
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-3">
              <Label>Time Slot</Label>
              <div className="space-y-2">
                {timeSlots.map((slot) => (
                  <Card
                    key={slot.id}
                    className={`cursor-pointer transition-all duration-200 ${
                      !slot.available ? 'opacity-50 cursor-not-allowed' :
                      pickupRequest.timeSlot === slot.id
                        ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                        : 'border-border hover:border-border'
                    }`}
                    onClick={() => {
                      if (slot.available) {
                        setPickupRequest(prev => ({ ...prev, timeSlot: slot.id }));
                      }
                    }}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{slot.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {!slot.available && (
                            <Badge variant="secondary">Unavailable</Badge>
                          )}
                          {slot.available && pickupRequest.timeSlot === slot.id && (
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Contact Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Contact Person</Label>
                  <Input
                    value={pickupRequest.contactPerson}
                    onChange={(e) => setPickupRequest(prev => ({ ...prev, contactPerson: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>Phone Number</Label>
                  <Input
                    value={pickupRequest.contactPhone}
                    onChange={(e) => setPickupRequest(prev => ({ ...prev, contactPhone: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Access Instructions */}
            <div className="space-y-3">
              <Label>Access Instructions (Optional)</Label>
              <Textarea
                value={pickupRequest.accessInstructions}
                onChange={(e) => setPickupRequest(prev => ({ ...prev, accessInstructions: e.target.value }))}
                placeholder="Loading dock location, access codes, special directions..."
                rows={3}
              />
            </div>
          </div>
        )}

        {/* Step 4: Review & Confirm */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h3 className="font-medium text-foreground">Review Your Pickup Request</h3>

            {/* Pickup Summary */}
            <Card className="border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-green-900 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Pickup Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-green-700 font-medium">Carrier:</span>
                    <p className="text-green-900">{selectedCarrier?.name}</p>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium">Service:</span>
                    <p className="text-green-900">{pickupRequest.serviceType}</p>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium">Date:</span>
                    <p className="text-green-900">{new Date(pickupRequest.pickupDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium">Time:</span>
                    <p className="text-green-900">
                      {timeSlots.find(s => s.id === pickupRequest.timeSlot)?.label.split(' (')[1].replace(')', '')}
                    </p>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium">Packages:</span>
                    <p className="text-green-900">{pickupRequest.packageCount} package(s)</p>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium">Weight:</span>
                    <p className="text-green-900">{pickupRequest.estimatedWeight}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Options */}
            <div className="space-y-4">
              <h4 className="font-medium text-foreground">Additional Options</h4>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="insurance"
                    checked={pickupRequest.insurance}
                    onCheckedChange={(checked) =>
                      setPickupRequest(prev => ({ ...prev, insurance: !!checked }))
                    }
                  />
                  <Label htmlFor="insurance">Add shipping insurance (+$2.50)</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="signature"
                    checked={pickupRequest.signatureRequired}
                    onCheckedChange={(checked) =>
                      setPickupRequest(prev => ({ ...prev, signatureRequired: !!checked }))
                    }
                  />
                  <Label htmlFor="signature">Require signature on delivery</Label>
                </div>
              </div>
            </div>

            {/* Special Instructions */}
            <div className="space-y-3">
              <Label>Special Instructions (Optional)</Label>
              <Textarea
                value={pickupRequest.specialInstructions}
                onChange={(e) => setPickupRequest(prev => ({ ...prev, specialInstructions: e.target.value }))}
                placeholder="Any special handling requirements or instructions..."
                rows={3}
              />
            </div>

            {/* Cost Estimate */}
            <Card className="border border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">Estimated Total Cost:</span>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-blue-600">
                      {selectedCarrier?.estimatedCost}
                      {pickupRequest.insurance && ' + $2.50'}
                    </div>
                    <div className="text-xs text-muted-foreground">Final cost may vary</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={currentStep === 1 ? onClose : handlePrevious}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {currentStep === 1 ? 'Cancel' : 'Previous'}
          </Button>

          {currentStep < 4 ? (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmitRequest}
              disabled={isSubmitting}
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Confirm Pickup Request
                </>
              )}
            </Button>
          )}
        </div>
      </AsyncDataContainer>
      </div>
    </UnifiedDialog>
  );
}
