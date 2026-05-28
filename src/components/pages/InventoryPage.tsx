import { useState, useEffect, useCallback } from "react";
import { Archive, Search, Filter, Plus, TrendingUp, TrendingDown, AlertCircle, Settings, UserCheck, Eye, Edit, Trash2, Package, Upload, Download, X, ChevronLeft, ChevronRight, Scan, MoreHorizontal, Undo2, Barcode, DollarSign, MapPin, FileText, Save, Hash, Layers, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { ScrollArea } from "../ui/scroll-area";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";
import { UserRole } from "../../App";
import { cn } from "../ui/utils";
import { validateScan, matchesItem } from "../../utils/scanning";
import { inventoryService } from "../../services/api";
import { USE_MOCK_DATA } from "../../config/api";

// Import flow components
import { SearchItemsFlow } from "../flows/inventory/SearchItemsFlow";
import { AssignCountFlow } from "../flows/task/AssignCountFlow";
import { AddItemFlow } from "../flows/inventory/AddItemFlow";
import { ConfigureInventoryFlow } from "../flows/inventory/ConfigureInventoryFlow";
import { LocateItemFlow } from "../flows/inventory/LocateItemFlow";
import { AdjustStockFlow } from "../flows/inventory/AdjustStockFlow";
import { MonitorInventoryFlow } from "../flows/inventory/MonitorInventoryFlow";
import { EditItemFlow } from "../flows/inventory/EditItemFlow";
import { ManageItemFlow } from "../flows/inventory/ManageItemFlow";
import { FilterInventoryFlow } from "../flows/inventory/FilterInventoryFlow";
import { FilterCategoryFlow } from "../flows/inventory/FilterCategoryFlow";
import { FilterStockStatusFlow } from "../flows/inventory/FilterStockStatusFlow";
import { FilterLocationFlow } from "../flows/inventory/FilterLocationFlow";
import { HardwareReceivingFlow } from "../flows/document/HardwareReceivingFlow";
import { ImportInventoryFlow } from "../flows/inventory/ImportInventoryFlow";
import { ExportInventoryFlow } from "../flows/inventory/ExportInventoryFlow";
import { ItemDetailsFlow } from "../flows/inventory/ItemDetailsFlow";
import { MarkObsoleteDamagedFlow } from "../flows/inventory/MarkObsoleteDamagedFlow";
import { InventoryActionFlow } from "../flows/inventory/InventoryActionFlow";
import { SupplierReturnFlow } from "../flows/return/SupplierReturnFlow";
import { AsyncDataContainer } from "../ui/async-data-container";

// Inventory Item type
interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  inStock: number;
  reserved: number;
  available: number;
  damageOutOfWarranty: number;
  damageInWarranty: number;
  reorderLevel: number;
  status: string;
  location: string;
  cost: string;
  value: string;
}

interface InventoryPageProps {
  currentRole: UserRole;
  onNavigateToReceiveInventory?: () => void;
}

// Supplier Return Order type
interface SupplierReturnOrder {
  id: string;
  items: Array<{
    productName: string;
    name: string;
    sku: string;
    quantity: number;
    condition: string;
  }>;
  supplierName: string;
  supplierEmail: string;
  supplierPhone: string;
  supplierAddress: string;
  returnReason: string;
  trackingStatus: string;
  returnStatus: string;
  createdDate: string;
}

// Mock data for fallback
const mockInventoryItems: InventoryItem[] = [
  {
    id: "INV-001",
    name: "POS Terminal Pro",
    sku: "PT-PRO-2024",
    category: "Terminals",
    inStock: 45,
    reserved: 12,
    available: 33,
    damageOutOfWarranty: 3,
    damageInWarranty: 2,
    reorderLevel: 20,
    status: "in-stock",
    location: "Zone A, Bin 15",
    cost: "$450.00",
    value: "$20,250"
  },
  {
    id: "INV-002",
    name: "Thermal Receipt Printer",
    sku: "TR-PRINT-80",
    category: "Printers",
    inStock: 8,
    reserved: 5,
    available: 3,
    damageOutOfWarranty: 1,
    damageInWarranty: 0,
    reorderLevel: 15,
    status: "low-stock",
    location: "Zone B, Bin 03",
    cost: "$150.00",
    value: "$1,200"
  },
  {
    id: "INV-003",
    name: "Barcode Scanner 2D",
    sku: "BC-2D-SCAN",
    category: "Scanners",
    inStock: 67,
    reserved: 18,
    available: 49,
    damageOutOfWarranty: 4,
    damageInWarranty: 1,
    reorderLevel: 25,
    status: "in-stock",
    location: "Zone A, Bin 22",
    cost: "$89.00",
    value: "$5,963"
  },
  {
    id: "INV-004",
    name: "Cash Drawer Standard",
    sku: "CD-STD-16",
    category: "Cash Drawers",
    inStock: 0,
    reserved: 0,
    available: 0,
    damageOutOfWarranty: 0,
    damageInWarranty: 0,
    reorderLevel: 10,
    status: "out-of-stock",
    location: "Zone C, Bin 08",
    cost: "$75.00",
    value: "$0"
  },
  {
    id: "INV-005",
    name: "Wireless Card Reader",
    sku: "WCR-BT-PRO",
    category: "Card Readers",
    inStock: 28,
    reserved: 8,
    available: 20,
    damageOutOfWarranty: 2,
    damageInWarranty: 1,
    reorderLevel: 15,
    status: "in-stock",
    location: "Zone B, Bin 12",
    cost: "$125.00",
    value: "$3,500"
  }
];

