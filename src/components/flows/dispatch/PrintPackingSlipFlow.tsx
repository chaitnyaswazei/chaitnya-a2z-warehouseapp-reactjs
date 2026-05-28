import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  FileText, 
  Printer, 
  Download, 
  Package,
  CheckCircle,
  AlertTriangle,
  Eye,
  Settings,
  RefreshCw
} from "lucide-react";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Alert, AlertDescription } from "../../ui/alert";
import { toast } from "sonner";

interface OrderDetails {
  id: string;
  merchantName: string;
  shippingAddress: string;
  itemCount: number;
  totalWeight?: string;
  dimensions?: string;
  items?: Array<{ name: string; sku: string; quantity: number }>;
}

interface PrintPackingSlipFlowProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
  orderDetails?: OrderDetails;
}

export function PrintPackingSlipFlow({ 
  isOpen, 
  onClose,
  orderId = "ORD-2024-001",
  orderDetails 
}: PrintPackingSlipFlowProps) {
  const [currentStep, setCurrentStep] = useState<'review' | 'configure' | 'preview' | 'print'>('review');
  const [selectedPrinter, setSelectedPrinter] = useState('');
  const [printOptions, setPrintOptions] = useState({
    includePrices: true,
    includeBarcode: true,
    includeInstructions: true,
    copies: 1
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock order data
  const mockOrderData = {
    id: orderId,
    merchantName: "Tech Solutions Inc",
    orderDate: "2024-12-19",
    items: [
      { id: 1, name: "POS Terminal - Model X1", sku: "POS-X1-001", quantity: 2, location: "A1-B2" },
      { id: 2, name: "Receipt Printer", sku: "PRT-R200", quantity: 1, location: "A2-C1" },
      { id: 3, name: "Cash Drawer", sku: "CD-STD", quantity: 1, location: "A1-D3" }
    ],
    shippingAddress: {
      name: "Tech Solutions Inc",
      address: "123 Business Ave",
      city: "New York",
      state: "NY",
      zip: "10001"
    },
    specialInstructions: "Handle with care - fragile items"
  };

  const availablePrinters = [
    { id: 'zebra-zd410', name: 'Zebra ZD410 - Station 1', status: 'online' },
    { id: 'hp-laserjet', name: 'HP LaserJet Pro - Office', status: 'online' },
    { id: 'brother-ql', name: 'Brother QL-820NWB - Mobile', status: 'offline' }
  ];

  const handleGeneratePreview = async () => {
    setIsGenerating(true);
    // Simulate preview generation
    setTimeout(() => {
      setIsGenerating(false);
      setCurrentStep('preview');
      toast.success("Packing slip preview generated");
    }, 2000);
  };

  const handlePrint = async () => {
    if (!selectedPrinter) {
      toast.error("Please select a printer");
      return;
    }

    setIsPrinting(true);
    // Simulate printing process
    setTimeout(() => {
      setIsPrinting(false);
      toast.success(`Packing slip printed successfully on ${availablePrinters.find(p => p.id === selectedPrinter)?.name}`);
      onClose();
    }, 3000);
  };

  const handleDownloadPDF = () => {
    toast.success("Packing slip downloaded as PDF");
  };

  const renderReviewStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4">Order Details</h3>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">{mockOrderData.id}</CardTitle>
              <Badge variant="secondary">{mockOrderData.merchantName}</Badge>
            </div>
            <CardDescription>Order Date: {mockOrderData.orderDate}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Items ({mockOrderData.items.length})</h4>
              {mockOrderData.items.map(item => (
                <div key={item.id} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                  <div>
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">SKU: {item.sku} • Location: {item.location}</p>
                  </div>
                  <Badge variant="outline">Qty: {item.quantity}</Badge>
                </div>
              ))}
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
            </div>
          </CardContent>
        </Card>
      </div>

      {mockOrderData.specialInstructions && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Special Instructions: {mockOrderData.specialInstructions}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );

  const renderConfigureStep = () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4">Print Configuration</h3>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Print Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="include-prices"
                checked={printOptions.includePrices}
                onCheckedChange={(checked) => 
                  setPrintOptions(prev => ({ ...prev, includePrices: !!checked }))
                }
              />
              <label htmlFor="include-prices" className="text-sm">Include item prices</label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="include-barcode"
                checked={printOptions.includeBarcode}
                onCheckedChange={(checked) => 
                  setPrintOptions(prev => ({ ...prev, includeBarcode: !!checked }))
                }
              />
              <label htmlFor="include-barcode" className="text-sm">Include order barcode</label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="include-instructions"
                checked={printOptions.includeInstructions}
                onCheckedChange={(checked) => 
                  setPrintOptions(prev => ({ ...prev, includeInstructions: !!checked }))
                }
              />
              <label htmlFor="include-instructions" className="text-sm">Include packing instructions</label>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Number of copies</label>
              <Select 
                value={printOptions.copies.toString()} 
                onValueChange={(value) => 
                  setPrintOptions(prev => ({ ...prev, copies: parseInt(value) }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 copy</SelectItem>
                  <SelectItem value="2">2 copies</SelectItem>
                  <SelectItem value="3">3 copies</SelectItem>
                  <SelectItem value="4">4 copies</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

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

  const renderPreviewStep = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3>Packing Slip Preview</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
            <Download className="w-4 h-4 mr-1" />
            Download PDF
          </Button>
          <Button variant="outline" size="sm" onClick={() => setCurrentStep('configure')}>
            <Settings className="w-4 h-4 mr-1" />
            Configure
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          {/* Mock packing slip preview */}
          <div className="border-2 border-dashed border-muted p-4 bg-muted/20 min-h-96">
            <div className="space-y-4 text-sm">
              <div className="text-center border-b pb-2">
                <h4 className="font-bold">PACKING SLIP</h4>
                <p>A2Z POS Warehouse</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-medium">Order: {mockOrderData.id}</p>
                  <p>Date: {mockOrderData.orderDate}</p>
                </div>
                <div>
                  <p className="font-medium">Ship To:</p>
                  <p>{mockOrderData.shippingAddress.name}</p>
                  <p>{mockOrderData.shippingAddress.address}</p>
                  <p>{mockOrderData.shippingAddress.city}, {mockOrderData.shippingAddress.state} {mockOrderData.shippingAddress.zip}</p>
                </div>
              </div>

              <div>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-1">Item</th>
                      <th className="text-left py-1">SKU</th>
                      <th className="text-left py-1">Location</th>
                      <th className="text-right py-1">Qty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockOrderData.items.map(item => (
                      <tr key={item.id} className="border-b">
                        <td className="py-1">{item.name}</td>
                        <td className="py-1">{item.sku}</td>
                        <td className="py-1">{item.location}</td>
                        <td className="py-1 text-right">{item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {printOptions.includeInstructions && mockOrderData.specialInstructions && (
                <div className="border-t pt-2">
                  <p className="font-medium">Special Instructions:</p>
                  <p>{mockOrderData.specialInstructions}</p>
                </div>
              )}

              {printOptions.includeBarcode && (
                <div className="text-center border-t pt-2">
                  <p className="font-mono text-xs">||||| {mockOrderData.id} |||||</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const getStepActions = () => {
    switch (currentStep) {
      case 'review':
        return (
          <div className="flex justify-between">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={() => setCurrentStep('configure')}>
              <Settings className="w-4 h-4 mr-2" />
              Configure Print
            </Button>
          </div>
        );
      case 'configure':
        return (
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentStep('review')}>Back</Button>
            <Button onClick={handleGeneratePreview} disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Generate Preview
                </>
              )}
            </Button>
          </div>
        );
      case 'preview':
        return (
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentStep('configure')}>Back</Button>
            <Button onClick={handlePrint} disabled={isPrinting || !selectedPrinter}>
              {isPrinting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Printing...
                </>
              ) : (
                <>
                  <Printer className="w-4 h-4 mr-2" />
                  Print Packing Slip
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
      case 'review':
        return renderReviewStep();
      case 'configure':
        return renderConfigureStep();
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
      title={`Print Packing Slip - ${orderId}`}
      size="lg"
    >
      <div className="space-y-6">
        <AsyncDataContainer isLoading={isLoading}>
        {/* Progress indicator */}
        <div className="flex items-center justify-center space-x-2">
          <div className={`flex items-center ${currentStep === 'review' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs ${currentStep === 'review' ? 'border-primary bg-primary text-white' : currentStep === 'configure' || currentStep === 'preview' ? 'border-primary bg-primary text-white' : 'border-muted-foreground'}`}>
              1
            </div>
            <span className="ml-2 text-sm">Review</span>
          </div>
          <div className="w-8 h-px bg-muted-foreground" />
          <div className={`flex items-center ${currentStep === 'configure' ? 'text-primary' : currentStep === 'preview' ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs ${currentStep === 'configure' ? 'border-primary bg-primary text-white' : currentStep === 'preview' ? 'border-primary bg-primary text-white' : 'border-muted-foreground'}`}>
              2
            </div>
            <span className="ml-2 text-sm">Configure</span>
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
