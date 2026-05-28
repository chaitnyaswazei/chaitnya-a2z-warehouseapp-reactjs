export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "alert" | "task" | "system" | "update" | "warning" | "info";
  priority: "low" | "medium" | "high";
  category: "hardware" | "orders" | "inventory" | "system" | "user" | "performance";
  timestamp: string;
  isRead: boolean;
  actionRequired: boolean;
  actionLabel?: string;
  actionId?: string;
  relatedEntity?: {
    type: "order" | "device" | "merchant" | "user" | "report";
    id: string;
    name: string;
  };
  assignedTo?: string;
  location?: string;
  metadata?: Record<string, any>;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  desktopNotifications: boolean;
  categories: {
    hardware: boolean;
    orders: boolean;
    inventory: boolean;
    system: boolean;
    user: boolean;
    performance: boolean;
  };
  priorities: {
    low: boolean;
    medium: boolean;
    high: boolean;
  };
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
}

export const mockNotifications: Notification[] = [
  {
    id: "n001",
    title: "Critical System Alert",
    message: "Payment processing system experiencing intermittent failures. 12 merchants affected.",
    type: "alert",
    priority: "high",
    category: "system",
    timestamp: "2024-01-15T14:30:00Z",
    isRead: false,
    actionRequired: true,
    actionLabel: "View Details",
    actionId: "system-alert-001",
    relatedEntity: {
      type: "report",
      id: "sys-001",
      name: "System Health Report"
    },
    location: "Global"
  },
  {
    id: "n002",
    title: "New Hardware Order Received",
    message: "Order #HW-2024-0156 for 25 POS terminals requires immediate attention for priority merchant.",
    type: "task",
    priority: "high",
    category: "hardware",
    timestamp: "2024-01-15T13:45:00Z",
    isRead: false,
    actionRequired: true,
    actionLabel: "Process Order",
    actionId: "hardware-order-156",
    relatedEntity: {
      type: "order",
      id: "HW-2024-0156",
      name: "FastCasual Bistro - 25x POS Terminals"
    },
    assignedTo: "Processing Team",
    location: "Warehouse A"
  },
  {
    id: "n003",
    title: "Merchant Onboarding Behind Schedule",
    message: "Urban Coffee Roasters onboarding is 2 days behind schedule. Risk of SLA breach.",
    type: "warning",
    priority: "high",
    category: "user",
    timestamp: "2024-01-15T12:15:00Z",
    isRead: false,
    actionRequired: true,
    actionLabel: "Review Progress",
    actionId: "merchant-onboarding-001",
    relatedEntity: {
      type: "merchant",
      id: "MB-001",
      name: "Urban Coffee Roasters"
    },
    assignedTo: "Sarah Chen"
  },
  {
    id: "n004",
    title: "Inventory Low Stock Alert",
    message: "POS Terminal Model A1 stock has dropped below minimum threshold (5 units remaining).",
    type: "warning",
    priority: "medium",
    category: "inventory",
    timestamp: "2024-01-15T11:30:00Z",
    isRead: true,
    actionRequired: true,
    actionLabel: "Reorder Stock",
    actionId: "inventory-reorder-001",
    relatedEntity: {
      type: "device",
      id: "POS-A1",
      name: "POS Terminal Model A1"
    },
    location: "Warehouse B"
  },
  {
    id: "n005",
    title: "Team Performance Update",
    message: "Weekly performance metrics are now available. Fulfillment efficiency increased by 8%.",
    type: "info",
    priority: "low",
    category: "performance",
    timestamp: "2024-01-15T09:00:00Z",
    isRead: true,
    actionRequired: false,
    actionLabel: "View Report",
    actionId: "performance-report-week-03",
    relatedEntity: {
      type: "report",
      id: "perf-001",
      name: "Weekly Performance Report"
    }
  },
  {
    id: "n006",
    title: "System Maintenance Scheduled",
    message: "Scheduled system maintenance on Sunday 2:00 AM - 6:00 AM. Limited functionality expected.",
    type: "info",
    priority: "medium",
    category: "system",
    timestamp: "2024-01-15T08:00:00Z",
    isRead: true,
    actionRequired: false,
    metadata: {
      maintenanceDate: "2024-01-21T02:00:00Z",
      expectedDuration: "4 hours",
      impactedServices: ["Payment Processing", "Inventory Sync"]
    }
  },
  {
    id: "n007",
    title: "Device Configuration Updated",
    message: "POS Terminal #PT-4567 configuration has been successfully updated with new payment gateway settings.",
    type: "update",
    priority: "low",
    category: "hardware",
    timestamp: "2024-01-15T07:45:00Z",
    isRead: true,
    actionRequired: false,
    relatedEntity: {
      type: "device",
      id: "PT-4567",
      name: "POS Terminal #PT-4567"
    }
  },
  {
    id: "n008",
    title: "Urgent: Equipment Malfunction",
    message: "Warehouse scanner #WS-012 reported critical error. Immediate maintenance required.",
    type: "alert",
    priority: "high",
    category: "hardware",
    timestamp: "2024-01-15T16:20:00Z",
    isRead: false,
    actionRequired: true,
    actionLabel: "Schedule Maintenance",
    actionId: "equipment-maintenance-012",
    relatedEntity: {
      type: "device",
      id: "WS-012",
      name: "Warehouse Scanner #WS-012"
    },
    location: "Warehouse C",
    assignedTo: "Maintenance Team"
  }
];

export const defaultNotificationSettings: NotificationSettings = {
  emailNotifications: true,
  pushNotifications: true,
  desktopNotifications: false,
  categories: {
    hardware: true,
    orders: true,
    inventory: true,
    system: true,
    user: true,
    performance: false
  },
  priorities: {
    low: false,
    medium: true,
    high: true
  },
  quietHours: {
    enabled: false,
    start: "22:00",
    end: "08:00"
  }
};