// Transform API inventory item to local format
function transformInventoryItem(raw: any): InventoryItem {
  return {
    id: raw.id || raw.uuid || '',
    name: raw.name || raw.product_name || '',
    sku: raw.sku || '',
    category: raw.category || '',
    inStock: raw.quantity ?? raw.inStock ?? 0,
    reserved: raw.reserved_quantity ?? raw.reserved ?? 0,
    available: raw.available_quantity ?? raw.available ?? (raw.quantity - (raw.reserved_quantity || 0)),
    damageOutOfWarranty: raw.damageOutOfWarranty ?? raw.damage_out_of_warranty ?? 0,
    damageInWarranty: raw.damageInWarranty ?? raw.damage_in_warranty ?? 0,
    reorderLevel: raw.reorder_point ?? raw.min_quantity ?? raw.minQuantity ?? raw.reorderLevel ?? 0,
    status: raw.stock_status || raw.status || 'in-stock',
    location: raw.bin_location || raw.location || `${raw.zone || ''}${raw.aisle ? ', ' + raw.aisle : ''}`,
    cost: raw.cost_price ? `$${raw.cost_price.toFixed(2)}` : raw.cost || '$0.00',
    value: raw.cost_price && raw.quantity ? `$${(raw.cost_price * raw.quantity).toLocaleString()}` : raw.value || '$0',
  };
}

