import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { Checkbox } from "../../ui/checkbox";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Search,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Camera,
  X,
  Package,
  RotateCcw,
  RefreshCw,
  Store,
  ShoppingBag,
  Info
} from "lucide-react";
import { toast } from "sonner";

interface ReplacementOrder {
  id: string;
  merchantId?: string;
  merchantName: string;
  originalOrderId: string;
  items?: OrderItem[];
  itemsToReplace?: string;
  returnReason?: string;
  notes?: string;
  replacementStatus?: string;
  requestedDate?: string;
  location?: string;
  assignedTo?: string;
  priority?: string;
  reason?: string;
  itemCount?: number;
}

interface MerchantReturnFlowProps {
  onBack: () => void;
  onCreateReplacementOrder?: (order: ReplacementOrder) => void;
}

interface Merchant {
  id: string;
  name: string;
  totalOrders: number;
  location: string;
}

interface Order {
  id: string;
  merchantId: string;
  merchantName: string;
  date: string;
  status: string;
  totalItems: number;
  totalValue: string;
}

interface OrderItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: string;
}

type ReturnType = 'refund' | 'replacement' | null;
type Step = 'merchant-selection' | 'order-selection' | 'return-type' | 'item-selection' | 'details' | 'confirmation';

const mockMerchants: Merchant[] = [
  { id: 'M001', name: 'TechStore Plus', totalOrders: 45, location: 'Downtown' },
  { id: 'M002', name: 'Digital Hub', totalOrders: 32, location: 'Northside' },
  { id: 'M003', name: 'Smart Retail Co.', totalOrders: 28, location: 'Westend' },
  { id: 'M004', name: 'POS Solutions Inc.', totalOrders: 56, location: 'Central' },
  { id: 'M005', name: 'Retail Pro Store', totalOrders: 19, location: 'Eastside' },
  { id: 'M006', name: 'Commerce Junction', totalOrders: 41, location: 'Southside' },
];

const mockOrders: Order[] = [
  { id: 'ORD-2024-1001', merchantId: 'M001', merchantName: 'TechStore Plus', date: '2024-10-20', status: 'Delivered', totalItems: 5, totalValue: '$2,450' },
];

const mockOrderItems: OrderItem[] = [
  { id: 'ITEM-001', name: 'Verifone V240m POS Terminal', sku: 'VF-V240M', quantity: 2, price: '$450' },
  { id: 'ITEM-002', name: 'Epson TM-T88VI Receipt Printer', sku: 'EP-T88VI', quantity: 1, price: '$350' },
  { id: 'ITEM-003', name: 'Honeywell 1900 Barcode Scanner', sku: 'HW-1900', quantity: 2, price: '$280' },
  { id: 'ITEM-004', name: 'APG Cash Drawer Series 4000', sku: 'APG-4000', quantity: 1, price: '$220' },
  { id: 'ITEM-005', name: 'Ingenico Move 5000 Payment Device', sku: 'ING-M5000', quantity: 1, price: '$520' },
];

