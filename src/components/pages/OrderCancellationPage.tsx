import { useState, useEffect } from 'react';
import {
  X,
  CheckCircle,
  AlertTriangle,
  Package,
  Scan,
  RotateCcw,
  Database,
  FileText,
  MapPin,
  Truck,
  Clock,
  PackageCheck,
  XCircle,
  ArrowRight,
  Archive,
  Boxes,
  ClipboardCheck,
  AlertOctagon,
  ArrowLeft
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Card, CardContent } from "../ui/card";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface OrderData {
  id: string;
  merchantName: string;
  items?: number;
  status?: string;
  [key: string]: string | number | boolean | undefined;
}

interface OrderCancellationPageProps {
  order: OrderData;
  onBack: () => void;
}

type OrderStatus = "not-picked" | "picking" | "packed" | "dispatched";
type WorkflowStep = "status-check" | "unpack" | "scan-return" | "restock" | "inventory-update" | "system-update" | "complete";

export function OrderCancellationPage({ order, onBack }: OrderCancellationPageProps) {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>("status-check");
  const [orderStatus, setOrderStatus] = useState<OrderStatus | null>(null);
  const [cancellationReason, setCancellationReason] = useState("");
  const [itemsScanned, setItemsScanned] = useState<string[]>([]);
  const [currentBarcode, setCurrentBarcode] = useState("");
  const [inventoryUpdated, setInventoryUpdated] = useState(false);
  const [wmsUpdated, setWmsUpdated] = useState(false);
  const [erpUpdated, setErpUpdated] = useState(false);
  const [actionCompleted, setActionCompleted] = useState(false);

  // Mock order items for demonstration
  const orderItems = [
    { id: "ITEM-001", name: "POS Terminal", sku: "PT-2024-001", quantity: 2, binLocation: "A-12-03" },
    { id: "ITEM-002", name: "Card Reader", sku: "CR-2024-045", quantity: 4, binLocation: "B-08-15" },
    { id: "ITEM-003", name: "Receipt Printer", sku: "RP-2024-089", quantity: 1, binLocation: "A-15-22" }
  ];

  const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleStatusCheck = (status: OrderStatus) => {
    setOrderStatus(status);
    
    toast.info(`Order Status: ${getStatusLabel(status)}`, {
      description: `Proceeding with ${status} workflow`
    });
    
    setTimeout(() => {
      // Route to appropriate workflow based on order status
      if (status === "packed" || status === "picking") {
        setCurrentStep("unpack");
      } else {
        setCurrentStep("inventory-update");
      }
    }, 500);
  };

  const handleScanItem = () => {
    if (currentBarcode.trim()) {
      setItemsScanned([...itemsScanned, currentBarcode]);
      setCurrentBarcode("");
      
      toast.success("Item scanned", {
        description: `${itemsScanned.length + 1} of ${totalItems} items scanned`
      });

      if (itemsScanned.length + 1 >= totalItems) {
        setActionCompleted(true);
      }
    }
  };

  const handleCompleteAction = () => {
    if (orderStatus === "not-picked") {
      setActionCompleted(true);
    }
    
    if (actionCompleted || orderStatus === "not-picked" || orderStatus === "dispatched") {
      toast.success("Action completed", {
        description: getActionCompletionMessage()
      });
      
      setTimeout(() => {
        setCurrentStep("inventory-update");
      }, 500);
    }
  };

  const handleInventoryUpdate = () => {
    setInventoryUpdated(true);
    
    toast.success("Inventory updated", {
      description: orderStatus === "not-picked" 
        ? "Stock released and available for allocation"
        : "Items returned to inventory"
    });
    
    setTimeout(() => {
      setCurrentStep("system-update");
    }, 1000);
  };

  const handleSystemUpdate = () => {
    setTimeout(() => {
      setWmsUpdated(true);
      toast.success("WMS updated", {
        description: "Warehouse management system synchronized"
      });
    }, 800);

    setTimeout(() => {
      setErpUpdated(true);
      toast.success("ERP updated", {
        description: "Enterprise resource planning system synchronized"
      });
    }, 1600);

    setTimeout(() => {
      setCurrentStep("complete");
    }, 2400);
  };

  const getStatusLabel = (status: OrderStatus) => {
    const labels = {
      "not-picked": "Not Picked",
      "picking": "Picking in Progress",
      "packed": "Packed",
      "dispatched": "Dispatched"
    };
    return labels[status];
  };

  const getActionTitle = () => {
    const titles = {
      "not-picked": "Cancel & Release Stock",
      "picking": "Stop Pick & Return Items",
      "packed": "Unseal & Restock",
      "dispatched": "Cancel Rejected - Initiate Return"
    };
    return orderStatus ? titles[orderStatus] : "";
  };

  const getActionDescription = () => {
    const descriptions = {
      "not-picked": "Release allocated stock back to available inventory",
      "picking": "Stop picking process and return collected items to their bin locations",
      "packed": "Unseal package and return items to inventory",
      "dispatched": "Order already dispatched. Mark as cancel rejected and trigger return process"
    };
    return orderStatus ? descriptions[orderStatus] : "";
  };

  const getActionCompletionMessage = () => {
    const messages = {
      "not-picked": "Stock allocation released successfully",
      "picking": "All items returned to bins",
      "packed": "Package unsealed and items ready for restocking",
      "dispatched": "Return process initiated for dispatched order"
    };
    return orderStatus ? messages[orderStatus] : "";
  };

  const getProgressValue = () => {
    // Different workflow paths based on order status
    if (orderStatus === "packed" || orderStatus === "picking") {
      const steps: WorkflowStep[] = ["status-check", "unpack", "scan-return", "restock", "inventory-update", "system-update", "complete"];
      const currentIndex = steps.indexOf(currentStep);
      return ((currentIndex + 1) / steps.length) * 100;
    } else {
      const steps: WorkflowStep[] = ["status-check", "inventory-update", "system-update", "complete"];
      const currentIndex = steps.indexOf(currentStep);
      return ((currentIndex + 1) / steps.length) * 100;
    }
  };

  const renderStatusCheck = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <ClipboardCheck className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">Check Order Status</h3>
        <p className="text-sm text-muted-foreground">Select the current status of this order to proceed</p>
      </div>

      <div className="bg-muted rounded-lg p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Order ID:</span>
          <span className="font-medium text-foreground">{order?.id || "ORD-2025-001"}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Merchant:</span>
          <span className="font-medium text-foreground">{order?.merchantName || "TechCorp Solutions"}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Items:</span>
          <span className="font-medium text-foreground">{totalItems} items</span>
        </div>
      </div>

      <Separator />

      <div className="space-y-3">
        <Label className="text-sm font-medium text-muted-foreground">Cancellation Reason</Label>
        <Textarea
          placeholder="Enter reason for cancellation..."
          value={cancellationReason}
          onChange={(e) => setCancellationReason(e.target.value)}
          className="min-h-20"
        />
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium text-muted-foreground">Select Current Order Status</Label>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="h-auto py-4 flex-col items-start hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20"
            onClick={() => handleStatusCheck("not-picked")}
            disabled={!cancellationReason.trim()}
          >
            <div className="flex items-center gap-2 mb-1">
              <Package className="w-4 h-4 text-blue-600" />
              <span className="font-medium">Not Picked</span>
            </div>
            <span className="text-xs text-muted-foreground">Order not started</span>
          </Button>

          <Button
            variant="outline"
            className="h-auto py-4 flex-col items-start hover:border-orange-500 hover:bg-transparent dark:bg-orange-950/20 dark:hover:bg-orange-950/20 dark:bg-orange-950/20"
            onClick={() => handleStatusCheck("picking")}
            disabled={!cancellationReason.trim()}
          >
            <div className="flex items-center gap-2 mb-1">
              <Scan className="w-4 h-4 text-orange-600" />
              <span className="font-medium">Picking</span>
            </div>
            <span className="text-xs text-muted-foreground">Currently picking</span>
          </Button>

          <Button
            variant="outline"
            className="h-auto py-4 flex-col items-start hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20"
            onClick={() => handleStatusCheck("packed")}
            disabled={!cancellationReason.trim()}
          >
            <div className="flex items-center gap-2 mb-1">
              <PackageCheck className="w-4 h-4 text-purple-600" />
              <span className="font-medium">Packed</span>
            </div>
            <span className="text-xs text-muted-foreground">Ready to ship</span>
          </Button>

          <Button
            variant="outline"
            className="h-auto py-4 flex-col items-start hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20"
            onClick={() => handleStatusCheck("dispatched")}
            disabled={!cancellationReason.trim()}
          >
            <div className="flex items-center gap-2 mb-1">
              <Truck className="w-4 h-4 text-red-600" />
              <span className="font-medium">Dispatched</span>
            </div>
            <span className="text-xs text-muted-foreground">Already shipped</span>
          </Button>
        </div>
      </div>
    </div>
  );

  const renderAction = () => {
    if (orderStatus === "not-picked") {
      return (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{getActionTitle()}</h3>
            <p className="text-sm text-muted-foreground">{getActionDescription()}</p>
          </div>

          <div className="bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900 mb-1">Quick Cancellation</p>
                <p className="text-sm text-blue-700">
                  Since this order hasn't been picked yet, stock allocation will be automatically released.
                  No physical actions required.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-muted rounded-lg p-4">
              <h4 className="text-sm font-medium text-foreground mb-3">Items to Release</h4>
              <div className="space-y-2">
                {orderItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Boxes className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">{item.name}</span>
                    </div>
                    <span className="text-muted-foreground">Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button
            onClick={handleCompleteAction}
            className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            Release Stock & Continue
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      );
    }

    if (orderStatus === "dispatched") {
      return (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-transparent dark:bg-red-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertOctagon className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{getActionTitle()}</h3>
            <p className="text-sm text-muted-foreground">{getActionDescription()}</p>
          </div>

          <div className="bg-transparent dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex gap-3">
              <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-900 mb-1">Cancellation Rejected</p>
                <p className="text-sm text-red-700">
                  This order has already been dispatched. Cancellation will be marked as rejected,
                  and a return process will be initiated automatically.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-muted rounded-lg p-4">
              <h4 className="text-sm font-medium text-foreground mb-3">Next Steps</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-transparent dark:bg-blue-950/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-blue-600">1</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Merchant Notification</p>
                    <p className="text-xs text-muted-foreground">Merchant will be informed of rejection and return instructions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-transparent dark:bg-blue-950/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-blue-600">2</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Return Authorization</p>
                    <p className="text-xs text-muted-foreground">RMA number will be generated for tracking</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-transparent dark:bg-blue-950/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-blue-600">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Await Return</p>
                    <p className="text-xs text-muted-foreground">Items will be processed through return handling workflow</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={handleCompleteAction}
            className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            Initiate Return Process
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Scan className="w-8 h-8 text-orange-600" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">{getActionTitle()}</h3>
          <p className="text-sm text-muted-foreground">{getActionDescription()}</p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900 mb-1">
                {orderStatus === "picking" ? "Stop Picking Process" : "Unseal Package"}
              </p>
              <p className="text-sm text-amber-700">
                {orderStatus === "picking" 
                  ? "Scan each item as you return it to its bin location"
                  : "Unseal the package and scan each item to confirm restocking"}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium text-muted-foreground">Scan Items</Label>
            <Badge variant="outline" className="text-xs">
              {itemsScanned.length} / {totalItems} completed
            </Badge>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Scan barcode..."
              value={currentBarcode}
              onChange={(e) => setCurrentBarcode(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleScanItem()}
              className="flex-1"
            />
            <Button onClick={handleScanItem} disabled={!currentBarcode.trim()}>
              <Scan className="w-4 h-4" />
            </Button>
          </div>

          <Progress value={(itemsScanned.length / totalItems) * 100} className="h-2" />
        </div>

        <div className="bg-muted rounded-lg p-4 max-h-48 overflow-y-auto">
          <h4 className="text-sm font-medium text-foreground mb-3">Items to Process</h4>
          <div className="space-y-2">
            {orderItems.map((item, index) => {
              const itemScannedCount = itemsScanned.filter(s => s.includes(item.sku)).length;
              const isComplete = itemScannedCount >= item.quantity;
              
              return (
                <div key={index} className="flex items-center justify-between text-sm p-2 rounded bg-card border border-border">
                  <div className="flex items-center gap-2">
                    {isComplete ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <Clock className="w-4 h-4 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 inline mr-1" />
                        {item.binLocation}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-medium ${isComplete ? 'text-green-600' : 'text-muted-foreground'}`}>
                      {itemScannedCount} / {item.quantity}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Button
          onClick={handleCompleteAction}
          disabled={!actionCompleted}
          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 disabled:opacity-50"
        >
          {actionCompleted ? (
            <>
              Complete & Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </>
          ) : (
            <>
              Scan All Items ({itemsScanned.length}/{totalItems})
            </>
          )}
        </Button>
      </div>
    );
  };

  const renderUnpack = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Package className="w-8 h-8 text-orange-600" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">Unseal Package</h3>
        <p className="text-sm text-muted-foreground">
          Carefully unseal the packed order and prepare items for scanning
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-amber-900 mb-1">Handle with Care</p>
            <p className="text-sm text-amber-700">
              This order was already packed for shipment. Please unseal carefully and inspect all items during the return process.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-muted rounded-lg p-4">
        <h4 className="text-sm font-medium text-foreground mb-3">Order Details</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Order ID:</span>
            <span className="font-medium text-foreground">{order?.id || "ORD-2025-001"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Items:</span>
            <span className="font-medium text-foreground">{totalItems} items</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Package Status:</span>
            <Badge className="bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800">
              {orderStatus === "packed" ? "Sealed & Ready" : "Partially Packed"}
            </Badge>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Unpacking Checklist</h4>
        <div className="space-y-2">
          {[
            "Verify package seal is intact",
            "Remove shipping label if attached",
            "Carefully open package",
            "Keep all packing materials for verification"
          ].map((step, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white text-xs font-medium">
                {index + 1}
              </div>
              <span className="text-sm text-foreground">{step}</span>
            </div>
          ))}
        </div>
      </div>

      <Button
        onClick={() => {
          toast.success("Package unsealed", {
            description: "Ready to scan and return items"
          });
          setTimeout(() => setCurrentStep("scan-return"), 500);
        }}
        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
      >
        Package Unsealed - Continue to Scan
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );

  const renderScanReturn = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Scan className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">Scan Items for Return</h3>
        <p className="text-sm text-muted-foreground">
          Scan each item to verify and record for restocking
        </p>
      </div>

      <div className="bg-muted rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-medium text-foreground">Scanning Progress</h4>
          <Badge variant="outline" className="bg-card">
            {itemsScanned.length} / {totalItems} items
          </Badge>
        </div>
        <Progress value={(itemsScanned.length / totalItems) * 100} className="h-2" />
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium text-muted-foreground">Scan Item Barcode</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Scan or enter barcode..."
            value={currentBarcode}
            onChange={(e) => setCurrentBarcode(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleScanItem();
              }
            }}
            className="flex-1"
          />
          <Button
            onClick={handleScanItem}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            <Scan className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="bg-muted rounded-lg p-4">
        <h4 className="text-sm font-medium text-foreground mb-3">Items to Return</h4>
        <div className="space-y-2">
          {orderItems.map((item, index) => {
            const itemScannedCount = itemsScanned.filter((_, i) => 
              i >= index * item.quantity && i < (index + 1) * item.quantity
            ).length;
            const isComplete = itemScannedCount >= item.quantity;

            return (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                isComplete 
                  ? 'bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800' 
                  : 'bg-card border-border'
              }`}>
                <div className="flex items-center gap-3">
                  {isComplete ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Boxes className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">SKU: {item.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {itemScannedCount} / {item.quantity}
                  </p>
                  <p className="text-xs text-muted-foreground">Bin: {item.binLocation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {itemsScanned.length > 0 && (
        <div className="bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900">Scanned Items</p>
              <p className="text-sm text-blue-700 mt-1">
                {itemsScanned.length} item{itemsScanned.length !== 1 ? 's' : ''} verified and ready for restocking
              </p>
            </div>
          </div>
        </div>
      )}

      <Button
        onClick={() => {
          if (itemsScanned.length < totalItems) {
            toast.error("Incomplete scan", {
              description: `Please scan all ${totalItems} items before continuing`
            });
            return;
          }
          toast.success("All items scanned", {
            description: "Ready to restock items"
          });
          setTimeout(() => setCurrentStep("restock"), 500);
        }}
        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        disabled={itemsScanned.length < totalItems}
      >
        All Items Scanned - Continue to Restock
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );

  const renderRestock = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-purple-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Archive className="w-8 h-8 text-purple-600" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">Return Items to Bins</h3>
        <p className="text-sm text-muted-foreground">
          Place each item back in its designated bin location
        </p>
      </div>

      <div className="bg-transparent dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
        <div className="flex gap-3">
          <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-purple-900 mb-1">Location Guidance</p>
            <p className="text-sm text-purple-700">
              Follow the bin locations listed below. Ensure items are placed in the correct locations for accurate inventory tracking.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Restocking List</h4>
        <div className="space-y-3">
          {orderItems.map((item, index) => (
            <div key={index} className="bg-card rounded-lg border border-border p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-muted">
                  Qty: {item.quantity}
                </Badge>
              </div>
              
              <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200 dark:border-purple-800">
                <MapPin className="w-4 h-4 text-purple-600" />
                <div className="flex-1">
                  <p className="text-xs text-purple-700">Return to Bin Location</p>
                  <p className="text-sm font-medium text-purple-900">{item.binLocation}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-purple-600" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div className="flex gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-green-900">Restocking Ready</p>
            <p className="text-sm text-green-700 mt-1">
              All items have been verified and their locations confirmed. Proceed to update inventory counts.
            </p>
          </div>
        </div>
      </div>

      <Button
        onClick={() => {
          toast.success("Items restocked", {
            description: "All items returned to bin locations"
          });
          setTimeout(() => setCurrentStep("inventory-update"), 500);
        }}
        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
      >
        Restocking Complete - Update Inventory
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );

  const renderInventoryUpdate = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-purple-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <Database className="w-8 h-8 text-purple-600" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">Update Inventory</h3>
        <p className="text-sm text-muted-foreground">
          {orderStatus === "not-picked" 
            ? "Release stock allocation and update inventory levels"
            : orderStatus === "dispatched"
            ? "Prepare inventory for incoming return"
            : "Return items to inventory and update stock levels"}
        </p>
      </div>

      <div className="bg-muted rounded-lg p-4 space-y-3">
        <h4 className="text-sm font-medium text-foreground">Inventory Changes</h4>
        {orderItems.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-sm p-2 bg-card rounded border border-border">
            <div className="flex items-center gap-2">
              <Archive className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.sku}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium text-foreground">+{item.quantity}</p>
              <p className="text-xs text-muted-foreground">to {item.binLocation}</p>
            </div>
          </div>
        ))}
      </div>

      {!inventoryUpdated ? (
        <Button
          onClick={handleInventoryUpdate}
          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          Update Inventory
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      ) : (
        <div className="flex items-center justify-center gap-2 p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="text-sm font-medium text-green-900">Inventory Updated Successfully</span>
        </div>
      )}
    </div>
  );

  const renderSystemUpdate = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-transparent dark:bg-indigo-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-indigo-600" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">System Updates</h3>
        <p className="text-sm text-muted-foreground">Synchronizing with WMS and ERP systems</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
          <Database className="w-4 h-4 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Update WMS</p>
            <p className="text-xs text-muted-foreground">Warehouse management system</p>
          </div>
          {wmsUpdated && <CheckCircle className="w-5 h-5 text-green-600" />}
          {!wmsUpdated && <Clock className="w-5 h-5 text-muted-foreground animate-pulse" />}
        </div>

        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
          <FileText className="w-4 h-4 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Update ERP</p>
            <p className="text-xs text-muted-foreground">Enterprise resource planning</p>
          </div>
          {erpUpdated && <CheckCircle className="w-5 h-5 text-green-600" />}
          {!erpUpdated && <Clock className="w-5 h-5 text-muted-foreground animate-pulse" />}
        </div>
      </div>

      <div className="bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex gap-3">
          <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-blue-900 mb-1">System Synchronization</p>
            <p className="text-sm text-blue-700">
              Order status and inventory levels are being synchronized across all systems.
              This may take a few moments.
            </p>
          </div>
        </div>
      </div>

      {!wmsUpdated || !erpUpdated ? (
        <Button
          onClick={handleSystemUpdate}
          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          disabled={wmsUpdated && erpUpdated}
        >
          Start System Update
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      ) : (
        <div className="flex items-center justify-center gap-2 p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="text-sm font-medium text-green-900">Systems Updated Successfully</span>
        </div>
      )}
    </div>
  );

  const renderComplete = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">Cancellation Complete</h3>
        <p className="text-sm text-muted-foreground">
          Order has been successfully cancelled and all systems updated
        </p>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200 dark:border-green-800">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Order ID</span>
            <span className="font-medium text-foreground">{order?.id || "ORD-2025-001"}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800">
              {orderStatus === "dispatched" ? "Cancel Rejected - Return Initiated" : "Cancelled"}
            </Badge>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Items Processed</span>
            <span className="font-medium text-foreground">{totalItems} items</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Inventory Updated</span>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Systems Synced</span>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
        </div>
      </div>

      {orderStatus === "dispatched" && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900 mb-1">Return Process Active</p>
              <p className="text-sm text-amber-700">
                Merchant has been notified. RMA number generated. Monitor return handling module for incoming items.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-muted rounded-lg p-4">
        <h4 className="text-sm font-medium text-foreground mb-2">Cancellation Details</h4>
        <p className="text-sm text-muted-foreground mb-2">Reason:</p>
        <p className="text-sm text-foreground bg-card p-3 rounded border border-border">
          {cancellationReason}
        </p>
      </div>

      <Button
        onClick={onBack}
        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
      >
        Close & Return to Orders
      </Button>
    </div>
  );

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-6 h-6 text-red-600" />
                <h1 className="text-2xl font-medium text-foreground">Order Cancellation Workflow</h1>
                <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800">
                  {currentStep === "complete" ? "Completed" : "In Progress"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Processing cancellation for {order?.id || "ORD-2025-001"} - {order?.merchantName || "TechCorp Solutions"}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={onBack}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Button>
        </div>

        {/* Progress Bar */}
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground">Workflow Progress</span>
                <span className="text-muted-foreground">{Math.round(getProgressValue())}% Complete</span>
              </div>
              <Progress value={getProgressValue()} className="h-2" />
              
              {/* Step Indicators - Dynamic based on order status */}
              <div className="flex items-center justify-between pt-2">
                {(orderStatus === "packed" || orderStatus === "picking") ? (
                  // Full workflow for picked/packed orders
                  [
                    { key: "status-check", label: "Status", icon: ClipboardCheck },
                    { key: "unpack", label: "Unpack", icon: Package },
                    { key: "scan-return", label: "Scan Items", icon: Scan },
                    { key: "restock", label: "Restock", icon: Archive },
                    { key: "inventory-update", label: "Inventory", icon: Database },
                    { key: "system-update", label: "Systems", icon: FileText },
                    { key: "complete", label: "Complete", icon: CheckCircle }
                  ].map((step) => {
                    const steps: WorkflowStep[] = ["status-check", "unpack", "scan-return", "restock", "inventory-update", "system-update", "complete"];
                    const currentIndex = steps.indexOf(currentStep);
                    const stepIndex = steps.indexOf(step.key as WorkflowStep);
                    const isComplete = stepIndex < currentIndex;
                    const isCurrent = step.key === currentStep;
                    const StepIcon = step.icon;

                    return (
                      <div key={step.key} className="flex flex-col items-center gap-2 flex-1">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                          isComplete 
                            ? 'bg-transparent dark:bg-green-950/30 border-green-500 text-green-700' 
                            : isCurrent
                            ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] border-primary text-white'
                            : 'bg-muted border-border text-muted-foreground'
                        }`}>
                          {isComplete ? <CheckCircle className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                        </div>
                        <span className="text-xs font-medium text-center leading-tight max-w-20">{step.label}</span>
                      </div>
                    );
                  })
                ) : (
                  // Simplified workflow for not-picked/dispatched orders
                  [
                    { key: "status-check", label: "Status", icon: ClipboardCheck },
                    { key: "inventory-update", label: "Inventory", icon: Database },
                    { key: "system-update", label: "Systems", icon: FileText },
                    { key: "complete", label: "Complete", icon: CheckCircle }
                  ].map((step) => {
                    const steps: WorkflowStep[] = ["status-check", "inventory-update", "system-update", "complete"];
                    const currentIndex = steps.indexOf(currentStep);
                    const stepIndex = steps.indexOf(step.key as WorkflowStep);
                    const isComplete = stepIndex < currentIndex;
                    const isCurrent = step.key === currentStep;
                    const StepIcon = step.icon;

                    return (
                      <div key={step.key} className="flex flex-col items-center gap-2 flex-1">
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                          isComplete 
                            ? 'bg-transparent dark:bg-green-950/30 border-green-500 text-green-700' 
                            : isCurrent
                            ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] border-primary text-white'
                            : 'bg-muted border-border text-muted-foreground'
                        }`}>
                          {isComplete ? <CheckCircle className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                        </div>
                        <span className="text-xs font-medium text-center leading-tight max-w-20">{step.label}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator />

        {/* Step Content */}
        <div className="space-y-6">
          {currentStep === "status-check" && renderStatusCheck()}
          {currentStep === "unpack" && renderUnpack()}
          {currentStep === "scan-return" && renderScanReturn()}
          {currentStep === "restock" && renderRestock()}
          {currentStep === "inventory-update" && renderInventoryUpdate()}
          {currentStep === "system-update" && renderSystemUpdate()}
          {currentStep === "complete" && renderComplete()}
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
