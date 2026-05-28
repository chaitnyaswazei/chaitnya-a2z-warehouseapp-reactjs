import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Package, 
  RotateCcw, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Archive,
  RefreshCw,
  Database,
  FileCheck
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface PreShippingCancellationWorkflowPageProps {
  currentRole: UserRole;
  orderId: string;
  onBack: () => void;
}

export function PreShippingCancellationWorkflowPage({ 
  currentRole, 
  orderId, 
  onBack 
}: PreShippingCancellationWorkflowPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [processing, setProcessing] = useState(false);

  // Mock order data
  const orderData = {
    orderId: orderId || "ORD-002487",
    merchantName: "TechFlow Solutions",
    status: "Being Picked",
    items: [
      { id: "DEV-001", name: "POS Terminal Pro", quantity: 2, picked: 2, location: "A2-15" },
      { id: "DEV-002", name: "Card Reader Basic", quantity: 3, picked: 1, location: "B1-08" },
      { id: "DEV-003", name: "Receipt Printer", quantity: 1, picked: 0, location: "C3-22" }
    ],
    assignedTo: "Sarah Chen",
    startedAt: "2024-01-15 09:30 AM"
  };

  const workflowSteps = [
    {
      id: 1,
      title: "Stop Processing & Unpacking",
      description: "Warehouse user stops current processing and unpacks already picked items",
      icon: Package,
      details: [
        "Notify assigned warehouse user to stop current picking process",
        "Locate and collect all already picked items for this order",
        "Unpack items from containers/bags back to original packaging",
        "Document current progress and items that were picked"
      ],
      status: completedSteps.includes(1) ? "completed" : currentStep === 1 ? "active" : "pending"
    },
    {
      id: 2,
      title: "Return Items to Inventory",
      description: "All picked items are returned to their original locations and stock is updated",
      icon: RotateCcw,
      details: [
        "Return each item to its designated warehouse location",
        "Scan items back into inventory system",
        "Update stock levels to reflect returned quantities",
        "Verify all items are properly restocked and accessible"
      ],
      status: completedSteps.includes(2) ? "completed" : currentStep === 2 ? "active" : "pending"
    },
    {
      id: 3,
      title: "Update Order Status",
      description: "System updates order status to Cancelled (Pre-Shipping)",
      icon: FileCheck,
      details: [
        "Update order status in the system to 'Cancelled (Pre-Shipping)'",
        "Generate cancellation confirmation for merchant",
        "Update delivery timeline and remove from shipping queue",
        "Log cancellation reason and completion timestamp"
      ],
      status: completedSteps.includes(3) ? "completed" : currentStep === 3 ? "active" : "pending"
    }
  ];

  const handleStepAction = async (stepId: number) => {
    setProcessing(true);
    
    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mark step as completed
      setCompletedSteps(prev => [...prev, stepId]);
      
      // Move to next step or complete
      if (stepId < workflowSteps.length) {
        setCurrentStep(stepId + 1);
        toast.success(`Step ${stepId} completed`, {
          description: `${workflowSteps[stepId - 1].title} has been completed successfully.`
        });
      } else {
        toast.success("Cancellation Process Complete", {
          description: `Order ${orderId} has been successfully cancelled (Pre-Shipping).`
        });
      }
    } catch (error) {
      toast.error("Step failed", {
        description: "There was an error processing this step. Please try again."
      });
    } finally {
      setProcessing(false);
    }
  };

  const progress = (completedSteps.length / workflowSteps.length) * 100;
  const isCompleted = completedSteps.length === workflowSteps.length;

  const getStepIcon = (step: typeof workflowSteps[0]) => {
    const IconComponent = step.icon;
    if (step.status === "completed") {
      return <CheckCircle className="w-6 h-6 text-green-600" />;
    } else if (step.status === "active") {
      return <IconComponent className="w-6 h-6 text-blue-600" />;
    } else {
      return <IconComponent className="w-6 h-6 text-muted-foreground" />;
    }
  };

  const getStepBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">Completed</Badge>;
      case "active":
        return <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800">In Progress</Badge>;
      default:
        return <Badge variant="outline" className="text-muted-foreground">Pending</Badge>;
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Orders
            </Button>
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Pre-Shipping Cancellation Workflow</h1>
              <p className="text-muted-foreground">Order {orderData.orderId} - {orderData.merchantName}</p>
            </div>
          </div>
          <Badge variant="outline" className="border-orange-200 dark:border-orange-800 text-orange-700">
            Cancellation in Progress
          </Badge>
        </div>

        {/* Progress Overview */}
        <Card className="bg-card shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Workflow Progress</CardTitle>
                <CardDescription>
                  {isCompleted 
                    ? "Cancellation process completed successfully" 
                    : `Step ${currentStep} of ${workflowSteps.length} - ${workflowSteps[currentStep - 1]?.title}`
                  }
                </CardDescription>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </div>
            </div>
            <Progress value={progress} className="mt-4" />
          </CardHeader>
        </Card>

        {/* Order Details */}
        <Card className="bg-card shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Order Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Order ID</p>
                <p className="font-medium">{orderData.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Merchant</p>
                <p className="font-medium">{orderData.merchantName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Assigned To</p>
                <p className="font-medium">{orderData.assignedTo}</p>
              </div>
            </div>
            
            <Separator className="my-4" />
            
            <div>
              <h4 className="font-medium mb-3">Items Status</h4>
              <div className="space-y-2">
                {orderData.items.map((item, index) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Location: {item.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">
                        <span className="font-medium text-blue-600">{item.picked}</span> / {item.quantity} picked
                      </p>
                      <Badge 
                        variant={item.picked === item.quantity ? "default" : item.picked > 0 ? "secondary" : "outline"}
                        className="text-xs"
                      >
                        {item.picked === item.quantity ? "Fully Picked" : item.picked > 0 ? "Partially Picked" : "Not Picked"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Workflow Steps */}
        <div className="space-y-4">
          {workflowSteps.map((step, index) => (
            <Card 
              key={step.id} 
              className={`bg-card shadow-sm transition-all duration-200 ${
                step.status === "active" ? "ring-2 ring-blue-200 border-blue-200 dark:border-blue-800" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      step.status === "completed" ? "bg-transparent dark:bg-green-950/30" :
                      step.status === "active" ? "bg-transparent dark:bg-blue-950/30" : "bg-muted"
                    }`}>
                      {getStepIcon(step)}
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-lg">Step {step.id}: {step.title}</CardTitle>
                        {getStepBadge(step.status)}
                      </div>
                      <CardDescription className="mt-1">{step.description}</CardDescription>
                    </div>
                  </div>
                  {step.status === "active" && (
                    <Button 
                      onClick={() => handleStepAction(step.id)}
                      disabled={processing}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 hover:opacity-90 text-white"
                    >
                      {processing ? (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Complete Step"
                      )}
                    </Button>
                  )}
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        step.status === "completed" ? "bg-transparent dark:bg-green-950/200" :
                        step.status === "active" ? "bg-transparent dark:bg-blue-950/200" : "bg-gray-300"
                      }`} />
                      <p className="text-sm text-muted-foreground">{detail}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Completion Card */}
        {isCompleted && (
          <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-transparent dark:bg-green-950/30 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-green-800 dark:text-green-400">Cancellation Complete</CardTitle>
                  <CardDescription className="text-green-700">
                    Order {orderData.orderId} has been successfully cancelled before shipping. 
                    All items have been returned to inventory and the merchant has been notified.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
    </AsyncDataContainer>
  );
}
