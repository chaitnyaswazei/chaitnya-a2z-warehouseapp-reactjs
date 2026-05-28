import { useState, useEffect } from "react";
import {
  Package,
  Scan,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  X,
  RotateCcw,
  Camera,
  MapPin,
  Database,
  ArrowRight,
  Eye,
  PackageCheck,
  Trash2,
  FileText,
  ArrowLeft,
  ChevronRight,
  Clock,
  CheckSquare,
  Shield,
  Truck,
  Info,
  DollarSign,
  CreditCard,
  Mail
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";
import { Checkbox } from "../ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface ReplacementProduct {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  stockAvailable?: number;
  isAvailable?: boolean;
}

interface ProductItem {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  quantity: number;
  expectedCondition: string;
  scanned?: boolean;
  present?: boolean;
  functionalityTest?: "pass" | "fail" | "";
  cosmeticCondition?: "excellent" | "good" | "fair" | "poor" | "";
  conditionAssessment?: "restock" | "damaged" | "";
  notes?: string;
  photoUploaded?: boolean;
  warrantyStatus?: "active" | "expired" | "not-applicable";
  warrantyExpiry?: string;
  warrantyProvider?: string;
  returnToSupplier?: boolean;
  disposalConfirmed?: boolean;
  processingType?: "refund" | "exchange" | "";
  originalPrice?: number;
  replacementProduct?: ReplacementProduct;
}

type FlowStep = 
  | "scan-inspect"
  | "inventory-update" 
  | "completion";

type ConditionType = "restock" | "damaged" | "";
type ExceptionType = "unauthorized" | "mismatch" | "missing-parts" | "" | null;

interface ReturnHandlingPageProps {
  returnOrder: {
    id: string;
    merchantSource: string;
    itemsReturned: string;
    returnStatus: string;
    returnDate: string;
    location: string;
    assignedTo?: string;
    priority?: string;
  } | null;
  onBack?: () => void;
  onNavigateToCreateOrder?: () => void;
}

