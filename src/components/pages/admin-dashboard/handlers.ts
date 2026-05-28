import { Order, Worker, DashboardStats } from "./types";
import { toast } from "sonner";
import { ordersService } from "../../../services/api";
import { USE_MOCK_DATA } from "../../../config/api";

export interface EditFormData {
  priority: Order["priority"] | "";
  shippingMethod: string;
  deliveryPartner: string;
  specialHandling: string[];
  specialInstructions: string;
  merchantPhone: string;
  merchantEmail: string;
  merchantAddress: string;
}

export interface SystemConfig {
  autoAssignmentEnabled: boolean;
  slaAlertThreshold: number;
  processSteps: Array<{ enabled: boolean; [key: string]: unknown }>;
  escalationRules: Array<{ [key: string]: unknown }>;
}

export interface PerformanceMetric {
  category: string;
  efficiency: number;
  target: number;
  completed: number;
}

export interface EfficiencyData {
  name: string;
  value: number;
  color?: string;
}

export const createOrderHandlers = (
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>,
  setOrderForAction: React.Dispatch<React.SetStateAction<Order | null>>,
  setIsViewDetailsOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsEditOrderOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsCancelOrderOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsPriorityDialogOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsAssignOrderDialogOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setEditFormData: React.Dispatch<React.SetStateAction<EditFormData>>,
  setCancelReason: React.Dispatch<React.SetStateAction<string>>,
  setSelectedPriority: React.Dispatch<React.SetStateAction<"low" | "medium" | "high" | null>>,
  onNavigateToOrderDetails?: (orderId: string) => void
) => {
  const handleViewDetails = (order: Order) => {
    setOrderForAction(order);
    setIsViewDetailsOpen(true);
  };

  const handleEditOrder = (order: Order) => {
    setOrderForAction(order);
    setEditFormData({
      priority: order.priority || "",
      shippingMethod: order.shippingMethod || "",
      deliveryPartner: order.deliveryPartner || "",
      specialHandling: order.specialHandling || [],
      specialInstructions: order.specialInstructions || "",
      merchantPhone: order.merchantPhone || "",
      merchantEmail: order.merchantEmail || "",
      merchantAddress: order.merchantAddress || ""
    });
    setIsEditOrderOpen(true);
  };

  const handleConfirmEditOrder = (orderForAction: Order | null, editFormData: EditFormData) => {
    if (!orderForAction) {
      toast.error("No order selected for editing");
      return false;
    }

    if (!editFormData.priority) {
      toast.error("Please select a priority level");
      return false;
    }

    setOrders(prev =>
      prev.map(order =>
        order.id === orderForAction.id
          ? {
              ...order,
              priority: editFormData.priority as Order["priority"],
              shippingMethod: editFormData.shippingMethod || order.shippingMethod,
              deliveryPartner: editFormData.deliveryPartner || order.deliveryPartner,
              specialHandling: editFormData.specialHandling.length > 0 ? editFormData.specialHandling : order.specialHandling,
              specialInstructions: editFormData.specialInstructions || order.specialInstructions,
              merchantPhone: editFormData.merchantPhone || order.merchantPhone,
              merchantEmail: editFormData.merchantEmail || order.merchantEmail,
              merchantAddress: editFormData.merchantAddress || order.merchantAddress,
              lastUpdated: new Date().toISOString()
            }
          : order
      )
    );

    toast.success("Order Updated Successfully", {
      description: `${orderForAction.id} has been updated with new details`
    });

    return true;
  };

  const handleConfirmCancelOrder = async (orderForAction: Order | null, cancelReason: string) => {
    if (!orderForAction) return false;

    if (!cancelReason) {
      toast.error("Please select a reason for cancellation");
      return false;
    }

    if (!USE_MOCK_DATA) {
      try {
        await ordersService.cancelOrder(orderForAction.id, cancelReason);
      } catch (error) {
        toast.error("Failed to cancel order", {
          description: error instanceof Error ? error.message : "Please try again"
        });
        return false;
      }
    }

    setOrders(prev =>
      prev.map(order =>
        order.id === orderForAction.id
          ? {
              ...order,
              status: "cancelled" as const,
              lastUpdated: new Date().toISOString()
            }
          : order
      )
    );

    toast.success("Order Cancelled Successfully!", {
      description: `${orderForAction.id} has been cancelled`
    });

    return true;
  };

  const handleSpecialHandlingChange = (
    handling: string,
    checked: boolean,
    editFormData: EditFormData,
    setEditFormData: React.Dispatch<React.SetStateAction<EditFormData>>
  ) => {
    setEditFormData((prev: EditFormData) => ({
      ...prev,
      specialHandling: checked
        ? [...prev.specialHandling, handling]
        : prev.specialHandling.filter((h: string) => h !== handling)
    }));
  };

  const handleCancelOrder = (order: Order) => {
    setOrderForAction(order);
    setCancelReason("");
    setIsCancelOrderOpen(true);
  };

  const handleEditPriority = (order: Order) => {
    setOrderForAction(order);
    setSelectedPriority(order.priority);
    setIsPriorityDialogOpen(true);
    toast.info("Priority Editor", {
      description: `Editing priority for order ${order.id}`
    });
  };

  const handleAssignOrder = (order: Order) => {
    setOrderForAction(order);
    setIsAssignOrderDialogOpen(true);
    toast.info("Assign Order", {
      description: `Opening assignment dialog for order ${order.id}`
    });
  };

  return {
    handleViewDetails,
    handleEditOrder,
    handleConfirmEditOrder,
    handleConfirmCancelOrder,
    handleSpecialHandlingChange,
    handleCancelOrder,
    handleEditPriority,
    handleAssignOrder,
  };
};

