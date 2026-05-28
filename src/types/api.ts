/**
 * API Type Definitions
 * Types for API requests and responses
 */

import type { User } from './user';

// Generic API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Generic API Error Response
export interface ApiError {
  success: false;
  message: string;
  error?: string;
  errors?: Record<string, string[]>;
}

// Paginated Response
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

// Pagination Request Parameters
export interface PaginationParams {
  page?: number;
  page_size?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

// Backend pagination response format
export interface BackendPaginationMeta {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
}

export interface BackendPaginatedResponse<T> {
  data: T[];
  pagination: BackendPaginationMeta;
  meta?: {
    timestamp: string;
  };
}

// Authentication Types
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  refresh_expires_in?: number;
  user?: User;
  requires_2fa?: boolean;
  two_factor_session?: string;
}

export interface TwoFactorVerifyRequest {
  code: string;
  two_factor_session: string;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface RefreshTokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

// Dashboard Types
export interface DashboardOverview {
  total_orders: number;
  pending_orders: number;
  processing_orders: number;
  completed_orders: number;
  cancelled_orders: number;
  total_items_picked: number;
  total_items_packed: number;
  average_processing_time: number;
  sla_compliance_rate: number;
  today_revenue: number;
  active_staff: number;
}

export interface DashboardRealtime {
  current_picking: number;
  current_packing: number;
  orders_in_queue: number;
  alerts_count: number;
  staff_on_duty: number;
}

export interface InventoryAlert {
  id: string;
  sku: string;
  product_name: string;
  current_quantity: number;
  min_quantity: number;
  location: string;
  alert_type: 'low_stock' | 'out_of_stock' | 'overstock';
  created_at: string;
}

export interface StaffProductivityReport {
  staff_id: string;
  staff_name: string;
  orders_completed: number;
  items_picked: number;
  items_packed: number;
  average_time_per_order: number;
  efficiency_score: number;
}

export interface SLAPerformanceReport {
  date: string;
  total_orders: number;
  within_sla: number;
  breached_sla: number;
  compliance_rate: number;
  average_processing_time: number;
}

// Order API Types
export interface OrderListParams extends PaginationParams {
  status?: string;
  priority?: string;
  sla_status?: string;
  assigned_to?: string;
  warehouse_id?: string;
  search?: string;
  start_date?: string;
  end_date?: string;
}

export interface OrderStatusUpdateRequest {
  status: string;
  notes?: string;
}

export interface OrderAssignRequest {
  assignee_id: string;
  notes?: string;
}

export interface BulkAssignRequest {
  order_ids: string[];
  assignee_id: string;
}

export interface OrderTimelineEvent {
  id: string;
  order_id: string;
  event_type: string;
  description: string;
  performed_by: string;
  performed_at: string;
  metadata?: Record<string, unknown>;
}

// Inventory API Types
export interface InventoryListParams extends PaginationParams {
  category?: string;
  location_zone?: string;
  status?: string;
  warehouse_id?: string;
  search?: string;
}

export interface StockAdjustmentRequest {
  adjustment_type: 'addition' | 'subtraction' | 'correction';
  quantity: number;
  reason: string;
  notes?: string;
  reference?: string;
}

export interface StockTransferRequest {
  item_id: string;
  from_location: string;
  to_location: string;
  quantity: number;
  notes?: string;
}

export interface InventoryMovement {
  id: string;
  item_id: string;
  type: 'in' | 'out' | 'transfer' | 'adjustment';
  quantity: number;
  from_location?: string;
  to_location?: string;
  reason: string;
  performed_by: string;
  performed_at: string;
}

// HRMS API Types
export interface AttendanceCheckRequest {
  latitude?: number;
  longitude?: number;
  notes?: string;
}

export interface AttendanceRecord {
  id: string;
  user_id: string;
  date: string;
  check_in: string;
  check_out?: string;
  total_hours?: number;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'leave';
  notes?: string;
}

export interface AttendanceCurrentStatus {
  is_checked_in: boolean;
  check_in_time?: string;
  check_out_time?: string;
  status: 'checked_in' | 'checked_out' | 'not_checked_in';
}

export interface LeaveRequest {
  leave_type: string;
  start_date: string;
  end_date: string;
  reason: string;
  is_half_day?: boolean;
}

export interface LeaveRecord {
  id: string;
  user_id: string;
  leave_type: string;
  start_date: string;
  end_date: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  approved_by?: string;
  approved_at?: string;
  notes?: string;
}

export interface LeaveBalance {
  annual: { total: number; used: number; remaining: number };
  sick: { total: number; used: number; remaining: number };
  casual: { total: number; used: number; remaining: number };
  unpaid: { used: number };
}

export interface ScheduleShift {
  id: string;
  date: string;
  start_time: string;
  end_time: string;
  shift_type: string;
  location?: string;
  notes?: string;
}

// Warehouse API Types
export interface Warehouse {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  latitude?: number;
  longitude?: number;
  capacity?: number;
  zones?: string[];
  contact_name?: string;
  contact_phone?: string;
  contact_email?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateWarehouseRequest {
  name: string;
  location: string;
  latitude?: number;
  longitude?: number;
  capacity?: number;
  zones?: string[];
  is_active?: boolean;
}

// Admin API Types
export interface AdminUserListParams extends PaginationParams {
  is_active?: boolean;
  search?: string;
  warehouse_id?: string;
}

export interface AdminUser {
  id: string;
  keycloak_id?: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  warehouse_id?: string;
  warehouse_name?: string;
  roles: string[];
  permissions: string[];
  is_active: boolean;
  last_login_at?: string;
  created_at: string;
  updated_at: string;
  employee_profile?: EmployeeProfile;
}

export interface EmployeeProfile {
  id: string;
  user_id: string;
  position: string;
  department?: string;
  join_date: string;
  annual_leave_balance: number;
  sick_leave_balance: number;
  personal_leave_balance: number;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relationship?: string;
}

export interface CreateEmployeeProfileRequest {
  position: string;
  department?: string;
  join_date: string;
  annual_leave_balance?: number;
  sick_leave_balance?: number;
  personal_leave_balance?: number;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relationship?: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  user_name: string;
  action: string;
  entity_type: string;
  entity_id: string;
  old_values?: Record<string, unknown>;
  new_values?: Record<string, unknown>;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}

export interface AuditLogListParams extends PaginationParams {
  user_id?: string;
  action?: string;
  entity_type?: string;
  start_date?: string;
  end_date?: string;
}

// Order Issue Types
export interface OrderIssue {
  id: string;
  order_id: string;
  issue_type: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  reported_by: string;
  assigned_to?: string;
  resolution?: string;
  resolved_by?: string;
  resolved_at?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateOrderIssueRequest {
  issue_type: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface ResolveOrderIssueRequest {
  resolution: string;
  notes?: string;
}

// Order Note Types
export interface OrderNote {
  id: string;
  order_id: string;
  content: string;
  is_internal: boolean;
  created_by: string;
  created_at: string;
}

export interface CreateOrderNoteRequest {
  content: string;
  is_internal?: boolean;
}

// Schedule Types
export interface CreateScheduleRequest {
  employee_id: string;
  date: string;
  start_time: string;
  end_time: string;
  break_duration?: number;
  assigned_zone?: string;
  notes?: string;
}

// Dashboard Report Export
export interface ExportReportRequest {
  report_type: 'staff_productivity' | 'sla_performance' | 'inventory' | 'orders';
  format: 'csv' | 'xlsx' | 'pdf';
  start_date: string;
  end_date: string;
  warehouse_id?: string;
}

// Scheduled Report Types
export interface ScheduledReport {
  id: string;
  name: string;
  report_type: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  day_of_week?: string;
  day_of_month?: number;
  time_of_day: string;
  recipients: string[];
  format: 'csv' | 'xlsx' | 'pdf';
  warehouse_id?: string;
  is_active: boolean;
  last_run_at?: string;
  next_run_at?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateScheduledReportRequest {
  name: string;
  report_type: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  day_of_week?: string;
  day_of_month?: number;
  time_of_day: string;
  recipients: string[];
  format: 'csv' | 'xlsx' | 'pdf';
  warehouse_id?: string;
}
