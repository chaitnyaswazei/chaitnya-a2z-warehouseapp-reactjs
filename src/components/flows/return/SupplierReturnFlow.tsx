import { useState, useMemo } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Separator } from "../../ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { toast } from "sonner";
import {
  Package,
  Printer,
  Truck,
  CheckCircle,
  Building,
  Mail,
  Phone,
  MapPin,
  ArrowLeft,
  ArrowRight,
  Search,
  Minus,
  Plus,
  FileText
} from "lucide-react";
import { Checkbox } from "../../ui/checkbox";
import { ImageWithFallback } from "../../figma/ImageWithFallback";

// Placeholder for return label image
const returnLabelImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f8f9fa'/%3E%3Ctext x='50%25' y='30' text-anchor='middle' font-family='Arial' font-size='16' font-weight='bold' fill='%23333'%3ESUPPLIER RETURN LABEL%3C/text%3E%3Crect x='20' y='50' width='360' height='80' fill='white' stroke='%23dee2e6' stroke-width='2'/%3E%3Ctext x='30' y='75' font-family='Arial' font-size='12' fill='%23666'%3EFrom: A2Z Warehouse%3C/text%3E%3Ctext x='30' y='95' font-family='Arial' font-size='12' fill='%23666'%3E123 Warehouse Blvd%3C/text%3E%3Ctext x='30' y='115' font-family='Arial' font-size='12' fill='%23666'%3ECity, State 12345%3C/text%3E%3Crect x='20' y='150' width='360' height='80' fill='white' stroke='%23dee2e6' stroke-width='2'/%3E%3Ctext x='30' y='175' font-family='Arial' font-size='12' fill='%23666'%3ETo: Supplier Location%3C/text%3E%3Ctext x='30' y='195' font-family='Arial' font-size='12' fill='%23666'%3ESupplier Address%3C/text%3E%3Ctext x='30' y='215' font-family='Arial' font-size='12' fill='%23666'%3ECity, State 12345%3C/text%3E%3Crect x='20' y='250' width='200' height='30' fill='white' stroke='%23dee2e6' stroke-width='2'/%3E%3Ctext x='30' y='270' font-family='monospace' font-size='14' font-weight='bold' fill='%23000'%3E*SUP-RET-XXXXX*%3C/text%3E%3C/svg%3E";

// Mock Suppliers Data
interface Supplier {
  id: string;
  name: string;
  location: string;
  email: string;
  phone: string;
}

// Mock Supplier Items (items that suppliers sell to us)
interface SupplierItem {
  id: string;
  name: string;
  sku: string;
  damageIn: number; // Damage (In Warranty) - available to return
  supplierId: string;
}

const mockSuppliers: Supplier[] = [
  { id: "SUP-001", name: "TechParts Distribution", location: "123 Industrial Blvd, Chicago, IL", email: "orders@techparts.com", phone: "(312) 555-0101" },
  { id: "SUP-002", name: "Global Electronics Supply", location: "456 Commerce Way, Los Angeles, CA", email: "returns@globalelec.com", phone: "(213) 555-0202" },
  { id: "SUP-003", name: "Prime Hardware Solutions", location: "789 Warehouse Dr, Houston, TX", email: "support@primehw.com", phone: "(713) 555-0303" },
  { id: "SUP-004", name: "Quality Components Inc", location: "321 Factory Ln, Atlanta, GA", email: "service@qualitycomp.com", phone: "(404) 555-0404" },
  { id: "SUP-005", name: "Express Tech Wholesale", location: "654 Distribution Ave, Phoenix, AZ", email: "returns@expresstech.com", phone: "(602) 555-0505" },
  { id: "SUP-006", name: "Reliable Parts Co", location: "987 Supply St, Seattle, WA", email: "orders@reliableparts.com", phone: "(206) 555-0606" },
];

