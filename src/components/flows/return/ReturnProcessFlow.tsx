import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  Package, 
  Eye, 
  ArrowDownUp,
  Clock,
  AlertTriangle,
  Camera,
  FileText,
  User,
  MapPin,
  Scan,
  RotateCcw,
  Archive,
  X
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Alert, AlertDescription } from "../../ui/alert";

interface ReturnOrder {
  id: string;
  merchantSource: string;
  itemsReturned: string;
  returnStatus: string;
  [key: string]: unknown;
}

interface ReturnProcessFlowProps {
  returnOrder: ReturnOrder;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}

export function ReturnProcessFlow({ returnOrder, open, onClose, currentRole }: ReturnProcessFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [notes, setNotes] = useState("");
  const [condition, setCondition] = useState("");
  const [location, setLocation] = useState("");
  const [quantity, setQuantity] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    {
      id: "unpack",
      title: "Unpack Items",
      description: "Unpack returned items and verify contents",
      icon: Archive,
      color: "text-blue-600"
    },
    {
      id: "inspect",
      title: "Inspect Items",
      description: "Check item condition and functionality",
      icon: Eye,
      color: "text-purple-600"
    },
    {
      id: "process",
      title: "Process Return",
      description: "Restock or mark as damaged",
      icon: ArrowDownUp,
      color: "text-green-600"
    }
  ];

  const handleStepComplete = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }

    if (currentStep === steps.length - 1) {
      // Final step
      handleComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleComplete = () => {
    onClose();
  };

  const renderUnpackStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Archive className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Unpack Return Items</h4>
            <p className="text-sm text-blue-700 mt-1">
              Carefully unpack the returned items and verify contents against the return order.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Return Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Return ID</label>
              <p className="font-medium">{returnOrder?.id}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Merchant</label>
              <p className="font-medium">{returnOrder?.merchantSource}</p>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Items to Unpack</label>
            <p className="font-medium">{returnOrder?.itemsReturned}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Unpacking Location</label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Select unpacking area" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="return-zone-a">Return Zone A</SelectItem>
                <SelectItem value="return-zone-b">Return Zone B</SelectItem>
                <SelectItem value="qc-area">QC Area</SelectItem>
                <SelectItem value="inspection-area">Inspection Area</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Items Found</label>
            <Input
              placeholder="Verify quantity and items found"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Unpacking Notes</label>
            <Textarea
              placeholder="Note any packaging conditions, missing items, or observations..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <Alert>
        <AlertTriangle className="w-4 h-4" />
        <AlertDescription>
          Ensure all items are handled carefully and any packaging materials are disposed of properly.
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderInspectStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Eye className="w-5 h-5 text-purple-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-purple-900">Inspect Item Condition</h4>
            <p className="text-sm text-purple-700 mt-1">
              Thoroughly inspect each item for damage, wear, and functionality.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Quality Inspection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Overall Condition</label>
            <Select value={condition} onValueChange={setCondition}>
              <SelectTrigger>
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="excellent">Excellent - Like New</SelectItem>
                <SelectItem value="good">Good - Minor Usage</SelectItem>
                <SelectItem value="fair">Fair - Noticeable Wear</SelectItem>
                <SelectItem value="poor">Poor - Significant Damage</SelectItem>
                <SelectItem value="defective">Defective - Non-functional</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium">Physical Inspection</h5>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">No visible damage</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">All components present</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Clean and sanitized</span>
                </label>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium">Functional Testing</h5>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Powers on correctly</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">All features working</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Connectivity tested</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Inspection Notes</label>
            <Textarea
              placeholder="Document any defects, issues, or special observations..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </div>


        </CardContent>
      </Card>
    </div>
  );

  const renderProcessStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <ArrowDownUp className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">Process Return Decision</h4>
            <p className="text-sm text-green-700 mt-1">
              Based on inspection results, determine the final disposition of returned items.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow border-green-200 dark:border-green-800 hover:border-green-300">
          <CardContent className="p-6 text-center">
            <ArrowDownUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h4 className="font-medium text-green-900 mb-2">Restock Items</h4>
            <p className="text-sm text-green-700">Items are in good condition and can be restocked for sale</p>
            <Button className="mt-4 bg-green-600 hover:bg-green-700" onClick={handleStepComplete}>
              Restock to Inventory
            </Button>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow border-red-200 dark:border-red-800 hover:border-red-300">
          <CardContent className="p-6 text-center">
            <X className="w-8 h-8 text-red-600 mx-auto mb-3" />
            <h4 className="font-medium text-red-900 mb-2">Mark as Damaged</h4>
            <p className="text-sm text-red-700">Items are damaged and cannot be resold</p>
            <Button variant="outline" className="mt-4 border-red-200 dark:border-red-800 text-red-700 hover:bg-transparent dark:bg-red-950/20 dark:hover:bg-red-950/20 dark:bg-red-950/20" onClick={handleStepComplete}>
              Send to Damaged Goods
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Processing Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Return ID</label>
              <p className="font-medium">{returnOrder?.id}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Condition</label>
              <p className="font-medium capitalize">{condition || "Not assessed"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Location</label>
              <p className="font-medium">{location || "Not assigned"}</p>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Final Processing Notes</label>
            <Textarea
              placeholder="Add any final notes about the return processing decision..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return renderUnpackStep();
      case 1:
        return renderInspectStep();
      case 2:
        return renderProcessStep();
      default:
        return null;
    }
  };

  if (!returnOrder) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg flex items-center justify-center">
              <RotateCcw className="w-4 h-4 text-orange-600" />
            </div>
            <div>
              <span>Return Process Workflow</span>
            </div>
          </DialogTitle>
          <DialogDescription>
            Complete return processing workflow for return {returnOrder.id} from {returnOrder.merchantSource}. Follow the step-by-step process to unpack, inspect, and determine final disposition of returned items.
          </DialogDescription>
        </DialogHeader>

        {/* Progress Header */}
        <div className="border-b pb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all
                    ${index === currentStep 
                      ? 'border-orange-500 bg-transparent dark:bg-orange-950/20' 
                      : completedSteps.includes(index) 
                        ? 'border-green-500 bg-transparent dark:bg-green-950/20'
                        : 'border-border bg-muted'
                    }
                  `}>
                    {completedSteps.includes(index) ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <step.icon className={`w-5 h-5 ${
                        index === currentStep ? 'text-orange-600' : 'text-muted-foreground'
                      }`} />
                    )}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      index === currentStep ? 'text-orange-600' : 
                      completedSteps.includes(index) ? 'text-green-600' : 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-muted-foreground mx-4 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Progress 
            value={(completedSteps.length / steps.length) * 100} 
            className="h-2"
          />
        </div>

        {/* Step Content */}
        <div className="py-6">
          {renderStepContent()}
        </div>

        {/* Footer Actions */}
        <div className="border-t pt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Step {currentStep + 1} of {steps.length}
            </Badge>
            <Badge className="text-xs bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
              {returnOrder.returnStatus}
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {currentStep > 0 && (
              <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
            {currentStep < 2 && (
              <Button 
                onClick={handleStepComplete}
                disabled={currentStep === 0 && (!location || !quantity)}
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90"
              >
                Next Step
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
