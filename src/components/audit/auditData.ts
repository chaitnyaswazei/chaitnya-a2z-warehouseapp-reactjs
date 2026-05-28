interface AuditLogData {
  id: string;
  timestamp: string;
  user: string;
  userRole: string;
  action: string;
  resource: string;
  resourceId: string;
  description: string;
  ipAddress: string;
  userAgent: string;
  severity: "info" | "warning" | "high" | "critical";
  location: string;
  changes: {
    field: string;
    oldValue: string;
    newValue: string;
  } | null;
}

export const auditLogs: AuditLogData[] = [
  {
    id: "AL-001",
    timestamp: "2024-01-15 14:32:15",
    user: "john.smith@warehouse.com",
    userRole: "warehouse-manager",
    action: "order_updated",
    resource: "Order ORD-001",
    resourceId: "ORD-001",
    description: "Updated order status from 'pending' to 'processing'",
    ipAddress: "192.168.1.45",
    userAgent: "Chrome 120.0.0.0",
    severity: "info",
    location: "San Francisco, CA",
    changes: {
      field: "status",
      oldValue: "pending",
      newValue: "processing"
    }
  },
  {
    id: "AL-002",
    timestamp: "2024-01-15 14:28:42",
    user: "sarah.chen@warehouse.com",
    userRole: "fulfillment-staff",
    action: "inventory_adjustment",
    resource: "Inventory Item INV-002",
    resourceId: "INV-002",
    description: "Adjusted inventory quantity for thermal printer",
    ipAddress: "192.168.1.67",
    userAgent: "Chrome 120.0.0.0",
    severity: "warning",
    location: "San Francisco, CA",
    changes: {
      field: "quantity",
      oldValue: "10",
      newValue: "8"
    }
  },
  {
    id: "AL-003",
    timestamp: "2024-01-15 14:15:21",
    user: "admin@warehouse.com",
    userRole: "super-admin",
    action: "user_role_changed",
    resource: "User mike.chen@warehouse.com",
    resourceId: "USR-003",
    description: "Changed user role from staff to manager",
    ipAddress: "192.168.1.10",
    userAgent: "Chrome 120.0.0.0",
    severity: "high",
    location: "San Francisco, CA",
    changes: {
      field: "role",
      oldValue: "fulfillment-staff",
      newValue: "warehouse-manager"
    }
  },
  {
    id: "AL-004",
    timestamp: "2024-01-15 13:45:33",
    user: "lisa.wang@warehouse.com",
    userRole: "fulfillment-staff",
    action: "device_configuration",
    resource: "POS Device DEV-001",
    resourceId: "DEV-001",
    description: "Updated device configuration settings",
    ipAddress: "192.168.1.89",
    userAgent: "Chrome 120.0.0.0",
    severity: "info",
    location: "San Francisco, CA",
    changes: {
      field: "config",
      oldValue: "auto_sync: false",
      newValue: "auto_sync: true"
    }
  },
  {
    id: "AL-005",
    timestamp: "2024-01-15 13:22:17",
    user: "system@warehouse.com",
    userRole: "system",
    action: "automated_backup",
    resource: "Database Backup",
    resourceId: "BACKUP-001",
    description: "Automated database backup completed successfully",
    ipAddress: "127.0.0.1",
    userAgent: "System Process",
    severity: "info",
    location: "Data Center",
    changes: null
  },
  {
    id: "AL-006",
    timestamp: "2024-01-15 12:58:09",
    user: "david.wilson@warehouse.com",
    userRole: "warehouse-manager",
    action: "failed_login",
    resource: "Authentication System",
    resourceId: "AUTH-001",
    description: "Failed login attempt with incorrect password",
    ipAddress: "203.0.113.42",
    userAgent: "Chrome 120.0.0.0",
    severity: "warning",
    location: "Unknown",
    changes: null
  }
];
