import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Tags, 
  Printer, 
  Download, 
  Package,
  Truck,
  CheckCircle,
  AlertTriangle,
  Eye,
  Settings,
  RefreshCw,
  Scale,
  Ruler
} from "lucide-react";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Input } from "../../ui/input";
import { Checkbox } from "../../ui/checkbox";
import { Alert, AlertDescription } from "../../ui/alert";
import { toast } from "sonner";

interface OrderDetailsData {
  id: string;
  merchantName: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  items: Array<{
    name: string;
    quantity: number;
    weight: number;
  }>;
  totalValue: number;
}

interface PrintShippingLabelFlowProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: OrderDetailsData;
}

export function PrintShippingLabelFlow({ 
  isOpen, 
  onClose,
  orderId = "ORD-2024-001",
  orderDetails 
}: PrintShippingLabelFlowProps) {
  const [currentStep, setCurrentStep] = useState<'details' | 'carrier' | 'preview' | 'print'>('details');
  const [selectedCarrier, setSelectedCarrier] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedPrinter, setSelectedPrinter] = useState('');
  const [packageDetails, setPackageDetails] = useState({
    weight: '',
    length: '',
    width: '',
    height: '',
    insurance: false,
    signatureRequired: false,
    saturdayDelivery: false
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock order data
  const mockOrderData = {
    id: orderId,
    merchantName: "Tech Solutions Inc",
    shippingAddress: {
      name: "Tech Solutions Inc",
      address: "123 Business Ave",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "USA"
    },
    items: [
      { name: "POS Terminal - Model X1", quantity: 2, weight: 2.5 },
      { name: "Receipt Printer", quantity: 1, weight: 1.2 },
      { name: "Cash Drawer", quantity: 1, weight: 3.1 }
    ],
    totalValue: 1250.00
  };

  const carriers = [
    { id: 'ups', name: 'UPS', logo: '📦' },
    { id: 'fedex', name: 'FedEx', logo: '✈️' },
    { id: 'usps', name: 'USPS', logo: '📮' }
  ];

  const shippingServices: Record<string, { id: string; name: string; days: string; cost: number; }[]> = {
    ups: [
      { id: 'ground', name: 'UPS Ground', days: '1-5 business days', cost: 12.45 },
      { id: 'next-day', name: 'UPS Next Day Air', days: '1 business day', cost: 45.99 },
      { id: '2-day', name: 'UPS 2nd Day Air', days: '2 business days', cost: 25.75 }
    ],
    fedex: [
      { id: 'ground', name: 'FedEx Ground', days: '1-5 business days', cost: 11.99 },
      { id: 'overnight', name: 'FedEx Standard Overnight', days: '1 business day', cost: 48.25 },
      { id: 'express', name: 'FedEx 2Day', days: '2 business days', cost: 27.15 }
    ],
    usps: [
      { id: 'ground', name: 'USPS Ground Advantage', days: '2-5 business days', cost: 9.95 },
      { id: 'priority', name: 'USPS Priority Mail', days: '1-3 business days', cost: 15.50 },
      { id: 'express', name: 'USPS Priority Mail Express', days: '1-2 business days', cost: 35.75 }
    ]
  };

  const availablePrinters = [
    { id: 'zebra-thermal', name: 'Zebra ZD620 - Thermal Label', status: 'online' },
    { id: 'hp-laser', name: 'HP LaserJet - Standard Paper', status: 'online' },
    { id: 'brother-mobile', name: 'Brother QL-820 - Mobile', status: 'offline' }
  ];

  const calculateTotalWeight = () => {
    const itemWeight = mockOrderData.items.reduce((total, item) => total + (item.weight * item.quantity), 0);
    const additionalWeight = packageDetails.weight ? parseFloat(packageDetails.weight) : 0;
    return itemWeight + additionalWeight;
  };

  const handleGenerateLabel = async () => {
    if (!selectedCarrier || !selectedService) {
      toast.error("Please select carrier and service");
      return;
    }

    setIsGenerating(true);
    
    // Calculate shipping cost
    const serviceDetails = shippingServices[selectedCarrier]?.find(s => s.id === selectedService);
    let cost = serviceDetails?.cost || 0;
    
    // Add insurance cost if selected
    if (packageDetails.insurance) {
      cost += mockOrderData.totalValue * 0.01; // 1% of order value
    }
    
    // Add signature requirement cost
    if (packageDetails.signatureRequired) {
      cost += 3.50;
    }
    
    // Add Saturday delivery cost
    if (packageDetails.saturdayDelivery) {
      cost += 15.00;
    }

    setTimeout(() => {
      setIsGenerating(false);
      setEstimatedCost(cost);
      setCurrentStep('preview');
      toast.success("Shipping label generated successfully");
    }, 2500);
  };

  const handlePrintLabel = async () => {
    if (!selectedPrinter) {
      toast.error("Please select a printer");
      return;
    }

    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      toast.success(`Shipping label printed successfully on ${availablePrinters.find(p => p.id === selectedPrinter)?.name}`);
      onClose();
    }, 3000);
  };

  const renderDetailsStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4">Package Details</h3>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dimensions & Weight</CardTitle>
            <CardDescription>Enter package measurements for accurate shipping rates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Weight (lbs)</label>
                <div className="relative">
                  <Scale className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input 
                    placeholder="0.0"
                    value={packageDetails.weight}
                    onChange={(e) => setPackageDetails(prev => ({ ...prev, weight: e.target.value }))}
                    className="pl-9"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Items weight: {mockOrderData.items.reduce((total, item) => total + (item.weight * item.quantity), 0)} lbs
                </p>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Length (inches)</label>
                <div className="relative">
                  <Ruler className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input 
                    placeholder="0"
                    value={packageDetails.length}
                    onChange={(e) => setPackageDetails(prev => ({ ...prev, length: e.target.value }))}
                    className="pl-9"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Width (inches)</label>
                <Input 
                  placeholder="0"
                  value={packageDetails.width}
                  onChange={(e) => setPackageDetails(prev => ({ ...prev, width: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Height (inches)</label>
                <Input 
                  placeholder="0"
                  value={packageDetails.height}
                  onChange={(e) => setPackageDetails(prev => ({ ...prev, height: e.target.value }))}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h4 className="mb-2 text-sm font-medium">Additional Services</h4>
        <Card>
          <CardContent className="pt-4 space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="insurance"
                checked={packageDetails.insurance}
                onCheckedChange={(checked) => 
                  setPackageDetails(prev => ({ ...prev, insurance: !!checked }))
                }
              />
              <label htmlFor="insurance" className="text-sm">
                Insurance (${(mockOrderData.totalValue * 0.01).toFixed(2)} - covers up to ${mockOrderData.totalValue})
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="signature"
                checked={packageDetails.signatureRequired}
                onCheckedChange={(checked) => 
                  setPackageDetails(prev => ({ ...prev, signatureRequired: !!checked }))
                }
              />
              <label htmlFor="signature" className="text-sm">Signature Required (+$3.50)</label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="saturday"
                checked={packageDetails.saturdayDelivery}
                onCheckedChange={(checked) => 
                  setPackageDetails(prev => ({ ...prev, saturdayDelivery: !!checked }))
                }
              />
              <label htmlFor="saturday" className="text-sm">Saturday Delivery (+$15.00)</label>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h4 className="mb-2 text-sm font-medium">Shipping Address</h4>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm space-y-1">
              <p className="font-medium">{mockOrderData.shippingAddress.name}</p>
              <p>{mockOrderData.shippingAddress.address}</p>
              <p>{mockOrderData.shippingAddress.city}, {mockOrderData.shippingAddress.state} {mockOrderData.shippingAddress.zip}</p>
              <p>{mockOrderData.shippingAddress.country}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderCarrierStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4">Select Carrier & Service</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Shipping Carrier</label>
            <div className="grid grid-cols-3 gap-3">
              {carriers.map(carrier => (
                <Card 
                  key={carrier.id}
                  className={`cursor-pointer transition-all ${
                    selectedCarrier === carrier.id 
                      ? 'ring-2 ring-primary border-primary' 
                      : 'hover:border-primary/50'
                  }`}
                  onClick={() => {
                    setSelectedCarrier(carrier.id);
                    setSelectedService(''); // Reset service when carrier changes
                  }}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl mb-2">{carrier.logo}</div>
                    <p className="font-medium text-sm">{carrier.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {selectedCarrier && (
            <div>
              <label className="text-sm font-medium mb-2 block">Shipping Service</label>
              <div className="space-y-2">
                {shippingServices[selectedCarrier]?.map(service => (
                  <Card 
                    key={service.id}
                    className={`cursor-pointer transition-all ${
                      selectedService === service.id 
                        ? 'ring-2 ring-primary border-primary' 
                        : 'hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{service.name}</p>
                          <p className="text-xs text-muted-foreground">{service.days}</p>
                        </div>
                        <Badge variant="secondary">${service.cost}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedCarrier && selectedService && (
        <Alert>
          <Truck className="h-4 w-4" />
          <AlertDescription>
            Estimated package weight: {calculateTotalWeight().toFixed(2)} lbs
          </AlertDescription>
        </Alert>
      )}
    </div>
  );

  const renderPreviewStep = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3>Shipping Label Preview</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={() => setCurrentStep('carrier')}>
            <Settings className="w-4 h-4 mr-1" />
            Change Service
          </Button>
        </div>
      </div>

      {estimatedCost && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            Total shipping cost: <span className="font-medium">${estimatedCost.toFixed(2)}</span>
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardContent className="p-6">
          {/* Mock shipping label preview */}
          <div className="border-2 border-dashed border-muted p-4 bg-muted/20 min-h-80">
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <p className="font-bold text-lg">
                    {carriers.find(c => c.id === selectedCarrier)?.logo} {carriers.find(c => c.id === selectedCarrier)?.name}
                  </p>
                  <p className="text-xs">{shippingServices[selectedCarrier]?.find(s => s.id === selectedService)?.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs">1Z123E456789012345</p>
                  <p className="text-xs">Tracking Number</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-medium mb-1">FROM:</p>
                  <p className="text-xs">A2Z POS Warehouse</p>
                  <p className="text-xs">456 Warehouse Blvd</p>
                  <p className="text-xs">Distribution City, CA 90210</p>
                </div>
                <div>
                  <p className="font-medium mb-1">TO:</p>
                  <p className="text-xs font-medium">{mockOrderData.shippingAddress.name}</p>
                  <p className="text-xs">{mockOrderData.shippingAddress.address}</p>
                  <p className="text-xs">{mockOrderData.shippingAddress.city}, {mockOrderData.shippingAddress.state} {mockOrderData.shippingAddress.zip}</p>
                </div>
              </div>

              <div className="border-t border-b py-2">
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="font-medium">Weight:</p>
                    <p>{calculateTotalWeight().toFixed(2)} lbs</p>
                  </div>
                  <div>
                    <p className="font-medium">Dimensions:</p>
                    <p>{packageDetails.length}" × {packageDetails.width}" × {packageDetails.height}"</p>
                  </div>
                  <div>
                    <p className="font-medium">Reference:</p>
                    <p>{mockOrderData.id}</p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="inline-block p-2 bg-black text-white font-mono text-xs">
                  ||||| 1Z123E456789012345 |||||
                </div>
              </div>

              {(packageDetails.insurance || packageDetails.signatureRequired || packageDetails.saturdayDelivery) && (
                <div className="border-t pt-2">
                  <p className="font-medium text-xs mb-1">Special Services:</p>
                  <div className="flex flex-wrap gap-1">
                    {packageDetails.insurance && <Badge variant="outline" className="text-xs">Insurance</Badge>}
                    {packageDetails.signatureRequired && <Badge variant="outline" className="text-xs">Signature Required</Badge>}
                    {packageDetails.saturdayDelivery && <Badge variant="outline" className="text-xs">Saturday Delivery</Badge>}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h4 className="mb-2 text-sm font-medium">Printer Selection</h4>
        <Select value={selectedPrinter} onValueChange={setSelectedPrinter}>
          <SelectTrigger>
            <SelectValue placeholder="Select printer..." />
          </SelectTrigger>
          <SelectContent>
            {availablePrinters.map(printer => (
              <SelectItem 
                key={printer.id} 
                value={printer.id}
                disabled={printer.status === 'offline'}
              >
                <div className="flex items-center justify-between w-full">
                  <span>{printer.name}</span>
                  <Badge 
                    variant={printer.status === 'online' ? 'default' : 'secondary'}
                    className="ml-2"
                  >
                    {printer.status}
                  </Badge>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const getStepActions = () => {
    switch (currentStep) {
      case 'details':
        return (
          <div className="flex justify-between">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={() => setCurrentStep('carrier')}>
              <Truck className="w-4 h-4 mr-2" />
              Select Carrier
            </Button>
          </div>
        );
      case 'carrier':
        return (
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentStep('details')}>Back</Button>
            <Button 
              onClick={handleGenerateLabel} 
              disabled={!selectedCarrier || !selectedService || isGenerating}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Tags className="w-4 h-4 mr-2" />
                  Generate Label
                </>
              )}
            </Button>
          </div>
        );
      case 'preview':
        return (
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentStep('carrier')}>Back</Button>
            <Button onClick={handlePrintLabel} disabled={isPrinting || !selectedPrinter}>
              {isPrinting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Printing...
                </>
              ) : (
                <>
                  <Printer className="w-4 h-4 mr-2" />
                  Print Label
                </>
              )}
            </Button>
          </div>
        );
      default:
        return null;
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 'details':
        return renderDetailsStep();
      case 'carrier':
        return renderCarrierStep();
      case 'preview':
        return renderPreviewStep();
      default:
        return null;
    }
  };

  return (
    <UnifiedDialog
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      title={`Print Shipping Label - ${orderId}`}
      size="lg"
    >
      <div className="space-y-6">
        <AsyncDataContainer isLoading={isLoading}>
        {/* Progress indicator */}
        <div className="flex items-center justify-center space-x-2">
          <div className={`flex items-center ${currentStep === 'details' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs ${currentStep === 'details' ? 'border-primary bg-primary text-white' : currentStep === 'carrier' || currentStep === 'preview' ? 'border-primary bg-primary text-white' : 'border-muted-foreground'}`}>
              1
            </div>
            <span className="ml-2 text-sm">Details</span>
          </div>
          <div className="w-8 h-px bg-muted-foreground" />
          <div className={`flex items-center ${currentStep === 'carrier' ? 'text-primary' : currentStep === 'preview' ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs ${currentStep === 'carrier' ? 'border-primary bg-primary text-white' : currentStep === 'preview' ? 'border-primary bg-primary text-white' : 'border-muted-foreground'}`}>
              2
            </div>
            <span className="ml-2 text-sm">Carrier</span>
          </div>
          <div className="w-8 h-px bg-muted-foreground" />
          <div className={`flex items-center ${currentStep === 'preview' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs ${currentStep === 'preview' ? 'border-primary bg-primary text-white' : 'border-muted-foreground'}`}>
              3
            </div>
            <span className="ml-2 text-sm">Preview & Print</span>
          </div>
        </div>

        {/* Step content */}
        <div className="min-h-96">
          {getStepContent()}
        </div>

        {/* Step actions */}
        {getStepActions()}
        </AsyncDataContainer>
      </div>
    </UnifiedDialog>
  );
}
