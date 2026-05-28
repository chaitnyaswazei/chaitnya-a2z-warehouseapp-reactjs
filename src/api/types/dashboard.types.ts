// Dashboard Types

export interface DashboardOverview {
  orders: {
    today_total: number;
    pending: number;
    in_progress: number;
    completed_today: number;
  };
  sla: {
    breached: number;
    at_risk: number;
  };
  inventory: {
    low_stock_items: number;
    out_of_stock_items: number;
  };
  staff: {
    on_duty: number;
  };
  generated_at: string;
}

export interface RealtimeMetrics {
  active_orders: number;
  orders_per_hour: number;
  average_processing_time: number;
  staff_utilization: number;
  queue_depth: number;
  timestamp: string;
}

export interface StaffProductivityReport {
  period: {
    start_date: string;
    end_date: string;
  };
  summary: {
    total_staff: number;
    average_orders_per_staff: number;
    average_accuracy: number;
  };
  staff_metrics: StaffMetric[];
}

export interface StaffMetric {
  user_id: number;
  user_name: string;
  orders_completed: number;
  items_picked: number;
  accuracy_rate: number;
  average_time_per_order: number;
  hours_worked: number;
}

export interface SLAPerformanceReport {
  period: {
    start_date: string;
    end_date: string;
  };
  summary: {
    total_orders: number;
    met: number;
    at_risk: number;
    breached: number;
    compliance_rate: number;
  };
  by_priority: {
    high: { met: number; breached: number };
    medium: { met: number; breached: number };
    low: { met: number; breached: number };
  };
  trends: SLATrend[];
}

export interface SLATrend {
  date: string;
  met: number;
  breached: number;
  compliance_rate: number;
}

export interface InventoryAlerts {
  low_stock: {
    count: number;
    items: InventoryAlertItem[];
  };
  out_of_stock: {
    count: number;
    items: InventoryAlertItem[];
  };
  expiring_soon: {
    count: number;
    items: InventoryAlertItem[];
  };
}

export interface InventoryAlertItem {
  id: string;
  product_name: string;
  sku: string;
  current_quantity: number;
  min_quantity?: number;
  expiry_date?: string;
  location: string;
}

export interface ComparativeAnalytics {
  current_period: PeriodMetrics;
  previous_period: PeriodMetrics;
  changes: {
    orders: number;
    revenue: number;
    efficiency: number;
    sla_compliance: number;
  };
}

export interface PeriodMetrics {
  start_date: string;
  end_date: string;
  total_orders: number;
  total_revenue: number;
  average_processing_time: number;
  sla_compliance: number;
}

export interface ExportReportRequest {
  report_type: 'staff_productivity' | 'sla_performance' | 'inventory_alerts' | 'order_summary' | 'attendance_summary';
  format: 'csv' | 'xlsx' | 'pdf' | 'json';
  start_date: string;
  end_date: string;
  warehouse_id?: string;
}

export interface ScheduledReport {
  id: string;
  name: string;
  report_type: string;
  parameters: Record<string, unknown>;
  frequency: 'daily' | 'weekly' | 'monthly';
  day_of_week?: string;
  day_of_month?: number;
  time_of_day: string;
  recipients: string[];
  format: 'csv' | 'xlsx' | 'pdf' | 'json';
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
  parameters?: Record<string, unknown>;
  frequency: 'daily' | 'weekly' | 'monthly';
  day_of_week?: string;
  day_of_month?: number;
  time_of_day: string;
  recipients: string[];
  format: 'csv' | 'xlsx' | 'pdf' | 'json';
  warehouse_id?: string;
}
