import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Package,
  Scan,
  CheckCircle,
  AlertTriangle,
  X,
  RotateCcw,
  Camera,
  MapPin,
  Database,
  ArrowRight,
  Eye,
  PackageCheck,
  Wrench,
  Trash2,
  FileText,
  Tag,
  TrendingUp,
  ChevronRight,
  Clock,
  AlertCircle,
  Boxes,
  BarChart3,
  CheckSquare,
  Upload,
  Bell,
  RefreshCw
}
from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Separator } from "../../ui/separator";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Card, CardContent } from "../../ui/card";
import { toast } from "sonner";

interface ReplacementOrder {
  merchantSource: string;
  itemsReturned: string;
  originalOrderId: string;
  priority: string;
}

interface ReturnHandlingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnOrder: {
    id: string;
    merchantSource: string;
    itemsReturned: string;
    returnStatus: string;
    returnDate: string;
    location: string;
    assignedTo?: string;
    priority?: string;
    onCreateReplacementOrder?: (order: ReplacementOrder) => void;
} | null;
}

type FlowStep =
  | "scan-verify"
  | "inspection"
  | "routing-decision"
  | "physical-routing"
  | "inventory-update"
  | "completion";

type ConditionType = "resellable" | "repairable" | "damaged" | "";
type RoutingZone = "restock" | "repair" | "disposal" | "replacement" | "";
type ExceptionType = "unauthorized" | "mismatch" | "missing-parts" | "" | null;

