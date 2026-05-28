import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "../../ui/dialog";
import { Button } from "../../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { CancelOrderFlow, CancellationStage, getOrderCancellationStage } from "./CancelOrderFlow";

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

interface CreateCancelOrderModalProps {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCancellationComplete?: (stage: CancellationStage, data: CancellationResult) => void;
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

export function CreateCancelOrderModal({
  order,
  open,
  onOpenChange,
  onCancellationComplete,
}: CreateCancelOrderModalProps) {
  const [cancellationReason, setCancellationReason] = useState<string>("");
  const [emailLabel, setEmailLabel] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [showFlow, setShowFlow] = useState<boolean>(false);

  // Generate cancellation label
  const generateCancellationLabel = () => {
    const currentYear = new Date().getFullYear();
    const randomNumber = Math.floor(Math.random() * 90000) + 10000; // 5-digit number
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
    // Validate cancellation reason
    if (!cancellationReason) {
      toast.error("Please select a cancellation reason");
      return;
    }

    // Validate email if checkbox is checked
    if (emailLabel) {
      if (!validateEmail(email)) {
        return;
      }
    }

    // Show the appropriate cancellation flow based on order stage
    setShowFlow(true);
  };

  const handleFlowComplete = (stage: CancellationStage, data: CancellationResult) => {
    // Reset form
    setCancellationReason("");
    setEmailLabel(false);
    setEmail("");
    setEmailError("");
    setShowFlow(false);

    // Notify parent component
    if (onCancellationComplete) {
      onCancellationComplete(stage, data);
    }

    // Close modal
    onOpenChange(false);
  };

  const handleFlowCancel = () => {
    // Go back to the form
    setShowFlow(false);
  };

  const handleCancel = () => {
    // Reset form
    setCancellationReason("");
    setEmailLabel(false);
    setEmail("");
    setEmailError("");
    setShowFlow(false);

    // Close modal
    onOpenChange(false);
  };

  if (!order) return null;

  // Calculate order total (mock calculation)
  const orderTotal = (order.items * 125.99).toFixed(2);

  // Get cancellation stage for display
  const cancellationStage = getOrderCancellationStage(order.status);
  const stageInfo = {
    "before-pick": {
      label: "Immediate Cancellation",
      description: "Order can be cancelled immediately"
    },
    "after-pick": {
      label: "Unpack Required",
      description: "Items must be unpacked and returned to inventory"
    },
    "after-ship": {
      label: "Return Process",
      description: "Return label will be generated"
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Cancel Order</DialogTitle>
          <DialogDescription>
            Create a cancellation request for order {order.id}
          </DialogDescription>
        </DialogHeader>

        <DialogBody className="space-y-4">
          {showFlow ? (
            <CancelOrderFlow
              order={order}
              cancellationReason={cancellationReason}
              onComplete={handleFlowComplete}
              onCancel={handleFlowCancel}
            />
          ) : (
            <>
          {/* Cancellation Stage Indicator */}
          <div className={`p-3 rounded-lg border ${
            cancellationStage === "before-pick"
              ? "bg-transparent dark:bg-green-950/20 dark:bg-green-900/20 border-green-200 dark:border-green-800"
              : cancellationStage === "after-pick"
              ? "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800"
              : "bg-transparent dark:bg-blue-950/20 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-sm">
                  {stageInfo[cancellationStage].label}
                </h4>
                <p className="text-xs text-muted-foreground dark:text-muted-foreground mt-0.5">
                  {stageInfo[cancellationStage].description}
                </p>
              </div>
            </div>
          </div>

          {/* Order Details Section */}
          <div className="bg-muted dark:bg-gray-800 p-4 rounded-lg space-y-3">
            <h3 className="font-semibold text-sm text-foreground dark:text-muted-foreground">
              Order Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground dark:text-muted-foreground">
                  Order ID:
                </span>
                <span className="ml-2 font-medium text-foreground dark:text-muted-foreground">
                  {order.id}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground dark:text-muted-foreground">
                  Merchant:
                </span>
                <span className="ml-2 font-medium text-foreground dark:text-muted-foreground">
                  {order.merchantName}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground dark:text-muted-foreground">
                  Items:
                </span>
                <span className="ml-2 font-medium text-foreground dark:text-muted-foreground">
                  {order.items} items
                </span>
              </div>
              <div>
                <span className="text-muted-foreground dark:text-muted-foreground">
                  Status:
                </span>
                <span className="ml-2 font-medium text-foreground dark:text-muted-foreground capitalize">
                  {order.status}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground dark:text-muted-foreground">
                  Order Total:
                </span>
                <span className="ml-2 font-medium text-foreground dark:text-muted-foreground">
                  ${orderTotal}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground dark:text-muted-foreground">
                  Priority:
                </span>
                <span className="ml-2 font-medium text-foreground dark:text-muted-foreground capitalize">
                  {order.priority}
                </span>
              </div>
            </div>
          </div>

          {/* Cancellation Label */}
          <div className="space-y-2">
            <Label>Cancellation Label</Label>
            <div className="flex items-center gap-2">
              <Input
                value={cancellationLabel}
                readOnly
                className="bg-muted dark:bg-gray-800 cursor-not-allowed"
              />
              <span className="text-xs text-muted-foreground">(Auto-generated)</span>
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
              <Label
                htmlFor="email-label"
                className="cursor-pointer font-normal"
              >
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
                {emailError && (
                  <p className="text-xs text-red-500">{emailError}</p>
                )}
              </div>
            )}
          </div>
          </>
          )}
        </DialogBody>

        {!showFlow && (
          <DialogFooter>
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleCreateCancelOrder}>
              Proceed to Cancellation
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
