# Super Admin - Information Architecture

> **Note**: This document references shared data models defined in [shared-data-models.md](./shared-data-models.md).
> All types like `Order`, `User`, `Merchant`, `SLAConfiguration`, `AuditLog`, etc. are defined there.

## Role Overview
- **Role ID**: `super-admin`
- **Primary Focus**: System-wide administration, SLA configuration, user management, and compliance monitoring
- **Access Level**: Full administrative access to all system features

### Role Determination
> The user's role is returned from the **login API response**. When `role: "super-admin"` is received, the frontend shows all pages and actions documented below (full system access including all Manager and Staff features). See [Authentication in shared-data-models.md](./shared-data-models.md#authentication) for login response structure.

---

## Accessible Pages

### 1. Dashboard
**Route**: `/dashboard`
**Component**: `DashboardPage`

#### Data Displayed (Extended View)
| Widget | Data Fields | Description |
|--------|-------------|-------------|
| System Overview | allWarehouses[], totalOrders | Multi-warehouse stats |
| Global SLA | systemWideSLA, breachRate | Organization-wide SLA |
| User Activity | activeUsers, loginStats | System usage metrics |
| System Health | apiStatus, dbStatus, services | Infrastructure status |
| Compliance | auditScore, pendingActions | Compliance metrics |

#### Data Structure
```typescript
// Uses: AuditLog from shared-data-models.md

interface AdminDashboardData {
  systemOverview: {
    totalWarehouses: number;
    totalOrders: number;
    totalUsers: number;
    activeUsers: number;
    systemUptime: number;
  };
  globalSLA: {
    overallCompliance: number;
    byWarehouse: WarehouseSLAMetric[];
    trends: SLATrend[];
  };
  systemHealth: SystemHealthStatus;
  recentAuditLogs: AuditLog[];
}

interface WarehouseSLAMetric {
  warehouseId: string;
  warehouseName: string;
  compliance: number;
  breaches: number;
}

interface SLATrend {
  date: string;
  compliance: number;
}

interface SystemHealthStatus {
  status: "healthy" | "degraded" | "critical";
  services: ServiceStatus[];
  lastChecked: string;
}

interface ServiceStatus {
  name: string;
  status: "up" | "down" | "degraded";
  latency: number;
}
```

---

### 2. Admin Dashboard (Order Management)
**Route**: `/admin-dashboard`
**Component**: `AdminDashboardPage`

#### Data Displayed
| Section | Source Models |
|---------|---------------|
| All Orders | `Order[]` (cross-warehouse) |
| SLA Overview | Aggregated `Order.slaStatus` |
| Escalations | `Order[]` where escalated |
| Performance | Aggregated by warehouse |

#### Filter Options (Extended)
```typescript
// Uses: OrderStatus, Priority, SLAStatus, DateRange from shared-data-models.md

interface AdminOrderFilters {
  warehouse: string[];
  status: OrderStatus[];
  priority: Priority[];
  assignedTo: string[];
  dateRange: DateRange;
  slaStatus: SLAStatus[];
  escalationLevel: number[];
  searchQuery: string;
  merchant?: string;
  region?: string;
}
```

#### Available Actions
| Action | Dialog/Flow | Description |
|--------|-------------|-------------|
| View Order | AdminWorkflowDetailPage | Full order access |
| Force Status | ForceStatusDialog | Override any status |
| Reassign Warehouse | ReassignWarehouseDialog | Move to different warehouse |
| Bulk Operations | BulkOpsDialog | Mass updates |
| Export All | ExportDialog | Export with all fields |
| Audit Trail | AuditDialog | View complete history |
| SLA Override | SLAOverrideDialog | Modify SLA for order |

#### Popups/Dialogs

##### 1. Force Status Dialog
**Trigger**: "Force Status" button
```typescript
// Uses: OrderStatus from shared-data-models.md

interface ForceStatusRequest {
  orderId: string;
  currentStatus: OrderStatus;
  newStatus: OrderStatus;
  bypassAllValidation: boolean;
  adminReason: string;
  notifyStakeholders: boolean;
  createAuditEntry: boolean;
}
```

