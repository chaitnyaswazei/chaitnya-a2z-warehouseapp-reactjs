import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Search, 
  Filter, 
  Package, 
  Clock, 
  MapPin, 
  User, 
  Calendar,
  ChevronRight,
  Eye,
  Truck,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  MoreHorizontal,
  Archive,
  Smartphone,
  Printer,
  CreditCard,
  Monitor,
  Headphones,
  Router,
  Keyboard,
  Camera
} from "lucide-react";
import { UserRole } from "../../../App";
import { AssignToMeFlow } from "./AssignToMeFlow";
import { ShipOrderFlow } from "./ShipOrderFlow";

interface ViewOrdersFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface OrderItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: 'pending' | 'picked' | 'packed' | 'shipped';
  location: string;
  serialNumber?: string;
  condition: 'new' | 'used' | 'refurbished';
  notes?: string;
}

interface TrackingEvent {
  id: string;
  timestamp: string;
  status: string;
  description: string;
  location: string;
  user?: string;
  details?: string[];
}

interface Order {
  id: string;
  orderNumber: string;
  merchant: string;
  status: 'pending' | 'processing' | 'picking' | 'packed' | 'shipped' | 'delivered';
  priority: 'low' | 'low' | 'medium' | 'high';
  items: number;
  assignedTo?: string;
  dueDate: string;
  createdAt: string;
  value: number;
  shippingAddress: string;
  estimatedTime: string;
  progress?: number;
  orderItems?: OrderItem[];
  trackingEvents?: TrackingEvent[];
  merchantEmail?: string;
  merchantPhone?: string;
}

