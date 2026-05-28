import { useState, useEffect } from 'react';
import {
  Package,
  Truck,
  Search,
  Download,
  RefreshCw,
  Eye,
  UserCheck,
  RotateCcw,
  AlertOctagon,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Clock,
  PackageCheck
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { UserRole } from "../../App";
import { ReturnOrder, CancellationOrder } from "./order-management/types";
import { AsyncDataContainer } from "../ui/async-data-container";

interface StandardOrder {
  id: string;
  merchantName: string;
  items: number;
  status: string;
  priority: string;
  assignedTo: string;
  dueDate: string;
  type: string;
}

interface SupplierReturn {
  id: string;
  supplierName: string;
  itemsReturned: string;
  returnStatus: string;
  initiatedDate: string;
  assignedTo: string;
  priority: string;
  type: string;
}

type FilteredOrder = StandardOrder | ReturnOrder | SupplierReturn | CancellationOrder;

interface FilteredOrdersPageProps {
  currentRole: UserRole;
  filterType: string;
  onBack: () => void;
  onNavigateToWorkflow?: (orderId: string) => void;
  onNavigateToManagerWorkflow?: (orderId: string) => void;
  onNavigateToAdminWorkflow?: (orderId: string) => void;
  onNavigateToReturnHandling?: (returnOrder: ReturnOrder) => void;
  onNavigateToOrderCancellation?: (cancellationOrder: CancellationOrder) => void;
  onNavigateToPreShippingCancellation?: (orderId: string) => void;
  onNavigateToPostShippingCancellation?: (orderId: string) => void;
}

export function FilteredOrdersPage({ 
  currentRole, 
  filterType,
  onBack,
  onNavigateToWorkflow,
  onNavigateToManagerWorkflow,
  onNavigateToAdminWorkflow,
  onNavigateToReturnHandling,
  onNavigateToOrderCancellation,
  onNavigateToPreShippingCancellation,
  onNavigateToPostShippingCancellation
}: FilteredOrdersPageProps) {

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Role-based access control
  const hasFullAccess = currentRole === "super-admin";
  const hasManagerAccess = currentRole === "warehouse-manager" || hasFullAccess;

  // Mock data for different order types
  const getAllOrders = () => {
    const newOrders = [
      {
        id: "ORD-2025-001",
        merchantName: "TechCorp Solutions",
        items: 12,
        status: "pending",
        priority: "high",
        assignedTo: "John Smith",
        dueDate: "01/15/2025 2:00 PM",
        type: "new-orders"
      },
      {
        id: "ORD-2025-008",
        merchantName: "Plaza Electronics",
        items: 3,
        status: "pending",
        priority: "high",
        assignedTo: "John Smith",
        dueDate: "01/12/2025",
        type: "new-orders"
      }
    ];

    const assignedOrders = [
      {
        id: "ORD-2025-002",
        merchantName: "Retail Express",
        items: 8,
        status: "in-progress",
        priority: "medium",
        assignedTo: "Sarah Chen",
        dueDate: "01/15/2025 4:00 PM",
        type: "in-progress"
      },
      {
        id: "ORD-2025-003",
        merchantName: "Quick Mart",
        items: 15,
        status: "in-progress",
        priority: "high",
        assignedTo: "John Smith",
        dueDate: "01/15/2025 12:00 PM",
        type: "in-progress"
      },
      {
        id: "ORD-2025-005",
        merchantName: "Digital Store",
        items: 9,
        status: "shipped",
        priority: "medium",
        assignedTo: "John Smith",
        dueDate: "01/13/2025 3:00 PM",
        type: "in-progress"
      }
    ];

    const returnOrders = [
      {
        id: "RET-2025-001",
        merchantSource: "TechCorp Solutions",
        itemsReturned: "2x POS Terminal, 1x Card Reader",
        returnStatus: "in-progress",
        receivedDate: "01/15/2025 9:30 AM",
        assignedTo: "Emma Wilson",
        priority: "high",
        type: "returned-orders"
      },
      {
        id: "RET-2025-002",
        merchantSource: "Digital Store",
        itemsReturned: "3x Receipt Printer",
        returnStatus: "pending",
        receivedDate: "01/14/2025 11:15 AM",
        assignedTo: "Emma Wilson",
        priority: "medium",
        type: "returned-orders"
      }
    ];

    const supplierReturns = [
      {
        id: "SR-2025-001",
        supplierName: "TechSupply Co.",
        itemsReturned: "5x Defective Scanners",
        returnStatus: "in-progress",
        initiatedDate: "01/15/2025 10:00 AM",
        assignedTo: "Emma Wilson",
        priority: "high",
        type: "supplier-returns"
      },
      {
        id: "SR-2025-002",
        supplierName: "Hardware Direct",
        itemsReturned: "2x Damaged Receipt Rolls",
        returnStatus: "pending",
        initiatedDate: "01/14/2025 2:30 PM",
        assignedTo: "Emma Wilson",
        priority: "medium",
        type: "supplier-returns"
      }
    ];

    const cancelledOrders = [
      {
        id: "CNL-2025-001",
        merchantName: "TechCorp Solutions",
        itemsCancelled: "1x POS Terminal, 2x Card Reader",
        cancellationStatus: "in-progress",
        cancellationDate: "01/15/2025 2:20 PM",
        assignedTo: "Alex Johnson",
        priority: "high",
        type: "cancelled-orders"
      },
      {
        id: "CNL-2025-002",
        merchantName: "Retail Express",
        itemsCancelled: "3x Receipt Printer",
        cancellationStatus: "in-progress",
        cancellationDate: "01/14/2025 10:15 AM",
        assignedTo: "Maya Patel",
        priority: "medium",
        type: "cancelled-orders"
      }
    ];

    return { newOrders, assignedOrders, returnOrders, supplierReturns, cancelledOrders };
  };

  // Utility functions for status and priority colors
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "shipped": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getReturnStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "shipped": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getCancellationStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "shipped": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  // Filter orders based on filter type
  const getFilteredOrders = () => {
    const { newOrders, assignedOrders, returnOrders, supplierReturns, cancelledOrders } = getAllOrders();

    let ordersToFilter: FilteredOrder[] = [];

    if (filterType === "new-orders") {
      ordersToFilter = newOrders as FilteredOrder[];
    } else if (filterType === "in-progress") {
      ordersToFilter = assignedOrders as FilteredOrder[];
    } else if (filterType === "returned-orders") {
      ordersToFilter = returnOrders as unknown as FilteredOrder[];
    } else if (filterType === "supplier-returns") {
      ordersToFilter = supplierReturns as FilteredOrder[];
    } else if (filterType === "cancelled-orders") {
      ordersToFilter = cancelledOrders as unknown as FilteredOrder[];
    }

    // Apply search filter
    const filtered = ordersToFilter.filter((order: any) => {
      // Search filter
      const searchFields = [
        order.id,
        order.merchantName || order.merchantSource || order.supplierName || ""
      ];
      
      if (searchTerm && !searchFields.some((field: string) => 
        field.toLowerCase().includes(searchTerm.toLowerCase())
      )) {
        return false;
      }

      // Status filter
      const orderStatus = order.status || order.returnStatus || order.cancellationStatus;
      if (statusFilter !== "all" && orderStatus !== statusFilter) {
        return false;
      }

      // Priority filter
      if (priorityFilter !== "all" && order.priority !== priorityFilter) {
        return false;
      }

      return true;
    });

    return filtered;
  };

  const filteredOrders = getFilteredOrders();
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, endIndex);

  // Get page title based on filter type
  const getPageTitle = () => {
    switch (filterType) {
      case "in-progress":
        return "Assigned Orders";
      case "new-orders":
        return "New Orders";
      case "returned-orders":
        return "Return Orders";
      case "supplier-returns":
        return "Supplier Returns";
      case "cancelled-orders":
        return "Cancelled Orders";
      default:
        return "Orders";
    }
  };

  const handleStartDetailedWorkflow = (order: StandardOrder) => {
    if (onNavigateToWorkflow) {
      onNavigateToWorkflow(order.id);
    }
  };

  const handleStartManagerWorkflow = (order: StandardOrder) => {
    if (onNavigateToManagerWorkflow) {
      onNavigateToManagerWorkflow(order.id);
    }
  };

  const handleStartAdminWorkflow = (order: StandardOrder) => {
    if (onNavigateToAdminWorkflow) {
      onNavigateToAdminWorkflow(order.id);
    }
  };

  const handleStartReturnProcess = (returnOrder: ReturnOrder) => {
    toast.info("Starting return process workflow", {
      description: `Initiating return processing for ${returnOrder.id}`
    });
  };

  const handleStartCancellationWorkflow = (cancellationOrder: CancellationOrder) => {
    if (onNavigateToOrderCancellation) {
      onNavigateToOrderCancellation(cancellationOrder);
    }
  };

  const handleProcessPreShippingCancellation = (cancellationOrder: CancellationOrder) => {
    toast.info("Processing Pre-Shipping Cancellation", {
      description: `Opening cancellation workflow for ${cancellationOrder.id}`
    });

    if (onNavigateToPreShippingCancellation) {
      onNavigateToPreShippingCancellation(cancellationOrder.id);
    }
  };

  const handleProcessPostShippingCancellation = (cancellationOrder: CancellationOrder) => {
    toast.info("Processing Post-Shipping Cancellation", {
      description: `Opening return inspection & restocking workflow for ${cancellationOrder.id}`
    });

    if (onNavigateToPostShippingCancellation) {
      onNavigateToPostShippingCancellation(cancellationOrder.id);
    }
  };

  const handleOpenShippingStatusDialog = (order: StandardOrder) => {
    toast.success("Viewing shipping status", {
      description: `Order ${order.id} tracking information`
    });
  };

  const handleStartPacking = (order: StandardOrder) => {
    toast.info("Starting packing workflow", {
      description: `Begin packing for ${order.id}`
    });
  };

  const handleTrackOrder = (order: StandardOrder) => {
    toast.info("Tracking order", {
      description: `Viewing tracking information for ${order.id}`
    });
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Package className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
              {getPageTitle()}
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">
              {filteredOrders.length} {filteredOrders.length === 1 ? 'order' : 'orders'} found
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 bg-card p-4 sm:p-6 rounded-lg border border-border shadow-sm">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search orders by ID or merchant name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">To-Do</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Orders Table */}
      <Card className="border border-border/60 shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[15%]">Order</TableHead>
                <TableHead className="w-[20%] hidden sm:table-cell">
                  {filterType === "supplier-returns" ? "Supplier" : "Merchant"}
                </TableHead>
                <TableHead className="w-[12%] hidden md:table-cell">Items</TableHead>
                <TableHead className="w-[15%]">Status</TableHead>
                <TableHead className="w-[15%] hidden lg:table-cell">Priority</TableHead>
                <TableHead className="w-[12%] hidden lg:table-cell">Date</TableHead>
                <TableHead className="text-left w-[15%] pl-8">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No orders found matching your criteria
                  </TableCell>
                </TableRow>
              ) : (
                paginatedOrders.map((order: any) => {
                  // Regular Orders (New Orders, Assigned Orders)
                  if (filterType === "new-orders" || filterType === "in-progress") {
                    return (
                      <TableRow key={order.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium w-[15%]">
                          <span>{order.id}</span>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell w-[20%]">
                          <div className="truncate">{order.merchantName}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell w-[12%]">
                          <div className="truncate">{order.items}</div>
                        </TableCell>
                        <TableCell className="w-[15%]">
                          <Badge className={`text-xs ${getStatusColor(order.status)} w-20`}>
                            <span className="capitalize">{order.status === 'pending' ? 'To-Do' : order.status}</span>
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[15%]">
                          <Badge className={`text-xs ${getPriorityColor(order.priority)} w-16`}>
                            {order.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[12%]">
                          <div className="text-sm text-foreground">
                            {typeof order.dueDate === 'string' 
                              ? order.dueDate.split(' ')[0].split('T')[0]
                              : new Date(order.dueDate).toISOString().split('T')[0]
                            }
                          </div>
                        </TableCell>
                        <TableCell className="text-left pl-8 w-[15%]">
                          <div className="flex items-center justify-start gap-0.5">
                            {currentRole === "fulfillment-staff" && (
                              <>
                                {order.status === "pending" && (
                                  <Button 
                                    size="sm" 
                                    onClick={() => handleStartDetailedWorkflow(order)} 
                                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 px-1.5 py-1 h-6 text-xs w-16"
                                  >
                                    <span className="hidden sm:inline">Start</span>
                                  </Button>
                                )}
                                {order.status === "in-progress" && (
                                  <Button size="sm" variant="outline" onClick={() => handleStartPacking(order)} className="px-1.5 py-1 h-6 text-xs w-16">
                                    <span className="hidden sm:inline">Pack</span>
                                  </Button>
                                )}
                                {order.status === "shipped" && (
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleOpenShippingStatusDialog(order)} 
                                    className="px-1.5 py-1 h-6 text-xs border-green-200 dark:border-green-800 text-foreground hover:bg-transparent dark:bg-green-950/20 dark:hover:bg-green-950/20 dark:bg-green-950/20 w-16"
                                  >
                                    <span className="hidden sm:inline">View</span>
                                  </Button>
                                )}
                              </>
                            )}

                            {hasManagerAccess && (
                              <>
                                <Button 
                                  size="sm" 
                                  onClick={() => handleStartManagerWorkflow(order)} 
                                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 px-1.5 py-1 h-6 text-xs w-16"
                                >
                                  <span className="hidden sm:inline">Manage</span>
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => handleTrackOrder(order)} className="px-1.5 py-1 h-6 text-xs w-16">
                                  <span className="hidden sm:inline">Track</span>
                                </Button>
                              </>
                            )}

                            {hasFullAccess && (
                              <Button 
                                size="sm" 
                                onClick={() => handleStartAdminWorkflow(order)} 
                                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 px-1.5 py-1 h-6 text-xs w-16"
                              >
                                <span className="hidden sm:inline">Admin</span>
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  }

                  // Return Orders
                  if (filterType === "returned-orders") {
                    return (
                      <TableRow key={order.id} className="hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20/70 bg-transparent dark:bg-orange-950/20/50">
                        <TableCell className="font-medium w-[15%]">
                          <span>{order.id}</span>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell w-[20%]">
                          <div className="truncate">{order.merchantSource}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell w-[12%]">
                          <div className="text-sm text-foreground truncate">
                            {Array.isArray(order.itemsReturned) ? order.itemsReturned.length : (typeof order.itemsReturned === 'string' ? order.itemsReturned.split(',').length : order.itemsReturned)}
                          </div>
                        </TableCell>
                        <TableCell className="w-[15%]">
                          <Badge className={`text-xs ${getReturnStatusColor(order.returnStatus)} w-20`}>
                            <span className="capitalize">{order.returnStatus === 'pending' ? 'To-Do' : order.returnStatus}</span>
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[15%]">
                          <Badge className={`text-xs ${getPriorityColor(order.priority)} w-16`}>
                            {order.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[12%]">
                          <div className="text-sm text-foreground">
                            {typeof order.receivedDate === 'string' 
                              ? order.receivedDate.split(' ')[0].split('T')[0]
                              : new Date(order.receivedDate).toISOString().split('T')[0]
                            }
                          </div>
                        </TableCell>
                        <TableCell className="text-left pl-8 w-[15%]">
                          <div className="flex items-center justify-start gap-0.5">
                            {currentRole === "fulfillment-staff" && (
                              <>
                                {order.returnStatus === "pending" && (
                                  <Button 
                                    size="sm" 
                                    onClick={() => {
                                      if (onNavigateToReturnHandling) {
                                        onNavigateToReturnHandling(order);
                                        toast.success("Starting Return Handling", {
                                          description: `Opening complete return workflow for ${order.id}`
                                        });
                                      }
                                    }}
                                    className="bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 px-1.5 py-1 h-6 text-xs text-white w-16"
                                    title={`Process return for order ${order.id}`}
                                    aria-label={`Start return handling workflow for order ${order.id}`}
                                  >
                                    <span className="hidden sm:inline">Process</span>
                                  </Button>
                                )}
                                {order.returnStatus === "in-progress" && (
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="border-orange-200 dark:border-orange-800 text-foreground hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20 px-1.5 py-1 h-6 text-xs w-16"
                                    onClick={() => {
                                      if (onNavigateToReturnHandling) {
                                        onNavigateToReturnHandling(order);
                                        toast.success("Starting Return Handling", {
                                          description: `Opening complete return workflow for ${order.id}`
                                        });
                                      }
                                    }}
                                    title={`Process return for order ${order.id}`}
                                    aria-label={`Start return handling workflow for order ${order.id}`}
                                  >
                                    <span className="hidden sm:inline">Process</span>
                                  </Button>
                                )}
                              </>
                            )}

                            {hasManagerAccess && (
                              <>
                                <Button size="sm" className="bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                                  <span className="hidden sm:inline">Manage</span>
                                </Button>
                                <Button variant="outline" size="sm" className="border-orange-200 dark:border-orange-800 text-foreground hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20 px-1.5 py-1 h-6 text-xs w-16">
                                  <span className="hidden sm:inline">Restock</span>
                                </Button>
                              </>
                            )}

                            {hasFullAccess && (
                              <Button size="sm" className="bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                                <span className="hidden sm:inline">Admin</span>
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  }

                  // Supplier Returns
                  if (filterType === "supplier-returns") {
                    return (
                      <TableRow key={order.id} className="hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20/70 bg-transparent dark:bg-purple-950/20/50">
                        <TableCell className="font-medium w-[15%]">
                          <span>{order.id}</span>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell w-[20%]">
                          <div className="truncate">{order.supplierName}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell w-[12%]">
                          <div className="text-sm text-foreground truncate">
                            {Array.isArray(order.itemsReturned) ? order.itemsReturned.length : (typeof order.itemsReturned === 'string' ? order.itemsReturned.split(',').length : order.itemsReturned)}
                          </div>
                        </TableCell>
                        <TableCell className="w-[15%]">
                          <Badge className={`text-xs ${getReturnStatusColor(order.returnStatus)} w-20`}>
                            <span className="capitalize">{order.returnStatus === 'pending' ? 'To-Do' : order.returnStatus}</span>
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[15%]">
                          <Badge className={`text-xs ${getPriorityColor(order.priority)} w-16`}>
                            {order.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[12%]">
                          <div className="text-sm text-foreground">
                            {typeof order.initiatedDate === 'string' 
                              ? order.initiatedDate.split(' ')[0].split('T')[0]
                              : new Date(order.initiatedDate).toISOString().split('T')[0]
                            }
                          </div>
                        </TableCell>
                        <TableCell className="text-left pl-8 w-[15%]">
                          <div className="flex items-center justify-start gap-0.5">
                            {currentRole === "fulfillment-staff" && (
                              <>
                                {order.returnStatus === "pending" && (
                                  <Button 
                                    size="sm" 
                                    className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 px-1.5 py-1 h-6 text-xs text-white w-16"
                                  >
                                    <span className="hidden sm:inline">Start</span>
                                  </Button>
                                )}
                                {order.returnStatus === "in-progress" && (
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="border-purple-200 dark:border-purple-800 text-foreground hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20 px-1.5 py-1 h-6 text-xs w-16"
                                  >
                                    <span className="hidden sm:inline">Process</span>
                                  </Button>
                                )}
                              </>
                            )}

                            {hasManagerAccess && (
                              <>
                                <Button size="sm" className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                                  <span className="hidden sm:inline">Manage</span>
                                </Button>
                                <Button variant="outline" size="sm" className="border-purple-200 dark:border-purple-800 text-foreground hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20 px-1.5 py-1 h-6 text-xs w-16">
                                  <span className="hidden sm:inline">Approve</span>
                                </Button>
                              </>
                            )}

                            {hasFullAccess && (
                              <Button size="sm" className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                                <span className="hidden sm:inline">Admin</span>
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  }

                  // Cancelled Orders
                  if (filterType === "cancelled-orders") {
                    return (
                      <TableRow key={order.id} className="hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20/70 bg-transparent dark:bg-red-950/20/50">
                        <TableCell className="font-medium w-[15%]">
                          <span>{order.id}</span>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell w-[20%]">
                          <div className="truncate">{order.merchantName}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell w-[12%]">
                          <div className="text-sm text-foreground truncate">
                            {Array.isArray(order.itemsCancelled) ? order.itemsCancelled.length : (typeof order.itemsCancelled === 'string' ? order.itemsCancelled.split(',').length : order.itemsCancelled)}
                          </div>
                        </TableCell>
                        <TableCell className="w-[15%]">
                          <Badge className={`text-xs ${getCancellationStatusColor(order.cancellationStatus)} w-20`}>
                            <span className="capitalize">{order.cancellationStatus === 'pending' ? 'To-Do' : order.cancellationStatus}</span>
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[15%]">
                          <Badge className={`text-xs ${getPriorityColor(order.priority)} w-16`}>
                            {order.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell w-[12%]">
                          <div className="text-sm text-foreground">
                            {typeof order.cancellationDate === 'string' 
                              ? order.cancellationDate.split(' ')[0].split('T')[0]
                              : new Date(order.cancellationDate).toISOString().split('T')[0]
                            }
                          </div>
                        </TableCell>
                        <TableCell className="text-left pl-8 w-[15%]">
                          <div className="flex items-center justify-start gap-0.5">
                            {currentRole === "fulfillment-staff" && (
                              <>
                                {order.cancellationStatus === "pending" && (
                                  <Button 
                                    size="sm" 
                                    onClick={() => handleStartCancellationWorkflow(order)} 
                                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 px-1.5 py-1 h-6 text-xs w-16"
                                  >
                                    <span className="hidden sm:inline">Start</span>
                                  </Button>
                                )}
                                {order.cancellationStatus === "in-progress" && (
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="border-blue-200 dark:border-blue-800 text-blue-700 hover:bg-transparent dark:bg-blue-950/20 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 px-1.5 py-1 h-6 text-xs w-16"
                                    onClick={() => handleProcessPreShippingCancellation(order)}
                                  >
                                    <span className="hidden sm:inline">Process</span>
                                  </Button>
                                )}
                              </>
                            )}

                            {hasManagerAccess && (
                              <>
                                <Button size="sm" className="bg-gradient-to-r from-red-500 to-pink-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                                  <span className="hidden sm:inline">Manage</span>
                                </Button>
                                <Button variant="outline" size="sm" className="border-red-200 dark:border-red-800 text-foreground hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20 px-1.5 py-1 h-6 text-xs w-16">
                                  <span className="hidden sm:inline">Review</span>
                                </Button>
                              </>
                            )}

                            {hasFullAccess && (
                              <Button size="sm" className="bg-gradient-to-r from-red-500 to-pink-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                                <span className="hidden sm:inline">Admin</span>
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  }

                  return null;
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t">
            <p className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(endIndex, filteredOrders.length)} of {filteredOrders.length} orders
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <div className="flex items-center gap-1">
                <span className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
    </AsyncDataContainer>
  );
}