export function MerchantReturnFlow({ onBack, onCreateReplacementOrder }: MerchantReturnFlowProps) {
  const [currentStep, setCurrentStep] = useState<Step>('merchant-selection');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [returnType, setReturnType] = useState<ReturnType>(null);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [returnReason, setReturnReason] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [refundConfirmed, setRefundConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const filteredMerchants = mockMerchants.filter(merchant =>
    merchant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    merchant.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const merchantOrders = selectedMerchant
    ? mockOrders.filter(order => order.merchantId === selectedMerchant.id)
    : [];

  const handleMerchantSelect = (merchant: Merchant) => {
    setSelectedMerchant(merchant);
    setCurrentStep('order-selection');
  };

  const handleOrderSelect = (order: Order) => {
    setSelectedOrder(order);
    setCurrentStep('return-type');
  };

  const handleReturnTypeSelect = (type: ReturnType) => {
    setReturnType(type);
    setCurrentStep('item-selection');
  };

  const handleItemToggle = (itemId: string) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelectAllItems = () => {
    if (selectedItems.length === mockOrderItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(mockOrderItems.map(item => item.id));
    }
  };

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPhotos: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPhotos.push(reader.result as string);
          if (newPhotos.length === files.length) {
            setPhotos(prev => [...prev, ...newPhotos]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (returnType === 'refund' && !refundConfirmed) {
      toast.error('Please confirm manual refund processing');
      return;
    }

    if (!returnReason.trim()) {
      toast.error('Please provide a reason for return');
      return;
    }

    // Create replacement order if replacement type selected
    if (returnType === 'replacement' && onCreateReplacementOrder) {
      // Generate replacement order from merchant return
      const replacementOrder = {
        id: `REP-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000).padStart(5, '0')}`,
        merchantName: selectedMerchant?.name || 'Unknown Merchant',
        originalOrderId: selectedOrder?.id || 'N/A',
        itemsToReplace: selectedItems.map(id => {
          const item = mockOrderItems.find(item => item.id === id);
          return item ? `${item.name} (SKU: ${item.sku})` : id;
        }).join(', '),
        replacementStatus: "pending",
        requestedDate: new Date().toLocaleString('en-US', { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit', 
          hour: '2-digit', 
          minute: '2-digit', 
          hour12: true 
        }),
        location: selectedMerchant?.location || 'N/A',
        assignedTo: "Unassigned",
        priority: "medium",
        reason: returnReason || 'Merchant return replacement request',
        itemCount: selectedItems.length
      };

      // Notify parent component
      onCreateReplacementOrder(replacementOrder);

      toast.success("Replacement order created", {
        description: `Order ${replacementOrder.id} created for ${replacementOrder.itemsToReplace.split(',').length} item(s)`
      });
    }

    setCurrentStep('confirmation');
  };

  const handleComplete = () => {
    const actionType = returnType === 'refund' ? 'Refund' : 'Replacement';
    toast.success(`${actionType} request submitted successfully`);
    onBack();
  };

  const renderStepIndicator = () => {
    const steps = [
      { key: 'merchant-selection', label: 'Merchant' },
      { key: 'order-selection', label: 'Order' },
      { key: 'return-type', label: 'Type' },
      { key: 'item-selection', label: 'Items' },
      { key: 'details', label: 'Details' },
      { key: 'confirmation', label: 'Confirm' }
    ];

    const currentIndex = steps.findIndex(s => s.key === currentStep);

    return (
      <div className="flex items-center justify-between mb-6 px-4">
        {steps.map((step, index) => (
          <div key={step.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors ${
                  index <= currentIndex
                    ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white'
                    : 'bg-gray-200 text-muted-foreground'
                }`}
              >
                {index < currentIndex ? <CheckCircle className="w-4 h-4" /> : index + 1}
              </div>
              <span className={`text-xs mt-1 ${index <= currentIndex ? 'text-foreground' : 'text-muted-foreground'}`}>
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-2 transition-colors ${
                  index < currentIndex ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-xl flex items-center justify-center">
              <RotateCcw className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg">Merchant Return & Refund</h2>
              <p className="text-sm text-muted-foreground">Process merchant returns and replacements</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onBack}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Step Indicator */}
      {renderStepIndicator()}

      {/* Content */}
      <ScrollArea className="flex-1 px-4">
        <div className="pb-4">
          {/* Merchant Selection */}
          {currentStep === 'merchant-selection' && (
            <div className="space-y-4">
              <Alert className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Select the merchant who is requesting a return or refund for their order.
                </AlertDescription>
              </Alert>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search merchants by name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <AsyncDataContainer
                isLoading={isLoading}
              >
                <div className="grid grid-cols-1 gap-3">
                  {filteredMerchants.map((merchant) => (
                    <Card
                      key={merchant.id}
                      className="cursor-pointer hover:border-[#747ED1] transition-all hover:shadow-md"
                      onClick={() => handleMerchantSelect(merchant)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                              <Store className="w-5 h-5 text-[#747ED1]" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm">{merchant.name}</span>
                                <Badge variant="outline" className="text-xs">
                                  {merchant.id}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 mt-1">
                                <span className="text-xs text-muted-foreground">{merchant.location}</span>
                                <span className="text-xs text-muted-foreground">
                                  {merchant.totalOrders} orders
                                </span>
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </AsyncDataContainer>
            </div>
          )}

          {/* Order Selection */}
          {currentStep === 'order-selection' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <Store className="w-4 h-4 text-[#747ED1]" />
                <span className="text-sm">{selectedMerchant?.name}</span>
                <Badge variant="outline" className="text-xs ml-auto">
                  {merchantOrders.length} orders
                </Badge>
              </div>

              <Alert className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Select the order that needs to be returned or refunded.
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 gap-3">
                {merchantOrders.map((order) => (
                  <Card
                    key={order.id}
                    className="cursor-pointer hover:border-[#747ED1] transition-all hover:shadow-md"
                    onClick={() => handleOrderSelect(order)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
                            <ShoppingBag className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm">{order.id}</span>
                              <Badge variant="outline" className="text-xs bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800">
                                {order.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-xs text-muted-foreground">{order.date}</span>
                              <span className="text-xs text-muted-foreground">
                                {order.totalItems} items
                              </span>
                              <span className="text-xs">{order.totalValue}</span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button
                variant="outline"
                onClick={() => setCurrentStep('merchant-selection')}
                className="w-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Change Merchant
              </Button>
            </div>
          )}

          {/* Return Type Selection */}
          {currentStep === 'return-type' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <ShoppingBag className="w-4 h-4 text-green-600" />
                <span className="text-sm">{selectedOrder?.id}</span>
                <Badge variant="outline" className="text-xs ml-auto">
                  {selectedOrder?.merchantName}
                </Badge>
              </div>

              <Alert className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Choose whether this is a complete refund or a replacement request.
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 gap-4">
                <Card
                  className={`cursor-pointer transition-all ${
                    returnType === 'refund'
                      ? 'border-[#747ED1] shadow-md bg-gradient-to-br from-purple-50 to-blue-50'
                      : 'hover:border-[#747ED1] hover:shadow-md'
                  }`}
                  onClick={() => handleReturnTypeSelect('refund')}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <RotateCcw className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1">Complete Refund</h3>
                        <p className="text-sm text-muted-foreground">
                          Process a full refund for the order. Merchant will receive their money back.
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">Manual Process</Badge>
                          <Badge variant="outline" className="text-xs">Requires Confirmation</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card
                  className={`cursor-pointer transition-all ${
                    returnType === 'replacement'
                      ? 'border-[#747ED1] shadow-md bg-gradient-to-br from-purple-50 to-blue-50'
                      : 'hover:border-[#747ED1] hover:shadow-md'
                  }`}
                  onClick={() => handleReturnTypeSelect('replacement')}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <RefreshCw className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1">Replacement Request</h3>
                        <p className="text-sm text-muted-foreground">
                          Replace defective or damaged items with new ones. No refund needed.
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">Item Exchange</Badge>
                          <Badge variant="outline" className="text-xs">Same Product</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Button
                variant="outline"
                onClick={() => setCurrentStep('order-selection')}
                className="w-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Change Order
              </Button>
            </div>
          )}

          {/* Item Selection */}
          {currentStep === 'item-selection' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                {returnType === 'refund' ? (
                  <RotateCcw className="w-4 h-4 text-red-600" />
                ) : (
                  <RefreshCw className="w-4 h-4 text-blue-600" />
                )}
                <span className="text-sm capitalize">{returnType}</span>
                <Badge variant="outline" className="text-xs ml-auto">
                  {selectedOrder?.id}
                </Badge>
              </div>

              <Alert className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Select the items to {returnType === 'refund' ? 'refund' : 'replace'}. You can select all or specific items.
                </AlertDescription>
              </Alert>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm">
                  {selectedItems.length} of {mockOrderItems.length} items selected
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSelectAllItems}
                >
                  {selectedItems.length === mockOrderItems.length ? 'Deselect All' : 'Select All'}
                </Button>
              </div>

              <AsyncDataContainer
                isLoading={isLoading}
              >
                <div className="space-y-2">
                  {mockOrderItems.map((item) => (
                    <Card
                      key={item.id}
                      className={`cursor-pointer transition-all ${
                        selectedItems.includes(item.id)
                          ? 'border-[#747ED1] bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20'
                          : 'hover:border-border'
                      }`}
                      onClick={() => handleItemToggle(item.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={selectedItems.includes(item.id)}
                            onCheckedChange={() => handleItemToggle(item.id)}
                            onClick={(e) => e.stopPropagation()}
                          />
                          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                            <Package className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm truncate">{item.name}</div>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-muted-foreground">{item.sku}</span>
                              <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                              <span className="text-xs">{item.price}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </AsyncDataContainer>

              <Button
                onClick={() => setCurrentStep('details')}
                className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                disabled={selectedItems.length === 0}
              >
                Continue to Details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <Button
                variant="outline"
                onClick={() => setCurrentStep('return-type')}
                className="w-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Change Return Type
              </Button>
            </div>
          )}

          {/* Details */}
          {currentStep === 'details' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <span className="text-sm">{selectedItems.length} items selected</span>
                <Badge variant="outline" className="text-xs ml-auto capitalize">
                  {returnType}
                </Badge>
              </div>

              <div className="space-y-2">
                <label className="text-sm">
                  Reason for {returnType === 'refund' ? 'Refund' : 'Replacement'} *
                </label>
                <textarea
                  className="w-full p-3 border rounded-lg resize-none text-sm"
                  rows={4}
                  placeholder={`Describe why the ${returnType === 'refund' ? 'refund' : 'replacement'} is needed...`}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm">Supporting Photos (Optional)</label>
                <label htmlFor="return-photo-input">
                  <Input
                    id="return-photo-input"
                    type="file"
                    accept="image/*"
                    multiple
                    capture="environment"
                    onChange={handlePhotoCapture}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => document.getElementById('return-photo-input')?.click()}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Add Photos
                  </Button>
                </label>

                {photos.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {photos.map((photo, index) => (
                      <div key={index} className="relative">
                        <img
                          src={photo}
                          alt={`Photo ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <Button
                          size="sm"
                          variant="destructive"
                          className="absolute top-1 right-1 h-6 w-6 p-0"
                          onClick={() => handleRemovePhoto(index)}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {returnType === 'refund' && (
                <Alert className="border-amber-200 bg-amber-50">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-3">
                      <p className="text-sm">
                        Refund processing is manual and must be completed outside the system.
                      </p>
                      <Separator className="bg-amber-200" />
                      <label className="flex items-start gap-2 cursor-pointer">
                        <Checkbox
                          checked={refundConfirmed}
                          onCheckedChange={(checked) => setRefundConfirmed(checked as boolean)}
                        />
                        <span className="text-sm">
                          I confirm that I will manually process the refund for this order and update the merchant accordingly.
                        </span>
                      </label>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                disabled={!returnReason.trim() || (returnType === 'refund' && !refundConfirmed)}
              >
                Review & Submit
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              <Button
                variant="outline"
                onClick={() => setCurrentStep('item-selection')}
                className="w-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Item Selection
              </Button>
            </div>
          )}

          {/* Confirmation */}
          {currentStep === 'confirmation' && (
            <div className="space-y-6">
              <div className="flex flex-col items-center justify-center py-8">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="mb-2 text-center">
                  {returnType === 'refund' ? 'Refund' : 'Replacement'} Request Submitted
                </h3>
                <p className="text-sm text-muted-foreground text-center max-w-md">
                  The {returnType === 'refund' ? 'refund' : 'replacement'} request has been successfully submitted and will be processed.
                </p>
              </div>

              <Card className="bg-gradient-to-br from-gray-50 to-slate-50">
                <CardHeader>
                  <CardTitle className="text-sm">Request Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Merchant:</span>
                    <span>{selectedMerchant?.name}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span>{selectedOrder?.id}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Type:</span>
                    <Badge className="capitalize">{returnType}</Badge>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Items:</span>
                    <span>{selectedItems.length} items</span>
                  </div>
                  {returnType === 'refund' && (
                    <>
                      <Separator />
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Refund Status:</span>
                        <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                          Manual Processing Required
                        </Badge>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {returnType === 'refund' && (
                <Alert className="border-amber-200 bg-amber-50">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    Remember to manually process the refund and notify the merchant once completed.
                  </AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleComplete}
                className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete
              </Button>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
