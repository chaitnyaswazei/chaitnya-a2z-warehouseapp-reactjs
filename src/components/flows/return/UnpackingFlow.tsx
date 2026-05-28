import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  Package, 
  Archive,
  AlertTriangle,
  Camera,
  FileText,
  X,
  Plus,
  Minus,
  CheckSquare,
  Package2,
  Scan,
  MapPin,
  Clock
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
import { toast } from "sonner";
import { CancellationOrder } from "../../../types";

interface ItemCondition {
  undamaged?: boolean;
  complete?: boolean;
  packaging?: boolean;
  overall?: string;
  notes?: string;
}

interface UnpackingFlowProps {
  cancellationOrder: CancellationOrder;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}

export function UnpackingFlow({ cancellationOrder, open, onClose, currentRole }: UnpackingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [notes, setNotes] = useState("");
  const [unpackedItems, setUnpackedItems] = useState<Record<string, number>>({});
  const [itemConditions, setItemConditions] = useState<Record<string, ItemCondition>>({});
  const [unpackingLocation, setUnpackingLocation] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    {
      id: "setup",
      title: "Setup Workspace",
      description: "Prepare unpacking area and verify items",
      icon: Package2,
      color: "text-blue-600"
    },
    {
      id: "unpack",
      title: "Unpack Items",
      description: "Systematically unpack and inspect each item",
      icon: Archive,
      color: "text-purple-600"
    },
    {
      id: "document",
      title: "Document Results",
      description: "Record findings and complete unpacking process",
      icon: FileText,
      color: "text-green-600"
    }
  ];

  // Mock cancelled items data
  const cancelledItems = [
    { id: "POS-001", name: "POS Terminal Model X1", sku: "PST-X1-001", quantity: 2, packaging: "Original Box" },
    { id: "CR-002", name: "Card Reader Pro", sku: "CRP-002", quantity: 1, packaging: "Bubble Wrap" },
    { id: "PR-003", name: "Receipt Printer", sku: "RCP-P30", quantity: 1, packaging: "Original Box" }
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
      toast.success(`${steps[currentStep].title} completed`);
    }
  };

  const handleComplete = () => {
    toast.success("Unpacking process completed successfully", {
      description: `All items from cancellation ${cancellationOrder?.id} have been unpacked and documented`
    });
    onClose();
  };

  const handleItemUnpacked = (itemId: string, quantity: number) => {
    setUnpackedItems(prev => ({ ...prev, [itemId]: quantity }));
  };

  const handleItemCondition = (itemId: string, condition: ItemCondition) => {
    setItemConditions(prev => ({ ...prev, [itemId]: condition }));
  };

  const renderSetupStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Package2 className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Prepare Unpacking Workspace</h4>
            <p className="text-sm text-blue-700 mt-1">
              Set up a clean, organized area for systematically unpacking and inspecting cancelled items.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Cancellation Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Cancellation ID</label>
              <p className="font-medium">{cancellationOrder?.id}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Merchant</label>
              <p className="font-medium">{cancellationOrder?.merchantName}</p>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Unpacking Location</label>
            <Select value={unpackingLocation} onValueChange={setUnpackingLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Select unpacking workspace" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inspection-area-1">Inspection Area 1</SelectItem>
                <SelectItem value="inspection-area-2">Inspection Area 2</SelectItem>
                <SelectItem value="returns-processing">Returns Processing Bay</SelectItem>
                <SelectItem value="quality-control">Quality Control Station</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Items to Unpack</CardTitle>
          <CardDescription>
            Review the items that need to be unpacked from this cancellation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
          >
            <div className="space-y-4">
              {cancelledItems.map(item => (
                <div key={item.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h5 className="font-medium">{item.name}</h5>
                      <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                      <p className="text-sm text-muted-foreground">Packaging: {item.packaging}</p>
                    </div>
                    <Badge variant="outline" className="ml-2">
                      Qty: {item.quantity}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="w-4 h-4" />
                    <span>Ready for unpacking</span>
                  </div>
                </div>
              ))}
            </div>
          </AsyncDataContainer>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <span className="font-medium">Setup Checklist</span>
            </div>
            <div className="mt-3 space-y-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Workspace is clean and organized</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Tools and documentation ready</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Items are accessible and identifiable</span>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">Setup Notes</label>
        <Textarea
          placeholder="Any observations about the items' condition before unpacking, workspace setup notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );

  const renderUnpackStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Archive className="w-5 h-5 text-purple-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-purple-900">Unpack and Inspect Items</h4>
            <p className="text-sm text-purple-700 mt-1">
              Carefully unpack each item, verify contents, and assess condition.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Archive className="w-5 h-5" />
            Item Unpacking Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <AsyncDataContainer
            isLoading={isLoading}
          >
            {cancelledItems.map(item => {
              const unpackedQty = unpackedItems[item.id] || 0;
              const itemCondition = itemConditions[item.id] || {};

              return (
                <div key={item.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h5 className="font-medium">{item.name}</h5>
                    <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                    <p className="text-sm text-muted-foreground">Expected: {item.quantity} items</p>
                  </div>
                  <Badge variant={unpackedQty === item.quantity ? "default" : unpackedQty > 0 ? "secondary" : "outline"}>
                    {unpackedQty === item.quantity ? "Complete" : unpackedQty > 0 ? "In Progress" : "Not Started"}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">Items Unpacked:</span>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleItemUnpacked(item.id, Math.max(0, unpackedQty - 1))}
                        disabled={unpackedQty <= 0}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <Input
                        type="number"
                        value={unpackedQty}
                        onChange={(e) => handleItemUnpacked(item.id, parseInt(e.target.value) || 0)}
                        className="w-20 text-center"
                        min="0"
                        max={item.quantity}
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleItemUnpacked(item.id, Math.min(item.quantity, unpackedQty + 1))}
                        disabled={unpackedQty >= item.quantity}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <span className="text-sm text-muted-foreground">/ {item.quantity}</span>
                  </div>

                  {unpackedQty > 0 && (
                    <div className="space-y-3 p-3 bg-muted rounded-lg">
                      <h6 className="text-sm font-medium">Condition Assessment</h6>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <span className="text-xs font-medium text-muted-foreground">Physical Condition</span>
                          <div className="space-y-1">
                            <label className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                className="rounded"
                                checked={itemCondition.undamaged || false}
                                onChange={(e) => handleItemCondition(item.id, { ...itemCondition, undamaged: e.target.checked })}
                              />
                              <span className="text-xs">Items undamaged</span>
                            </label>
                            <label className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                className="rounded"
                                checked={itemCondition.complete || false}
                                onChange={(e) => handleItemCondition(item.id, { ...itemCondition, complete: e.target.checked })}
                              />
                              <span className="text-xs">All components present</span>
                            </label>
                            <label className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                className="rounded"
                                checked={itemCondition.packaging || false}
                                onChange={(e) => handleItemCondition(item.id, { ...itemCondition, packaging: e.target.checked })}
                              />
                              <span className="text-xs">Original packaging intact</span>
                            </label>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-medium text-muted-foreground">Overall Condition</span>
                          <Select
                            value={itemCondition.overall || ""}
                            onValueChange={(value) => handleItemCondition(item.id, { ...itemCondition, overall: value })}
                          >
                            <SelectTrigger className="text-xs">
                              <SelectValue placeholder="Select condition" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="excellent">✅ Excellent</SelectItem>
                              <SelectItem value="good">👍 Good</SelectItem>
                              <SelectItem value="fair">⚠️ Fair</SelectItem>
                              <SelectItem value="poor">❌ Poor</SelectItem>
                              <SelectItem value="damaged">🔴 Damaged</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">Item Notes</label>
                        <Input 
                          placeholder="Specific observations, damages, or missing components..."
                          className="text-xs"
                          value={itemCondition.notes || ""}
                          onChange={(e) => handleItemCondition(item.id, { ...itemCondition, notes: e.target.value })}
                        />
                      </div>
                    </div>
                  )}
                  </div>
                </div>
              );
            })}
          </AsyncDataContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {Object.values(unpackedItems).reduce((sum, qty) => sum + qty, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Items Unpacked</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {Object.values(itemConditions).filter(condition => condition.overall === 'excellent' || condition.overall === 'good').length}
              </div>
              <div className="text-sm text-muted-foreground">Items in Good Condition</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {Object.values(itemConditions).filter(condition => condition.overall === 'poor' || condition.overall === 'damaged').length}
              </div>
              <div className="text-sm text-muted-foreground">Items with Issues</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Alert>
        <AlertTriangle className="w-4 h-4" />
        <AlertDescription>
          Document any damages or missing components thoroughly. These findings will be used for inventory adjustments and merchant communications.
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderDocumentStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">Document and Complete</h4>
            <p className="text-sm text-green-700 mt-1">
              Review findings, complete documentation, and finalize the unpacking process.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Unpacking Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Cancellation ID:</span>
                <span className="font-medium">{cancellationOrder?.id}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Items Expected:</span>
                <span className="font-medium">{cancelledItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items Unpacked:</span>
                <span className="font-medium">{Object.values(unpackedItems).reduce((sum, qty) => sum + qty, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items in Good Condition:</span>
                <span className="font-medium text-green-600">
                  {Object.values(itemConditions).filter(condition => condition.overall === 'excellent' || condition.overall === 'good').length}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items with Issues:</span>
                <span className="font-medium text-red-600">
                  {Object.values(itemConditions).filter(condition => condition.overall === 'poor' || condition.overall === 'damaged').length}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t">
              <h6 className="font-medium text-sm mb-2">Processing Status</h6>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Workspace prepared</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Items unpacked and inspected</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">Ready for documentation</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Next Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="p-3 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-4 h-4 text-blue-600" />
                  <h6 className="font-medium text-sm">Inventory Update</h6>
                </div>
                <p className="text-xs text-muted-foreground">Items will be updated in inventory system</p>
              </div>
              
              <div className="p-3 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4 text-green-600" />
                  <h6 className="font-medium text-sm">Documentation</h6>
                </div>
                <p className="text-xs text-muted-foreground">Unpacking report will be generated</p>
              </div>
              
              <div className="p-3 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-orange-600" />
                  <h6 className="font-medium text-sm">Issue Resolution</h6>
                </div>
                <p className="text-xs text-muted-foreground">Damaged items will be flagged for review</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Final Documentation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Unpacking Completion Summary</label>
            <Textarea
              placeholder="Overall assessment of the unpacking process, any significant findings, recommendations for similar cases..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </div>

          <div>
            <Button 
              className="bg-green-600 hover:bg-green-700 w-full"
              onClick={() => {
                toast.success("Unpacking process completed");
                handleStepComplete();
              }}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Complete Unpacking Process
            </Button>
          </div>
        </CardContent>
      </Card>

      <Alert>
        <AlertTriangle className="w-4 h-4" />
        <AlertDescription>
          Completing this step will finalize the unpacking process and update all relevant systems. Ensure all items have been properly documented before proceeding.
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return renderSetupStep();
      case 1:
        return renderUnpackStep();
      case 2:
        return renderDocumentStep();
      default:
        return null;
    }
  };

  if (!cancellationOrder) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
              <Archive className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <span>Item Unpacking Workflow</span>
            </div>
          </DialogTitle>
          <DialogDescription>
            Systematically unpack and inspect items from cancelled order {cancellationOrder.id}. Follow the step-by-step process to ensure proper documentation and condition assessment.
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
                      ? 'border-purple-500 bg-transparent dark:bg-purple-950/20' 
                      : completedSteps.includes(index) 
                        ? 'border-green-500 bg-transparent dark:bg-green-950/20'
                        : 'border-border bg-muted'
                    }
                  `}>
                    {completedSteps.includes(index) ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <step.icon className={`w-5 h-5 ${
                        index === currentStep ? 'text-purple-600' : 'text-muted-foreground'
                      }`} />
                    )}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      index === currentStep ? 'text-purple-600' : 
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
            <Badge className="text-xs bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400">
              Unpacking Process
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
                disabled={currentStep === 0 && !unpackingLocation}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90"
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
