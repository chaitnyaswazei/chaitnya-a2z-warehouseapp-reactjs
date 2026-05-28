export interface OrderItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  location: string;
  binCode: string;
  status: "pending" | "picked" | "packed" | "verified";
  category: string;
}

export interface ProcessStep {
  id: string;
  name: string;
  status: "pending" | "in-progress" | "completed" | "skipped" | "failed";
  assignedTo?: string;
  startTime?: string;
  endTime?: string;
  slaTime: number;
  required: boolean;
  order: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  level: "info" | "warning" | "error" | "system";
}

export interface Order {
  id: string;
  merchantName: string;
  status: "pending" | "picking" | "packing" | "packed" | "handover" | "shipped" | "delivered" | "exception" | "cancelled" | "on-hold" | "returned" | "in-progress";
  priority: "low" | "medium" | "high";
  assignedTo?: string;
  assignedStaff?: string;
  assignedManager?: string;
  warehouse: string;
  zone: string;
  itemCount: number;
  estimatedCompletion: string;
  slaStatus: "on-time" | "at-risk" | "overdue" | "violated";
  timeRemaining: string;
  location: string;
  deliveryPartner?: string;
  specialHandling?: string[];
  progress: number;
  createdAt: string;
  lastUpdated: string;
  exceptions?: string[];
  auditLog: AuditLogEntry[];
  processSteps: ProcessStep[];
  complianceFlags?: string[];
  value?: number;
  returnReason?: string;
  cancellationReason?: string;
  items?: OrderItem[];
  shippingMethod?: string;
  specialInstructions?: string;
  merchantPhone?: string;
  merchantEmail?: string;
  merchantAddress?: string;
  trackingNumber?: string;
  totalAmount?: number;
}

export interface Worker {
  id: string;
  name: string;
  role: "picker" | "packer" | "handler" | "manager" | "supervisor";
  status: "available" | "busy" | "break" | "offline";
  warehouse: string;
  zone: string;
  currentOrder?: string;
  ordersCompleted: number;
  efficiency: number;
  workload: number;
  skills: string[];
  shiftStart: string;
  shiftEnd: string;
  lastActivity: string;
  location: string;
  certifications: string[];
}

export interface ProcessStepConfig {
  id: string;
  name: string;
  description: string;
  slaTime: number;
  required: boolean;
  order: number;
  enabled: boolean;
  prerequisites: string[];
}

export interface EscalationRule {
  id: string;
  trigger: string;
  condition: string;
  action: string;
  assignTo: string;
  enabled: boolean;
}

export interface ComplianceCheck {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  severity: "low" | "medium" | "high";
}

export interface SystemConfig {
  autoAssignmentEnabled: boolean;
  slaAlertThreshold: number;
  escalationRules: EscalationRule[];
  processSteps: ProcessStepConfig[];
  complianceChecks: ComplianceCheck[];
}

export interface DeliveryPartner {
  id: string;
  name: string;
  efficiency: number;
  averageDeliveryTime: string;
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
  color: string;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  activeOrders: number;
  completedToday: number;
  cancelledOrders: number;
  slaViolations: number;
  slaAtRisk: number;
  avgEfficiency: number;
  activeWorkers: number;
  totalWorkers: number;
  complianceFlags: number;
  totalValue: number;
  avgOrderValue: number;
  exceptionsActive: number;
  assignedOrders: number;
  newOrders: number;
  returnOrders: number;
  supplierReturns: number;
}
