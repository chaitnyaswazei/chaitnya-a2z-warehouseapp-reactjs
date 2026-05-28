import { useState, useEffect } from "react";
import { toast } from "sonner";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Package,
  AlertCircle,
  CheckCircle2,
  Truck,
  RotateCcw,
  Mail,
  ArrowRight,
  Clock,
  Archive
} from "lucide-react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Separator } from "../../ui/separator";

interface Order {
  id: string;
  merchantName: string;
  items: number;
  priority: string;
  status: string;
  assignedTo: string;
  dueDate: string;
  location: string;
  type: string;
}

export type CancellationStage = "before-pick" | "after-pick" | "after-ship";

interface CancellationResult {
  stage: CancellationStage;
  newStatus: string;
  timestamp: string;
  reason: string;
  inventoryUpdated?: boolean;
  workflow?: string[];
  itemsReturned?: number;
  returnOrderId?: string;
  linkedToOriginalOrder?: string;
  returnLabel?: string;
}

interface CancelOrderFlowProps {
  order: Order;
  cancellationReason: string;
  onComplete: (stage: CancellationStage, data: CancellationResult) => void;
  onCancel: () => void;
}

// Stage detection helper function
export function getOrderCancellationStage(status: string): CancellationStage {
  const lowerStatus = status.toLowerCase();

  // Flow 1: Before Pick&Pack (Immediate Cancellation)
  if (
    lowerStatus === "to-do" ||
    lowerStatus === "assigned" ||
    lowerStatus === "new" ||
    lowerStatus === "pending"
  ) {
    return "before-pick";
  }

  // Flow 2: After Pick&Pack (Unpack Workflow)
  if (
    lowerStatus === "picked" ||
    lowerStatus === "packed" ||
    lowerStatus === "ready to ship" ||
    lowerStatus === "in-progress" ||
    lowerStatus === "validated"
  ) {
    return "after-pick";
  }

  // Flow 3: After Shipping (Return Flow)
  if (
    lowerStatus === "shipped" ||
    lowerStatus === "in-transit" ||
    lowerStatus === "delivered" ||
    lowerStatus === "completed"
  ) {
    return "after-ship";
  }

  // Default to before-pick for unknown statuses
  return "before-pick";
}

interface AdditionalEmailData {
  status?: string;
  progress?: number;
  returnOrderId?: string;
  originalOrderId?: string;
  returnShippingLabel?: string;
}

// Email notification helper (mock implementation)
export function sendCancellationEmail(
  stage: CancellationStage,
  order: Order,
  reason: string,
  additionalData?: AdditionalEmailData
): void {
  console.group(`📧 Cancellation Email Notification - ${stage.toUpperCase()}`);
  console.log("Order ID:", order.id);
  console.log("Merchant:", order.merchantName);
  console.log("Reason:", reason);
  console.log("Stage:", stage);
  console.log("Additional Data:", additionalData);
  console.groupEnd();

  // Mock email content based on stage
  const emailContent = {
    "before-pick": {
      subject: `Order Cancelled: ${order.id}`,
      body: `Your order ${order.id} has been cancelled. Reason: ${reason}. No action required.`
    },
    "after-pick": {
      subject: `Order Cancellation - Unpacking Required: ${order.id}`,
      body: `Order ${order.id} is being unpacked. Items will be returned to inventory. Status: ${additionalData?.status || 'Processing'}`
    },
    "after-ship": {
      subject: `Return Label Generated: ${order.id}`,
      body: `A return label has been generated for order ${order.id}. Return Order: ${additionalData?.returnOrderId}. Please ship items back using provided label.`
    }
  };

  console.log("Email Content:", emailContent[stage]);
}

// Generate return order ID
function generateReturnOrderId(): string {
  const currentYear = new Date().getFullYear();
  const randomNumber = Math.floor(Math.random() * 90000) + 10000;
  return `RET-${currentYear}-${randomNumber.toString().padStart(5, "0")}`;
}

interface InventoryItem {
  sku: string;
  name: string;
  quantity: number;
  location: string;
}

// Update inventory helper (mock)
function updateInventoryFromCancellation(order: Order, items: InventoryItem[]): void {
  console.group("📦 Inventory Update - Items Returned");
  console.log("Order ID:", order.id);
  console.log("Items returned to inventory:", items);
  console.log("Location:", order.location);
  console.log("Total items:", order.items);
  console.groupEnd();

  toast.success(`${order.items} items returned to inventory in ${order.location}`);
}