##### 2. Reassign Warehouse Dialog
**Trigger**: "Reassign Warehouse" action
```typescript
interface WarehouseReassignmentRequest {
  orderId: string;
  currentWarehouse: string;
  newWarehouse: string;
  reason: string;
  transferItems: boolean;
  notifyCustomer: boolean;
  updateEstimatedDelivery: boolean;
}
```

##### 3. SLA Override Dialog
**Trigger**: "Override SLA" action
```typescript
interface SLAOverrideRequest {
  orderId: string;
  currentSLA: {
    processingDeadline: string;
    shippingDeadline: string;
  };
  newSLA: {
    processingDeadline: string;
    shippingDeadline: string;
  };
  reason: string;
  validUntil?: string;
}
```

---

### 3. Admin Workflow Detail Page
**Route**: `/admin-workflow/:orderId`
**Component**: `AdminWorkflowDetailPage`

#### Data Displayed
| Section | Source Models |
|---------|---------------|
| Complete Order | `Order` (all fields) |
| Customer History | Customer analytics (computed) |
| Full Audit Trail | `AuditLog[]` |
| Related Orders | `Order[]` (linked) |
| Financial | `Order` financial fields |
| System Metadata | `Timestamps` |

#### Admin-Specific Actions
| Action | Description |
|--------|-------------|
| Force Any Status | Change to any status |
| Edit Order Details | Modify any field |
| Merge Orders | Combine related orders |
| Refund/Credit | Issue refunds |
| Impersonate | View as different user |
| Lock/Unlock | Prevent modifications |
| Delete | Permanent removal |
| Clone | Duplicate order |

---

### 4. User Management Page
**Route**: `/user-management`
**Component**: `UserManagementPage`

#### Data Displayed
| Field | Type | Source Model |
|-------|------|--------------|
| userId | string | `User.id` |
| email | string | `User.email` |
| name | string | `User.fullName` |
| role | UserRole | `User.role` |
| warehouse | string | `User.warehouseName` |
| status | UserStatus | `User.status` |
| lastLogin | string | `User.lastLogin` |
| createdAt | string | `User.createdAt` |

#### Available Actions
| Action | Dialog | Description |
|--------|--------|-------------|
| Create User | CreateUserDialog | Add new user |
| Edit User | EditUserDialog | Modify user |
| Deactivate | ConfirmDialog | Disable account |
| Reset Password | ResetPasswordDialog | Force password reset |
| View Activity | ActivityLogDialog | User activity log |
| Assign Role | RoleAssignmentDialog | Change role |
| Bulk Import | ImportUsersDialog | Import users |

#### Popups/Dialogs

##### 1. Create User Dialog
**Trigger**: "Add User" button
```typescript
// Uses: UserRole from shared-data-models.md

interface CreateUserRequest {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  warehouseId: string;
  department?: string;
  reportsTo?: string;
  permissions: string[];
  sendWelcomeEmail: boolean;
  temporaryPassword?: string;
  requirePasswordChange: boolean;
}
// Response: User
```

##### 2. Edit User Dialog
**Trigger**: "Edit" button on user row
```typescript
// Uses: UserRole, UserStatus from shared-data-models.md

interface EditUserRequest {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  warehouseId: string;
  department?: string;
  status: UserStatus;
  permissions: string[];
  notes?: string;
}
// Response: User
```

##### 3. Role Assignment Dialog
**Trigger**: "Change Role" action
```typescript
// Uses: UserRole from shared-data-models.md

interface RoleAssignmentRequest {
  userId: string;
  currentRole: UserRole;
  newRole: UserRole;
  effectiveDate: string;
  reason: string;
  retainCurrentPermissions: boolean;
  notifyUser: boolean;
}
```

