import { UserRole } from "../../../App";
import { Order, ReturnOrder, CancellationOrder, SupplierReturn, ReplacementOrder, ExchangeOrder } from "./types";

interface FilterParams {
  currentRole: UserRole;
  searchTerm: string;
  statusFilter: string;
  priorityFilter: string;
  orderTypeFilter: string;
  selectedMetric: string | null;
}

export function filterOrders(orders: Order[], params: FilterParams): Order[] {
  return orders.filter(order => {
    // Order type filter
    if (params.orderTypeFilter !== "all" && params.orderTypeFilter !== "new-orders") {
      return false;
    }

    // If metric is for cancelled, returned, supplier-returns, or replacement orders only, don't show regular orders
    if (params.selectedMetric === "cancelled-orders" || params.selectedMetric === "returned-orders" || params.selectedMetric === "supplier-returns" || params.selectedMetric === "replacement-orders") {
      return false;
    }

    // For fulfillment staff, only show orders assigned to them (any assigned order for now)
    // TODO: Check against actual logged-in user's ID/name in production
    if (params.currentRole === "fulfillment-staff" && !order.assignedTo) {
      return false;
    }

    if (params.searchTerm && !order.id.toLowerCase().includes(params.searchTerm.toLowerCase()) &&
        !order.merchantName.toLowerCase().includes(params.searchTerm.toLowerCase())) {
      return false;
    }

    if (params.statusFilter !== "all" && order.status !== params.statusFilter) {
      return false;
    }

    if (params.priorityFilter !== "all" && order.priority !== params.priorityFilter) {
      return false;
    }

    // Apply metric-based filtering for regular orders
    if (params.selectedMetric === "new-orders" && order.status !== "pending") {
      return false;
    }

    return true;
  });
}

export function filterReturnOrders(returnOrders: ReturnOrder[], params: FilterParams): ReturnOrder[] {
  return returnOrders.filter(order => {
    // Order type filter
    if (params.orderTypeFilter !== "all" && params.orderTypeFilter !== "return-orders") {
      return false;
    }

    // Show return orders when no metric selected (null), "returned-orders" metric, or "in-progress" (Orders Assigned)
    if (params.selectedMetric !== null && params.selectedMetric !== "returned-orders" && params.selectedMetric !== "in-progress") {
      return false;
    }

    // For fulfillment staff, only show orders assigned to them
    if (params.currentRole === "fulfillment-staff" && !order.assignedTo) {
      return false;
    }

    if (params.searchTerm && !order.id.toLowerCase().includes(params.searchTerm.toLowerCase()) &&
        !order.merchantSource.toLowerCase().includes(params.searchTerm.toLowerCase())) {
      return false;
    }

    if (params.statusFilter !== "all" && order.returnStatus !== params.statusFilter) {
      return false;
    }

    return true;
  });
}

export function filterCancellationOrders(cancellationOrders: CancellationOrder[], params: FilterParams): CancellationOrder[] {
  return cancellationOrders.filter(order => {
    // Order type filter
    if (params.orderTypeFilter !== "all" && params.orderTypeFilter !== "cancelled-orders") {
      return false;
    }

    // Show cancellation orders when no metric selected (null), "cancelled-orders" metric, or "in-progress" (Orders Assigned)
    if (params.selectedMetric !== null && params.selectedMetric !== "cancelled-orders" && params.selectedMetric !== "in-progress") {
      return false;
    }

    // For fulfillment staff, only show orders assigned to them
    if (params.currentRole === "fulfillment-staff" && !order.assignedTo) {
      return false;
    }

    if (params.searchTerm && !order.id.toLowerCase().includes(params.searchTerm.toLowerCase()) &&
        !order.merchantName.toLowerCase().includes(params.searchTerm.toLowerCase())) {
      return false;
    }

    if (params.statusFilter !== "all" && order.cancellationStatus !== params.statusFilter) {
      return false;
    }

    return true;
  });
}

