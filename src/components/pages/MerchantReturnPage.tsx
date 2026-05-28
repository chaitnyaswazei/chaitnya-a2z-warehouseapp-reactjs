import { useState, useEffect, useMemo } from 'react';
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Checkbox } from "../ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  Search,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Package,
  RotateCcw,
  RefreshCw,
  Store,
  ShoppingBag,
  DollarSign,
  FileText,
  Printer,
  Minus,
  Plus,
  Tag,
  Mail,
} from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { AsyncDataContainer } from "../ui/async-data-container";

// Placeholder for return label image
const returnLabelImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f8f9fa'/%3E%3Ctext x='50%25' y='30' text-anchor='middle' font-family='Arial' font-size='16' font-weight='bold' fill='%23333'%3ERETURN SHIPPING LABEL%3C/text%3E%3Crect x='20' y='50' width='360' height='80' fill='white' stroke='%23dee2e6' stroke-width='2'/%3E%3Ctext x='30' y='75' font-family='Arial' font-size='12' fill='%23666'%3EFrom: A2Z Warehouse%3C/text%3E%3Ctext x='30' y='95' font-family='Arial' font-size='12' fill='%23666'%3E123 Warehouse Blvd%3C/text%3E%3Ctext x='30' y='115' font-family='Arial' font-size='12' fill='%23666'%3ECity, State 12345%3C/text%3E%3Crect x='20' y='150' width='360' height='80' fill='white' stroke='%23dee2e6' stroke-width='2'/%3E%3Ctext x='30' y='175' font-family='Arial' font-size='12' fill='%23666'%3ETo: Merchant Location%3C/text%3E%3Ctext x='30' y='195' font-family='Arial' font-size='12' fill='%23666'%3EMerchant Address%3C/text%3E%3Ctext x='30' y='215' font-family='Arial' font-size='12' fill='%23666'%3ECity, State 12345%3C/text%3E%3Crect x='20' y='250' width='200' height='30' fill='white' stroke='%23dee2e6' stroke-width='2'/%3E%3Ctext x='30' y='270' font-family='monospace' font-size='14' font-weight='bold' fill='%23000'%3E*RTN123456789*%3C/text%3E%3C/svg%3E";

interface MerchantReturnPageProps {
  onBack: () => void;
}

interface Merchant {
  id: string;
  name: string;
  location: string;
  totalOrders: number;
}

interface Order {
  id: string;
  merchantId: string;
  date: string;
  status: string;
  totalItems: number;
  totalValue: string;
}

interface OrderItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  image?: string;
}

interface ReplacementProductSelection {
  productId: string;
  quantity: number;
}

interface OrderItemWithReturnQty extends OrderItem {
  returnQuantity: number;
  replaceQuantity: number;
  replacementProducts: ReplacementProductSelection[]; // Array of replacement product selections
}

interface ReplacementItem {
  originalItemId: string;
  replacementItemId: string;
  quantity: number;
}

// Mock Data
const mockMerchants: Merchant[] = [
  { id: "M001", name: "Downtown Coffee Shop", location: "123 Main St, Downtown", totalOrders: 45 },
  { id: "M002", name: "Urban Bistro Restaurant", location: "456 Park Ave, Midtown", totalOrders: 32 },
  { id: "M003", name: "Tech Store Plus", location: "789 Tech Blvd, North", totalOrders: 28 },
  { id: "M004", name: "Fashion Boutique", location: "321 Style St, West", totalOrders: 19 },
  { id: "M005", name: "Grocery Mart Express", location: "654 Market Rd, South", totalOrders: 67 },
  { id: "M006", name: "Pet Paradise Store", location: "987 Pet Ln, East", totalOrders: 15 },
];

const mockOrders: Order[] = [
  { id: "ORD-2024-001", merchantId: "M001", date: "2024-01-15", status: "Delivered", totalItems: 5, totalValue: "$2,450.00" },
  { id: "ORD-2024-002", merchantId: "M001", date: "2024-01-10", status: "Delivered", totalItems: 3, totalValue: "$1,230.00" },
  { id: "ORD-2024-003", merchantId: "M001", date: "2024-01-05", status: "Delivered", totalItems: 8, totalValue: "$3,890.00" },
  { id: "ORD-2024-004", merchantId: "M002", date: "2024-01-18", status: "Delivered", totalItems: 4, totalValue: "$1,850.00" },
  { id: "ORD-2024-005", merchantId: "M002", date: "2024-01-12", status: "Delivered", totalItems: 6, totalValue: "$2,670.00" },
];

const mockOrderItems: OrderItem[] = [
  { id: "ITEM-001", name: "Clover Mini POS Terminal", sku: "CLV-MINI-001", quantity: 2, price: 599.0 },
  { id: "ITEM-002", name: "Clover Flex Portable POS", sku: "CLV-FLEX-002", quantity: 1, price: 499.0 },
  { id: "ITEM-003", name: "Receipt Printer RP-80", sku: "PRT-RP80-003", quantity: 3, price: 149.0 },
  { id: "ITEM-004", name: "Barcode Scanner BS-100", sku: "SCN-BS100-004", quantity: 2, price: 89.0 },
  { id: "ITEM-005", name: "Cash Drawer CD-410", sku: "DRW-CD410-005", quantity: 1, price: 129.0 },
];

