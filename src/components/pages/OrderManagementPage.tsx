import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Package,
  UserCheck,
  RotateCcw,
  Truck,
  AlertOctagon,
} from "lucide-react";

// Import flow components
import { OrderPickingFlow } from "../flows/order/OrderPickingFlow";
import { OrderPackingFlow } from "../flows/order/OrderPackingFlow";
import { OrderValidationFlow } from "../flows/order/OrderValidationFlow";
import { TaskAssignmentFlow } from "../flows/task/TaskAssignmentFlow";
import { DeliveryHandoverFlow } from "../flows/dispatch/DeliveryHandoverFlow";
import { OrderTrackingFlow } from "../flows/order/OrderTrackingFlow";
import { OrderConfigurationFlow } from "../flows/order/OrderConfigurationFlow";
import { SLAMonitoringFlow } from "../flows/analytics/SLAMonitoringFlow";
import { OrderReportingFlow } from "../flows/order/OrderReportingFlow";
import { SubstitutionRequestFlow } from "../flows/return/SubstitutionRequestFlow";
import { DamageReportFlow } from "../flows/return/DamageReportFlow";
import { OrderApprovalFlow } from "../flows/order/OrderApprovalFlow";
import { ReturnProcessFlow } from "../flows/return/ReturnProcessFlow";
import { ReturnInspectionFlow } from "../flows/return/ReturnInspectionFlow";
import { ReturnHandlingFlow } from "../flows/return/ReturnHandlingFlow";
import { CancellationProcessFlow } from "../flows/order/CancellationProcessFlow";
import { UnpackingFlow } from "../flows/return/UnpackingFlow";
import { SupplierReturnFlow } from "../flows/return/SupplierReturnFlow";
import { ReplacementOrderFlow } from "../flows/order/ReplacementOrderFlow";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

// Import extracted components
import {
  useOrderManagement,
  MetricsCards,
  OrderActions,
  OrderTable,
  OrderManagementPageProps,
  MetricData,
  getOrderStage,
  Order,
  ReturnOrder,
  CancellationOrder,
  SupplierReturn,
  ReplacementOrder,
} from "./order-management";

import {
  filterOrders,
  filterReturnOrders,
  filterCancellationOrders,
  filterSupplierReturns,
  filterReplacementOrders,
  filterExchangeOrders,
  calculateMetrics,
} from "./order-management/orderHelpers";
import { AsyncDataContainer } from "../ui/async-data-container";