export function InventoryPage({ currentRole, onNavigateToReceiveInventory }: InventoryPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [activeFlow, setActiveFlow] = useState<string | null>(null);
  const [selectedItemForMarking, setSelectedItemForMarking] = useState<InventoryItem | null>(null);
  const [categoryPopoverOpen, setCategoryPopoverOpen] = useState(false);
  const [statusPopoverOpen, setStatusPopoverOpen] = useState(false);
  const [locationPopoverOpen, setLocationPopoverOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // New state for InventoryActionFlow and SupplierReturnFlow
  const [showActionFlow, setShowActionFlow] = useState(false);
  const [actionFlowItem, setActionFlowItem] = useState<InventoryItem | null>(null);
  const [selectedSupplierReturn, setSelectedSupplierReturn] = useState<SupplierReturnOrder | null>(null);

  // State for editing item
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  // Scan states
  const [scanInput, setScanInput] = useState('');
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(null);

  // Filter states - All options selected by default
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'POS Terminals', 'Receipt Printers', 'Barcode Scanners', 'Cash Drawers', 'Payment Devices', 'Accessories', 'Cables & Connectors'
  ]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([
    'In Stock', 'Low Stock', 'Out of Stock', 'Overstocked', 'Reserved'
  ]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([
    'Zone A', 'Zone B', 'Zone C'
  ]);

  // Reset state when role changes
  useEffect(() => {
    setActiveFlow(null);
    setSelectedItemForMarking(null);
    setCategoryPopoverOpen(false);
    setStatusPopoverOpen(false);
    setLocationPopoverOpen(false);
    setCurrentPage(1);
    setShowActionFlow(false);
    setActionFlowItem(null);
    setSelectedSupplierReturn(null);
    setEditingItem(null);
    setScanInput('');
    setHighlightedItemId(null);
    setSelectedCategories(['POS Terminals', 'Receipt Printers', 'Barcode Scanners', 'Cash Drawers', 'Payment Devices', 'Accessories', 'Cables & Connectors']);
    setSelectedStatuses(['In Stock', 'Low Stock', 'Out of Stock', 'Overstocked', 'Reserved']);
    setSelectedLocations(['Zone A', 'Zone B', 'Zone C']);
  }, [currentRole]);

  // Category mapping from display name to data value
  const categoryMapping: { [key: string]: string } = {
    'POS Terminals': 'Terminals',
    'Receipt Printers': 'Printers',
    'Barcode Scanners': 'Scanners',
    'Cash Drawers': 'Cash Drawers',
    'Payment Devices': 'Card Readers',
    'Accessories': 'Accessories',
    'Cables & Connectors': 'Cables & Connectors'
  };

  // Status mapping from display name to data value
  const statusMapping: { [key: string]: string } = {
    'In Stock': 'in-stock',
    'Low Stock': 'low-stock',
    'Out of Stock': 'out-of-stock',
    'Overstocked': 'overstocked',
    'Reserved': 'reserved'
  };

  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(mockInventoryItems);

  // Fetch inventory from API
  const fetchInventory = useCallback(async () => {
    if (USE_MOCK_DATA) {
      setInventoryItems(mockInventoryItems);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await inventoryService.getInventory({
        page: currentPage,
        page_size: itemsPerPage,
        search: scanInput || undefined,
      });

      const apiItems = response.data.map(transformInventoryItem);

      if (apiItems.length > 0) {
        setInventoryItems(apiItems);
      } else {
        console.log("[Inventory] API returned empty, using mock data");
        setInventoryItems(mockInventoryItems);
      }
    } catch (err) {
      console.error("[Inventory] API error, falling back to mock data:", err);
      setError(err instanceof Error ? err : new Error("Failed to fetch inventory"));
      setInventoryItems(mockInventoryItems);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, scanInput]);

  // Fetch on mount and when dependencies change
  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  // Filter inventory items based on selected filters
  const filteredItems = inventoryItems.filter(item => {
    // Category filter
    if (selectedCategories.length > 0) {
      const matchesCategory = selectedCategories.some(displayName =>
        categoryMapping[displayName] === item.category
      );
      if (!matchesCategory) return false;
    }

    // Status filter
    if (selectedStatuses.length > 0) {
      const matchesStatus = selectedStatuses.some(displayName =>
        statusMapping[displayName] === item.status
      );
      if (!matchesStatus) return false;
    }

    // Location filter
    if (selectedLocations.length > 0) {
      const matchesLocation = selectedLocations.some(zone =>
        item.location.startsWith(zone)
      );
      if (!matchesLocation) return false;
    }

    return true;
  });

  // Calculate pagination using filtered items
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  // Handle category filter changes
  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories(prev => [...prev, category]);
    } else {
      setSelectedCategories(prev => prev.filter(c => c !== category));
    }
  };

  // Handle status filter changes
  const handleStatusChange = (status: string, checked: boolean) => {
    if (checked) {
      setSelectedStatuses(prev => [...prev, status]);
    } else {
      setSelectedStatuses(prev => prev.filter(s => s !== status));
    }
  };

  // Handle location filter changes
  const handleLocationChange = (location: string, checked: boolean) => {
    if (checked) {
      setSelectedLocations(prev => [...prev, location]);
    } else {
      setSelectedLocations(prev => prev.filter(l => l !== location));
    }
  };

  // Apply filters and close popover
  const handleApplyCategoryFilter = () => {
    setCurrentPage(1); // Reset to first page when filters change
    setCategoryPopoverOpen(false);
  };

  const handleApplyStatusFilter = () => {
    setCurrentPage(1); // Reset to first page when filters change
    setStatusPopoverOpen(false);
  };

  const handleApplyLocationFilter = () => {
    setCurrentPage(1); // Reset to first page when filters change
    setLocationPopoverOpen(false);
  };

  const handleDeleteItem = async (itemId: string, itemName: string) => {
    try {
      if (!USE_MOCK_DATA) {
        await inventoryService.adjustStock(itemId, {
          adjustment_type: 'subtraction',
          quantity: 0,
          reason: 'Item removed from inventory',
        });
      }

      setInventoryItems(prevItems => prevItems.filter(item => item.id !== itemId));

      toast.success("Item Deleted Successfully", {
        description: `${itemName} has been permanently removed from inventory.`
      });

      if (!USE_MOCK_DATA) {
        fetchInventory();
      }
    } catch (error) {
      console.error("Error deleting item:", error);
      toast.error("Delete Failed", {
        description: "Unable to delete the item. Please try again or contact support."
      });
    }
  };

  // Generate SUP-RET order for supplier returns
  const generateSupplierReturnOrder = (item: InventoryItem): SupplierReturnOrder => {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    const orderId = `SUP-RET-${year}-${randomNum}`;

    return {
      id: orderId,
      items: [
        {
          productName: item.name,
          name: item.name,
          sku: item.sku,
          quantity: 1,
          condition: "Damaged"
        }
      ],
      supplierName: "Default Supplier Inc.",
      supplierEmail: "returns@defaultsupplier.com",
      supplierPhone: "+1 (555) 123-4567",
      supplierAddress: "123 Supplier Way, San Francisco, CA 94105",
      returnReason: "Item damaged or defective",
      trackingStatus: "initiated",
      returnStatus: "initiated",
      createdDate: new Date().toISOString()
    };
  };

  // Handle barcode/QR scan
  const handleScan = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const scanned = scanInput.trim();

      // Validate scan input
      if (!validateScan(scanned)) {
        toast.error("Invalid Scan", {
          description: "Please enter a valid barcode or SKU (3-50 characters, alphanumeric)."
        });
        return;
      }

      // Search for item by SKU or ID
      const item = inventoryItems.find(i => matchesItem(scanned, i.sku, i.id));

      if (item) {
        // Item found - highlight and notify
        setHighlightedItemId(item.id);
        toast.success("Item Found", {
          description: `${item.name} (${item.sku}) - Location: ${item.location}`
        });

        // Clear highlight after 3 seconds
        setTimeout(() => {
          setHighlightedItemId(null);
        }, 3000);
      } else {
        // Item not found
        toast.error("Item Not Found", {
          description: "No item matches this barcode or SKU. Please check and try again."
        });
      }

      // Clear scan input
      setScanInput('');
    }
  };

  // Auto-scroll to highlighted item
  useEffect(() => {
    if (highlightedItemId) {
      const element = document.getElementById(`item-row-${highlightedItemId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [highlightedItemId]);

  const getStockStatus = (status: string) => {
    switch (status) {
      case "in-stock": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      case "low-stock": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "out-of-stock": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    }
  };

  const getStockIcon = (status: string) => {
    switch (status) {
      case "in-stock": return <TrendingUp className="w-3 h-3" />;
      case "low-stock": return <AlertCircle className="w-3 h-3" />;
      case "out-of-stock": return <TrendingDown className="w-3 h-3" />;
      default: return <AlertCircle className="w-3 h-3" />;
    }
  };

  const getPageTitle = () => {
    switch (currentRole) {
      case "fulfillment-staff": return "Stock Lookup";
      case "warehouse-manager": return "Inventory Management";
      case "super-admin": return "Inventory & Asset Control";
      default: return "Inventory";
    }
  };

  const getPageDescription = () => {
    switch (currentRole) {
      case "fulfillment-staff": return "View stock levels and locate items for picking";
      case "warehouse-manager": return "Monitor stock levels and manage inventory operations";
      case "super-admin": return "Comprehensive inventory control and financial oversight";
      default: return "Track and manage hardware stock levels";
    }
  };



  const getActionButtons = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                const newSupplierReturn = {
                  id: `SR-${Date.now()}`,
                  supplierName: "Select Supplier",
                  itemsReturned: [],
                  returnStatus: "pending",
                  priority: "medium",
                  initiatedDate: new Date().toISOString(),
                  reason: "Damaged/Defective Items"
                };
                setSelectedSupplierReturn(newSupplierReturn as any);
              }}
            >
              <Undo2 className="w-4 h-4 mr-2" />
              Return to Supplier
            </Button>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={() => {
                if (onNavigateToReceiveInventory) {
                  onNavigateToReceiveInventory();
                } else {
                  setActiveFlow('receive-inventory');
                }
              }}
            >
              <Package className="w-4 h-4 mr-2" />
              Receive Inventory
            </Button>
          </div>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('import-inventory')}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('add-item')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const newSupplierReturn = {
                  id: `SR-${Date.now()}`,
                  supplierName: "Select Supplier",
                  itemsReturned: [],
                  returnStatus: "pending",
                  priority: "medium",
                  initiatedDate: new Date().toISOString(),
                  reason: "Damaged/Defective Items"
                };
                setSelectedSupplierReturn(newSupplierReturn as any);
              }}
            >
              <Undo2 className="w-4 h-4 mr-2" />
              Return to Supplier
            </Button>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={() => {
                if (onNavigateToReceiveInventory) {
                  onNavigateToReceiveInventory();
                } else {
                  setActiveFlow('receive-inventory');
                }
              }}
            >
              <Package className="w-4 h-4 mr-2" />
              Receive Inventory
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('import-inventory')}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('add-item')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const newSupplierReturn = {
                  id: `SR-${Date.now()}`,
                  supplierName: "Select Supplier",
                  itemsReturned: [],
                  returnStatus: "pending",
                  priority: "medium",
                  initiatedDate: new Date().toISOString(),
                  reason: "Damaged/Defective Items"
                };
                setSelectedSupplierReturn(newSupplierReturn as any);
              }}
            >
              <Undo2 className="w-4 h-4 mr-2" />
              Return to Supplier
            </Button>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={() => {
                if (onNavigateToReceiveInventory) {
                  onNavigateToReceiveInventory();
                } else {
                  setActiveFlow('receive-inventory');
                }
              }}
            >
              <Package className="w-4 h-4 mr-2" />
              Receive Inventory
            </Button>
          </div>
        );
      default:
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('import-inventory')}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('add-item')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const newSupplierReturn = {
                  id: `SR-${Date.now()}`,
                  supplierName: "Select Supplier",
                  itemsReturned: [],
                  returnStatus: "pending",
                  priority: "medium",
                  initiatedDate: new Date().toISOString(),
                  reason: "Damaged/Defective Items"
                };
                setSelectedSupplierReturn(newSupplierReturn as any);
              }}
            >
              <Undo2 className="w-4 h-4 mr-2" />
              Return to Supplier
            </Button>
            <Button
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={() => {
                if (onNavigateToReceiveInventory) {
                  onNavigateToReceiveInventory();
                } else {
                  setActiveFlow('receive-inventory');
                }
              }}
            >
              <Package className="w-4 h-4 mr-2" />
              Receive Inventory
            </Button>
          </div>
        );
    }
  };

  const getItemActions = (item: InventoryItem) => {
    switch (currentRole) {
      case "fulfillment-staff":
        return (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveFlow('locate-item')}
          >
            <Eye className="w-4 h-4 mr-1" />
            Locate
          </Button>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditingItem(item)}
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('adjust-stock')}
            >
              <UserCheck className="w-4 h-4 mr-1" />
              Adjust
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('item-details')}
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditingItem(item)}
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('adjust-stock')}
            >
              <UserCheck className="w-4 h-4 mr-1" />
              Adjust
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveFlow('item-details')}
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
          </div>
        );
      default:
        return (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveFlow('manage-item')}
          >
            <Eye className="w-4 h-4 mr-1" />
            Manage
          </Button>
        );
    }
  };

  const shouldShowFinancialInfo = () => {
    return currentRole === "super-admin" || currentRole === "warehouse-manager";
  };



  // Show SupplierReturnFlow as full page when selected
  if (selectedSupplierReturn) {
    return (
      <SupplierReturnFlow
        order={selectedSupplierReturn as any}
        onBack={() => setSelectedSupplierReturn(null)}
      />
    );
  }

  return (
    <AsyncDataContainer isLoading={isLoading} error={error}>
      <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Archive className="w-4 h-4 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">Inventory</h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">{getPageDescription()}</p>
          </div>
        </div>
        {getActionButtons()}
      </div>

      {/* Inventory List */}
      <Card className="border border-border/60 shadow-sm">
          {/* Filters and Search */}
          <div className="flex flex-col gap-3">
            {/* Search and Filters Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Scan className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-500 w-4 h-4" />
                  <Input
                    value={scanInput}
                    onChange={(e) => setScanInput(e.target.value)}
                    onKeyDown={handleScan}
                    placeholder={
                      currentRole === "fulfillment-staff"
                        ? "Scan barcode or search by item name, SKU..."
                        : "Scan barcode or search by item name, SKU, category..."
                    }
                    className="pl-10 pr-10 border-indigo-200 dark:border-indigo-800 focus:border-indigo-400 focus:ring-indigo-400 bg-transparent dark:bg-indigo-950/20"
                    aria-label="Search inventory"
                  />
                  {scanInput && (
                    <button
                      onClick={() => setScanInput('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
              <Popover open={categoryPopoverOpen} onOpenChange={setCategoryPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                  >
                    Items
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[220px] p-3" align="start">
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground px-2 py-1">Select Categories</div>

                    {/* All option */}
                    <label className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded cursor-pointer border-b border-border pb-2 mb-1">
                      <input
                        type="checkbox"
                        className="rounded border-border"
                        checked={selectedCategories.length === 7}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategories(['POS Terminals', 'Receipt Printers', 'Barcode Scanners', 'Cash Drawers', 'Payment Devices', 'Accessories', 'Cables & Connectors']);
                          } else {
                            setSelectedCategories([]);
                          }
                        }}
                      />
                      <span className="text-sm font-medium">All</span>
                    </label>

                    {['POS Terminals', 'Receipt Printers', 'Barcode Scanners', 'Cash Drawers', 'Payment Devices', 'Accessories', 'Cables & Connectors'].map((category) => (
                      <label key={category} className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded cursor-pointer">
                        <input
                          type="checkbox"
                          className="rounded border-border"
                          checked={selectedCategories.includes(category)}
                          onChange={(e) => handleCategoryChange(category, e.target.checked)}
                        />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                    <div className="border-t pt-2 mt-2">
                      <Button
                        size="sm"
                        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                        onClick={handleApplyCategoryFilter}
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <Popover open={statusPopoverOpen} onOpenChange={setStatusPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                  >
                    Stock Status
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[220px] p-3" align="start">
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground px-2 py-1">Select Status</div>

                    {/* All option */}
                    <label className="flex items-center justify-between gap-2 px-2 py-1.5 hover:bg-muted rounded cursor-pointer border-b border-border pb-2 mb-1">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="rounded border-border"
                          checked={selectedStatuses.length === 5}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedStatuses(['In Stock', 'Low Stock', 'Out of Stock', 'Overstocked', 'Reserved']);
                            } else {
                              setSelectedStatuses([]);
                            }
                          }}
                        />
                        <span className="text-sm font-medium">All</span>
                      </div>
                    </label>

                    {[
                      { label: 'In Stock', badge: '847' },
                      { label: 'Low Stock', badge: '156' },
                      { label: 'Out of Stock', badge: '23' },
                      { label: 'Overstocked', badge: '89' },
                      { label: 'Reserved', badge: '234' }
                    ].map((status) => (
                      <label key={status.label} className="flex items-center justify-between gap-2 px-2 py-1.5 hover:bg-muted rounded cursor-pointer">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="rounded border-border"
                            checked={selectedStatuses.includes(status.label)}
                            onChange={(e) => handleStatusChange(status.label, e.target.checked)}
                          />
                          <span className="text-sm">{status.label}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{status.badge}</span>
                      </label>
                    ))}
                    <div className="border-t pt-2 mt-2">
                      <Button
                        size="sm"
                        className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                        onClick={handleApplyStatusFilter}
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              {currentRole !== "fulfillment-staff" && (
                <Popover open={locationPopoverOpen} onOpenChange={setLocationPopoverOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                    >
                      Location
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[220px] p-3" align="start">
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground px-2 py-1">Select Location</div>

                      {/* All option */}
                      <label className="flex items-center justify-between gap-2 px-2 py-1.5 hover:bg-muted rounded cursor-pointer border-b border-border pb-2 mb-1">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="rounded border-border"
                            checked={selectedLocations.length === 3}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedLocations(['Zone A', 'Zone B', 'Zone C']);
                              } else {
                                setSelectedLocations([]);
                              }
                            }}
                          />
                          <span className="text-sm font-medium">All</span>
                        </div>
                      </label>

                      {[
                        { label: 'Zone A', badge: '412' },
                        { label: 'Zone B', badge: '298' },
                        { label: 'Zone C', badge: '189' }
                      ].map((location) => (
                        <label key={location.label} className="flex items-center justify-between gap-2 px-2 py-1.5 hover:bg-muted rounded cursor-pointer">
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="rounded border-border"
                              checked={selectedLocations.includes(location.label)}
                              onChange={(e) => handleLocationChange(location.label, e.target.checked)}
                            />
                            <span className="text-sm">{location.label}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{location.badge}</span>
                        </label>
                      ))}
                      <div className="border-t pt-2 mt-2">
                        <Button
                          size="sm"
                          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                          onClick={handleApplyLocationFilter}
                        >
                          Apply
                        </Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              )}
              </div>
            </div>
          </div>
          <div className="border rounded-lg overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted hover:bg-muted">
                  <TableHead className="w-[14%] font-semibold text-sm text-muted-foreground">Item Details</TableHead>
                  <TableHead className="w-[17%] font-semibold text-sm text-muted-foreground">Location</TableHead>
                  <TableHead className="w-[9%] font-semibold text-sm text-muted-foreground">Status</TableHead>
                  <TableHead className="w-[9%] font-semibold text-sm text-muted-foreground">Total</TableHead>
                  <TableHead className="w-[9%] font-semibold text-sm text-muted-foreground">Reserved</TableHead>
                  <TableHead className="w-[9%] font-semibold text-sm text-muted-foreground">Available</TableHead>
                  <TableHead className="w-[7%] font-semibold text-sm text-muted-foreground">Damage (Out)</TableHead>
                  <TableHead className="w-[7%] font-semibold text-sm text-muted-foreground">Damage (In)</TableHead>
                  {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
                    <>
                      <TableHead className="w-[9%] font-semibold text-sm text-muted-foreground">Reorder</TableHead>
                      <TableHead className="w-[9%] font-semibold text-sm text-muted-foreground">Actions</TableHead>
                    </>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentItems.map((item) => (
                  <TableRow
                    key={item.id}
                    id={`item-row-${item.id}`}
                  >
                    <TableCell className="w-[18%]">
                      <div>
                        <div className="truncate text-foreground font-medium">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.sku}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-foreground">{item.location}</div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getStockStatus(item.status)}`}>
                        <span className="capitalize">{item.status.replace('-', ' ')}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-foreground font-medium">{item.inStock}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-foreground font-medium">{item.reserved}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-foreground font-medium">{item.available}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-foreground font-medium">{item.damageOutOfWarranty || 0}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-foreground font-medium">{item.damageInWarranty || 0}</div>
                    </TableCell>
                    {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
                      <>
                        <TableCell>
                          <div className="text-foreground font-medium">{item.reorderLevel}</div>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingItem(item)}
                            className="text-muted-foreground hover:text-foreground"
                            title="Edit item"
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {/* Pagination */}
          {filteredItems.length > 0 && (
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredItems.length)} of {filteredItems.length} results
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className="gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous</span>
                </Button>
                <div className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="gap-1"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
      </Card>

      {/* Flow Dialogs */}
      {/* Search Items Flow */}
      <Dialog open={activeFlow === 'search-items'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[95vw] w-[95vw] h-[90vh] max-h-[900px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Search Items Workflow</DialogTitle>
          <DialogDescription className="sr-only">
            Search and locate inventory items in the warehouse with navigation capabilities.
          </DialogDescription>
          <SearchItemsFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Assign Count Flow */}
      <Dialog open={activeFlow === 'assign-count'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-primary" />
              Assign Count
            </DialogTitle>
            <DialogDescription>
              Assign inventory count tasks to team members
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto flex-1 p-6">
            <AssignCountFlow
              onBack={() => setActiveFlow(null)}
              onClose={() => setActiveFlow(null)}
              currentRole={currentRole}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Item Flow */}
      <AddItemFlow
        open={activeFlow === 'add-item'}
        onClose={() => setActiveFlow(null)}
        currentRole={currentRole}
      />

      {/* Configure Inventory Flow */}
      <Dialog open={activeFlow === 'configure-inventory'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="w-[95vw] max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              Configure Inventory
            </DialogTitle>
            <DialogDescription>
              Configure system-wide inventory settings
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto flex-1 p-6">
            <ConfigureInventoryFlow
              onBack={() => setActiveFlow(null)}
              onClose={() => setActiveFlow(null)}
              currentRole={currentRole}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Locate Item Flow */}
      <Dialog open={activeFlow === 'locate-item'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[95vw] w-[95vw] h-[90vh] max-h-[900px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Locate Item Workflow</DialogTitle>
          <DialogDescription className="sr-only">
            Find the exact location of inventory items with navigation and verification capabilities.
          </DialogDescription>
          <LocateItemFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Receive Inventory Flow */}
      <Dialog open={activeFlow === 'receive-inventory'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[95vw] w-[95vw] h-[90vh] max-h-[900px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Receive Inventory Workflow</DialogTitle>
          <DialogDescription className="sr-only">
            Receive and process new inventory products delivered to the warehouse.
          </DialogDescription>
          <HardwareReceivingFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Item Details Flow */}
      <Dialog open={activeFlow === 'item-details'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="w-[95vw] max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary" />
              Item Details
            </DialogTitle>
            <DialogDescription>
              Comprehensive item information and analytics
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto flex-1 p-6">
            <ItemDetailsFlow
              onBack={() => setActiveFlow(null)}
              onClose={() => setActiveFlow(null)}
              currentRole={currentRole}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Item Flow */}
      <EditItemFlow
        open={editingItem !== null}
        onClose={() => setEditingItem(null)}
        currentRole={currentRole}
        item={editingItem}
        onSave={(updatedItem) => {
          setInventoryItems(prev => prev.map(item =>
            item.id === updatedItem.id ? { ...item, ...updatedItem } as InventoryItem : item
          ));
        }}
      />

      {/* Additional flows for other buttons */}
      {(activeFlow === 'adjust-stock' || activeFlow === 'monitor-inventory' ||
        activeFlow === 'manage-item' ||
        activeFlow === 'filter-inventory' || activeFlow === 'filter-category' ||
        activeFlow === 'filter-status' || activeFlow === 'filter-location') && (
        <Dialog open={true} onOpenChange={() => setActiveFlow(null)}>
          <DialogContent className="w-[95vw] max-h-[90vh] p-0">
            <DialogHeader className="border-b">
              <DialogTitle className="flex items-center gap-2">
                {activeFlow === 'adjust-stock' && <UserCheck className="w-5 h-5 text-primary" />}
                {activeFlow === 'monitor-inventory' && <Eye className="w-5 h-5 text-primary" />}
                {activeFlow === 'manage-item' && <Settings className="w-5 h-5 text-primary" />}
                {activeFlow?.startsWith('filter-') && <Filter className="w-5 h-5 text-primary" />}
                {activeFlow === 'adjust-stock' && 'Adjust Stock'}
                {activeFlow === 'monitor-inventory' && 'Monitor Inventory'}
                {activeFlow === 'manage-item' && 'Manage Item'}
                {activeFlow?.startsWith('filter-') && 'Filter Inventory'}
              </DialogTitle>
              <DialogDescription>
                {activeFlow === 'adjust-stock' && 'Adjust inventory stock levels'}
                {activeFlow === 'monitor-inventory' && 'Monitor inventory metrics and status'}
                {activeFlow === 'manage-item' && 'Manage item settings and configuration'}
                {activeFlow?.startsWith('filter-') && 'Filter inventory by criteria'}
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {activeFlow === 'adjust-stock' && (
                <AdjustStockFlow
                  onBack={() => setActiveFlow(null)}
                  onClose={() => setActiveFlow(null)}
                  currentRole={currentRole}
                />
              )}

              {activeFlow === 'monitor-inventory' && (
                <MonitorInventoryFlow
                  onBack={() => setActiveFlow(null)}
                  onClose={() => setActiveFlow(null)}
                  currentRole={currentRole}
                />
              )}

              {activeFlow === 'manage-item' && (
                <ManageItemFlow
                  onBack={() => setActiveFlow(null)}
                  onClose={() => setActiveFlow(null)}
                  currentRole={currentRole}
                />
              )}

              {activeFlow === 'filter-inventory' && (
                <FilterInventoryFlow
                  onBack={() => setActiveFlow(null)}
                  onClose={() => setActiveFlow(null)}
                  currentRole={currentRole}
                />
              )}

              {activeFlow === 'filter-category' && (
                <FilterCategoryFlow
                  onBack={() => setActiveFlow(null)}
                  onClose={() => setActiveFlow(null)}
                  currentRole={currentRole}
                />
              )}

              {activeFlow === 'filter-status' && (
                <FilterStockStatusFlow
                  onBack={() => setActiveFlow(null)}
                  onClose={() => setActiveFlow(null)}
                  currentRole={currentRole}
                />
              )}

              {activeFlow === 'filter-location' && (
                <FilterLocationFlow
                  onBack={() => setActiveFlow(null)}
                  onClose={() => setActiveFlow(null)}
                  currentRole={currentRole}
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Import Inventory Flow */}
      <ImportInventoryFlow
        open={activeFlow === 'import-inventory'}
        onClose={() => setActiveFlow(null)}
        currentRole={currentRole}
      />

      {/* Export Inventory Flow */}
      <ExportInventoryFlow
        open={activeFlow === 'export-inventory'}
        onClose={() => setActiveFlow(null)}
        currentRole={currentRole}
      />

      {/* Mark Obsolete/Damaged Flow */}
      <Dialog open={activeFlow === 'mark-obsolete-damaged'} onOpenChange={(open) => {
        if (!open) {
          setActiveFlow(null);
          setSelectedItemForMarking(null);
        }
      }}>
        <DialogContent className="w-[95vw] max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary" />
              Mark Item as Obsolete or Damaged
            </DialogTitle>
            <DialogDescription>
              Mark inventory items as obsolete or damaged for proper handling and disposal
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto flex-1 p-6">
            <MarkObsoleteDamagedFlow
              onBack={() => {
                setActiveFlow(null);
                setSelectedItemForMarking(null);
              }}
              onClose={() => {
                setActiveFlow(null);
                setSelectedItemForMarking(null);
              }}
              currentRole={currentRole}
              itemData={selectedItemForMarking as any}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Inventory Action Flow - DU-010 */}
      <InventoryActionFlow
        item={actionFlowItem}
        open={showActionFlow}
        onClose={() => {
          setShowActionFlow(false);
          setActionFlowItem(null);
        }}
        onMarkDamaged={(item) => {
          // Open existing MarkObsoleteDamagedFlow
          setSelectedItemForMarking({
            id: item.id,
            name: item.name,
            sku: item.sku,
            location: item.location,
            currentStock: item.available
          } as any);
          setActiveFlow('mark-obsolete-damaged');
          setShowActionFlow(false);
        }}
        onReturnToSupplier={(item) => {
          // Auto-create SUP-RET order
          const supRetOrder = generateSupplierReturnOrder(item as any);

          console.log("=== SUP-RET Order Generated ===");
          console.log("Order ID:", supRetOrder.id);
          console.log("Item:", item.name);
          console.log("SKU:", item.sku);
          console.log("Supplier:", supRetOrder.supplierName);
          console.log("===============================");

          // Show success toast
          toast.success("Supplier Return Created", {
            description: `Order ${supRetOrder.id} created successfully`
          });

          // Open SupplierReturnFlow with the newly created order
          setSelectedSupplierReturn(supRetOrder);
          setShowActionFlow(false);
        }}
        onViewDetails={(item) => {
          // Open ItemDetailsFlow (placeholder for now)
          toast.info("Item Details", {
            description: `Viewing details for ${item.name} (${item.sku})`
          });
          setShowActionFlow(false);
        }}
      />

    </div>
    </AsyncDataContainer>
  );
}