const availableReplacementItems: OrderItem[] = [
  { id: "ITEM-001", name: "Clover Mini POS Terminal", sku: "CLV-MINI-001", quantity: 10, price: 599.0 },
  { id: "ITEM-002", name: "Clover Flex Portable POS", sku: "CLV-FLEX-002", quantity: 8, price: 499.0 },
  { id: "ITEM-003", name: "Receipt Printer RP-80", sku: "PRT-RP80-003", quantity: 15, price: 149.0 },
  { id: "ITEM-004", name: "Barcode Scanner BS-100", sku: "SCN-BS100-004", quantity: 12, price: 89.0 },
  { id: "ITEM-005", name: "Cash Drawer CD-410", sku: "DRW-CD410-005", quantity: 7, price: 129.0 },
  { id: "ITEM-006", name: "Clover Station Pro", sku: "CLV-STATION-006", quantity: 5, price: 1299.0 },
  { id: "ITEM-007", name: "Card Reader CR-200", sku: "CRD-CR200-007", quantity: 20, price: 59.0 },
];

export function MerchantReturnPage({ onBack }: MerchantReturnPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [openAccordion, setOpenAccordion] = useState<string>("step-1");
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const [selectedMerchantId, setSelectedMerchantId] = useState<string>("");
  const [merchantSearchQuery, setMerchantSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItemWithReturnQty[]>([]);
  const [selectedItemIds, setSelectedItemIds] = useState<Set<string>>(new Set());
  const [returnType, setReturnType] = useState<"refund" | "replacement" | "">("");
  const [refundType, setRefundType] = useState<"partial" | "full" | "">("");
  const [replacementType, setReplacementType] = useState<"specific" | "complete" | "">("");
  const [replacements, setReplacements] = useState<ReplacementItem[]>([]);
  const [returnLabelGenerated, setReturnLabelGenerated] = useState(false);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [merchantEmail, setMerchantEmail] = useState("");

  // Filtered merchants based on search
  const filteredMerchants = useMemo(() => {
    if (!merchantSearchQuery) return mockMerchants;
    const query = merchantSearchQuery.toLowerCase();
    return mockMerchants.filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.id.toLowerCase().includes(query) ||
        m.location.toLowerCase().includes(query)
    );
  }, [merchantSearchQuery]);

  // Get selected merchant
  const selectedMerchant = mockMerchants.find((m) => m.id === selectedMerchantId);

  // Get orders for selected merchant
  const merchantOrders = mockOrders.filter((o) => o.merchantId === selectedMerchantId);

  // Handlers
  const handleMerchantSelect = (merchantId: string) => {
    setSelectedMerchantId(merchantId);
    toast.success("Merchant selected", {
      description: mockMerchants.find((m) => m.id === merchantId)?.name,
    });
  };

  const handleMerchantConfirm = () => {
    if (!selectedMerchantId) {
      toast.error("Please select a merchant");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-1"));
    setOpenAccordion("step-2");
  };

  const handleOrderSelect = (order: Order) => {
    setSelectedOrder(order);
    const itemsWithReturnQty: OrderItemWithReturnQty[] = mockOrderItems.map((item) => ({
      ...item,
      returnQuantity: 0,
      replaceQuantity: 0,
      replacementProducts: [], // Initialize empty array
    }));
    setOrderItems(itemsWithReturnQty);
    toast.success("Order selected", {
      description: order.id,
    });
  };

  const handleOrderConfirm = () => {
    if (!selectedOrder) {
      toast.error("Please select an order");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-2"));
    setOpenAccordion("step-3");
  };

  const handleItemCheckboxToggle = (itemId: string) => {
    setSelectedItemIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handleUpdateReturnQuantity = (itemId: string, change: number) => {
    setOrderItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newReturnQty = Math.max(0, item.returnQuantity + change);
          const totalQty = newReturnQty + item.replaceQuantity;
          if (totalQty > item.quantity) {
            toast.error("Total return + replace quantity cannot exceed ordered quantity");
            return item;
          }
          return { ...item, returnQuantity: newReturnQty };
        }
        return item;
      })
    );
  };

  const handleUpdateReplaceQuantity = (itemId: string, change: number) => {
    setOrderItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newReplaceQty = Math.max(0, item.replaceQuantity + change);
          const totalQty = item.returnQuantity + newReplaceQty;
          if (totalQty > item.quantity) {
            toast.error("Total return + replace quantity cannot exceed ordered quantity");
            return item;
          }

          // When increasing quantity, add a new replacement product entry with default (same product)
          if (change > 0 && newReplaceQty > item.replaceQuantity) {
            const updatedReplacements = [...item.replacementProducts, { productId: item.id, quantity: 1 }];
            return { ...item, replaceQuantity: newReplaceQty, replacementProducts: updatedReplacements };
          }

          // When decreasing quantity, remove the last replacement product entry
          if (change < 0 && newReplaceQty < item.replaceQuantity && item.replacementProducts.length > 0) {
            const updatedReplacements = [...item.replacementProducts];
            updatedReplacements.pop();
            return { ...item, replaceQuantity: newReplaceQty, replacementProducts: updatedReplacements };
          }

          return { ...item, replaceQuantity: newReplaceQty };
        }
        return item;
      })
    );
  };

  const handleReturnQuantityInputChange = (itemId: string, value: string) => {
    // Allow empty string for user to clear and retype
    if (value === "") {
      setOrderItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, returnQuantity: 0 } : item
        )
      );
      return;
    }

    // Parse the input value
    const numValue = parseInt(value, 10);

    // Validate it's a valid number
    if (isNaN(numValue) || numValue < 0) {
      return;
    }

    // Check if total exceeds ordered quantity
    const item = orderItems.find(i => i.id === itemId);
    if (!item) return;

    const totalQty = numValue + item.replaceQuantity;
    if (totalQty > item.quantity) {
      toast.error("Total return + replace quantity cannot exceed ordered quantity");
      return;
    }

    setOrderItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, returnQuantity: numValue } : item
      )
    );
  };

  const handleReplaceQuantityInputChange = (itemId: string, value: string) => {
    // Allow empty string for user to clear and retype
    if (value === "") {
      setOrderItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, replaceQuantity: 0 } : item
        )
      );
      return;
    }

    // Parse the input value
    const numValue = parseInt(value, 10);

    // Validate it's a valid number
    if (isNaN(numValue) || numValue < 0) {
      return;
    }

    // Check if total exceeds ordered quantity
    const item = orderItems.find(i => i.id === itemId);
    if (!item) return;

    const totalQty = item.returnQuantity + numValue;
    if (totalQty > item.quantity) {
      toast.error("Total return + replace quantity cannot exceed ordered quantity");
      return;
    }

    setOrderItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          // Adjust replacement products array based on quantity change
          const currentReplaceQty = item.replaceQuantity;
          let updatedReplacements = [...item.replacementProducts];

          if (numValue > currentReplaceQty) {
            // Add new replacement entries
            const diff = numValue - currentReplaceQty;
            for (let i = 0; i < diff; i++) {
              updatedReplacements.push({ productId: item.id, quantity: 1 });
            }
          } else if (numValue < currentReplaceQty) {
            // Remove excess replacement entries
            updatedReplacements = updatedReplacements.slice(0, numValue);
          }

          return { ...item, replaceQuantity: numValue, replacementProducts: updatedReplacements };
        }
        return item;
      })
    );
  };

  const handleReplacementProductChange = (itemId: string, index: number, newProductId: string) => {
    setOrderItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const updatedReplacements = [...item.replacementProducts];
          if (updatedReplacements[index]) {
            updatedReplacements[index] = { ...updatedReplacements[index], productId: newProductId };
          }
          return { ...item, replacementProducts: updatedReplacements };
        }
        return item;
      })
    );
  };

  const handleRemoveReplacementProduct = (itemId: string, index: number) => {
    setOrderItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const updatedReplacements = item.replacementProducts.filter((_, i) => i !== index);
          const newReplaceQty = Math.max(0, item.replaceQuantity - 1);
          return { ...item, replacementProducts: updatedReplacements, replaceQuantity: newReplaceQty };
        }
        return item;
      })
    );
  };

  const handleReturnTypeSelect = (type: "refund" | "replacement") => {
    setReturnType(type);
    if (type === "replacement") {
      const itemsToReplace = orderItems.filter((item) => item.returnQuantity > 0);
      setReplacements(
        itemsToReplace.map((item) => ({
          originalItemId: item.id,
          replacementItemId: item.id,
          quantity: item.returnQuantity,
        }))
      );
    }
  };

  const handleItemsConfirm = () => {
    // Validate that at least one item has return or replace quantity
    const hasSelection = orderItems.some(
      (item) => item.returnQuantity > 0 || item.replaceQuantity > 0
    );

    if (!hasSelection) {
      toast.error("Please select at least one item to return or replace");
      return;
    }

    // Validate replacement products are selected for all replacements
    const invalidReplacements = orderItems.filter(
      (item) => item.replaceQuantity > 0 && item.replacementProducts.length !== item.replaceQuantity
    );

    if (invalidReplacements.length > 0) {
      toast.error("Please select replacement products for all items");
      return;
    }

    setCompletedSteps((prev) => new Set(prev).add("step-3"));
    setOpenAccordion("step-4");
    toast.success("Items confirmed", {
      description: "Review the summary below",
    });
  };

  const handleSummaryConfirm = () => {
    setCompletedSteps((prev) => new Set(prev).add("step-4"));
    setOpenAccordion("step-7");
    setReturnLabelGenerated(true);
    toast.success("Return label generated successfully!");
  };

  const handleReturnTypeConfirm = () => {
    if (!returnType) {
      toast.error("Please select a return type");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-5"));
    setOpenAccordion("step-6");
  };

  const handleUpdateReplacement = (originalItemId: string, replacementItemId: string) => {
    setReplacements((prev) =>
      prev.map((r) => (r.originalItemId === originalItemId ? { ...r, replacementItemId } : r))
    );
  };

  const handleDetailsConfirm = () => {
    if (returnType === "refund" && !refundType) {
      toast.error("Please select a refund type");
      return;
    }
    if (returnType === "replacement" && !replacementType) {
      toast.error("Please select a replacement type");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-6"));
    setOpenAccordion("step-7");
    setReturnLabelGenerated(true);
    toast.success("Return label generated successfully!");
  };

  const handleComplete = () => {
    toast.success("Return order processed successfully!");
    onBack();
  };

  // Calculate totals
  const getTotalReturnValue = () => {
    return orderItems.reduce((sum, item) => sum + item.price * item.returnQuantity, 0);
  };

  const getTotalReturnItems = () => {
    return orderItems.reduce((sum, item) => sum + item.returnQuantity, 0);
  };

  const getTotalReplaceItems = () => {
    return orderItems.reduce((sum, item) => sum + item.replaceQuantity, 0);
  };

  const getTotalReplaceValue = () => {
    return orderItems.reduce((sum, item) => {
      const replacementTotal = item.replacementProducts.reduce((repSum, rep) => {
        const product = availableReplacementItems.find(p => p.id === rep.productId);
        return repSum + (product?.price || 0);
      }, 0);
      return sum + replacementTotal;
    }, 0);
  };

  const isStepComplete = (step: string) => completedSteps.has(step);
  const isStepAccessible = (step: string) => {
    const stepNum = parseInt(step.split("-")[1]);
    if (stepNum === 1) return true;
    return completedSteps.has(`step-${stepNum - 1}`);
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <RotateCcw className="w-6 h-6 text-[#747ED1]" />
                <h1 className="text-2xl text-foreground">Add Return</h1>
              </div>
              <p className="text-sm text-muted-foreground">
                Process merchant returns and replacements
              </p>
            </div>
          </div>
          <Button variant="outline" onClick={onBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Button>
        </div>
        
        {/* Accordion Steps */}
        <Accordion
          type="single"
          collapsible
          value={openAccordion}
          onValueChange={setOpenAccordion}
          className="space-y-4"
        >
          {/* Step 1: Merchant Selection */}
          <AccordionItem value="step-1" className="border rounded-lg px-4 bg-card">
            <AccordionTrigger
              disabled={!isStepAccessible("step-1")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-1")
                      ? "bg-transparent dark:bg-green-950/30 text-green-700"
                      : "bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white"
                  }`}
                >
                  {isStepComplete("step-1") ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Store className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 1: Select Merchant</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    {selectedMerchant
                      ? `${selectedMerchant.name} (${selectedMerchant.id})`
                      : "Choose the merchant requesting a return"}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Search & Select Merchant</Label>
                  <Select value={selectedMerchantId} onValueChange={handleMerchantSelect}>
                    <SelectTrigger className="relative">
                      <div className="flex items-center w-full">
                        <Search className="w-4 h-4 text-muted-foreground mr-2 flex-shrink-0" />
                        <SelectValue placeholder="Search by name, ID, or location..." />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <div className="p-2 border-b border-border">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            placeholder="Search merchants..."
                            value={merchantSearchQuery}
                            onChange={(e) => setMerchantSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      {filteredMerchants.map((merchant) => (
                        <SelectItem key={merchant.id} value={merchant.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{merchant.name}</span>
                            <span className="text-xs text-muted-foreground ml-4">
                              ({merchant.id})
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedMerchantId && selectedMerchant && (
                  <div className="p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Store className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm text-blue-900 font-medium">{selectedMerchant.name}</p>
                        <p className="text-xs text-blue-700 mt-1">{selectedMerchant.location}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {selectedMerchant.id}
                          </Badge>

                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleMerchantConfirm}
                  disabled={!selectedMerchantId}
                  className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                >
                  Continue to Order Selection
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 2: Order Selection */}
          <AccordionItem value="step-2" className="border rounded-lg px-4 bg-card">
            <AccordionTrigger
              disabled={!isStepAccessible("step-2")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-2")
                      ? "bg-transparent dark:bg-green-950/30 text-green-700"
                      : isStepAccessible("step-2")
                      ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isStepComplete("step-2") ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <ShoppingBag className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 2: Select Order</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    {selectedOrder
                      ? `${selectedOrder.id} - ${selectedOrder.date}`
                      : "Choose the order to process for return"}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                {selectedMerchant && (
                  <div className="flex items-center gap-2 p-3 bg-muted rounded-lg border">
                    <Store className="w-4 h-4 text-[#747ED1]" />
                    <span className="text-sm font-medium">{selectedMerchant.name}</span>
                    <Badge variant="outline" className="text-xs ml-auto">
                      {merchantOrders.length} orders
                    </Badge>
                  </div>
                )}

                <div className="space-y-3">
                  {merchantOrders.map((order) => (
                    <Card
                      key={order.id}
                      className={`cursor-pointer transition-all ${
                        selectedOrder?.id === order.id
                          ? "border-[#747ED1] bg-gradient-to-br from-purple-50 to-blue-50"
                          : "hover:border-[#747ED1] hover:shadow-md"
                      }`}
                      onClick={() => handleOrderSelect(order)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
                              <ShoppingBag className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{order.id}</span>
                                <Badge
                                  variant="outline"
                                  className="text-xs bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800"
                                >
                                  {order.status}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 mt-1">
                                <span className="text-xs text-muted-foreground">{order.date}</span>
                                <span className="text-xs text-muted-foreground">
                                  {order.totalItems} items
                                </span>
                                <span className="text-xs font-medium">{order.totalValue}</span>
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Button
                  onClick={handleOrderConfirm}
                  disabled={!selectedOrder}
                  className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                >
                  Continue to Item Selection
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 3: Order Details & Item Selection */}
          <AccordionItem value="step-3" className="border rounded-lg px-4 bg-card">
            <AccordionTrigger
              disabled={!isStepAccessible("step-3")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-3")
                      ? "bg-transparent dark:bg-green-950/30 text-green-700"
                      : isStepAccessible("step-3")
                      ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isStepComplete("step-3") ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Package className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 3: Review Items & Adjust Quantities</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    {getTotalReturnItems() > 0 || getTotalReplaceItems() > 0
                      ? `Return: ${getTotalReturnItems()} items ($${getTotalReturnValue().toFixed(2)}) | Replace: ${getTotalReplaceItems()} items ($${getTotalReplaceValue().toFixed(2)})`
                      : "Select items and specify quantities to return or replace"}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                {selectedOrder && (
                  <div className="flex items-center gap-2 p-3 bg-muted rounded-lg border">
                    <ShoppingBag className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">{selectedOrder.id}</span>
                    <Badge variant="outline" className="text-xs ml-auto">
                      {selectedOrder.date}
                    </Badge>
                  </div>
                )}



                <div className="space-y-3">
                  {orderItems.map((item) => {
                    return (
                      <Card key={item.id} className={`border-border ${selectedItemIds.has(item.id) ? 'border-[#747ED1] bg-gradient-to-br from-purple-50/30 to-blue-50/30' : ''}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <Checkbox
                              checked={selectedItemIds.has(item.id)}
                              onCheckedChange={() => handleItemCheckboxToggle(item.id)}
                              className="mt-1"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium">{item.name}</div>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-xs text-muted-foreground">{item.sku}</span>
                                <span className="text-xs text-muted-foreground">
                                  ${item.price.toFixed(2)} each
                                </span>
                              </div>
                              <div className="flex items-center gap-4 mt-3">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-muted-foreground">Ordered:</span>
                                  <Badge variant="outline" className="text-xs">
                                    {item.quantity}
                                  </Badge>
                                </div>
                              </div>

                              {/* Conditional Action Buttons and Quantity Controls */}
                              {selectedItemIds.has(item.id) && (
                                <div className="mt-4 space-y-3 p-3 bg-card rounded-lg border border-border">
                                  <div className="flex items-center gap-2">
                                    <DollarSign className="w-4 h-4 text-red-600" />
                                    <span className="text-sm font-medium text-foreground">Return Quantity</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleUpdateReturnQuantity(item.id, -1)}
                                      disabled={item.returnQuantity === 0}
                                      className="h-8 w-8 p-0"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </Button>
                                    <Input
                                      type="number"
                                      min="0"
                                      max={item.quantity - item.replaceQuantity}
                                      value={item.returnQuantity || ""}
                                      onChange={(e) => handleReturnQuantityInputChange(item.id, e.target.value)}
                                      className="w-16 h-8 text-center p-0 border focus-visible:ring-1 focus-visible:ring-offset-0 font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    />
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleUpdateReturnQuantity(item.id, 1)}
                                      disabled={item.returnQuantity + item.replaceQuantity >= item.quantity}
                                      className="h-8 w-8 p-0"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </Button>
                                    <span className="text-xs text-muted-foreground ml-2">
                                      Refund: ${(item.price * item.returnQuantity).toFixed(2)}
                                    </span>
                                  </div>

                                  <Separator />

                                  <div className="flex items-center gap-2">
                                    <RefreshCw className="w-4 h-4 text-blue-600" />
                                    <span className="text-sm font-medium text-foreground">Replace Quantity</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleUpdateReplaceQuantity(item.id, -1)}
                                      disabled={item.replaceQuantity === 0}
                                      className="h-8 w-8 p-0"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </Button>
                                    <Input
                                      type="number"
                                      min="0"
                                      max={item.quantity - item.returnQuantity}
                                      value={item.replaceQuantity || ""}
                                      onChange={(e) => handleReplaceQuantityInputChange(item.id, e.target.value)}
                                      className="w-16 h-8 text-center p-0 border focus-visible:ring-1 focus-visible:ring-offset-0 font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    />
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleUpdateReplaceQuantity(item.id, 1)}
                                      disabled={item.returnQuantity + item.replaceQuantity >= item.quantity}
                                      className="h-8 w-8 p-0"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </Button>
                                    <span className="text-xs text-muted-foreground ml-2">
                                      New items: {item.replaceQuantity}
                                    </span>
                                  </div>

                                  {/* Replacement Product Selection - Only show if replace quantity > 0 */}
                                  {item.replaceQuantity > 0 && item.replacementProducts.length > 0 && (
                                    <>
                                      <Separator />
                                      <div className="space-y-3">
                                        <div className="flex items-center gap-2">
                                          <Tag className="w-4 h-4 text-purple-600" />
                                          <span className="text-sm font-medium text-foreground">
                                            Select Replacement Products ({item.replacementProducts.length} {item.replacementProducts.length === 1 ? 'item' : 'items'})
                                          </span>
                                        </div>

                                        {/* Individual Replacement Product Selectors */}
                                        <div className="space-y-2">
                                          {item.replacementProducts.map((replacement, index) => {
                                            const selectedProduct = availableReplacementItems.find(p => p.id === replacement.productId);
                                            return (
                                              <div key={index} className="p-2 bg-muted rounded-lg border border-border">
                                                <div className="flex items-center gap-2 mb-2">
                                                  <Badge variant="outline" className="text-xs">
                                                    Unit {index + 1}
                                                  </Badge>
                                                  <span className="text-xs text-muted-foreground">Choose replacement product</span>
                                                </div>
                                                <Select
                                                  value={replacement.productId}
                                                  onValueChange={(value) => handleReplacementProductChange(item.id, index, value)}
                                                >
                                                  <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Choose product" />
                                                  </SelectTrigger>
                                                  <SelectContent>
                                                    {availableReplacementItems.map((product) => (
                                                      <SelectItem key={product.id} value={product.id}>
                                                        <div className="flex items-center justify-between w-full gap-4">
                                                          <div className="flex flex-col items-start">
                                                            <span className="text-sm">{product.name}</span>
                                                            <span className="text-xs text-muted-foreground">{product.sku}</span>
                                                          </div>
                                                          <span className="text-sm font-medium whitespace-nowrap">
                                                            ${product.price.toFixed(2)}
                                                          </span>
                                                        </div>
                                                      </SelectItem>
                                                    ))}
                                                  </SelectContent>
                                                </Select>
                                                {selectedProduct && (
                                                  <div className="mt-2 flex items-center justify-between text-xs">
                                                    <span className="text-muted-foreground">
                                                      {selectedProduct.id !== item.id ? 'Different product' : 'Same product'}
                                                    </span>
                                                    <span className={`font-medium ${
                                                      selectedProduct.price > item.price ? 'text-red-600' :
                                                      selectedProduct.price < item.price ? 'text-green-600' :
                                                      'text-foreground'
                                                    }`}>
                                                      {selectedProduct.price !== item.price ? (
                                                        <>
                                                          {selectedProduct.price > item.price ? '+' : ''}
                                                          ${(selectedProduct.price - item.price).toFixed(2)}
                                                        </>
                                                      ) : (
                                                        'No change'
                                                      )}
                                                    </span>
                                                  </div>
                                                )}
                                              </div>
                                            );
                                          })}
                                        </div>

                                        {/* Total Price Difference Display */}
                                        {item.replacementProducts.length > 0 && (
                                          <div className="p-3 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 dark:border-blue-800">
                                            <div className="space-y-2">
                                              <div className="flex items-center justify-between text-xs">
                                                <span className="text-muted-foreground">Original Total:</span>
                                                <span className="font-medium text-foreground">
                                                  {item.replaceQuantity} × ${item.price.toFixed(2)} = ${(item.price * item.replaceQuantity).toFixed(2)}
                                                </span>
                                              </div>
                                              <div className="flex items-center justify-between text-xs">
                                                <span className="text-muted-foreground">Replacement Total:</span>
                                                <span className="font-medium text-foreground">
                                                  {item.replacementProducts.map((rep, idx) => {
                                                    const prod = availableReplacementItems.find(p => p.id === rep.productId);
                                                    return prod ? (idx > 0 ? ' + ' : '') + `$${prod.price.toFixed(2)}` : '';
                                                  }).join('')} = ${item.replacementProducts.reduce((sum, rep) => {
                                                    const prod = availableReplacementItems.find(p => p.id === rep.productId);
                                                    return sum + (prod?.price || 0);
                                                  }, 0).toFixed(2)}
                                                </span>
                                              </div>
                                              <Separator className="my-2" />
                                              <div className="flex items-center justify-between">
                                                <span className="text-xs font-medium text-muted-foreground">Total Price Difference:</span>
                                                {(() => {
                                                  const originalTotal = item.price * item.replaceQuantity;
                                                  const replacementTotal = item.replacementProducts.reduce((sum, rep) => {
                                                    const prod = availableReplacementItems.find(p => p.id === rep.productId);
                                                    return sum + (prod?.price || 0);
                                                  }, 0);
                                                  const totalDifference = replacementTotal - originalTotal;
                                                  return (
                                                    <span className={`text-sm font-medium ${
                                                      totalDifference > 0 ? 'text-red-600' :
                                                      totalDifference < 0 ? 'text-green-600' :
                                                      'text-foreground'
                                                    }`}>
                                                      {totalDifference === 0 ? '$0.00' : `${totalDifference > 0 ? '+' : ''}$${Math.abs(totalDifference).toFixed(2)}`}
                                                      {totalDifference > 0 && <span className="text-xs ml-1">(Additional charge)</span>}
                                                      {totalDifference < 0 && <span className="text-xs ml-1">(Credit)</span>}
                                                      {totalDifference === 0 && <span className="text-xs ml-1">(No change)</span>}
                                                    </span>
                                                  );
                                                })()}
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </>
                                  )}

                                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                                    <span>Total selected: {item.returnQuantity + item.replaceQuantity} / {item.quantity}</span>
                                    <span className="font-medium text-foreground">
                                      Total value: ${((item.returnQuantity + item.replaceQuantity) * item.price).toFixed(2)}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                <Button
                  onClick={handleItemsConfirm}
                  className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                >
                  Continue to Summary
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 4: Review Summary */}
          <AccordionItem value="step-4" className="border rounded-lg px-4 bg-card">
            <AccordionTrigger
              disabled={!isStepAccessible("step-4")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-4")
                      ? "bg-transparent dark:bg-green-950/30 text-green-700"
                      : isStepAccessible("step-4")
                      ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isStepComplete("step-4") ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 4: Review Summary</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    Verify return and replacement details
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-3">
                {/* Compact Returns & Replacements */}
                <div className="grid gap-2">
                  {/* Returns */}
                  {orderItems.some((item) => item.returnQuantity > 0) && (
                    <Card className="border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50/30 to-orange-50/30">
                      <CardContent className="p-2.5">
                        <div className="flex items-center gap-1.5 mb-2">
                          <DollarSign className="w-4 h-4 text-red-600" />
                          <span className="text-xs font-medium text-foreground">Returns</span>
                        </div>
                        <div className="space-y-1.5">
                          {orderItems
                            .filter((item) => item.returnQuantity > 0)
                            .map((item) => (
                              <div key={item.id} className="flex items-center justify-between text-xs bg-white/60 p-2 rounded">
                                <div className="flex-1">
                                  <div className="text-foreground">{item.name}</div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs h-5 px-1.5">
                                    {item.returnQuantity}
                                  </Badge>
                                  <span className="font-medium text-red-600 w-16 text-right">
                                    -${(item.price * item.returnQuantity).toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            ))}
                          <div className="flex items-center justify-between pt-1.5 border-t border-red-200 dark:border-red-800">
                            <span className="text-xs font-medium text-foreground">Total:</span>
                            <span className="text-xs font-medium text-red-600">
                              -${getTotalReturnValue().toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Replacements */}
                  {orderItems.some((item) => item.replaceQuantity > 0) && (
                    <Card className="border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50/30 to-purple-50/30">
                      <CardContent className="p-2.5">
                        <div className="flex items-center gap-1.5 mb-2">
                          <RefreshCw className="w-4 h-4 text-blue-600" />
                          <span className="text-xs font-medium text-foreground">Replacements</span>
                        </div>
                        <div className="space-y-1.5">
                          {orderItems
                            .filter((item) => item.replaceQuantity > 0)
                            .map((item) => {
                              const replacementTotal = item.replacementProducts.reduce((sum, rep) => {
                                const product = availableReplacementItems.find(p => p.id === rep.productId);
                                return sum + (product?.price || 0);
                              }, 0);

                              return (
                                <div key={item.id} className="bg-white/60 p-2 rounded text-xs">
                                  <div className="flex items-center justify-between mb-1">
                                    <div className="text-foreground">{item.name}</div>
                                    <Badge variant="outline" className="text-xs h-5 px-1.5">
                                      {item.replaceQuantity}
                                    </Badge>
                                  </div>
                                  <div className="pl-2 border-l-2 border-blue-200 dark:border-blue-800 space-y-0.5 ml-1">
                                    {item.replacementProducts.map((rep, idx) => {
                                      const product = availableReplacementItems.find(p => p.id === rep.productId);
                                      return product ? (
                                        <div key={idx} className="flex items-center justify-between text-xs text-muted-foreground">
                                          <div className="flex items-center gap-1">
                                            <ArrowRight className="w-2.5 h-2.5 text-blue-600" />
                                            <span>{product.name}</span>
                                          </div>
                                          <span className="text-muted-foreground">${product.price.toFixed(2)}</span>
                                        </div>
                                      ) : null;
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Financial Summary */}
                <Card className="border-[#747ED1] bg-gradient-to-br from-purple-50 to-blue-50">
                  <CardContent className="p-2.5">
                    {(() => {
                      const replacementCost = orderItems.reduce((sum, item) => {
                        return sum + item.replacementProducts.reduce((repSum, rep) => {
                          const product = availableReplacementItems.find(p => p.id === rep.productId);
                          return repSum + (product?.price || 0);
                        }, 0);
                      }, 0);
                      const originalCost = orderItems.reduce((sum, item) => {
                        return sum + (item.price * item.replaceQuantity);
                      }, 0);
                      const replacementDiff = replacementCost - originalCost;
                      const netAmount = replacementDiff - getTotalReturnValue();

                      return (
                        <div className="space-y-1.5">
                          {getTotalReturnValue() > 0 && (
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">Refunds:</span>
                              <span className="font-medium text-red-600">-${getTotalReturnValue().toFixed(2)}</span>
                            </div>
                          )}
                          {replacementDiff !== 0 && (
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">Replacement Adj:</span>
                              <span className={`font-medium ${replacementDiff > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                {replacementDiff > 0 ? '+' : ''}${replacementDiff.toFixed(2)}
                              </span>
                            </div>
                          )}
                          <Separator className="my-1" />
                          <div className="flex items-center justify-between p-2 bg-card rounded">
                            <span className="font-medium text-foreground text-xs">Net Amount:</span>
                            <span className={`font-medium ${
                              netAmount > 0 ? 'text-red-600' : netAmount < 0 ? 'text-green-600' : 'text-foreground'
                            }`}>
                              {netAmount === 0 ? '$0.00' : `${netAmount > 0 ? '+' : ''}$${Math.abs(netAmount).toFixed(2)}`}
                            </span>
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

                <Button
                  onClick={handleSummaryConfirm}
                  className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                >
                  Confirm and Generate Return Label
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 5: Label Generation & Notification */}
          <AccordionItem value="step-7" className="border rounded-lg px-4 bg-card">
            <AccordionTrigger
              disabled={!isStepAccessible("step-7")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    returnLabelGenerated
                      ? "bg-transparent dark:bg-green-950/30 text-green-700"
                      : isStepAccessible("step-7")
                      ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {returnLabelGenerated ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 5: Generate Return Label</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    {returnLabelGenerated
                      ? "Label ready for printing"
                      : "Generate and print return label"}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-6 pt-4">
                <div className="flex flex-col items-center justify-center py-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="mb-2 text-center font-medium">
                    Return Label Generated Successfully
                  </h3>
                  <p className="text-sm text-muted-foreground text-center max-w-md">
                    The return label has been created and is ready for printing.
                  </p>
                </div>

                {/* Return Label Preview */}
                <Card className="border-[#747ED1] bg-card overflow-hidden">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#747ED1]" />
                      Return Label Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="bg-card border-t border-border">
                      <ImageWithFallback
                        src={returnLabelImage}
                        alt="Return shipping label preview"
                        className="max-w-md h-auto object-contain mx-auto"
                      />
                    </div>
                    <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 border-t border-border">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Label ID: RTN-{selectedOrder?.id || 'XXXXX'}</span>
                        <Badge variant="outline" className="text-xs bg-card">
                          Ready to Print
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-50 to-slate-50">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">Return Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Merchant:</span>
                      <span className="font-medium">{selectedMerchant?.name}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Order ID:</span>
                      <span className="font-medium">{selectedOrder?.id}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Return Type:</span>
                      <Badge className="capitalize">{returnType}</Badge>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Items:</span>
                      <span className="font-medium">{getTotalReturnItems()} items</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Value:</span>
                      <span className="font-medium">${getTotalReturnValue().toFixed(2)}</span>
                    </div>
                    {returnType === "refund" && (
                      <>
                        <Separator />
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Refund Type:</span>
                          <Badge variant="outline" className="capitalize">
                            {refundType}
                          </Badge>
                        </div>
                      </>
                    )}
                    {returnType === "replacement" && (
                      <>
                        <Separator />
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Replacement:</span>
                          <Badge variant="outline" className="capitalize">
                            {replacementType}
                          </Badge>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      // Prefill email based on selected merchant
                      const merchantEmail = selectedMerchant?.name.toLowerCase().replace(/\s+/g, '') + "@example.com";
                      setMerchantEmail(merchantEmail || "");
                      setEmailDialogOpen(true);
                    }}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email Return Label
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      toast.success("Return label downloaded");
                    }}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>

                <Button
                  onClick={handleComplete}
                  className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete and Notify Merchant
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Email Return Label Dialog */}
      <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Email Return Label</DialogTitle>
            <DialogDescription>
              Send the return label directly to the merchant's email address.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 p-6">
            <div className="space-y-2">
              <Label htmlFor="merchant-email">Merchant Email</Label>
              <Input
                id="merchant-email"
                type="email"
                placeholder="merchant@example.com"
                value={merchantEmail}
                onChange={(e) => setMerchantEmail(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
              onClick={() => {
                if (!merchantEmail || !merchantEmail.includes("@")) {
                  toast.error("Please enter a valid email address");
                  return;
                }
                toast.success("Return label sent successfully", {
                  description: `Email sent to ${merchantEmail}`,
                });
                setEmailDialogOpen(false);
              }}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </AsyncDataContainer>
  );
}