##### 4. Bulk Import Dialog
**Trigger**: "Import Users" button
```typescript
// Uses: UserRole from shared-data-models.md

interface BulkUserImportRequest {
  fileUrl: string;   // Uploaded file URL
  mapping: ColumnMapping[];
  defaultRole: UserRole;
  defaultWarehouseId: string;
  sendInvitations: boolean;
  skipExisting: boolean;
}

interface ColumnMapping {
  sourceColumn: string;
  targetField: string;
}
```

---

### 5. SLA Compliance Page
**Route**: `/sla-compliance`
**Component**: `SLACompliancePage`

#### Data Displayed
| Section | Source Models |
|---------|---------------|
| Overall Compliance | Aggregated metrics |
| By Warehouse | `SLAComplianceData.byWarehouse[]` |
| By Category | `SLAComplianceData.byOrderType[]` |
| Breach Analysis | `SLAComplianceData.breachAnalysis[]` |
| Targets | `SLAConfiguration[]` vs actuals |

#### Data Structure
```typescript
// Uses: SLAConfiguration from shared-data-models.md

interface SLAComplianceData {
  overview: SLAOverview;
  byWarehouse: WarehouseComplianceMetric[];
  byOrderType: OrderTypeComplianceMetric[];
  breachAnalysis: BreachAnalysisItem[];
  historicalTrend: HistoricalSLATrend[];
}

interface SLAOverview {
  overallCompliance: number;
  totalOrders: number;
  onTimeOrders: number;
  atRiskOrders: number;
  breachedOrders: number;
  averageProcessingTime: number;
  targetProcessingTime: number;
}

interface WarehouseComplianceMetric {
  warehouseId: string;
  warehouseName: string;
  compliance: number;
  totalOrders: number;
  breaches: number;
  trend: "improving" | "stable" | "declining";
}

interface OrderTypeComplianceMetric {
  orderType: string;
  compliance: number;
  averageTime: number;
  targetTime: number;
}

interface BreachAnalysisItem {
  reason: string;
  count: number;
  percentage: number;
  averageDelay: number;
}

interface HistoricalSLATrend {
  date: string;
  compliance: number;
  breaches: number;
}
```

#### Available Actions
| Action | Dialog | Description |
|--------|--------|-------------|
| Configure SLA | SLAConfigDialog | Set SLA rules |
| Create Target | SLATargetDialog | Define new target |
| View Breaches | BreachListDialog | Detailed breach list |
| Export Report | ExportDialog | Download SLA report |
| Set Alerts | AlertConfigDialog | Configure SLA alerts |
| Analyze Trends | TrendAnalysisView | Deep dive analytics |

#### Popups/Dialogs

##### 1. SLA Configuration Dialog
**Trigger**: "Configure SLA" button
```typescript
// Uses: SLAConfiguration, SLARule, EscalationLevel from shared-data-models.md
// No additional types needed - uses shared models directly

interface CreateSLAConfigRequest {
  name: string;
  description?: string;
  orderTypes: string[];
  warehouses: string[];
  rules: SLARule[];
  escalationPath: EscalationLevel[];
  effectiveFrom: string;
}
// Response: SLAConfiguration
```

##### 2. SLA Target Dialog
**Trigger**: "Set Target" button
```typescript
interface SLATargetRequest {
  name: string;
  metric: "compliance_rate" | "average_time" | "breach_count";
  targetValue: number;
  period: "daily" | "weekly" | "monthly" | "quarterly";
  warehouseId?: string;
  orderType?: string;
  startDate: string;
  endDate?: string;
}
```

---

### 6. Merchant Management
**Route**: `/merchants`
**Component**: `MerchantManagementPage`

#### Data Displayed
| Field | Type | Source Model |
|-------|------|--------------|
| merchantId | string | `Merchant.id` |
| businessName | string | `Merchant.businessName` |
| contactPerson | string | `Merchant.contactPerson` |
| email | string | `Merchant.contactPerson.email` |
| status | string | `Merchant.status` |
| tier | string | `Merchant.tier` |
| ordersCount | number | `Merchant.totalOrders` |
| revenue | number | `Merchant.totalRevenue` |

