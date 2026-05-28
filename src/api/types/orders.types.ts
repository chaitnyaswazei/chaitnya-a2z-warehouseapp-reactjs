// Order Types

export type OrderStatus =
  | 'pending'
  | 'assigned'
  | 'picking'
  | 'packing'
  | 'ready_for_pickup'
  | 'completed'
  | 'cancelled';

export type OrderPriority = 'high' | 'medium' | 'low';
export type SLAStatus = 'met' | 'at_risk' | 'breached';

export interface OrderItem {
  id: string;
  sku: string;
  product_name: string;
  quantity: number;
  picked_quantity?: number;
  location?: string;
  unit_price?: number;
}

export interface Order {
  id: string;
  order_number: string;
  merchant_name: string;
  merchant_id?: string;
  items: OrderItem[];
  total_items: number;
  status: OrderStatus;
  priority: OrderPriority;
  sla_status: SLAStatus;
  assigned_to?: number;
  assignee_name?: string;
  warehouse_id: string;
  created_at: string;
  updated_at: string;
  due_date: string;
  completed_at?: string;
  notes?: OrderNote[];
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  shipping_address?: string;
  total_value?: number;
}

export interface OrderNote {
  id: string;
  content: string;
  is_internal: boolean;
  created_by: number;
  created_at: string;
}

export interface OrderListParams {
  page?: number;
  page_size?: number;
  status?: OrderStatus;
  priority?: OrderPriority;
  sla_status?: SLAStatus;
  assigned_to?: number;
  warehouse_id?: string;
  search?: string;
  start_date?: string;
  end_date?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface PaginationInfo {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
}

export interface OrderListResponse {
  data: Order[];
  pagination: PaginationInfo;
}

export interface UpdateStatusRequest {
  status: OrderStatus;
}

export interface PickItemRequest {
  picked_quantity: number;
}

export interface AssignOrderRequest {
  assignee_id: string;
}

export interface BulkAssignRequest {
  order_ids: string[];
  assignee_id: string;
}

export interface UpdatePriorityRequest {
  priority: OrderPriority;
  reason: string;
}

export interface CancelOrderRequest {
  reason: string;
}

export interface EscalateOrderRequest {
  reason: string;
}

export interface SplitOrderRequest {
  item_ids: string[];
  reason: string;
}

export interface AddNoteRequest {
  content: string;
  is_internal: boolean;
}

export interface OrderIssue {
  id: string;
  order_id: string;
  issue_type: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  item_id?: string;
  status: 'open' | 'resolved';
  reported_by: number;
  resolved_by?: number;
  resolution_notes?: string;
  created_at: string;
  resolved_at?: string;
}

export interface ReportIssueRequest {
  issue_type: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  item_id?: string;
}

export interface ResolveIssueRequest {
  resolution_notes: string;
}

export interface OrderTimeline {
  id: string;
  order_id: string;
  event: string;
  description: string;
  performed_by?: number;
  performed_at: string;
}
