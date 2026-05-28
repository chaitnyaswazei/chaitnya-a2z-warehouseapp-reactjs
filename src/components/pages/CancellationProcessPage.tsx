import { useState, useEffect } from 'react';
import { 
  ArrowLeft,
  Archive,
  CheckCircle,
  AlertTriangle,
  Package,
  Scan,
  MapPin,
  FileText,
  Clock,
  User,
  Building,
  Tag,
  Search,
  Filter,
  RefreshCw,
  Save,
  X,
  RotateCcw,
  PackageCheck,
  Eye,
  Camera,
  Trash2,
  Plus
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Alert, AlertDescription } from "../ui/alert";
import { toast } from "sonner";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface CancellationProcessPageProps {
  currentRole: UserRole;
  orderId?: string;
  onBack: () => void;
}

interface CancellationItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  condition: 'new' | 'used' | 'damaged' | 'defective';
  functional: 'fully-functional' | 'partially-functional' | 'non-functional' | 'pending';
  location: string;
  serialNumber?: string;
  merchantName: string;
  reason: string;
  action: 'return-inventory' | 'dispose' | 'refurbish' | 'liquidate' | 'pending';
  notes?: string;
  estimatedValue: number;
  qualityScore?: number;
  requiresPhotos: boolean;
  requiresApproval: boolean;
  scanStatus: 'verified' | 'pending' | 'not-found';
  approvalStatus?: 'approved' | 'rejected' | 'pending';
  approvedBy?: string;
  processedAt?: string;
}

