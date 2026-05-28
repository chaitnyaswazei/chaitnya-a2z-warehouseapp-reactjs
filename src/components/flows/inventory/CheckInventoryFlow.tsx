import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Search, 
  Package, 
  MapPin, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Save,
  X,
  Plus,
  Minus,
  BarChart3,
  History,
  Scan,
  ArrowUp,
  ArrowDown,
  Clock,
  User,
  FileText,
  Truck,
  RotateCcw,
  Archive,
  Calendar,
  Target,
  Wrench,
  Edit
} from "lucide-react";
import { UserRole } from "../../../App";

interface CheckInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface MovementRecord {
  id: string;
  timestamp: string;
  type: 'in' | 'out' | 'transfer' | 'adjustment' | 'reservation' | 'release';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  source?: string;
  destination?: string;
  user: string;
  reference?: string;
  notes?: string;
}

interface AdjustmentRecord {
  id: string;
  timestamp: string;
  adjustmentType: 'increase' | 'decrease' | 'correction';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  category: 'damaged' | 'found' | 'lost' | 'received' | 'return' | 'correction' | 'theft' | 'expired' | 'other';
  user: string;
  approvedBy?: string;
  notes?: string;
  cost?: number;
  affectedValue: number;
}

interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  location: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  reservedStock: number;
  availableStock: number;
  lastUpdated: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'overstocked';
  reorderPoint: number;
  avgDailyUsage: number;
  lastReceived?: string;
  supplier?: string;
  cost: number;
  movements?: MovementRecord[];
  adjustments?: AdjustmentRecord[];
}

const mockMovements: MovementRecord[] = [
  {
    id: "mov-1",
    timestamp: "2024-01-15T14:30:00Z",
    type: "out",
    quantity: -3,
    previousStock: 48,
    newStock: 45,
    reason: "Order fulfillment",
    destination: "Shipping",
    user: "John Smith",
    reference: "ORD-2024-001",
    notes: "Standard order processing"
  },
  {
    id: "mov-2",
    timestamp: "2024-01-15T10:15:00Z",
    type: "reservation",
    quantity: -5,
    previousStock: 53,
    newStock: 48,
    reason: "Order reservation",
    user: "System",
    reference: "ORD-2024-005",
    notes: "Automatic reservation for pending order"
  },
  {
    id: "mov-3",
    timestamp: "2024-01-14T16:45:00Z",
    type: "in",
    quantity: 25,
    previousStock: 28,
    newStock: 53,
    reason: "Received shipment",
    source: "Receiving Dock",
    user: "Sarah Johnson",
    reference: "PO-2024-012",
    notes: "Weekly stock replenishment"
  },
  {
    id: "mov-4",
    timestamp: "2024-01-14T09:20:00Z",
    type: "out",
    quantity: -2,
    previousStock: 30,
    newStock: 28,
    reason: "Damaged items removal",
    destination: "Damage Control",
    user: "Mike Wilson",
    notes: "Items with screen damage identified during QC"
  },
  {
    id: "mov-5",
    timestamp: "2024-01-13T15:30:00Z",
    type: "transfer",
    quantity: 0,
    previousStock: 30,
    newStock: 30,
    reason: "Location transfer",
    source: "A1-B1-S3",
    destination: "A1-B2-S3",
    user: "David Chen",
    notes: "Relocated to optimize picking efficiency"
  }
];

const mockAdjustments: AdjustmentRecord[] = [
  {
    id: "adj-1",
    timestamp: "2024-01-14T11:30:00Z",
    adjustmentType: "decrease",
    quantity: -2,
    previousStock: 30,
    newStock: 28,
    reason: "Damaged during handling",
    category: "damaged",
    user: "Mike Wilson",
    approvedBy: "Warehouse Manager",
    notes: "Screen cracked during inspection. Items moved to damaged inventory.",
    cost: 799.00,
    affectedValue: 1598.00
  },
  {
    id: "adj-2",
    timestamp: "2024-01-12T14:15:00Z",
    adjustmentType: "increase",
    quantity: 3,
    previousStock: 22,
    newStock: 25,
    reason: "Found during cycle count",
    category: "found",
    user: "Sarah Johnson",
    approvedBy: "Inventory Manager",
    notes: "Located additional units behind other products during routine count.",
    cost: 799.00,
    affectedValue: 2397.00
  },
  {
    id: "adj-3",
    timestamp: "2024-01-10T16:00:00Z",
    adjustmentType: "correction",
    quantity: 5,
    previousStock: 15,
    newStock: 20,
    reason: "System count correction",
    category: "correction",
    user: "System",
    approvedBy: "IT Manager",
    notes: "Corrected discrepancy identified during system audit. Previous counts were incorrect due to unreported transfers.",
    cost: 799.00,
    affectedValue: 3995.00
  },
  {
    id: "adj-4",
    timestamp: "2024-01-08T10:45:00Z",
    adjustmentType: "decrease",
    quantity: -1,
    previousStock: 16,
    newStock: 15,
    reason: "Theft/Missing",
    category: "theft",
    user: "Security Team",
    approvedBy: "Security Manager",
    notes: "Item reported missing during security audit. Case #SEC-2024-003 opened.",
    cost: 799.00,
    affectedValue: 799.00
  }
];

