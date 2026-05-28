import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  CheckCircle, 
  AlertTriangle, 
  Package, 
  CreditCard, 
  Clock, 
  User, 
  FileText, 
  ArrowRight,
  X,
  RefreshCw,
  Zap,
  Shield,
  Eye,
  Users,
  Settings
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { toast } from "sonner";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  stockAvailable: number;
  location: string;
  substitutionRequested?: boolean;
}

interface Substitution {
  id: string;
  itemId: string;
  originalSku: string;
  suggestedSku: string;
  reason: string;
}

interface Order {
  id: string;
  merchantName: string;
  totalValue: number;
  priority: string;
  status: string;
  receivedAt: string;
  paymentStatus: string;
  stockStatus: string;
  items?: OrderItem[];
  substitutions?: Substitution[];
}

interface OrderValidationManagerFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: string;
  onComplete?: (result: ValidationResult) => void;
}

interface ValidationResult {
  validated: boolean;
  validatedAt: string;
  validatedBy: string;
  validationNotes?: string;
  nextAction: "assignment" | "substitution-review" | "escalation";
  criticalIssues: string[];
  warnings: string[];
  substitutionsApproved: number;
  assignedTo?: string;
}

interface ValidationStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "checking" | "passed" | "failed" | "warning";
  details?: string;
  canProceed: boolean;
}

