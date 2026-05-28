import { useState, useMemo, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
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
  ArrowLeft,
  CheckCircle,
  Package,
  Store,
  ShoppingBag,
  FileText,
  Plus,
  Minus,
  X,
  User,
  Mail,
  Phone,
  MapPin,
  AlertCircle,
  UserPlus,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface CreateOrderPageProps {
  onBack: () => void;
}

interface Merchant {
  id: string;
  name: string;
  location: string;
  contactPerson: string;
  email: string;
  phone: string;
}

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stockAvailable: number;
}

interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  // Exchange-specific fields
  isExchange?: boolean;
  originalProductName?: string;
  originalProductSKU?: string;
  originalPrice?: number;
  originalQuantity?: number;
  priceDifference?: number;
}

// Initial Mock Data
const initialMockMerchants: Merchant[] = [
  { id: "M001", name: "Downtown Coffee Shop", location: "123 Main St, Downtown", contactPerson: "John Smith", email: "john@coffee.com", phone: "+1 (555) 123-4567" },
  { id: "M002", name: "Urban Bistro Restaurant", location: "456 Park Ave, Midtown", contactPerson: "Sarah Johnson", email: "sarah@urbanbistro.com", phone: "+1 (555) 234-5678" },
  { id: "M003", name: "Tech Store Plus", location: "789 Tech Blvd, North", contactPerson: "Mike Chen", email: "mike@techstore.com", phone: "+1 (555) 345-6789" },
  { id: "M004", name: "Fashion Boutique", location: "321 Style St, West", contactPerson: "Emma Davis", email: "emma@fashion.com", phone: "+1 (555) 456-7890" },
  { id: "M005", name: "Grocery Mart Express", location: "654 Market Rd, South", contactPerson: "David Lee", email: "david@grocery.com", phone: "+1 (555) 567-8901" },
];

const mockProducts: Product[] = [
  { id: "PROD-001", sku: "CLV-MINI-001", name: "Clover Mini POS Terminal", category: "POS Terminals", price: 599.0, stockAvailable: 45 },
  { id: "PROD-002", sku: "CLV-FLEX-002", name: "Clover Flex Portable POS", category: "POS Terminals", price: 499.0, stockAvailable: 32 },
  { id: "PROD-003", sku: "PRT-RP80-003", name: "Receipt Printer RP-80", category: "Printers", price: 149.0, stockAvailable: 67 },
  { id: "PROD-004", sku: "SCN-BS100-004", name: "Barcode Scanner BS-100", category: "Scanners", price: 89.0, stockAvailable: 88 },
  { id: "PROD-005", sku: "DRW-CD410-005", name: "Cash Drawer CD-410", category: "Accessories", price: 129.0, stockAvailable: 120 },
  { id: "PROD-006", sku: "CLV-STATION-006", name: "Clover Station Pro", category: "POS Terminals", price: 1299.0, stockAvailable: 15 },
  { id: "PROD-007", sku: "CRD-CR200-007", name: "Card Reader CR-200", category: "Accessories", price: 59.0, stockAvailable: 200 },
  { id: "PROD-008", sku: "TAB-STAND-008", name: "Tablet POS Stand", category: "Accessories", price: 79.0, stockAvailable: 55 },
];