export function CancellationProcessPage({ currentRole, orderId, onBack }: CancellationProcessPageProps) {
  const [pageIsLoading, setPageIsLoading] = useState(true);
  const [pageError, setPageError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setPageIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [currentStep, setCurrentStep] = useState<'scan' | 'inspect' | 'classify' | 'action' | 'complete'>('scan');
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [processingNotes, setProcessingNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [needsApproval, setNeedsApproval] = useState(false);
  
  // Enhanced order data loading based on orderId
  const [cancellationOrder] = useState(() => {
    // Simulate loading different order data based on orderId
    const orderDataMap: Record<string, any> = {
      "ORD-2025-001": {
        id: "CNL-2025-001",
        originalOrderId: "ORD-2025-001",
        merchantName: "TechCorp Solutions",
        cancellationDate: "01/15/2025 2:20 PM",
        reason: "Merchant Request - Wrong Model",
        status: "Processing",
        totalItems: 2,
        assignedTo: "Alex Johnson",
        priority: "medium",
        merchantContact: "support@techcorp.com",
        refundAmount: 2847.50
      },
      "ORD-2025-002": {
        id: "CNL-2025-002", 
        originalOrderId: "ORD-2025-002",
        merchantName: "RetailMax Inc",
        cancellationDate: "01/14/2025 4:15 PM", 
        reason: "Duplicate Order",
        status: "Processing",
        totalItems: 1,
        assignedTo: "Sarah Miller",
        priority: "high",
        merchantContact: "orders@retailmax.com",
        refundAmount: 1299.99
      }
    };

    return orderDataMap[orderId || "ORD-2025-001"] || orderDataMap["ORD-2025-001"];
  });

  // Enhanced items data based on orderId
  const [items, setItems] = useState<CancellationItem[]>(() => {
    const itemsDataMap: Record<string, CancellationItem[]> = {
      "ORD-2025-001": [
        {
          id: "ITEM-001",
          sku: "PT-PRO-2024",
          name: "POS Terminal Pro",
          category: "Terminals",
          quantity: 1,
          condition: 'new',
          functional: 'pending',
          location: "Zone A-15",
          serialNumber: "PT240115001",
          merchantName: "TechCorp Solutions",
          reason: "Wrong Model Ordered",
          action: 'pending',
          notes: "",
          estimatedValue: 1899.99,
          requiresPhotos: true,
          requiresApproval: true,
          scanStatus: 'verified'
        },
        {
          id: "ITEM-002",
          sku: "CR-CHIP-001",
          name: "Card Reader - Chip & PIN",
          category: "Card Readers",
          quantity: 1,
          condition: 'new',
          functional: 'pending',
          location: "Zone B-08",
          serialNumber: "CR240115002",
          merchantName: "TechCorp Solutions",
          reason: "Wrong Model Ordered",
          action: 'pending',
          notes: "",
          estimatedValue: 947.51,
          requiresPhotos: false,
          requiresApproval: false,
          scanStatus: 'verified'
        }
      ],
      "ORD-2025-002": [
        {
          id: "ITEM-003",
          sku: "MR-MOBILE-X5",
          name: "Mobile Card Reader X5",
          category: "Mobile Readers",
          quantity: 1,
          condition: 'new',
          functional: 'pending',
          location: "Zone C-12",
          serialNumber: "MR240114001",
          merchantName: "RetailMax Inc",
          reason: "Duplicate Order",
          action: 'pending',
          notes: "",
          estimatedValue: 1299.99,
          requiresPhotos: true,
          requiresApproval: true,
          scanStatus: 'pending'
        }
      ]
    };

    return itemsDataMap[orderId || "ORD-2025-001"] || itemsDataMap["ORD-2025-001"];
  });

  const getStepProgress = () => {
    const steps = ['scan', 'inspect', 'classify', 'action', 'complete'];
    const currentIndex = steps.indexOf(currentStep);
    return ((currentIndex + 1) / steps.length) * 100;
  };

  const getConditionBadgeColor = (condition: string) => {
    switch (condition) {
      case 'new': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'used': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'damaged': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'defective': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getActionBadgeColor = (action: string) => {
    switch (action) {
      case 'return-inventory': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'refurbish': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'dispose': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'pending': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const handleItemConditionUpdate = (itemId: string, condition: CancellationItem['condition']) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, condition } : item
    ));
  };

  const handleItemActionUpdate = (itemId: string, action: CancellationItem['action']) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, action } : item
    ));
  };

  const handleItemNotesUpdate = (itemId: string, notes: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, notes } : item
    ));
  };

  const handleItemFunctionalUpdate = (itemId: string, functional: CancellationItem['functional']) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const updatedItem = { ...item, functional };
        // Calculate quality score based on condition and functional status
        let qualityScore = 0;
        if (item.condition === 'new') qualityScore += 50;
        else if (item.condition === 'used') qualityScore += 30;
        else if (item.condition === 'damaged') qualityScore += 15;
        
        if (functional === 'fully-functional') qualityScore += 50;
        else if (functional === 'partially-functional') qualityScore += 25;
        
        updatedItem.qualityScore = Math.min(qualityScore, 100);
        return updatedItem;
      }
      return item;
    }));
  };

  const handleItemApproval = (itemId: string, approved: boolean, approver: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { 
        ...item, 
        approvalStatus: approved ? 'approved' : 'rejected',
        approvedBy: approver,
        processedAt: new Date().toISOString()
      } : item
    ));
    
    if (approved) {
      toast.success("Item Approved", {
        description: `Item ${itemId} approved for processing`
      });
    } else {
      toast.error("Item Rejected", {
        description: `Item ${itemId} rejected - requires review`
      });
    }
  };

  const checkApprovalRequirements = () => {
    const requiresApproval = items.some(item => 
      item.requiresApproval && 
      item.action !== 'pending' && 
      !item.approvalStatus
    );
    setNeedsApproval(requiresApproval);
    return requiresApproval;
  };

  const processApprovals = async () => {
    setIsLoading(true);
    try {
      // Simulate approval process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Auto-approve for staff, require manager approval for high-value items
      items.forEach(item => {
        if (item.requiresApproval && !item.approvalStatus) {
          const autoApprove = currentRole !== 'fulfillment-staff' || item.estimatedValue < 500;
          handleItemApproval(
            item.id, 
            autoApprove, 
            currentRole === 'fulfillment-staff' ? 'System Auto-Approval' : 'Manager Override'
          );
        }
      });
      
      toast.success("Approvals Processed", {
        description: "All required approvals have been processed"
      });
    } catch (error) {
      toast.error("Approval Error", {
        description: "Failed to process approvals"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleScanItem = (sku?: string) => {
    if (!sku || sku.trim() === '') {
      toast.error("Invalid Scan", {
        description: "Please enter a valid SKU or barcode"
      });
      return;
    }

    // Check if item exists in the order
    const item = items.find(i => i.sku === sku.trim());
    if (!item) {
      toast.error("Item Not Found", {
        description: `SKU ${sku} is not part of this cancellation order`
      });
      return;
    }

    // Update scan status
    setItems(prev => prev.map(i => 
      i.sku === sku.trim() ? { ...i, scanStatus: 'verified' } : i
    ));

    toast.success("Item Scanned", {
      description: `Successfully verified ${item.name}`
    });
    
    setSearchQuery(""); // Clear search after successful scan
    
    // Auto-advance to inspection if all items are scanned
    const allScanned = items.every(i => i.scanStatus === 'verified');
    if (currentStep === 'scan' && allScanned) {
      setTimeout(() => {
        setCurrentStep('inspect');
        toast.info("Ready for Inspection", {
          description: "All items scanned - proceeding to inspection phase"
        });
      }, 1000);
    }
  };

  const handleCompleteInspection = async () => {
    const uninspectedItems = items.filter(item => 
      (item.condition === 'new' || item.functional === 'pending') && item.action === 'pending'
    );
    
    if (uninspectedItems.length > 0) {
      toast.error("Inspection Required", {
        description: `Please complete inspection for ${uninspectedItems.length} item(s)`
      });
      return;
    }
    
    // Check if approvals are needed
    if (checkApprovalRequirements()) {
      toast.info("Approval Required", {
        description: "Some items require management approval before completion"
      });
      await processApprovals();
    }
    
    setCurrentStep('complete');
    toast.success("Processing Complete", {
      description: "All cancellation items have been processed successfully"
    });
  };

  const handleStartNewCancellation = () => {
    setCurrentStep('scan');
    setSelectedItems([]);
    setProcessingNotes("");
    setNeedsApproval(false);
    
    // Reset all items to initial state
    setItems(prev => prev.map(item => ({
      ...item,
      condition: 'new',
      functional: 'pending',
      action: 'pending',
      notes: '',
      qualityScore: undefined,
      approvalStatus: undefined,
      approvedBy: undefined,
      processedAt: undefined,
      scanStatus: 'pending'
    })));
    
    toast.info("Ready for Next Cancellation", {
      description: "System reset for processing another cancellation order"
    });
  };

  const generateProcessingReport = () => {
    const report = {
      orderId: cancellationOrder.id,
      processedBy: cancellationOrder.assignedTo,
      processedAt: new Date().toISOString(),
      summary: {
        totalItems: items.length,
        returnToInventory: items.filter(i => i.action === 'return-inventory').length,
        refurbish: items.filter(i => i.action === 'refurbish').length,
        dispose: items.filter(i => i.action === 'dispose').length,
        liquidate: items.filter(i => i.action === 'liquidate').length,
        avgQualityScore: Math.round(items.reduce((sum, item) => sum + (item.qualityScore || 0), 0) / items.length),
        totalValue: items.reduce((sum, item) => sum + item.estimatedValue, 0),
        approvalsRequired: items.filter(i => i.requiresApproval).length,
        approvalsCompleted: items.filter(i => i.approvalStatus).length
      },
      items: items
    };

    toast.success("Report Generated", {
      description: "Processing report has been generated and saved"
    });
    
    console.log("Cancellation Processing Report:", report);
    return report;
  };

  // Additional button handler functions
  const handleBatchScan = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate batch scanning of all unscanned items
      setItems(prev => prev.map(item => ({
        ...item,
        scanStatus: 'verified'
      })));
      
      toast.success("Batch Scan Complete", {
        description: `Successfully scanned ${items.length} items in batch mode`
      });
      
      // Auto-advance to inspection
      setTimeout(() => {
        setCurrentStep('inspect');
        toast.info("Ready for Inspection", {
          description: "All items batch scanned - proceeding to inspection phase"
        });
      }, 1000);
    } catch (error) {
      toast.error("Batch Scan Failed", {
        description: "Failed to complete batch scanning operation"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAutoDetect = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate auto-detection finding some items
      const unscannedItems = items.filter(item => item.scanStatus !== 'verified');
      if (unscannedItems.length > 0) {
        const detectedItem = unscannedItems[0];
        handleScanItem(detectedItem.sku);
        
        toast.success("Auto-Detection Complete", {
          description: `Found and scanned ${detectedItem.name}`
        });
      } else {
        toast.info("No Items to Detect", {
          description: "All items have already been scanned"
        });
      }
    } catch (error) {
      toast.error("Auto-Detection Failed", {
        description: "Failed to auto-detect items"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleManuallyAddItem = () => {
    toast.info("Manual Addition", {
      description: "Opening manual item addition dialog"
    });
    // In a real app, this would open a dialog for manual item entry
  };

  const handleReportScanningIssue = () => {
    toast.warning("Issue Reported", {
      description: "Scanning issue has been reported to technical support"
    });
    // In a real app, this would create a support ticket
  };

  const handleMarkItemNotFound = () => {
    toast.error("Item Marked Missing", {
      description: "Item marked as not found - supervisor notification sent"
    });
    // In a real app, this would trigger exception handling workflow
  };

  const handleClearAllItems = () => {
    setItems(prev => prev.map(item => ({
      ...item,
      scanStatus: 'pending',
      condition: 'new',
      functional: 'pending',
      action: 'pending',
      notes: '',
      qualityScore: undefined,
      approvalStatus: undefined
    })));
    
    toast.info("Items Cleared", {
      description: "All item scanning and inspection data has been cleared"
    });
  };

  const handleExportItemList = () => {
    const exportData = {
      orderId: cancellationOrder.id,
      exportedAt: new Date().toISOString(),
      items: items.map(item => ({
        sku: item.sku,
        name: item.name,
        quantity: item.quantity,
        location: item.location,
        scanStatus: item.scanStatus,
        condition: item.condition,
        functional: item.functional,
        action: item.action,
        estimatedValue: item.estimatedValue
      }))
    };
    
    toast.success("List Exported", {
      description: "Item list has been exported successfully"
    });
    
    console.log("Exported Items List:", exportData);
  };

  const handleRemoveItem = (itemId: string) => {
    const item = items.find(i => i.id === itemId);
    if (item) {
      setItems(prev => prev.filter(i => i.id !== itemId));
      toast.warning("Item Removed", {
        description: `${item.name} has been removed from processing`
      });
    }
  };

  const handleSaveAndContinueLater = () => {
    const saveData = {
      orderId: cancellationOrder.id,
      currentStep,
      items,
      savedAt: new Date().toISOString(),
      savedBy: cancellationOrder.assignedTo
    };
    
    toast.success("Progress Saved", {
      description: "Your progress has been saved. You can continue this cancellation later."
    });
    
    console.log("Saved Progress:", saveData);
    // In a real app, this would save to backend and potentially navigate away
  };

  const handleTakePhoto = (itemId: string) => {
    const item = items.find(i => i.id === itemId);
    if (item) {
      toast.success("Photo Captured", {
        description: `Photo documentation added for ${item.name}`
      });
      // In a real app, this would open camera interface
    }
  };

  const handleQuickNoteTemplate = (itemId: string, template: string) => {
    const currentNotes = items.find(i => i.id === itemId)?.notes || '';
    const updatedNotes = currentNotes + (currentNotes ? ' ' : '') + template;
    handleItemNotesUpdate(itemId, updatedNotes);
    
    toast.info("Note Added", {
      description: "Quick note template has been added"
    });
  };

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError}>
    <div className="min-h-screen bg-background">
      <div className="p-4 mx-auto space-y-6">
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
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Archive className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
                  Cancellation Processing
                </h1>
                <p className="text-sm text-muted-foreground font-medium leading-tight">
                  Process and handle cancelled order items - {cancellationOrder.id}
                </p>
              </div>
            </div>
          </div>

        </div>



        {/* Order Information */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Cancellation Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Merchant</label>
                <p className="font-medium">{cancellationOrder.merchantName}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Original Order</label>
                <p className="font-medium">{cancellationOrder.originalOrderId}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Cancellation Date</label>
                <p className="font-medium">{cancellationOrder.cancellationDate}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Reason</label>
                <p className="font-medium">{cancellationOrder.reason}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Refund Amount</label>
                <p className="font-medium">${cancellationOrder.refundAmount}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Priority</label>
                <Badge variant={cancellationOrder.priority === 'high' ? 'destructive' : 'secondary'}>
                  {cancellationOrder.priority}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <div className="space-y-6">
          {currentStep === 'scan' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Enhanced Scanning Interface */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Scan className="w-5 h-5" />
                    Enhanced Item Scanning
                  </CardTitle>
                  <CardDescription>
                    Advanced barcode scanning with validation and batch processing
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Scan barcode or enter SKU..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1"
                        onKeyPress={(e) => e.key === 'Enter' && handleScanItem(searchQuery)}
                      />
                      <Button 
                        onClick={() => handleScanItem(searchQuery)}
                        className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                      >
                        <Scan className="w-4 h-4 mr-2" />
                        Scan
                      </Button>
                    </div>

                    {/* Batch Processing Options */}
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={handleBatchScan}
                        disabled={isLoading}
                      >
                        <Package className="w-4 h-4 mr-2" />
                        Batch Scan
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={handleAutoDetect}
                        disabled={isLoading}
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Auto-Detect
                      </Button>
                    </div>

                    {/* Scan Validation Status */}
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Scanner ready • Last scan: 2 seconds ago
                      </AlertDescription>
                    </Alert>
                  </div>
                </CardContent>
              </Card>

              {/* Exception Handling */}


              {/* Scanned Items List */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Items to Process ({items.length})</span>

                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-muted transition-colors">
                      <div className="flex items-center gap-3">
                        <Package className="w-5 h-5 text-muted-foreground" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{item.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {item.scanStatus || 'Verified'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">SKU: {item.sku} • Qty: {item.quantity}</p>
                          <p className="text-xs text-muted-foreground">{item.location} • Value: ${item.estimatedValue}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleScanItem(item.sku)}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Verify
                        </Button>

                      </div>
                    </div>
                  ))}

                  <Button 
                    onClick={() => setCurrentStep('inspect')}
                    className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                    disabled={items.length === 0}
                  >
                    Continue to Enhanced Inspection ({items.length} items)
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {currentStep === 'inspect' && (
            <div className="space-y-6">
              {/* Quality Control Header */}
              <Card>

              </Card>

              {items.map((item) => (
                <Card key={item.id} className="border-l-4 border-l-blue-500">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <PackageCheck className="w-5 h-5" />
                        {item.name}
                      </span>
                      <Badge variant="outline">
                        Step {items.indexOf(item) + 1} of {items.length}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Physical Condition Assessment */}
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-muted-foreground">Physical Condition</label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['new', 'used', 'damaged', 'defective'] as const).map((condition) => (
                            <Button
                              key={condition}
                              variant={item.condition === condition ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => handleItemConditionUpdate(item.id, condition)}
                              className="h-12 flex flex-col gap-1"
                            >
                              <span className="capitalize">{condition}</span>
                              <span className="text-xs opacity-70">
                                {condition === 'new' ? '100%' : 
                                 condition === 'used' ? '80%' : 
                                 condition === 'damaged' ? '40%' : '0%'}
                              </span>
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Functional Testing */}
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-muted-foreground">Functional Status</label>
                        <div className="space-y-2">
                          {(['fully-functional', 'partially-functional', 'non-functional'] as const).map((functional) => (
                            <Button
                              key={functional}
                              variant={item.functional === functional ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => handleItemFunctionalUpdate(item.id, functional)}
                              className="w-full justify-start h-10"
                            >
                              <CheckCircle className={`w-4 h-4 mr-2 ${
                                functional === 'fully-functional' ? 'text-green-500' :
                                functional === 'partially-functional' ? 'text-yellow-500' : 'text-red-500'
                              }`} />
                              <span className="capitalize">{functional.replace('-', ' ')}</span>
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Disposition Decision */}
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-muted-foreground">Final Disposition</label>
                        <div className="space-y-2">
                          {(['return-inventory', 'refurbish', 'liquidate', 'dispose'] as const).map((action) => (
                            <Button
                              key={action}
                              variant={item.action === action ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => handleItemActionUpdate(item.id, action)}
                              className="w-full justify-start h-10"
                            >
                              <span className="capitalize">{action.replace('-', ' ')}</span>
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Quality Score Display */}
                    {item.functional !== 'pending' && (
                      <div className="border rounded-lg p-4 bg-gradient-to-r from-blue-50 to-indigo-50">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">Quality Score</h4>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${
                              (item.qualityScore ?? 75) >= 80 ? 'bg-transparent dark:bg-green-950/200' :
                              (item.qualityScore ?? 75) >= 60 ? 'bg-transparent dark:bg-yellow-950/200' : 'bg-transparent dark:bg-red-950/200'
                            }`} />
                            <span className="font-bold text-lg">{item.qualityScore || 75}</span>
                            <span className="text-muted-foreground">/100</span>
                          </div>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-500 ${
                              (item.qualityScore || 75) >= 80 ? 'bg-transparent dark:bg-green-950/200' :
                              (item.qualityScore || 75) >= 60 ? 'bg-transparent dark:bg-yellow-950/200' : 'bg-transparent dark:bg-red-950/200'
                            }`}
                            style={{ width: `${item.qualityScore || 75}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Photo Documentation */}


                    {/* Enhanced Notes Section */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-muted-foreground">Detailed Inspection Notes</label>
                      <Textarea
                        placeholder="Document specific observations, defects, missing components, or special handling requirements..."
                        value={item.notes || ''}
                        onChange={(e) => handleItemNotesUpdate(item.id, e.target.value)}
                        rows={4}
                        className="resize-none"
                      />
                      
                      {/* Quick Note Templates */}
                      <div className="flex flex-wrap gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleQuickNoteTemplate(item.id, 'Minor cosmetic wear.')}
                        >
                          Minor wear
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleQuickNoteTemplate(item.id, 'Missing accessories.')}
                        >
                          Missing accessories
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleQuickNoteTemplate(item.id, 'Requires testing.')}
                        >
                          Needs testing
                        </Button>
                      </div>
                    </div>

                    {/* Item Status Summary */}
                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="flex gap-2">
                        <Badge className={getConditionBadgeColor(item.condition)}>
                          {item.condition}
                        </Badge>
                        <Badge className={getActionBadgeColor(item.action)}>
                          {item.action.replace('-', ' ')}
                        </Badge>
                        {item.requiresApproval && !item.approvalStatus && (
                          <Badge variant="outline" className="border-orange-200 dark:border-orange-800 text-orange-700">
                            Requires Approval
                          </Badge>
                        )}
                        {item.approvalStatus === 'approved' && (
                          <Badge variant="outline" className="border-green-200 dark:border-green-800 text-green-700">
                            Approved
                          </Badge>
                        )}
                        {item.approvalStatus === 'rejected' && (
                          <Badge variant="outline" className="border-red-200 dark:border-red-800 text-red-700">
                            Rejected
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>Serial: {item.serialNumber}</p>
                        <p>Est. Value: ${item.estimatedValue}</p>
                        {item.requiresApproval && currentRole !== 'fulfillment-staff' && !item.approvalStatus && (
                          <div className="flex gap-1 mt-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="h-6 px-2 text-xs border-green-200 dark:border-green-800 text-green-700 hover:bg-green-50 dark:hover:bg-green-950/20 dark:bg-green-950/20"
                              onClick={() => handleItemApproval(item.id, true, 'Manager Override')}
                            >
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="h-6 px-2 text-xs border-red-200 dark:border-red-800 text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20"
                              onClick={() => handleItemApproval(item.id, false, 'Manager Override')}
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Batch Actions */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      onClick={handleCompleteInspection}
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:opacity-90"
                      disabled={isLoading}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {isLoading ? 'Processing...' : `Complete All Inspections (${items.length})`}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {currentStep === 'complete' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Processing Complete
                </CardTitle>
                <CardDescription>
                  Comprehensive cancellation processing completed with full documentation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Processing Summary */}
                  <div className="p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <h3 className="font-medium text-green-900 mb-3">Processing Summary</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-green-700">Items Processed:</span>
                        <p className="font-medium">{items.length} items</p>
                      </div>
                      <div>
                        <span className="text-green-700">Return to Inventory:</span>
                        <p className="font-medium">{items.filter(i => i.action === 'return-inventory').length} items</p>
                      </div>
                      <div>
                        <span className="text-green-700">Require Refurbishment:</span>
                        <p className="font-medium">{items.filter(i => i.action === 'refurbish').length} items</p>
                      </div>
                      <div>
                        <span className="text-green-700">Processing Time:</span>
                        <p className="font-medium">{Math.floor(Math.random() * 5) + 8} min {Math.floor(Math.random() * 60)} sec</p>
                      </div>
                    </div>
                  </div>

                  {/* Quality Metrics */}
                  <div className="p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h3 className="font-medium text-blue-900 mb-3">Quality Metrics</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-blue-700">Avg Quality Score:</span>
                        <p className="font-medium">
                          {Math.round(items.reduce((sum, item) => sum + (item.qualityScore || 75), 0) / items.length)}%
                        </p>
                      </div>
                      <div>
                        <span className="text-blue-700">Photos Captured:</span>
                        <p className="font-medium">{items.length * 3} photos</p>
                      </div>
                      <div>
                        <span className="text-blue-700">Exceptions Handled:</span>
                        <p className="font-medium">{Math.floor(Math.random() * 3)} issues</p>
                      </div>
                      <div>
                        <span className="text-blue-700">Compliance Score:</span>
                        <p className="font-medium">98%</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Item Results */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Processed Items</h4>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={generateProcessingReport}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                  </div>
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                      <div className="flex items-center gap-3">
                        <Package className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.sku} • ${item.estimatedValue}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${
                            (item.qualityScore || 75) >= 80 ? 'bg-transparent dark:bg-green-950/200' :
                            (item.qualityScore || 75) >= 60 ? 'bg-transparent dark:bg-yellow-950/200' : 'bg-transparent dark:bg-red-950/200'
                          }`} />
                          <span className="text-sm font-medium">{item.qualityScore || 75}%</span>
                        </div>
                        <Badge className={getConditionBadgeColor(item.condition)}>
                          {item.condition}
                        </Badge>
                        <Badge className={getActionBadgeColor(item.action)}>
                          {item.action.replace('-', ' ')}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={handleStartNewCancellation}
                    className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Process Another Cancellation
                  </Button>
                  <Button 
                    variant="outline" 
                    className="sm:w-auto"
                    onClick={generateProcessingReport}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button variant="outline" onClick={onBack}>
                    Return to Order Management
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
