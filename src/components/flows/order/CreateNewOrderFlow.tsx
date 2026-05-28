import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { 
  Plus, 
  Package, 
  User, 
  Calendar,
  MapPin,
  CheckCircle,
  X,
  Search,
  Building,
  Phone,
  Mail,
  Clock,
  AlertTriangle
} from "lucide-react";
import { UserRole } from "../../../App";

interface CreateNewOrderFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  category: string;
}

export function CreateNewOrderFlow({ onBack, onClose, currentRole }: CreateNewOrderFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [currentStep, setCurrentStep] = useState(1);
  const [orderData, setOrderData] = useState({
    merchantId: "",
    merchantName: "",
    contactPerson: "",
    contactEmail: "",
    contactPhone: "",
    shippingAddress: "",
    priority: "medium",
    requestedDelivery: "",
    specialInstructions: "",
    items: [] as OrderItem[]
  });
  const [newItem, setNewItem] = useState({
    sku: "",
    name: "",
    quantity: 1,
    category: ""
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [creationProgress, setCreationProgress] = useState(0);

  // Mock product catalog
  const products = [
    { sku: "POS-001", name: "POS Terminal Model X1", category: "Terminals" },
    { sku: "CR-002", name: "Card Reader Pro", category: "Accessories" },
    { sku: "RP-003", name: "Receipt Printer 80mm", category: "Printers" },
    { sku: "TAB-004", name: "Tablet POS Stand", category: "Accessories" },
    { sku: "SC-005", name: "Barcode Scanner Wireless", category: "Scanners" },
    { sku: "CD-006", name: "Cash Drawer Heavy Duty", category: "Accessories" }
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddItem = (product: typeof products[0]) => {
    const existingIndex = orderData.items.findIndex(item => item.sku === product.sku);
    
    if (existingIndex >= 0) {
      const updatedItems = [...orderData.items];
      updatedItems[existingIndex].quantity += 1;
      setOrderData(prev => ({ ...prev, items: updatedItems }));
    } else {
      setOrderData(prev => ({
        ...prev,
        items: [...prev.items, { ...product, quantity: 1 }]
      }));
    }
  };

  const handleRemoveItem = (sku: string) => {
    setOrderData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.sku !== sku)
    }));
  };

  const handleQuantityChange = (sku: string, quantity: number) => {
    if (quantity < 1) return;
    
    setOrderData(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.sku === sku ? { ...item, quantity } : item
      )
    }));
  };

  const handleCreateOrder = async () => {
    setIsCreating(true);
    setCurrentStep(4);
    setCreationProgress(0);

    // Simulate order creation steps
    const steps = [
      { progress: 25, message: "Validating order data..." },
      { progress: 50, message: "Checking inventory availability..." },
      { progress: 75, message: "Creating order record..." },
      { progress: 100, message: "Order created successfully!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setCreationProgress(step.progress);
    }

    setIsCreating(false);
    setCurrentStep(5);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Merchant Information</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="merchantId">Merchant ID</Label>
                  <Input
                    id="merchantId"
                    value={orderData.merchantId}
                    onChange={(e) => setOrderData(prev => ({ ...prev, merchantId: e.target.value }))}
                    placeholder="Enter merchant ID (e.g., MER-001)"
                  />
                </div>
                
                <div>
                  <Label htmlFor="merchantName">Merchant Name</Label>
                  <Input
                    id="merchantName"
                    value={orderData.merchantName}
                    onChange={(e) => setOrderData(prev => ({ ...prev, merchantName: e.target.value }))}
                    placeholder="Enter merchant business name"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="contactPerson">Contact Person</Label>
                  <Input
                    id="contactPerson"
                    value={orderData.contactPerson}
                    onChange={(e) => setOrderData(prev => ({ ...prev, contactPerson: e.target.value }))}
                    placeholder="Primary contact name"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contactEmail">Email</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={orderData.contactEmail}
                      onChange={(e) => setOrderData(prev => ({ ...prev, contactEmail: e.target.value }))}
                      placeholder="contact@merchant.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="contactPhone">Phone</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={orderData.contactPhone}
                      onChange={(e) => setOrderData(prev => ({ ...prev, contactPhone: e.target.value }))}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="shippingAddress">Shipping Address</Label>
                  <Textarea
                    id="shippingAddress"
                    value={orderData.shippingAddress}
                    onChange={(e) => setOrderData(prev => ({ ...prev, shippingAddress: e.target.value }))}
                    placeholder="Complete shipping address including city, state, and ZIP code"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Add Products</h3>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search products by name or SKU..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <AsyncDataContainer
                isLoading={isLoading}
                isEmpty={filteredProducts.length === 0}
                error={error ? toAppError(error) : null}
                skeletonType="list"
                skeletonCount={3}
                emptyState={{
                  icon: Package,
                  title: "No Products",
                  description: "No products found matching your search",
                  variant: "default" as const,
                }}
              >
                <div className="grid gap-3 max-h-64 overflow-y-auto">
                  {filteredProducts.map((product) => (
                  <div
                    key={product.sku}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted cursor-pointer"
                    onClick={() => handleAddItem(product)}
                  >
                    <div>
                      <h4 className="font-medium text-foreground">{product.name}</h4>
                      <p className="text-sm text-muted-foreground">SKU: {product.sku} • {product.category}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-1" />
                      Add
                    </Button>
                    </div>
                  ))}
                </div>
              </AsyncDataContainer>
            </div>

            {orderData.items.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Selected Items</h3>
                <div className="space-y-3">
                  {orderData.items.map((item) => (
                    <div key={item.sku} className="flex items-center justify-between p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <div>
                        <h4 className="font-medium text-foreground">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.sku, item.quantity - 1)}
                          >
                            -
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.sku, item.quantity + 1)}
                          >
                            +
                          </Button>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveItem(item.sku)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Order Settings</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="priority">Priority Level</Label>
                  <Select value={orderData.priority} onValueChange={(value) => setOrderData(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="urgent">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="requestedDelivery">Requested Delivery Date</Label>
                  <Input
                    id="requestedDelivery"
                    type="date"
                    value={orderData.requestedDelivery}
                    onChange={(e) => setOrderData(prev => ({ ...prev, requestedDelivery: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="specialInstructions">Special Instructions</Label>
                  <Textarea
                    id="specialInstructions"
                    value={orderData.specialInstructions}
                    onChange={(e) => setOrderData(prev => ({ ...prev, specialInstructions: e.target.value }))}
                    placeholder="Any special handling, packaging, or delivery instructions..."
                    rows={3}
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Order Summary</h3>
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Merchant:</span>
                    <span className="font-medium">{orderData.merchantName || "Not specified"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Contact:</span>
                    <span className="font-medium">{orderData.contactPerson || "Not specified"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Items:</span>
                    <span className="font-medium">{orderData.items.length} products, {orderData.items.reduce((sum, item) => sum + item.quantity, 0)} total units</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Priority:</span>
                    <Badge className={
                      orderData.priority === 'urgent' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                      orderData.priority === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                      orderData.priority === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                      'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                    }>
                      {orderData.priority.toUpperCase()}
                    </Badge>
                  </div>
                  {orderData.requestedDelivery && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Delivery:</span>
                      <span className="font-medium">{new Date(orderData.requestedDelivery).toLocaleDateString()}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-3 max-w-md mx-auto">
              <Progress value={creationProgress} className="w-full" />
              <p className="text-sm text-muted-foreground">{creationProgress}% complete</p>
            </div>
          </div>
        );

      case 5:
        const orderId = `ORD-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
        return (
          <div className="space-y-6">
            <Card className="max-w-md mx-auto text-left">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Order Details
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-medium">{orderId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Merchant:</span>
                  <span className="font-medium">{orderData.merchantName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items:</span>
                  <span className="font-medium">{orderData.items.reduce((sum, item) => sum + item.quantity, 0)} units</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Priority:</span>
                  <Badge className={
                    orderData.priority === 'urgent' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                    orderData.priority === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                    orderData.priority === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                    'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                  }>
                    {orderData.priority.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Created:</span>
                  <span className="font-medium">{new Date().toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3 justify-center">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                View Order Details
              </Button>
              <Button variant="outline" onClick={onClose}>
                Create Another Order
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return orderData.merchantId && orderData.merchantName && orderData.contactPerson;
      case 2:
        return orderData.items.length > 0;
      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Progress Steps */}
      <div className="flex-shrink-0 px-6 py-4 border-b bg-muted">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= step 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-muted-foreground'
              }`}>
                {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
              </div>
              {step < 5 && (
                <div className={`w-8 h-0.5 mx-1 ${
                  currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-2">
          <p className="text-sm text-muted-foreground">
            {currentStep === 1 && "Merchant Info"}
            {currentStep === 2 && "Add Products"}
            {currentStep === 3 && "Review & Settings"}
            {currentStep === 4 && "Creating"}
            {currentStep === 5 && "Complete"}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Footer Actions */}
      {currentStep < 4 && (
        <div className="flex-shrink-0 border-t px-6 py-4">
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={currentStep === 1 ? onBack : () => setCurrentStep(currentStep - 1)}
            >
              {currentStep === 1 ? "Back" : "Previous"}
            </Button>
            {currentStep === 3 ? (
              <Button
                onClick={handleCreateOrder}
                disabled={!canProceed()}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Order
              </Button>
            ) : (
              <Button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={!canProceed()}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                Next
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
