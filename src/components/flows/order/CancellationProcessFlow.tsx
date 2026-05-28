import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  Package, 
  Search, 
  Archive,
  Clock,
  AlertTriangle,
  Camera,
  FileText,
  MapPin,
  Scan,
  X,
  Plus,
  Minus,
  AlertOctagon,
  RefreshCw,
  CheckSquare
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
import { AsyncDataContainer } from "../../ui/async-data-container";

interface CancellationOrder {
  id: string;
  merchantName: string;
  status?: string;
  items?: number;
  cancellationStatus?: string;
}

interface CancellationProcessFlowProps {
  cancellationOrder: CancellationOrder | null;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}

export function CancellationProcessFlow({ cancellationOrder, open, onClose, currentRole }: CancellationProcessFlowProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  interface InventoryUpdate {
    action?: string;
  }

  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [notes, setNotes] = useState("");
  const [retrievalLocation, setRetrievalLocation] = useState("");
  const [itemsFound, setItemsFound] = useState<Record<string, number>>({});
  const [inventoryUpdates, setInventoryUpdates] = useState<Record<string, InventoryUpdate>>({});

  const steps = [
    {
      id: "retrieve",
      title: "Item Retrieval",
      description: "Locate and retrieve cancelled items from inventory",
      icon: Search,
      color: "text-blue-600"
    },
    {
      id: "unpack",
      title: "Unpacking",
      description: "Unpack and verify cancelled order items",
      icon: Archive,
      color: "text-purple-600"
    },
    {
      id: "update",
      title: "Inventory Update",
      description: "Update inventory and process cancellation",
      icon: RefreshCw,
      color: "text-green-600"
    }
  ];

  // Mock cancelled items data
  const cancelledItems = [
    { id: "POS-001", name: "POS Terminal Model X1", sku: "PST-X1-001", quantityCancelled: 2, location: "A-1-5" },
    { id: "CR-002", name: "Card Reader Pro", sku: "CRP-002", quantityCancelled: 1, location: "B-2-3" },
    { id: "PR-003", name: "Receipt Printer", sku: "RCP-P30", quantityCancelled: 1, location: "A-3-7" }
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
    toast.success("Cancellation process completed successfully", {
      description: `Cancellation ${cancellationOrder?.id} has been fully processed and inventory updated`
    });
    onClose();
  };

  const handleItemFound = (itemId: string, quantity: number) => {
    setItemsFound(prev => ({ ...prev, [itemId]: quantity }));
  };

  const renderRetrievalStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Search className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Locate Cancelled Items</h4>
            <p className="text-sm text-blue-700 mt-1">
              Use the item locations to find and retrieve all items from the cancelled order.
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
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Retrieval Start Location</label>
            <Select value={retrievalLocation} onValueChange={setRetrievalLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Select starting warehouse zone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zone-a">Zone A - Electronics</SelectItem>
                <SelectItem value="zone-b">Zone B - Accessories</SelectItem>
                <SelectItem value="zone-c">Zone C - Storage</SelectItem>
                <SelectItem value="receiving-dock">Receiving Dock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Items to Retrieve</CardTitle>
          <CardDescription>
            Locate each item using the provided warehouse locations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cancelledItems.map(item => (
              <div key={item.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h5 className="font-medium">{item.name}</h5>
                    <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Location: {item.location}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="ml-2">
                    Qty: {item.quantityCancelled}
                  </Badge>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleItemFound(item.id, Math.max(0, (itemsFound[item.id] || 0) - 1))}
                      disabled={!itemsFound[item.id] || itemsFound[item.id] <= 0}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <Input
                      type="number"
                      value={itemsFound[item.id] || 0}
                      onChange={(e) => handleItemFound(item.id, parseInt(e.target.value) || 0)}
                      className="w-20 text-center"
                      min="0"
                      max={item.quantityCancelled}
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleItemFound(item.id, Math.min(item.quantityCancelled, (itemsFound[item.id] || 0) + 1))}
                      disabled={itemsFound[item.id] >= item.quantityCancelled}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <span className="text-sm text-muted-foreground">items found</span>
                  
                  {itemsFound[item.id] === item.quantityCancelled && (
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Complete
                    </Badge>
                  )}
                </div>


              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <span className="font-medium">Retrieval Progress</span>
              <span className="text-sm text-muted-foreground">
                {Object.values(itemsFound).reduce((sum, qty) => sum + qty, 0)} / {cancelledItems.reduce((sum, item) => sum + item.quantityCancelled, 0)} items
              </span>
            </div>
            <Progress 
              value={(Object.values(itemsFound).reduce((sum, qty) => sum + qty, 0) / cancelledItems.reduce((sum, item) => sum + item.quantityCancelled, 0)) * 100} 
              className="mt-2" 
            />
          </div>
        </CardContent>
      </Card>

      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">Retrieval Notes</label>
        <Textarea
          placeholder="Note any issues finding items, damages, or special observations..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );

  const renderUnpackingStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Archive className="w-5 h-5 text-purple-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-purple-900">Unpack and Verify Items</h4>
            <p className="text-sm text-purple-700 mt-1">
              Carefully unpack retrieved items and verify their condition and completeness.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Archive className="w-5 h-5" />
            Item Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {cancelledItems.map(item => {
            const foundQty = itemsFound[item.id] || 0;
            return (
              <div key={item.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h5 className="font-medium">{item.name}</h5>
                    <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                    <p className="text-sm text-muted-foreground">Found: {foundQty} / {item.quantityCancelled} items</p>
                  </div>
                  <Badge variant={foundQty === item.quantityCancelled ? "default" : foundQty > 0 ? "secondary" : "outline"}>
                    {foundQty === item.quantityCancelled ? "Complete" : foundQty > 0 ? "Partial" : "Not Found"}
                  </Badge>
                </div>

                {foundQty > 0 && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <h6 className="text-sm font-medium">Condition Check</h6>
                        <div className="space-y-1">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm">Items undamaged</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm">Original packaging intact</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm">All accessories present</span>
                          </label>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h6 className="text-sm font-medium">Actions</h6>
                        <div className="flex flex-col gap-2">
                          {/* Action buttons removed per user request */}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-muted-foreground mb-1 block">Item Notes</label>
                      <Input placeholder="Note condition, damages, or missing components..." />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Alert>
        <AlertTriangle className="w-4 h-4" />
        <AlertDescription>
          If any items are damaged or missing, document thoroughly before proceeding to inventory updates.
        </AlertDescription>
      </Alert>

      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">Unpacking Summary</label>
        <Textarea
          placeholder="Overall condition assessment, issues found, or additional notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );

  const renderInventoryUpdateStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <RefreshCw className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">Update Inventory Systems</h4>
            <p className="text-sm text-green-700 mt-1">
              Process the cancellation and update inventory levels based on retrieved items.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Inventory Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cancelledItems.map(item => {
              const foundQty = itemsFound[item.id] || 0;
              return (
                <div key={item.id} className="p-3 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h6 className="font-medium text-sm">{item.name}</h6>
                      <p className="text-xs text-muted-foreground">Found: {foundQty} items</p>
                    </div>
                  </div>
                  
                  <Select 
                    value={inventoryUpdates[item.id]?.action || ""} 
                    onValueChange={(value) => setInventoryUpdates(prev => ({
                      ...prev,
                      [item.id]: { ...prev[item.id], action: value }
                    }))}
                  >
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select action" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="restock">♻️ Restock to Available</SelectItem>
                      <SelectItem value="hold">⏸️ Hold for Review</SelectItem>
                      <SelectItem value="damaged">❌ Mark as Damaged</SelectItem>
                      <SelectItem value="missing">🔍 Report as Missing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Cancellation Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Cancellation ID:</span>
                <span className="font-medium">{cancellationOrder?.id}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Items:</span>
                <span className="font-medium">{cancelledItems.reduce((sum, item) => sum + item.quantityCancelled, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items Retrieved:</span>
                <span className="font-medium">{Object.values(itemsFound).reduce((sum, qty) => sum + qty, 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Items Missing:</span>
                <span className="font-medium text-red-600">
                  {cancelledItems.reduce((sum, item) => sum + item.quantityCancelled, 0) - Object.values(itemsFound).reduce((sum, qty) => sum + qty, 0)}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t">
              <h6 className="font-medium text-sm mb-2">Processing Status</h6>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Items retrieved and verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Condition assessed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">Ready for inventory update</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Final Processing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Cancellation Completion Notes</label>
            <Textarea
              placeholder="Final notes about the cancellation processing, any issues resolved, or follow-up actions needed..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <div>
            <Button 
              className="bg-green-600 hover:bg-green-700 w-full"
              onClick={() => {
                toast.success("Inventory updated successfully");
                handleStepComplete();
              }}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Update Inventory & Complete
            </Button>
          </div>
        </CardContent>
      </Card>

      <Alert>
        <AlertTriangle className="w-4 h-4" />
        <AlertDescription>
          Completing this step will finalize the cancellation process and update all inventory systems. This action cannot be undone.
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return renderRetrievalStep();
      case 1:
        return renderUnpackingStep();
      case 2:
        return renderInventoryUpdateStep();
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
            <div className="w-8 h-8 bg-gradient-to-br from-red-100 to-orange-100 rounded-lg flex items-center justify-center">
              <X className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <span>Cancellation Process Workflow</span>
            </div>
          </DialogTitle>
          <DialogDescription>
            Complete cancellation processing workflow for order {cancellationOrder.id} from {cancellationOrder.merchantName}. Follow the step-by-step process to retrieve, verify, and update inventory for cancelled items.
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
                      ? 'border-red-500 bg-transparent dark:bg-red-950/20' 
                      : completedSteps.includes(index) 
                        ? 'border-green-500 bg-transparent dark:bg-green-950/20'
                        : 'border-border bg-muted'
                    }
                  `}>
                    {completedSteps.includes(index) ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <step.icon className={`w-5 h-5 ${
                        index === currentStep ? 'text-red-600' : 'text-muted-foreground'
                      }`} />
                    )}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      index === currentStep ? 'text-red-600' : 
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
            <Badge className="text-xs bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
              {cancellationOrder.cancellationStatus}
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
                disabled={currentStep === 0 && (!retrievalLocation || Object.values(itemsFound).reduce((sum, qty) => sum + qty, 0) === 0)}
                className="bg-gradient-to-r from-red-500 to-orange-500 hover:opacity-90"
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