const mockInventory: InventoryItem[] = [
  {
    id: "1",
    sku: "IPAD-PRO-128",
    name: "iPad Pro 128GB Space Gray",
    category: "Tablets",
    location: "A1-B2-S3",
    currentStock: 45,
    minStock: 20,
    maxStock: 100,
    reservedStock: 8,
    availableStock: 37,
    lastUpdated: "2024-01-15 09:30",
    status: "in-stock",
    reorderPoint: 25,
    avgDailyUsage: 3.2,
    lastReceived: "2024-01-10",
    supplier: "Apple Inc.",
    cost: 799.00,
    movements: mockMovements,
    adjustments: mockAdjustments
  },
  {
    id: "2",
    sku: "IPHONE-15-BLK",
    name: "iPhone 15 128GB Black",
    category: "Smartphones",
    location: "A2-C1-S1",
    currentStock: 12,
    minStock: 25,
    maxStock: 150,
    reservedStock: 5,
    availableStock: 7,
    lastUpdated: "2024-01-15 08:15",
    status: "low-stock",
    reorderPoint: 30,
    avgDailyUsage: 4.8,
    lastReceived: "2024-01-08",
    supplier: "Apple Inc.",
    cost: 899.00,
    movements: mockMovements.slice(0, 3),
    adjustments: mockAdjustments.slice(0, 2)
  },
  {
    id: "3",
    sku: "AIRPODS-PRO",
    name: "AirPods Pro (2nd Gen)",
    category: "Audio",
    location: "B1-A3-S2",
    currentStock: 0,
    minStock: 15,
    maxStock: 80,
    reservedStock: 0,
    availableStock: 0,
    lastUpdated: "2024-01-14 16:45",
    status: "out-of-stock",
    reorderPoint: 20,
    avgDailyUsage: 2.1,
    lastReceived: "2024-01-05",
    supplier: "Apple Inc.",
    cost: 249.00,
    movements: mockMovements.slice(1, 4),
    adjustments: mockAdjustments.slice(2, 4)
  },
  {
    id: "4",
    sku: "MACBOOK-AIR",
    name: "MacBook Air M2 13-inch",
    category: "Laptops",
    location: "C1-D2-S1",
    currentStock: 85,
    minStock: 10,
    maxStock: 50,
    reservedStock: 3,
    availableStock: 82,
    lastUpdated: "2024-01-15 10:20",
    status: "overstocked",
    reorderPoint: 15,
    avgDailyUsage: 1.4,
    lastReceived: "2024-01-12",
    supplier: "Apple Inc.",
    cost: 1199.00,
    movements: mockMovements.slice(0, 4),
    adjustments: mockAdjustments.slice(1, 3)
  }
];

