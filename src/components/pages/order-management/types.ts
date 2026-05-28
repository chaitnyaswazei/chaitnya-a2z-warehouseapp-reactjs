import { UserRole } from "../../../App";
import { LucideIcon } from "lucide-react";

export interface Order {
  id: string;
  merchantName: string;
  items: number;
  priority: string;
  status: string;
  assignedTo: string;
  assignedBy: string;
  assignedAt: string;
  dueDate: string;
  location: string;
  type: string;
}

export interface CancellationOrder {
  id: string;
  merchantName: string;
  itemsCancelled: string;
  cancellationStatus: string;
  cancellationDate: string;
  location: string;
  assignedTo: string;
  priority: string;
}

export interface ReturnOrder {
  id: string;
  merchantSource: string;
  sourceType: string;
  itemsReturned: string;
  returnStatus: string;
  receivedDate: string;
  location: string;
  assignedTo: string;
  priority: string;
}

export interface SupplierReturn {
  id: string;
  supplierName: string;
  supplierEmail: string;
  supplierPhone: string;
  supplierAddress: string;
  itemsReturned: string;
  items: Array<{ productName: string; sku: string; quantity: number; condition: string }>;
  returnStatus: string;
  trackingStatus: string;
  initiatedDate: string;
  location: string;
  assignedTo: string;
  priority: string;
  returnReason: string;
}

export interface ReplacementOrder {
  id: string;
  merchantName: string;
  itemsToReplace: string;
  replacementStatus: string;
  requestedDate: string;
  location: string;
  assignedTo: string;
  priority: string;
  reason: string;
}

export interface ExchangeOrder extends Order {
  type: "exchange-replacement";
}

export interface OrderManagementPageProps {
  currentRole: UserRole;
  onNavigateToWorkflow?: (orderId: string) => void;
  onNavigateToManagerWorkflow?: (orderId: string) => void;
  onNavigateToAdminWorkflow?: (orderId: string) => void;
  onNavigateToCancellationProcess?: (orderId: string) => void;
  onNavigateToPreShippingCancellation?: (orderId: string) => void;
  onNavigateToPreShippingCancellationWorkflow?: (orderId: string) => void;
  onNavigateToPostShippingCancellation?: (orderId: string) => void;
  onNavigateToPostPickingCancellation?: (orderId: string) => void;
  onNavigateToReturnInspection?: (orderId: string) => void;
  onNavigateToReturnHandling?: (returnOrder: ReturnOrder) => void;
  onNavigateToOrderCancellation?: (cancellationOrder: CancellationOrder) => void;
  onNavigateToMerchantReturn?: () => void;
  onNavigateToCreateOrder?: () => void;
  onNavigateToFilteredOrders?: (filterType: string) => void;
  onNavigateToCancelManagement?: () => void;
  onNavigateToCreateCancelOrder?: () => void;
  onNavigateToOrderDetails?: (orderId: string) => void;
}

export interface MetricData {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  filterKey: string;
}
