import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  RefreshCw, 
  Package,
  Search,
  CheckCircle,
  X,
  AlertTriangle,
  User,
  Clock,
  DollarSign,
  Scan,
  Eye,
  MessageSquare
} from "lucide-react";
import { UserRole } from "../../../App";
import { Order } from "../../../types";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  category: string;
  status: string;
}

interface SubstituteProduct extends OrderItem {
  inStock: number;
  compatibility: string;
  priceDifference: number;
  features: string[];
}

interface SubstitutionRequestFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  currentRole: UserRole;
}

export function SubstitutionRequestFlow({ open, onOpenChange, order, currentRole }: SubstitutionRequestFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedItem, setSelectedItem] = useState<OrderItem | null>(null);
  const [substitutionReason, setSubstitutionReason] = useState("");
  const [selectedSubstitute, setSelectedSubstitute] = useState<SubstituteProduct | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [requestNotes, setRequestNotes] = useState("");
  const [merchantApprovalRequired, setMerchantApprovalRequired] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!open || !order) return null;

  // Mock order items that might need substitution
  const orderItems = [
    {
      id: "SKU-001",
      name: "POS Terminal Model X200",
      quantity: 2,
      unitPrice: 899.99,
      category: "POS Terminals",
      status: "out-of-stock"
    },
    {
      id: "SKU-002", 
      name: "Receipt Printer TP-80",
      quantity: 3,
      unitPrice: 249.99,
      category: "Printers",
      status: "damaged"
    },
    {
      id: "SKU-003",
      name: "Barcode Scanner BS-100",
      quantity: 1,
      unitPrice: 199.99,
      category: "Scanners", 
      status: "discontinued"
    }
  ];

  // Mock substitute products
  const substituteProducts = [
    {
      id: "SKU-101",
      name: "POS Terminal Model X300 (Upgraded)",
      unitPrice: 999.99,
      category: "POS Terminals",
      inStock: 15,
      compatibility: "Full",
      priceDifference: 100.00,
      features: ["Faster processor", "Better display", "Wireless connectivity"]
    },
    {
      id: "SKU-102",
      name: "POS Terminal Model X150 (Basic)",
      unitPrice: 799.99,
      category: "POS Terminals", 
      inStock: 8,
      compatibility: "Partial",
      priceDifference: -100.00,
      features: ["Basic functionality", "Wired only", "Standard display"]
    },
    {
      id: "SKU-201",
      name: "Receipt Printer TP-90 (Enhanced)",
      unitPrice: 279.99,
      category: "Printers",
      inStock: 12,
      compatibility: "Full",
      priceDifference: 30.00,
      features: ["Faster printing", "Better paper handling", "Network enabled"]
    }
  ];

  const substitutionReasons = [
    { value: "out-of-stock", label: "Out of Stock" },
    { value: "damaged", label: "Damaged Inventory" },
    { value: "discontinued", label: "Product Discontinued" },
    { value: "quality-issue", label: "Quality Issue" },
    { value: "supplier-delay", label: "Supplier Delay" },
    { value: "merchant-request", label: "Merchant Request" },
    { value: "other", label: "Other" }
  ];

  const filteredSubstitutes = substituteProducts.filter(product =>
    selectedItem && (
      product.category === selectedItem.category ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.id.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const calculatePriceImpact = () => {
    if (!selectedItem || !selectedSubstitute) return 0;
    return (selectedSubstitute.unitPrice - selectedItem.unitPrice) * selectedItem.quantity;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Substitution Request</h3>
              <p className="text-muted-foreground">Select item that needs substitution</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <AsyncDataContainer
                  isLoading={isLoading}
                >
                  <div className="space-y-3">
                    {orderItems.map((item) => (
                      <div
                        key={item.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedItem?.id === item.id
                            ? 'border-orange-500 bg-transparent dark:bg-orange-950/20'
                            : 'border-border hover:border-border'
                        }`}
                        onClick={() => setSelectedItem(item)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-card rounded border flex items-center justify-center">
                              <Package className="w-6 h-6 text-muted-foreground" />
                            </div>
                            <div>
                              <div className="font-medium text-foreground">{item.name}</div>
                              <div className="text-sm text-muted-foreground">
                                SKU: {item.id} | Qty: {item.quantity} | ${item.unitPrice} each
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={`text-xs ${
                              item.status === "out-of-stock" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                              item.status === "damaged" ? "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" :
                              "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
                            }`}>
                              {item.status.replace('-', ' ')}
                            </Badge>
                            {selectedItem?.id === item.id && (
                              <CheckCircle className="w-5 h-5 text-orange-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </AsyncDataContainer>
              </CardContent>
            </Card>

            {selectedItem && (
              <Card>
                <CardHeader>
                  <CardTitle>Substitution Reason</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Reason for Substitution</Label>
                    <Select value={substitutionReason} onValueChange={setSubstitutionReason}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select reason" />
                      </SelectTrigger>
                      <SelectContent>
                        {substitutionReasons.map((reason) => (
                          <SelectItem key={reason.value} value={reason.value}>
                            {reason.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="requestNotes">Additional Notes</Label>
                    <Textarea
                      id="requestNotes"
                      placeholder="Provide additional details about the substitution need..."
                      value={requestNotes}
                      onChange={(e) => setRequestNotes(e.target.value)}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">Select Substitute</h3>
              <p className="text-muted-foreground">Choose an alternative product</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Original Item</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="w-12 h-12 bg-card rounded border flex items-center justify-center">
                    <Package className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{selectedItem?.name}</div>
                    <div className="text-sm text-muted-foreground">
                      SKU: {selectedItem?.id} | ${selectedItem?.unitPrice} each
                    </div>
                  </div>
                  <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 text-xs">
                    {substitutionReason.replace('-', ' ')}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Search Substitutes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search for substitute products..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <AsyncDataContainer
                  isLoading={isLoading}
                >
                  <div className="space-y-3">
                    {filteredSubstitutes.map((substitute) => (
                      <div
                        key={substitute.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedSubstitute?.id === substitute.id
                            ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                            : 'border-border hover:border-border'
                        }`}
                        onClick={() => setSelectedSubstitute(substitute as any)}
                      >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-card rounded border flex items-center justify-center">
                            <Package className="w-6 h-6 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{substitute.name}</div>
                            <div className="text-sm text-muted-foreground">
                              SKU: {substitute.id} | ${substitute.unitPrice} each
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={`text-xs ${
                            substitute.compatibility === "Full" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                            "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
                          }`}>
                            {substitute.compatibility} Match
                          </Badge>
                          <div className={`text-sm mt-1 ${
                            substitute.priceDifference > 0 ? "text-red-600" : "text-green-600"
                          }`}>
                            {substitute.priceDifference > 0 ? '+' : ''}${substitute.priceDifference.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div>In Stock: {substitute.inStock}</div>
                        <div>Category: {substitute.category}</div>
                      </div>

                      <div className="mt-2">
                        <div className="text-sm font-medium text-muted-foreground mb-1">Key Features:</div>
                        <div className="flex flex-wrap gap-1">
                          {substitute.features.slice(0, 2).map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {substitute.features.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{substitute.features.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      {selectedSubstitute?.id === substitute.id && (
                        <div className="mt-2 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-sm text-blue-600 font-medium">Selected</span>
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

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">Review Substitution</h3>
              <p className="text-muted-foreground">Confirm substitution details</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Substitution Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="text-sm font-medium text-muted-foreground mb-2">Original Item</div>
                      <div className="font-medium text-foreground">{selectedItem?.name}</div>
                      <div className="text-sm text-muted-foreground">SKU: {selectedItem?.id}</div>
                      <div className="text-sm text-muted-foreground">${selectedItem?.unitPrice} each</div>
                    </div>
                    <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <div className="text-sm font-medium text-blue-700 mb-2">Substitute Item</div>
                      <div className="font-medium text-foreground">{selectedSubstitute?.name}</div>
                      <div className="text-sm text-muted-foreground">SKU: {selectedSubstitute?.id}</div>
                      <div className="text-sm text-muted-foreground">${selectedSubstitute?.unitPrice} each</div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Quantity:</span>
                        <div className="font-medium">{selectedItem?.quantity}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Price Impact:</span>
                        <div className={`font-medium ${
                          calculatePriceImpact() > 0 ? "text-red-600" : "text-green-600"
                        }`}>
                          {calculatePriceImpact() > 0 ? '+' : ''}${calculatePriceImpact().toFixed(2)}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Compatibility:</span>
                        <div className="font-medium">{selectedSubstitute?.compatibility}</div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-sm font-medium text-muted-foreground mb-2">Substitution Reason:</div>
                    <div className="text-foreground">
                      {substitutionReasons.find(r => r.value === substitutionReason)?.label}
                    </div>
                    {requestNotes && (
                      <div className="mt-2">
                        <div className="text-sm font-medium text-muted-foreground mb-1">Notes:</div>
                        <div className="text-muted-foreground text-sm">{requestNotes}</div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {Math.abs(calculatePriceImpact()) > 50 && (
              <Card className="border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
                <CardContent className="p-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-orange-900">Merchant Approval Required</div>
                      <div className="text-sm text-orange-700">
                        Price difference exceeds threshold. Merchant approval will be requested.
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>Request will be sent to warehouse manager for approval</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-600" />
                    <span>Merchant will be notified of the proposed substitution</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-600" />
                    <span>You will receive confirmation once approved</span>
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
              <h3 className="text-xl font-semibold text-foreground mb-2">Substitution Request Submitted</h3>
              <p className="text-muted-foreground">
                Your substitution request has been submitted successfully.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Request Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Request ID:</span>
                    <span className="font-medium">SUB-{Date.now().toString().slice(-6)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Original Item:</span>
                    <span className="font-medium">{selectedItem?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Substitute:</span>
                    <span className="font-medium">{selectedSubstitute?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 text-xs">Pending Approval</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <Eye className="w-4 h-4 mr-2" />
                Track Request
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                <RefreshCw className="w-4 h-4 mr-2" />
                New Request
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Substitution Request</h2>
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
                    ? 'bg-gradient-to-br from-orange-500 to-orange-700 text-white' 
                    : 'bg-gray-200 text-muted-foreground'
                }`}>
                  {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-8 h-0.5 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-orange-500 to-orange-700' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-2">
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 && "Select Item & Reason"}
              {currentStep === 2 && "Choose Substitute"} 
              {currentStep === 3 && "Review & Submit"}
              {currentStep === 4 && "Complete"}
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
                    (currentStep === 1 && (!selectedItem || !substitutionReason)) ||
                    (currentStep === 2 && !selectedSubstitute)
                  }
                  className="bg-gradient-to-r from-orange-500 to-orange-700 text-white"
                >
                  {currentStep === 1 ? "Continue" : 
                   currentStep === 2 ? "Review" :
                   currentStep === 3 ? "Submit Request" : "Complete"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