export function ReturnHandlingPage({ returnOrder, onBack, onNavigateToCreateOrder }: ReturnHandlingPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Redirect if no return order data
  if (!returnOrder) {
    return null;
  }

  // Tracking mode state - for demo purposes
  const [isTrackingMode, setIsTrackingMode] = useState(true);
  const [trackingProgress, setTrackingProgress] = useState(0);
  const [currentTrackingStatus, setCurrentTrackingStatus] = useState<'in-transit' | 'out-for-delivery' | 'arrived'>('in-transit');

  // Step management
  const [currentStep, setCurrentStep] = useState<FlowStep>("scan-inspect");
  
  // Mock product data for the return order
  const [products, setProducts] = useState<ProductItem[]>([
    {
      id: "prod-1",
      name: "Clover Mini POS Terminal",
      sku: "CLV-MINI-001",
      barcode: "CLV123456789",
      quantity: 1,
      expectedCondition: "Like New",
      scanned: false,
      present: false,
      functionalityTest: "",
      cosmeticCondition: "",
      conditionAssessment: "",
      notes: "",
      photoUploaded: false,
      warrantyStatus: "active",
      warrantyExpiry: "2025-12-31",
      warrantyProvider: "Clover Inc.",
      returnToSupplier: false
    },
    {
      id: "prod-2",
      name: "Receipt Printer TP-80",
      sku: "TP-80-BLK",
      barcode: "TP80987654321",
      quantity: 1,
      expectedCondition: "Good",
      scanned: false,
      present: false,
      functionalityTest: "",
      cosmeticCondition: "",
      conditionAssessment: "",
      notes: "",
      photoUploaded: false,
      warrantyStatus: "expired",
      warrantyExpiry: "2024-08-15",
      warrantyProvider: "Epson",
      returnToSupplier: false
    },
    {
      id: "prod-3",
      name: "Cash Drawer Standard",
      sku: "CD-STD-16",
      barcode: "CD16112233445",
      quantity: 1,
      expectedCondition: "Good",
      scanned: false,
      present: false,
      functionalityTest: "",
      cosmeticCondition: "",
      conditionAssessment: "",
      notes: "",
      photoUploaded: false,
      warrantyStatus: "active",
      warrantyExpiry: "2026-03-20",
      warrantyProvider: "APG Cash Drawer",
      returnToSupplier: false
    }
  ]);
  
  // Mock data for different return orders
  useEffect(() => {
    if (returnOrder?.id === "RET-2025-001") {
      // RET-2025-001: 2 exchanges (1 available, 1 unavailable) + 1 refund
      setProducts([
        {
          id: "prod-1",
          name: "A2Z POS Terminal",
          sku: "POS-TERM-001",
          barcode: "POS001789",
          quantity: 2,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "active",
          warrantyExpiry: "2025-12-31",
          warrantyProvider: "A2Z Inc.",
          returnToSupplier: false,
          processingType: "exchange",
          originalPrice: 699.99,
          replacementProduct: {
            id: "PROD-NEW-001",
            name: "A2Z POS Terminal Pro (Upgraded)",
            sku: "POS-TERM-PRO-002",
            quantity: 2,
            price: 899.99,
            stockAvailable: 5,
            isAvailable: true
          }
        },
        {
          id: "prod-2",
          name: "Card Reader CR-200",
          sku: "CRD-CR200-007",
          barcode: "CRD200456",
          quantity: 1,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "active",
          warrantyExpiry: "2026-03-20",
          warrantyProvider: "CardTech",
          returnToSupplier: false,
          processingType: "refund",
          originalPrice: 450.00
        },
        {
          id: "prod-3",
          name: "Receipt Printer TP-80",
          sku: "TP-80-BLK",
          barcode: "TP80987654321",
          quantity: 1,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "expired",
          warrantyExpiry: "2024-08-15",
          warrantyProvider: "Epson",
          returnToSupplier: false,
          processingType: "exchange",
          originalPrice: 199.99,
          replacementProduct: {
            id: "PROD-NEW-002",
            name: "Receipt Printer TP-100 (Upgraded)",
            sku: "TP-100-BLK",
            quantity: 1,
            price: 249.99,
            stockAvailable: 0,
            isAvailable: false
          }
        }
      ]);
    } else if (returnOrder?.id === "RET-2025-003") {
      // RET-2025-003: 2 exchanges (both available) + 1 refund
      setProducts([
        {
          id: "prod-1",
          name: "A2Z POS Terminal",
          sku: "POS-TERM-001",
          barcode: "POS001789",
          quantity: 2,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "active",
          warrantyExpiry: "2025-12-31",
          warrantyProvider: "A2Z Inc.",
          returnToSupplier: false,
          processingType: "exchange",
          originalPrice: 699.99,
          replacementProduct: {
            id: "PROD-NEW-001",
            name: "A2Z POS Terminal Pro (Upgraded)",
            sku: "POS-TERM-PRO-002",
            quantity: 2,
            price: 899.99,
            stockAvailable: 5,
            isAvailable: true
          }
        },
        {
          id: "prod-2",
          name: "Card Reader CR-200",
          sku: "CRD-CR200-007",
          barcode: "CRD200456",
          quantity: 1,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "active",
          warrantyExpiry: "2026-03-20",
          warrantyProvider: "CardTech",
          returnToSupplier: false,
          processingType: "refund",
          originalPrice: 450.00
        },
        {
          id: "prod-3",
          name: "Receipt Printer TP-80",
          sku: "TP-80-BLK",
          barcode: "TP80987654321",
          quantity: 1,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "expired",
          warrantyExpiry: "2024-08-15",
          warrantyProvider: "Epson",
          returnToSupplier: false,
          processingType: "exchange",
          originalPrice: 199.99,
          replacementProduct: {
            id: "PROD-NEW-003",
            name: "Thermal Printer RP-200 Pro",
            sku: "RP-200-PRO",
            quantity: 1,
            price: 279.99,
            stockAvailable: 12,
            isAvailable: true
          }
        }
      ]);
    } else if (returnOrder?.id === "RET-2025-002") {
      // RET-2025-002: Refund only (no exchanges)
      setProducts([
        {
          id: "prod-1",
          name: "Barcode Scanner BS-100",
          sku: "BS-100-USB",
          barcode: "BS100123456",
          quantity: 1,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "active",
          warrantyExpiry: "2025-06-30",
          warrantyProvider: "Honeywell",
          returnToSupplier: false,
          processingType: "refund",
          originalPrice: 189.99
        },
        {
          id: "prod-2",
          name: "Receipt Printer TP-80",
          sku: "TP-80-BLK",
          barcode: "TP80987654",
          quantity: 2,
          expectedCondition: "Good",
          scanned: false,
          present: false,
          functionalityTest: "",
          cosmeticCondition: "",
          conditionAssessment: "",
          notes: "",
          photoUploaded: false,
          warrantyStatus: "expired",
          warrantyExpiry: "2024-11-15",
          warrantyProvider: "Epson",
          returnToSupplier: false,
          processingType: "refund",
          originalPrice: 199.99
        }
      ]);
    }
  }, [returnOrder?.id]);

  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [restockConfirmProductId, setRestockConfirmProductId] = useState<string | null>(null);
  const [damagedConfirmProductId, setDamagedConfirmProductId] = useState<string | null>(null);
  const [showRefundDialog, setShowRefundDialog] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [showScanNewItemDialog, setShowScanNewItemDialog] = useState(false);
  const [newItemBarcode, setNewItemBarcode] = useState("");
  const [newItemName, setNewItemName] = useState("");
  const [newItemSku, setNewItemSku] = useState("");
  
  // Auto-scan state
  const [isAutoScanning, setIsAutoScanning] = useState(false);

  // Timer state
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Helper function to calculate correct financial amounts
  const calculateFinancials = () => {
    // Regular refunds
    const totalRefund = products.filter(p => p.processingType === "refund").reduce((sum, p) => sum + ((p.originalPrice || 0) * p.quantity), 0);
    // Unavailable exchanges converted to refunds
    const unavailableExchangeRefunds = products.filter(p => p.processingType === "exchange" && !p.replacementProduct?.isAvailable).reduce((sum, p) => sum + ((p.originalPrice || 0) * p.quantity), 0);
    // Only AVAILABLE exchanges
    const netExchange = products.filter(p => p.processingType === "exchange" && p.replacementProduct?.isAvailable).reduce((sum, p) => {
      const returnValue = (p.originalPrice || 0) * p.quantity;
      const exchangeValue = p.replacementProduct ? p.replacementProduct.price * p.replacementProduct.quantity : 0;
      return sum + (exchangeValue - returnValue);
    }, 0);
    const netAmount = netExchange - (totalRefund + unavailableExchangeRefunds);

    return {
      totalRefund,
      unavailableExchangeRefunds,
      netExchange,
      netAmount,
      totalRefundAmount: totalRefund + unavailableExchangeRefunds
    };
  };
  
  // Step 1: Scan & Verify Box
  const [scannedBoxBarcode, setScannedBoxBarcode] = useState("");
  const [verificationStatus, setVerificationStatus] = useState<"pending" | "verified" | "failed">("pending");
  const [exceptionType, setExceptionType] = useState<ExceptionType>(null);
  
  // Step 3: Overall Assessment
  const [overallNotes, setOverallNotes] = useState("");
  const [overallPhotoUploaded, setOverallPhotoUploaded] = useState(false);
  
  // Step 4: Routing Decision
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [approvalStatus, setApprovalStatus] = useState<"pending" | "approved" | "rejected">("pending");
  
  // Step 2: Inventory Update
  const [inventoryUpdated, setInventoryUpdated] = useState(false);
  const [erpSynced, setErpSynced] = useState(false);

  const steps = [
    { id: "scan-inspect", label: "Scan & Inspect", icon: PackageCheck },
    { id: "inventory-update", label: "Update Systems", icon: Database },
    { id: "completion", label: "Complete", icon: CheckCircle }
  ];

  // Auto-start timer when component mounts
  useEffect(() => {
    setIsTimerRunning(true);
  }, []);

  // Tracking simulation effect - simulate package delivery
  useEffect(() => {
    if (isTrackingMode) {
      const interval = setInterval(() => {
        setTrackingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2; // Increase by 2% every interval
        });
      }, 300); // Update every 300ms for smooth animation

      // Update tracking status based on progress
      if (trackingProgress > 30 && currentTrackingStatus === 'in-transit') {
        setCurrentTrackingStatus('out-for-delivery');
      } else if (trackingProgress >= 100 && currentTrackingStatus === 'out-for-delivery') {
        setCurrentTrackingStatus('arrived');
        // Auto-transition to processing mode after arrival
        setTimeout(() => {
          setIsTrackingMode(false);
          toast.success("Return package arrived at warehouse", {
            description: "Starting return processing workflow"
          });
        }, 2000);
      }

      return () => clearInterval(interval);
    }
  }, [isTrackingMode, trackingProgress, currentTrackingStatus]);

  // Timer for tracking work time
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentStepIndex = () => steps.findIndex(s => s.id === currentStep);
  const progress = ((getCurrentStepIndex() + 1) / steps.length) * 100;

  // Handlers
  const handleScanVerify = () => {
    if (!scannedBoxBarcode) {
      toast.error("Please scan or enter the return box barcode");
      return;
    }

    // Simulate verification - check if box barcode matches return order
    const isValid = scannedBoxBarcode.includes(returnOrder?.id.split('-')[2] || "");
    
    if (isValid) {
      setVerificationStatus("verified");
      toast.success("Return box verified successfully", {
        description: "Box matches return order."
      });
    } else {
      setVerificationStatus("failed");
      setExceptionType("mismatch");
      toast.error("Verification failed", {
        description: "Box barcode does not match return order. Exception created."
      });
    }
  };

  const handleExceptionResolution = (action: "override" | "reject") => {
    if (action === "override") {
      toast.success("Manager override applied", {
        description: "Return accepted with exception noted"
      });
      setVerificationStatus("verified");
    } else {
      toast.error("Return rejected");
      if (onBack) onBack();
    }
  };

  // Product Inspection Handlers
  const handleProductScan = (productId: string, barcode: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (barcode === product.barcode) {
      setProducts(products.map(p => 
        p.id === productId ? { ...p, scanned: true, present: true } : p
      ));
      toast.success("Product scanned successfully", {
        description: `${product.name} verified`
      });
    } else {
      toast.error("Barcode mismatch", {
        description: "Scanned barcode doesn't match expected product"
      });
    }
  };

  const handleProductInspection = (
    productId: string, 
    updates: Partial<ProductItem>
  ) => {
    setProducts(products.map(p => 
      p.id === productId ? { ...p, ...updates } : p
    ));
  };

  const handleAutoScan = () => {
    if (isAutoScanning) return;
    
    setIsAutoScanning(true);
    const unscannedProducts = products.filter(p => !p.scanned);
    
    if (unscannedProducts.length === 0) {
      toast.info("All items already scanned");
      setIsAutoScanning(false);
      return;
    }

    let currentIndex = 0;
    
    const scanNextItem = () => {
      if (currentIndex < unscannedProducts.length) {
        const product = unscannedProducts[currentIndex];
        
        setProducts(prevProducts => 
          prevProducts.map(p => 
            p.id === product.id ? { ...p, scanned: true, present: true } : p
          )
        );
        
        toast.success(`Scanned: ${product.name}`, {
          description: `${product.sku} verified`
        });
        
        currentIndex++;
        
        if (currentIndex < unscannedProducts.length) {
          setTimeout(scanNextItem, 800); // 800ms delay between scans
        } else {
          setIsAutoScanning(false);
          toast.success("All items scanned successfully", {
            description: `${unscannedProducts.length} products verified`
          });
        }
      } else {
        setIsAutoScanning(false);
      }
    };
    
    scanNextItem();
  };

  const handleProductInspectionComplete = () => {
    // Check if all products have been inspected
    const allProductsInspected = products.every(p =>
      p.present === false || (p.conditionAssessment && p.functionalityTest && p.cosmeticCondition)
    );

    if (!allProductsInspected) {
      toast.error("Please complete inspection for all present products");
      return;
    }

    // Generate exchange orders for products with processingType === "exchange"
    const exchangeProducts = products.filter(p => p.processingType === "exchange" && p.replacementProduct);

    if (exchangeProducts.length > 0) {
      // Separate available and unavailable items
      const availableItems = exchangeProducts.filter(p => p.replacementProduct?.isAvailable);
      const unavailableItems = exchangeProducts.filter(p => !p.replacementProduct?.isAvailable);

      // Create exchange order
      const exchangeOrderId = returnOrder?.id || "RET-2025-001";

      const exchangeOrder = {
        id: exchangeOrderId,
        linkedReturnOrderId: returnOrder?.id,
        merchantName: returnOrder?.merchantSource,
        items: exchangeProducts.reduce((sum, p) => sum + (p.replacementProduct?.quantity || 0), 0),
        priority: unavailableItems.length > 0 ? "medium" : "high",
        status: unavailableItems.length > 0 ? "pending" : "pending",
        assignedTo: unavailableItems.length > 0 ? "Awaiting Stock" : "Auto-Generated",
        assignedBy: "Return System",
        assignedAt: new Date().toISOString(),
        dueDate: new Date(Date.now() + (unavailableItems.length > 0 ? 7 : 2) * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
          month: "2-digit",
          day: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
        location: "Fulfillment Zone A",
        type: "exchange-replacement",
        hasBackorder: unavailableItems.length > 0,
        exchangeItems: exchangeProducts.map(p => ({
          originalProductId: p.id,
          originalProductName: p.name,
          originalProductSKU: p.sku,
          originalQuantity: p.quantity,
          replacementProductId: p.replacementProduct?.id,
          replacementProductName: p.replacementProduct?.name,
          replacementProductSKU: p.replacementProduct?.sku,
          replacementQuantity: p.replacementProduct?.quantity,
          replacementPrice: p.replacementProduct?.price,
          isAvailable: p.replacementProduct?.isAvailable || false,
          stockAvailable: p.replacementProduct?.stockAvailable || 0,
        })),
      };

      // Store exchange order in localStorage for now (in real app, this would be API call)
      const existingOrders = JSON.parse(localStorage.getItem("exchangeOrders") || "[]");
      existingOrders.push(exchangeOrder);
      localStorage.setItem("exchangeOrders", JSON.stringify(existingOrders));

      // Show appropriate toast messages
      if (unavailableItems.length > 0) {
        toast.warning("Exchange order created with backorder", {
          description: `Order ${exchangeOrderId} - ${unavailableItems.length} item(s) out of stock`,
        });
      } else {
        toast.success("Exchange order generated", {
          description: `Order ${exchangeOrderId} created for ${exchangeProducts.length} product(s)`,
        });
      }
    }

    toast.success("Product inspection completed", {
      description: "Proceeding to system updates"
    });
    setCurrentStep("inventory-update");
  };



  const handleInventoryUpdate = () => {
    setInventoryUpdated(true);
    toast.info("Updating inventory...");

    // Process inventory updates for returned items
    const restockItems = products.filter(p => p.conditionAssessment === "restock");
    const damagedItems = products.filter(p => p.conditionAssessment === "damaged");
    const exchangeItems = products.filter(p => p.processingType === "exchange");
    const refundItems = products.filter(p => p.processingType === "refund");

    // Simulate inventory updates
    setTimeout(() => {
      // Restock items - add back to inventory
      if (restockItems.length > 0) {
        toast.success(`${restockItems.length} item(s) restocked to inventory`, {
          description: "Available for future orders"
        });
      }

      // Damaged items - mark for disposal or repair
      if (damagedItems.length > 0) {
        toast.info(`${damagedItems.length} damaged item(s) marked`, {
          description: "Routed to damage assessment"
        });
      }

      // Exchange items - reserve replacement products
      if (exchangeItems.length > 0) {
        const totalReplacements = exchangeItems.reduce((sum, p) => sum + (p.replacementProduct?.quantity || 0), 0);
        toast.success(`${totalReplacements} replacement item(s) reserved`, {
          description: "Allocated for exchange order fulfillment"
        });
      }

      // Refund items - update refund tracking
      if (refundItems.length > 0) {
        const totalRefundItems = refundItems.reduce((sum, p) => sum + p.quantity, 0);
        toast.info(`${totalRefundItems} item(s) processed for refund`, {
          description: "Refund transaction recorded"
        });
      }

      setErpSynced(true);
      toast.success("Systems updated successfully", {
        description: "Inventory and ERP synchronized"
      });
      setTimeout(() => setCurrentStep("completion"), 1000);
    }, 1500);
  };

  const handleComplete = () => {
    toast.success("Return handling complete!", {
      description: `${returnOrder?.id} processed successfully`
    });
    if (onBack) onBack();
  };

  const handleCheckboxToggle = (productId: string) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  const handleAddNewItem = () => {
    if (!newItemBarcode || !newItemName || !newItemSku) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Check if barcode already exists
    const existingProduct = products.find(p => p.barcode === newItemBarcode);
    if (existingProduct) {
      toast.error("Item already exists in the list", {
        description: `${existingProduct.name} (${existingProduct.sku})`
      });
      return;
    }

    // Create new product
    const newProduct: ProductItem = {
      id: `prod-new-${Date.now()}`,
      name: newItemName,
      sku: newItemSku,
      barcode: newItemBarcode,
      quantity: 1,
      expectedCondition: "Good",
      scanned: true,
      present: true,
      functionalityTest: "",
      cosmeticCondition: "",
      conditionAssessment: "",
      notes: "",
      photoUploaded: false,
      warrantyStatus: "not-applicable",
      warrantyExpiry: "N/A",
      warrantyProvider: "N/A",
      returnToSupplier: false
    };

    setProducts([...products, newProduct]);
    setCheckedItems(prev => new Set([...prev, newProduct.id]));
    
    toast.success("Item added successfully", {
      description: `${newItemName} has been added to the return list`
    });

    // Reset form and close dialog
    setNewItemBarcode("");
    setNewItemName("");
    setNewItemSku("");
    setShowScanNewItemDialog(false);
  };



  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto space-y-6">
        {/* Tracking Mode View */}
        {isTrackingMode ? (
          <>
            {/* Tracking Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <Truck className="w-6 h-6 text-blue-600" />
                    <h1 className="text-2xl font-medium text-foreground">Track Return Shipment</h1>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Return order {returnOrder?.id} - {returnOrder?.merchantSource}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => onBack && onBack()}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Orders
              </Button>
            </div>

            {/* Tracking Information Card */}
            <Card>
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-blue-900">Shipment Tracking</CardTitle>
                    <CardDescription className="text-blue-700">
                      Monitor return package in real-time
                    </CardDescription>
                  </div>
                  <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-300 px-4 py-2 text-base">
                    {currentTrackingStatus === 'in-transit' && 'In Transit'}
                    {currentTrackingStatus === 'out-for-delivery' && 'Out for Delivery'}
                    {currentTrackingStatus === 'arrived' && 'Arrived at Warehouse'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Tracking Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-muted-foreground">Tracking Number</Label>
                      <p className="font-mono text-lg font-medium text-foreground mt-1">
                        RET-{returnOrder?.id.split('-')[2]}-TRK{Math.floor(Math.random() * 1000000)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Carrier</Label>
                      <p className="text-foreground mt-1">FedEx Ground</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Service Type</Label>
                      <p className="text-foreground mt-1">Return Shipping</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-muted-foreground">Expected Arrival</Label>
                      <p className="text-foreground mt-1">
                        {currentTrackingStatus === 'arrived' ? 'Delivered' : 'Today, 3:00 PM'}
                      </p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Ship From</Label>
                      <p className="text-foreground mt-1">{returnOrder?.merchantSource}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Ship To</Label>
                      <p className="text-foreground mt-1">A2Z POS Warehouse - {returnOrder?.location}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Tracking Progress */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-muted-foreground">Delivery Progress</Label>
                    <span className="text-sm font-medium text-foreground">{trackingProgress}%</span>
                  </div>
                  <Progress value={trackingProgress} className="h-3" />
                </div>

                <Separator />

                {/* Tracking Timeline */}
                <div className="space-y-4">
                  <Label className="text-muted-foreground">Tracking History</Label>
                  <div className="space-y-3">
                    {/* Arrived */}
                    {trackingProgress >= 100 && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 rounded-full bg-transparent dark:bg-green-950/200"></div>
                          <div className="w-0.5 h-full bg-green-300"></div>
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-green-900">Arrived at Warehouse</p>
                            <p className="text-sm text-muted-foreground">{new Date().toLocaleTimeString()}</p>
                          </div>
                          <p className="text-sm text-green-700 mt-1">
                            Package delivered to A2Z POS Warehouse - {returnOrder?.location}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Out for Delivery */}
                    {trackingProgress > 30 && (
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${trackingProgress >= 100 ? 'bg-transparent dark:bg-green-950/200' : 'bg-transparent dark:bg-blue-950/200'}`}></div>
                          <div className={`w-0.5 h-full ${trackingProgress >= 100 ? 'bg-green-300' : 'bg-blue-300'}`}></div>
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-foreground">Out for Delivery</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(Date.now() - 3600000).toLocaleTimeString()}
                            </p>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Package is on delivery vehicle and will arrive soon
                          </p>
                        </div>
                      </div>
                    )}

                    {/* In Transit */}
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${trackingProgress > 30 ? 'bg-transparent dark:bg-blue-950/200' : 'bg-transparent dark:bg-blue-950/200 animate-pulse'}`}></div>
                        <div className={`w-0.5 h-full ${trackingProgress > 30 ? 'bg-blue-300' : 'bg-gray-300'}`}></div>
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-foreground">In Transit</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(Date.now() - 7200000).toLocaleTimeString()}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Package departed from origin facility
                        </p>
                      </div>
                    </div>

                    {/* Picked Up */}
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-transparent dark:bg-blue-950/200"></div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-foreground">Picked Up</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(Date.now() - 14400000).toLocaleTimeString()}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Package picked up from {returnOrder?.merchantSource}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Package Contents Preview */}
                <Separator />
                <div className="space-y-3">
                  <Label className="text-muted-foreground">Package Contents</Label>
                  <div className="bg-muted rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Expected Items:</span>
                      <span className="font-medium text-foreground">{products.length} products</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Return Reason:</span>
                      <span className="font-medium text-foreground">Merchant Return</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Return Status:</span>
                      <Badge variant="outline" className="bg-transparent dark:bg-orange-950/20 text-orange-700 border-orange-200 dark:border-orange-800">
                        {returnOrder?.returnStatus}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Quick Action - Skip to Processing */}
                {trackingProgress < 100 && (
                  <div className="pt-4">
                    <Button
                      onClick={() => {
                        setIsTrackingMode(false);
                        toast.info("Skipped to processing mode", {
                          description: "Starting return handling workflow"
                        });
                      }}
                      variant="outline"
                      className="w-full"
                    >
                      <ChevronRight className="w-4 h-4 mr-2" />
                      Skip to Processing (Demo)
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Info Alert */}
            <div className="flex items-start gap-2 p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800 dark:text-blue-400">
                <p className="font-medium">Demo Mode Active</p>
                <p className="mt-1">
                  This tracking simulation will automatically transition to the return processing workflow once the package "arrives" at the warehouse. 
                  The complete return handling flow will begin after delivery.
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Processing Mode Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <RotateCcw className="w-6 h-6 text-orange-600" />
                    <h1 className="text-2xl font-medium text-foreground">Return Workflow</h1>
                    <div className="flex items-center gap-2 px-3 py-1 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-lg font-mono font-bold text-blue-900">
                        {formatTime(elapsedTime)}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Processing return order {returnOrder?.id} - {returnOrder?.merchantSource}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => onBack && onBack()}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Orders
              </Button>
            </div>



        {/* Step Content */}
        <div className="space-y-6">
          {/* Step 1: Scan & Inspect Products */}
          {currentStep === "scan-inspect" && (
            <Card>
              <CardHeader className="bg-transparent dark:bg-indigo-950/20 border-b border-indigo-200 dark:border-indigo-800">
                <div className="flex items-center gap-3">
                  <PackageCheck className="w-5 h-5 text-indigo-600" />
                  <div className="flex-1">
                    <CardTitle className="text-indigo-900">Step 1: Scan & Inspect Products</CardTitle>
                    <CardDescription className="text-indigo-700">
                      Verify return box and assess each product individually
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label>Return Order Details</Label>
                  <div className="mt-2 p-4 bg-muted rounded-lg border border-border space-y-2">
                    <p className="text-sm"><span className="font-medium">Order ID:</span> {returnOrder?.id}</p>
                    <p className="text-sm"><span className="font-medium">Merchant:</span> {returnOrder?.merchantSource}</p>
                    <p className="text-sm"><span className="font-medium">Items Expected:</span> {products.length} products</p>
                    <p className="text-sm"><span className="font-medium">Return Date:</span> {returnOrder?.returnDate}</p>
                    <p className="text-sm"><span className="font-medium">Location:</span> {returnOrder?.location}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="boxBarcode">Scan Return Box Barcode</Label>
                  <div className="flex gap-2">
                    <Input
                      id="boxBarcode"
                      placeholder="Scan the box barcode or type manually..."
                      value={scannedBoxBarcode}
                      onChange={(e) => setScannedBoxBarcode(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleScanVerify();
                        }
                      }}
                      className="flex-1"
                    />
                    <Button onClick={handleScanVerify} disabled={verificationStatus === "verified"}>
                      <Scan className="w-4 h-4 mr-2" />
                      Verify
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Expected format: RET-{returnOrder?.id.split('-')[2]}-BOX</p>
                </div>

                {verificationStatus === "verified" && (
                  <div className="space-y-4">
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-muted-foreground">Expected Items in the Box</Label>
                        <p className="text-xs text-muted-foreground mt-1">Check off items as verified or scan missing items</p>
                      </div>
                      <Button 
                        variant="outline" 
                        className="gap-2 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white border-0 hover:opacity-90"
                        onClick={() => {
                          const timestamp = Date.now();
                          const newProduct: ProductItem = {
                            id: `prod-new-${timestamp}`,
                            name: "New Scanned Item",
                            sku: `SKU-${timestamp}`,
                            barcode: `BAR${timestamp}`,
                            quantity: 1,
                            expectedCondition: "Good",
                            scanned: true,
                            present: true,
                            functionalityTest: "",
                            cosmeticCondition: "",
                            conditionAssessment: "",
                            notes: "",
                            photoUploaded: false,
                            warrantyStatus: "not-applicable",
                            warrantyExpiry: "N/A",
                            warrantyProvider: "N/A",
                            returnToSupplier: false
                          };

                          setProducts([...products, newProduct]);
                          setCheckedItems(prev => new Set([...prev, newProduct.id]));
                          
                          toast.success("New item added to list", {
                            description: `${newProduct.name} (${newProduct.sku})`
                          });
                        }}
                      >
                        <Package className="h-4 w-4" />
                        Scan New Item
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      {products.map((product, index) => (
                        <div 
                          key={product.id} 
                          className={`p-4 rounded-lg border-2 transition-all ${
                            selectedProductId === product.id 
                              ? 'border-primary bg-primary/5' 
                              : 'border-border bg-muted'
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Product Header */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1 flex items-start gap-3">
                                <Checkbox
                                  checked={checkedItems.has(product.id)}
                                  onCheckedChange={() => handleCheckboxToggle(product.id)}
                                  className="mt-1"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white text-xs font-bold">
                                      {index + 1}
                                    </span>
                                    <h4 className="font-medium text-foreground">{product.name}</h4>
                                    {/* Processing Type Badge */}
                                    {product.processingType && (
                                      <Badge className={`text-xs ${
                                        product.processingType === "refund"
                                          ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                                          : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                                      }`}>
                                        {product.processingType === "refund" ? "Refund" : "Exchange"}
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-muted-foreground mt-1">SKU: {product.sku}</p>

                                  {/* Exchange/Refund Details */}
                                  {product.processingType === "exchange" && product.replacementProduct && (
                                    <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded">
                                      <div className="text-xs space-y-1">
                                        <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                                          <RotateCcw className="w-3 h-3" />
                                          <span>Returning: {product.quantity}x @ ${product.originalPrice?.toFixed(2)} = ${((product.originalPrice || 0) * product.quantity).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-center text-blue-600 dark:text-blue-400">↓</div>
                                        <div className="space-y-1">
                                          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                                            <Package className="w-3 h-3" />
                                            <span>Replacement: {product.replacementProduct.quantity}x {product.replacementProduct.name} @ ${product.replacementProduct.price.toFixed(2)} = ${(product.replacementProduct.price * product.replacementProduct.quantity).toFixed(2)}</span>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            {product.replacementProduct.isAvailable ? (
                                              <Badge className="text-[10px] bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 border-green-300">
                                                <CheckCircle className="w-3 h-3 mr-1" />
                                                In Stock ({product.replacementProduct.stockAvailable} available)
                                              </Badge>
                                            ) : (
                                              <Badge className="text-[10px] bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400 border-red-300">
                                                <AlertCircle className="w-3 h-3 mr-1" />
                                                Out of Stock
                                              </Badge>
                                            )}
                                          </div>
                                        </div>
                                        {(() => {
                                          const priceDiff = (product.replacementProduct.price * product.replacementProduct.quantity) - ((product.originalPrice || 0) * product.quantity);
                                          return priceDiff !== 0 && (
                                            <div className={`text-xs font-semibold ${priceDiff > 0 ? 'text-yellow-700 dark:text-yellow-400' : 'text-green-700 dark:text-green-400'}`}>
                                              {priceDiff > 0 ? `Merchant owes: $${priceDiff.toFixed(2)}` : `Credit to merchant: $${Math.abs(priceDiff).toFixed(2)}`}
                                            </div>
                                          );
                                        })()}
                                      </div>
                                    </div>
                                  )}

                                  {product.processingType === "refund" && product.originalPrice && (
                                    <div className="mt-2 p-2 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded">
                                      <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
                                        <DollarSign className="w-3 h-3" />
                                        <span>Refund Amount: {product.quantity}x @ ${product.originalPrice.toFixed(2)} = <strong>${(product.originalPrice * product.quantity).toFixed(2)}</strong></span>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex gap-2 items-start">
                                {checkedItems.has(product.id) && product.conditionAssessment === "" && (
                                  <>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => setRestockConfirmProductId(product.id)}
                                      className="px-3"
                                    >
                                      <PackageCheck className="w-3 h-3 mr-1" />
                                      Restock
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => {
                                        setDamagedConfirmProductId(product.id);
                                      }}
                                      className="px-3"
                                    >
                                      Damaged
                                    </Button>
                                  </>
                                )}
                                {product.conditionAssessment === "restock" && (
                                  <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Restocked
                                  </Badge>
                                )}
                                {product.conditionAssessment === "damaged" && (
                                  <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800">
                                    <AlertTriangle className="w-3 h-3 mr-1" />
                                    Damaged
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Financial Summary for Exchange Orders */}
                    {products.some(p => p.processingType === "exchange" || p.processingType === "refund") && (
                      <Card className="border-2 border-purple-200 dark:border-purple-800/50 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <DollarSign className="w-5 h-5 text-purple-600" />
                            Financial Summary
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Refund Summary */}
                            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg border border-red-200 dark:border-red-800/30">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950 flex items-center justify-center">
                                  <DollarSign className="w-4 h-4 text-red-600" />
                                </div>
                                <h4 className="font-semibold text-sm">Items for Refund</h4>
                              </div>
                              <div className="space-y-1 text-xs">
                                {/* Regular Refunds */}
                                {products.filter(p => p.processingType === "refund").map(p => (
                                  <div key={p.id} className="flex justify-between">
                                    <span className="text-muted-foreground">{p.name}</span>
                                    <span className="font-medium">${((p.originalPrice || 0) * p.quantity).toFixed(2)}</span>
                                  </div>
                                ))}

                                {/* Unavailable Exchanges - Converted to Refund */}
                                {products.filter(p => p.processingType === "exchange" && !p.replacementProduct?.isAvailable).map(p => {
                                  const returnValue = (p.originalPrice || 0) * p.quantity;
                                  return (
                                    <div key={p.id} className="p-2 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded space-y-1">
                                      <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-1">
                                          <AlertCircle className="w-3 h-3 text-amber-600" />
                                          <span className="text-muted-foreground">{p.name}</span>
                                        </div>
                                        <span className="font-medium">${returnValue.toFixed(2)}</span>
                                      </div>
                                      {p.replacementProduct && (
                                        <div className="text-[10px] text-amber-600 dark:text-amber-500 pl-4">
                                          Replacement unavailable: {p.replacementProduct.name}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}

                                {products.filter(p => p.processingType === "refund").length === 0 &&
                                 products.filter(p => p.processingType === "exchange" && !p.replacementProduct?.isAvailable).length === 0 && (
                                  <p className="text-muted-foreground text-center py-2">No refund items</p>
                                )}
                              </div>
                              <Separator className="my-2" />
                              <div className="flex justify-between font-bold text-red-600">
                                <span>Total Refund:</span>
                                <span>
                                  {(() => {
                                    const { totalRefundAmount } = calculateFinancials();
                                    return `$${totalRefundAmount.toFixed(2)}`;
                                  })()}
                                </span>
                              </div>
                            </div>

                            {/* Exchange Summary */}
                            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg border border-blue-200 dark:border-blue-800/30">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                                  <RotateCcw className="w-4 h-4 text-blue-600" />
                                </div>
                                <h4 className="font-semibold text-sm">Items for Exchange</h4>
                              </div>
                              <div className="space-y-2 text-xs">
                                {/* Available Exchanges Only */}
                                {products.filter(p => p.processingType === "exchange" && p.replacementProduct?.isAvailable).map(p => {
                                  const returnValue = (p.originalPrice || 0) * p.quantity;
                                  const exchangeValue = p.replacementProduct ? p.replacementProduct.price * p.replacementProduct.quantity : 0;
                                  const diff = exchangeValue - returnValue;
                                  return (
                                    <div key={p.id} className="space-y-1">
                                      <div className="flex justify-between text-orange-600 dark:text-orange-400">
                                        <span>{p.name}</span>
                                        <span>-${returnValue.toFixed(2)}</span>
                                      </div>
                                      {p.replacementProduct && (
                                        <>
                                          <div className="flex justify-between items-center text-green-600 dark:text-green-400">
                                            <span className="text-xs">→ {p.replacementProduct.name}</span>
                                            <span>+${exchangeValue.toFixed(2)}</span>
                                          </div>
                                          <div className={`flex justify-between font-medium ${diff > 0 ? 'text-yellow-600' : 'text-green-600'}`}>
                                            <span>Difference:</span>
                                            <span>{diff > 0 ? '+' : ''}${diff.toFixed(2)}</span>
                                          </div>
                                        </>
                                      )}
                                      <Separator className="my-1" />
                                    </div>
                                  );
                                })}
                                {products.filter(p => p.processingType === "exchange" && p.replacementProduct?.isAvailable).length === 0 && (
                                  <p className="text-muted-foreground text-center py-2">No exchange items</p>
                                )}
                              </div>
                              <div className="flex justify-between font-bold text-blue-600">
                                <span>Net Exchange:</span>
                                <span>
                                  {(() => {
                                    const { netExchange } = calculateFinancials();
                                    return `${netExchange > 0 ? '+' : ''}$${netExchange.toFixed(2)}`;
                                  })()}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Grand Total */}
                          <Separator />
                          <div className="p-4 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-950/50 dark:to-blue-950/50 rounded-lg">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-sm text-muted-foreground">Net Amount</p>
                                <p className="text-xs text-muted-foreground">
                                  {(() => {
                                    const { netAmount } = calculateFinancials();
                                    return netAmount > 0 ? "Merchant Owes" : netAmount < 0 ? "We Owe Merchant" : "Even Exchange";
                                  })()}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className={`text-2xl font-bold ${(() => {
                                  const { netAmount } = calculateFinancials();
                                  return netAmount > 0 ? 'text-red-600' : netAmount < 0 ? 'text-green-600' : 'text-gray-600';
                                })()}`}>
                                  {(() => {
                                    const { netAmount } = calculateFinancials();
                                    return `${netAmount > 0 ? '+' : ''}$${Math.abs(netAmount).toFixed(2)}`;
                                  })()}
                                </p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    <Button
                      onClick={() => {
                        // Check if all checked products have been inspected
                        const allCheckedProductsInspected = products.every(p =>
                          !checkedItems.has(p.id) || (p.conditionAssessment != null)
                        );

                        if (!allCheckedProductsInspected) {
                          toast.error("Please complete inspection for all checked products");
                          return;
                        }

                        // Check if at least one item is checked
                        if (checkedItems.size === 0) {
                          toast.error("Please check at least one item to continue");
                          return;
                        }

                        const { netAmount } = calculateFinancials();

                        // If merchant owes us or even exchange, skip popup and proceed directly
                        if (netAmount >= 0) {
                          handleProductInspectionComplete();

                          if (netAmount > 0) {
                            toast.success("Inspection complete", {
                              description: `Merchant owes $${netAmount.toFixed(2)} - will be collected with order`
                            });
                          } else {
                            toast.success("Exchange confirmed", {
                              description: "Even exchange - no payment required"
                            });
                          }

                          // Check if there are available replacement items to create order
                          const availableReplacements = products.filter(p =>
                            p.processingType === "exchange" && p.replacementProduct?.isAvailable
                          );

                          if (availableReplacements.length > 0 && onNavigateToCreateOrder) {
                            // Prepare prefilled order data for CreateOrderPage
                            const prefilledOrderData = {
                              merchantName: returnOrder?.merchantSource || "",
                              merchantLocation: returnOrder?.location || "",
                              returnOrderId: returnOrder?.id || "",
                              merchantOwes: netAmount > 0 ? netAmount : 0,
                              items: availableReplacements.map(p => {
                                const originalPrice = (p.originalPrice || 0) * p.quantity;
                                const replacementPrice = (p.replacementProduct?.price || 0) * (p.replacementProduct?.quantity || 1);
                                const priceDifference = replacementPrice - originalPrice;

                                return {
                                  sku: p.replacementProduct?.sku || "",
                                  name: p.replacementProduct?.name || "",
                                  quantity: p.replacementProduct?.quantity || 1,
                                  price: p.replacementProduct?.price || 0,
                                  originalProductName: p.name,
                                  originalProductSKU: p.sku,
                                  originalPrice: p.originalPrice || 0,
                                  originalQuantity: p.quantity,
                                  priceDifference: priceDifference,
                                  isExchange: true
                                };
                              }),
                              shippingAddress: returnOrder?.location || "",
                              notes: `Replacement order for return ${returnOrder?.id}. Original items exchanged.`,
                              createdFrom: "return-exchange"
                            };

                            // Store in localStorage for CreateOrderPage to read
                            localStorage.setItem("prefilledOrderData", JSON.stringify(prefilledOrderData));

                            // Navigate to create order page
                            setTimeout(() => {
                              onNavigateToCreateOrder();
                            }, 500);
                          } else {
                            // No replacements, go back to order management
                            onBack?.();
                          }
                        } else {
                          // We owe merchant - show refund dialog
                          setShowRefundDialog(true);
                        }
                      }}
                      disabled={(() => {
                        const allCheckedProductsInspected = products.every(p =>
                          !checkedItems.has(p.id) || (p.conditionAssessment != null)
                        );
                        const hasCheckedItems = checkedItems.size > 0;
                        return !allCheckedProductsInspected || !hasCheckedItems;
                      })()}
                      className={`w-full ${(() => {
                        const allCheckedProductsInspected = products.every(p =>
                          !checkedItems.has(p.id) || (p.conditionAssessment != null)
                        );
                        const hasCheckedItems = checkedItems.size > 0;
                        const isDisabled = !allCheckedProductsInspected || !hasCheckedItems;
                        return isDisabled
                          ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed opacity-60'
                          : 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] hover:opacity-90';
                      })()}`}
                    >
                      Complete Inspection & Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                )}

                {verificationStatus === "failed" && exceptionType && (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2 p-4 bg-transparent dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                      <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-red-900">Exception Detected</p>
                        <p className="text-sm text-red-700">
                          {exceptionType === "mismatch" && "Box barcode does not match return order"}
                          {exceptionType === "unauthorized" && "Return not authorized in system"}
                          {exceptionType === "missing-parts" && "Missing components or accessories"}
                        </p>
                      </div>
                    </div>
                    
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <p className="text-sm font-medium text-amber-900 mb-3">Exception Resolution Required</p>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleExceptionResolution("override")}
                          className="flex-1"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Manager Override
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={() => handleExceptionResolution("reject")}
                          className="flex-1"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Reject Return
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}



          {/* Step 3: Completion */}
          {currentStep === "completion" && (
            <Card>
              <CardHeader className="bg-transparent dark:bg-green-950/20 border-b border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <CardTitle className="text-green-900">Return Handling Complete!</CardTitle>
                    <CardDescription className="text-green-700">
                      All steps completed successfully
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Completion Summary */}
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-medium text-foreground mb-2">Processing Complete</h3>
                  <p className="text-muted-foreground">Return order {returnOrder?.id} has been successfully processed</p>
                </div>

                <Separator />

                {/* Detailed Product Inspection Summary */}
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground">Product Inspection Results</p>
                  {products.map(product => (
                    <div key={product.id} className="p-3 bg-muted rounded-lg border border-border space-y-2">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{product.name}</p>
                          <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
                        </div>
                        <div className="flex flex-col gap-1 items-end">
                          {product.present === false ? (
                            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                              Missing
                            </Badge>
                          ) : (
                            <>
                              <Badge className="bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800">
                                {product.conditionAssessment}
                              </Badge>
                              {product.returnToSupplier === true && (
                                <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800">
                                  <Truck className="w-3 h-3 mr-1" />
                                  Supplier Return
                                </Badge>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                      {product.present !== false && (
                        <div className="flex items-center gap-2 text-xs">
                          <Badge variant="outline" className={
                            product.functionalityTest === "pass" 
                              ? "bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800"
                              : "bg-transparent dark:bg-red-950/20 text-red-700 border-red-200 dark:border-red-800"
                          }>
                            {product.functionalityTest === "pass" ? "Functional" : "Non-Functional"}
                          </Badge>
                          <Badge variant="outline" className="bg-muted">
                            {product.cosmeticCondition}
                          </Badge>
                          {product.warrantyStatus && (
                            <Badge variant="outline" className={
                              product.warrantyStatus === "active"
                                ? "bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800"
                                : product.warrantyStatus === "expired"
                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                : "bg-muted"
                            }>
                              <Shield className="w-3 h-3 mr-1" />
                              Warranty: {product.warrantyStatus}
                            </Badge>
                          )}
                        </div>
                      )}
                      {product.notes && (
                        <p className="text-xs text-muted-foreground italic">Note: {product.notes}</p>
                      )}
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Final Summary */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Products Processed</p>
                    <p className="text-2xl font-bold text-foreground">{products.filter(p => p.present !== false).length}</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Missing Items</p>
                    <p className="text-2xl font-bold text-amber-700">{products.filter(p => p.present === false).length}</p>
                  </div>
                  <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-xs text-green-600 mb-1">Restock Items</p>
                    <p className="text-2xl font-bold text-green-700">{products.filter(p => p.conditionAssessment === "restock").length}</p>
                  </div>
                  <div className="p-3 bg-transparent dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                    <p className="text-xs text-red-600 mb-1">Damaged Items</p>
                    <p className="text-2xl font-bold text-red-700">{products.filter(p => p.conditionAssessment === "damaged").length}</p>
                  </div>
                  {products.some(p => p.returnToSupplier === true) && (
                    <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <p className="text-xs text-blue-600 mb-1">Supplier Returns</p>
                      <p className="text-2xl font-bold text-blue-700">{products.filter(p => p.returnToSupplier === true).length}</p>
                    </div>
                  )}
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Routing Zone</p>
                    <p className="text-lg font-bold text-foreground capitalize">{"returns-area".replace("-", " ")}</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Tag Generated</p>
                    <p className="text-sm font-mono font-medium text-foreground">{`RET-${Date.now().toString(36).toUpperCase()}`}</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Systems Updated</p>
                    <p className="text-lg font-bold text-green-600">✓ Complete</p>
                  </div>
                </div>

                {/* Next Steps Section - Enhanced for Exchange Orders */}
                {products.some(p => p.processingType === "exchange" || p.processingType === "refund") && (
                  <>
                    <Separator />
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <ArrowRight className="w-5 h-5 text-blue-600" />
                        <h4 className="font-semibold text-foreground">Next Steps</h4>
                      </div>

                      {/* Exchange Order Generated */}
                      {products.some(p => p.processingType === "exchange") && (
                        <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center flex-shrink-0">
                              <RotateCcw className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div className="flex-1">
                              {(() => {
                                const unavailableItems = products.filter(p => p.processingType === "exchange" && !p.replacementProduct?.isAvailable);
                                const hasBackorder = unavailableItems.length > 0;
                                return (
                                  <>
                                    <h5 className="font-semibold text-indigo-900 dark:text-indigo-400 mb-1">
                                      {hasBackorder ? "Exchange Order Created (Backorder)" : "Exchange Order Created"}
                                    </h5>
                                    <p className="text-sm text-indigo-700 dark:text-indigo-300 mb-2">
                                      Order <span className="font-mono font-bold">{returnOrder?.id}</span> has been generated for replacement items
                                    </p>
                                    <div className="space-y-1 text-xs">
                                      {products.filter(p => p.processingType === "exchange").map(p => (
                                        <div key={p.id} className="flex items-center justify-between">
                                          <div className="flex items-center gap-2">
                                            {p.replacementProduct?.isAvailable ? (
                                              <CheckCircle className="w-3 h-3 text-green-600" />
                                            ) : (
                                              <AlertCircle className="w-3 h-3 text-red-600" />
                                            )}
                                            <span className={p.replacementProduct?.isAvailable ? "text-indigo-600 dark:text-indigo-400" : "text-red-600 dark:text-red-400"}>
                                              {p.quantity}x {p.replacementProduct?.name}
                                            </span>
                                          </div>
                                          {!p.replacementProduct?.isAvailable && (
                                            <Badge className="text-[9px] bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400">
                                              Out of Stock
                                            </Badge>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                    {hasBackorder && (
                                      <div className="mt-3 p-2 bg-amber-50 dark:bg-amber-950/20 rounded border border-amber-200 dark:border-amber-800">
                                        <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                                          <AlertCircle className="w-3 h-3 inline mr-1" />
                                          {unavailableItems.length} item(s) on backorder - Procurement team notified
                                        </p>
                                      </div>
                                    )}
                                    <div className="mt-3 p-2 bg-white dark:bg-gray-900 rounded border border-indigo-200 dark:border-indigo-800">
                                      <p className="text-xs font-medium text-muted-foreground">
                                        ✓ Exchange order visible in Order Management → "Orders Assigned" tab
                                      </p>
                                    </div>
                                  </>
                                );
                              })()}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Refund Processing */}
                      {products.some(p => p.processingType === "refund") && (
                        <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center flex-shrink-0">
                              <DollarSign className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-green-900 dark:text-green-400 mb-1">
                                Refund Processing
                              </h5>
                              <p className="text-sm text-green-700 dark:text-green-300 mb-2">
                                {(() => {
                                  const { netAmount } = calculateFinancials();

                                  if (netAmount > 0) {
                                    return `Payment of $${netAmount.toFixed(2)} collected from merchant`;
                                  } else if (netAmount < 0) {
                                    return `Refund of $${Math.abs(netAmount).toFixed(2)} initiated to merchant`;
                                  } else {
                                    return `Even exchange - no payment transaction required`;
                                  }
                                })()}
                              </p>
                              <div className="text-xs text-green-600 dark:text-green-400">
                                <CheckCircle className="w-3 h-3 inline mr-1" />
                                Financial transaction processed successfully
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Inventory Updates */}
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center flex-shrink-0">
                            <Package className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-blue-900 dark:text-blue-400 mb-1">
                              Inventory Synchronized
                            </h5>
                            <div className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                              {products.filter(p => p.conditionAssessment === "restock").length > 0 && (
                                <div className="flex items-center gap-2">
                                  <CheckCircle className="w-3 h-3" />
                                  <span>{products.filter(p => p.conditionAssessment === "restock").length} item(s) added back to inventory</span>
                                </div>
                              )}
                              {products.filter(p => p.processingType === "exchange" && p.replacementProduct?.isAvailable).length > 0 && (
                                <div className="flex items-center gap-2">
                                  <CheckCircle className="w-3 h-3" />
                                  <span>{products.filter(p => p.processingType === "exchange" && p.replacementProduct?.isAvailable).reduce((sum, p) => sum + (p.replacementProduct?.quantity || 0), 0)} replacement item(s) reserved</span>
                                </div>
                              )}
                              {products.filter(p => p.processingType === "exchange" && !p.replacementProduct?.isAvailable).length > 0 && (
                                <div className="flex items-center gap-2">
                                  <AlertCircle className="w-3 h-3 text-amber-600" />
                                  <span className="text-amber-700 dark:text-amber-400">{products.filter(p => p.processingType === "exchange" && !p.replacementProduct?.isAvailable).reduce((sum, p) => sum + (p.replacementProduct?.quantity || 0), 0)} replacement item(s) on backorder</span>
                                </div>
                              )}
                              {products.filter(p => p.conditionAssessment === "damaged").length > 0 && (
                                <div className="flex items-center gap-2">
                                  <CheckCircle className="w-3 h-3" />
                                  <span>{products.filter(p => p.conditionAssessment === "damaged").length} damaged item(s) routed for assessment</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <Button
                  onClick={handleComplete}
                  className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                >
                  Return to Order Management
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
          </>
        )}
      </div>

      {/* Restock Confirmation Dialog */}
      <Dialog open={restockConfirmProductId !== null} onOpenChange={(open) => !open && setRestockConfirmProductId(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Item Restocked to Inventory</DialogTitle>
            <DialogDescription>
              {restockConfirmProductId && products.find(p => p.id === restockConfirmProductId) && (
                <>
                  <strong>{products.find(p => p.id === restockConfirmProductId)?.name}</strong> has been marked for restock and will be added back to inventory.
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => {
                if (restockConfirmProductId) {
                  handleProductInspection(restockConfirmProductId, { conditionAssessment: "restock" });
                  toast.success("Item restocked to inventory", {
                    description: "Product has been marked for restock"
                  });
                  setRestockConfirmProductId(null);
                }
              }}
              className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              Confirm Restock
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Damaged Item Confirmation Dialog */}
      <Dialog open={damagedConfirmProductId !== null} onOpenChange={(open) => !open && setDamagedConfirmProductId(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            {damagedConfirmProductId && (() => {
              const product = products.find(p => p.id === damagedConfirmProductId);
              const isWarrantyActive = product?.warrantyStatus === "active";

              return (
                <>
                  <DialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Mark Item as Damaged
                  </DialogTitle>
                  <DialogDescription asChild>
                    <div className="space-y-3">
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="font-medium text-foreground">{product?.name}</p>
                        <p className="text-sm text-muted-foreground">SKU: {product?.sku}</p>
                      </div>

                      {isWarrantyActive ? (
                        <div className="p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Shield className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <div className="text-sm">
                              <p className="font-medium text-green-800 dark:text-green-400">Warranty Active</p>
                              <p className="text-green-700 dark:text-green-500 mt-1">
                                This item is under warranty (expires {product?.warrantyExpiry}).
                                It will be added to the <span className="font-semibold">Return to Supplier</span> inventory
                                for claim processing with {product?.warrantyProvider}.
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div className="text-sm">
                              <p className="font-medium text-amber-800 dark:text-amber-400">Warranty Expired</p>
                              <p className="text-amber-700 dark:text-amber-500 mt-1">
                                This item's warranty has expired ({product?.warrantyExpiry}).
                                It will be added to the <span className="font-semibold">Disposal</span> inventory
                                for proper handling and removal.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </DialogDescription>
                </>
              );
            })()}
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => {
                if (damagedConfirmProductId) {
                  const product = products.find(p => p.id === damagedConfirmProductId);
                  const isWarrantyActive = product?.warrantyStatus === "active";

                  handleProductInspection(damagedConfirmProductId, {
                    conditionAssessment: "damaged",
                    returnToSupplier: isWarrantyActive
                  });

                  if (isWarrantyActive) {
                    toast.info("Marked for supplier return", {
                      description: `Item will be sent to ${product?.warrantyProvider} for warranty claim`
                    });
                  } else {
                    toast.info("Marked for disposal", {
                      description: "Item will be added to disposal inventory"
                    });
                  }

                  setDamagedConfirmProductId(null);
                }
              }}
              className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              Confirm Damaged
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Refund Initiation Dialog */}
      <Dialog open={showRefundDialog} onOpenChange={setShowRefundDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF] flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <div>
                {(() => {
                  const { netAmount } = calculateFinancials();

                  if (netAmount > 0) {
                    return (
                      <>
                        <DialogTitle className="text-xl">Collect Payment from Merchant</DialogTitle>
                        <DialogDescription className="text-sm">
                          Exchange value exceeds refund - collect payment difference
                        </DialogDescription>
                      </>
                    );
                  } else if (netAmount < 0) {
                    return (
                      <>
                        <DialogTitle className="text-xl">Initiate Merchant Refund</DialogTitle>
                        <DialogDescription className="text-sm">
                          Review refund details and process payment to merchant
                        </DialogDescription>
                      </>
                    );
                  } else {
                    return (
                      <>
                        <DialogTitle className="text-xl">Even Exchange Confirmation</DialogTitle>
                        <DialogDescription className="text-sm">
                          No payment required - exchange values are equal
                        </DialogDescription>
                      </>
                    );
                  }
                })()}
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {(() => {
              const { totalRefundAmount, netExchange, netAmount } = calculateFinancials();

              if (netAmount > 0) {
                // Merchant owes us - Payment Collection UI
                return (
                  <>
                    {/* Payment Collection Summary */}
                    <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <CreditCard className="w-5 h-5 text-red-600" />
                        <h3 className="font-medium text-red-900 dark:text-red-400">Payment Due</h3>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Refund Amount:</span>
                          <span className="font-medium text-green-600">-${totalRefundAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Exchange Upgrade Cost:</span>
                          <span className="font-medium text-red-600">+${netExchange.toFixed(2)}</span>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-foreground">Amount to Collect:</span>
                          <span className="text-2xl font-bold text-red-600">${netAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Payment Method Selection */}
                    <div className="border border-border rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CreditCard className="w-4 h-4 text-muted-foreground" />
                        <h3 className="font-medium text-foreground">Payment Method</h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="h-auto flex-col gap-2 p-4">
                          <CreditCard className="w-6 h-6 text-blue-600" />
                          <span className="text-sm font-medium">Credit/Debit Card</span>
                        </Button>
                        <Button variant="outline" className="h-auto flex-col gap-2 p-4">
                          <DollarSign className="w-6 h-6 text-green-600" />
                          <span className="text-sm font-medium">Cash</span>
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-sm mt-3">
                        <div>
                          <Label className="text-muted-foreground">Merchant Name</Label>
                          <p className="font-medium text-foreground mt-1">{returnOrder?.merchantSource || "N/A"}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Return Order ID</Label>
                          <p className="font-medium text-foreground mt-1">{returnOrder?.id}</p>
                        </div>
                      </div>
                    </div>

                    {/* Important Notice */}
                    <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                      <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-amber-800 dark:text-amber-400">
                        <p className="font-medium">Important:</p>
                        <p className="mt-1">Merchant must pay the difference for upgraded replacement items. Payment receipt will be generated upon confirmation.</p>
                      </div>
                    </div>
                  </>
                );
              } else if (netAmount < 0) {
                // We owe merchant - Refund UI
                return (
                  <>
                    {/* Refund Summary */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <h3 className="font-medium text-green-900 dark:text-green-400">Refund Summary</h3>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Refund Amount:</span>
                          <span className="font-medium text-green-600">${totalRefundAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Exchange Credit:</span>
                          <span className="font-medium text-red-600">-${Math.abs(netExchange).toFixed(2)}</span>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-foreground">Total Refund:</span>
                          <span className="text-2xl font-bold text-green-600">${Math.abs(netAmount).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Payment Details */}
                    <div className="border border-border rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CreditCard className="w-4 h-4 text-muted-foreground" />
                        <h3 className="font-medium text-foreground">Payment Details</h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <Label className="text-muted-foreground">Payment Method</Label>
                          <p className="font-medium text-foreground mt-1">Visa ending in 4532</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Processing Time</Label>
                          <p className="font-medium text-foreground mt-1">3-5 business days</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Merchant Name</Label>
                          <p className="font-medium text-foreground mt-1">{returnOrder?.merchantSource || "N/A"}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Return Order ID</Label>
                          <p className="font-medium text-foreground mt-1">{returnOrder?.id}</p>
                        </div>
                      </div>
                    </div>

                    {/* Important Notice */}
                    <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                      <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-amber-800 dark:text-amber-400">
                        <p className="font-medium">Important:</p>
                        <p className="mt-1">Refund will be processed to the original payment method. Merchant will receive a confirmation email once the refund is initiated.</p>
                      </div>
                    </div>
                  </>
                );
              } else {
                // Even exchange - No payment needed
                return (
                  <>
                    {/* Even Exchange Summary */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <RotateCcw className="w-5 h-5 text-blue-600" />
                        <h3 className="font-medium text-blue-900 dark:text-blue-400">Transaction Summary</h3>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Refund Amount:</span>
                          <span className="font-medium text-green-600">${totalRefundAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Exchange Cost:</span>
                          <span className="font-medium text-blue-600">${Math.abs(netExchange).toFixed(2)}</span>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-foreground">Net Amount:</span>
                          <span className="text-2xl font-bold text-gray-600">$0.00</span>
                        </div>
                      </div>
                    </div>

                    {/* Transaction Details */}
                    <div className="border border-border rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <h3 className="font-medium text-foreground">Exchange Details</h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <Label className="text-muted-foreground">Transaction Type</Label>
                          <p className="font-medium text-foreground mt-1">Even Exchange</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Payment Required</Label>
                          <p className="font-medium text-green-600 mt-1">None</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Merchant Name</Label>
                          <p className="font-medium text-foreground mt-1">{returnOrder?.merchantSource || "N/A"}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Return Order ID</Label>
                          <p className="font-medium text-foreground mt-1">{returnOrder?.id}</p>
                        </div>
                      </div>
                    </div>

                    {/* Success Notice */}
                    <div className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-green-800 dark:text-green-400">
                        <p className="font-medium">Even Exchange:</p>
                        <p className="mt-1">The refund and exchange values are balanced. No payment transaction required. Replacement order will be generated automatically.</p>
                      </div>
                    </div>
                  </>
                );
              }
            })()}
          </div>

          <DialogFooter>
            <Button
              onClick={() => {
                const { netAmount } = calculateFinancials();

                handleProductInspectionComplete();
                setShowRefundDialog(false);

                if (netAmount > 0) {
                  toast.success("Payment collected successfully", {
                    description: `$${netAmount.toFixed(2)} received from merchant`
                  });
                } else if (netAmount < 0) {
                  toast.success("Refund initiated successfully", {
                    description: "Merchant will receive refund in 3-5 business days"
                  });
                } else {
                  toast.success("Exchange confirmed", {
                    description: "Even exchange - no payment required"
                  });
                }

                // Check if there are available replacement items to create order
                const availableReplacements = products.filter(p =>
                  p.processingType === "exchange" && p.replacementProduct?.isAvailable
                );

                if (availableReplacements.length > 0 && onNavigateToCreateOrder) {
                  // Prepare prefilled order data for CreateOrderPage
                  const prefilledOrderData = {
                    merchantName: returnOrder?.merchantSource || "",
                    merchantLocation: returnOrder?.location || "",
                    returnOrderId: returnOrder?.id || "",
                    items: availableReplacements.map(p => {
                      const originalPrice = (p.originalPrice || 0) * p.quantity;
                      const replacementPrice = (p.replacementProduct?.price || 0) * (p.replacementProduct?.quantity || 1);
                      const priceDifference = replacementPrice - originalPrice;

                      return {
                        sku: p.replacementProduct?.sku || "",
                        name: p.replacementProduct?.name || "",
                        quantity: p.replacementProduct?.quantity || 1,
                        price: p.replacementProduct?.price || 0,
                        originalProductName: p.name,
                        originalProductSKU: p.sku,
                        originalPrice: p.originalPrice || 0,
                        originalQuantity: p.quantity,
                        priceDifference: priceDifference,
                        isExchange: true
                      };
                    }),
                    shippingAddress: returnOrder?.location || "",
                    notes: `Replacement order for return ${returnOrder?.id}. Original items exchanged.`,
                    createdFrom: "return-exchange"
                  };

                  // Store in localStorage for CreateOrderPage to read
                  localStorage.setItem("prefilledOrderData", JSON.stringify(prefilledOrderData));

                  // Navigate to create order page
                  setTimeout(() => {
                    onNavigateToCreateOrder();
                  }, 500);
                } else {
                  // No replacements, go back to order management
                  onBack?.();
                }
              }}
              className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              {(() => {
                const { netAmount } = calculateFinancials();

                if (netAmount > 0) {
                  return (
                    <>
                      <CreditCard className="w-4 h-4 mr-2" />
                      Collect Payment
                    </>
                  );
                } else if (netAmount < 0) {
                  return (
                    <>
                      <DollarSign className="w-4 h-4 mr-2" />
                      Initiate Refund
                    </>
                  );
                } else {
                  return (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Confirm Exchange
                    </>
                  );
                }
              })()}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Scan New Item Dialog */}
      <Dialog open={showScanNewItemDialog} onOpenChange={setShowScanNewItemDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF] flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <DialogTitle>Scan New Item</DialogTitle>
                <DialogDescription>
                  Add a missing item that wasn't in the expected list
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-6 p-6">
            {/* Information Banner */}
            <div className="flex items-start gap-2 p-3 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800 dark:text-blue-400">
                <p className="font-medium">Adding Unexpected Item</p>
                <p className="mt-1">This item will be added to the return list and automatically marked as scanned.</p>
              </div>
            </div>

            {/* Barcode Input */}
            <div className="space-y-2">
              <Label htmlFor="new-barcode" className="text-muted-foreground">
                Barcode <span className="text-red-500">*</span>
              </Label>
              <div className="flex gap-2">
                <Input
                  id="new-barcode"
                  placeholder="Scan or enter barcode"
                  value={newItemBarcode}
                  onChange={(e) => setNewItemBarcode(e.target.value)}
                  className="flex-1"
                  autoFocus
                />
                <Button
                  variant="outline"
                  onClick={() => {
                    // Auto-fill mock data for testing
                    setNewItemBarcode(`NEW${Date.now()}`);
                    setNewItemName("New Scanned Item");
                    setNewItemSku(`SKU-${Date.now()}`);
                  }}
                  className="gap-2"
                >
                  <Scan className="w-4 h-4" />
                  Scan
                </Button>
              </div>
            </div>

            {/* Product Name Input */}
            <div className="space-y-2">
              <Label htmlFor="new-name" className="text-muted-foreground">
                Product Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="new-name"
                placeholder="Enter product name"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
              />
            </div>

            {/* SKU Input */}
            <div className="space-y-2">
              <Label htmlFor="new-sku" className="text-muted-foreground">
                SKU <span className="text-red-500">*</span>
              </Label>
              <Input
                id="new-sku"
                placeholder="Enter SKU"
                value={newItemSku}
                onChange={(e) => setNewItemSku(e.target.value)}
              />
            </div>

            {/* Summary */}
            {newItemBarcode && newItemName && newItemSku && (
              <div className="p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-green-800 dark:text-green-400">
                    <p className="font-medium">Ready to add:</p>
                    <p className="mt-1">{newItemName} ({newItemSku})</p>
                    <p className="text-xs text-green-700 mt-1">Barcode: {newItemBarcode}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              onClick={handleAddNewItem}
              className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
              disabled={!newItemBarcode || !newItemName || !newItemSku}
            >
              <Package className="w-4 h-4 mr-2" />
              Add Item to List
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </AsyncDataContainer>
  );
}
