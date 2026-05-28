import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { 
  Truck, 
  Package, 
  MapPin, 
  Calendar, 
  CheckCircle, 
  RefreshCw,
  ArrowRight,
  Scan,
  FileText,
  Clock,
  AlertTriangle,
  User,
  Phone,
  Mail,
  Copy,
  ExternalLink,
  Camera,
  Upload
} from "lucide-react";
import { UserRole } from "../../../App";

interface ShipOrderFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  orderId?: string;
  orderData?: {
    orderNumber: string;
    merchant: string;
    items: number;
    priority: 'low' | 'low' | 'medium' | 'high';
    value: number;
    shippingAddress: string;
    merchantEmail?: string;
    merchantPhone?: string;
    status: string;
  };
}

interface ShippingData {
  carrier: string;
  service: string;
  trackingNumber: string;
  packageWeight: string;
  packageDimensions: {
    length: string;
    width: string;
    height: string;
  };
  shippingCost: string;
  expectedDelivery: string;
  signature: boolean;
  insurance: boolean;
  notes: string;
}

const carriers = [
  { id: 'fedex', name: 'FedEx', services: ['Ground', 'Express', '2Day', 'Overnight'] },
  { id: 'ups', name: 'UPS', services: ['Ground', 'Next Day Air', '2nd Day Air', '3 Day Select'] },
  { id: 'usps', name: 'USPS', services: ['Ground', 'Priority', 'Express', 'Priority Express'] },
  { id: 'dhl', name: 'DHL', services: ['Ground', 'Express', 'Express 12:00', 'Express 9:00'] }
];

