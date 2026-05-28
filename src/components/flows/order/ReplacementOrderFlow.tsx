import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Package,
  ArrowDownUp,
  DollarSign,
  AlertTriangle,
  Search,
  Eye,
  X,
  RefreshCw,
  ShieldCheck,
  TrendingDown,
  TrendingUp
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { toast } from "sonner";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface OrderData {
  id: string;
  orderId: string;
  status: string;
  priority?: string;
  merchant?: string;
  items?: Array<{
    sku: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  [key: string]: string | number | boolean | undefined | Array<any>;
}

interface ReplacementOrderFlowProps {
  order: OrderData;
  open: boolean;
  onClose: () => void;
  onStatusUpdate?: (orderId: string, newStatus: string) => void;
  currentRole: string;
}

// Mock product catalog for Different SKU replacement
const PRODUCT_CATALOG = [
  { sku: "ITEM-001", name: "POS Terminal Pro X1", price: 299.99, category: "Hardware", inStock: 45 },
  { sku: "ITEM-002", name: "POS Terminal Pro X2", price: 399.99, category: "Hardware", inStock: 32 },
  { sku: "ITEM-003", name: "Receipt Printer TP-80", price: 149.99, category: "Printers", inStock: 67 },
  { sku: "ITEM-004", name: "Cash Drawer Heavy Duty", price: 89.99, category: "Accessories", inStock: 88 },
  { sku: "ITEM-005", name: "Barcode Scanner USB", price: 59.99, category: "Accessories", inStock: 120 },
  { sku: "ITEM-006", name: "POS Terminal Pro X3", price: 499.99, category: "Hardware", inStock: 15 },
  { sku: "ITEM-007", name: "Thermal Receipt Printer", price: 179.99, category: "Printers", inStock: 42 },
  { sku: "ITEM-008", name: "Wireless Barcode Scanner", price: 89.99, category: "Accessories", inStock: 55 }
];

// Same SKU reason codes
const SAME_SKU_REASONS = [
  { value: "defective", label: "Defective" },
  { value: "damaged", label: "Damaged" },
  { value: "wrong-item", label: "Wrong item received" },
  { value: "quality-issues", label: "Quality issues" }
];

// Different SKU reason codes
const DIFFERENT_SKU_REASONS = [
  { value: "merchant-preference", label: "Merchant preference" },
  { value: "out-of-stock", label: "Out of stock" },
  { value: "upgraded-model", label: "Upgraded model" },
  { value: "product-discontinued", label: "Product discontinued" }
];

type ReplacementType = "same-sku" | "different-sku" | null;

export function ReplacementOrderFlow({ order, open, onClose, currentRole }: ReplacementOrderFlowProps) {
  const [isLoading, setIsLoading] = useState(false);
  // Flow state
  const [currentStep, setCurrentStep] = useState(0);
  const [replacementType, setReplacementType] = useState<ReplacementType>(null);

  // Form fields
  const [selectedReason, setSelectedReason] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCT_CATALOG[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [managerApprovalGranted, setManagerApprovalGranted] = useState(false);

  // Mock original order data
  const originalItem = {
    sku: "ITEM-001",
    name: "POS Terminal Pro X1",
    price: 299.99,
    quantity: 1
  };

  const steps = [
    {
      id: "select-type",
      title: "Select Replacement Type",
      description: "Choose same SKU or different SKU replacement"
    },
    {
      id: "replacement-details",
      title: "Replacement Details",
      description: replacementType === "same-sku" ? "Confirm same SKU replacement" : "Select replacement product"
    },
    {
      id: "price-review",
      title: "Price Review",
      description: "Review price difference and payment adjustments"
    },
    {
      id: "confirmation",
      title: "Confirmation",
      description: "Generate replacement order and shipping label"
    }
  ];

  // Calculate price difference
  const calculatePriceDifference = () => {
    if (replacementType === "same-sku") {
      return {
        originalPrice: originalItem.price,
        newPrice: originalItem.price,
        difference: 0,
        action: "No adjustment needed",
        type: "neutral" as const
      };
    }

    if (!selectedProduct) {
      return {
        originalPrice: originalItem.price,
        newPrice: 0,
        difference: 0,
        action: "No product selected",
        type: "neutral" as const
      };
    }

    const difference = selectedProduct.price - originalItem.price;

    if (difference < 0) {
      return {
        originalPrice: originalItem.price,
        newPrice: selectedProduct.price,
        difference: Math.abs(difference),
        action: "Refund to merchant",
        type: "refund" as const
      };
    } else if (difference > 0) {
      return {
        originalPrice: originalItem.price,
        newPrice: selectedProduct.price,
        difference: difference,
        action: "Collect from merchant",
        type: "payment" as const,
        requiresApproval: difference > 100
      };
    } else {
      return {
        originalPrice: originalItem.price,
        newPrice: selectedProduct.price,
        difference: 0,
        action: "No adjustment needed",
        type: "neutral" as const
      };
    }
  };

  const priceInfo = calculatePriceDifference();

  // Generate replacement order ID
  const generateReplacementOrderId = () => {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    return `REP-${year}-${randomNum}`;
  };

  const handleNext = () => {
    if (currentStep === 0 && !replacementType) {
      toast.error("Please select a replacement type");
      return;
    }

    if (currentStep === 1) {
      if (!selectedReason) {
        toast.error("Please select a reason for replacement");
        return;
      }
      if (replacementType === "different-sku" && !selectedProduct) {
        toast.error("Please select a replacement product");
        return;
      }
    }

    if (currentStep === 2 && priceInfo.requiresApproval && !managerApprovalGranted) {
      toast.error("Manager approval required for price difference > $100");
      return;
    }

    if (currentStep === steps.length - 1) {
      handleComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    const replacementOrderId = generateReplacementOrderId();

    toast.success("Replacement order created successfully", {
      description: `Replacement order ${replacementOrderId} has been generated and shipping label created`
    });

    // Update order status to completed
    if (onStatusUpdate && order?.id) {
      onStatusUpdate(order.id, "completed");
    }

    // Mock email notification
    console.log("📧 Email Notification Sent:");
    console.log({
      to: "merchant@example.com",
      subject: `Replacement Order ${replacementOrderId} Created`,
      orderDetails: {
        originalOrder: order.id,
        replacementOrder: replacementOrderId,
        replacementType: replacementType,
        originalItem: originalItem,
        replacementItem: replacementType === "same-sku" ? originalItem : selectedProduct,
        priceAdjustment: priceInfo
      }
    });

    // Reset and close
    setTimeout(() => {
      resetFlow();
      onClose();
    }, 1500);
  };

  const resetFlow = () => {
    setCurrentStep(0);
    setReplacementType(null);
    setSelectedReason("");
    setNotes("");
    setSelectedProduct(null);
    setSearchQuery("");
    setManagerApprovalGranted(false);
  };

  const handleClose = () => {
    resetFlow();
    onClose();
  };

  const filteredProducts = PRODUCT_CATALOG.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderTypeSelection = () => (
    <div className="space-y-6">
      <Alert>
        <Package className="w-4 h-4" />
        <AlertDescription>
          Select the type of replacement order you want to create for order <strong>{order?.id}</strong>
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Same SKU Card */}
        <Card
          className={`cursor-pointer transition-all hover:shadow-lg ${
            replacementType === "same-sku"
              ? "border-2 border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/20 bg-transparent dark:bg-blue-950/20/50"
              : "border-2 border-transparent hover:border-border"
          }`}
          onClick={() => setReplacementType("same-sku")}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-lg">
                  <RefreshCw className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Same SKU</CardTitle>
                  <CardDescription className="mt-1">Replace with identical product</CardDescription>
                </div>
              </div>
              {replacementType === "same-sku" && (
                <CheckCircle className="w-5 h-5 text-[var(--brand-primary)]" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-2">Best for:</p>
                <ul className="space-y-1 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Defective items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Damaged products</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Wrong item received</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Quality issues</span>
                  </li>
                </ul>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-sm">
                <Badge variant="outline" className="bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800">
                  Simple Process
                </Badge>
                <Badge variant="outline" className="bg-transparent dark:bg-blue-950/20 text-blue-700 border-blue-200 dark:border-blue-800">
                  No Price Change
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Different SKU Card */}
        <Card
          className={`cursor-pointer transition-all hover:shadow-lg ${
            replacementType === "different-sku"
              ? "border-2 border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/20 bg-transparent dark:bg-blue-950/20/50"
              : "border-2 border-transparent hover:border-border"
          }`}
          onClick={() => setReplacementType("different-sku")}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-purple-950/30 rounded-lg">
                  <ArrowDownUp className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Different SKU</CardTitle>
                  <CardDescription className="mt-1">Replace with different product</CardDescription>
                </div>
              </div>
              {replacementType === "different-sku" && (
                <CheckCircle className="w-5 h-5 text-[var(--brand-primary)]" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-2">Best for:</p>
                <ul className="space-y-1 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Merchant preference</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Out of stock items</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Upgraded models</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Product discontinued</span>
                  </li>
                </ul>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-sm">
                <Badge variant="outline" className="bg-transparent dark:bg-orange-950/20 text-orange-700 border-orange-200 dark:border-orange-800">
                  Product Selection
                </Badge>
                <Badge variant="outline" className="bg-transparent dark:bg-purple-950/20 text-purple-700 border-purple-200 dark:border-purple-800">
                  Price Adjustment
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderReplacementDetails = () => {
    if (replacementType === "same-sku") {
      return (
        <div className="space-y-6">
          <Alert className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <RefreshCw className="w-4 h-4 text-blue-600" />
            <AlertDescription className="text-blue-900">
              Replacing <strong>{originalItem.name}</strong> (SKU: {originalItem.sku}) with an identical product
            </AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Original Item Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Product Name:</span>
                  <p className="font-medium text-foreground">{originalItem.name}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">SKU:</span>
                  <p className="font-medium text-foreground">{originalItem.sku}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Original Price:</span>
                  <p className="font-medium text-foreground">${originalItem.price.toFixed(2)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Quantity:</span>
                  <p className="font-medium text-foreground">{originalItem.quantity}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Reason for Replacement <span className="text-red-500">*</span>
            </label>
            <Select value={selectedReason} onValueChange={setSelectedReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select a reason" />
              </SelectTrigger>
              <SelectContent>
                {SAME_SKU_REASONS.map((reason) => (
                  <SelectItem key={reason.value} value={reason.value}>
                    {reason.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Additional Notes</label>
            <Textarea
              placeholder="Add any additional details about the replacement..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </div>
      );
    }

    // Different SKU flow
    return (
      <div className="space-y-6">
        <Alert className="bg-transparent dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
          <ArrowDownUp className="w-4 h-4 text-purple-600" />
          <AlertDescription className="text-purple-900">
            Select a different product to replace <strong>{originalItem.name}</strong> (SKU: {originalItem.sku})
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Original Item */}
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Original Item</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-medium text-foreground">{originalItem.name}</p>
              <p className="text-sm text-muted-foreground">SKU: {originalItem.sku}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">${originalItem.price.toFixed(2)}</span>
                <Badge variant="outline">Original</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Selected Replacement */}
          <Card className={selectedProduct ? "border-[var(--brand-primary)] border-2" : "border-dashed border-2"}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Replacement Item</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {selectedProduct ? (
                <>
                  <p className="font-medium text-foreground">{selectedProduct.name}</p>
                  <p className="text-sm text-muted-foreground">SKU: {selectedProduct.sku}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">${selectedProduct.price.toFixed(2)}</span>
                    <Badge className="bg-[var(--brand-primary)]">Selected</Badge>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground text-center py-4">No product selected</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Product Search */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Search Products <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by product name, SKU, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Product List */}
        <div className="space-y-2 max-h-64 overflow-y-auto border rounded-lg">
          {filteredProducts.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No products found</p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.sku}
                className={`p-3 border-b last:border-b-0 cursor-pointer hover:bg-muted transition-colors ${
                  selectedProduct?.sku === product.sku ? "bg-transparent dark:bg-blue-950/20 border-l-4 border-l-[var(--brand-primary)]" : ""
                }`}
                onClick={() => setSelectedProduct(product)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{product.name}</p>
                      {selectedProduct?.sku === product.sku && (
                        <CheckCircle className="w-4 h-4 text-[var(--brand-primary)]" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
                      <Badge variant="outline" className="text-xs">{product.category}</Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          product.inStock > 50
                            ? "bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800"
                            : "bg-transparent dark:bg-orange-950/20 text-orange-700 border-orange-200 dark:border-orange-800"
                        }`}
                      >
                        {product.inStock} in stock
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</p>
                    {product.price !== originalItem.price && (
                      <p className={`text-xs ${
                        product.price < originalItem.price ? "text-green-600" : "text-red-600"
                      }`}>
                        {product.price < originalItem.price ? "-" : "+"}$
                        {Math.abs(product.price - originalItem.price).toFixed(2)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Reason for Different SKU <span className="text-red-500">*</span>
          </label>
          <Select value={selectedReason} onValueChange={setSelectedReason}>
            <SelectTrigger>
              <SelectValue placeholder="Select a reason" />
            </SelectTrigger>
            <SelectContent>
              {DIFFERENT_SKU_REASONS.map((reason) => (
                <SelectItem key={reason.value} value={reason.value}>
                  {reason.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Additional Notes</label>
          <Textarea
            placeholder="Add any additional details about the replacement..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </div>
      </div>
    );
  };

  const renderPriceReview = () => {
    const getPriceChangeIcon = () => {
      if (priceInfo.type === "refund") return <TrendingDown className="w-5 h-5 text-green-600" />;
      if (priceInfo.type === "payment") return <TrendingUp className="w-5 h-5 text-red-600" />;
      return <DollarSign className="w-5 h-5 text-blue-600" />;
    };

    const getPriceBadgeColor = () => {
      if (priceInfo.type === "refund") return "bg-transparent dark:bg-green-950/30 text-green-700 border-green-300";
      if (priceInfo.type === "payment") return "bg-transparent dark:bg-red-950/30 text-red-700 border-red-300";
      return "bg-transparent dark:bg-blue-950/30 text-blue-700 border-blue-300";
    };

    return (
      <div className="space-y-6">
        <Alert className={`border-2 ${
          priceInfo.type === "refund" ? "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800" :
          priceInfo.type === "payment" ? "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800" :
          "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
        }`}>
          <div className="flex items-start gap-3">
            {getPriceChangeIcon()}
            <div className="flex-1">
              <h4 className={`font-medium mb-1 ${
                priceInfo.type === "refund" ? "text-green-900" :
                priceInfo.type === "payment" ? "text-red-900" :
                "text-blue-900"
              }`}>
                {priceInfo.action}
              </h4>
              <AlertDescription className={
                priceInfo.type === "refund" ? "text-green-800 dark:text-green-400" :
                priceInfo.type === "payment" ? "text-red-800 dark:text-red-400" :
                "text-blue-800 dark:text-blue-400"
              }>
                {priceInfo.type === "refund" && (
                  <>Merchant will receive a refund of ${priceInfo.difference.toFixed(2)}</>
                )}
                {priceInfo.type === "payment" && (
                  <>Merchant will be charged an additional ${priceInfo.difference.toFixed(2)}</>
                )}
                {priceInfo.type === "neutral" && (
                  <>No price adjustment needed - prices are identical</>
                )}
              </AlertDescription>
            </div>
          </div>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Price Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Original Price</p>
                  <p className="text-2xl font-bold text-foreground">${priceInfo.originalPrice.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">{originalItem.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Replacement Price</p>
                  <p className="text-2xl font-bold text-foreground">${priceInfo.newPrice.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">
                    {replacementType === "same-sku" ? originalItem.name : selectedProduct?.name}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <span className="text-sm font-medium text-muted-foreground">Price Difference</span>
                <div className="text-right">
                  <Badge className={`${getPriceBadgeColor()} text-base px-3 py-1`}>
                    {priceInfo.type === "payment" && "+"}
                    {priceInfo.type === "refund" && "-"}
                    ${priceInfo.difference.toFixed(2)}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{priceInfo.action}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Manager Approval Section */}
        {priceInfo.requiresApproval && (
          <Card className="border-orange-300 border-2">
            <CardHeader className="bg-transparent dark:bg-orange-950/20">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-orange-600" />
                <div>
                  <CardTitle className="text-base text-orange-900">Manager Approval Required</CardTitle>
                  <CardDescription className="text-orange-700">
                    Price difference exceeds $100 - manager authorization needed
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              {!managerApprovalGranted ? (
                <div className="space-y-4">
                  <Alert className="bg-transparent dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    <AlertDescription className="text-orange-900">
                      This replacement will charge the merchant an additional ${priceInfo.difference.toFixed(2)}.
                      Manager approval is required to proceed.
                    </AlertDescription>
                  </Alert>

                  {(currentRole === "manager" || currentRole === "admin") ? (
                    <div className="flex items-center justify-between p-4 bg-card border-2 border-orange-200 dark:border-orange-800 rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">Authorize Price Difference</p>
                        <p className="text-sm text-muted-foreground">
                          Click to approve the ${priceInfo.difference.toFixed(2)} charge
                        </p>
                      </div>
                      <Button
                        onClick={() => {
                          setManagerApprovalGranted(true);
                          toast.success("Manager approval granted");
                        }}
                        className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)]"
                      >
                        <ShieldCheck className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                    </div>
                  ) : (
                    <Alert className="bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
                      <AlertTriangle className="w-4 h-4 text-yellow-600" />
                      <AlertDescription className="text-yellow-900">
                        Waiting for manager approval... Please contact a manager to authorize this replacement.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3 p-4 bg-transparent dark:bg-green-950/20 border-2 border-green-200 dark:border-green-800 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-green-900">Approval Granted</p>
                    <p className="text-sm text-green-700">
                      Manager has authorized the ${priceInfo.difference.toFixed(2)} price difference
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Replacement Details Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Replacement Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Replacement Type:</span>
                <span className="font-medium text-foreground">
                  {replacementType === "same-sku" ? "Same SKU" : "Different SKU"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reason:</span>
                <span className="font-medium text-foreground">
                  {SAME_SKU_REASONS.find(r => r.value === selectedReason)?.label ||
                   DIFFERENT_SKU_REASONS.find(r => r.value === selectedReason)?.label}
                </span>
              </div>
              {notes && (
                <div className="pt-2 border-t">
                  <span className="text-muted-foreground">Notes:</span>
                  <p className="text-foreground mt-1">{notes}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderConfirmation = () => {
    const replacementOrderId = generateReplacementOrderId();

    return (
      <div className="space-y-6">
        <Alert className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <AlertDescription className="text-green-900">
            Ready to create replacement order
          </AlertDescription>
        </Alert>

        <Card className="border-2 border-[var(--brand-primary)]">
          <CardHeader className="bg-gradient-to-r from-[var(--brand-primary)]/10 to-[var(--brand-secondary)]/10">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-card rounded-lg shadow-sm">
                <Package className="w-6 h-6 text-[var(--brand-primary)]" />
              </div>
              <div>
                <CardTitle>Replacement Order Details</CardTitle>
                <CardDescription>Order will be created with the following information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Original Order ID:</span>
                <p className="font-medium text-foreground">{order.id}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Replacement Order ID:</span>
                <p className="font-medium text-[var(--brand-primary)]">{replacementOrderId}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Replacement Type:</span>
                <p className="font-medium text-foreground">
                  {replacementType === "same-sku" ? "Same SKU" : "Different SKU"}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <Badge className="bg-transparent dark:bg-green-950/30 text-green-700 border-green-300">
                  Ready to Process
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Item Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Original Item</p>
                  <p className="font-medium text-foreground">{originalItem.name}</p>
                  <p className="text-sm text-muted-foreground">SKU: {originalItem.sku}</p>
                  <p className="text-sm font-medium text-foreground mt-1">${originalItem.price.toFixed(2)}</p>
                </div>
                <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-xs text-blue-600 mb-1">Replacement Item</p>
                  <p className="font-medium text-foreground">
                    {replacementType === "same-sku" ? originalItem.name : selectedProduct?.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    SKU: {replacementType === "same-sku" ? originalItem.sku : selectedProduct?.sku}
                  </p>
                  <p className="text-sm font-medium text-foreground mt-1">
                    ${(replacementType === "same-sku" ? originalItem.price : selectedProduct?.price || 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Price Adjustment</p>
                  <p className="font-medium text-foreground">{priceInfo.action}</p>
                </div>
                <div className="text-right">
                  <Badge className={`${
                    priceInfo.type === "refund" ? "bg-transparent dark:bg-green-950/30 text-green-700 border-green-300" :
                    priceInfo.type === "payment" ? "bg-transparent dark:bg-red-950/30 text-red-700 border-red-300" :
                    "bg-transparent dark:bg-blue-950/30 text-blue-700 border-blue-300"
                  } text-base px-3 py-1`}>
                    {priceInfo.type === "payment" && "+"}
                    {priceInfo.type === "refund" && "-"}
                    ${priceInfo.difference.toFixed(2)}
                  </Badge>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h4 className="font-medium text-foreground">What happens next?</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Replacement order <strong className="text-foreground">{replacementOrderId}</strong> will be created</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Shipping label will be generated for the replacement item</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Inventory will be updated (deduct new SKU, return old SKU)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Email confirmation will be sent to merchant with price details</span>
                </li>
                {priceInfo.type !== "neutral" && (
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>
                      {priceInfo.type === "refund"
                        ? `Refund of $${priceInfo.difference.toFixed(2)} will be processed to merchant`
                        : `Payment of $${priceInfo.difference.toFixed(2)} will be collected from merchant`
                      }
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="flex-shrink-0 border-b pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] rounded-lg">
                <ArrowDownUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <DialogTitle>Create Replacement Order</DialogTitle>
                <DialogDescription>
                  Order: {order?.id} | Step {currentStep + 1} of {steps.length}
                </DialogDescription>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-8 w-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex-shrink-0 py-4 border-b">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
                    index < currentStep
                      ? "bg-transparent dark:bg-green-950/30 border-green-500"
                      : index === currentStep
                      ? "bg-[var(--brand-primary)] border-[var(--brand-primary)] text-white"
                      : "bg-muted border-border"
                  }`}>
                    {index < currentStep ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  <p className={`text-xs mt-2 text-center ${
                    index === currentStep ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-all ${
                    index < currentStep ? "bg-transparent dark:bg-green-950/200" : "bg-gray-300"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto py-6">
          {currentStep === 0 && renderTypeSelection()}
          {currentStep === 1 && renderReplacementDetails()}
          {currentStep === 2 && renderPriceReview()}
          {currentStep === 3 && renderConfirmation()}
        </div>

        {/* Footer Actions */}
        <div className="flex-shrink-0 border-t pt-4 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] text-white hover:opacity-90"
            >
              {currentStep === steps.length - 1 ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Create Replacement
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