// Mock items from suppliers with damage counts
const mockSupplierItems: SupplierItem[] = [
  { id: "ITEM-001", name: "POS Terminal Pro", sku: "PT-PRO-2024", damageIn: 2, supplierId: "SUP-001" },
  { id: "ITEM-002", name: "Barcode Scanner X200", sku: "BS-X200-2024", damageIn: 3, supplierId: "SUP-001" },
  { id: "ITEM-003", name: "Receipt Printer RP-80", sku: "PRT-RP80-003", damageIn: 0, supplierId: "SUP-001" },
  { id: "ITEM-004", name: "Cash Drawer CD-410", sku: "DRW-CD410-005", damageIn: 1, supplierId: "SUP-001" },
  { id: "ITEM-005", name: "Card Reader CR-500", sku: "CR-500-2024", damageIn: 0, supplierId: "SUP-001" },
  { id: "ITEM-006", name: "Thermal Paper Rolls", sku: "TPR-100-2024", damageIn: 5, supplierId: "SUP-002" },
  { id: "ITEM-007", name: "Display Stand DS-15", sku: "DS-15-2024", damageIn: 2, supplierId: "SUP-002" },
  { id: "ITEM-008", name: "Power Adapter PA-12V", sku: "PA-12V-2024", damageIn: 0, supplierId: "SUP-002" },
  { id: "ITEM-009", name: "Network Switch NS-8", sku: "NS-8-2024", damageIn: 1, supplierId: "SUP-003" },
  { id: "ITEM-010", name: "Ethernet Cable Cat6", sku: "EC-CAT6-10M", damageIn: 4, supplierId: "SUP-003" },
  { id: "ITEM-011", name: "USB Hub 4-Port", sku: "USB-HUB-4P", damageIn: 0, supplierId: "SUP-004" },
  { id: "ITEM-012", name: "Wireless Keyboard WK-100", sku: "WK-100-2024", damageIn: 2, supplierId: "SUP-005" },
  { id: "ITEM-013", name: "Wireless Mouse WM-200", sku: "WM-200-2024", damageIn: 3, supplierId: "SUP-006" },
];

interface SupplierReturnOrder {
  id: string;
  merchantSource: string;
  itemsReturned: number;
  [key: string]: unknown;
}

interface SupplierReturnFlowProps {
  order: SupplierReturnOrder;
  onBack?: () => void;
}

interface ItemReturnQty {
  itemId: string;
  returnQty: number;
}