export const createWorkerHandlers = (
  setSelectedWorker: React.Dispatch<React.SetStateAction<Worker | null>>,
  setIsWorkerProfileOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsWorkerScheduleOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsAssignTaskOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsEditScheduleOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsRequestTimeOffOpen: React.Dispatch<React.SetStateAction<boolean>>,
  setIsAssignOvertimeOpen: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const handleViewWorkerProfile = (worker: Worker) => {
    setSelectedWorker(worker);
    setIsWorkerProfileOpen(true);
    toast.info("Opening Worker Profile", {
      description: `Loading profile for ${worker.name}`
    });
  };

  const handleWorkerSchedule = (worker: Worker) => {
    setSelectedWorker(worker);
    setIsWorkerScheduleOpen(true);
    toast.info("Managing Schedule", {
      description: `Opening schedule management for ${worker.name}`
    });
  };

  const handleAssignTask = (worker: Worker) => {
    setSelectedWorker(worker);
    setIsAssignTaskOpen(true);
    toast.info("Task Assignment", {
      description: `Assigning new task to ${worker.name}`
    });
  };

  const handleEditSchedule = (workerName?: string) => {
    setIsEditScheduleOpen(true);
    toast.info("Schedule Management", {
      description: `Opening schedule editor for ${workerName}`
    });
  };

  const handleRequestTimeOff = (workerName?: string) => {
    setIsRequestTimeOffOpen(true);
    toast.info("Time Off Request", {
      description: `Processing time off request for ${workerName}`
    });
  };

  const handleAssignOvertime = (workerName?: string) => {
    setIsAssignOvertimeOpen(true);
    toast.info("Overtime Assignment", {
      description: `Managing overtime schedule for ${workerName}`
    });
  };

  return {
    handleViewWorkerProfile,
    handleWorkerSchedule,
    handleAssignTask,
    handleEditSchedule,
    handleRequestTimeOff,
    handleAssignOvertime,
  };
};

export const handleSystemReportDownload = async (
  isGeneratingReport: boolean,
  setIsGeneratingReport: React.Dispatch<React.SetStateAction<boolean>>,
  stats: DashboardStats,
  orders: Order[],
  workers: Worker[],
  systemConfig: SystemConfig,
  performanceMetricsData: PerformanceMetric[],
  efficiencyData: EfficiencyData[]
) => {
  if (isGeneratingReport) return;

  setIsGeneratingReport(true);

  toast.info("Generating System Report", {
    description: "Compiling comprehensive warehouse data..."
  });

  try {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const reportData = {
      generatedAt: new Date().toISOString(),
      period: "Last 30 Days",
      warehouse: "All Warehouses",
      summary: {
        totalOrders: stats.totalOrders,
        completedOrders: stats.completedToday,
        activeOrders: stats.activeOrders,
        exceptionsActive: stats.exceptionsActive,
        slaViolations: stats.slaViolations,
        avgEfficiency: Math.round(stats.avgEfficiency),
        totalValue: stats.totalValue,
        activeWorkers: stats.activeWorkers,
        complianceFlags: stats.complianceFlags
      },
      performance: {
        efficiency: performanceMetricsData,
        breakdown: efficiencyData,
        workerStats: workers.map(w => ({
          name: w.name,
          role: w.role,
          efficiency: w.efficiency,
          ordersCompleted: w.ordersCompleted,
          status: w.status
        }))
      },
      orders: orders.map(o => ({
        id: o.id,
        merchant: o.merchantName,
        status: o.status,
        priority: o.priority,
        slaStatus: o.slaStatus,
        value: o.value,
        warehouse: o.warehouse,
        createdAt: o.createdAt,
        lastUpdated: o.lastUpdated
      })),
      systemConfig: {
        autoAssignmentEnabled: systemConfig.autoAssignmentEnabled,
        slaThreshold: systemConfig.slaAlertThreshold,
        processSteps: systemConfig.processSteps.filter((s) => s.enabled).length,
        escalationRules: systemConfig.escalationRules.length
      }
    };

    const reportContent = JSON.stringify(reportData, null, 2);
    const blob = new Blob([reportContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `warehouse-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("Report Generated", {
      description: "System report has been downloaded successfully"
    });
  } catch (error) {
    toast.error("Report Generation Failed", {
      description: "An error occurred while generating the report"
    });
  } finally {
    setIsGeneratingReport(false);
  }
};