export function ReturnHandlingFlow({ open, onOpenChange, returnOrder }: ReturnHandlingFlowProps) {
  // Step management
  const [currentStep, setCurrentStep] = useState<FlowStep>("scan-verify");
  const [isLoading, setIsLoading] = useState(false);

  // Step 1: Scan & Verify
  const [scannedBarcode, setScannedBarcode] = useState("");
  const [verificationStatus, setVerificationStatus] = useState<"pending" | "verified" | "failed">("pending");
  const [exceptionType, setExceptionType] = useState<ExceptionType>(null);

  // Step 2: Inspection
  const [conditionAssessment, setConditionAssessment] = useState<ConditionType>("");
  const [inspectionNotes, setInspectionNotes] = useState("");
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [functionalityTest, setFunctionalityTest] = useState<"pass" | "fail" | "">("");
  const [cosmeticCondition, setCosmeticCondition] = useState<"excellent" | "good" | "fair" | "poor" | "">("");

  const [replacementRequired, setReplacementRequired] = useState<boolean>(false);
  const [replacementType, setReplacementType] = useState<"same-item" | "different-item" | "refund-only" | "">("");
  const [selectedReplacementSKU, setSelectedReplacementSKU] = useState("");
  const [replacementPrice, setReplacementPrice] = useState<number>(0);
  const [originalPrice, setOriginalPrice] = useState<number>(125.99); // Mock original price
  const [priceDifference, setPriceDifference] = useState<number>(0);
  const [paymentRequired, setPaymentRequired] = useState<boolean>(false);
  // Step 3: Routing Decision
  const [routingZone, setRoutingZone] = useState<RoutingZone>("");
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [approvalStatus, setApprovalStatus] = useState<"pending" | "approved" | "rejected">("pending");

  // Step 4: Physical Routing
  const [physicalTag, setPhysicalTag] = useState("");
  const [destinationConfirmed, setDestinationConfirmed] = useState(false);

  // Step 5: Inventory Update
  const [inventoryUpdated, setInventoryUpdated] = useState(false);
  const [erpSynced, setErpSynced] = useState(false);

  const steps = [
    { id: "scan-verify", label: "Scan & Verify", icon: Scan },
    { id: "inspection", label: "Inspect Condition", icon: Eye },
    { id: "routing-decision", label: "Routing Decision", icon: MapPin },
    { id: "physical-routing", label: "Physical Routing", icon: Package },
    { id: "inventory-update", label: "Update Systems", icon: Database },
    { id: "completion", label: "Complete", icon: CheckCircle }
  ];

  const getCurrentStepIndex = () => steps.findIndex(s => s.id === currentStep);
  const progress = ((getCurrentStepIndex() + 1) / steps.length) * 100;

  // Handlers
  const handleScanVerify = () => {
    if (!scannedBarcode) {
      toast.error("Please scan or enter a barcode");
      return;
    }

    // Simulate verification
    const isValid = scannedBarcode.includes(returnOrder?.id.split('-')[2] || "");

    if (isValid) {
      setVerificationStatus("verified");
      toast.success("Return verified successfully", {
        description: "Item matches return order. Proceeding to inspection."
      });
      setTimeout(() => setCurrentStep("inspection"), 1500);
    } else {
      setVerificationStatus("failed");
      setExceptionType("mismatch");
      toast.error("Verification failed", {
        description: "Item does not match return order. Exception created."
      });
    }
  };

  const handleExceptionResolution = (action: "override" | "reject") => {
    if (action === "override") {
      toast.success("Manager override applied", {
        description: "Return accepted with exception noted"
      });
      setVerificationStatus("verified");
      setTimeout(() => setCurrentStep("inspection"), 1000);
    } else {
      toast.info("Return rejected", {
        description: "Item returned to merchant for correction"
      });
      onOpenChange(false);
      resetFlow();
    }
  };

  const handleInspectionComplete = () => {
    if (!conditionAssessment || !functionalityTest || !cosmeticCondition) {
      toast.error("Please complete all inspection fields");
      return;
    }

    toast.success("Inspection completed", {
      description: `Condition: ${conditionAssessment} - ${functionalityTest}`
    });

    setCurrentStep("routing-decision");
  };

  const handleRoutingDecision = () => {
    if (!routingZone) {
      toast.error("Please select a routing zone");
      return;
    }

    // Handle replacement routing - create REP order from return
    if (routingZone === "replacement") {
      if (returnOrder && returnOrder.onCreateReplacementOrder) {
        // Generate replacement order from return order
        const replacementOrder = {
          id: `REP-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000).padStart(5, '0')}`,
          merchantName: returnOrder.merchantSource,
          originalOrderId: returnOrder.id,
          itemsToReplace: returnOrder.itemsReturned,
          replacementStatus: "pending",
          requestedDate: new Date().toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }),
          location: returnOrder.location,
          assignedTo: returnOrder.assignedTo || "Unassigned",
          priority: returnOrder.priority || "medium",
          reason: `Replacement for return ${returnOrder.id}`,
          conditionAssessment: conditionAssessment,
          inspectionNotes: inspectionNotes
        };

        // Notify parent component
        returnOrder.onCreateReplacementOrder(replacementOrder as any);

        toast.success("Replacement order created", {
          description: `Order ${replacementOrder.id} created and ready for processing`
        });
      } else {
        toast.error("Unable to create replacement order");
        return;
      }
      setCurrentStep("physical-routing");
      return;
    }

        // High-value items or damaged items requiring disposal need approval
    if (routingZone === "disposal" || (routingZone === "repair" && conditionAssessment === "damaged")) {
      setRequiresApproval(true);
      toast.info("Manager approval required", {
        description: "Requesting approval for routing decision"
      });

      // Simulate approval after 2 seconds
      setTimeout(() => {
        setApprovalStatus("approved");
        toast.success("Routing approved by manager");
        setTimeout(() => setCurrentStep("physical-routing"), 1000);
      }, 2000);
    } else {
      toast.success("Routing decision confirmed");
      setCurrentStep("physical-routing");
    }
  };

  const handlePhysicalRouting = () => {
    if (!physicalTag) {
      toast.error("Please generate and attach physical tag");
      return;
    }

    toast.success("Item tagged and ready for movement", {
      description: `Routing to ${routingZone} zone`
    });

    setDestinationConfirmed(true);
    setTimeout(() => setCurrentStep("inventory-update"), 1500);
  };

  const handleInventoryUpdate = () => {
    setInventoryUpdated(true);
    toast.success("Inventory updated", {
      description: "Stock levels adjusted in warehouse system"
    });

    setTimeout(() => {
      setErpSynced(true);
      toast.success("ERP sync completed", {
        description: "Return processed in enterprise system"
      });
      setTimeout(() => setCurrentStep("completion"), 1500);
    }, 1500);
  };

  const handleComplete = () => {
    toast.success("Return handling complete!", {
      description: `${returnOrder?.id} processed successfully`
    });
    onOpenChange(false);
    resetFlow();
  };

  const resetFlow = () => {
    setCurrentStep("scan-verify");
    setScannedBarcode("");
    setVerificationStatus("pending");
    setExceptionType(null);
    setConditionAssessment("");
    setInspectionNotes("");
    setPhotoUploaded(false);
    setFunctionalityTest("");
    setCosmeticCondition("");
    setRoutingZone("");
    setRequiresApproval(false);
    setApprovalStatus("pending");
    setPhysicalTag("");
    setDestinationConfirmed(false);
    setInventoryUpdated(false);
    setErpSynced(false);
  };

  const getZoneIcon = (zone: RoutingZone) => {
    switch (zone) {
      case "restock": return <Boxes className="w-4 h-4" />;
      case "repair": return <Wrench className="w-4 h-4" />;
      case "disposal": return <Trash2 className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getZoneColor = (zone: RoutingZone) => {
    switch (zone) {
      case "restock": return "text-green-600 bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800";
      case "repair": return "text-blue-600 bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800";
      case "disposal": return "text-red-600 bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800";
      default: return "text-muted-foreground bg-muted border-border";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-orange-600" />
            Return Handling Workflow
          </DialogTitle>
          <DialogDescription>
            Processing return order {returnOrder?.id} - {returnOrder?.merchantSource}
          </DialogDescription>
        </DialogHeader>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="grid grid-cols-6 gap-1">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = step.id === currentStep;
              const isComplete = getCurrentStepIndex() > index;

              return (
                <div
                  key={step.id}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                    isActive ? 'bg-primary/10 ring-1 ring-primary/30' :
                    isComplete ? 'bg-transparent dark:bg-green-950/20' : 'bg-muted'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isActive ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white' :
                    isComplete ? 'bg-transparent dark:bg-green-950/200 text-white' : 'bg-gray-200 text-muted-foreground'
                  }`}>
                    {isComplete ? <CheckCircle className="w-4 h-4" /> : <StepIcon className="w-4 h-4" />}
                  </div>
                  <span className="text-xs font-medium text-center leading-tight">{step.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Step Content */}
        <div className="space-y-4">
          {/* Step 1: Scan & Verify */}
          {currentStep === "scan-verify" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <Scan className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="font-medium text-blue-900">Step 1: Scan & Verify Return</h3>
                  <p className="text-sm text-blue-700">Scan the barcode on the returned item to verify against return order</p>
                </div>
              </div>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div>
                    <Label>Return Order Details</Label>
                    <div className="mt-2 p-3 bg-muted rounded-lg space-y-1">
                      <p className="text-sm"><span className="font-medium">Order ID:</span> {returnOrder?.id}</p>
                      <p className="text-sm"><span className="font-medium">Merchant:</span> {returnOrder?.merchantSource}</p>
                      <p className="text-sm"><span className="font-medium">Items:</span> {returnOrder?.itemsReturned}</p>
                      <p className="text-sm"><span className="font-medium">Return Date:</span> {returnOrder?.returnDate}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="barcode">Scan or Enter Barcode</Label>
                    <div className="flex gap-2">
                      <Input
                        id="barcode"
                        placeholder="Scan barcode or type manually..."
                        value={scannedBarcode}
                        onChange={(e) => setScannedBarcode(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleScanVerify} disabled={verificationStatus === "verified"}>
                        <Scan className="w-4 h-4 mr-2" />
                        Verify
                      </Button>
                    </div>
                  </div>

                  {verificationStatus === "verified" && (
                    <div className="flex items-center gap-2 p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">Verification Successful</p>
                        <p className="text-sm text-green-700">Item matches return order. Proceeding to inspection...</p>
                      </div>
                    </div>
                  )}

                  {verificationStatus === "failed" && exceptionType && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 p-3 bg-transparent dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-medium text-red-900">Exception Detected</p>
                          <p className="text-sm text-red-700">
                            {exceptionType === "mismatch" && "Item barcode does not match return order"}
                            {exceptionType === "unauthorized" && "Return not authorized in system"}
                            {exceptionType === "missing-parts" && "Missing components or accessories"}
                          </p>
                        </div>
                      </div>

                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                        <p className="text-sm font-medium text-amber-900 mb-2">Exception Resolution Required</p>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleExceptionResolution("override")}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Manager Override
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleExceptionResolution("reject")}
                          >
                            <X className="w-4 h-4 mr-2" />
                            Reject Return
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* System Actions Indicator */}
                  <div className="p-3 bg-muted rounded-lg border border-border">
                    <p className="text-xs font-medium text-muted-foreground mb-2">SYSTEM ACTIONS</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Database className="w-3 h-3" />
                        <span>Checking return authorization...</span>
                        {verificationStatus !== "pending" && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="w-3 h-3" />
                        <span>Validating return policy compliance...</span>
                        {verificationStatus !== "pending" && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 2: Inspection */}
          {currentStep === "inspection" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-transparent dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <Eye className="w-5 h-5 text-purple-600" />
                <div>
                  <h3 className="font-medium text-purple-900">Step 2: Inspect Item Condition</h3>
                  <p className="text-sm text-purple-700">Assess physical and functional condition of returned item</p>
                </div>
              </div>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="space-y-2">
                    <Label>Functionality Test</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant={functionalityTest === "pass" ? "default" : "outline"}
                        onClick={() => setFunctionalityTest("pass")}
                        className={functionalityTest === "pass" ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF]" : ""}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Functional
                      </Button>
                      <Button
                        variant={functionalityTest === "fail" ? "destructive" : "outline"}
                        onClick={() => setFunctionalityTest("fail")}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Non-Functional
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Cosmetic Condition</Label>
                    <Select value={cosmeticCondition} onValueChange={(value: string) => setCosmeticCondition(value as "" | "excellent" | "good" | "fair" | "poor")}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select condition..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent - Like New</SelectItem>
                        <SelectItem value="good">Good - Minor Wear</SelectItem>
                        <SelectItem value="fair">Fair - Visible Wear</SelectItem>
                        <SelectItem value="poor">Poor - Significant Damage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Overall Condition Assessment</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        variant={conditionAssessment === "resellable" ? "default" : "outline"}
                        onClick={() => setConditionAssessment("resellable")}
                        className={conditionAssessment === "resellable" ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF]" : ""}
                      >
                        <PackageCheck className="w-4 h-4 mr-2" />
                        Resellable
                      </Button>
                      <Button
                        variant={conditionAssessment === "repairable" ? "default" : "outline"}
                        onClick={() => setConditionAssessment("repairable")}
                        className={conditionAssessment === "repairable" ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF]" : ""}
                      >
                        <Wrench className="w-4 h-4 mr-2" />
                        Repairable
                      </Button>
                      <Button
                        variant={conditionAssessment === "damaged" ? "default" : "outline"}
                        onClick={() => setConditionAssessment("damaged")}
                        className={conditionAssessment === "damaged" ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF]" : ""}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Damaged
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Inspection Notes</Label>
                    <Textarea
                      placeholder="Document condition details, defects, missing parts, etc..."
                      value={inspectionNotes}
                      onChange={(e) => setInspectionNotes(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Photo Documentation</Label>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setPhotoUploaded(true);
                        toast.success("Photo uploaded");
                      }}
                      className="w-full"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      {photoUploaded ? "Photo Uploaded ✓" : "Take Photo"}
                    </Button>
                  </div>
                  <Separator />

                  <div className="space-y-3">
                    <Label>Replacement Required?</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant={replacementRequired === true ? "default" : "outline"}
                        onClick={() => {
                          setReplacementRequired(true);
                          if (!replacementType) setReplacementType("same-item");
                        }}
                        className={replacementRequired === true ? "bg-gradient-to-br from-purple-500 to-purple-600" : ""}
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Yes - Create Replacement
                      </Button>
                      <Button
                        variant={replacementRequired === false && replacementType === "" ? "outline" : "outline"}
                        onClick={() => {
                          setReplacementRequired(false);
                          setReplacementType("refund-only");
                        }}
                      >
                        <X className="w-4 h-4 mr-2" />
                        No - Refund Only
                      </Button>
                    </div>
                  </div>

                  {replacementRequired && (
                    <div className="space-y-2 p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
                      <Label>Replacement Type</Label>
                      <div className="grid grid-cols-1 gap-2">
                        <Button
                          variant={replacementType === "same-item" ? "default" : "outline"}
                          onClick={() => setReplacementType("same-item")}
                          className={replacementType === "same-item" ? "bg-gradient-to-br from-purple-500 to-purple-600 justify-start" : "justify-start"}
                          size="sm"
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          <div className="text-left">
                            <div className="font-medium">Same Item Replacement</div>
                            <div className="text-xs opacity-80">Replace with identical product</div>
                          </div>
                        </Button>
                        <Button
                          variant={replacementType === "different-item" ? "default" : "outline"}
                          onClick={() => setReplacementType("different-item")}
                          className={replacementType === "different-item" ? "bg-gradient-to-br from-purple-500 to-purple-600 justify-start" : "justify-start"}
                          size="sm"
                        >
                          <Package className="w-4 h-4 mr-2" />
                          <div className="text-left">
                            <div className="font-medium">Different Item Replacement</div>
                            <div className="text-xs opacity-80">Replace with alternative product</div>
                          </div>
                        </Button>
                      </div>
                      {replacementType && replacementType !== "refund-only" && (
                        <div className="flex items-center gap-2 p-2 bg-purple-100 dark:bg-purple-900/30 rounded text-sm">
                          <AlertCircle className="w-4 h-4 text-purple-600" />
                          <span className="text-purple-900 dark:text-purple-300">Replacement order will be created after routing</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* SKU Selection for Different Item Replacement */}
                  {replacementType === "different-item" && (
                    <div className="space-y-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800 mt-3">
                      <Label className="font-medium text-blue-900 dark:text-blue-100">Select Replacement Product</Label>
                      <div className="space-y-2">
                        <Input
                          placeholder="Search by SKU or product name..."
                          value={selectedReplacementSKU}
                          onChange={(e) => {
                            setSelectedReplacementSKU(e.target.value);
                            // Mock price update based on SKU
                            const mockPrice = Math.random() * 200 + 50;
                            setReplacementPrice(Number(mockPrice.toFixed(2)));
                            const diff = mockPrice - originalPrice;
                            setPriceDifference(Number(diff.toFixed(2)));
                            setPaymentRequired(diff > 0);
                          }}
                        />
                        {selectedReplacementSKU && (
                          <div className="space-y-2 p-3 bg-white dark:bg-gray-900 rounded border">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Selected SKU:</span>
                              <span className="text-sm text-muted-foreground">{selectedReplacementSKU || "N/A"}</span>
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Original Product Price:</span>
                              <span className="text-sm font-medium">${originalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Replacement Product Price:</span>
                              <span className="text-sm font-medium">${replacementPrice.toFixed(2)}</span>
                            </div>
                            <Separator />
                            <div className={`flex items-center justify-between p-2 rounded ${
                              priceDifference > 0
                                ? "bg-red-50 dark:bg-red-950/20"
                                : priceDifference < 0
                                ? "bg-green-50 dark:bg-green-950/20"
                                : "bg-gray-50 dark:bg-gray-950/20"
                            }`}>
                              <span className="text-sm font-medium">Price Difference:</span>
                              <span className={`text-sm font-bold ${
                                priceDifference > 0
                                  ? "text-red-600"
                                  : priceDifference < 0
                                  ? "text-green-600"
                                  : "text-gray-600"
                              }`}>
                                {priceDifference > 0 ? "+" : ""}${Math.abs(priceDifference).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Price Adjustment Notice */}
                  {replacementType === "different-item" && selectedReplacementSKU && priceDifference !== 0 && (
                    <div className={`flex items-start gap-2 p-3 rounded-lg border mt-3 ${
                      priceDifference > 0
                        ? "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800"
                        : "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
                    }`}>
                      <AlertCircle className={`w-5 h-5 shrink-0 mt-0.5 ${
                        priceDifference > 0 ? "text-amber-600" : "text-green-600"
                      }`} />
                      <div className="space-y-1">
                        <h4 className={`font-medium text-sm ${
                          priceDifference > 0
                            ? "text-amber-900 dark:text-amber-100"
                            : "text-green-900 dark:text-green-100"
                        }`}>
                          {priceDifference > 0
                            ? "Payment Required"
                            : "Refund Will Be Issued"}
                        </h4>
                        <p className={`text-xs ${
                          priceDifference > 0
                            ? "text-amber-700 dark:text-amber-300"
                            : "text-green-700 dark:text-green-300"
                        }`}>
                          {priceDifference > 0
                            ? `Merchant must pay $${Math.abs(priceDifference).toFixed(2)} for the price difference before shipment or at delivery.`
                            : `Merchant will receive a refund of $${Math.abs(priceDifference).toFixed(2)} for the price difference.`}
                        </p>
                        {priceDifference > 0 && (
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" variant="outline" className="text-xs h-7">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Collect Payment Now
                            </Button>
                            <Button size="sm" variant="outline" className="text-xs h-7">
                              <Clock className="w-3 h-3 mr-1" />
                              Collect at Delivery
                            </Button>
                          </div>
                        )}
                        {priceDifference < 0 && (
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" variant="outline" className="text-xs h-7">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Process Refund
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}



                  {/* System Actions */}
                  <div className="p-3 bg-muted rounded-lg border border-border">
                    <p className="text-xs font-medium text-muted-foreground mb-2">SYSTEM ACTIONS</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="w-3 h-3" />
                        <span>Creating inspection record...</span>
                        {conditionAssessment && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Upload className="w-3 h-3" />
                        <span>Uploading documentation...</span>
                        {photoUploaded && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleInspectionComplete}
                    className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                  >
                    Complete Inspection
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 3: Routing Decision */}
          {currentStep === "routing-decision" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-transparent dark:bg-indigo-950/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
                <MapPin className="w-5 h-5 text-indigo-600" />
                <div>
                  <h3 className="font-medium text-indigo-900">Step 3: Determine Routing Zone</h3>
                  <p className="text-sm text-indigo-700">Select destination based on condition assessment</p>
                </div>
              </div>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Inspection Results</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Functionality</p>
                        <Badge variant={functionalityTest === "pass" ? "default" : "destructive"} className="mt-1">
                          {functionalityTest === "pass" ? "Functional" : "Non-Functional"}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Condition</p>
                        <Badge className="mt-1 bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800">
                          {conditionAssessment}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Select Routing Zone</Label>
                    <div className="grid gap-3">
                      <button
                        onClick={() => setRoutingZone("restock")}
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                          routingZone === "restock"
                            ? "border-green-500 bg-transparent dark:bg-green-950/20"
                            : "border-border hover:border-green-300"
                        }`}
                        disabled={conditionAssessment !== "resellable"}
                      >
                        <Boxes className="w-5 h-5 text-green-600" />
                        <div className="text-left flex-1">
                          <p className="font-medium text-foreground">Restock Zone</p>
                          <p className="text-sm text-muted-foreground">Return to inventory for resale</p>
                        </div>
                        {routingZone === "restock" && <CheckCircle className="w-5 h-5 text-green-600" />}
                      </button>

                      <button
                        onClick={() => setRoutingZone("repair")}
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                          routingZone === "repair"
                            ? "border-blue-500 bg-transparent dark:bg-blue-950/20"
                            : "border-border hover:border-blue-300"
                        }`}
                        disabled={conditionAssessment === "resellable"}
                      >
                        <Wrench className="w-5 h-5 text-blue-600" />
                        <div className="text-left flex-1">
                          <p className="font-medium text-foreground">Repair Zone</p>
                          <p className="text-sm text-muted-foreground">Send for refurbishment and testing</p>
                        </div>
                        {routingZone === "repair" && <CheckCircle className="w-5 h-5 text-blue-600" />}
                      </button>

                      <button
                        onClick={() => setRoutingZone("disposal")}
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                          routingZone === "disposal"
                            ? "border-red-500 bg-transparent dark:bg-red-950/20"
                            : "border-border hover:border-red-300"
                        }`}
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                        <div className="text-left flex-1">
                          <p className="font-medium text-foreground">Disposal Zone</p>
                          <p className="text-sm text-muted-foreground">Process for proper disposal/recycling</p>
                        </div>
                        {routingZone === "disposal" && <CheckCircle className="w-5 h-5 text-red-600" />}
                      </button>

                      <button
                        onClick={() => setRoutingZone("replacement")}
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                          routingZone === "replacement"
                            ? "border-purple-500 bg-transparent dark:bg-purple-950/20"
                            : "border-border hover:border-purple-300"
                        }`}
                      >
                        <RefreshCw className="w-5 h-5 text-purple-600" />
                        <div className="text-left flex-1">
                          <p className="font-medium text-foreground">Replacement Required</p>
                          <p className="text-sm text-muted-foreground">Create replacement order for merchant</p>
                        </div>
                        {routingZone === "replacement" && <CheckCircle className="w-5 h-5 text-purple-600" />}
                      </button>
                    </div>
                  </div>

                  {requiresApproval && (
                    <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                        <p className="text-sm font-medium text-amber-900">Manager Approval Required</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-amber-700">
                        {approvalStatus === "pending" && (
                          <>
                            <Clock className="w-4 h-4 animate-pulse" />
                            <span>Waiting for manager approval...</span>
                          </>
                        )}
                        {approvalStatus === "approved" && (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-green-700">Approved by Manager</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* System Actions */}
                  <div className="p-3 bg-muted rounded-lg border border-border">
                    <p className="text-xs font-medium text-muted-foreground mb-2">SYSTEM ACTIONS</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <BarChart3 className="w-3 h-3" />
                        <span>Applying routing logic...</span>
                        {routingZone && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Bell className="w-3 h-3" />
                        <span>Notifying relevant teams...</span>
                        {routingZone && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleRoutingDecision}
                    disabled={!routingZone || (requiresApproval && approvalStatus !== "approved")}
                    className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                  >
                    Confirm Routing Decision
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 4: Physical Routing */}
          {currentStep === "physical-routing" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <Package className="w-5 h-5 text-green-600" />
                <div>
                  <h3 className="font-medium text-green-900">Step 4: Physical Routing & Tagging</h3>
                  <p className="text-sm text-green-700">Tag item and move to designated zone</p>
                </div>
              </div>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-border">
                    <div className="flex items-center gap-3 mb-3">
                      {getZoneIcon(routingZone)}
                      <div>
                        <p className="font-medium text-foreground">Destination Zone</p>
                        <Badge className={getZoneColor(routingZone)}>
                          {routingZone?.toUpperCase()} ZONE
                        </Badge>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location:</span>
                        <span className="font-medium">
                          {routingZone === "restock" && "Aisle 12, Bay C"}
                          {routingZone === "repair" && "Workshop Area 3"}
                          {routingZone === "disposal" && "Processing Dock 2"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Estimated Time:</span>
                        <span className="font-medium">5-10 minutes</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Generate Physical Tag</Label>
                    <Button
                      variant="outline"
                      onClick={() => {
                        const tag = `${routingZone?.toUpperCase()}-${returnOrder?.id}-${Date.now().toString().slice(-4)}`;
                        setPhysicalTag(tag);
                        toast.success("Tag generated", {
                          description: "Print tag and attach to item"
                        });
                      }}
                      className="w-full"
                      disabled={!!physicalTag}
                    >
                      <Tag className="w-4 h-4 mr-2" />
                      {physicalTag ? `Tag: ${physicalTag}` : "Generate Tag"}
                    </Button>
                  </div>

                  {physicalTag && (
                    <div className="space-y-3">
                      <div className="p-4 border-2 border-dashed border-border rounded-lg text-center">
                        <p className="text-xs text-muted-foreground mb-1">ROUTING TAG</p>
                        <p className="text-lg font-mono font-bold text-foreground">{physicalTag}</p>
                        <div className="mt-2 flex gap-2 justify-center">
                          <Badge variant="outline">{routingZone}</Badge>
                          <Badge variant="outline">{conditionAssessment}</Badge>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        onClick={() => {
                          setDestinationConfirmed(true);
                          toast.success("Destination confirmed");
                        }}
                        className="w-full"
                        disabled={destinationConfirmed}
                      >
                        <CheckSquare className="w-4 h-4 mr-2" />
                        {destinationConfirmed ? "Movement Confirmed ✓" : "Confirm Item Moved to Zone"}
                      </Button>
                    </div>
                  )}

                  {/* System Actions */}
                  <div className="p-3 bg-muted rounded-lg border border-border">
                    <p className="text-xs font-medium text-muted-foreground mb-2">SYSTEM ACTIONS</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Tag className="w-3 h-3" />
                        <span>Generating routing tag...</span>
                        {physicalTag && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span>Updating item location...</span>
                        {destinationConfirmed && <CheckCircle className="w-3 h-3 text-green-600 ml-auto" />}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handlePhysicalRouting}
                    disabled={!physicalTag || !destinationConfirmed}
                    className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                  >
                    Proceed to System Update
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 5: Inventory Update */}
          {currentStep === "inventory-update" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <Database className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="font-medium text-blue-900">Step 5: Update Inventory & ERP Systems</h3>
                  <p className="text-sm text-blue-700">Synchronizing warehouse and enterprise systems</p>
                </div>
              </div>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="space-y-3">
                    <div className={`p-4 rounded-lg border-2 transition-all ${
                      inventoryUpdated
                        ? "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800"
                        : "bg-muted border-border"
                    }`}>
                      <div className="flex items-center gap-3">
                        <Database className="w-5 h-5 text-blue-600" />
                        <div className="flex-1">
                          <p className="font-medium text-foreground">Warehouse Inventory System</p>
                          <p className="text-sm text-muted-foreground">Updating stock levels and item status</p>
                        </div>
                        {inventoryUpdated ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-muted-foreground animate-pulse" />
                        )}
                      </div>
                      {inventoryUpdated && (
                        <div className="mt-3 p-2 bg-card rounded border border-green-200 dark:border-green-800">
                          <p className="text-xs text-muted-foreground">Stock Adjustment:</p>
                          <p className="text-sm font-medium text-green-700">
                            {routingZone === "restock" && "+1 Available Stock"}
                            {routingZone === "repair" && "+1 Repair Queue"}
                            {routingZone === "disposal" && "+1 Disposal Queue"}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className={`p-4 rounded-lg border-2 transition-all ${
                      erpSynced
                        ? "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800"
                        : "bg-muted border-border"
                    }`}>
                      <div className="flex items-center gap-3">
                        <TrendingUp className="w-5 h-5 text-purple-600" />
                        <div className="flex-1">
                          <p className="font-medium text-foreground">ERP Integration</p>
                          <p className="text-sm text-muted-foreground">Syncing with enterprise resource planning</p>
                        </div>
                        {erpSynced ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-muted-foreground animate-pulse" />
                        )}
                      </div>
                      {erpSynced && (
                        <div className="mt-3 p-2 bg-card rounded border border-green-200 dark:border-green-800">
                          <p className="text-xs text-muted-foreground">ERP Updates:</p>
                          <ul className="text-sm text-green-700 space-y-1 mt-1">
                            <li>✓ Financial records updated</li>
                            <li>✓ Merchant account credited</li>
                            <li>✓ Return RMA closed</li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {!inventoryUpdated && (
                    <Button
                      onClick={handleInventoryUpdate}
                      className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                    >
                      <Database className="w-4 h-4 mr-2" />
                      Start System Updates
                    </Button>
                  )}

                  {erpSynced && (
                    <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <p className="font-medium text-green-900">All Systems Updated Successfully</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 6: Completion */}
          {currentStep === "completion" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <h3 className="font-medium text-green-900">Return Processing Complete!</h3>
                  <p className="text-sm text-green-700">All steps completed successfully</p>
                </div>
              </div>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 mx-auto bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-foreground">Processing Complete</h3>
                      <p className="text-sm text-muted-foreground">Return order {returnOrder?.id} has been processed</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <p className="font-medium text-muted-foreground">Processing Summary</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground">Condition</p>
                        <Badge className="mt-1 bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800">
                          {conditionAssessment}
                        </Badge>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground">Routing</p>
                        <Badge className={`mt-1 ${getZoneColor(routingZone)}`}>
                          {routingZone}
                        </Badge>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground">Tag Number</p>
                        <p className="text-sm font-mono font-medium text-foreground mt-1">{physicalTag}</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="text-xs text-muted-foreground">Systems</p>
                        <p className="text-sm font-medium text-green-600 mt-1">All Synced ✓</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Next Actions</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {routingZone === "restock" && (
                        <li>• Item available for new orders</li>
                      )}
                      {routingZone === "repair" && (
                        <li>• Item queued for technician assessment</li>
                      )}
                      {routingZone === "disposal" && (
                        <li>• Item scheduled for proper disposal/recycling</li>
                      )}
                      <li>• Merchant refund processed automatically</li>
                      <li>• Return documentation archived</li>
                    </ul>
                  </div>

                  <Button
                    onClick={handleComplete}
                    className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Close Workflow
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