export function SupplierReturnFlow({ order, onBack }: SupplierReturnFlowProps) {
  // Step management
  const [openAccordion, setOpenAccordion] = useState<string>("step-1");
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);

  // Supplier selection state
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>("");
  const [supplierSearchQuery, setSupplierSearchQuery] = useState("");

  // Item selection state
  const [selectedItemIds, setSelectedItemIds] = useState<Set<string>>(new Set());
  const [itemReturnQtys, setItemReturnQtys] = useState<ItemReturnQty[]>([]);

  // Generate return label in SUP-RET-YYYY-XXXXX format
  const [returnLabel] = useState(() => {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    return `SUP-RET-${year}-${randomNum}`;
  });

  // Label generated state
  const [returnLabelGenerated, setReturnLabelGenerated] = useState(false);

  // Filtered suppliers based on search
  const filteredSuppliers = useMemo(() => {
    if (!supplierSearchQuery) return mockSuppliers;
    const query = supplierSearchQuery.toLowerCase();
    return mockSuppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.id.toLowerCase().includes(query) ||
        s.location.toLowerCase().includes(query)
    );
  }, [supplierSearchQuery]);

  // Get selected supplier
  const selectedSupplier = mockSuppliers.find((s) => s.id === selectedSupplierId);

  // Get supplier items for selected supplier
  const supplierItems = useMemo(() => {
    return mockSupplierItems.filter((item) => item.supplierId === selectedSupplierId);
  }, [selectedSupplierId]);

  // Step helpers
  const isStepComplete = (step: string) => completedSteps.has(step);
  const isStepAccessible = (step: string) => {
    const stepNum = parseInt(step.split("-")[1]);
    if (stepNum === 1) return true;
    return completedSteps.has(`step-${stepNum - 1}`);
  };

  // Get return quantity for an item
  const getReturnQty = (itemId: string) => {
    const found = itemReturnQtys.find((i) => i.itemId === itemId);
    return found ? found.returnQty : 0;
  };

  // Get total items being returned
  const getTotalReturnItems = () => {
    return itemReturnQtys.reduce((sum, item) => sum + item.returnQty, 0);
  };

  // Handlers
  const handleSupplierSelect = (supplierId: string) => {
    setSelectedSupplierId(supplierId);
    // Reset item selections when supplier changes
    setSelectedItemIds(new Set());
    setItemReturnQtys([]);
    toast.success("Supplier selected", {
      description: mockSuppliers.find((s) => s.id === supplierId)?.name,
    });
  };

  const handleSupplierConfirm = () => {
    if (!selectedSupplierId) {
      toast.error("Please select a supplier");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-1"));
    setOpenAccordion("step-2");
  };

  const handleItemCheckboxToggle = (itemId: string, damageIn: number) => {
    setSelectedItemIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
        // Remove from return quantities
        setItemReturnQtys((qtys) => qtys.filter((q) => q.itemId !== itemId));
      } else {
        newSet.add(itemId);
        // Add to return quantities with default of max available
        setItemReturnQtys((qtys) => [...qtys, { itemId, returnQty: damageIn }]);
      }
      return newSet;
    });
  };

  const handleUpdateReturnQuantity = (itemId: string, change: number, maxQty: number) => {
    setItemReturnQtys((prev) =>
      prev.map((item) => {
        if (item.itemId === itemId) {
          const newQty = Math.max(0, Math.min(maxQty, item.returnQty + change));
          return { ...item, returnQty: newQty };
        }
        return item;
      })
    );
  };

  const handleReturnQuantityInputChange = (itemId: string, value: string, maxQty: number) => {
    if (value === "") {
      setItemReturnQtys((prev) =>
        prev.map((item) =>
          item.itemId === itemId ? { ...item, returnQty: 0 } : item
        )
      );
      return;
    }

    const numValue = parseInt(value, 10);
    if (isNaN(numValue) || numValue < 0) return;

    const clampedValue = Math.min(numValue, maxQty);
    setItemReturnQtys((prev) =>
      prev.map((item) =>
        item.itemId === itemId ? { ...item, returnQty: clampedValue } : item
      )
    );
  };

  const handleItemsConfirm = () => {
    // Validate that at least one item has return quantity > 0
    const hasSelection = itemReturnQtys.some((item) => item.returnQty > 0);

    if (!hasSelection) {
      toast.error("Please select at least one item to return");
      return;
    }

    setCompletedSteps((prev) => new Set(prev).add("step-2"));
    setOpenAccordion("step-3");
  };

  const handleSummaryConfirm = () => {
    setCompletedSteps((prev) => new Set(prev).add("step-3"));
    setOpenAccordion("step-4");
    setReturnLabelGenerated(true);
    toast.success("Return label generated successfully!");
  };

  // Handle print label
  const handlePrintLabel = () => {
    console.log("Printing return label:", returnLabel);
    toast.success("Return label sent to printer", {
      description: `Label ${returnLabel} ready for printing`
    });
  };

  // Handle complete return process
  const handleCompleteReturn = () => {
    // Update inventory
    console.log("=== Supplier Return Process Completed ===");
    console.log("Order ID:", order.id);
    console.log("Return Label:", returnLabel);
    console.log("Supplier:", selectedSupplier?.name);
    console.log("\n--- Items Returned ---");

    itemReturnQtys.forEach((item, index) => {
      const supplierItem = mockSupplierItems.find((si) => si.id === item.itemId);
      if (supplierItem && item.returnQty > 0) {
        console.log(`[${index + 1}] Returned ${item.returnQty}x ${supplierItem.name} (SKU: ${supplierItem.sku})`);
      }
    });

    console.log("\nCompleted At:", new Date().toISOString());
    console.log("=========================================");

    // Show success toast
    toast.success("Supplier return processed successfully", {
      description: `${getTotalReturnItems()} item(s) returned to ${selectedSupplier?.name}`
    });

    // Navigate back
    if (onBack) {
      onBack();
    }
  };

  if (!order) return null;

  // Page content (shared between dialog and page modes)
  const pageContent = (
    <Accordion
      type="single"
      collapsible
      value={openAccordion}
      onValueChange={setOpenAccordion}
      className="space-y-4"
    >
      {/* Step 1: Select Supplier */}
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
                <Building className="w-5 h-5" />
              )}
            </div>
            <div className="text-left">
              <div className="font-medium text-foreground">Step 1: Select Supplier</div>
              <div className="text-xs text-muted-foreground font-normal">
                {selectedSupplier
                  ? `${selectedSupplier.name} (${selectedSupplier.id})`
                  : "Choose the supplier for this return"}
              </div>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Search & Select Supplier</Label>
              <Select value={selectedSupplierId} onValueChange={handleSupplierSelect}>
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
                        placeholder="Search suppliers..."
                        value={supplierSearchQuery}
                        onChange={(e) => setSupplierSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  {filteredSuppliers.map((supplier) => (
                    <SelectItem key={supplier.id} value={supplier.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{supplier.name}</span>
                        <span className="text-xs text-muted-foreground ml-4">
                          ({supplier.id})
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedSupplierId && selectedSupplier && (
              <div className="p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-start gap-3">
                  <Building className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{selectedSupplier.name}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {selectedSupplier.location}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Mail className="w-3 h-3" />
                        {selectedSupplier.email}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="w-3 h-3" />
                        {selectedSupplier.phone}
                      </div>
                      <Badge variant="outline" className="text-xs w-fit">
                        {selectedSupplier.id}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <Button
              onClick={handleSupplierConfirm}
              disabled={!selectedSupplierId}
              className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              Continue to Items
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Step 2: Select Items to Return */}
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
                <Package className="w-5 h-5" />
              )}
            </div>
            <div className="text-left">
              <div className="font-medium text-foreground">Step 2: Select Items to Return</div>
              <div className="text-xs text-muted-foreground font-normal">
                {getTotalReturnItems() > 0
                  ? `${getTotalReturnItems()} item(s) selected for return`
                  : "Select items with in-warranty damage to return"}
              </div>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4 pt-4">
            {selectedSupplier && (
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg border">
                <Building className="w-4 h-4 text-[#747ED1]" />
                <span className="text-sm font-medium">{selectedSupplier.name}</span>
                <Badge variant="outline" className="text-xs ml-auto">
                  {supplierItems.length} items
                </Badge>
              </div>
            )}

            <AsyncDataContainer
              isLoading={isLoading}
            >
              <div className="space-y-3">
                {supplierItems.map((item) => {
                  const isDisabled = item.damageIn === 0;
                  const isSelected = selectedItemIds.has(item.id);
                  const returnQty = getReturnQty(item.id);

                  return (
                    <Card
                    key={item.id}
                    className={`border-border ${
                      isSelected ? 'border-[#747ED1] bg-gradient-to-br from-purple-50/30 to-blue-50/30 dark:from-purple-950/20 dark:to-blue-950/20' : ''
                    } ${isDisabled ? 'opacity-50' : ''}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => handleItemCheckboxToggle(item.id, item.damageIn)}
                          disabled={isDisabled}
                          className="mt-1"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium">{item.name}</div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-muted-foreground">{item.sku}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-3">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">Damage (In Warranty):</span>
                              <Badge
                                variant={item.damageIn > 0 ? "default" : "outline"}
                                className={`text-xs ${item.damageIn > 0 ? 'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400' : ''}`}
                              >
                                {item.damageIn}
                              </Badge>
                            </div>
                          </div>

                          {/* Quantity Controls - Only show if selected */}
                          {isSelected && (
                            <div className="mt-4 p-3 bg-card rounded-lg border border-border">
                              <div className="flex items-center gap-2 mb-2">
                                <Package className="w-4 h-4 text-purple-600" />
                                <span className="text-sm font-medium text-foreground">Return Quantity</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateReturnQuantity(item.id, -1, item.damageIn)}
                                  disabled={returnQty === 0}
                                  className="h-8 w-8 p-0"
                                >
                                  <Minus className="w-3 h-3" />
                                </Button>
                                <Input
                                  type="number"
                                  min="0"
                                  max={item.damageIn}
                                  value={returnQty || ""}
                                  onChange={(e) => handleReturnQuantityInputChange(item.id, e.target.value, item.damageIn)}
                                  className="w-16 h-8 text-center p-0 border focus-visible:ring-1 focus-visible:ring-offset-0 font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                />
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateReturnQuantity(item.id, 1, item.damageIn)}
                                  disabled={returnQty >= item.damageIn}
                                  className="h-8 w-8 p-0"
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                                <span className="text-xs text-muted-foreground ml-2">
                                  of {item.damageIn} available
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
            </AsyncDataContainer>

            <Button
              onClick={handleItemsConfirm}
              disabled={getTotalReturnItems() === 0}
              className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              Continue to Review Summary
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Step 3: Review Summary */}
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
                <FileText className="w-5 h-5" />
              )}
            </div>
            <div className="text-left">
              <div className="font-medium text-foreground">Step 3: Review Summary</div>
              <div className="text-xs text-muted-foreground font-normal">
                Verify supplier and item details before generating label
              </div>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-4 pt-4">
            {/* Supplier Details */}
            {selectedSupplier && (
              <Card className="border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-950/20 dark:to-purple-950/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Building className="w-4 h-4 text-blue-600" />
                    Supplier Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Supplier Name:</span>
                    <span className="font-medium">{selectedSupplier.name}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Supplier ID:</span>
                    <Badge variant="outline" className="text-xs">
                      {selectedSupplier.id}
                    </Badge>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      Location:
                    </span>
                    <span className="font-medium text-right max-w-[60%]">{selectedSupplier.location}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      Phone:
                    </span>
                    <span className="font-medium">{selectedSupplier.phone}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      Email:
                    </span>
                    <span className="font-medium">{selectedSupplier.email}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Items Being Returned */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Package className="w-4 h-4 text-purple-600" />
                  Items Being Returned
                  <Badge variant="outline" className="ml-auto text-xs">
                    {getTotalReturnItems()} item(s)
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {itemReturnQtys
                    .filter((item) => item.returnQty > 0)
                    .map((item) => {
                      const supplierItem = mockSupplierItems.find((si) => si.id === item.itemId);
                      return supplierItem ? (
                        <div key={item.itemId} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex-1">
                            <div className="text-sm font-medium">{supplierItem.name}</div>
                            <div className="text-xs text-muted-foreground">{supplierItem.sku}</div>
                          </div>
                          <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400">
                            {item.returnQty} unit(s)
                          </Badge>
                        </div>
                      ) : null;
                    })}
                </div>
              </CardContent>
            </Card>

            {/* Return Info */}
            <Card className="bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/50 dark:to-slate-900/50">
              <CardContent className="p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Return ID:</span>
                  <span className="font-medium">{order.id}</span>
                </div>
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

      {/* Step 4: Generate Return Label & Complete */}
      <AccordionItem value="step-4" className="border rounded-lg px-4 bg-card">
        <AccordionTrigger
          disabled={!isStepAccessible("step-4")}
          className="hover:no-underline"
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                returnLabelGenerated
                  ? "bg-transparent dark:bg-green-950/30 text-green-700"
                  : isStepAccessible("step-4")
                  ? "bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {returnLabelGenerated ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <Printer className="w-5 h-5" />
              )}
            </div>
            <div className="text-left">
              <div className="font-medium text-foreground">Step 4: Generate Return Label</div>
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
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-950/30 dark:to-emerald-950/30 rounded-full flex items-center justify-center mb-4">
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
                    alt="Supplier return shipping label preview"
                    className="max-w-md h-auto object-contain mx-auto"
                  />
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-t border-border">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Label ID: {returnLabel}</span>
                    <Badge variant="outline" className="text-xs bg-card">
                      Ready to Print
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Return Summary */}
            <Card className="bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/50 dark:to-slate-900/50">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Return Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Supplier:</span>
                  <span className="font-medium">{selectedSupplier?.name}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Return ID:</span>
                  <span className="font-medium">{order.id}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Label Number:</span>
                  <span className="font-medium font-mono">{returnLabel}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items:</span>
                  <span className="font-medium">{getTotalReturnItems()} item(s)</span>
                </div>
                <Separator />
                {/* Item Details */}
                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground">Items Being Returned:</span>
                  {itemReturnQtys
                    .filter((item) => item.returnQty > 0)
                    .map((item) => {
                      const supplierItem = mockSupplierItems.find((si) => si.id === item.itemId);
                      return supplierItem ? (
                        <div key={item.itemId} className="flex items-center justify-between text-xs bg-card p-2 rounded">
                          <span className="text-foreground">{supplierItem.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {item.returnQty}
                          </Badge>
                        </div>
                      ) : null;
                    })}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handlePrintLabel}
              >
                <Printer className="w-4 h-4 mr-2" />
                Print Label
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
              onClick={handleCompleteReturn}
              className="w-full bg-gradient-to-br from-[#568EF5] to-[#4B36BF]"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Complete and Notify Supplier
            </Button>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );

  // Render as full page
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-purple-600" />
                <h1 className="text-2xl font-medium text-foreground">Process Supplier Return</h1>
              </div>
              <p className="text-sm text-muted-foreground">
                Return defective or incorrect items to supplier - {order.id}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => onBack && onBack()}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Inventory
          </Button>
        </div>

        {/* Page Content */}
        {pageContent}
      </div>
    </div>
  );
}
