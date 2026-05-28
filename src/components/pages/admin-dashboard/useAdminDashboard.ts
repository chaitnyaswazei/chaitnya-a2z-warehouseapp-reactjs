import { useState, useEffect, useCallback } from "react";
import { Order, Worker, SystemConfig, DashboardStats } from "./types";
import { EditFormData } from "./handlers";
import { mockOrders, mockWorkers, mockProcessSteps } from "./mockData";
import { ordersService, adminService } from "../../../services/api";
import { USE_MOCK_DATA } from "../../../config/api";

export function useAdminDashboard() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [workers, setWorkers] = useState<Worker[]>(mockWorkers);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [slaFilter, setSlaFilter] = useState("all");
  const [warehouseFilter, setWarehouseFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("orders");
  const [sortField, setSortField] = useState<keyof Order>("createdAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [systemConfig, setSystemConfig] = useState<SystemConfig>({
    autoAssignmentEnabled: true,
    slaAlertThreshold: 30,
    escalationRules: [],
    processSteps: mockProcessSteps,
    complianceChecks: []
  });
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [auditLogFilter, setAuditLogFilter] = useState("all");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Dialog states for dropdown actions
  const [isViewDetailsOpen, setIsViewDetailsOpen] = useState(false);
  const [isEditOrderOpen, setIsEditOrderOpen] = useState(false);
  const [isCancelOrderOpen, setIsCancelOrderOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [editFormData, setEditFormData] = useState<EditFormData>({
    priority: "",
    shippingMethod: "",
    deliveryPartner: "",
    specialHandling: [],
    specialInstructions: "",
    merchantPhone: "",
    merchantEmail: "",
    merchantAddress: ""
  });
  const [isPriorityDialogOpen, setIsPriorityDialogOpen] = useState(false);
  const [isBulkPriorityDialogOpen, setIsBulkPriorityDialogOpen] = useState(false);
  const [isEmergencyHoldDialogOpen, setIsEmergencyHoldDialogOpen] = useState(false);
  const [isAdminOverrideDialogOpen, setIsAdminOverrideDialogOpen] = useState(false);
  const [isAssignOrderDialogOpen, setIsAssignOrderDialogOpen] = useState(false);
  const [orderForAction, setOrderForAction] = useState<Order | null>(null);
  const [selectedPriority, setSelectedPriority] = useState<"low" | "medium" | "high" | null>(null);

  // Worker management dialog states
  const [isWorkerProfileOpen, setIsWorkerProfileOpen] = useState(false);
  const [isWorkerScheduleOpen, setIsWorkerScheduleOpen] = useState(false);
  const [isAssignTaskOpen, setIsAssignTaskOpen] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);

  // Schedule management dialog states
  const [isEditScheduleOpen, setIsEditScheduleOpen] = useState(false);
  const [isRequestTimeOffOpen, setIsRequestTimeOffOpen] = useState(false);
  const [isAssignOvertimeOpen, setIsAssignOvertimeOpen] = useState(false);

  // Task selection state for assignment dialog
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Fetch orders from API
  const fetchOrders = useCallback(async () => {
    if (USE_MOCK_DATA) return;

    try {
      const response = await ordersService.getOrders({ page: 1, page_size: 50 });
      const apiOrders: Order[] = response.data.map((o: any) => ({
        id: o.order_id || o.order_number || o.id,
        merchantName: o.customer?.name || o.merchant_name || o.customer_name || "Unknown",
        items: o.item_count || o.items_count || o.items?.length || 0,
        status: o.status || "pending",
        priority: o.priority || "medium",
        slaStatus: o.sla_status || "on-track",
        warehouse: o.warehouse?.code || o.warehouse?.name || "",
        assignedStaff: o.assigned_to?.name || o.assigned_to_name || "",
        assignedManager: o.assigned_by || "",
        createdAt: o.created_at || new Date().toISOString(),
        lastUpdated: o.updated_at || o.created_at || new Date().toISOString(),
        progress: o.progress || 0,
        value: o.total_value || o.value || 0,
        complianceFlags: o.compliance_flags || [],
        shippingMethod: o.shipping_method || "",
        deliveryPartner: o.delivery_partner || "",
        specialHandling: o.special_handling || [],
        specialInstructions: o.special_instructions || "",
        merchantPhone: o.customer?.phone || "",
        merchantEmail: o.customer?.email || "",
        merchantAddress: o.customer?.address || "",
      }));

      if (apiOrders.length > 0) {
        setOrders(apiOrders);
      }
    } catch (error) {
      console.error("[AdminDashboard] Failed to fetch orders:", error);
    }
  }, []);

  // Fetch workers from API
  const fetchWorkers = useCallback(async () => {
    if (USE_MOCK_DATA) return;

    try {
      const response = await adminService.getUsers({ page: 1, page_size: 50 });
      const apiWorkers: Worker[] = response.data.map((u: any) => ({
        id: u.id,
        name: u.full_name || `${u.first_name} ${u.last_name}`,
        role: u.roles?.[0] || "staff",
        status: u.is_active ? "available" : "unavailable",
        efficiency: 85,
        ordersCompleted: 0,
        avatar: u.avatar_url,
      }));

      if (apiWorkers.length > 0) {
        setWorkers(apiWorkers);
      }
    } catch (error) {
      console.error("[AdminDashboard] Failed to fetch workers:", error);
    }
  }, []);

  // Fetch data on mount
  useEffect(() => {
    fetchOrders();
    fetchWorkers();
  }, [fetchOrders, fetchWorkers]);

  // Auto-refresh data (poll API or simulate)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!USE_MOCK_DATA) {
        fetchOrders();
      } else {
        setOrders(prevOrders =>
          prevOrders.map(order => ({
            ...order,
            lastUpdated: new Date().toISOString(),
            progress: Math.min(100, order.progress + Math.random() * 2)
          }))
        );
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchOrders]);

  // Filter and sort orders
  const filteredOrders = orders
    .filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.assignedStaff?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.assignedManager?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || order.status === statusFilter;
      const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;
      const matchesSLA = slaFilter === "all" || order.slaStatus === slaFilter;
      const matchesWarehouse = warehouseFilter === "all" || order.warehouse === warehouseFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesSLA && matchesWarehouse;
    })
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      const direction = sortDirection === "asc" ? 1 : -1;

      if (typeof aVal === "string" && typeof bVal === "string") {
        return aVal.localeCompare(bVal) * direction;
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * direction;
      }
      return 0;
    });

  // Statistics
  const stats: DashboardStats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === "pending").length,
    activeOrders: orders.filter(o => o.status === "in-progress").length,
    completedToday: orders.filter(o => o.status === "shipped").length,
    cancelledOrders: orders.filter(o => o.status === "cancelled").length,
    slaViolations: orders.filter(o => o.slaStatus === "violated").length,
    slaAtRisk: orders.filter(o => o.slaStatus === "at-risk").length,
    avgEfficiency: workers.reduce((acc, w) => acc + w.efficiency, 0) / workers.length,
    activeWorkers: workers.filter(w => w.status === "available").length,
    totalWorkers: workers.length,
    complianceFlags: orders.reduce((acc, o) => acc + (o.complianceFlags?.length || 0), 0),
    totalValue: orders.reduce((acc, o) => acc + (o.value || 0), 0),
    avgOrderValue: orders.reduce((acc, o) => acc + (o.value || 0), 0) / orders.length,
    exceptionsActive: orders.filter(o => o.status === "exception").length,
    assignedOrders: orders.filter(o => o.assignedStaff && ["picking", "packing", "in-progress"].includes(o.status)).length,
    newOrders: orders.filter(o => o.status === "pending").length,
    returnOrders: orders.filter(o => o.status === "returned").length,
    supplierReturns: 3,
  };

  return {
    // State
    orders,
    setOrders,
    workers,
    setWorkers,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    slaFilter,
    setSlaFilter,
    warehouseFilter,
    setWarehouseFilter,
    activeTab,
    setActiveTab,
    sortField,
    setSortField,
    sortDirection,
    setSortDirection,
    systemConfig,
    setSystemConfig,
    selectedOrder,
    setSelectedOrder,
    auditLogFilter,
    setAuditLogFilter,
    isGeneratingReport,
    setIsGeneratingReport,

    // Dialog states
    isViewDetailsOpen,
    setIsViewDetailsOpen,
    isEditOrderOpen,
    setIsEditOrderOpen,
    isCancelOrderOpen,
    setIsCancelOrderOpen,
    cancelReason,
    setCancelReason,
    editFormData,
    setEditFormData,
    isPriorityDialogOpen,
    setIsPriorityDialogOpen,
    isBulkPriorityDialogOpen,
    setIsBulkPriorityDialogOpen,
    isEmergencyHoldDialogOpen,
    setIsEmergencyHoldDialogOpen,
    isAdminOverrideDialogOpen,
    setIsAdminOverrideDialogOpen,
    isAssignOrderDialogOpen,
    setIsAssignOrderDialogOpen,
    orderForAction,
    setOrderForAction,
    selectedPriority,
    setSelectedPriority,

    // Worker states
    isWorkerProfileOpen,
    setIsWorkerProfileOpen,
    isWorkerScheduleOpen,
    setIsWorkerScheduleOpen,
    isAssignTaskOpen,
    setIsAssignTaskOpen,
    selectedWorker,
    setSelectedWorker,
    isEditScheduleOpen,
    setIsEditScheduleOpen,
    isRequestTimeOffOpen,
    setIsRequestTimeOffOpen,
    isAssignOvertimeOpen,
    setIsAssignOvertimeOpen,
    selectedTaskId,
    setSelectedTaskId,

    // API methods
    fetchOrders,
    fetchWorkers,

    // Computed values
    filteredOrders,
    stats,
  };
}