export function CheckInventoryFlow({ onBack, onClose, currentRole }: CheckInventoryFlowProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [adjustmentQuantity, setAdjustmentQuantity] = useState(0);
  const [adjustmentReason, setAdjustmentReason] = useState("");

  const filteredInventory = mockInventory.filter(item => {
    const matchesSearch = item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: InventoryItem['status']) => {
    const colors = {
      'in-stock': 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800',
      'low-stock': 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
      'out-of-stock': 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800',
      'overstocked': 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800'
    };
    return colors[status];
  };

  const getStatusIcon = (status: InventoryItem['status']) => {
    switch (status) {
      case 'in-stock': return CheckCircle;
      case 'low-stock': return AlertTriangle;
      case 'out-of-stock': return X;
      case 'overstocked': return TrendingUp;
      default: return Package;
    }
  };

  const handleStockAdjustment = async (itemId: string, adjustment: number, reason: string) => {
    setIsUpdating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsUpdating(false);
    console.log(`Adjusted stock for ${itemId}: ${adjustment} (${reason})`);
    setAdjustmentQuantity(0);
    setAdjustmentReason("");
    setEditingItem(null);
  };

  const getStockLevelPercentage = (current: number, min: number, max: number) => {
    return Math.min(100, Math.max(0, ((current - min) / (max - min)) * 100));
  };

  const renderInventoryCard = (item: InventoryItem) => {
    const StatusIcon = getStatusIcon(item.status);
    const stockPercentage = getStockLevelPercentage(item.currentStock, item.minStock, item.maxStock);

    return (
      <Card 
        key={item.id} 
        className="hover:shadow-md transition-all duration-200 cursor-pointer border border-border hover:border-blue-300"
        onClick={() => setSelectedItem(item)}
      >
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                <Badge variant="secondary" className="text-xs shrink-0">
                  {item.sku}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{item.category}</p>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0">
              <Badge variant="outline" className={getStatusColor(item.status)}>
                <StatusIcon className="h-3 w-3 mr-1" />
                {item.status.replace('-', ' ')}
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-3">
            {/* Stock Level Indicator */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Stock Level</span>
                <span className="font-medium">{item.currentStock} / {item.maxStock}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    item.status === 'out-of-stock' ? 'bg-transparent dark:bg-red-950/200' :
                    item.status === 'low-stock' ? 'bg-transparent dark:bg-yellow-950/200' :
                    item.status === 'overstocked' ? 'bg-transparent dark:bg-blue-950/200' :
                    'bg-transparent dark:bg-green-950/200'
                  }`}
                  style={{ width: `${stockPercentage}%` }}
                />
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <div>
                  <span className="text-muted-foreground">Available: </span>
                  <span className="font-medium">{item.availableStock}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground font-mono text-xs">{item.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                <div>
                  <span className="text-muted-foreground">Reserved: </span>
                  <span className="font-medium">{item.reservedStock}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
                <div>
                  <span className="text-muted-foreground">Min: </span>
                  <span className="font-medium">{item.minStock}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 h-8 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedItem(item);
                }}
              >
                <BarChart3 className="h-3 w-3 mr-1" />
                Details
              </Button>

            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderStockAdjustment = (item: InventoryItem) => (
    <div className="space-y-4 p-4 border rounded-lg bg-muted">
      <h4 className="font-medium text-foreground">Stock Adjustment</h4>
      
      <div className="space-y-3">
        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-1">
            Current Stock: {item.currentStock}
          </label>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAdjustmentQuantity(Math.max(-item.currentStock, adjustmentQuantity - 1))}
              disabled={adjustmentQuantity <= -item.currentStock}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <Input
              type="number"
              value={adjustmentQuantity}
              onChange={(e) => setAdjustmentQuantity(parseInt(e.target.value) || 0)}
              className="w-20 text-center"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAdjustmentQuantity(adjustmentQuantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            New stock level: {item.currentStock + adjustmentQuantity}
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-1">
            Reason for Adjustment
          </label>
          <Select value={adjustmentReason} onValueChange={setAdjustmentReason}>
            <SelectTrigger>
              <SelectValue placeholder="Select reason..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="damaged">Damaged Items</SelectItem>
              <SelectItem value="found">Found Stock</SelectItem>
              <SelectItem value="lost">Lost/Missing</SelectItem>
              <SelectItem value="received">Received Shipment</SelectItem>
              <SelectItem value="return">Merchant Return</SelectItem>
              <SelectItem value="correction">Count Correction</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setEditingItem(null);
              setAdjustmentQuantity(0);
              setAdjustmentReason("");
            }}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={() => handleStockAdjustment(item.id, adjustmentQuantity, adjustmentReason)}
            disabled={adjustmentQuantity === 0 || !adjustmentReason || isUpdating}
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            {isUpdating ? (
              <>
                <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save className="h-3 w-3 mr-1" />
                Save Adjustment
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header with Quick Stats */}
      <div className="p-4 border-b bg-card space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {filteredInventory.filter(i => i.status === 'in-stock').length}
            </div>
            <div className="text-xs text-green-700">In Stock</div>
          </div>
          <div className="text-center p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {filteredInventory.filter(i => i.status === 'low-stock').length}
            </div>
            <div className="text-xs text-yellow-700">Low Stock</div>
          </div>
          <div className="text-center p-3 bg-transparent dark:bg-red-950/20 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {filteredInventory.filter(i => i.status === 'out-of-stock').length}
            </div>
            <div className="text-xs text-red-700">Out of Stock</div>
          </div>
          <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {filteredInventory.filter(i => i.status === 'overstocked').length}
            </div>
            <div className="text-xs text-blue-700">Overstocked</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by SKU, name, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6"
            >
              <Scan className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-32 h-8">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Tablets">Tablets</SelectItem>
                <SelectItem value="Smartphones">Smartphones</SelectItem>
                <SelectItem value="Audio">Audio</SelectItem>
                <SelectItem value="Laptops">Laptops</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32 h-8">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                <SelectItem value="overstocked">Overstocked</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              size="sm" 
              className="h-8"
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter("all");
                setStatusFilter("all");
              }}
            >
              Clear
            </Button>

            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 ml-auto"
            >
              <RefreshCw className="h-3 w-3 mr-1" />
              Refresh
            </Button>
          </div>
        </div>

        <div className="text-sm text-muted-foreground">
          Showing {filteredInventory.length} of {mockInventory.length} items
        </div>
      </div>

      {/* Inventory List */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={filteredInventory.length === 0}
            skeletonType="list"
            skeletonCount={4}
            emptyState={
              searchTerm || categoryFilter !== "all" || statusFilter !== "all"
                ? {
                    icon: Package,
                    title: "No Items Found",
                    description: "Try adjusting your search or filters",
                    action: {
                      label: "Clear Filters",
                      onClick: () => {
                        setSearchTerm("");
                        setCategoryFilter("all");
                        setStatusFilter("all");
                      },
                    },
                    variant: "default" as const,
                  }
                : {
                    icon: Package,
                    title: "No Items Found",
                    description: "No inventory items available",
                    variant: "default" as const,
                  }
            }
          >
            <div className="space-y-3">
              {filteredInventory.map(renderInventoryCard)}
            </div>
          </AsyncDataContainer>
        </div>
      </ScrollArea>

      {/* Item Details Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Inventory Item Details</DialogTitle>
            <DialogDescription>
              View and manage inventory information
            </DialogDescription>
          </DialogHeader>
          
          {selectedItem && (
            <div className="space-y-6">
              {/* Item Header */}
              <div className="flex items-start justify-between p-4 bg-muted rounded-lg">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {selectedItem.name}
                  </h3>
                  <p className="text-muted-foreground">{selectedItem.sku} • {selectedItem.category}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Location: {selectedItem.location} • Updated: {selectedItem.lastUpdated}
                  </p>
                </div>
                <Badge className={getStatusColor(selectedItem.status)}>
                  {selectedItem.status.replace('-', ' ')}
                </Badge>
              </div>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="movement">Movement</TabsTrigger>
                  <TabsTrigger value="adjustment">Adjustment</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Current Stock</label>
                        <p className="text-2xl font-bold text-foreground">{selectedItem.currentStock}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Available Stock</label>
                        <p className="text-xl font-semibold text-green-600">{selectedItem.availableStock}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Reserved Stock</label>
                        <p className="text-lg text-orange-600">{selectedItem.reservedStock}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Min Stock Level</label>
                        <p className="text-lg text-foreground">{selectedItem.minStock}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Max Stock Level</label>
                        <p className="text-lg text-foreground">{selectedItem.maxStock}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Reorder Point</label>
                        <p className="text-lg text-red-600">{selectedItem.reorderPoint}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 pt-4 border-t">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Average Daily Usage</label>
                        <p className="text-foreground">{selectedItem.avgDailyUsage} units/day</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Last Received</label>
                        <p className="text-foreground">{selectedItem.lastReceived || "N/A"}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Supplier</label>
                        <p className="text-foreground">{selectedItem.supplier || "N/A"}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Unit Cost</label>
                        <p className="text-foreground">${selectedItem.cost.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="movement" className="space-y-4">
                  {selectedItem.movements && selectedItem.movements.length > 0 ? (
                    <div className="space-y-4">
                      {/* Movement Summary */}
                      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 dark:border-blue-800">
                        <CardContent className="p-4">
                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <p className="text-2xl font-bold text-blue-600">
                                {selectedItem.movements.filter(m => m.type === 'in').length}
                              </p>
                              <p className="text-sm text-blue-700">Inbound</p>
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-red-600">
                                {selectedItem.movements.filter(m => m.type === 'out').length}
                              </p>
                              <p className="text-sm text-red-700">Outbound</p>
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-orange-600">
                                {selectedItem.movements.filter(m => m.type === 'transfer').length}
                              </p>
                              <p className="text-sm text-orange-700">Transfers</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Movement History */}
                      <div className="space-y-3">
                        {selectedItem.movements
                          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                          .map((movement) => (
                            <Card key={movement.id} className="border border-border hover:shadow-sm">
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between">
                                  <div className="flex items-start gap-3">
                                    {/* Movement Type Icon */}
                                    <div className={`p-2 rounded-lg ${
                                      movement.type === 'in' ? 'bg-transparent dark:bg-green-950/30' :
                                      movement.type === 'out' ? 'bg-transparent dark:bg-red-950/30' :
                                      movement.type === 'transfer' ? 'bg-transparent dark:bg-orange-950/30' :
                                      movement.type === 'reservation' ? 'bg-transparent dark:bg-yellow-950/30' :
                                      movement.type === 'release' ? 'bg-transparent dark:bg-blue-950/30' :
                                      'bg-muted'
                                    }`}>
                                      {movement.type === 'in' && <ArrowUp className="h-4 w-4 text-green-600" />}
                                      {movement.type === 'out' && <ArrowDown className="h-4 w-4 text-red-600" />}
                                      {movement.type === 'transfer' && <RotateCcw className="h-4 w-4 text-orange-600" />}
                                      {movement.type === 'reservation' && <Target className="h-4 w-4 text-yellow-600" />}
                                      {movement.type === 'release' && <CheckCircle className="h-4 w-4 text-blue-600" />}
                                      {movement.type === 'adjustment' && <Wrench className="h-4 w-4 text-purple-600" />}
                                    </div>
                                    
                                    {/* Movement Details */}
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-2">
                                        <h5 className="font-medium text-foreground capitalize">
                                          {movement.type === 'in' ? 'Stock In' :
                                           movement.type === 'out' ? 'Stock Out' :
                                           movement.type === 'transfer' ? 'Location Transfer' :
                                           movement.type === 'reservation' ? 'Reserved' :
                                           movement.type === 'release' ? 'Released' :
                                           'Stock Adjustment'}
                                        </h5>
                                        <Badge variant="outline" className={
                                          movement.quantity > 0 ? 'bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800' :
                                          movement.quantity < 0 ? 'bg-transparent dark:bg-red-950/20 text-red-700 border-red-200 dark:border-red-800' :
                                          'bg-muted text-muted-foreground border-border'
                                        }>
                                          {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                                        </Badge>
                                      </div>
                                      
                                      <p className="text-sm text-muted-foreground">{movement.reason}</p>
                                      
                                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                          <Clock className="h-3 w-3" />
                                          <span>{new Date(movement.timestamp).toLocaleString()}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                          <User className="h-3 w-3" />
                                          <span>{movement.user}</span>
                                        </div>
                                        {movement.reference && (
                                          <div className="flex items-center gap-1">
                                            <FileText className="h-3 w-3" />
                                            <span>{movement.reference}</span>
                                          </div>
                                        )}
                                      </div>

                                      {/* Source/Destination */}
                                      {(movement.source || movement.destination) && (
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                          {movement.source && (
                                            <span>From: <strong>{movement.source}</strong></span>
                                          )}
                                          {movement.source && movement.destination && <span>→</span>}
                                          {movement.destination && (
                                            <span>To: <strong>{movement.destination}</strong></span>
                                          )}
                                        </div>
                                      )}

                                      {/* Notes */}
                                      {movement.notes && (
                                        <p className="text-xs text-muted-foreground italic">{movement.notes}</p>
                                      )}
                                    </div>
                                  </div>
                                  
                                  {/* Stock Levels */}
                                  <div className="text-right space-y-1">
                                    <div className="text-xs text-muted-foreground">Stock Level</div>
                                    <div className="font-mono text-sm">
                                      <span className="text-muted-foreground">{movement.previousStock}</span>
                                      <span className="mx-1 text-muted-foreground">→</span>
                                      <span className="font-semibold text-foreground">{movement.newStock}</span>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                      </div>

                      {/* Movement Analytics */}
                      <Card className="border-border">
                        <CardHeader>
                          <h4 className="font-semibold flex items-center gap-2">
                            <BarChart3 className="h-4 w-4 text-purple-500" />
                            Movement Analytics (Last 30 Days)
                          </h4>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                              <p className="text-xl font-bold text-green-600">
                                +{selectedItem.movements.filter(m => m.quantity > 0).reduce((sum, m) => sum + m.quantity, 0)}
                              </p>
                              <p className="text-xs text-green-700">Total Inbound</p>
                            </div>
                            <div className="text-center p-3 bg-transparent dark:bg-red-950/20 rounded-lg">
                              <p className="text-xl font-bold text-red-600">
                                {selectedItem.movements.filter(m => m.quantity < 0).reduce((sum, m) => sum + m.quantity, 0)}
                              </p>
                              <p className="text-xs text-red-700">Total Outbound</p>
                            </div>
                          </div>
                          <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                            <p className="text-xl font-bold text-blue-600">
                              {(selectedItem.movements.length / 30).toFixed(1)}
                            </p>
                            <p className="text-xs text-blue-700">Avg Movements/Day</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-medium text-foreground mb-2">No Movement History</h3>
                      <p className="text-muted-foreground">No stock movements have been recorded for this item yet.</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="adjustment" className="space-y-4">
                  {currentRole !== "fulfillment-staff" ? (
                    <>
                      {/* Adjustment History */}
                      {selectedItem.adjustments && selectedItem.adjustments.length > 0 && (
                        <div className="space-y-4">
                          {/* Adjustment Summary */}
                          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 dark:border-purple-800">
                            <CardContent className="p-4">
                              <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                  <p className="text-2xl font-bold text-green-600">
                                    {selectedItem.adjustments.filter(a => a.adjustmentType === 'increase').length}
                                  </p>
                                  <p className="text-sm text-green-700">Increases</p>
                                </div>
                                <div>
                                  <p className="text-2xl font-bold text-red-600">
                                    {selectedItem.adjustments.filter(a => a.adjustmentType === 'decrease').length}
                                  </p>
                                  <p className="text-sm text-red-700">Decreases</p>
                                </div>
                                <div>
                                  <p className="text-2xl font-bold text-blue-600">
                                    ${selectedItem.adjustments.reduce((sum, a) => sum + Math.abs(a.affectedValue), 0).toFixed(0)}
                                  </p>
                                  <p className="text-sm text-blue-700">Total Value</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Adjustment Records */}
                          <div className="space-y-3">
                            {selectedItem.adjustments
                              .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                              .map((adjustment) => (
                                <Card key={adjustment.id} className="border border-border hover:shadow-sm">
                                  <CardContent className="p-4">
                                    <div className="flex items-start justify-between">
                                      <div className="flex items-start gap-3">
                                        {/* Adjustment Type Icon */}
                                        <div className={`p-2 rounded-lg ${
                                          adjustment.adjustmentType === 'increase' ? 'bg-transparent dark:bg-green-950/30' :
                                          adjustment.adjustmentType === 'decrease' ? 'bg-transparent dark:bg-red-950/30' :
                                          'bg-transparent dark:bg-blue-950/30'
                                        }`}>
                                          {adjustment.adjustmentType === 'increase' && <TrendingUp className="h-4 w-4 text-green-600" />}
                                          {adjustment.adjustmentType === 'decrease' && <TrendingDown className="h-4 w-4 text-red-600" />}
                                          {adjustment.adjustmentType === 'correction' && <RefreshCw className="h-4 w-4 text-blue-600" />}
                                        </div>
                                        
                                        {/* Adjustment Details */}
                                        <div className="space-y-1">
                                          <div className="flex items-center gap-2">
                                            <h5 className="font-medium text-foreground capitalize">
                                              {adjustment.adjustmentType === 'increase' ? 'Stock Increase' :
                                               adjustment.adjustmentType === 'decrease' ? 'Stock Decrease' :
                                               'Stock Correction'}
                                            </h5>
                                            <Badge variant="outline" className={
                                              adjustment.quantity > 0 ? 'bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800' :
                                              adjustment.quantity < 0 ? 'bg-transparent dark:bg-red-950/20 text-red-700 border-red-200 dark:border-red-800' :
                                              'bg-muted text-muted-foreground border-border'
                                            }>
                                              {adjustment.quantity > 0 ? '+' : ''}{adjustment.quantity}
                                            </Badge>
                                            <Badge variant="secondary" className="text-xs">
                                              {adjustment.category}
                                            </Badge>
                                          </div>
                                          
                                          <p className="text-sm text-muted-foreground">{adjustment.reason}</p>
                                          
                                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                              <Clock className="h-3 w-3" />
                                              <span>{new Date(adjustment.timestamp).toLocaleString()}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                              <User className="h-3 w-3" />
                                              <span>{adjustment.user}</span>
                                            </div>
                                            {adjustment.approvedBy && (
                                              <div className="flex items-center gap-1">
                                                <CheckCircle className="h-3 w-3" />
                                                <span>Approved by {adjustment.approvedBy}</span>
                                              </div>
                                            )}
                                          </div>

                                          {/* Notes */}
                                          {adjustment.notes && (
                                            <p className="text-xs text-muted-foreground italic">{adjustment.notes}</p>
                                          )}

                                          {/* Financial Impact */}
                                          {adjustment.cost && (
                                            <div className="flex items-center gap-2 text-xs">
                                              <span className="text-muted-foreground">Value Impact:</span>
                                              <span className={`font-medium ${
                                                adjustment.affectedValue >= 0 ? 'text-green-600' : 'text-red-600'
                                              }`}>
                                                {adjustment.affectedValue >= 0 ? '+' : ''}${adjustment.affectedValue.toFixed(2)}
                                              </span>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      
                                      {/* Stock Levels */}
                                      <div className="text-right space-y-1">
                                        <div className="text-xs text-muted-foreground">Stock Level</div>
                                        <div className="font-mono text-sm">
                                          <span className="text-muted-foreground">{adjustment.previousStock}</span>
                                          <span className="mx-1 text-muted-foreground">→</span>
                                          <span className="font-semibold text-foreground">{adjustment.newStock}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                          </div>

                          {/* Adjustment Analytics */}
                          <Card className="border-border">
                            <CardHeader>
                              <h4 className="font-semibold flex items-center gap-2">
                                <BarChart3 className="h-4 w-4 text-purple-500" />
                                Adjustment Analytics (Last 30 Days)
                              </h4>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                                  <p className="text-xl font-bold text-green-600">
                                    +{selectedItem.adjustments.filter(a => a.quantity > 0).reduce((sum, a) => sum + a.quantity, 0)}
                                  </p>
                                  <p className="text-xs text-green-700">Total Added</p>
                                </div>
                                <div className="text-center p-3 bg-transparent dark:bg-red-950/20 rounded-lg">
                                  <p className="text-xl font-bold text-red-600">
                                    {selectedItem.adjustments.filter(a => a.quantity < 0).reduce((sum, a) => sum + a.quantity, 0)}
                                  </p>
                                  <p className="text-xs text-red-700">Total Removed</p>
                                </div>
                              </div>
                              
                              {/* Category Breakdown */}
                              <div className="space-y-2">
                                <h5 className="font-medium text-foreground text-sm">Adjustment Categories</h5>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                  {['damaged', 'found', 'lost', 'correction', 'return', 'theft'].map(category => {
                                    const count = selectedItem.adjustments?.filter(a => a.category === category).length || 0;
                                    return count > 0 ? (
                                      <div key={category} className="flex justify-between p-2 bg-muted rounded">
                                        <span className="capitalize">{category}</span>
                                        <span className="font-medium">{count}</span>
                                      </div>
                                    ) : null;
                                  })}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}

                      {/* New Adjustment Interface */}
                      <Card className="border-2 border-dashed border-border">
                        <CardContent className="p-4">
                          {editingItem?.id === selectedItem.id ? (
                            renderStockAdjustment(selectedItem)
                          ) : (
                            <div className="text-center py-6">
                              <Wrench className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                              <h4 className="font-medium text-foreground mb-2">Create New Adjustment</h4>
                              <p className="text-muted-foreground mb-4 text-sm">
                                Record a new stock adjustment for this inventory item
                              </p>
                              <Button
                                onClick={() => setEditingItem(selectedItem)}
                                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Start Adjustment
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-medium text-foreground mb-2">Access Restricted</h3>
                      <p className="text-muted-foreground">Stock adjustments require elevated permissions.</p>
                      <p className="text-muted-foreground text-sm mt-2">Contact your supervisor or warehouse manager for assistance.</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
