import { useState, useEffect } from "react";
import { ArrowLeft, Package, Scan, ClipboardCheck, Search, AlertTriangle, CheckCircle, XCircle, RefreshCw, Camera, FileText, User, Clock, MapPin, Phone, Mail, DollarSign, Truck, Archive, RotateCcw, AlertOctagon, Eye, Edit } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Separator } from "../ui/separator";
import { Progress } from "../ui/progress";
import { toast } from "sonner";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface ReturnInspectionPageProps {
  currentRole: UserRole;
  orderId: string;
  onBack: () => void;
}

interface ReplacementProduct {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
}

interface ReturnItem {
  id: string;
  name: string;
  sku: string;
  quantityReturned: number;
  quantityReceived: number;
  originalPrice: number;
  condition: "new" | "good" | "damaged" | "defective" | "missing" | "";
  inspectionNotes: string;
  qcDecision: "restock" | "rework" | "scrap" | "warranty" | "recycle" | "pending" | "";
  images: string[];
  location: string;
  processingType: "refund" | "exchange" | "";  // What will happen to this item
  replacementProduct?: ReplacementProduct;  // If exchange, what product replaces it
}

interface ReturnOrder {
  id: string;
  merchantId: string;
  merchantName: string;
  merchantEmail: string;
  merchantPhone: string;
  returnReason: string;
  returnDate: string;
  receivedDate: string;
  totalValue: number;
  refundAmount: number;
  status: "received" | "inspecting" | "completed" | "escalated";
  items: ReturnItem[];
  trackingNumber: string;
  originalOrderId: string;
  returnType: "refund" | "exchange" | "repair";
  priority: "low" | "medium" | "high";
  assignedInspector: string;
  escalationReason?: string;
  processingNotes: string;
}

const mockReturnOrder: ReturnOrder = {
  id: "RET-2025-001",
  merchantId: "MERCH-TC001",
  merchantName: "TechCorp Solutions",
  merchantEmail: "returns@techcorp.com",
  merchantPhone: "+1 (555) 987-6543",
  returnReason: "Partial return with exchange - defective POS terminals, upgrading card reader",
  returnDate: "2025-01-15",
  receivedDate: "2025-01-15",
  totalValue: 1849.98,
  refundAmount: 449.99,
  status: "received",
  trackingNumber: "1Z999AA1987654321",
  originalOrderId: "ORD-2024-8472",
  returnType: "exchange",
  priority: "high",
  assignedInspector: "Emma Wilson",
  processingNotes: "",
  items: [
    {
      id: "ITM-001",
      name: "A2Z POS Terminal",
      sku: "POS-TERM-001",
      quantityReturned: 2,
      quantityReceived: 2,
      originalPrice: 699.99,
      condition: "",
      inspectionNotes: "",
      qcDecision: "",
      images: [],
      location: "RCV-A1-01",
      processingType: "exchange",
      replacementProduct: {
        id: "PROD-NEW-001",
        name: "A2Z POS Terminal Pro (Upgraded)",
        sku: "POS-TERM-PRO-002",
        quantity: 2,
        price: 899.99
      }
    },
    {
      id: "ITM-002",
      name: "Card Reader CR-200",
      sku: "CRD-CR200-007",
      quantityReturned: 1,
      quantityReceived: 1,
      originalPrice: 450.00,
      condition: "",
      inspectionNotes: "",
      qcDecision: "",
      images: [],
      location: "RCV-A1-02",
      processingType: "refund",
      replacementProduct: undefined
    }
  ]
};