const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    merchant: "TechStore Plus",
    status: "processing",
    priority: "high",
    items: 12,
    assignedTo: "John Smith",
    dueDate: "2024-01-15",
    createdAt: "2024-01-10",
    value: 2450.00,
    shippingAddress: "123 Main St, New York, NY 10001",
    estimatedTime: "2 hours",
    progress: 65,
    merchantEmail: "merchant@techstore.com",
    merchantPhone: "+1 (555) 123-4567",
    orderItems: [
      {
        id: "item-1",
        sku: "POS-TERM-001",
        name: "Clover Station Pro",
        category: "POS Terminal",
        quantity: 2,
        unitPrice: 649.00,
        totalPrice: 1298.00,
        status: "picked",
        location: "A-3-15",
        serialNumber: "CLV-STN-24001",
        condition: "new",
        notes: "Premium POS terminal with merchant display"
      },
      {
        id: "item-2",
        sku: "CARD-RDR-002",
        name: "Square Reader for Magstripe",
        category: "Card Reader",
        quantity: 5,
        unitPrice: 89.00,
        totalPrice: 445.00,
        status: "picked",
        location: "B-1-08",
        condition: "new"
      },
      {
        id: "item-3",
        sku: "RCPT-PRT-003",
        name: "Star TSP143III Receipt Printer",
        category: "Receipt Printer",
        quantity: 3,
        unitPrice: 199.00,
        totalPrice: 597.00,
        status: "pending",
        location: "C-2-22",
        condition: "new",
        notes: "Ethernet connectivity required"
      },
      {
        id: "item-4",
        sku: "CASH-DRW-004",
        name: "APG Series 100 Cash Drawer",
        category: "Cash Drawer",
        quantity: 2,
        unitPrice: 55.00,
        totalPrice: 110.00,
        status: "packed",
        location: "A-1-05",
        condition: "new"
      }
    ],
    trackingEvents: [
      {
        id: "track-1",
        timestamp: "2024-01-10T09:00:00Z",
        status: "Order Created",
        description: "Order received from merchant portal",
        location: "System",
        details: ["Order value: $2,450.00", "12 items total", "High priority assigned"]
      },
      {
        id: "track-2",
        timestamp: "2024-01-10T09:15:00Z",
        status: "Order Validated",
        description: "Inventory check completed, all items available",
        location: "Warehouse Management System",
        user: "System Auto-Check",
        details: ["Inventory verified", "Locations assigned", "Pick list generated"]
      },
      {
        id: "track-3",
        timestamp: "2024-01-10T10:30:00Z",
        status: "Assigned",
        description: "Order assigned to fulfillment staff",
        location: "Assignment Queue",
        user: "Warehouse Manager",
        details: ["Assigned to: John Smith", "Expected completion: 2 hours"]
      },
      {
        id: "track-4",
        timestamp: "2024-01-10T11:45:00Z",
        status: "Picking Started",
        description: "Fulfillment staff began picking items",
        location: "Warehouse Floor",
        user: "John Smith",
        details: ["Pick list: PL-2024-001", "Starting location: A-3-15"]
      },
      {
        id: "track-5",
        timestamp: "2024-01-10T13:20:00Z",
        status: "Partially Picked",
        description: "7 of 12 items picked successfully",
        location: "Picking Station 3",
        user: "John Smith",
        details: ["Progress: 65%", "Items remaining: 5", "Current location: C-2-22"]
      }
    ]
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    merchant: "Retail Hub",
    status: "pending",
    priority: "medium",
    items: 8,
    dueDate: "2024-01-16",
    createdAt: "2024-01-11",
    value: 1875.50,
    shippingAddress: "456 Oak Ave, Los Angeles, CA 90210",
    estimatedTime: "1.5 hours",
    merchantEmail: "orders@retailhub.com",
    orderItems: [
      {
        id: "item-5",
        sku: "TAB-POS-005",
        name: "iPad POS Stand",
        category: "Tablet Stand",
        quantity: 4,
        unitPrice: 149.00,
        totalPrice: 596.00,
        status: "pending",
        location: "D-1-12",
        condition: "new"
      },
      {
        id: "item-6",
        sku: "BAR-SCN-006",
        name: "Zebra DS2208 Barcode Scanner",
        category: "Barcode Scanner",
        quantity: 2,
        unitPrice: 175.00,
        totalPrice: 350.00,
        status: "pending",
        location: "B-3-18",
        condition: "new"
      },
      {
        id: "item-7",
        sku: "MOB-RDR-007",
        name: "PayPal Here Card Reader",
        category: "Mobile Reader",
        quantity: 2,
        unitPrice: 169.75,
        totalPrice: 339.50,
        status: "pending",
        location: "A-2-09",
        condition: "refurbished",
        notes: "Certified refurbished, 90-day warranty"
      }
    ],
    trackingEvents: [
      {
        id: "track-6",
        timestamp: "2024-01-11T14:30:00Z",
        status: "Order Created",
        description: "Order received from merchant portal",
        location: "System",
        details: ["Order value: $1,875.50", "8 items total", "Medium priority assigned"]
      },
      {
        id: "track-7",
        timestamp: "2024-01-11T14:45:00Z",
        status: "Awaiting Assignment",
        description: "Order queued for fulfillment staff assignment",
        location: "Assignment Queue",
        details: ["Position in queue: 3", "Estimated assignment: Within 2 hours"]
      }
    ]
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    merchant: "QuickMart",
    status: "packed",
    priority: "low",
    items: 5,
    assignedTo: "Sarah Johnson",
    dueDate: "2024-01-14",
    createdAt: "2024-01-09",
    value: 945.25,
    shippingAddress: "789 Pine St, Chicago, IL 60601",
    estimatedTime: "30 minutes",
    progress: 100,
    merchantPhone: "+1 (555) 987-6543",
    orderItems: [
      {
        id: "item-8",
        sku: "SIMPLE-POS-008",
        name: "Square Terminal",
        category: "All-in-One POS",
        quantity: 1,
        unitPrice: 299.00,
        totalPrice: 299.00,
        status: "packed",
        location: "Packing Station 2",
        serialNumber: "SQR-TERM-24003",
        condition: "new"
      },
      {
        id: "item-9",
        sku: "RECEIPT-009",
        name: "Receipt Paper Rolls (50pk)",
        category: "Consumables",
        quantity: 4,
        unitPrice: 25.50,
        totalPrice: 102.00,
        status: "packed",
        location: "Packing Station 2",
        condition: "new"
      },
      {
        id: "item-10",
        sku: "CLEAN-KIT-010",
        name: "POS Cleaning Kit",
        category: "Maintenance",
        quantity: 2,
        unitPrice: 15.00,
        totalPrice: 30.00,
        status: "packed",
        location: "Packing Station 2",
        condition: "new"
      }
    ],
    trackingEvents: [
      {
        id: "track-8",
        timestamp: "2024-01-09T08:00:00Z",
        status: "Order Created",
        description: "Order received from merchant portal",
        location: "System",
        details: ["Order value: $945.25", "5 items total", "Low priority assigned"]
      },
      {
        id: "track-9",
        timestamp: "2024-01-09T10:00:00Z",
        status: "Assigned",
        description: "Order assigned to fulfillment staff",
        location: "Assignment Queue",
        user: "Warehouse Manager",
        details: ["Assigned to: Sarah Johnson"]
      },
      {
        id: "track-10",
        timestamp: "2024-01-09T10:30:00Z",
        status: "Picking Completed",
        description: "All items picked successfully",
        location: "Picking Station 1",
        user: "Sarah Johnson",
        details: ["Pick time: 25 minutes", "All items verified"]
      },
      {
        id: "track-11",
        timestamp: "2024-01-09T11:00:00Z",
        status: "Packed",
        description: "Order packed and ready for shipping",
        location: "Packing Station 2",
        user: "Sarah Johnson",
        details: ["Package weight: 2.5 lbs", "Ready for carrier pickup"]
      }
    ]
  }
];