export function ShipOrderFlow({ onBack, onClose, currentRole, orderId, orderData }: ShipOrderFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [step, setStep] = useState<'review' | 'shipping' | 'processing' | 'success'>('review');
  const [shippingData, setShippingData] = useState<ShippingData>({
    carrier: '',
    service: '',
    trackingNumber: '',
    packageWeight: '',
    packageDimensions: { length: '', width: '', height: '' },
    shippingCost: '',
    expectedDelivery: '',
    signature: false,
    insurance: false,
    notes: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedCarrier, setSelectedCarrier] = useState<typeof carriers[0] | null>(null);

  const handleCarrierChange = (carrierId: string) => {
    const carrier = carriers.find(c => c.id === carrierId);
    setSelectedCarrier(carrier || null);
    setShippingData(prev => ({ 
      ...prev, 
      carrier: carrierId,
      service: '' // Reset service when carrier changes
    }));
  };

  const handleShip = async () => {
    setIsProcessing(true);
    setStep('processing');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setStep('success');
  };

  const generateTrackingNumber = () => {
    const tracking = Math.random().toString(36).substring(2, 15).toUpperCase();
    setShippingData(prev => ({ ...prev, trackingNumber: tracking }));
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-muted text-muted-foreground border-border',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700 border-blue-200 dark:border-blue-800',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700 border-orange-200 dark:border-orange-800',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700 border-red-200 dark:border-red-800'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const renderReviewStep = () => (
    <div className="space-y-6">
      {/* Order Summary */}
      <Card>
        <CardHeader className="pb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Package className="h-4 w-4" />
            Order Ready for Shipping
          </h3>
        </CardHeader>
        <CardContent className="space-y-4">
          {orderData && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">{orderData.orderNumber}</h4>
                  <p className="text-sm text-muted-foreground">{orderData.merchant}</p>
                </div>
                <Badge variant="outline" className={getPriorityColor(orderData.priority)}>
                  {orderData.priority} priority
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span>{orderData.items} items</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>${orderData.value.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Shipping Address:</p>
                      <p className="text-sm text-muted-foreground">{orderData.shippingAddress}</p>
                    </div>
                  </div>
                  
                  {orderData.merchantEmail && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{orderData.merchantEmail}</span>
                    </div>
                  )}
                  
                  {orderData.merchantPhone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{orderData.merchantPhone}</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Pre-shipping Checklist */}
      <Card>
        <CardHeader className="pb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Pre-Shipping Checklist
          </h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { label: 'All items picked and verified', checked: true },
              { label: 'Items properly packaged', checked: true },
              { label: 'Package weight measured', checked: true },
              { label: 'Shipping label ready', checked: false },
              { label: 'Insurance selected (if needed)', checked: false }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                  item.checked 
                    ? 'bg-transparent dark:bg-green-950/30 border-green-300' 
                    : 'bg-muted border-border'
                }`}>
                  {item.checked && <CheckCircle className="h-3 w-3 text-green-600" />}
                </div>
                <span className={`text-sm ${
                  item.checked ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="h-auto p-4">
          <div className="text-center">
            <Camera className="h-5 w-5 mx-auto mb-1" />
            <div className="text-xs">Take Photo</div>
          </div>
        </Button>
        <Button variant="outline" className="h-auto p-4">
          <div className="text-center">
            <Scan className="h-5 w-5 mx-auto mb-1" />
            <div className="text-xs">Scan Items</div>
          </div>
        </Button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Cancel
        </Button>
        <Button 
          onClick={() => setStep('shipping')} 
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          <Truck className="h-4 w-4 mr-2" />
          Configure Shipping
        </Button>
      </div>
    </div>
  );

  const renderShippingStep = () => (
    <div className="space-y-6">
      <div className="text-center pb-4 border-b">
        <h3 className="font-semibold text-foreground">Shipping Configuration</h3>
        <p className="text-sm text-muted-foreground mt-1">Configure shipping details and carrier</p>
      </div>

      <div className="space-y-4">
        {/* Carrier Selection */}
        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Shipping Carrier
          </label>
          <Select value={shippingData.carrier} onValueChange={handleCarrierChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select carrier..." />
            </SelectTrigger>
            <SelectContent>
              {carriers.map((carrier) => (
                <SelectItem key={carrier.id} value={carrier.id}>
                  {carrier.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Service Selection */}
        {selectedCarrier && (
          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-2">
              Service Type
            </label>
            <Select value={shippingData.service} onValueChange={(value) => 
              setShippingData(prev => ({ ...prev, service: value }))
            }>
              <SelectTrigger>
                <SelectValue placeholder="Select service..." />
              </SelectTrigger>
              <SelectContent>
                {selectedCarrier.services.map((service) => (
                  <SelectItem key={service} value={service}>
                    {selectedCarrier.name} {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Tracking Number */}
        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Tracking Number
          </label>
          <div className="flex gap-2">
            <Input
              placeholder="Enter tracking number..."
              value={shippingData.trackingNumber}
              onChange={(e) => setShippingData(prev => ({ ...prev, trackingNumber: e.target.value }))}
              className="flex-1"
            />
            <Button variant="outline" onClick={generateTrackingNumber}>
              Generate
            </Button>
          </div>
        </div>

        {/* Package Details */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-2">
              Weight (lbs)
            </label>
            <Input
              type="number"
              placeholder="0.0"
              value={shippingData.packageWeight}
              onChange={(e) => setShippingData(prev => ({ ...prev, packageWeight: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground block mb-2">
              Shipping Cost
            </label>
            <Input
              type="number"
              placeholder="0.00"
              value={shippingData.shippingCost}
              onChange={(e) => setShippingData(prev => ({ ...prev, shippingCost: e.target.value }))}
            />
          </div>
        </div>

        {/* Package Dimensions */}
        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Dimensions (inches)
          </label>
          <div className="grid grid-cols-3 gap-2">
            <Input
              placeholder="Length"
              value={shippingData.packageDimensions.length}
              onChange={(e) => setShippingData(prev => ({ 
                ...prev, 
                packageDimensions: { ...prev.packageDimensions, length: e.target.value }
              }))}
            />
            <Input
              placeholder="Width"
              value={shippingData.packageDimensions.width}
              onChange={(e) => setShippingData(prev => ({ 
                ...prev, 
                packageDimensions: { ...prev.packageDimensions, width: e.target.value }
              }))}
            />
            <Input
              placeholder="Height"
              value={shippingData.packageDimensions.height}
              onChange={(e) => setShippingData(prev => ({ 
                ...prev, 
                packageDimensions: { ...prev.packageDimensions, height: e.target.value }
              }))}
            />
          </div>
        </div>

        {/* Expected Delivery */}
        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Expected Delivery Date
          </label>
          <Input
            type="date"
            value={shippingData.expectedDelivery}
            onChange={(e) => setShippingData(prev => ({ ...prev, expectedDelivery: e.target.value }))}
          />
        </div>

        {/* Additional Options */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="signature"
              checked={shippingData.signature}
              onChange={(e) => setShippingData(prev => ({ ...prev, signature: e.target.checked }))}
              className="rounded border-border"
            />
            <label htmlFor="signature" className="text-sm font-medium text-muted-foreground">
              Signature Required
            </label>
          </div>
          
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="insurance"
              checked={shippingData.insurance}
              onChange={(e) => setShippingData(prev => ({ ...prev, insurance: e.target.checked }))}
              className="rounded border-border"
            />
            <label htmlFor="insurance" className="text-sm font-medium text-muted-foreground">
              Add Insurance Coverage
            </label>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Shipping Notes (Optional)
          </label>
          <Textarea
            placeholder="Add any special instructions or notes..."
            value={shippingData.notes}
            onChange={(e) => setShippingData(prev => ({ ...prev, notes: e.target.value }))}
            className="min-h-20"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep('review')} className="flex-1">
          Back
        </Button>
        <Button 
          onClick={handleShip}
          disabled={!shippingData.carrier || !shippingData.service || !shippingData.trackingNumber}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          Ship Order
        </Button>
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="space-y-6 text-center py-8">
      <div className="flex justify-center">
        <RefreshCw className="h-12 w-12 text-blue-600 animate-spin" />
      </div>
      <div>
        <h3 className="font-semibold text-foreground">Processing Shipment</h3>
        <p className="text-sm text-muted-foreground mt-1">Creating shipping label and updating order status...</p>
      </div>
      <div className="space-y-2">
        <div className="text-xs text-muted-foreground">• Generating shipping label</div>
        <div className="text-xs text-muted-foreground">• Updating order status</div>
        <div className="text-xs text-muted-foreground">• Sending tracking notification</div>
        <div className="text-xs text-muted-foreground">• Creating delivery confirmation</div>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="space-y-6 text-center py-8">
      <div className="flex justify-center">
        <CheckCircle className="h-12 w-12 text-green-600" />
      </div>
      <div>
        <h3 className="font-semibold text-foreground">Order Shipped Successfully!</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Order {orderData?.orderNumber} is now on its way
        </p>
      </div>

      <Card className="text-left">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Status:</span>
            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Shipped</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Carrier:</span>
            <span className="text-sm text-foreground">{selectedCarrier?.name} {shippingData.service}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Tracking Number:</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono text-foreground">{shippingData.trackingNumber}</span>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>
          {shippingData.expectedDelivery && (
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Expected Delivery:</span>
              <span className="text-sm text-foreground">{shippingData.expectedDelivery}</span>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-3">
          <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="text-left">
            <h4 className="font-medium text-blue-900">Next Steps</h4>
            <div className="text-sm text-blue-700 mt-1 space-y-1">
              <p>• Merchant has been notified with tracking information</p>
              <p>• Shipping label has been generated and is ready for pickup</p>
              <p>• Order status updated to "Shipped" in the system</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onClose} className="flex-1">
          Close
        </Button>
        <Button 
          onClick={onClose}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          View Shipment Details
          <ExternalLink className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-transparent dark:bg-green-950/30 rounded-lg">
            <Truck className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Ship Order</h2>
            <p className="text-sm text-muted-foreground">Configure shipping and send order</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          {step === 'review' && renderReviewStep()}
          {step === 'shipping' && renderShippingStep()}
          {step === 'processing' && renderProcessingStep()}
          {step === 'success' && renderSuccessStep()}
        </div>
      </ScrollArea>
    </div>
  );
}