#### Available Actions
| Action | Dialog | Description |
|--------|--------|-------------|
| Add Merchant | CreateMerchantDialog | Onboard new merchant |
| Edit Merchant | EditMerchantDialog | Update details |
| View Orders | - | Merchant's orders |
| Suspend | SuspendDialog | Suspend merchant |
| Set Tier | TierDialog | Change service tier |
| Generate Report | ReportDialog | Merchant report |
| Configure API | APIConfigDialog | API access settings |

#### Popups/Dialogs

##### 1. Create Merchant Dialog
**Trigger**: "Add Merchant" button
```typescript
// Uses: Merchant, Address from shared-data-models.md

interface CreateMerchantRequest {
  businessName: string;
  legalName: string;
  taxId?: string;
  contactPerson: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  address: Address;
  tier: "basic" | "standard" | "premium" | "enterprise";
  paymentTerms?: string;
  apiAccess: boolean;
  webhookUrl?: string;
  customSLAId?: string;
}
// Response: Merchant
```

##### 2. API Configuration Dialog
**Trigger**: "Configure API" action
```typescript
interface MerchantAPIConfigRequest {
  merchantId: string;
  apiEnabled: boolean;
  rateLimit: number;
  allowedEndpoints: string[];
  webhooks: WebhookConfig[];
  ipWhitelist: string[];
}

interface WebhookConfig {
  event: string;
  url: string;
  active: boolean;
}

interface MerchantAPIConfigResponse {
  merchantId: string;
  apiEnabled: boolean;
  apiKey: string;       // Only shown once on creation
  rateLimit: number;
  allowedEndpoints: string[];
  webhooks: WebhookConfig[];
  ipWhitelist: string[];
}
```

---

### 7. Configuration Pages

#### 7.1 Alert Configuration
**Route**: `/alert-configuration`
```typescript
// Uses: AlertRule, AlertSeverity from shared-data-models.md
// No additional types needed - uses shared models directly

type AlertRuleListResponse = ListResponse<AlertRule>;
```

#### 7.2 Analytics Configuration
**Route**: `/analytics-configuration`
```typescript
interface AnalyticsConfig {
  dashboards: DashboardConfig[];
  customMetrics: CustomMetricConfig[];
  scheduledReports: ScheduledReportConfig[];
}

interface DashboardConfig {
  dashboardId: string;
  name: string;
  widgets: WidgetConfig[];
  refreshInterval: number;
  accessRoles: UserRole[];
}

interface WidgetConfig {
  widgetId: string;
  type: string;
  title: string;
  dataSource: string;
  position: { x: number; y: number; w: number; h: number };
}

interface CustomMetricConfig {
  metricId: string;
  name: string;
  formula: string;
  dataSource: string;
}

interface ScheduledReportConfig {
  reportId: string;
  name: string;
  schedule: string;   // Cron expression
  recipients: string[];
  format: "pdf" | "excel" | "csv";
}
```

---

### 8. All Other Pages (Full Access)

Super Admin has access to all pages available to other roles with full permissions:

| Page | Access Level |
|------|--------------|
| Inventory Management | Full CRUD |
| Reports | All reports + custom |
| HRMS | All employees + policy config |
| Device Management | Full control |
| Document Management | All documents |
| Support/Returns | Full access |
| Tasks | Create/assign/manage all |
| Dispatch Management | Full control |

---

## Navigation Flow

