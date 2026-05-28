import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import {
  Package,
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertTriangle,
  RotateCcw,
  Archive,
  PackageX,
  Undo2,
  RefreshCw,
  FileText,
  Truck,
  Mail,
  X
} from "lucide-react";
import { toast } from "sonner";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface UnifiedCancellationWorkflowPageProps {
  currentRole: UserRole;
  orderId: string;
  orderStage: 'before-pick' | 'after-pick' | 'after-ship';
  onBack: () => void;
}

interface CancellationStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed" | "failed";
  estimatedTime: string;
  details?: string[];
}

export function UnifiedCancellationWorkflowPage({
  currentRole,
  orderId,
  orderStage,
  onBack
}: UnifiedCancellationWorkflowPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  // Mock order data based on stage
  const getOrderData = () => {
    const baseData = {
      id: orderId || "CNL-2025-001",
      originalOrderId: "ORD-2025-001",
      merchantName: "TechCorp Solutions",
      cancelledDate: new Date().toLocaleString(),
      assignedTo: "Alex Johnson",
      priority: "high" as const,
      reason: "Merchant requested cancellation"
    };

    if (orderStage === 'before-pick') {
      return {
        ...baseData,
        items: [
          { name: "POS Terminal", quantity: 1, sku: "POS-001", location: "Zone A-15", status: "pending" },
          { name: "Card Reader", quantity: 2, sku: "CR-002", location: "Zone B-07", status: "pending" }
        ],
        totalItems: 3
      };
    } else if (orderStage === 'after-pick') {
      return {
        ...baseData,
        items: [
          { name: "Clover Mini POS", quantity: 2, sku: "CLV-MINI-001", location: "Packed Box #A125", packed: true },
          { name: "Receipt Printer", quantity: 1, sku: "TP-80-BLK", location: "Packed Box #A125", packed: true }
        ],
        totalItems: 3,
        packedBoxes: 1,
        packingDate: "01/16/2025 10:45 AM"
      };
    } else {
      return {
        ...baseData,
        items: [
          { name: "POS Terminal", quantity: 1, sku: "POS-001", shipped: true },
          { name: "Card Reader", quantity: 2, sku: "CR-002", shipped: true }
        ],
        totalItems: 3,
        shippingDate: "01/14/2025 3:00 PM",
        trackingNumber: "TRK-2025-12345",
        carrier: "A2Z Express"
      };
    }
  };

  const orderData = getOrderData();

  // Define steps based on stage
  const getWorkflowSteps = (): CancellationStep[] => {
    if (orderStage === 'before-pick') {
      return [
        {
          id: "verify-order",
          title: "Verify Order",
          description: "Confirm order details and cancellation reason",
          status: "pending",
          estimatedTime: "1 min",
          details: [
            "Review order items",
            "Confirm cancellation reason",
            "Verify no items have been picked"
          ]
        },
        {
          id: "update-status",
          title: "Update Order Status",
          description: "Mark order as cancelled in system",
          status: "pending",
          estimatedTime: "1 min",
          details: [
            "Update order status to 'Cancelled'",
            "Release inventory allocation",
            "Update merchant notification queue"
          ]
        }
      ];
    } else if (orderStage === 'after-pick') {
      return [
        {
          id: "locate-boxes",
          title: "Locate Packed Boxes",
          description: "Find and retrieve packed boxes from staging area",
          status: "pending",
          estimatedTime: "2-3 min",
          details: [
            "Locate boxes in staging area",
            "Verify box labels match order",
            "Move boxes to unpacking station"
          ]
        },
        {
          id: "unpack-items",
          title: "Unpack & Inspect Items",
          description: "Carefully unpack and verify item condition",
          status: "pending",
          estimatedTime: "5-10 min",
          details: [
            "Open packed boxes",
            "Remove packing materials",
            "Inspect items for damage"
          ]
        },
        {
          id: "return-inventory",
          title: "Return Items to Inventory",
          description: "Return items to original shelf locations",
          status: "pending",
          estimatedTime: "8-12 min",
          details: [
            "Scan items back into inventory",
            "Return to original locations",
            "Update stock levels"
          ]
        },
        {
          id: "finalize",
          title: "Finalize Cancellation",
          description: "Complete cancellation and update systems",
          status: "pending",
          estimatedTime: "2-3 min",
          details: [
            "Update order status to 'Cancelled'",
            "Process refund if applicable",
            "Notify merchant service team"
          ]
        }
      ];
    } else {
      return [
        {
          id: "generate-label",
          title: "Generate Return Label",
          description: "Create shipping label for return",
          status: "pending",
          estimatedTime: "2 min",
          details: [
            "Generate return shipping label",
            "Email label to merchant",
            "Create return authorization"
          ]
        },
        {
          id: "await-return",
          title: "Await Item Return",
          description: "Wait for items to be returned by merchant",
          status: "pending",
          estimatedTime: "3-7 days",
          details: [
            "Monitor tracking information",
            "Receive returned package",
            "Verify package contents"
          ]
        },
        {
          id: "inspect-items",
          title: "Inspect Returned Items",
          description: "Assess condition of returned items",
          status: "pending",
          estimatedTime: "10-15 min",
          details: [
            "Unpack returned items",
            "Inspect for damage",
            "Document item condition"
          ]
        },
        {
          id: "process-refund",
          title: "Process Refund",
          description: "Issue refund and restock items",
          status: "pending",
          estimatedTime: "5 min",
          details: [
            "Process merchant refund",
            "Return items to inventory",
            "Update order status to complete"
          ]
        }
      ];
    }
  };

  const [steps, setSteps] = useState<CancellationStep[]>(getWorkflowSteps());

  // Start workflow
  const startWorkflow = async () => {
    setIsProcessing(true);
    setCurrentStep(0);
    setProgress(0);

    toast.info("Starting Cancellation Process", {
      description: `Processing ${orderStage} cancellation for ${orderData.id}`
    });

    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      setSteps(prev => prev.map((step, index) => ({
        ...step,
        status: index === i ? "in-progress" : index < i ? "completed" : "pending"
      })));

      const stepDuration = orderStage === 'before-pick' ? 1500 :
                           orderStage === 'after-pick' ? (i === 0 ? 2000 : i === 1 ? 6000 : i === 2 ? 8000 : 3000) :
                           (i === 0 ? 2000 : 1000);

      await new Promise(resolve => {
        const progressInterval = setInterval(() => {
          setProgress(prev => {
            const newProgress = prev + (100 / steps.length / (stepDuration / 100));
            if (newProgress >= ((i + 1) / steps.length) * 100) {
              clearInterval(progressInterval);
              resolve(true);
              return ((i + 1) / steps.length) * 100;
            }
            return newProgress;
          });
        }, 100);
      });

      setSteps(prev => prev.map((step, index) => ({
        ...step,
        status: index <= i ? "completed" : "pending"
      })));

      toast.success(`${steps[i].title} completed`, {
        description: `Step ${i + 1} of ${steps.length} completed successfully`
      });
    }

    setIsProcessing(false);
    setCurrentStep(steps.length);

    toast.success("Cancellation Process Complete", {
      description: `Order ${orderData.id} has been successfully cancelled`
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "in-progress": return "text-blue-600 bg-transparent dark:bg-blue-950/30";
      case "failed": return "text-red-600 bg-transparent dark:bg-red-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="w-4 h-4" />;
      case "in-progress": return <RefreshCw className="w-4 h-4 animate-spin" />;
      case "failed": return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStageIcon = () => {
    switch (orderStage) {
      case "before-pick": return <Package className="w-4 h-4 text-white" />;
      case "after-pick": return <PackageX className="w-4 h-4 text-white" />;
      case "after-ship": return <Truck className="w-4 h-4 text-white" />;
    }
  };

  const getStageLabel = () => {
    switch (orderStage) {
      case "before-pick": return "Pre-Shipping Cancellation";
      case "after-pick": return "Post-Picking Cancellation";
      case "after-ship": return "Post-Shipping Cancellation";
    }
  };

  const getStageColor = () => {
    switch (orderStage) {
      case "before-pick": return "from-blue-500 to-blue-600";
      case "after-pick": return "from-orange-500 to-orange-600";
      case "after-ship": return "from-purple-500 to-purple-600";
    }
  };

  const isProcessComplete = currentStep >= steps.length && !isProcessing;

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack} className="shrink-0">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 bg-gradient-to-br ${getStageColor()} rounded-xl flex items-center justify-center shadow-lg`}>
            {getStageIcon()}
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{getStageLabel()}</h1>
            <p className="text-sm text-muted-foreground">Process order cancellation workflow</p>
          </div>
        </div>
      </div>

      {/* Order Information */}
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            Order Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Cancellation ID</p>
              <p className="font-medium">{orderData.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Original Order</p>
              <p className="font-medium">{orderData.originalOrderId}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Merchant</p>
              <p className="font-medium">{orderData.merchantName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Priority</p>
              <Badge className={`${orderData.priority === 'high' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' : 'bg-muted text-foreground'}`}>
                {orderData.priority.toUpperCase()}
              </Badge>
            </div>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Cancellation Reason</p>
            <p className="text-sm bg-muted p-3 rounded-lg">{orderData.reason}</p>
          </div>
        </CardContent>
      </Card>

      {/* Workflow Steps */}
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Undo2 className="w-5 h-5 text-primary" />
            Cancellation Workflow
          </CardTitle>
          <CardDescription>
            {orderStage === 'before-pick' && "Quick cancellation for orders not yet picked"}
            {orderStage === 'after-pick' && "Unpack items and return to inventory"}
            {orderStage === 'after-ship' && "Process return and refund for shipped orders"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={step.id} className={`border rounded-lg p-4 transition-all duration-200 ${
                step.status === "in-progress" ? "border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20" :
                step.status === "completed" ? "border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20" :
                "border-border"
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${getStatusColor(step.status)}`}>
                    {getStatusIcon(step.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">{step.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{step.estimatedTime}</span>
                        <Badge className={getStatusColor(step.status)}>
                          {step.status.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{step.description}</p>

                    {step.details && (showDetails || step.status === "in-progress") && (
                      <div className="mt-3 pl-4 border-l-2 border-border">
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {step.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setShowDetails(!showDetails)}
                disabled={isProcessing}
              >
                <FileText className="w-4 h-4 mr-2" />
                {showDetails ? 'Hide' : 'Show'} Details
              </Button>
              {isProcessComplete && (
                <Button variant="outline" onClick={onBack}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Orders
                </Button>
              )}
            </div>
            <div className="flex items-center gap-3">
              {!isProcessing && !isProcessComplete && (
                <Button
                  onClick={startWorkflow}
                  className={`bg-gradient-to-r ${getStageColor()} hover:opacity-90 text-white`}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Start Cancellation Process
                </Button>
              )}
              {isProcessComplete && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Cancellation Complete</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Completion Summary */}
      {isProcessComplete && (
        <Card className="border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-transparent dark:bg-green-950/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-green-900 dark:text-green-100">Cancellation Successful</h3>
                <p className="text-green-700 dark:text-green-300 mt-1">
                  {orderStage === 'before-pick' && `Order ${orderData.id} has been cancelled. No items were picked or shipped.`}
                  {orderStage === 'after-pick' && `Order ${orderData.id} has been cancelled. All items have been returned to inventory.`}
                  {orderStage === 'after-ship' && `Order ${orderData.id} cancellation processed. Return label sent and refund will be issued upon receipt.`}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="bg-card p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">Items Processed</p>
                    <p className="font-medium text-green-900 dark:text-green-100">{orderData.totalItems} items</p>
                  </div>
                  <div className="bg-card p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="font-medium text-green-900 dark:text-green-100">Cancelled</p>
                  </div>
                  <div className="bg-card p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">Stage</p>
                    <p className="font-medium text-green-900 dark:text-green-100">{getStageLabel()}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
    </AsyncDataContainer>
  );
}