export function OrderValidationManagerFlow({
  open,
  onOpenChange,
  order,
  currentRole,
  onComplete
}: OrderValidationManagerFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [currentStep, setCurrentStep] = useState(0);
  const [validationNotes, setValidationNotes] = useState("");
  const [managerOverride, setManagerOverride] = useState(false);
  const [substitutionDecisions, setSubstitutionDecisions] = useState<Record<string, boolean>>({});
  const [assignmentPreference, setAssignmentPreference] = useState("auto");
  const [preferredAssignee, setPreferredAssignee] = useState("");

  const validationSteps: ValidationStep[] = [
    {
      id: "order-details",
      title: "Order Details Verification",
      description: "Verify order information and merchant details",
      status: "pending",
      canProceed: true
    },
    {
      id: "payment-verification",
      title: "Payment Verification",
      description: "Confirm payment status and transaction details",
      status: order?.paymentStatus === "approved" ? "passed" : 
              order?.paymentStatus === "pending" ? "warning" : "failed",
      details: order?.paymentStatus === "pending" ? "Payment is still pending approval" :
               order?.paymentStatus === "failed" ? "Payment verification failed" : 
               "Payment approved and verified",
      canProceed: order?.paymentStatus === "approved" || managerOverride
    },
    {
      id: "stock-availability",
      title: "Stock Availability Check",
      description: "Verify inventory levels for all order items",
      status: order?.stockStatus === "available" ? "passed" :
              order?.stockStatus === "partial" ? "warning" : "failed",
      details: order?.stockStatus === "partial" ? "Some items require substitution" :
               order?.stockStatus === "unavailable" ? "Critical stock shortages detected" :
               "All items available in stock",
      canProceed: order?.stockStatus !== "unavailable" || managerOverride
    },
    {
      id: "substitution-review",
      title: "Substitution Management",
      description: "Review and approve item substitutions",
      status: order?.substitutions && order.substitutions.length > 0 ? "warning" : "passed",
      details: order?.substitutions && order.substitutions.length > 0 ? 
               `${order.substitutions.length} substitution(s) require approval` : 
               "No substitutions required",
      canProceed: true
    },
    {
      id: "compliance-check",
      title: "Compliance & Policy Check",
      description: "Verify order meets company policies and compliance requirements",
      status: "passed",
      details: "Order meets all compliance requirements",
      canProceed: true
    },
    {
      id: "final-approval",
      title: "Final Validation Approval",
      description: "Complete validation and prepare for task assignment",
      status: "pending",
      canProceed: true
    }
  ];

  const [steps, setSteps] = useState(validationSteps);

  const handleStepValidation = (stepIndex: number) => {
    setSteps(prev => prev.map((step, index) => 
      index === stepIndex 
        ? { ...step, status: "checking" }
        : step
    ));

    // Simulate validation process
    setTimeout(() => {
      setSteps(prev => prev.map((step, index) => {
        if (index === stepIndex) {
          if (step.id === "payment-verification" && order?.paymentStatus === "pending" && !managerOverride) {
            return { ...step, status: "warning" };
          }
          if (step.id === "stock-availability" && order?.stockStatus === "unavailable" && !managerOverride) {
            return { ...step, status: "failed" };
          }
          return { ...step, status: "passed" };
        }
        return step;
      }));

      if (stepIndex < steps.length - 1) {
        setCurrentStep(stepIndex + 1);
      }

      toast.success("Validation step completed", {
        description: `${steps[stepIndex].title} has been verified`
      });
    }, 1500);
  };

  const handleSubstitutionDecision = (substitutionId: string, approved: boolean) => {
    setSubstitutionDecisions(prev => ({
      ...prev,
      [substitutionId]: approved
    }));

    toast.success(`Substitution ${approved ? "approved" : "rejected"}`, {
      description: approved ? "Item substitution has been approved" : "Alternative solution needed"
    });
  };

  const handleCompleteValidation = () => {
    const criticalIssues: string[] = [];
    const warnings: string[] = [];
    let nextAction: "assignment" | "substitution-review" | "escalation" = "assignment";

    // Check for critical issues
    if (order?.paymentStatus === "failed") {
      criticalIssues.push("Payment verification failed");
    }
    if (order?.stockStatus === "unavailable" && !managerOverride) {
      criticalIssues.push("Critical stock shortages");
    }

    // Check for warnings
    if (order?.paymentStatus === "pending") {
      warnings.push("Payment still pending");
    }
    if (order?.stockStatus === "partial") {
      warnings.push("Partial stock availability");
    }

    // Determine next action
    if (criticalIssues.length > 0 && !managerOverride) {
      nextAction = "escalation";
    } else if (order?.substitutions?.some((sub: Substitution) => substitutionDecisions[sub.id] === undefined)) {
      nextAction = "substitution-review";
    }

    const result: ValidationResult = {
      validated: criticalIssues.length === 0 || managerOverride,
      validatedAt: new Date().toISOString(),
      validatedBy: "Warehouse Manager",
      validationNotes,
      nextAction,
      criticalIssues,
      warnings,
      substitutionsApproved: Object.values(substitutionDecisions).filter(Boolean).length,
      ...(assignmentPreference === "manual" && preferredAssignee && { assignedTo: preferredAssignee })
    };

    if (result.validated) {
      toast.success("Order validation completed", {
        description: `${order?.id} has been successfully validated`
      });
    } else {
      toast.error("Validation requires attention", {
        description: "Critical issues must be resolved before proceeding"
      });
    }

    onComplete?.(result);
    onOpenChange(false);
  };

  const canCompleteValidation = steps.every(step => 
    step.status === "passed" || 
    (step.status === "warning" && step.canProceed) ||
    managerOverride
  );

  const getStepIcon = (step: ValidationStep) => {
    switch (step.status) {
      case "passed": return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "failed": return <X className="w-5 h-5 text-red-600" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case "checking": return <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />;
      default: return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const renderStepContent = (step: ValidationStep, index: number) => {
    switch (step.id) {
      case "order-details":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Order Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="font-medium">{order?.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Merchant:</span>
                    <span className="font-medium">{order?.merchantName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Items:</span>
                    <span className="font-medium">{order?.items?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Value:</span>
                    <span className="font-medium">${order?.totalValue}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Priority & Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Priority:</span>
                    <Badge className={
                      order?.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                      order?.priority === "high" ? "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" :
                      "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400"
                    }>
                      {order?.priority?.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Current Status:</span>
                    <Badge variant="outline">{order?.status}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Received:</span>
                    <span className="text-sm">{order?.receivedAt ? new Date(order.receivedAt).toLocaleString() : "N/A"}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => handleStepValidation(index)}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Verify Details
              </Button>
            </div>
          </div>
        );

      case "payment-verification":
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Payment Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Payment Status:</span>
                  <Badge className={
                    order?.paymentStatus === "approved" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                    order?.paymentStatus === "pending" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                    "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
                  }>
                    {order?.paymentStatus?.toUpperCase()}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Amount:</span>
                    <p className="font-medium">${order?.totalValue}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Payment Method:</span>
                    <p className="font-medium">Credit Card</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Transaction ID:</span>
                    <p className="font-medium">TXN-{order?.id?.split('-')[2]}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Processing Time:</span>
                    <p className="font-medium">~2 minutes</p>
                  </div>
                </div>

                {order?.paymentStatus !== "approved" && (
                  <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="text-yellow-800 dark:text-yellow-400">
                      <div className="space-y-2">
                        <p><strong>Payment Issue Detected:</strong></p>
                        <p>
                          {order?.paymentStatus === "pending" 
                            ? "Payment is currently being processed. This may take up to 5 minutes."
                            : "Payment verification failed. Contact finance team for resolution."
                          }
                        </p>
                        {currentRole === "warehouse-manager" && (
                          <div className="flex items-center space-x-2 mt-3">
                            <Checkbox 
                              id="manager-override"
                              checked={managerOverride}
                              onCheckedChange={(checked) => setManagerOverride(checked as boolean)}
                            />
                            <label htmlFor="manager-override" className="text-sm font-medium">
                              Manager Override: Proceed with validation (requires authorization)
                            </label>
                          </div>
                        )}
                      </div>
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => {
                toast.info("Payment status refreshed");
                setTimeout(() => handleStepValidation(index), 1000);
              }}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Status
              </Button>
              <Button 
                onClick={() => handleStepValidation(index)}
                disabled={order?.paymentStatus !== "approved" && !managerOverride}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Verify Payment
              </Button>
            </div>
          </div>
        );

      case "stock-availability":
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Stock Verification
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Overall Stock Status:</span>
                  <Badge className={
                    order?.stockStatus === "available" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                    order?.stockStatus === "partial" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                    "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
                  }>
                    {order?.stockStatus?.toUpperCase()}
                  </Badge>
                </div>

                <AsyncDataContainer
                  isLoading={isLoading}
                  isEmpty={!order?.items || order.items.length === 0}
                  error={error ? toAppError(error) : null}
                  skeletonType="list"
                  skeletonCount={3}
                  emptyState={{
                    icon: Package,
                    title: "No Items",
                    description: "No items to validate",
                    variant: "default" as const,
                  }}
                >
                  <div className="space-y-3">
                    {order?.items?.map((item: OrderItem, index: number) => (
                    <div key={item.id} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{item.name}</h4>
                        <Badge variant="outline" className={
                          item.stockAvailable >= item.quantity ? "border-green-500 text-green-600" :
                          item.stockAvailable > 0 ? "border-yellow-500 text-yellow-600" :
                          "border-red-500 text-red-600"
                        }>
                          {item.stockAvailable >= item.quantity ? "Available" :
                           item.stockAvailable > 0 ? "Partial" : "Out of Stock"}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Required:</span>
                          <p className="font-medium">{item.quantity}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Available:</span>
                          <p className={`font-medium ${
                            item.stockAvailable >= item.quantity ? "text-green-600" : "text-red-600"
                          }`}>
                            {item.stockAvailable}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Location:</span>
                          <p className="font-medium">{item.location}</p>
                        </div>
                      </div>
                      {item.stockAvailable < item.quantity && (
                        <div className="mt-2 p-2 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded text-sm">
                          <p className="text-yellow-800 dark:text-yellow-400">
                            <strong>Action Required:</strong> {item.quantity - item.stockAvailable} unit(s) shortage. 
                            {item.substitutionRequested ? " Substitution already requested." : " Consider requesting substitution."}
                          </p>
                        </div>
                      )}
                    </div>
                    ))}
                  </div>
                </AsyncDataContainer>

                {order?.stockStatus === "unavailable" && (
                  <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="text-red-800 dark:text-red-400">
                      <div className="space-y-2">
                        <p><strong>Critical Stock Shortage:</strong></p>
                        <p>Multiple items are out of stock. Order cannot proceed without substitutions or restocking.</p>
                        {currentRole === "warehouse-manager" && (
                          <div className="flex items-center space-x-2 mt-3">
                            <Checkbox 
                              id="stock-override"
                              checked={managerOverride}
                              onCheckedChange={(checked) => setManagerOverride(checked as boolean)}
                            />
                            <label htmlFor="stock-override" className="text-sm font-medium">
                              Manager Override: Proceed with partial fulfillment authorization
                            </label>
                          </div>
                        )}
                      </div>
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                onClick={() => handleStepValidation(index)}
                disabled={order?.stockStatus === "unavailable" && !managerOverride}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Verify Stock
              </Button>
            </div>
          </div>
        );

      case "substitution-review":
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Substitution Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                {order?.substitutions && order.substitutions.length > 0 ? (
                  <div className="space-y-4">
                    {order.substitutions.map((substitution: Substitution) => (
                      <div key={substitution.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium">
                              {order?.items?.find((item: OrderItem) => item.id === substitution.itemId)?.name || "Unknown Item"}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Original: {substitution.originalSku} → Suggested: {substitution.suggestedSku}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              Reason: {substitution.reason}
                            </p>
                          </div>
                          <Badge className={
                            substitutionDecisions[substitution.id] === true ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                            substitutionDecisions[substitution.id] === false ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                            "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
                          }>
                            {substitutionDecisions[substitution.id] === true ? "Approved" :
                             substitutionDecisions[substitution.id] === false ? "Rejected" :
                             "Pending Review"}
                          </Badge>
                        </div>

                        {substitutionDecisions[substitution.id] === undefined && (
                          <div className="flex gap-2">
                            <Button 
                              size="sm"
                              onClick={() => handleSubstitutionDecision(substitution.id, true)}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              variant="outline"
                              size="sm"
                              onClick={() => handleSubstitutionDecision(substitution.id, false)}
                            >
                              <X className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                    <h3 className="font-medium text-foreground mb-1">No Substitutions Required</h3>
                    <p className="text-muted-foreground">All items are available as ordered.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => handleStepValidation(index)}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete Review
              </Button>
            </div>
          </div>
        );

      case "compliance-check":
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Compliance Verification
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium">Policy Compliance</h4>
                    <div className="space-y-2">
                      {[
                        "Order value within limits",
                        "Merchant verification complete",
                        "Shipping regulations met",
                        "Tax calculations verified"
                      ].map((check, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{check}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Risk Assessment</h4>
                    <div className="space-y-2">
                      {[
                        "Fraud score: Low",
                        "Delivery restrictions: None",
                        "Export controls: Cleared",
                        "Payment risk: Minimal"
                      ].map((check, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{check}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Alert className="border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription className="text-green-800 dark:text-green-400">
                    <strong>Compliance Status:</strong> Order meets all company policies and regulatory requirements.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => handleStepValidation(index)}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirm Compliance
              </Button>
            </div>
          </div>
        );

      case "final-approval":
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Final Validation & Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="font-medium text-muted-foreground">Validation Notes (Optional)</label>
                    <Textarea
                      placeholder="Add any notes about this validation..."
                      value={validationNotes}
                      onChange={(e) => setValidationNotes(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-muted-foreground">Assignment Preference</label>
                    <Select value={assignmentPreference} onValueChange={setAssignmentPreference}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">Auto-assign based on efficiency</SelectItem>
                        <SelectItem value="workload">Auto-assign by workload</SelectItem>
                        <SelectItem value="manual">Manual assignment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {assignmentPreference === "manual" && (
                    <div>
                      <label className="font-medium text-muted-foreground">Preferred Assignee</label>
                      <Select value={preferredAssignee} onValueChange={setPreferredAssignee}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select team member" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="john-smith">John Smith (Picker - 94% efficiency)</SelectItem>
                          <SelectItem value="sarah-chen">Sarah Chen (Packer - 87% efficiency)</SelectItem>
                          <SelectItem value="mike-davis">Mike Davis (Picker - 91% efficiency)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Validation Summary</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Order ID:</span>
                      <p className="font-medium">{order?.id}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Validation Time:</span>
                      <p className="font-medium">{new Date().toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Approved Substitutions:</span>
                      <p className="font-medium">{Object.values(substitutionDecisions).filter(Boolean).length}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Manager Override:</span>
                      <p className="font-medium">{managerOverride ? "Yes" : "No"}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCompleteValidation}
                disabled={!canCompleteValidation}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete Validation
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!order) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            Order Validation Manager - {order.id}
          </DialogTitle>
          <DialogDescription>
            Complete comprehensive validation for warehouse order processing
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Indicator */}
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Validation Progress</span>
              <span>{Math.round((currentStep / (steps.length - 1)) * 100)}%</span>
            </div>
            <Progress value={(currentStep / (steps.length - 1)) * 100} />
          </div>

          {/* Steps Navigation */}
          <div className="flex space-x-1 overflow-x-auto pb-2">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg border flex-shrink-0 cursor-pointer transition-colors ${
                  index === currentStep
                    ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                    : index < currentStep
                    ? 'border-green-500 bg-transparent dark:bg-green-950/20'
                    : 'border-border bg-muted'
                }`}
                onClick={() => setCurrentStep(index)}
              >
                {getStepIcon(step)}
                <span className="text-sm font-medium whitespace-nowrap">{step.title}</span>
              </div>
            ))}
          </div>

          {/* Current Step Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getStepIcon(steps[currentStep])}
                {steps[currentStep].title}
              </CardTitle>
              <CardDescription>
                {steps[currentStep].description}
                {steps[currentStep].details && (
                  <span className="block mt-1 text-sm text-muted-foreground">
                    {steps[currentStep].details}
                  </span>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderStepContent(steps[currentStep], currentStep)}
            </CardContent>
          </Card>

          {/* Navigation Controls */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            <Button
              onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
              disabled={currentStep === steps.length - 1 || !steps[currentStep].canProceed}
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