export function ReturnInspectionPage({ currentRole, orderId, onBack }: ReturnInspectionPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [currentStep, setCurrentStep] = useState(1);
  const [returnOrder, setReturnOrder] = useState<ReturnOrder>(mockReturnOrder);
  const [scanInput, setScanInput] = useState("");
  const [selectedItem, setSelectedItem] = useState<string>("");
  const [escalationReason, setEscalationReason] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Load order data based on orderId
  useEffect(() => {
    // In a real app, this would fetch from an API
    // For now, we'll use the mock data if the orderId matches
    if (orderId === "RET-2025-001") {
      setReturnOrder(mockReturnOrder);
    }
    // You can add more conditions for other orderIds or fetch from API
  }, [orderId]);

  const steps = [
    { id: 1, title: "Receive & Scan", description: "Scan returned package and verify contents", icon: Package },
    { id: 2, title: "Verify Items", description: "Check items against original order", icon: ClipboardCheck },
    { id: 3, title: "Quality Inspection", description: "Inspect each item and determine condition", icon: Search },
    { id: 4, title: "Make Decision", description: "Decide on restock, rework, or scrap", icon: CheckCircle },
    { id: 5, title: "Update System", description: "Update inventory and process refund", icon: RefreshCw },
    { id: 6, title: "Complete Process", description: "Close return or escalate if needed", icon: FileText }
  ];

  const getCurrentStepProgress = () => {
    return (currentStep / steps.length) * 100;
  };

  const handleScanPackage = () => {
    if (!scanInput.trim()) {
      toast.error("Please enter tracking number");
      return;
    }

    if (scanInput !== returnOrder.trackingNumber) {
      toast.error("Tracking number doesn't match return order");
      return;
    }

    setReturnOrder(prev => ({ ...prev, status: "inspecting" }));
    toast.success("Package scanned successfully");
    setCurrentStep(2);
  };

  const handleVerifyItems = () => {
    toast.success("Items verified against original order");
    setCurrentStep(3);
  };

  const handleItemInspection = (itemId: string, updates: Partial<ReturnItem>) => {
    setReturnOrder(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === itemId ? { ...item, ...updates } : item
      )
    }));
  };

  const getQCDecisionOptions = (condition: string) => {
    switch (condition) {
      case "defective":
        return [
          { value: "warranty", label: "Seek Supplier Support (Warranty)" },
          { value: "scrap", label: "Scrap (No Refund)" }
        ];
      case "damaged":
        return [
          { value: "recycle", label: "Recycle Item (Environmental)" },
          { value: "rework", label: "Rework (Partial Refund)" },
          { value: "scrap", label: "Scrap (No Refund)" }
        ];
      case "new":
      case "good":
        return [
          { value: "restock", label: "Restock (Full Refund)" }
        ];
      case "missing":
        return [
          { value: "scrap", label: "Process Missing Item (No Refund)" }
        ];
      default:
        return [
          { value: "restock", label: "Restock (Full Refund)" },
          { value: "rework", label: "Rework (Partial Refund)" },
          { value: "scrap", label: "Scrap (No Refund)" }
        ];
    }
  };

  const handleQualityDecision = () => {
    const allItemsInspected = returnOrder.items.every(item => 
      item.condition !== "" && item.qcDecision !== ""
    );

    if (!allItemsInspected) {
      toast.error("Please complete inspection for all items");
      return;
    }

    toast.success("Quality inspection completed");
    setCurrentStep(4);
  };

  const calculateRefundAmount = (qcDecision: string, originalPrice: number) => {
    switch (qcDecision) {
      case "restock":
        return originalPrice; // 100% refund for restock
      case "rework":
        return originalPrice * 0.8; // 80% refund for rework
      case "warranty":
        return originalPrice; // 100% refund for warranty claims
      case "recycle":
        return originalPrice * 0.3; // 30% environmental credit for recycling
      case "scrap":
      default:
        return 0; // No refund for scrapped/missing items
    }
  };

  const handleMakeDecisions = () => {
    // Calculate refund amount based on QC decisions
    const refundAmount = returnOrder.items.reduce((total, item) => {
      return total + calculateRefundAmount(item.qcDecision, item.originalPrice);
    }, 0);

    setReturnOrder(prev => ({ ...prev, refundAmount }));
    toast.success("Decisions recorded, processing inventory updates");
    setCurrentStep(5);
  };

  const handleSystemUpdate = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update inventory
      toast.success("Inventory updated successfully");
      
      // Process refund
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success(`Refund of $${returnOrder.refundAmount.toFixed(2)} processed`);
      
      setCurrentStep(6);
    } catch (error) {
      toast.error("Error updating system");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCompleteProcess = () => {
    setReturnOrder(prev => ({ 
      ...prev, 
      status: "completed",
      processingNotes: "Return inspection completed successfully. All items processed according to QC decisions."
    }));
    toast.success("Return inspection completed successfully");
    setTimeout(() => onBack(), 2000);
  };

  const handleEscalateToManager = () => {
    if (!escalationReason.trim()) {
      toast.error("Please provide escalation reason");
      return;
    }

    setReturnOrder(prev => ({ 
      ...prev, 
      status: "escalated",
      escalationReason,
      processingNotes: `Escalated to manager: ${escalationReason}`
    }));
    toast.success("Return escalated to manager");
    setTimeout(() => onBack(), 2000);
  };

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return "completed";
    if (stepId === currentStep) return "current";
    return "upcoming";
  };

  const getConditionBadge = (condition: string) => {
    switch (condition) {
      case "new":
        return <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">New</Badge>;
      case "good":
        return <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800">Good</Badge>;
      case "damaged":
        return <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800">Damaged</Badge>;
      case "defective":
        return <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800">Defective</Badge>;
      case "missing":
        return <Badge className="bg-muted text-foreground border-border">Missing</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  const getQCDecisionBadge = (decision: string) => {
    switch (decision) {
      case "restock":
        return <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">Restock</Badge>;
      case "rework":
        return <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800">Rework</Badge>;
      case "scrap":
        return <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800">Scrap</Badge>;
      case "warranty":
        return <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800">Warranty Claim</Badge>;
      case "recycle":
        return <Badge className="bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800">Recycle</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Order Management
            </Button>
            <div>
              <h1 className="text-2xl font-semibold">Return Inspection</h1>
              <p className="text-muted-foreground">Process return order {orderId}</p>
            </div>
          </div>
          <Badge 
            className={`px-3 py-1 ${
              returnOrder.status === "received" ? "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" :
              returnOrder.status === "inspecting" ? "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" :
              returnOrder.status === "completed" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
              "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
            }`}
          >
            {returnOrder.status.charAt(0).toUpperCase() + returnOrder.status.slice(1)}
          </Badge>
        </div>

        {/* Progress Steps */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Inspection Progress</CardTitle>
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of {steps.length}
              </span>
            </div>
            <Progress value={getCurrentStepProgress()} className="w-full" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {steps.map((step) => {
                const status = getStepStatus(step.id);
                const Icon = step.icon;
                
                return (
                  <div 
                    key={step.id}
                    className={`flex flex-col items-center p-4 rounded-lg border transition-all ${
                      status === "completed" ? "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800" :
                      status === "current" ? "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800" :
                      "bg-muted border-border"
                    }`}
                  >
                    <div className={`p-2 rounded-full mb-2 ${
                      status === "completed" ? "bg-transparent dark:bg-green-950/30 text-green-600" :
                      status === "current" ? "bg-transparent dark:bg-blue-950/30 text-blue-600" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-medium text-sm text-center">{step.title}</h4>
                    <p className="text-xs text-muted-foreground text-center mt-1">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Process Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Receive & Scan */}
            {currentStep === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Receive & Scan Package
                  </CardTitle>
                  <CardDescription>
                    Scan the returned package to begin the inspection process
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mb-4">
                    <p className="text-sm text-blue-800 dark:text-blue-400">
                      <strong>Expected Tracking Number:</strong> <code className="ml-2 font-mono bg-white dark:bg-gray-900 px-2 py-1 rounded">{returnOrder.trackingNumber}</code>
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-sm font-medium mb-2 block">
                        Tracking Number
                      </label>
                      <Input
                        placeholder="Enter or scan tracking number"
                        value={scanInput}
                        onChange={(e) => setScanInput(e.target.value)}
                        className="font-mono"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleScanPackage();
                          }
                        }}
                      />
                    </div>
                    <Button 
                      onClick={handleScanPackage}
                      className="mt-6 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      <Scan className="w-4 h-4 mr-2" />
                      Scan
                    </Button>
                  </div>
                  <div className="p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-400">
                      <strong>Expected Tracking:</strong> {returnOrder.trackingNumber}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Verify Items */}
            {currentStep === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClipboardCheck className="w-5 h-5" />
                    Verify Items Against Order
                  </CardTitle>
                  <CardDescription>
                    Check that all returned items match the original order
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Return & Exchange Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Items for Refund */}
                      <Card className="border-2 border-red-200 dark:border-red-800/50 bg-red-50/50 dark:bg-red-950/20">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-red-600" />
                            Items for Refund
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {returnOrder.items.filter(item => item.processingType === "refund").map((item) => (
                              <div key={item.id} className="flex items-start justify-between p-2 bg-white dark:bg-gray-900 rounded border border-red-200 dark:border-red-800/30">
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{item.name}</p>
                                  <p className="text-xs text-muted-foreground">SKU: {item.sku}</p>
                                  <p className="text-xs text-muted-foreground">Qty: {item.quantityReturned}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-semibold text-sm text-red-600">${(item.originalPrice * item.quantityReturned).toFixed(2)}</p>
                                  <Badge className="mt-1 text-xs bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">Refund</Badge>
                                </div>
                              </div>
                            ))}
                            {returnOrder.items.filter(item => item.processingType === "refund").length === 0 && (
                              <p className="text-sm text-muted-foreground text-center py-4">No items for refund</p>
                            )}
                            <Separator className="my-2" />
                            <div className="flex justify-between items-center font-semibold text-sm pt-2">
                              <span>Total Refund:</span>
                              <span className="text-red-600">
                                ${returnOrder.items
                                  .filter(item => item.processingType === "refund")
                                  .reduce((sum, item) => sum + (item.originalPrice * item.quantityReturned), 0)
                                  .toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Items for Exchange */}
                      <Card className="border-2 border-blue-200 dark:border-blue-800/50 bg-blue-50/50 dark:bg-blue-950/20">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base flex items-center gap-2">
                            <RefreshCw className="w-4 h-4 text-blue-600" />
                            Items for Exchange
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {returnOrder.items.filter(item => item.processingType === "exchange").map((item) => (
                              <div key={item.id} className="space-y-2">
                                {/* Returning Item */}
                                <div className="flex items-start justify-between p-2 bg-white dark:bg-gray-900 rounded border border-blue-200 dark:border-blue-800/30">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <RotateCcw className="w-3 h-3 text-orange-500" />
                                      <p className="font-medium text-sm">{item.name}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground ml-5">SKU: {item.sku}</p>
                                    <p className="text-xs text-muted-foreground ml-5">Qty: {item.quantityReturned}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-semibold text-sm text-orange-600">-${(item.originalPrice * item.quantityReturned).toFixed(2)}</p>
                                  </div>
                                </div>

                                {/* Replacement Item */}
                                {item.replacementProduct && (
                                  <>
                                    <div className="flex justify-center">
                                      <div className="text-blue-600 dark:text-blue-400">↓</div>
                                    </div>
                                    <div className="flex items-start justify-between p-2 bg-white dark:bg-gray-900 rounded border border-green-200 dark:border-green-800/30">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                          <Package className="w-3 h-3 text-green-500" />
                                          <p className="font-medium text-sm">{item.replacementProduct.name}</p>
                                        </div>
                                        <p className="text-xs text-muted-foreground ml-5">SKU: {item.replacementProduct.sku}</p>
                                        <p className="text-xs text-muted-foreground ml-5">Qty: {item.replacementProduct.quantity}</p>
                                      </div>
                                      <div className="text-right">
                                        <p className="font-semibold text-sm text-green-600">+${(item.replacementProduct.price * item.replacementProduct.quantity).toFixed(2)}</p>
                                      </div>
                                    </div>
                                    {/* Price Difference */}
                                    {(() => {
                                      const priceDiff = (item.replacementProduct.price * item.replacementProduct.quantity) - (item.originalPrice * item.quantityReturned);
                                      return priceDiff !== 0 && (
                                        <div className={`text-xs text-center py-1 px-2 rounded ${priceDiff > 0 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-400' : 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400'}`}>
                                          {priceDiff > 0 ? `Merchant owes: $${priceDiff.toFixed(2)}` : `Credit to merchant: $${Math.abs(priceDiff).toFixed(2)}`}
                                        </div>
                                      );
                                    })()}
                                  </>
                                )}
                                <Separator className="my-2" />
                              </div>
                            ))}
                            {returnOrder.items.filter(item => item.processingType === "exchange").length === 0 && (
                              <p className="text-sm text-muted-foreground text-center py-4">No items for exchange</p>
                            )}
                            <div className="flex justify-between items-center font-semibold text-sm pt-2">
                              <span>Net Exchange Value:</span>
                              <span className={
                                (() => {
                                  const netValue = returnOrder.items
                                    .filter(item => item.processingType === "exchange")
                                    .reduce((sum, item) => {
                                      const returnValue = item.originalPrice * item.quantityReturned;
                                      const exchangeValue = item.replacementProduct
                                        ? item.replacementProduct.price * item.replacementProduct.quantity
                                        : 0;
                                      return sum + (exchangeValue - returnValue);
                                    }, 0);
                                  return netValue > 0 ? 'text-red-600' : netValue < 0 ? 'text-green-600' : 'text-gray-600';
                                })()
                              }>
                                {(() => {
                                  const netValue = returnOrder.items
                                    .filter(item => item.processingType === "exchange")
                                    .reduce((sum, item) => {
                                      const returnValue = item.originalPrice * item.quantityReturned;
                                      const exchangeValue = item.replacementProduct
                                        ? item.replacementProduct.price * item.replacementProduct.quantity
                                        : 0;
                                      return sum + (exchangeValue - returnValue);
                                    }, 0);
                                  return netValue > 0 ? `+$${netValue.toFixed(2)}` : netValue < 0 ? `-$${Math.abs(netValue).toFixed(2)}` : '$0.00';
                                })()}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Detailed Item Verification Table */}
                    <div>
                      <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <ClipboardCheck className="w-4 h-4" />
                        Item Verification Checklist
                      </h3>
                      <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>SKU</TableHead>
                          <TableHead>Expected</TableHead>
                          <TableHead>Received</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {returnOrder.items.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-muted-foreground">{item.location}</p>
                              </div>
                            </TableCell>
                            <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                            <TableCell>{item.quantityReturned}</TableCell>
                            <TableCell>{item.quantityReceived}</TableCell>
                            <TableCell>
                              <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">✓ Received</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    </div>

                    <Button
                      onClick={handleVerifyItems}
                      className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      Verify Items Complete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Quality Inspection */}
            {currentStep === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Quality Inspection
                  </CardTitle>
                  <CardDescription>
                    Inspect each item and document condition
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {returnOrder.items.map((item) => (
                      <Card key={item.id} className="border-l-4 border-l-blue-500">
                        <CardHeader>
                          <CardTitle className="text-lg">{item.name}</CardTitle>
                          <CardDescription>SKU: {item.sku} | Location: {item.location}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm font-medium mb-2 block">Condition</label>
                              <Select 
                                value={item.condition}
                                onValueChange={(value) => handleItemInspection(item.id, { condition: value as any })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select condition" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="new">New/Unopened</SelectItem>
                                  <SelectItem value="good">Good Condition</SelectItem>
                                  <SelectItem value="damaged">Damaged</SelectItem>
                                  <SelectItem value="defective">Defective</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <label className="text-sm font-medium mb-2 block">QC Decision</label>
                              <Select 
                                value={item.qcDecision}
                                onValueChange={(value) => handleItemInspection(item.id, { qcDecision: value as any })}
                                disabled={!item.condition}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder={item.condition ? "Select decision" : "Select condition first"} />
                                </SelectTrigger>
                                <SelectContent>
                                  {getQCDecisionOptions(item.condition).map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                      {option.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              {item.condition === "defective" && item.qcDecision === "warranty" && (
                                <div className="mt-2 p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                                  <p className="text-sm text-blue-800 dark:text-blue-400">
                                    <strong>Warranty Process:</strong> This item will be returned to supplier for warranty claim processing. Merchant will receive full refund upon supplier acceptance.
                                  </p>
                                </div>
                              )}
                              {item.condition === "damaged" && item.qcDecision === "recycle" && (
                                <div className="mt-2 p-3 bg-transparent dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                                  <p className="text-sm text-purple-800 dark:text-purple-400">
                                    <strong>Environmental Recycling:</strong> Item will be processed through our eco-friendly recycling program. Merchant receives partial environmental credit.
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-2 block">Inspection Notes</label>
                            <Textarea
                              placeholder="Document any defects, damage, or observations..."
                              value={item.inspectionNotes}
                              onChange={(e) => handleItemInspection(item.id, { inspectionNotes: e.target.value })}
                            />
                          </div>

                        </CardContent>
                      </Card>
                    ))}
                    <Button 
                      onClick={handleQualityDecision}
                      className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      Complete Quality Inspection
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Review Decisions */}
            {currentStep === 4 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Review Decisions
                  </CardTitle>
                  <CardDescription>
                    Review and confirm all QC decisions before processing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>Condition</TableHead>
                          <TableHead>Decision</TableHead>
                          <TableHead>Refund Amount</TableHead>
                          <TableHead>Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {returnOrder.items.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-muted-foreground">{item.sku}</p>
                              </div>
                            </TableCell>
                            <TableCell>{getConditionBadge(item.condition)}</TableCell>
                            <TableCell>{getQCDecisionBadge(item.qcDecision)}</TableCell>
                            <TableCell>
                              ${calculateRefundAmount(item.qcDecision, item.originalPrice).toFixed(2)}
                            </TableCell>
                            <TableCell className="max-w-xs">
                              <p className="text-sm truncate">{item.inspectionNotes || "No notes"}</p>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-green-800 dark:text-green-400">Total Refund Amount:</span>
                        <span className="text-xl font-bold text-green-800 dark:text-green-400">
                          ${returnOrder.items.reduce((total, item) => {
                            return total + calculateRefundAmount(item.qcDecision, item.originalPrice);
                          }, 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-2 space-y-1 text-sm text-green-700">
                        {returnOrder.items.some(item => item.qcDecision === "warranty") && (
                          <p>• Warranty claims: Full refund pending supplier acceptance</p>
                        )}
                        {returnOrder.items.some(item => item.qcDecision === "recycle") && (
                          <p>• Recycled items: 30% environmental credit applied</p>
                        )}
                        {returnOrder.items.some(item => item.qcDecision === "rework") && (
                          <p>• Rework items: 80% refund for refurbishment</p>
                        )}
                      </div>
                    </div>
                    <Button 
                      onClick={handleMakeDecisions}
                      className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    >
                      Confirm Decisions & Process
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 5: System Update */}
            {currentStep === 5 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <RefreshCw className="w-5 h-5" />
                    Update System & Process Refund
                  </CardTitle>
                  <CardDescription>
                    Update inventory and process merchant refund
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Inventory Updates</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {returnOrder.items.map((item) => (
                            <div key={item.id} className="flex justify-between items-center">
                              <span className="text-sm">{item.name}</span>
                              <Badge variant="outline">
                                {item.qcDecision === "restock" ? "→ Available Stock" :
                                 item.qcDecision === "rework" ? "→ Rework Queue" :
                                 item.qcDecision === "warranty" ? "→ Warranty Return" :
                                 item.qcDecision === "recycle" ? "→ Recycling Center" :
                                 "→ Scrapped"}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Refund Processing</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Merchant:</span>
                            <span className="font-medium">{returnOrder.merchantName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Original Amount:</span>
                            <span>${returnOrder.totalValue.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Refund Amount:</span>
                            <span className="font-bold text-green-600">${returnOrder.refundAmount.toFixed(2)}</span>
                          </div>
                          <Separator />
                          <div className="flex justify-between">
                            <span>Refund Method:</span>
                            <span>Original Payment Method</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Button 
                    onClick={handleSystemUpdate}
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Processing Updates...
                      </>
                    ) : (
                      <>
                        <DollarSign className="w-4 h-4 mr-2" />
                        Update System & Process Refund
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Step 6: Complete Process */}
            {currentStep === 6 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Complete Return Process
                  </CardTitle>
                  <CardDescription>
                    Finalize the return or escalate to manager if needed
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                      <div>
                        <h3 className="font-medium text-green-800 dark:text-green-400">Return Processing Complete</h3>
                        <p className="text-sm text-green-600">
                          All items inspected, inventory updated, and refund of ${returnOrder.refundAmount.toFixed(2)} processed.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button 
                      onClick={handleCompleteProcess}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete Return
                    </Button>
                    

                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Information Sidebar */}
          <div className="space-y-6">
            {/* Return Order Details */}
            <Card>
              <CardHeader>
                <CardTitle>Return Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Return ID:</span>
                    <span className="font-mono">{returnOrder.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Original Order:</span>
                    <span className="font-mono">{returnOrder.originalOrderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Return Date:</span>
                    <span>{returnOrder.returnDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Received Date:</span>
                    <span>{returnOrder.receivedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <Badge variant="outline">{returnOrder.returnType}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Priority:</span>
                    <Badge className={`${
                      returnOrder.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                      returnOrder.priority === "medium" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                      "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400"
                    }`}>
                      {returnOrder.priority}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Inspector:</span>
                    <span>{returnOrder.assignedInspector}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Merchant Information */}
            <Card>
              <CardHeader>
                <CardTitle>Merchant Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{returnOrder.merchantName}</p>
                      <p className="text-muted-foreground">ID: {returnOrder.merchantId}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{returnOrder.merchantEmail}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{returnOrder.merchantPhone}</span>
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium mb-2">Return Reason</h4>
                  <p className="text-sm text-muted-foreground">{returnOrder.returnReason}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}

          </div>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