export function ViewOrdersFlow({ onBack, onClose, currentRole }: ViewOrdersFlowProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [assignFlowOpen, setAssignFlowOpen] = useState(false);
  const [shipFlowOpen, setShipFlowOpen] = useState(false);
  const [flowOrder, setFlowOrder] = useState<Order | null>(null);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.shippingAddress.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusColor = (status: Order['status']) => {
    const colors = {
      pending: 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
      processing: 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800',
      picking: 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800',
      packed: 'bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800',
      shipped: 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800',
      delivered: 'bg-muted text-foreground border-border'
    };
    return colors[status];
  };

  const getPriorityColor = (priority: Order['priority']) => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[priority];
  };

  const handleStatusUpdate = async (orderId: string, newStatus: Order['status']) => {
    setIsUpdating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsUpdating(false);
    // Update would happen here
    console.log(`Updated order ${orderId} to ${newStatus}`);
  };

  const handleAssignToMe = (order: Order) => {
    setFlowOrder(order);
    setAssignFlowOpen(true);
    setSelectedOrder(null); // Close the order details modal
  };

  const handleShipOrder = (order: Order) => {
    setFlowOrder(order);
    setShipFlowOpen(true);
    setSelectedOrder(null); // Close the order details modal
  };

  const canAssignOrder = (order: Order) => {
    return (order.status === 'pending' || order.status === 'processing') && !order.assignedTo;
  };

  const canShipOrder = (order: Order) => {
    return order.status === 'packed';
  };

  const renderActionButtons = (order: Order) => (
    <div className="flex gap-3 pt-4 border-t">
      {canAssignOrder(order) && (
        <Button
          onClick={() => handleAssignToMe(order)}
          disabled={isUpdating}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          {isUpdating ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Updating...
            </>
          ) : (
            <>
              <User className="h-4 w-4 mr-2" />
              Assign to Me
            </>
          )}
        </Button>
      )}
      {canShipOrder(order) && (
        <Button
          onClick={() => handleShipOrder(order)}
          className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90"
        >
          <Truck className="h-4 w-4 mr-2" />
          Ship Order
        </Button>
      )}
    </div>
  );

  const renderOrderCard = (order: Order) => (
    <Card 
      key={order.id} 
      className="hover:shadow-md transition-all duration-200 cursor-pointer border border-border hover:border-blue-300"
      onClick={() => setSelectedOrder(order)}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-foreground">{order.orderNumber}</h4>
              <Badge className={getPriorityColor(order.priority)}>
                {order.priority}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{order.merchant}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="outline" className={getStatusColor(order.status)}>
              {order.status}
            </Badge>
            <span className="text-xs text-muted-foreground">{order.estimatedTime}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Progress Bar (if in progress) */}
          {order.progress !== undefined && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{order.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${order.progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Order Details */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{order.items} items</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Due {order.dueDate}</span>
            </div>
            {order.assignedTo && (
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{order.assignedTo}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground truncate">${order.value.toFixed(2)}</span>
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
                setSelectedOrder(order);
              }}
            >
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Filters and Search */}
      <div className="p-4 border-b bg-card space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders by number, merchant, or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-10"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Filters:</span>
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32 h-8">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">To-Do</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="picking">Picking</SelectItem>
              <SelectItem value="packed">Packed</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-32 h-8">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            variant="outline" 
            size="sm" 
            className="h-8"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("all");
              setPriorityFilter("all");
            }}
          >
            Clear Filters
          </Button>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Showing {filteredOrders.length} of {mockOrders.length} orders
          </span>
          <Button variant="ghost" size="sm" className="h-8 gap-1">
            <RefreshCw className="h-3 w-3" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Orders List */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={filteredOrders.length === 0}
            error={error ? toAppError(error) : null}
            skeletonType="list"
            skeletonCount={3}
            emptyState={
              searchTerm || statusFilter !== "all" || priorityFilter !== "all"
                ? {
                    icon: Package,
                    title: "No Orders Found",
                    description: "Try adjusting your search or filters",
                    action: {
                      label: "Clear Filters",
                      onClick: () => {
                        setSearchTerm("");
                        setStatusFilter("all");
                        setPriorityFilter("all");
                      },
                    },
                    variant: "default" as const,
                  }
                : {
                    icon: Package,
                    title: "No Orders Found",
                    description: "No orders available at the moment",
                    variant: "default" as const,
                  }
            }
          >
            <div className="space-y-3">
              {filteredOrders.map(renderOrderCard)}
            </div>
          </AsyncDataContainer>
        </div>
      </ScrollArea>

      {/* Order Details Modal */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>
              View and manage order information
            </DialogDescription>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-6">
              {/* Order Header */}
              <div className="flex items-start justify-between p-4 bg-muted rounded-lg">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {selectedOrder.orderNumber}
                  </h3>
                  <p className="text-muted-foreground">{selectedOrder.merchant}</p>
                  <p className="text-sm text-muted-foreground">
                    Created {selectedOrder.createdAt}
                  </p>
                </div>
                <div className="text-right space-y-2">
                  <Badge className={getStatusColor(selectedOrder.status)}>
                    {selectedOrder.status}
                  </Badge>
                  <Badge className={getPriorityColor(selectedOrder.priority)}>
                    {selectedOrder.priority} priority
                  </Badge>
                </div>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="items">Items</TabsTrigger>
                  <TabsTrigger value="tracking">Tracking</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Items Count</label>
                        <p className="text-foreground">{selectedOrder.items} items</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Order Value</label>
                        <p className="text-foreground">${selectedOrder.value.toFixed(2)}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Due Date</label>
                        <p className="text-foreground">{selectedOrder.dueDate}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Assigned To</label>
                        <p className="text-foreground">{selectedOrder.assignedTo || "Unassigned"}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Estimated Time</label>
                        <p className="text-foreground">{selectedOrder.estimatedTime}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Shipping Address</label>
                        <p className="text-foreground">{selectedOrder.shippingAddress}</p>
                      </div>
                    </div>
                  </div>
                  {renderActionButtons(selectedOrder)}
                </TabsContent>
                
                <TabsContent value="items" className="space-y-4">
                  {selectedOrder.orderItems && selectedOrder.orderItems.length > 0 ? (
                    <div className="space-y-3">
                      {selectedOrder.orderItems.map((item) => (
                        <Card key={item.id} className="border border-border">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3">
                                {/* Item Icon */}
                                <div className="p-2 bg-muted rounded-lg">
                                  {item.category === "POS Terminal" && <Monitor className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Card Reader" && <CreditCard className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Receipt Printer" && <Printer className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Cash Drawer" && <Archive className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Tablet Stand" && <Smartphone className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Barcode Scanner" && <Camera className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Mobile Reader" && <Smartphone className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "All-in-One POS" && <Monitor className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Consumables" && <Package className="h-5 w-5 text-muted-foreground" />}
                                  {item.category === "Maintenance" && <Package className="h-5 w-5 text-muted-foreground" />}
                                </div>
                                
                                {/* Item Details */}
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <h4 className="font-medium text-foreground">{item.name}</h4>
                                    <Badge variant="outline" className={
                                      item.status === 'shipped' ? 'bg-transparent dark:bg-green-950/20 text-green-700 border-green-200 dark:border-green-800' :
                                      item.status === 'packed' ? 'bg-transparent dark:bg-blue-950/20 text-blue-700 border-blue-200 dark:border-blue-800' :
                                      item.status === 'picked' ? 'bg-transparent dark:bg-orange-950/20 text-orange-700 border-orange-200 dark:border-orange-800' :
                                      'bg-transparent dark:bg-yellow-950/20 text-yellow-700 border-yellow-200 dark:border-yellow-800'
                                    }>
                                      {item.status}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">{item.sku}</p>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span>Qty: {item.quantity}</span>
                                    <span>Location: {item.location}</span>
                                    <span className="text-muted-foreground">•</span>
                                    <span>{item.condition}</span>
                                  </div>
                                  {item.serialNumber && (
                                    <p className="text-xs text-muted-foreground font-mono">Serial: {item.serialNumber}</p>
                                  )}
                                  {item.notes && (
                                    <p className="text-xs text-muted-foreground mt-2">{item.notes}</p>
                                  )}
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-medium text-foreground">${item.totalPrice.toFixed(2)}</p>
                                <p className="text-sm text-muted-foreground">${item.unitPrice.toFixed(2)} each</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Package className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">No detailed item information available</p>
                    </div>
                  )}
                  {renderActionButtons(selectedOrder)}
                </TabsContent>
                
                <TabsContent value="tracking" className="space-y-4">
                  {selectedOrder.trackingEvents && selectedOrder.trackingEvents.length > 0 ? (
                    <div className="space-y-4">
                      {selectedOrder.trackingEvents.map((event, index) => (
                        <div key={event.id} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-full">
                              <Clock className="h-4 w-4 text-blue-600" />
                            </div>
                            {index < selectedOrder.trackingEvents!.length - 1 && (
                              <div className="w-px h-6 bg-gray-200 mt-2" />
                            )}
                          </div>
                          <div className="flex-1 pb-6">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-medium text-foreground">{event.status}</h4>
                              <span className="text-sm text-muted-foreground">
                                {new Date(event.timestamp).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                            <div className="text-xs text-muted-foreground">
                              <span>Location: {event.location}</span>
                              {event.user && <span> • User: {event.user}</span>}
                            </div>
                            {event.details && event.details.length > 0 && (
                              <div className="mt-2 space-y-1">
                                {event.details.map((detail, index) => (
                                  <p key={index} className="text-xs text-muted-foreground">• {detail}</p>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">No tracking information available</p>
                    </div>
                  )}
                  {renderActionButtons(selectedOrder)}
                </TabsContent>
              </Tabs>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Assign to Me Flow Dialog */}
      <Dialog open={assignFlowOpen} onOpenChange={setAssignFlowOpen}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">
            Assign Order to Me
          </DialogTitle>
          <DialogDescription className="sr-only">
            Assign the selected order to yourself and configure assignment preferences including estimated completion time, priority settings, and assignment notes.
          </DialogDescription>
          <AssignToMeFlow
            onBack={() => setAssignFlowOpen(false)}
            onClose={() => setAssignFlowOpen(false)}
            currentRole={currentRole}
            orderId={flowOrder?.id}
            orderData={flowOrder ? {
              orderNumber: flowOrder.orderNumber,
              merchant: flowOrder.merchant,
              items: flowOrder.items,
              priority: flowOrder.priority,
              estimatedTime: flowOrder.estimatedTime,
              value: flowOrder.value,
              dueDate: flowOrder.dueDate,
              status: flowOrder.status
            } : undefined}
          />
        </DialogContent>
      </Dialog>

      {/* Ship Order Flow Dialog */}
      <Dialog open={shipFlowOpen} onOpenChange={setShipFlowOpen}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">
            Ship Order
          </DialogTitle>
          <DialogDescription className="sr-only">
            Configure shipping details for the selected order including carrier selection, tracking information, package details, and shipping preferences.
          </DialogDescription>
          <ShipOrderFlow
            onBack={() => setShipFlowOpen(false)}
            onClose={() => setShipFlowOpen(false)}
            currentRole={currentRole}
            orderId={flowOrder?.id}
            orderData={flowOrder ? {
              orderNumber: flowOrder.orderNumber,
              merchant: flowOrder.merchant,
              items: flowOrder.items,
              priority: flowOrder.priority,
              value: flowOrder.value,
              shippingAddress: flowOrder.shippingAddress,
              merchantEmail: flowOrder.merchantEmail,
              merchantPhone: flowOrder.merchantPhone,
              status: flowOrder.status
            } : undefined}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