export function filterSupplierReturns(supplierReturns: SupplierReturn[], params: FilterParams): SupplierReturn[] {
  return supplierReturns.filter(order => {
    // Order type filter
    if (params.orderTypeFilter !== "all" && params.orderTypeFilter !== "supplier-returns") {
      return false;
    }

    // Show supplier returns when no metric selected (null), "supplier-returns" metric, or "in-progress" (Orders Assigned)
    if (params.selectedMetric !== null && params.selectedMetric !== "supplier-returns" && params.selectedMetric !== "in-progress") {
      return false;
    }

    // For fulfillment staff, only show orders assigned to them
    if (params.currentRole === "fulfillment-staff" && !order.assignedTo) {
      return false;
    }

    if (params.searchTerm && !order.id.toLowerCase().includes(params.searchTerm.toLowerCase()) &&
        !order.supplierName.toLowerCase().includes(params.searchTerm.toLowerCase())) {
      return false;
    }

    if (params.statusFilter !== "all" && order.returnStatus !== params.statusFilter) {
      return false;
    }

    return true;
  });
}

export function filterReplacementOrders(replacementOrders: ReplacementOrder[], params: FilterParams): ReplacementOrder[] {
  return replacementOrders.filter(order => {
    // Order type filter
    if (params.orderTypeFilter !== "all" && params.orderTypeFilter !== "replacement-orders") {
      return false;
    }

    // Show replacement orders ONLY when "replacement-orders" metric is selected
    if (params.selectedMetric !== "replacement-orders") {
      return false;
    }

    // For fulfillment staff, only show orders assigned to them
    if (params.currentRole === "fulfillment-staff" && !order.assignedTo) {
      return false;
    }

    if (params.searchTerm && !order.id.toLowerCase().includes(params.searchTerm.toLowerCase()) &&
        !order.merchantName.toLowerCase().includes(params.searchTerm.toLowerCase())) {
      return false;
    }

    if (params.statusFilter !== "all" && order.replacementStatus !== params.statusFilter) {
      return false;
    }

    return true;
  });
}

export function filterExchangeOrders(exchangeOrders: ExchangeOrder[], params: FilterParams): ExchangeOrder[] {
  return exchangeOrders.filter(order => {
    // Show exchange orders in the main "in-progress" tab
    if (params.selectedMetric !== "in-progress" && params.selectedMetric !== null) {
      return false;
    }

    // For fulfillment staff, only show orders assigned to them
    if (params.currentRole === "fulfillment-staff" && !order.assignedTo) {
      return false;
    }

    if (params.searchTerm && !order.id.toLowerCase().includes(params.searchTerm.toLowerCase()) &&
        !order.merchantName.toLowerCase().includes(params.searchTerm.toLowerCase())) {
      return false;
    }

    if (params.statusFilter !== "all" && order.status !== params.statusFilter) {
      return false;
    }

    if (params.priorityFilter !== "all" && order.priority !== params.priorityFilter) {
      return false;
    }

    return true;
  });
}

export function calculateMetrics(
  baseFilteredOrders: Order[],
  baseFilteredReturnOrders: ReturnOrder[],
  baseFilteredCancellationOrders: CancellationOrder[],
  baseFilteredSupplierReturns: SupplierReturn[],
  baseFilteredReplacementOrders: ReplacementOrder[]
) {
  const cancelledOrders = baseFilteredCancellationOrders.length;
  const returnedOrders = baseFilteredReturnOrders.length;
  const newOrders = baseFilteredOrders.filter(order => order.status === "pending").length;
  const supplierReturnsCount = baseFilteredSupplierReturns.length;
  const replacementOrdersCount = baseFilteredReplacementOrders.length;
  const ordersAssigned = newOrders + returnedOrders + supplierReturnsCount + cancelledOrders;

  return {
    cancelledOrders,
    returnedOrders,
    newOrders,
    supplierReturnsCount,
    replacementOrdersCount,
    ordersAssigned,
  };
}
