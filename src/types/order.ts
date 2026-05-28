// Order statuses, priorities, and order interfaces
export type OrderStatus = 'To-Do' | 'in-progress' | 'picking' | 'packing' | 'shipped' | 'delivered' | 'cancelled' | 'blocked';
export type OrderPriority = 'low' | 'medium' | 'high';
export type OrderType = 'regular' | 'return' | 'replacement' | 'exchange' | 'cancellation' | 'supplier-return';

export interface OrderItem {
  id: string;
  uuid?: string; // Backend UUID
  order_id?: string;
  sku: string;
  name: string;
  product_name?: string; // Backend field name
  quantity: number;
  picked_quantity?: number;
  packed_quantity?: number;
  location?: string;
  bin_location?: string;
  picked?: boolean;
  is_picked?: boolean; // Backend field name
  packed?: boolean;
  is_packed?: boolean; // Backend field name
  unit_price?: number;
  total_price?: number;
}

export interface Order {
  id: string;
  uuid?: string; // Backend UUID
  order_number?: string; // Backend order number
  merchantName: string;
  merchant_name?: string; // Backend field name
  merchant_id?: string;
  items: OrderItem[];
  status: OrderStatus;
  priority: OrderPriority;
  type: OrderType;
  order_type?: OrderType; // Backend field name
  date: string;
  created_at?: string; // Backend timestamp
  updated_at?: string; // Backend timestamp
  assignedTo?: string;
  assigned_to?: string; // Backend field name
  assigned_user_id?: string;
  totalItems: number;
  total_items?: number; // Backend field name
  picked_items?: number;
  packed_items?: number;
  warehouse_id?: string;
  notes?: string;
  shipping_address?: ShippingAddress;
  tracking_number?: string;
  carrier?: string;
  sla_deadline?: string;
  is_sla_breached?: boolean;
}

export interface ShippingAddress {
  name: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  phone?: string;
}

export interface ReturnOrder extends Order {
  returnReason: string;
  return_reason?: string; // Backend field name
  originalOrderId: string;
  original_order_id?: string; // Backend field name
  returnType: 'refund' | 'exchange' | 'store-credit';
  return_type?: 'refund' | 'exchange' | 'store-credit'; // Backend field name
}

export interface CancellationOrder extends Order {
  cancellationReason: string;
  cancellation_reason?: string; // Backend field name
  refundStatus: 'pending' | 'processed' | 'refunded';
  refund_status?: 'pending' | 'processed' | 'refunded'; // Backend field name
  cancelled_at?: string;
  cancelled_by?: string;
}
