import { useState, useEffect } from "react";
import { 
  Package, 
  QrCode, 
  CheckCircle, 
  AlertTriangle, 
  MapPin, 
  Camera, 
  Timer, 
  Play, 
  Pause, 
  ArrowLeft, 
  ArrowRight,
  CheckSquare,
  AlertCircle,
  Info,
  Phone,
  FileText,
  Truck,
  Zap
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { UserRole } from "../../../App";
import { toast } from "sonner";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface MobileWorkflowFlowProps {
  currentRole: UserRole;
  onBack: () => void;
  onClose: () => void;
}

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "active" | "completed" | "skipped";
  icon: React.ComponentType<{ className?: string }>;
  action?: string;
}

interface WorkflowItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  location: string;
  status: "pending" | "scanning" | "picked" | "packed" | "issue";
  scanned?: boolean;
  packed?: boolean;
  issue?: string;
}

export function MobileWorkflowFlow({ currentRole, onBack, onClose }: MobileWorkflowFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [items, setItems] = useState<WorkflowItem[]>([
    {
      id: "1",
      sku: "POS-TERM-001",
      name: "POS Terminal - Clover Station Pro",
      quantity: 2,
      location: "A1-B3",
      status: "pending"
    },
    {
      id: "2",
      sku: "CARD-READ-001", 
      name: "Card Reader - Square Terminal",
      quantity: 1,
      location: "B2-C1",
      status: "pending"
    },
    {
      id: "3",
      sku: "PRINT-001",
      name: "Receipt Printer - Star TSP143",
      quantity: 1,
      location: "C1-A2",
      status: "pending"
    }
  ]);

  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>([
    {
      id: "start",
      title: "Start Order",
      description: "Begin order fulfillment process",
      status: "completed",
      icon: Play,
      action: "start"
    },
    {
      id: "picking",
      title: "Pick Items",
      description: "Scan and collect all items",
      status: "active",
      icon: CheckSquare,
      action: "pick"
    },
    {
      id: "packing", 
      title: "Pack Items",
      description: "Securely pack all items",
      status: "pending",
      icon: Package,
      action: "pack"
    },
    {
      id: "completion",
      title: "Complete Order",
      description: "Print labels and finalize",
      status: "pending",
      icon: CheckCircle,
      action: "complete"
    }
  ]);

  const [scannerActive, setScannerActive] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [issueReport, setIssueReport] = useState({ active: false, itemId: "", description: "" });
  const [slaTimer, setSlaTimer] = useState({ minutes: 25, seconds: 30, status: "warning" });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // SLA Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSlaTimer(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59, status: prev.status };
        } else {
          return { minutes: 0, seconds: 0, status: "breach" };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentStep = workflowSteps[currentStepIndex];
  const StepIcon = currentStep?.icon || Play;

  const getSLAColor = (status: string) => {
    switch (status) {
      case "on-time": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "warning": return "text-yellow-600 bg-transparent dark:bg-yellow-950/30";
      case "breach": return "text-red-600 bg-transparent dark:bg-red-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const handleScanItem = (itemId: string) => {
    setSelectedItem(itemId);
    setScannerActive(true);
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, status: "scanning" } : item
    ));

    // Simulate scanning
    setTimeout(() => {
      setItems(prev => prev.map(item => 
        item.id === itemId ? { ...item, status: "picked", scanned: true } : item
      ));
      setScannerActive(false);
      setSelectedItem(null);
      
      toast.success("Item scanned successfully", {
        description: "Item has been picked and logged"
      });
    }, 3000);
  };

  const handlePackItem = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, packed: true } : item
    ));

    toast.success("Item packed", {
      description: "Item has been securely packed"
    });
  };

  const handleReportIssue = (itemId: string, description: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, status: "issue", issue: description } : item
    ));

    setIssueReport({ active: false, itemId: "", description: "" });

    toast.warning("Issue reported", {
      description: "Manager has been notified"
    });
  };

  const handleNextStep = () => {
    if (currentStepIndex < workflowSteps.length - 1) {
      const newIndex = currentStepIndex + 1;
      setCurrentStepIndex(newIndex);
      
      setWorkflowSteps(prev => prev.map((step, index) => ({
        ...step,
        status: index < newIndex ? "completed" : 
               index === newIndex ? "active" : "pending"
      })));

      toast.info(`Started: ${workflowSteps[newIndex].title}`, {
        description: workflowSteps[newIndex].description
      });
    }
  };

  const handleCompleteWorkflow = () => {
    toast.success("Order completed successfully!", {
      description: "Order is ready for dispatch"
    });
    onClose();
  };

  const getProgress = () => {
    const completedSteps = workflowSteps.filter(step => step.status === "completed").length;
    return (completedSteps / workflowSteps.length) * 100;
  };

  const canProceed = () => {
    switch (currentStep?.id) {
      case "picking":
        return items.every(item => item.status === "picked" || item.status === "issue");
      case "packing":
        return items.filter(item => item.status === "picked").every(item => item.packed);
      case "completion":
        return true;
      default:
        return true;
    }
  };

  return (
    <div className="h-full bg-muted flex flex-col">
      {/* Header */}
      <div className="bg-card border-b p-4 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h2 className="font-semibold">Order Workflow</h2>
          <div className="w-8" /> {/* Spacer */}
        </div>
        
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">ORD-2024-001</span>
          <Badge className={getSLAColor(slaTimer.status)} variant="secondary">
            <Timer className="w-3 h-3 mr-1" />
            {String(slaTimer.minutes).padStart(2, '0')}:{String(slaTimer.seconds).padStart(2, '0')}
          </Badge>
        </div>
        
        <Progress value={getProgress()} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Progress</span>
          <span>{Math.round(getProgress())}% Complete</span>
        </div>
      </div>

      {/* Current Step */}
      <div className="p-4 bg-card border-b flex-shrink-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
            <StepIcon className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{currentStep?.title}</h3>
            <p className="text-sm text-muted-foreground">{currentStep?.description}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {currentStep?.id === "picking" && (
          <div className="p-4 space-y-4">
            {/* SLA Warning */}
            {slaTimer.status === "warning" && (
              <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="text-yellow-800 dark:text-yellow-400 text-sm">
                  SLA Warning: {slaTimer.minutes}m {slaTimer.seconds}s remaining
                </AlertDescription>
              </Alert>
            )}

            {/* Items to Pick */}
            <div className="space-y-3">
              {items.filter(item => item.status !== "picked" && item.status !== "issue").map(item => (
                <Card key={item.id} className="border-l-4 border-l-orange-500">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{item.name}</h4>
                        <p className="text-xs text-muted-foreground">SKU: {item.sku}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      {item.status === "scanning" && (
                        <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" variant="secondary">
                          Scanning...
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{item.location}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleScanItem(item.id)}
                        disabled={item.status === "scanning"}
                      >
                        {item.status === "scanning" ? (
                          <>
                            <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Scanning
                          </>
                        ) : (
                          <>
                            <QrCode className="w-4 h-4 mr-1" />
                            Scan
                          </>
                        )}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setIssueReport({ active: true, itemId: item.id, description: "" })}
                      >
                        <AlertTriangle className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Picked Items */}
            {items.some(item => item.status === "picked") && (
              <div className="space-y-3">
                <h4 className="font-semibold text-green-900 text-sm">Picked Items</h4>
                {items.filter(item => item.status === "picked").map(item => (
                  <Card key={item.id} className="border-l-4 border-l-green-500 bg-transparent dark:bg-green-950/20">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <div>
                          <h5 className="font-medium text-green-900 text-sm">{item.name}</h5>
                          <p className="text-xs text-green-700">Picked successfully</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Issues */}
            {items.some(item => item.status === "issue") && (
              <div className="space-y-3">
                <h4 className="font-semibold text-red-900 text-sm">Issues Reported</h4>
                {items.filter(item => item.status === "issue").map(item => (
                  <Card key={item.id} className="border-l-4 border-l-red-500 bg-transparent dark:bg-red-950/20">
                    <CardContent className="p-3">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                        <div>
                          <h5 className="font-medium text-red-900 text-sm">{item.name}</h5>
                          <p className="text-xs text-red-700">{item.issue}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {currentStep?.id === "packing" && (
          <div className="p-4 space-y-4">
            <Alert className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
              <Info className="h-4 w-4" />
              <AlertDescription className="text-blue-800 dark:text-blue-400 text-sm">
                Pack items securely with appropriate protection for fragile electronics.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              {items.filter(item => item.status === "picked" && !item.packed).map(item => (
                <Card key={item.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{item.name}</h4>
                        <p className="text-xs text-muted-foreground">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full"
                      onClick={() => handlePackItem(item.id)}
                    >
                      <Package className="w-4 h-4 mr-2" />
                      Pack Item
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Packed Items */}
            {items.some(item => item.packed) && (
              <div className="space-y-3">
                <h4 className="font-semibold text-green-900 text-sm">Packed Items</h4>
                {items.filter(item => item.packed).map(item => (
                  <Card key={item.id} className="border-l-4 border-l-green-500 bg-transparent dark:bg-green-950/20">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <div>
                          <h5 className="font-medium text-green-900 text-sm">{item.name}</h5>
                          <p className="text-xs text-green-700">Packed securely</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {currentStep?.id === "completion" && (
          <div className="p-4 space-y-4">
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-green-900 mb-2">Almost Done!</h3>
              <p className="text-green-700 text-sm mb-6">
                All items have been picked and packed. Complete the final steps.
              </p>
              
              <div className="space-y-3">
                <Button variant="outline" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Print Packing Slip
                </Button>
                <Button variant="outline" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Print Shipping Label
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Scanner Modal */}
        {scannerActive && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-sm">
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 bg-muted border-2 border-dashed border-border rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Scanning Item</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Point camera at barcode to scan
                </p>
                <div className="flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Issue Report Modal */}
        {issueReport.active && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-end">
            <Card className="w-full rounded-t-xl rounded-b-none">
              <CardHeader>
                <CardTitle className="text-lg">Report Issue</CardTitle>
                <CardDescription>
                  Report an issue with the selected item
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="font-medium text-muted-foreground text-sm">Issue Type</label>
                  <select className="w-full mt-1 p-2 border border-border rounded-md text-sm">
                    <option value="">Select issue type</option>
                    <option value="missing">Item Missing</option>
                    <option value="damaged">Item Damaged</option>
                    <option value="expired">Item Expired</option>
                    <option value="wrong-item">Wrong Item</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium text-muted-foreground text-sm">Description</label>
                  <Textarea
                    value={issueReport.description}
                    onChange={(e) => setIssueReport(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the issue"
                    rows={3}
                    className="text-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleReportIssue(issueReport.itemId, issueReport.description)}
                    className="flex-1"
                    disabled={!issueReport.description}
                  >
                    Report Issue
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setIssueReport({ active: false, itemId: "", description: "" })}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="p-4 bg-card border-t flex-shrink-0">
        {currentStepIndex < workflowSteps.length - 1 ? (
          <Button 
            className="w-full"
            onClick={handleNextStep}
            disabled={!canProceed()}
          >
            <ArrowRight className="w-4 h-4 mr-2" />
            {currentStep?.id === "picking" ? "Start Packing" : 
             currentStep?.id === "packing" ? "Complete Order" : "Next Step"}
          </Button>
        ) : (
          <Button 
            className="w-full"
            onClick={handleCompleteWorkflow}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Mark as Packed & Complete
          </Button>
        )}
      </div>
    </div>
  );
}