```
Sidebar Menu (Super Admin)
├── Dashboard (System Overview)
│   ├── Global Stats
│   ├── System Health
│   └── Audit Logs
├── Order Management (Admin Dashboard)
│   ├── All Orders (Cross-Warehouse)
│   │   ├── Force Status
│   │   ├── Reassign Warehouse
│   │   └── SLA Override
│   └── Admin Workflow Detail
│       ├── Full Edit Access
│       ├── Financial Details
│       └── Complete Audit Trail
├── User Management
│   ├── Create User
│   ├── Edit User
│   ├── Role Assignment
│   └── Bulk Import
├── SLA Compliance
│   ├── Overview Dashboard
│   ├── Configure SLA Rules
│   ├── Set Targets
│   └── Breach Analysis
├── Merchant Management
│   ├── Onboard Merchant
│   ├── Configure API
│   └── Merchant Reports
├── Configuration
│   ├── Alert Configuration
│   ├── Analytics Configuration
│   └── System Settings
├── Inventory (Full Access)
├── Reports (All + Custom)
├── HRMS (All Employees + Policy)
├── Device Management (Full Control)
└── Audit Logs
```

---

## API Endpoints Required

### Dashboard
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/admin/dashboard/system` | GET | - | `AdminDashboardData.systemOverview` |
| `/api/admin/dashboard/health` | GET | - | `SystemHealthStatus` |
| `/api/admin/audit-logs` | GET | `ListQueryParams` | `ListResponse<AuditLog>` |

### Order Management
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/admin/orders` | GET | `AdminOrderFilters` | `ListResponse<Order>` |
| `/api/admin/orders/:id` | GET | - | `SingleResponse<Order>` |
| `/api/admin/orders/:id/force-status` | POST | `ForceStatusRequest` | `SingleResponse<Order>` |
| `/api/admin/orders/:id/reassign-warehouse` | POST | `WarehouseReassignmentRequest` | `SingleResponse<Order>` |
| `/api/admin/orders/:id/sla-override` | POST | `SLAOverrideRequest` | `SuccessResponse` |
| `/api/admin/orders/:id/audit-trail` | GET | `ListQueryParams` | `ListResponse<AuditLog>` |
| `/api/admin/orders/:id` | PUT | `Order` (partial) | `SingleResponse<Order>` |
| `/api/admin/orders/:id` | DELETE | - | `SuccessResponse` |

### User Management
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/admin/users` | GET | `ListQueryParams` | `ListResponse<User>` |
| `/api/admin/users` | POST | `CreateUserRequest` | `User` |
| `/api/admin/users/:id` | GET | - | `SingleResponse<User>` |
| `/api/admin/users/:id` | PUT | `EditUserRequest` | `User` |
| `/api/admin/users/:id` | DELETE | - | `SuccessResponse` |
| `/api/admin/users/:id/role` | PATCH | `RoleAssignmentRequest` | `User` |
| `/api/admin/users/:id/reset-password` | POST | - | `SuccessResponse` |
| `/api/admin/users/:id/activity` | GET | `ListQueryParams` | `ListResponse<AuditLog>` |
| `/api/admin/users/bulk-import` | POST | `BulkUserImportRequest` | `BulkImportResult` |

### SLA Compliance
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/admin/sla/overview` | GET | - | `SLAComplianceData` |
| `/api/admin/sla/by-warehouse` | GET | - | `WarehouseComplianceMetric[]` |
| `/api/admin/sla/breaches` | GET | `ListQueryParams` | `ListResponse<Order>` |
| `/api/admin/sla/configurations` | GET | - | `ListResponse<SLAConfiguration>` |
| `/api/admin/sla/configurations` | POST | `CreateSLAConfigRequest` | `SLAConfiguration` |
| `/api/admin/sla/configurations/:id` | PUT | `SLAConfiguration` | `SLAConfiguration` |
| `/api/admin/sla/configurations/:id` | DELETE | - | `SuccessResponse` |
| `/api/admin/sla/targets` | GET | - | `ListResponse<SLATarget>` |
| `/api/admin/sla/targets` | POST | `SLATargetRequest` | `SLATarget` |
| `/api/admin/sla/trends` | GET | `DateRange` | `HistoricalSLATrend[]` |

