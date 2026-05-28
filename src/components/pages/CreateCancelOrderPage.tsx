import { useState, useEffect } from 'react';
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { CancelOrderFlow, CancellationStage, getOrderCancellationStage } from "../flows/order/CancelOrderFlow";
import { AsyncDataContainer } from "../ui/async-data-container";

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

interface CancellationData {
  cancellationLabel: string;
  cancellationReason: string;
  emailLabel?: boolean;
  email?: string;
  timestamp: string;
}

interface CreateCancelOrderPageProps {
  order?: Order | null;
  onBack: () => void;
  onCancellationComplete?: (stage: CancellationStage, data: CancellationData) => void;
}

const CANCELLATION_REASONS = [
  "Merchant requested cancellation",
  "Out of stock - unable to fulfill",
  "Incorrect address - undeliverable",
  "Duplicate order",
  "Pricing error",
  "Payment issue",
  "Product discontinued",
  "Merchant business closed",
  "Shipping delay exceeds acceptable timeframe",
  "Quality concerns with product",
  "Order placed by mistake",
  "Other (please specify in notes)",
];

export function CreateCancelOrderPage({
  order: initialOrder,
  onBack,
  onCancellationComplete,
}: CreateCancelOrderPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Mock order data if none provided (for testing)
  const mockOrder: Order = {
    id: "ORD-2025-001",
    merchantName: "TechCorp Solutions",
    items: 12,
    priority: "high",
    status: "to-do",
    assignedTo: "John Doe",
    dueDate: "2025-11-20",
    location: "Warehouse A",
    type: "standard",
  };

  const order = initialOrder || mockOrder;

  const [cancellationReason, setCancellationReason] = useState<string>("");
  const [emailLabel, setEmailLabel] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [showFlow, setShowFlow] = useState<boolean>(false);

  // Generate cancellation label
  const generateCancellationLabel = () => {
    const currentYear = new Date().getFullYear();
    const randomNumber = Math.floor(Math.random() * 90000) + 10000;
    return `CNL-${currentYear}-${randomNumber.toString().padStart(5, "0")}`;
  };

  const cancellationLabel = generateCancellationLabel();

  // Email validation
  const validateEmail = (emailValue: string) => {
    if (!emailValue) {
      setEmailError("Email is required when email label is enabled");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      setEmailError("Please enter a valid email address");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (value) {
      validateEmail(value);
    } else {
      setEmailError("");
    }
  };

  const handleCreateCancelOrder = () => {
    if (!cancellationReason) {
      toast.error("Please select a cancellation reason");
      return;
    }

    if (emailLabel) {
      if (!validateEmail(email)) {
        return;
      }
    }

    setShowFlow(true);
  };

  const handleFlowComplete = (stage: CancellationStage, data: CancellationData) => {
    setCancellationReason("");
    setEmailLabel(false);
    setEmail("");
    setEmailError("");
    setShowFlow(false);

    if (onCancellationComplete) {
      onCancellationComplete(stage, data);
    }

    onBack();
  };

  const handleFlowCancel = () => {
    setShowFlow(false);
  };

  const handleCancel = () => {
    setCancellationReason("");
    setEmailLabel(false);
    setEmail("");
    setEmailError("");
    setShowFlow(false);
    onBack();
  };

  // Calculate order total (mock calculation)
  const orderTotal = (order.items * 125.99).toFixed(2);

  // Get cancellation stage for display
  const cancellationStage = getOrderCancellationStage(order.status);
  const stageInfo = {
    "before-pick": {
      label: "Immediate Cancellation",
      description: "Order can be cancelled immediately",
    },
    "after-pick": {
      label: "Unpack Required",
      description: "Items must be unpacked and returned to inventory",
    },
    "after-ship": {
      label: "Return Process",
      description: "Return label will be generated",
    },
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="mx-auto py-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={showFlow ? handleFlowCancel : onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Create Cancel Order</h1>
          <p className="text-sm text-muted-foreground">
            Create a cancellation request for order {order.id}
          </p>
        </div>
      </div>

      {showFlow ? (
        <Card>
          <CardContent className="pt-6">
            <CancelOrderFlow
              order={order}
              cancellationReason={cancellationReason}
              onComplete={handleFlowComplete as any}
              onCancel={handleFlowCancel}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Cancellation Stage Indicator */}
          <div
            className={`p-4 rounded-lg border ${
              cancellationStage === "before-pick"
                ? "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800"
                : cancellationStage === "after-pick"
                ? "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
                : "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-sm">
                  {stageInfo[cancellationStage].label}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stageInfo[cancellationStage].description}
                </p>
              </div>
            </div>
          </div>

          {/* Order Details Card */}
          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
              <CardDescription>Review order information before cancellation</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Order ID:</span>
                <span className="ml-2 font-medium">{order.id}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Merchant:</span>
                <span className="ml-2 font-medium">{order.merchantName}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Items:</span>
                <span className="ml-2 font-medium">{order.items} items</span>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <span className="ml-2 font-medium capitalize">{order.status}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Order Total:</span>
                <span className="ml-2 font-medium">${orderTotal}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Priority:</span>
                <span className="ml-2 font-medium capitalize">{order.priority}</span>
              </div>
            </CardContent>
          </Card>

          {/* Cancellation Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>Cancellation Information</CardTitle>
              <CardDescription>Provide cancellation details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cancellation Label */}
              <div className="space-y-2">
                <Label>Cancellation Label</Label>
                <div className="flex items-center gap-2">
                  <Input
                    value={cancellationLabel}
                    readOnly
                    className="bg-muted dark:bg-gray-800 cursor-not-allowed"
                  />
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    (Auto-generated)
                  </span>
                </div>
              </div>

              {/* Cancellation Reason */}
              <div className="space-y-2">
                <Label htmlFor="cancellation-reason">
                  Cancellation Reason <span className="text-red-500">*</span>
                </Label>
                <Select value={cancellationReason} onValueChange={setCancellationReason}>
                  <SelectTrigger id="cancellation-reason">
                    <SelectValue placeholder="Select a cancellation reason" />
                  </SelectTrigger>
                  <SelectContent>
                    {CANCELLATION_REASONS.map((reason) => (
                      <SelectItem key={reason} value={reason}>
                        {reason}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Email Cancellation Label */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="email-label"
                    checked={emailLabel}
                    onCheckedChange={(checked) => {
                      setEmailLabel(checked as boolean);
                      if (!checked) {
                        setEmail("");
                        setEmailError("");
                      }
                    }}
                  />
                  <Label htmlFor="email-label" className="cursor-pointer font-normal">
                    Email cancellation label
                  </Label>
                </div>

                {emailLabel && (
                  <div className="space-y-2 ml-6">
                    <Label htmlFor="email-address">
                      Email Address <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email-address"
                      type="email"
                      placeholder="Enter email address"
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      aria-invalid={!!emailError}
                      className={emailError ? "border-red-500" : ""}
                    />
                    {emailError && <p className="text-xs text-red-500">{emailError}</p>}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleCreateCancelOrder}>Proceed to Cancellation</Button>
          </div>
        </div>
      )}
    </div>
    </AsyncDataContainer>
  );
}