export function CancelOrderFlow({
  order,
  cancellationReason,
  onComplete,
  onCancel
}: CancelOrderFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const stage = getOrderCancellationStage(order.status);
  const [currentStep, setCurrentStep] = useState(0);
  const [unpackingProgress, setUnpackingProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  // Flow 1: Before Pick&Pack - Immediate Cancellation
  const handleImmediateCancellation = () => {
    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      // Send email notification
      sendCancellationEmail("before-pick", order, cancellationReason);

      // Complete cancellation
      const result = {
        stage: "before-pick" as CancellationStage,
        newStatus: "Cancelled",
        timestamp: new Date().toISOString(),
        reason: cancellationReason,
        inventoryUpdated: false
      };

      toast.success(`Order ${order.id} cancelled successfully`);
      setIsProcessing(false);
      onComplete("before-pick", result);
    }, 1500);
  };

  // Flow 2: After Pick&Pack - Unpack Workflow
  const handleUnpackWorkflow = () => {
    setIsProcessing(true);

    const steps = [
      { status: "Cancellation Requested", progress: 25 },
      { status: "Unpacking", progress: 50 },
      { status: "Unpacked", progress: 75 },
      { status: "Cancelled", progress: 100 }
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        const step = steps[stepIndex];
        setCurrentStep(stepIndex);
        setUnpackingProgress(step.progress);

        // Send email at each stage
        sendCancellationEmail("after-pick", order, cancellationReason, {
          status: step.status,
          progress: step.progress
        });

        stepIndex++;
      } else {
        clearInterval(interval);

        // Update inventory - add items back
        const mockItems = Array.from({ length: order.items }, (_, i) => ({
          sku: `ITEM-${i + 1}`,
          name: `Product ${i + 1}`,
          quantity: 1,
          location: order.location
        }));

        updateInventoryFromCancellation(order, mockItems);

        const result = {
          stage: "after-pick" as CancellationStage,
          newStatus: "Cancelled",
          timestamp: new Date().toISOString(),
          reason: cancellationReason,
          inventoryUpdated: true,
          workflow: steps.map(s => s.status),
          itemsReturned: order.items
        };

        toast.success(`Order ${order.id} unpacked and cancelled successfully`);
        setIsProcessing(false);
        onComplete("after-pick", result);
      }
    }, 1200);
  };

  // Flow 3: After Shipping - Return Flow
  const handleReturnFlow = () => {
    setIsProcessing(true);

    setTimeout(() => {
      // Generate return order
      const returnOrderId = generateReturnOrderId();

      // Send return label email
      sendCancellationEmail("after-ship", order, cancellationReason, {
        returnOrderId,
        originalOrderId: order.id,
        returnShippingLabel: `LABEL-${returnOrderId}`
      });

      const result = {
        stage: "after-ship" as CancellationStage,
        newStatus: "Return Initiated",
        timestamp: new Date().toISOString(),
        reason: cancellationReason,
        returnOrderId,
        linkedToOriginalOrder: order.id,
        returnLabel: `LABEL-${returnOrderId}`,
        inventoryUpdated: false
      };

      toast.success(`Return order ${returnOrderId} created for ${order.id}`);
      setIsProcessing(false);
      onComplete("after-ship", result);
    }, 1500);
  };

  // Render Flow 1: Immediate Cancellation UI
  const renderImmediateCancellation = () => (
    <div className="space-y-6">
      <div className="flex items-start gap-4 p-4 bg-transparent dark:bg-green-950/20 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
        <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
        <div className="space-y-1">
          <h4 className="font-semibold text-green-900 dark:text-green-100">
            Immediate Cancellation Available
          </h4>
          <p className="text-sm text-green-700 dark:text-green-300">
            This order has not been picked or packed yet. It can be cancelled immediately with no inventory changes required.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Cancellation Process
          </CardTitle>
          <CardDescription>Order will be cancelled immediately</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground dark:text-muted-foreground">
                Current Status
              </span>
              <Badge variant="secondary" className="capitalize">
                {order.status}
              </Badge>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground mx-auto" />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground dark:text-muted-foreground">
                New Status
              </span>
              <Badge variant="destructive">Cancelled</Badge>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Notification
            </h4>
            <p className="text-sm text-muted-foreground dark:text-muted-foreground">
              A cancellation notification will be sent to {order.merchantName}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Actions Taken</h4>
            <ul className="text-sm text-muted-foreground dark:text-muted-foreground space-y-1 list-disc list-inside">
              <li>Order status updated to "Cancelled"</li>
              <li>Email notification sent</li>
              <li>No inventory changes needed</li>
              <li>Cancellation logged in system</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel} disabled={isProcessing}>
          Back
        </Button>
        <Button
          onClick={handleImmediateCancellation}
          disabled={isProcessing}
          variant="destructive"
        >
          {isProcessing ? "Processing..." : "Confirm Cancellation"}
        </Button>
      </div>
    </div>
  );

  // Render Flow 2: Unpack Workflow UI
  const renderUnpackWorkflow = () => {
    const steps = [
      "Cancellation Requested",
      "Unpacking",
      "Unpacked",
      "Cancelled"
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-start gap-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
          <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <h4 className="font-semibold text-amber-900 dark:text-amber-100">
              Unpacking Required
            </h4>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              This order has been picked/packed. Warehouse staff must unpack items and return them to inventory before cancellation can be completed.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Archive className="h-5 w-5" />
              Unpack Workflow
            </CardTitle>
            <CardDescription>
              {isProcessing
                ? "Processing unpacking workflow..."
                : "Multi-step process to return items to inventory"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isProcessing && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    {steps[currentStep]}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {unpackingProgress}%
                  </span>
                </div>
                <Progress value={unpackingProgress} className="h-2" />
              </div>
            )}

            <div className="space-y-3">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={`flex items-center gap-3 p-3 rounded-lg border ${
                    isProcessing && index === currentStep
                      ? "bg-transparent dark:bg-blue-950/20 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
                      : isProcessing && index < currentStep
                      ? "bg-transparent dark:bg-green-950/20 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                      : "bg-muted dark:bg-gray-800 border-border dark:border-gray-700"
                  }`}
                >
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    isProcessing && index < currentStep
                      ? "bg-transparent dark:bg-green-950/200 text-white"
                      : isProcessing && index === currentStep
                      ? "bg-transparent dark:bg-blue-950/200 text-white"
                      : "bg-gray-300 dark:bg-gray-600 text-muted-foreground dark:text-muted-foreground"
                  }`}>
                    {index + 1}
                  </div>
                  <span className={`text-sm ${
                    isProcessing && index <= currentStep
                      ? "font-semibold"
                      : "text-muted-foreground dark:text-muted-foreground"
                  }`}>
                    {step}
                  </span>
                  {isProcessing && index === currentStep && (
                    <Clock className="h-4 w-4 text-blue-500 ml-auto animate-spin" />
                  )}
                  {isProcessing && index < currentStep && (
                    <CheckCircle2 className="h-4 w-4 text-green-500 ml-auto" />
                  )}
                </div>
              ))}
            </div>

            <Separator />

            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Inventory Update</h4>
              <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                {order.items} items will be returned to {order.location}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Notifications
              </h4>
              <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                Email notifications will be sent at each stage of the unpacking process
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onCancel} disabled={isProcessing}>
            Back
          </Button>
          <Button
            onClick={handleUnpackWorkflow}
            disabled={isProcessing}
            variant="destructive"
          >
            {isProcessing ? "Processing..." : "Start Unpacking Process"}
          </Button>
        </div>
      </div>
    );
  };

  // Render Flow 3: Return Flow UI
  const renderReturnFlow = () => {
    const returnOrderId = generateReturnOrderId();

    return (
      <div className="space-y-6">
        <div className="flex items-start gap-4 p-4 bg-transparent dark:bg-blue-950/20 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <Truck className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100">
              Return Process Required
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              This order has already been shipped. A return order will be created and a return shipping label will be generated for the merchant.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RotateCcw className="h-5 w-5" />
              Return Order Creation
            </CardTitle>
            <CardDescription>Generate return label and create return order</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground dark:text-muted-foreground">
                  Original Order
                </span>
                <Badge variant="secondary">{order.id}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground dark:text-muted-foreground">
                  Return Order ID
                </span>
                <Badge variant="outline" className="font-mono">
                  {returnOrderId}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground dark:text-muted-foreground">
                  Current Status
                </span>
                <Badge variant="secondary" className="capitalize">
                  {order.status}
                </Badge>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground mx-auto" />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground dark:text-muted-foreground">
                  New Status
                </span>
                <Badge variant="outline" className="bg-transparent dark:bg-blue-950/20 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300">
                  Return Initiated
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h4 className="text-sm font-semibold flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Return Instructions
              </h4>
              <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                Merchant will receive email with return shipping label and instructions
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Return Workflow</h4>
              <ul className="text-sm text-muted-foreground dark:text-muted-foreground space-y-1 list-disc list-inside">
                <li>Return label generated: LABEL-{returnOrderId}</li>
                <li>Merchant ships items back to warehouse</li>
                <li>Warehouse receives and inspects return</li>
                <li>Items returned to inventory</li>
                <li>Refund processed (if applicable)</li>
              </ul>
            </div>

            <div className="p-3 bg-muted dark:bg-gray-800 rounded-lg border">
              <p className="text-xs text-muted-foreground dark:text-muted-foreground">
                <strong>Note:</strong> This order will be linked to return order {returnOrderId}.
                Track return progress in the Returns section.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onCancel} disabled={isProcessing}>
            Back
          </Button>
          <Button
            onClick={handleReturnFlow}
            disabled={isProcessing}
            variant="destructive"
          >
            {isProcessing ? "Processing..." : "Generate Return Label"}
          </Button>
        </div>
      </div>
    );
  };

  // Render appropriate flow based on stage
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Cancellation Flow</h3>
          <p className="text-sm text-muted-foreground dark:text-muted-foreground">
            Order {order.id} - {order.merchantName}
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          {stage === "before-pick" && "Flow 1: Immediate"}
          {stage === "after-pick" && "Flow 2: Unpack"}
          {stage === "after-ship" && "Flow 3: Return"}
        </Badge>
      </div>

      <Separator />

      {stage === "before-pick" && renderImmediateCancellation()}
      {stage === "after-pick" && renderUnpackWorkflow()}
      {stage === "after-ship" && renderReturnFlow()}
    </div>
  );
}
