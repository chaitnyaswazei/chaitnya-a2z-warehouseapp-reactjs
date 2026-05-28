import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { UserRole } from "../../../App";
import { Order, CancellationOrder, ReturnOrder, SupplierReturn, ReplacementOrder, ExchangeOrder } from "./types";
import { ordersService } from "../../../services/api";
import { USE_MOCK_DATA } from "../../../config/api";

export function useOrderManagement(currentRole: UserRole) {
  const [activeTab, setActiveTab] = useState("my-tasks");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [orderTypeFilter, setOrderTypeFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [selectedMetric, setSelectedMetric] = useState<string | null>("in-progress");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  // Flow dialog states
  const [showOrderPicking, setShowOrderPicking] = useState(false);
  const [showOrderPacking, setShowOrderPacking] = useState(false);
  const [showOrderValidation, setShowOrderValidation] = useState(false);
  const [showTaskAssignment, setShowTaskAssignment] = useState(false);
  const [showDeliveryHandover, setShowDeliveryHandover] = useState(false);
  const [showOrderTracking, setShowOrderTracking] = useState(false);
  const [showOrderConfiguration, setShowOrderConfiguration] = useState(false);
  const [showSLAMonitoring, setShowSLAMonitoring] = useState(false);
  const [showOrderReporting, setShowOrderReporting] = useState(false);
  const [showSubstitutionRequest, setShowSubstitutionRequest] = useState(false);
  const [showDamageReport, setShowDamageReport] = useState(false);
  const [showOrderApproval, setShowOrderApproval] = useState(false);
  const [showReturnProcess, setShowReturnProcess] = useState(false);
  const [showReturnInspection, setShowReturnInspection] = useState(false);
  const [showReturnHandling, setShowReturnHandling] = useState(false);
  const [showCancellationProcess, setShowCancellationProcess] = useState(false);
  const [showUnpackingFlow, setShowUnpackingFlow] = useState(false);
  const [showSupplierReturnProcess, setShowSupplierReturnProcess] = useState(false);
  const [showTrackingDialog, setShowTrackingDialog] = useState(false);
  const [showShippingStatusDialog, setShowShippingStatusDialog] = useState(false);
  const [showQuickCancelPopup, setShowQuickCancelPopup] = useState(false);

  // Selected items
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [selectedReturnOrder, setSelectedReturnOrder] = useState<any>(null);
  const [selectedCancellationOrder, setSelectedCancellationOrder] = useState<any>(null);
  const [selectedUnpackingOrder, setSelectedUnpackingOrder] = useState<any>(null);
  const [selectedSupplierReturn, setSelectedSupplierReturn] = useState<any>(null);
  const [selectedReplacementOrder, setSelectedReplacementOrder] = useState<any>(null);
  const [selectedOrderTracking, setSelectedOrderTracking] = useState<any>(null);
  const [selectedOrderShipping, setSelectedOrderShipping] = useState<any>(null);
  const [selectedOrderForQuickCancel, setSelectedOrderForQuickCancel] = useState<any>(null);
  const [quickCancelReason, setQuickCancelReason] = useState<string>("");

  // Mock data for orders (fallback when API is empty or disabled)
  const mockOrders: Order[] = [
    {
      id: "ORD-2025-001",
      merchantName: "TechCorp Solutions",
      items: 12,
      priority: "high",
      status: "pending",
      assignedTo: "John Smith",
      assignedBy: "System",
      assignedAt: "2025-01-10T10:30:00Z",
      dueDate: "01/15/2025 2:00 PM",
      location: "Zone A",
      type: "hardware"
    },
    {
      id: "ORD-2025-002",
      merchantName: "SmartRetail Inc",
      items: 8,
      priority: "high",
      status: "pending",
      assignedTo: "John Smith",
      assignedBy: "System",
      assignedAt: "2025-01-11T09:15:00Z",
      dueDate: "01/15/2025 3:00 PM",
      location: "Zone B",
      type: "hardware"
    }
  ];

  const [orders, setOrders] = useState<Order[]>(mockOrders);

  // Fetch orders from API
  const fetchOrders = useCallback(async () => {
    if (USE_MOCK_DATA) {
      console.log("[Orders] Using mock data (USE_MOCK_DATA=true)");
      setOrders(mockOrders);
      return;
    }

    setIsLoadingOrders(true);
    setOrdersError(null);

    try {
      console.log("[Orders] Fetching from API...");
      const response = await ordersService.getOrders({
        page: currentPage,
        page_size: itemsPerPage,
        status: statusFilter !== "all" ? statusFilter : undefined,
        priority: priorityFilter !== "all" ? priorityFilter : undefined,
        search: searchTerm || undefined,
      });

      // Transform API response to match frontend Order type
      const apiOrders: Order[] = response.data.map((order: any) => ({
        id: order.order_id || order.order_number || order.id,
        merchantName: order.customer?.name || order.merchant_name || order.customer_name || "Unknown",
        items: order.item_count || order.items_count || order.items?.length || 0,
        priority: order.priority || "medium",
        status: order.status || "pending",
        assignedTo: order.assigned_to?.name || order.assigned_to_name || order.assigned_to || "",
        assignedBy: order.assigned_by || "System",
        assignedAt: order.assigned_at || order.created_at,
        dueDate: order.due_date || order.estimated_completion || order.created_at,
        location: order.warehouse?.code || order.warehouse?.name || order.warehouse_zone || order.location || "",
        type: order.order_type || "hardware",
      }));

      if (apiOrders.length > 0) {
        console.log(`[Orders] Loaded ${apiOrders.length} orders from API`);
        setOrders(apiOrders);
      } else {
        console.log("[Orders] API returned empty, using mock data");
        setOrders(mockOrders);
      }
    } catch (error) {
      console.error("[Orders] API error, falling back to mock data:", error);
      setOrdersError(error instanceof Error ? error.message : "Failed to fetch orders");
      setOrders(mockOrders);
    } finally {
      setIsLoadingOrders(false);
    }
  }, [currentPage, statusFilter, priorityFilter, searchTerm]);

  // Fetch orders on mount and when filters change
  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Mock data for cancellation orders
  const [cancellationOrders] = useState<CancellationOrder[]>([
    {
      id: "CNL-2025-001",
      merchantName: "TechCorp Solutions",
      itemsCancelled: "1x POS Terminal, 2x Card Reader",
      cancellationStatus: "in-progress",
      cancellationDate: "01/15/2025 2:20 PM",
      location: "Return Zone B",
      assignedTo: "Alex Johnson",
      priority: "high"
    },
    {
      id: "CNL-2025-002",
      merchantName: "Retail Express",
      itemsCancelled: "3x Receipt Printer",
      cancellationStatus: "in-progress",
      cancellationDate: "01/14/2025 10:15 AM",
      location: "QC Area",
      assignedTo: "Maya Patel",
      priority: "medium"
    },
    {
      id: "CNL-2025-003",
      merchantName: "Digital Store",
      itemsCancelled: "2x POS Terminal, 1x Receipt Printer",
      cancellationStatus: "in-progress",
      cancellationDate: "01/15/2025 3:45 PM",
      location: "Return Zone A",
      assignedTo: "Alex Johnson",
      priority: "medium"
    }
  ]);

  // Mock data for return orders
  const [returnOrders] = useState<ReturnOrder[]>([
    {
      id: "RET-2025-001",
      merchantSource: "TechCorp Solutions",
      sourceType: "Merchant",
      itemsReturned: "2x POS Terminal, 1x Card Reader, 1x Receipt Printer",
      returnStatus: "in-progress",
      receivedDate: "01/15/2025 9:30 AM",
      location: "Return Zone A",
      assignedTo: "Emma Wilson",
      priority: "high"
    },
    {
      id: "RET-2025-002",
      merchantSource: "SmartMart Inc",
      sourceType: "Merchant",
      itemsReturned: "1x Barcode Scanner, 2x Receipt Printer",
      returnStatus: "in-progress",
      receivedDate: "01/15/2025 10:15 AM",
      location: "Return Zone A",
      assignedTo: "Emma Wilson",
      priority: "medium"
    },
    {
      id: "RET-2025-003",
      merchantSource: "TechCorp Solutions",
      sourceType: "Merchant",
      itemsReturned: "2x POS Terminal, 1x Card Reader, 1x Receipt Printer (All items in stock)",
      returnStatus: "in-progress",
      receivedDate: "01/15/2025 11:45 AM",
      location: "Return Zone A",
      assignedTo: "Emma Wilson",
      priority: "high"
    }
  ]);

  // Mock data for supplier returns
  const [supplierReturns] = useState<SupplierReturn[]>([
    {
      id: "SUP-RET-2025-001",
      supplierName: "TechHardware Inc.",
      supplierEmail: "returns@techhardware.com",
      supplierPhone: "+1-555-0123",
      supplierAddress: "123 Supplier Lane, Warehouse City, ST 12345",
      itemsReturned: "5x Defective POS Terminal",
      items: [
        { productName: "POS Terminal Pro X1", sku: "PST-X1-001", quantity: 5, condition: "" }
      ],
      returnStatus: "in-progress",
      trackingStatus: "initiated",
      initiatedDate: "01/15/2025 8:00 AM",
      location: "Return Zone B",
      assignedTo: "Emma Wilson",
      priority: "high",
      returnReason: "Manufacturing Defect"
    }
  ]);

  // Mock data for replacement orders
  const [replacementOrders, setReplacementOrders] = useState<ReplacementOrder[]>([
    {
      id: "REP-2025-001",
      merchantName: "Downtown Coffee Shop",
      itemsToReplace: "2x Clover Mini - Defective Screen",
      replacementStatus: "in-progress",
      requestedDate: "01/15/2025 10:00 AM",
      location: "Replacement Zone A",
      assignedTo: "Sarah Chen",
      priority: "high",
      reason: "Hardware Defect"
    },
    {
      id: "REP-2025-002",
      merchantName: "Urban Bistro",
      itemsToReplace: "1x Receipt Printer - Paper Jam Issue",
      replacementStatus: "pending",
      requestedDate: "01/14/2025 3:15 PM",
      location: "QC Area",
      assignedTo: "Mike Davis",
      priority: "medium",
      reason: "Mechanical Failure"
    },
    {
      id: "REP-2025-003",
      merchantName: "Tech Store Plus",
      itemsToReplace: "3x Card Reader - Wrong Model Shipped",
      replacementStatus: "in-progress",
      requestedDate: "01/13/2025 1:45 PM",
      location: "Replacement Zone B",
      assignedTo: "Sarah Chen",
      priority: "high",
      reason: "Wrong Product"
    }
  ]);

  // Exchange orders state - loaded from localStorage
  const [exchangeOrders, setExchangeOrders] = useState<ExchangeOrder[]>([]);

  // Load exchange orders from localStorage on mount
  useEffect(() => {
    const loadExchangeOrders = () => {
      try {
        const storedOrders = localStorage.getItem("exchangeOrders");
        if (storedOrders) {
          const parsedOrders = JSON.parse(storedOrders);
          setExchangeOrders(parsedOrders);
        }
      } catch (error) {
        console.error("Failed to load exchange orders:", error);
      }
    };

    loadExchangeOrders();

    // Set up an interval to check for new exchange orders every 2 seconds
    const interval = setInterval(loadExchangeOrders, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleMetricClick = (filterKey: string) => {
    setSelectedMetric(filterKey);
    setCurrentPage(1);
  };

  const handleOpenQuickCancelPopup = (order: Order) => {
    setSelectedOrderForQuickCancel(order);
    setQuickCancelReason("");
    setShowQuickCancelPopup(true);
  };

  const handleQuickCancelOrder = async () => {
    if (!quickCancelReason) {
      toast.error("Please select a cancellation reason");
      return;
    }

    if (!selectedOrderForQuickCancel) {
      toast.error("No order selected");
      return;
    }

    if (!USE_MOCK_DATA) {
      try {
        await ordersService.cancelOrder(selectedOrderForQuickCancel.id, quickCancelReason);
        toast.success(`Order ${selectedOrderForQuickCancel.id} has been cancelled`);
        fetchOrders();
      } catch (error) {
        console.error("[Orders] Cancel failed:", error);
        toast.error("Failed to cancel order", {
          description: error instanceof Error ? error.message : "Please try again"
        });
      }
    } else {
      setOrders(prev => prev.map(o =>
        o.id === selectedOrderForQuickCancel.id ? { ...o, status: "cancelled" } : o
      ));
      toast.success(`Order ${selectedOrderForQuickCancel.id} has been cancelled`);
    }

    setQuickCancelReason("");
    setSelectedOrderForQuickCancel(null);
    setShowQuickCancelPopup(false);
  };

  const handleCancelQuickCancelPopup = () => {
    setQuickCancelReason("");
    setSelectedOrderForQuickCancel(null);
    setShowQuickCancelPopup(false);
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    if (!USE_MOCK_DATA) {
      try {
        await ordersService.updateStatus(orderId, { status: newStatus });
        toast.success(`Order ${orderId} status updated`, {
          description: `Status changed to ${newStatus}`
        });
        fetchOrders();
      } catch (error) {
        console.error("[Orders] Status update failed:", error);
        toast.error("Failed to update order status", {
          description: error instanceof Error ? error.message : "Please try again"
        });
      }
    } else {
      setOrders(prev => prev.map(o =>
        o.id === orderId ? { ...o, status: newStatus } : o
      ));
      toast.success(`Order ${orderId} status updated`, {
        description: `Status changed to ${newStatus}`
      });
    }
  };

  const handleAssignOrder = async (orderId: string, assigneeId: string, notes?: string) => {
    if (!USE_MOCK_DATA) {
      try {
        await ordersService.assignOrder(orderId, { assignee_id: assigneeId, notes });
        toast.success(`Order ${orderId} assigned successfully`);
        fetchOrders();
      } catch (error) {
        console.error("[Orders] Assignment failed:", error);
        toast.error("Failed to assign order", {
          description: error instanceof Error ? error.message : "Please try again"
        });
      }
    } else {
      toast.success(`Order ${orderId} assigned successfully`);
    }
  };

  const handleUpdateReplacementStatus = (orderId: string, newStatus: string) => {
    setReplacementOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, replacementStatus: newStatus }
          : order
      )
    );

    toast.success(`Order ${orderId} status updated`, {
      description: `Status changed to ${newStatus}`
    });
  };

  return {
    // State
    activeTab,
    searchTerm,
    statusFilter,
    priorityFilter,
    orderTypeFilter,
    viewMode,
    selectedMetric,
    currentPage,
    itemsPerPage,
    isLoadingOrders,
    ordersError,

    // Data
    orders,
    cancellationOrders,
    returnOrders,
    supplierReturns,
    replacementOrders,
    exchangeOrders,

    // Dialog states
    showOrderPicking,
    showOrderPacking,
    showOrderValidation,
    showTaskAssignment,
    showDeliveryHandover,
    showOrderTracking,
    showOrderConfiguration,
    showSLAMonitoring,
    showOrderReporting,
    showSubstitutionRequest,
    showDamageReport,
    showOrderApproval,
    showReturnProcess,
    showReturnInspection,
    showReturnHandling,
    showCancellationProcess,
    showUnpackingFlow,
    showSupplierReturnProcess,
    showTrackingDialog,
    showShippingStatusDialog,
    showQuickCancelPopup,

    // Selected items
    selectedOrder,
    selectedReturnOrder,
    selectedCancellationOrder,
    selectedUnpackingOrder,
    selectedSupplierReturn,
    selectedReplacementOrder,
    selectedOrderTracking,
    selectedOrderShipping,
    selectedOrderForQuickCancel,
    quickCancelReason,

    // Setters
    setActiveTab,
    setSearchTerm,
    setStatusFilter,
    setPriorityFilter,
    setOrderTypeFilter,
    setViewMode,
    setSelectedMetric,
    setCurrentPage,
    setShowOrderPicking,
    setShowOrderPacking,
    setShowOrderValidation,
    setShowTaskAssignment,
    setShowDeliveryHandover,
    setShowOrderTracking,
    setShowOrderConfiguration,
    setShowSLAMonitoring,
    setShowOrderReporting,
    setShowSubstitutionRequest,
    setShowDamageReport,
    setShowOrderApproval,
    setShowReturnProcess,
    setShowReturnInspection,
    setShowReturnHandling,
    setShowCancellationProcess,
    setShowUnpackingFlow,
    setShowSupplierReturnProcess,
    setShowTrackingDialog,
    setShowShippingStatusDialog,
    setShowQuickCancelPopup,
    setSelectedOrder,
    setSelectedReturnOrder,
    setSelectedCancellationOrder,
    setSelectedUnpackingOrder,
    setSelectedSupplierReturn,
    setSelectedReplacementOrder,
    setSelectedOrderTracking,
    setSelectedOrderShipping,
    setSelectedOrderForQuickCancel,
    setQuickCancelReason,
    setReplacementOrders,

    // Handlers
    handleMetricClick,
    handleOpenQuickCancelPopup,
    handleQuickCancelOrder,
    handleCancelQuickCancelPopup,
    handleUpdateReplacementStatus,
    handleUpdateOrderStatus,
    handleAssignOrder,
    fetchOrders,
    setOrders,
  };
}