### Merchant Management
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/admin/merchants` | GET | `ListQueryParams` | `ListResponse<Merchant>` |
| `/api/admin/merchants` | POST | `CreateMerchantRequest` | `Merchant` |
| `/api/admin/merchants/:id` | GET | - | `SingleResponse<Merchant>` |
| `/api/admin/merchants/:id` | PUT | `Merchant` (partial) | `Merchant` |
| `/api/admin/merchants/:id/suspend` | POST | `{ reason: string }` | `Merchant` |
| `/api/admin/merchants/:id/api-config` | GET | - | `MerchantAPIConfigResponse` |
| `/api/admin/merchants/:id/api-config` | PUT | `MerchantAPIConfigRequest` | `MerchantAPIConfigResponse` |
| `/api/admin/merchants/:id/regenerate-key` | POST | - | `{ apiKey: string }` |

### Configuration
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/admin/config/alerts` | GET | - | `ListResponse<AlertRule>` |
| `/api/admin/config/alerts` | POST | `AlertRule` | `AlertRule` |
| `/api/admin/config/alerts/:id` | PUT | `AlertRule` | `AlertRule` |
| `/api/admin/config/alerts/:id` | DELETE | - | `SuccessResponse` |
| `/api/admin/config/analytics` | GET | - | `AnalyticsConfig` |
| `/api/admin/config/analytics` | PUT | `AnalyticsConfig` | `AnalyticsConfig` |
| `/api/admin/config/system` | GET | - | `SystemConfig` |
| `/api/admin/config/system` | PUT | `SystemConfig` | `SystemConfig` |

### Audit & Compliance
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/admin/audit-logs` | GET | `AuditLogQueryParams` | `ListResponse<AuditLog>` |
| `/api/admin/audit-logs/export` | POST | `ExportRequest` | `{ downloadUrl: string }` |
| `/api/admin/audit-logs/search` | POST | `AuditLogSearchRequest` | `ListResponse<AuditLog>` |

---

## Permissions Summary

| Feature | Create | Read | Update | Delete | Configure |
|---------|--------|------|--------|--------|-----------|
| Orders | Yes | All | All | Yes | - |
| Users | Yes | All | All | Yes | - |
| Roles | Yes | All | Yes | Yes | Yes |
| SLA Rules | Yes | All | Yes | Yes | Yes |
| Merchants | Yes | All | Yes | Yes | Yes |
| Warehouses | Yes | All | Yes | Yes | Yes |
| Inventory | Yes | All | Yes | Yes | - |
| Alerts | Yes | All | Yes | Yes | Yes |
| Reports | Yes | All | Yes | Yes | Yes |
| System Config | - | All | Yes | - | Yes |
| Audit Logs | - | All | - | - | - |

---

## Admin-Only Features

1. **Cross-Warehouse Operations**: View and manage orders across all warehouses
2. **User Lifecycle**: Create, modify, suspend, delete user accounts
3. **SLA Configuration**: Define and modify SLA rules and targets
4. **Merchant Onboarding**: Add and configure merchant accounts
5. **System Configuration**: Modify system-wide settings
6. **Audit Access**: View complete audit trail of all system actions
7. **Force Operations**: Override any validation or business rule
8. **API Management**: Configure API access for merchants
9. **Alert Rules**: Create and manage system-wide alert configurations
10. **Data Export**: Export any data without restrictions

---

## Referenced Shared Models
From [shared-data-models.md](./shared-data-models.md):
- **Enums**: `UserRole`, `UserStatus`, `OrderStatus`, `Priority`, `SLAStatus`, `AlertSeverity`
- **Core**: `Address`, `WarehouseLocation`, `Pagination`, `DateRange`, `Timestamps`
- **Order**: `Order`, `OrderItem`, `OrderTimelineEvent`, `OrderNote`
- **User**: `User`, `Employee`
- **Merchant**: `Merchant`
- **SLA**: `SLAConfiguration`, `SLARule`, `EscalationLevel`
- **Alert**: `Alert`, `AlertRule`
- **Audit**: `AuditLog`
- **API**: `ListResponse<T>`, `SingleResponse<T>`, `SuccessResponse`, `ErrorResponse`, `ListQueryParams`
