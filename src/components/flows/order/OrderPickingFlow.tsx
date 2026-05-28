import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Checkbox } from "../../ui/checkbox";
import { toast } from "sonner";
import { 
  Scan, 
  Package, 
  MapPin, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  ArrowRight,
  Camera,
  X,
  RefreshCw,
  Navigation,
  ShoppingCart,
  Eye,
  Plus,
  Minus,
  User,
  Timer,
  SkipForward,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { UserRole } from "../../../App";

interface Order {
  id: string;
  merchantName: string;
  items: number;
  priority: string;
  dueDate: string;
  status?: string;
}

interface OrderPickingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: UserRole;
}

export function OrderPickingFlow({ open, onOpenChange, order, currentRole }: OrderPickingFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  interface PickedItem {
    id: string;
    name: string;
    quantity: number;
    picked: number;
    location: string;
    barcode: string;
    image: string;
    status: string;
  }

  const [currentStep, setCurrentStep] = useState(1);
  const [scannedCode, setScannedCode] = useState("");
  const [pickedItems, setPickedItems] = useState<PickedItem[]>([]);
  const [currentItem, setCurrentItem] = useState(0);
  const [showSubstitution, setShowSubstitution] = useState(false);
  const [showDamageReport, setShowDamageReport] = useState(false);
  const [pickingStartTime] = useState(new Date());

  if (!open || !order) return null;

  // Mock order items
  const orderItems = [
    {
      id: "SKU-001",
      name: "POS Terminal Model X200",
      quantity: 2,
      picked: 0,
      location: "A-12-C",
      barcode: "1234567890123",
      image: "/api/placeholder/100/100",
      status: "pending"
    },
    {
      id: "SKU-002", 
      name: "Receipt Printer TP-80",
      quantity: 3,
      picked: 0,
      location: "B-05-A",
      barcode: "1234567890124",
      image: "/api/placeholder/100/100", 
      status: "pending"
    },
    {
      id: "SKU-003",
      name: "Barcode Scanner BS-100",
      quantity: 1,
      picked: 0,
      location: "A-08-B",
      barcode: "1234567890125",
      image: "/api/placeholder/100/100",
      status: "pending"
    },
    {
      id: "SKU-004",
      name: "Cash Drawer Heavy Duty CD-101",
      quantity: 2,
      picked: 0,
      location: "C-15-A",
      barcode: "1234567890126",
      image: "/api/placeholder/100/100",
      status: "pending"
    },
    {
      id: "SKU-005",
      name: "Thermal Receipt Paper Rolls",
      quantity: 20,
      picked: 0,
      location: "D-03-B",
      barcode: "1234567890127",
      image: "/api/placeholder/100/100",
      status: "pending"
    },
    {
      id: "SKU-006",
      name: "USB Cable Type-A to Type-B",
      quantity: 5,
      picked: 0,
      location: "E-07-C",
      barcode: "1234567890128",
      image: "/api/placeholder/100/100",
      status: "pending"
    },
    {
      id: "SKU-007",
      name: "Power Adapter 12V 2A",
      quantity: 3,
      picked: 0,
      location: "E-09-A",
      barcode: "1234567890129",
      image: "/api/placeholder/100/100",
      status: "pending"
    },
    {
      id: "SKU-008",
      name: "Ethernet Cable CAT6 5ft",
      quantity: 4,
      picked: 0,
      location: "E-11-B",
      barcode: "1234567890130",
      image: "/api/placeholder/100/100",
      status: "pending"
    }
  ];

  const currentOrderItem = orderItems[currentItem];

  const handleScan = () => {
    if (scannedCode === currentOrderItem.barcode) {
      // Correct item scanned
      const newPickedItems = [...pickedItems];
      newPickedItems[currentItem] = {
        ...currentOrderItem,
        picked: Math.min((pickedItems[currentItem]?.picked || 0) + 1, currentOrderItem.quantity),
        status: "picked"
      };
      setPickedItems(newPickedItems);
      setScannedCode("");
      
      // Show success message
      toast.success("Item scanned successfully!", {
        description: `${currentOrderItem.name} added to picked items`
      });
      
      // Move to next item if current item is complete
      if (newPickedItems[currentItem].picked === newPickedItems[currentItem].quantity) {
        if (currentItem < orderItems.length - 1) {
          setTimeout(() => {
            setCurrentItem(currentItem + 1);
            toast.info("Moving to next item", {
              description: `Now picking: ${orderItems[currentItem + 1].name}`
            });
          }, 1000);
        } else {
          setTimeout(() => {
            setCurrentStep(3); // All items picked
            toast.success("All items picked!", {
              description: "Order is ready for packing"
            });
          }, 1000);
        }
      }
    } else {
      // Incorrect item scanned
      toast.error("Incorrect barcode scanned", {
        description: "Please scan the correct item barcode"
      });
    }
  };

  const handleQuantityAdjust = (adjustment: number) => {
    const newQuantity = Math.max(0, Math.min(currentOrderItem.quantity, (pickedItems[currentItem]?.picked || 0) + adjustment));
    const newPickedItems = [...pickedItems];
    newPickedItems[currentItem] = {
      ...currentOrderItem,
      picked: newQuantity,
      status: newQuantity === currentOrderItem.quantity ? "picked" : "partial"
    };
    setPickedItems(newPickedItems);
  };

  const handleReportIssue = (issueType: "damage" | "missing" | "substitution") => {
    switch (issueType) {
      case "damage":
        setShowDamageReport(true);
        break;
      case "missing":
        // Mark item as missing
        const newPickedItems = [...pickedItems];
        newPickedItems[currentItem] = {
          ...currentOrderItem,
          status: "missing",
          picked: 0
        };
        setPickedItems(newPickedItems);
        break;
      case "substitution":
        setShowSubstitution(true);
        break;
    }
  };

  const getProgress = () => {
    const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);
    const pickedCount = pickedItems.reduce((sum, item) => sum + (item?.picked || 0), 0);
    return Math.round((pickedCount / totalItems) * 100);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Merchant:</span>
                    <div className="font-medium">{order.merchantName}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Due Date:</span>
                    <div className="font-medium">{order.dueDate}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Priority:</span>
                    <Badge className={`text-xs ${
                      order.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                      order.priority === "high" ? "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" :
                      order.priority === "medium" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                      "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400"
                    }`}>
                      {order.priority}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Total Items:</span>
                    <div className="font-medium">{orderItems.reduce((sum, item) => sum + item.quantity, 0)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Items to Pick</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48">
                  <AsyncDataContainer
                    isLoading={isLoading}
                    isEmpty={orderItems.length === 0}
                    error={error ? toAppError(error) : null}
                    skeletonType="list"
                    skeletonCount={3}
                    emptyState={{
                      icon: Package,
                      title: "No Items",
                      description: "No items to pick",
                      variant: "default" as const,
                    }}
                  >
                    <div className="space-y-3">
                      {orderItems.map((item, index) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <div className="w-12 h-12 bg-card rounded border flex items-center justify-center">
                          <Package className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-foreground">{item.name}</div>
                          <div className="text-sm text-muted-foreground">Qty: {item.quantity} | Location: {item.location}</div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {item.id}
                        </Badge>
                      </div>
                      ))}
                    </div>
                  </AsyncDataContainer>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {/* Current Item Card */}
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    Item {currentItem + 1} of {orderItems.length} - Location: {currentOrderItem.location}
                  </CardTitle>
                  <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                    {pickedItems[currentItem]?.picked || 0}/{currentOrderItem.quantity}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 bg-card rounded border flex items-center justify-center">
                    <Package className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{currentOrderItem.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">SKU: {currentOrderItem.id}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <span className="text-muted-foreground">Required:</span>
                        <span className="font-medium">{currentOrderItem.quantity}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="text-muted-foreground">Picked:</span>
                        <span className="font-medium text-blue-600">{pickedItems[currentItem]?.picked || 0}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="text-muted-foreground">Remaining:</span>
                        <span className="font-medium text-orange-600">
                          {currentOrderItem.quantity - (pickedItems[currentItem]?.picked || 0)}
                        </span>
                      </span>
                    </div>
                    
                    {/* Progress bar for current item */}
                    <div className="mt-3">
                      <Progress 
                        value={((pickedItems[currentItem]?.picked || 0) / currentOrderItem.quantity) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Scanning Interface */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="w-5 h-5" />
                  Scan Item Barcode
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Scan or enter barcode..."
                    value={scannedCode}
                    onChange={(e) => setScannedCode(e.target.value)}
                    className="flex-1 font-mono text-center"
                    autoFocus
                  />
                  <Button 
                    onClick={handleScan} 
                    disabled={!scannedCode}
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Confirm
                  </Button>
                </div>
                
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Expected: <span className="font-mono bg-muted px-2 py-1 rounded">{currentOrderItem.barcode}</span>
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Button variant="outline" size="sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Camera Scan
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setScannedCode(currentOrderItem.barcode);
                        toast.info("Barcode auto-filled for testing");
                      }}
                    >
                      <SkipForward className="w-4 h-4 mr-2" />
                      Auto-fill
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quantity Adjustment */}
            <Card>
              <CardHeader>
                <CardTitle>Quantity Control</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center gap-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleQuantityAdjust(-1)}
                    disabled={(pickedItems[currentItem]?.picked || 0) === 0}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="text-lg font-semibold min-w-[3rem] text-center">
                    {pickedItems[currentItem]?.picked || 0}
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleQuantityAdjust(1)}
                    disabled={(pickedItems[currentItem]?.picked || 0) >= currentOrderItem.quantity}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Issue Reporting */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  Report Issues
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleReportIssue("damage")}
                    className="flex-col h-auto p-3"
                  >
                    <AlertTriangle className="w-4 h-4 mb-1" />
                    <span className="text-xs">Damaged</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleReportIssue("missing")}
                    className="flex-col h-auto p-3"
                  >
                    <X className="w-4 h-4 mb-1" />
                    <span className="text-xs">Missing</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleReportIssue("substitution")}
                    className="flex-col h-auto p-3"
                  >
                    <RefreshCw className="w-4 h-4 mb-1" />
                    <span className="text-xs">Substitute</span>
                  </Button>
                </div>
              </CardContent>
            </Card>


          </div>
        );

      case 3:
        return (
          <div className="space-y-6 text-center">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Picking Complete!</h3>
              <p className="text-muted-foreground">
                All items for order {order.id} have been picked successfully.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Picking Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {orderItems.map((item, index) => (
                    <div key={item.id} className="flex items-center justify-between p-2 bg-muted rounded">
                      <span className="font-medium">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{pickedItems[index]?.picked || 0}/{item.quantity}</span>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>


          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <Scan className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Order Picking</h2>
              <p className="text-sm text-muted-foreground">Order {order?.id}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b bg-muted">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white' 
                    : 'bg-gray-200 text-muted-foreground'
                }`}>
                  {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                {step < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-2">
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 && "Review Order"}
              {currentStep === 2 && "Pick Items"}
              {currentStep === 3 && "Complete"}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              {renderStepContent()}
            </div>
          </ScrollArea>
        </div>

        {/* Enhanced Footer */}
        <div className="border-t bg-muted">
          {/* Progress Bar */}
          <div className="px-6 py-3 border-b">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>Progress</span>
              <span>{getProgress()}% complete</span>
            </div>
            <Progress value={getProgress()} className="h-2" />
          </div>

          {/* Footer Content */}
          <div className="p-6">
            <div className="flex items-center justify-between">
              {/* Left Side - Context Info */}
              <div className="flex items-center gap-6">

                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>Picker: John Smith</span>
                </div>

                {currentStep === 2 && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="w-4 h-4" />
                    <span>
                      Item {currentItem + 1} of {orderItems.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Side - Action Buttons */}
              <div className="flex items-center gap-3">
                {/* Step-specific navigation buttons */}
                {currentStep === 2 && (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setCurrentItem(Math.max(0, currentItem - 1))}
                      disabled={currentItem === 0}
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Previous Item
                    </Button>
                    
                    <Button 
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentItem(Math.min(orderItems.length - 1, currentItem + 1))}
                      disabled={currentItem === orderItems.length - 1}
                    >
                      Next Item
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </>
                )}

                {/* Main navigation buttons */}
                {currentStep > 1 && currentStep < 3 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setCurrentStep(currentStep - 1)}
                  >
                    Previous Step
                  </Button>
                )}

                {currentStep < 3 ? (
                  <Button 
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                    disabled={currentStep === 2 && getProgress() === 0}
                  >
                    {currentStep === 1 ? "Start Picking" : 
                     currentStep === 2 ? "Complete Picking" : "Continue"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    onClick={() => {
                      toast.success("Order sent to packing!", {
                        description: `Order ${order?.id} is ready for packing station`
                      });
                      onOpenChange(false);
                    }}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white hover:opacity-90"
                  >
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Send to Packing
                  </Button>
                )}


              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