export function OrderManagementPage({
  currentRole,
  onNavigateToWorkflow,
  onNavigateToManagerWorkflow,
  onNavigateToAdminWorkflow,
  onNavigateToCancellationProcess,
  onNavigateToPreShippingCancellation,
  onNavigateToPreShippingCancellationWorkflow,
  onNavigateToPostShippingCancellation,
  onNavigateToPostPickingCancellation,
  onNavigateToReturnInspection,
  onNavigateToReturnHandling,
  onNavigateToOrderCancellation,
  onNavigateToMerchantReturn,
  onNavigateToCreateOrder,
  onNavigateToFilteredOrders,
  onNavigateToCancelManagement,
  onNavigateToCreateCancelOrder,
  onNavigateToOrderDetails
}: OrderManagementPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Use custom hook for state management
  const {
    searchTerm,
    statusFilter,
    priorityFilter,
    orderTypeFilter,
    selectedMetric,
    currentPage,
    itemsPerPage,
    orders,
    cancellationOrders,
    returnOrders,
    supplierReturns,
    replacementOrders,
    exchangeOrders,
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
    setSearchTerm,
    setStatusFilter,
    setPriorityFilter,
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
    setSelectedOrder,
    setSelectedReturnOrder,
    setSelectedSupplierReturn,
    setSelectedReplacementOrder,
    setSelectedOrderTracking,
    setSelectedOrderShipping,
    setQuickCancelReason,
    handleMetricClick,
    handleOpenQuickCancelPopup,
    handleQuickCancelOrder,
    handleCancelQuickCancelPopup,
    handleUpdateReplacementStatus,
  } = useOrderManagement(currentRole);

  // Role-based access control
  const hasFullAccess = currentRole === "super-admin";
  const hasManagerAccess = currentRole === "warehouse-manager" || hasFullAccess;

  // Filter parameters
  const filterParams = {
    currentRole,
    searchTerm,
    statusFilter,
    priorityFilter,
    orderTypeFilter,
    selectedMetric,
  };

  // Apply filters
  const filteredOrders = filterOrders(orders, filterParams);
  const filteredReturnOrders = filterReturnOrders(returnOrders, filterParams);
  const filteredCancellationOrders = filterCancellationOrders(cancellationOrders, filterParams);
  const filteredSupplierReturns = filterSupplierReturns(supplierReturns, filterParams);
  const filteredReplacementOrders = filterReplacementOrders(replacementOrders, filterParams);
  const filteredExchangeOrders = filterExchangeOrders(exchangeOrders, filterParams);

  // Combine all orders for unified pagination
  const allOrders = [...filteredOrders, ...filteredReturnOrders, ...filteredCancellationOrders, ...filteredSupplierReturns, ...filteredReplacementOrders, ...filteredExchangeOrders];

  // Pagination calculations
  const totalPages = Math.ceil(allOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = allOrders.slice(startIndex, endIndex);

  // Separate current items back into their types
  const currentFilteredOrders = currentItems.filter(item => 'type' in item && item.type !== 'exchange-replacement');
  const currentFilteredReturnOrders = currentItems.filter(item => 'returnStatus' in item && 'merchantSource' in item);
  const currentFilteredCancellationOrders = currentItems.filter(item => 'cancellationStatus' in item && !('returnStatus' in item));
  const currentFilteredSupplierReturns = currentItems.filter(item => 'supplierName' in item);
  const currentFilteredReplacementOrders = currentItems.filter(item => 'replacementStatus' in item);
  const currentFilteredExchangeOrders = currentItems.filter(item => 'type' in item && item.type === 'exchange-replacement');

  // Calculate base filtered data for metrics (without metric filter)
  const baseFilteredOrders = filterOrders(orders, { ...filterParams, selectedMetric: null });
  const baseFilteredReturnOrders = filterReturnOrders(returnOrders, { ...filterParams, selectedMetric: null });
  const baseFilteredCancellationOrders = filterCancellationOrders(cancellationOrders, { ...filterParams, selectedMetric: null });
  const baseFilteredSupplierReturns = filterSupplierReturns(supplierReturns, { ...filterParams, selectedMetric: null });
  const baseFilteredReplacementOrders = filterReplacementOrders(replacementOrders, { ...filterParams, selectedMetric: null });

  // Calculate metrics
  const {
    cancelledOrders,
    returnedOrders,
    newOrders,
    supplierReturnsCount,
    replacementOrdersCount,
    ordersAssigned,
  } = calculateMetrics(baseFilteredOrders, baseFilteredReturnOrders, baseFilteredCancellationOrders, baseFilteredSupplierReturns, baseFilteredReplacementOrders);

  const metrics: MetricData[] = [
    {
      title: "Assigned Orders",
      value: ordersAssigned.toString(),
      icon: UserCheck,
      color: "text-blue-600",
      bgColor: "bg-transparent dark:bg-blue-950/30",
      filterKey: "in-progress"
    },
    {
      title: "New Orders",
      value: newOrders.toString(),
      icon: Package,
      color: "text-green-600",
      bgColor: "bg-transparent dark:bg-green-950/30",
      filterKey: "new-orders"
    },
    {
      title: "Return Orders",
      value: returnedOrders.toString(),
      icon: RotateCcw,
      color: "text-orange-600",
      bgColor: "bg-transparent dark:bg-orange-950/30",
      filterKey: "returned-orders"
    },
    {
      title: "Supplier Returns",
      value: supplierReturnsCount.toString(),
      icon: Truck,
      color: "text-purple-600",
      bgColor: "bg-transparent dark:bg-purple-950/30",
      filterKey: "supplier-returns"
    },
    {
      title: "Cancelled Orders",
      value: cancelledOrders.toString(),
      icon: AlertOctagon,
      color: "text-red-600",
      bgColor: "bg-transparent dark:bg-red-950/30",
      filterKey: "cancelled-orders"
    }
  ];

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Event handlers
  const handleStartDetailedWorkflow = (order: Order) => {
    if (onNavigateToWorkflow) {
      onNavigateToWorkflow(order.id);
    }
  };

  const handleStartManagerWorkflow = (order: Order) => {
    if (onNavigateToManagerWorkflow) {
      onNavigateToManagerWorkflow(order.id);
    }
  };

  const handleStartAdminWorkflow = (order: Order) => {
    if (onNavigateToAdminWorkflow) {
      onNavigateToAdminWorkflow(order.id);
    }
  };

  const handleViewOrderDetails = (order: Order) => {
    if (currentRole === "warehouse-manager" && onNavigateToOrderDetails) {
      onNavigateToOrderDetails(order.id);
    } else {
      if (currentRole === "fulfillment-staff" && onNavigateToWorkflow) {
        onNavigateToWorkflow(order.id);
      } else if (currentRole === "super-admin" && onNavigateToAdminWorkflow) {
        onNavigateToAdminWorkflow(order.id);
      }
    }
  };

  const handleStartOrder = (order: Order) => {
    if (currentRole === "fulfillment-staff") {
      handleStartDetailedWorkflow(order);
    } else if (currentRole === "warehouse-manager") {
      handleStartManagerWorkflow(order);
    } else {
      handleStartAdminWorkflow(order);
    }
  };

  const handleContinueOrder = (order: Order) => {
    if (currentRole === "fulfillment-staff") {
      setSelectedOrder(order);
      setShowOrderPacking(true);
    } else if (currentRole === "warehouse-manager") {
      handleStartManagerWorkflow(order);
    } else {
      handleStartAdminWorkflow(order);
    }
  };

  const handleStartPacking = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderPacking(true);
  };

  const handleValidateOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderValidation(true);
  };

  const handleDeliveryHandover = (order: Order) => {
    setSelectedOrder(order);
    setShowDeliveryHandover(true);
  };

  const handleTrackOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderTracking(true);
  };

  const handleStartReturnProcess = (returnOrder: ReturnOrder) => {
    setSelectedReturnOrder(returnOrder);
    setShowReturnProcess(true);
  };

  const handleStartSupplierReturnProcess = (supplierReturn: SupplierReturn) => {
    setSelectedSupplierReturn(supplierReturn);
    setShowSupplierReturnProcess(true);
  };

  const handleStartReplacementProcess = (replacementOrder: ReplacementOrder) => {
    setSelectedReplacementOrder(replacementOrder);
    toast.info("Starting replacement workflow", {
      description: `Processing ${replacementOrder.id} for ${replacementOrder.merchantName}`
    });
  };

  const handleProcessReplacement = (replacementOrder: ReplacementOrder) => {
    setSelectedReplacementOrder(replacementOrder);
    toast.info("Opening replacement processing workflow", {
      description: `Processing ${replacementOrder.id}`
    });
  };

  const handleCancelOrder = (order: Order) => {
    const stage = getOrderStage(order.status);

    if (stage === 'before-pick') {
      handleOpenQuickCancelPopup(order);
    } else if (stage === 'after-pick') {
      if (onNavigateToPostPickingCancellation) {
        onNavigateToPostPickingCancellation(order.id);
      }
    } else if (stage === 'after-ship') {
      if (onNavigateToPostShippingCancellation) {
        onNavigateToPostShippingCancellation(order.id);
      }
    }
  };

  const handleOpenShippingStatusDialog = (order: Order) => {
    const shippingInfo = {
      orderId: order.id,
      merchant: order.merchantName,
      shippingStatus: order.status === "shipped" ? "In Transit" : order.status === "pending" ? "Processing" : "Preparing",
      trackingNumber: `SH-${order.id.split('-')[2]}${Math.floor(Math.random() * 1000)}`,
      carrier: "A2Z Express",
      shipDate: order.status === "shipped" ? "01/12/2025" : "Pending",
      estimatedDelivery: order.status === "shipped" ? "01/15/2025" : "TBD",
      currentLocation: order.status === "shipped" ? "Distribution Center" : "Warehouse",
      deliveryAddress: "123 Main St, Downtown Business District",
      shippingMethod: "Express Delivery",
      packageWeight: `${order.items * 5.5} lb`,
      dimensions: "18 x 12 x 6",
      specialInstructions: "Handle with care - Electronic equipment",
      contactPhone: "(555) 123-4567"
    };

    setSelectedOrderShipping(shippingInfo);
    setShowShippingStatusDialog(true);
  };

  // Show SupplierReturnFlow as full page when selected
  if (showSupplierReturnProcess && selectedSupplierReturn) {
    return (
      <SupplierReturnFlow
        order={selectedSupplierReturn}
        onBack={() => {
          setShowSupplierReturnProcess(false);
          setSelectedSupplierReturn(null);
        }}
      />
    );
  }

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Page Header */}
      <OrderActions
        currentRole={currentRole}
        hasManagerAccess={hasManagerAccess}
        onCreateOrder={onNavigateToCreateOrder}
        onReturnOrder={onNavigateToMerchantReturn}
        onTaskAssignment={() => setShowTaskAssignment(true)}
        onReports={() => setShowOrderReporting(true)}
      />

      {/* Key Metrics */}
      <MetricsCards
        metrics={metrics}
        selectedMetric={selectedMetric}
        onMetricClick={handleMetricClick}
      />

      {/* Main Content */}
      <div className="space-y-4 sm:space-y-6">
        {/* Orders Display - Table with Filters */}
        <OrderTable
          currentRole={currentRole}
          hasManagerAccess={hasManagerAccess}
          hasFullAccess={hasFullAccess}
          currentFilteredOrders={currentFilteredOrders as any}
          currentFilteredReturnOrders={currentFilteredReturnOrders as any}
          currentFilteredCancellationOrders={currentFilteredCancellationOrders as any}
          currentFilteredSupplierReturns={currentFilteredSupplierReturns as any}
          currentFilteredReplacementOrders={currentFilteredReplacementOrders as any}
          currentFilteredExchangeOrders={currentFilteredExchangeOrders as any}
          allOrders={allOrders}
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
          endIndex={endIndex}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
          onStartOrder={handleStartOrder}
          onContinueOrder={handleContinueOrder}
          onViewShipping={handleOpenShippingStatusDialog}
          onManageOrder={handleViewOrderDetails}
          onTrackOrder={handleTrackOrder}
          onCancelOrder={handleCancelOrder}
          onAdminOrder={handleStartAdminWorkflow}
          onQuickCancel={handleOpenQuickCancelPopup}
          onStartReturnProcess={handleStartReturnProcess}
          onNavigateToReturnHandling={onNavigateToReturnHandling}
          onNavigateToOrderCancellation={onNavigateToOrderCancellation}
          onStartSupplierReturnProcess={handleStartSupplierReturnProcess}
          onStartReplacementProcess={handleStartReplacementProcess}
          onProcessReplacement={handleProcessReplacement}
          searchTerm={searchTerm}
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          onSearchChange={setSearchTerm}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
        />
      </div>

      {/* Dialogs and Flows - Keep all existing flow modals */}
      {showOrderPicking && (
        <OrderPickingFlow
          open={showOrderPicking}
          onClose={() => setShowOrderPicking(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowOrderPicking(false)} as any}
        />
      )}

      {showOrderPacking && selectedOrder && (
        <OrderPackingFlow
          open={showOrderPacking}
          onBack={() => setShowOrderPacking(false)}
          currentRole={currentRole}
          {...{order: selectedOrder} as any}
        />
      )}

      {showOrderValidation && selectedOrder && (
        <OrderValidationFlow
          open={showOrderValidation}
          onBack={() => setShowOrderValidation(false)}
          currentRole={currentRole}
          {...{order: selectedOrder} as any}
        />
      )}

      {showTaskAssignment && (
        <TaskAssignmentFlow
          open={showTaskAssignment}
          onClose={() => setShowTaskAssignment(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowTaskAssignment(false)} as any}
        />
      )}

      {showDeliveryHandover && selectedOrder && (
        <DeliveryHandoverFlow
          open={showDeliveryHandover}
          onBack={() => setShowDeliveryHandover(false)}
          currentRole={currentRole}
          {...{order: selectedOrder} as any}
        />
      )}

      {showOrderTracking && selectedOrder && (
        <OrderTrackingFlow
          open={showOrderTracking}
          onBack={() => setShowOrderTracking(false)}
          currentRole={currentRole}
          {...{order: selectedOrder} as any}
        />
      )}

      {showOrderConfiguration && (
        <OrderConfigurationFlow
          open={showOrderConfiguration}
          onClose={() => setShowOrderConfiguration(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowOrderConfiguration(false)} as any}
        />
      )}

      {showSLAMonitoring && (
        <SLAMonitoringFlow
          open={showSLAMonitoring}
          onClose={() => setShowSLAMonitoring(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowSLAMonitoring(false)} as any}
        />
      )}

      {showOrderReporting && (
        <OrderReportingFlow
          open={showOrderReporting}
          onClose={() => setShowOrderReporting(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowOrderReporting(false)} as any}
        />
      )}

      {showSubstitutionRequest && (
        <SubstitutionRequestFlow
          open={showSubstitutionRequest}
          onClose={() => setShowSubstitutionRequest(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowSubstitutionRequest(false)} as any}
        />
      )}

      {showDamageReport && (
        <DamageReportFlow
          open={showDamageReport}
          onClose={() => setShowDamageReport(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowDamageReport(false)} as any}
        />
      )}

      {showOrderApproval && (
        <OrderApprovalFlow
          open={showOrderApproval}
          onClose={() => setShowOrderApproval(false)}
          currentRole={currentRole}
          {...{onBack: () => setShowOrderApproval(false)} as any}
        />
      )}

      {showReturnProcess && selectedReturnOrder && (
        <ReturnProcessFlow
          open={showReturnProcess}
          onBack={() => setShowReturnProcess(false)}
          onClose={() => setShowReturnProcess(false)}
          currentRole={currentRole}
          {...{order: selectedReturnOrder, onOpenChange: (open: boolean) => {
            setShowReturnProcess(open);
            if (!open) setSelectedReturnOrder(null);
          }} as any}
        />
      )}

      {showReturnInspection && selectedReturnOrder && (
        <ReturnInspectionFlow
          open={showReturnInspection}
          onBack={() => setShowReturnInspection(false)}
          onClose={() => setShowReturnInspection(false)}
          currentRole={currentRole}
          {...{order: selectedReturnOrder, onOpenChange: (open: boolean) => {
            setShowReturnInspection(open);
            if (!open) setSelectedReturnOrder(null);
          }} as any}
        />
      )}

      {showReturnHandling && selectedReturnOrder && (
        <ReturnHandlingFlow
          open={showReturnHandling}
          onBack={() => setShowReturnHandling(false)}
          onClose={() => setShowReturnHandling(false)}
          currentRole={currentRole}
          {...{order: selectedReturnOrder, onOpenChange: (open: boolean) => {
            setShowReturnHandling(open);
            if (!open) setSelectedReturnOrder(null);
          }} as any}
        />
      )}

      {showCancellationProcess && selectedCancellationOrder && (
        <CancellationProcessFlow
          open={showCancellationProcess}
          onBack={() => setShowCancellationProcess(false)}
          onClose={() => setShowCancellationProcess(false)}
          currentRole={currentRole}
          {...{order: selectedCancellationOrder, onOpenChange: (open: boolean) => {
            setShowCancellationProcess(open);
            if (!open) setSelectedReturnOrder(null);
          }} as any}
        />
      )}

      {showUnpackingFlow && selectedUnpackingOrder && (
        <UnpackingFlow
          open={showUnpackingFlow}
          onBack={() => setShowUnpackingFlow(false)}
          onClose={() => setShowUnpackingFlow(false)}
          currentRole={currentRole}
          {...{order: selectedUnpackingOrder, onOpenChange: (open: boolean) => {
            setShowUnpackingFlow(open);
            if (!open) setSelectedReturnOrder(null);
          }} as any}
        />
      )}

      {/* Quick Cancel Order Popup */}
      <AlertDialog open={showQuickCancelPopup} onOpenChange={handleCancelQuickCancelPopup}>
        <AlertDialogContent className="max-w-lg">
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Order</AlertDialogTitle>
            <AlertDialogDescription>
              Cancel order {selectedOrderForQuickCancel?.id}. This action will update the order status immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {selectedOrderForQuickCancel && (
            <div className="space-y-4">
              <div className="bg-muted dark:bg-gray-800 p-3 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm text-foreground dark:text-muted-foreground">
                  Order Details
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground dark:text-muted-foreground">Order ID:</span>
                    <span className="ml-2 font-medium text-foreground dark:text-muted-foreground">
                      {selectedOrderForQuickCancel.id}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground dark:text-muted-foreground">Merchant:</span>
                    <span className="ml-2 font-medium text-foreground dark:text-muted-foreground">
                      {selectedOrderForQuickCancel.merchantName}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quick-cancel-reason">
                  Cancellation Reason <span className="text-red-500">*</span>
                </Label>
                <Select value={quickCancelReason} onValueChange={setQuickCancelReason}>
                  <SelectTrigger id="quick-cancel-reason">
                    <SelectValue placeholder="Select a cancellation reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Merchant requested cancellation">Merchant requested cancellation</SelectItem>
                    <SelectItem value="Out of stock - unable to fulfill">Out of stock - unable to fulfill</SelectItem>
                    <SelectItem value="Incorrect address - undeliverable">Incorrect address - undeliverable</SelectItem>
                    <SelectItem value="Duplicate order">Duplicate order</SelectItem>
                    <SelectItem value="Other (please specify in notes)">Other (please specify in notes)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancelQuickCancelPopup}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleQuickCancelOrder}
              className="bg-red-600 hover:bg-red-700"
            >
              Confirm Cancellation
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Replacement Order Flow */}
      <ReplacementOrderFlow
        order={selectedReplacementOrder}
        open={!!selectedReplacementOrder}
        onClose={() => setSelectedReplacementOrder(null)}
        currentRole={currentRole}
        onStatusUpdate={handleUpdateReplacementStatus}
      />
    </div>
    </AsyncDataContainer>
  );
}