export function CreateOrderPage({ onBack }: CreateOrderPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [openAccordion, setOpenAccordion] = useState<string>("step-1");
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  // Merchants list state
  const [merchants, setMerchants] = useState<Merchant[]>(initialMockMerchants);

  // Step 1: Merchant Selection
  const [selectedMerchantId, setSelectedMerchantId] = useState<string>("");
  const [merchantSearchQuery, setMerchantSearchQuery] = useState("");

  // New Merchant Dialog
  const [showAddMerchantDialog, setShowAddMerchantDialog] = useState(false);
  const [newMerchant, setNewMerchant] = useState<Omit<Merchant, "id">>({
    name: "",
    location: "",
    contactPerson: "",
    email: "",
    phone: "",
  });

  // Step 2: Products Selection
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [merchantOwes, setMerchantOwes] = useState<number>(0);
  const [returnOrderId, setReturnOrderId] = useState<string>("");

  // Step 3: Order Details
  const [shippingAddress, setShippingAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");

  // Step 4: Review & Confirmation
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load prefilled order data from localStorage (from return exchange flow)
  useEffect(() => {
    const prefilledData = localStorage.getItem("prefilledOrderData");
    if (prefilledData) {
      try {
        const data = JSON.parse(prefilledData);

        // Find or create merchant based on merchantName
        let merchant = merchants.find(m => m.name === data.merchantName);

        if (!merchant) {
          // Create a new merchant with the return order details
          const newId = `M${String(merchants.length + 1).padStart(3, '0')}`;
          merchant = {
            id: newId,
            name: data.merchantName,
            location: data.merchantLocation || data.shippingAddress,
            contactPerson: "From Return",
            email: `contact@${data.merchantName.toLowerCase().replace(/\s+/g, '')}.com`,
            phone: "+1 (555) 000-0000"
          };
          setMerchants([...merchants, merchant]);
        }

        // Set merchant
        setSelectedMerchantId(merchant.id);
        setShippingAddress(data.shippingAddress || data.merchantLocation);

        // Set merchant owes and return order id
        if (data.merchantOwes && data.merchantOwes > 0) {
          setMerchantOwes(data.merchantOwes);
        }
        if (data.returnOrderId) {
          setReturnOrderId(data.returnOrderId);
        }

        // Set order items from replacement products
        const items: OrderItem[] = data.items.map((item: { name: string; sku: string; quantity: number; price: number }, index: number) => ({
          productId: `PREFILLED-${index}`,
          sku: item.sku,
          name: item.name,
          category: "Replacement Items",
          quantity: item.quantity,
          price: item.price,
          isExchange: (item as any).isExchange || false,
          originalProductName: (item as any).originalProductName,
          originalProductSKU: (item as any).originalProductSKU,
          originalPrice: (item as any).originalPrice,
          originalQuantity: (item as any).originalQuantity,
          priceDifference: (item as any).priceDifference
        }));
        setOrderItems(items);

        // Set special instructions with return context
        setSpecialInstructions(data.notes || "");

        // Mark steps as complete - all 3 steps since shipping address is prefilled
        setCompletedSteps(new Set(["step-1", "step-2", "step-3"]));
        setOpenAccordion("step-4");

        // Show toast notification
        toast.success("Order prefilled from return exchange", {
          description: `Replacement order for ${data.returnOrderId} - Ready for review`
        });

        // Clear localStorage after loading
        localStorage.removeItem("prefilledOrderData");
      } catch (error) {
        console.error("Error loading prefilled order data:", error);
        localStorage.removeItem("prefilledOrderData");
      }
    }
  }, []);

  const selectedMerchant = merchants.find((m) => m.id === selectedMerchantId);

  const filteredMerchants = useMemo(() => {
    if (!merchantSearchQuery.trim()) return merchants;
    const query = merchantSearchQuery.toLowerCase();
    return merchants.filter(
      (merchant) =>
        merchant.name.toLowerCase().includes(query) ||
        merchant.id.toLowerCase().includes(query) ||
        merchant.location.toLowerCase().includes(query)
    );
  }, [merchantSearchQuery, merchants]);

  const filteredProducts = useMemo(() => {
    if (!productSearchQuery.trim()) return mockProducts;
    const query = productSearchQuery.toLowerCase();
    return mockProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }, [productSearchQuery]);

  const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);
  const baseValue = orderItems.reduce((sum, item) => {
    // For exchange items, the order value is $0 (already handled in return)
    if (item.isExchange) {
      return sum + 0;
    }
    // For regular items, use full price
    return sum + (item.quantity * item.price);
  }, 0);
  // Add merchant owes amount to total (collected with this order)
  const totalValue = baseValue + merchantOwes;

  const isStepComplete = (step: string): boolean => {
    return completedSteps.has(step);
  };

  const isStepAccessible = (step: string): boolean => {
    if (step === "step-1") return true;
    if (step === "step-2") return completedSteps.has("step-1");
    if (step === "step-3") return completedSteps.has("step-2");
    if (step === "step-4") return completedSteps.has("step-3");
    return false;
  };

  const handleMerchantSelect = (merchantId: string) => {
    setSelectedMerchantId(merchantId);
    const merchant = merchants.find((m) => m.id === merchantId);
    if (merchant) {
      setShippingAddress(merchant.location);
    }
  };

  const handleAddNewMerchant = () => {
    // Validate all fields
    if (!newMerchant.name.trim()) {
      toast.error("Please enter merchant name");
      return;
    }
    if (!newMerchant.contactPerson.trim()) {
      toast.error("Please enter contact person name");
      return;
    }
    if (!newMerchant.email.trim()) {
      toast.error("Please enter email address");
      return;
    }
    if (!newMerchant.phone.trim()) {
      toast.error("Please enter phone number");
      return;
    }
    if (!newMerchant.location.trim()) {
      toast.error("Please enter location");
      return;
    }

    // Generate new merchant ID
    const newId = `M${String(merchants.length + 1).padStart(3, '0')}`;

    const merchantToAdd: Merchant = {
      id: newId,
      ...newMerchant,
    };

    // Add to merchants list
    setMerchants([...merchants, merchantToAdd]);

    // Auto-select the new merchant
    setSelectedMerchantId(newId);
    setShippingAddress(merchantToAdd.location);

    // Reset form and close dialog
    setNewMerchant({
      name: "",
      location: "",
      contactPerson: "",
      email: "",
      phone: "",
    });
    setShowAddMerchantDialog(false);

    toast.success(`Merchant "${merchantToAdd.name}" added successfully!`);
  };

  const handleCancelAddMerchant = () => {
    setNewMerchant({
      name: "",
      location: "",
      contactPerson: "",
      email: "",
      phone: "",
    });
    setShowAddMerchantDialog(false);
  };

  const handleAddProduct = (product: Product) => {
    const existingItemIndex = orderItems.findIndex(item => item.productId === product.id);

    if (existingItemIndex >= 0) {
      const updatedItems = [...orderItems];
      if (updatedItems[existingItemIndex].quantity < product.stockAvailable) {
        updatedItems[existingItemIndex].quantity += 1;
        setOrderItems(updatedItems);
        toast.success(`Increased quantity for ${product.name}`);
      } else {
        toast.error(`Maximum stock available: ${product.stockAvailable}`);
      }
    } else {
      const newItem: OrderItem = {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        category: product.category,
        quantity: 1,
        price: product.price,
      };
      setOrderItems([...orderItems, newItem]);
      toast.success(`Added ${product.name} to order`);
    }
  };

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;

    if (newQuantity < 1) {
      handleRemoveProduct(productId);
      return;
    }

    if (newQuantity > product.stockAvailable) {
      toast.error(`Maximum stock available: ${product.stockAvailable}`);
      return;
    }

    setOrderItems(items =>
      items.map(item =>
        item.productId === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleQuantityInputChange = (productId: string, value: string) => {
    // Allow empty string for user to clear and retype
    if (value === "") {
      setOrderItems(items =>
        items.map(item =>
          item.productId === productId ? { ...item, quantity: 0 } : item
        )
      );
      return;
    }

    // Parse the input value
    const numValue = parseInt(value, 10);

    // Validate it's a valid number
    if (isNaN(numValue)) {
      return;
    }

    // Update with validation
    handleUpdateQuantity(productId, numValue);
  };

  const handleRemoveProduct = (productId: string) => {
    setOrderItems(items => items.filter(item => item.productId !== productId));
    toast.info("Product removed from order");
  };

  const handleCompleteStep1 = () => {
    if (!selectedMerchantId) {
      toast.error("Please select a merchant");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-1"));
    setOpenAccordion("step-2");
    toast.success("Merchant selected successfully");
  };

  const handleCompleteStep2 = () => {
    if (orderItems.length === 0) {
      toast.error("Please add at least one product");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-2"));
    setOpenAccordion("step-3");
    toast.success("Products added successfully");
  };

  const handleCompleteStep3 = () => {
    if (!shippingAddress.trim()) {
      toast.error("Please provide a shipping address");
      return;
    }
    setCompletedSteps((prev) => new Set(prev).add("step-3"));
    setOpenAccordion("step-4");
    toast.success("Order details confirmed");
  };

  const handleSubmitOrder = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    const orderId = `ORD-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;

    toast.success("Order created successfully!", {
      description: `Order ID: ${orderId}`,
    });

    setIsSubmitting(false);

    // Wait a moment then redirect
    setTimeout(() => {
      onBack();
    }, 1500);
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
                <Package className="w-6 h-6 text-[#747ED1]" />
                <h1 className="text-2xl font-bold text-foreground">Create New Order</h1>
              </div>
              <p className="text-sm text-muted-foreground">
                Create and process orders for merchants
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
          <AccordionItem value="step-1" className="border rounded-lg px-4">
            <AccordionTrigger
              disabled={!isStepAccessible("step-1")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-1")
                      ? "text-green-600 dark:text-green-500"
                      : "text-[#568EF5]"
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
                      : "Choose the merchant for this order"}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Search & Select Merchant</Label>
                  <div className="flex items-center gap-2">
                    <Select value={selectedMerchantId} onValueChange={handleMerchantSelect}>
                      <SelectTrigger className="relative flex-1">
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
                    <Button
                      variant="outline"
                      size="default"
                      onClick={() => setShowAddMerchantDialog(true)}
                      className="gap-2 flex-shrink-0"
                    >
                      <UserPlus className="w-4 h-4" />
                      Add New
                    </Button>
                  </div>
                </div>

                {selectedMerchant && (
                  <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-foreground mb-3">Merchant Details</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Store className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="text-muted-foreground">Business Name</div>
                            <div className="font-medium text-foreground">{selectedMerchant.name}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <User className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="text-muted-foreground">Contact Person</div>
                            <div className="font-medium text-foreground">{selectedMerchant.contactPerson}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Mail className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="text-muted-foreground">Email</div>
                            <div className="font-medium text-foreground">{selectedMerchant.email}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Phone className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="text-muted-foreground">Phone</div>
                            <div className="font-medium text-foreground">{selectedMerchant.phone}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="text-muted-foreground">Location</div>
                            <div className="font-medium text-foreground">{selectedMerchant.location}</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={handleCompleteStep1}
                    disabled={!selectedMerchantId}
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  >
                    Continue to Products
                  </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 2: Product Selection */}
          <AccordionItem value="step-2" className="border rounded-lg px-4">
            <AccordionTrigger
              disabled={!isStepAccessible("step-2")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-2")
                      ? "text-green-600 dark:text-green-500"
                      : "text-[#568EF5]"
                  }`}
                >
                  {isStepComplete("step-2") ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <ShoppingBag className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 2: Select Products</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    {orderItems.length > 0
                      ? `${orderItems.length} product(s) selected, ${totalItems} total items`
                      : "Add products to the order"}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Search Products</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search by product name, SKU, or category..."
                      value={productSearchQuery}
                      onChange={(e) => setProductSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="border rounded-lg p-4 space-y-2 max-h-80 overflow-y-auto">
                  <h3 className="font-semibold text-foreground mb-3">Available Products</h3>
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors"
                      onClick={() => handleAddProduct(product)}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{product.name}</h4>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                          <span>SKU: {product.sku}</span>
                          <span>•</span>
                          <span>{product.category}</span>
                          <span>•</span>
                          <span className="text-foreground font-medium">${product.price.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="text-xs">
                          Stock: {product.stockAvailable}
                        </Badge>
                        <Button size="sm" variant="outline">
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {orderItems.length > 0 && (
                  <div className="border rounded-lg p-4 space-y-3 bg-transparent dark:bg-blue-950/10">
                    <h3 className="font-semibold text-foreground">Selected Products</h3>
                    {orderItems.map((item) => (
                      <div key={item.productId} className={`p-3 bg-card border rounded-lg ${item.isExchange ? 'border-amber-200 dark:border-amber-800' : 'border-blue-200 dark:border-blue-800'}`}>
                        {/* Exchange Item - Show breakdown */}
                        {item.isExchange ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border-amber-300 text-[10px]">
                                    Exchange Item
                                  </Badge>
                                </div>
                                <h4 className="font-medium text-foreground mt-1">{item.name}</h4>
                                <div className="text-sm text-muted-foreground">
                                  SKU: {item.sku}
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0 text-destructive"
                                onClick={() => handleRemoveProduct(item.productId)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>

                            <div className="pl-2 border-l-2 border-amber-300 dark:border-amber-700 space-y-1 text-sm">
                              <div className="flex justify-between text-red-600 dark:text-red-400">
                                <span>Returned: {item.originalProductName}</span>
                                <span>-${((item.originalPrice || 0) * (item.originalQuantity || 0)).toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between text-green-600 dark:text-green-400">
                                <span>Replacement: {item.quantity}x {item.name}</span>
                                <span>+${(item.quantity * item.price).toFixed(2)}</span>
                              </div>
                              <Separator className="my-1" />
                              <div className={`flex justify-between font-medium ${(item.priceDifference || 0) > 0 ? 'text-amber-700 dark:text-amber-400' : 'text-green-600 dark:text-green-400'}`}>
                                <span>Net Difference:</span>
                                <span>{(item.priceDifference || 0) > 0 ? '+' : ''}${(item.priceDifference || 0).toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between text-blue-600 dark:text-blue-400 font-semibold text-xs mt-1 pt-1 border-t border-blue-200 dark:border-blue-800">
                                <span>Payment Status:</span>
                                <span>✓ Already Collected</span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* Regular Item - Standard display */
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-foreground">{item.name}</h4>
                              <div className="text-sm text-muted-foreground">
                                SKU: {item.sku} • {item.category}
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="text-right mr-3">
                                <div className="text-sm text-muted-foreground">Unit Price</div>
                                <div className="font-medium text-foreground">${item.price.toFixed(2)}</div>
                              </div>
                              <div className="flex items-center gap-1 border rounded-lg p-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 w-7 p-0"
                                  onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                                >
                                  <Minus className="w-3 h-3" />
                                </Button>
                                <Input
                                  type="number"
                                  min="1"
                                  max={mockProducts.find(p => p.id === item.productId)?.stockAvailable || 999}
                                  value={item.quantity || ""}
                                  onChange={(e) => handleQuantityInputChange(item.productId, e.target.value)}
                                  className="w-12 h-7 text-center p-0 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                />
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 w-7 p-0"
                                  onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                              </div>
                              <div className="text-right min-w-[80px]">
                                <div className="text-sm text-muted-foreground">Total</div>
                                <div className="font-semibold text-foreground">${(item.quantity * item.price).toFixed(2)}</div>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0 text-destructive"
                                onClick={() => handleRemoveProduct(item.productId)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    <Separator />
                    {merchantOwes > 0 && (
                      <div className="flex justify-between items-center text-amber-700 dark:text-amber-500">
                        <span className="flex items-center gap-1">
                          <span>Amount Owed from Return</span>
                          <span className="text-xs text-muted-foreground">({returnOrderId})</span>
                        </span>
                        <span className="font-semibold">${merchantOwes.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center font-semibold text-foreground">
                      <span>Order Total ({totalItems} items)</span>
                      <span className="text-lg">${totalValue.toFixed(2)}</span>
                    </div>
                    {merchantOwes > 0 && (
                      <div className="text-xs text-muted-foreground text-right">
                        Includes ${merchantOwes.toFixed(2)} balance from exchange
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={handleCompleteStep2}
                    disabled={orderItems.length === 0}
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  >
                    Continue to Order Details
                  </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 3: Order Details */}
          <AccordionItem value="step-3" className="border rounded-lg px-4">
            <AccordionTrigger
              disabled={!isStepAccessible("step-3")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-3")
                      ? "text-green-600 dark:text-green-500"
                      : "text-[#568EF5]"
                  }`}
                >
                  {isStepComplete("step-3") ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 3: Order Details</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    {shippingAddress
                      ? `Shipping: ${shippingAddress.substring(0, 30)}${shippingAddress.length > 30 ? '...' : ''}`
                      : "Configure shipping address and instructions"}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="shippingAddress">Shipping Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-muted-foreground w-4 h-4" />
                    <Textarea
                      id="shippingAddress"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Enter complete shipping address..."
                      rows={3}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialInstructions">Special Instructions (Optional)</Label>
                  <Textarea
                    id="specialInstructions"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="Any special handling, packaging, or delivery instructions..."
                    rows={3}
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    onClick={handleCompleteStep3}
                    disabled={!shippingAddress.trim()}
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                  >
                    Continue to Review
                  </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Step 4: Review & Confirm */}
          <AccordionItem value="step-4" className="border rounded-lg px-4">
            <AccordionTrigger
              disabled={!isStepAccessible("step-4")}
              className="hover:no-underline"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isStepComplete("step-4")
                      ? "text-green-600 dark:text-green-500"
                      : "text-[#568EF5]"
                  }`}
                >
                  {isStepComplete("step-4") ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Package className="w-5 h-5" />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-foreground">Step 4: Review & Confirm</div>
                  <div className="text-xs text-muted-foreground font-normal">
                    Review order details before submission
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-6 pt-4">
                {/* Merchant Summary */}
                <Card className="bg-transparent dark:bg-blue-950/10 border-blue-200 dark:border-blue-800">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Store className="w-4 h-4" />
                      Merchant Information
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Business Name:</span>
                        <div className="font-medium text-foreground">{selectedMerchant?.name}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Merchant ID:</span>
                        <div className="font-medium text-foreground">{selectedMerchant?.id}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Contact Person:</span>
                        <div className="font-medium text-foreground">{selectedMerchant?.contactPerson}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Email:</span>
                        <div className="font-medium text-foreground">{selectedMerchant?.email}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Products Summary */}
                <Card className="bg-transparent dark:bg-purple-950/10 border-purple-200 dark:border-purple-800">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4" />
                      Order Items ({orderItems.length} products, {totalItems} total items)
                    </h3>
                    <div className="space-y-2">
                      {orderItems.map((item) => (
                        <div key={item.productId} className="flex justify-between text-sm p-2 bg-card rounded border">
                          <div>
                            <div className="font-medium text-foreground">{item.name}</div>
                            <div className="text-muted-foreground text-xs">
                              {item.sku} • Qty: {item.quantity} × ${item.price.toFixed(2)}
                            </div>
                          </div>
                          <div className="font-semibold text-foreground">${(item.quantity * item.price).toFixed(2)}</div>
                        </div>
                      ))}
                      <Separator />
                      {merchantOwes > 0 && (
                        <div className="flex justify-between text-sm text-amber-700 dark:text-amber-500 pt-1">
                          <span>Amount Owed from Return ({returnOrderId})</span>
                          <span className="font-semibold">${merchantOwes.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-semibold text-foreground pt-2">
                        <span>Total Value:</span>
                        <span className="text-lg">${totalValue.toFixed(2)}</span>
                      </div>
                      {orderItems.some(item => item.isExchange) && totalValue === 0 && (
                        <div className="mt-3 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <div className="text-xs text-green-700 dark:text-green-400">
                              <p className="font-medium mb-1">Payment Already Processed</p>
                              <p className="text-green-600 dark:text-green-500">
                                Exchange value was deducted from refund amount during return processing.
                                Remaining refund has been initiated to merchant.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                      {orderItems.some(item => item.isExchange) && merchantOwes > 0 && (
                        <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div className="text-xs text-amber-700 dark:text-amber-400">
                              <p className="font-medium mb-1">Payment Due with Order</p>
                              <p className="text-amber-600 dark:text-amber-500">
                                Merchant owes ${merchantOwes.toFixed(2)} for exchange upgrade.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Order Details Summary */}
                <Card className="bg-transparent dark:bg-green-950/10 border-green-200 dark:border-green-800">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Order Details
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Shipping Address:</span>
                        <div className="font-medium text-foreground mt-1">{shippingAddress}</div>
                      </div>
                      {specialInstructions && (
                        <div>
                          <span className="text-muted-foreground">Special Instructions:</span>
                          <div className="font-medium text-foreground mt-1">{specialInstructions}</div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Warning */}
                <Card className="bg-transparent dark:bg-yellow-950/10 border-yellow-200 dark:border-yellow-800">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-foreground mb-1">Please Review Carefully</p>
                        <p className="text-muted-foreground">
                          Once submitted, this order will be processed and assigned to the warehouse team.
                          Make sure all details are correct before confirming.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end gap-3 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setOpenAccordion("step-3")}
                    disabled={isSubmitting}
                  >
                    Edit Details
                  </Button>
                  <Button
                    onClick={handleSubmitOrder}
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Creating Order...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Confirm & Create Order
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Add New Merchant Dialog */}
      <Dialog open={showAddMerchantDialog} onOpenChange={setShowAddMerchantDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#747ED1]" />
              Add New Merchant
            </DialogTitle>
            <DialogDescription>
              Enter the details for the new merchant. All fields are required.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 p-6">
            <div className="space-y-2">
              <Label htmlFor="merchantName">
                Merchant Name <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="merchantName"
                  placeholder="Enter business name"
                  value={newMerchant.name}
                  onChange={(e) => setNewMerchant({ ...newMerchant, name: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactPerson">
                Contact Person <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="contactPerson"
                  placeholder="Enter contact person name"
                  value={newMerchant.contactPerson}
                  onChange={(e) => setNewMerchant({ ...newMerchant, contactPerson: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="merchantEmail">
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="merchantEmail"
                    type="email"
                    placeholder="email@example.com"
                    value={newMerchant.email}
                    onChange={(e) => setNewMerchant({ ...newMerchant, email: e.target.value })}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="merchantPhone">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="merchantPhone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={newMerchant.phone}
                    onChange={(e) => setNewMerchant({ ...newMerchant, phone: e.target.value })}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="merchantLocation">
                Location/Address <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-muted-foreground w-4 h-4" />
                <Textarea
                  id="merchantLocation"
                  placeholder="Enter complete address..."
                  value={newMerchant.location}
                  onChange={(e) => setNewMerchant({ ...newMerchant, location: e.target.value })}
                  rows={3}
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              onClick={handleAddNewMerchant}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Merchant
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </AsyncDataContainer>
  );
}
