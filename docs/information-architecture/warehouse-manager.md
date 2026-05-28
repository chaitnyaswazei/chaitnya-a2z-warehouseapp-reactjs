# Warehouse Manager - Information Architecture

> **Note**: This document references shared data models defined in [shared-data-models.md](./shared-data-models.md).
> All types like `Order`, `OrderItem`, `InventoryItem`, `Employee`, `Alert`, etc. are defined there.

## Role Overview
- **Role ID**: `warehouse-manager`
- **Primary Focus**: Team management, workflow oversight, SLA monitoring, and operational reporting
- **Access Level**: Supervisory (manages staff, monitors operations, generates reports)

### Role Determination
> The user's role is returned from the **login API response**. When `role: "warehouse-manager"` is received, the frontend shows the pages and actions documented below (includes all Fulfillment Staff access plus manager features). See [Authentication in shared-data-models.md](./shared-data-models.md#authentication) for login response structure.

---

## Accessible Pages

### 1. Dashboard
**Route**: `/dashboard`
**Component**: `DashboardPage`

#### Data Displayed
| Widget | Data Fields | Description |
|--------|-------------|-------------|
| Orders Summary | pending, inProgress, completed, todayTotal | Order counts by status |
| SLA Metrics | onTime%, atRisk, breached | Real-time SLA compliance |
| Team Status | activeStaff, onBreak, offline | Staff availability |
| Performance | ordersPerHour, avgFulfillmentTime | Productivity metrics |
| Alerts | criticalCount, warningCount | Active issues |

#### Data Structure
```typescript
// Uses: Alert, OrderStatus from shared-data-models.md

interface DashboardData {
  ordersSummary: {
    pending: number;
    validated: number;
    picking: number;
    packing: number;
    ready: number;
    dispatched: number;
    todayTotal: number;
    yesterdayTotal: number;
    changePercent: number;
  };
  slaMetrics: {
    onTimePercent: number;
    atRiskCount: number;
    breachedCount: number;
    avgProcessingTime: number;
    targetProcessingTime: number;
  };
  teamStatus: {
    totalStaff: number;
    activeStaff: number;
    onBreak: number;
    offline: number;
    staffList: StaffStatusItem[];
  };
  alerts: Alert[];           // From shared models
  recentActivity: ActivityItem[];
}

interface StaffStatusItem {
  employeeId: string;
  name: string;
  status: "active" | "on_break" | "offline";
  currentTask?: string;
  ordersCompleted: number;
}

interface ActivityItem {
  id: string;
  timestamp: string;
  action: string;
  userId: string;
  userName: string;
  resourceType: string;
  resourceId: string;
}
```

#### Available Actions
| Action | Description |
|--------|-------------|
| View Order Details | Navigate to order workflow |
| Assign Staff | Quick assign staff to orders |
| View All Orders | Navigate to manager dashboard |
| View Reports | Navigate to reports page |
| Acknowledge Alert | Mark alert as seen |

---

### 2. Manager Dashboard (Order Management)
**Route**: `/manager-dashboard`
**Component**: `ManagerDashboardPage`

#### Data Displayed
| Section | Source Models |
|---------|---------------|
| Order Queue | `Order[]` with full status |
| Staff Assignments | `Employee[]` with order counts |
| SLA Tracker | `Order[]` filtered by `slaStatus` |
| Bottlenecks | Aggregated by `OrderStatus` |

#### Filter Options
```typescript
// Uses: OrderStatus, Priority, SLAStatus, DateRange from shared-data-models.md

interface OrderFilters {
  status: OrderStatus[];
  priority: Priority[];
  assignedTo: string[];
  dateRange: DateRange;
  slaStatus: SLAStatus[];
  searchQuery: string;
}
```

#### Available Actions
| Action | Dialog/Flow | Description |
|--------|-------------|-------------|
| View Order | ManagerWorkflowDetailPage | View full order details |
| Assign Order | AssignOrderDialog | Assign/reassign to staff |
| Bulk Assign | BulkAssignDialog | Assign multiple orders |
| Prioritize | PrioritizeDialog | Change order priority |
| Escalate | EscalateDialog | Escalate to super admin |
| Export | ExportDialog | Export order data |

#### Popups/Dialogs

##### 1. Assign Order Dialog
**Trigger**: "Assign" button on order row
```typescript
// Uses: Priority from shared-data-models.md

interface AssignOrderDialogData {
  orderId: string;
  currentAssignee?: string;
  availableStaff: AvailableStaffItem[];
  priority: Priority;
  estimatedTime: number;
}

interface AvailableStaffItem {
  id: string;
  name: string;
  currentLoad: number;
  maxLoad: number;
  status: "available" | "busy" | "offline";
  skills: string[];
}
```
**Actions**: Assign, Cancel

##### 2. Bulk Assign Dialog
**Trigger**: Select multiple orders + "Bulk Actions"
```typescript
interface BulkAssignRequest {
  orderIds: string[];
  assignmentStrategy: "round_robin" | "load_balance" | "manual";
  selectedStaff: string[];
}
```

##### 3. Prioritize Order Dialog
**Trigger**: "Prioritize" action
```typescript
// Uses: Priority from shared-data-models.md

interface PrioritizeRequest {
  orderId: string;
  currentPriority: Priority;
  newPriority: Priority;
  reason: string;
  notifyStaff: boolean;
}
```

##### 4. Escalate Dialog
**Trigger**: "Escalate" button
```typescript
// Uses: AlertSeverity from shared-data-models.md

interface EscalationRequest {
  orderId: string;
  escalationType: "sla_breach" | "customer_complaint" | "inventory_issue" | "other";
  description: string;
  requestedAction: string;
  urgency: AlertSeverity;
}
```

---

### 3. Manager Workflow Detail Page
**Route**: `/manager-workflow/:orderId`
**Component**: `ManagerWorkflowDetailPage`

#### Data Displayed
| Section | Source Models |
|---------|---------------|
| Order Header | `Order` (all fields) |
| Customer Info | `Order` (customer fields + history) |
| Items | `OrderItem[]` with pick/pack status |
| Timeline | `OrderTimelineEvent[]` |
| Staff Activity | `AuditLog[]` filtered by order |
| SLA Status | `Order.slaStatus` + computed metrics |
| Notes | `OrderNote[]` |

#### Manager-Specific Actions
| Action | Description |
|--------|-------------|
| Override Status | Force status change |
| Reassign | Change assigned staff |
| Add Priority Flag | Mark as priority |
| Contact Customer | Open communication |
| Cancel Order | Cancel with reason |
| Split Order | Split into multiple orders |
| Add Note | Add manager note |

#### Popups/Dialogs

##### 1. Override Status Dialog
**Trigger**: "Override Status" button
```typescript
// Uses: OrderStatus from shared-data-models.md

interface StatusOverrideRequest {
  orderId: string;
  currentStatus: OrderStatus;
  newStatus: OrderStatus;
  reason: string;
  bypassValidation: boolean;
}
```

##### 2. Split Order Dialog
**Trigger**: "Split Order" action
```typescript
// Uses: Priority from shared-data-models.md

interface SplitOrderRequest {
  originalOrderId: string;
  splitItems: {
    itemId: string;
    originalQuantity: number;
    splitQuantity: number;
  }[];
  reason: string;
  newOrderPriority: Priority;
}
```

##### 3. Contact Customer Dialog
**Trigger**: "Contact Customer" button
```typescript
interface CustomerContactRequest {
  orderId: string;
  customerId: string;
  contactMethod: "email" | "sms" | "phone";
  templateId?: string;
  customMessage: string;
  attachOrder: boolean;
}
```

---

### 4. Inventory Management
**Route**: `/inventory`
**Component**: `InventoryPage`

#### Data Displayed
| Section | Source Models |
|---------|---------------|
| Stock Levels | `InventoryItem[]` |
| Low Stock | `InventoryItem[]` where `status === "low_stock"` |
| Stock Movement | `StockMovement[]` |
| Location Map | `WarehouseLocation[]` aggregated |

#### Available Actions (Extended for Manager)
| Action | Dialog | Description |
|--------|--------|-------------|
| View Item | - | View full details |
| Adjust Stock | StockAdjustmentDialog | Manual stock adjustment |
| Transfer Stock | StockTransferDialog | Move between locations |
| Create Count | StockCountDialog | Initiate stock count |
| View History | - | Stock movement history |
| Generate Report | ReportDialog | Inventory reports |

#### Popups/Dialogs

##### 1. Stock Adjustment Dialog
**Trigger**: "Adjust Stock" button
```typescript
// Related to: StockMovement from shared-data-models.md

interface StockAdjustmentRequest {
  itemId: string;
  sku: string;
  currentQuantity: number;
  adjustmentType: "add" | "remove" | "set";
  adjustmentQuantity: number;
  reason: "received" | "damaged" | "lost" | "correction" | "return" | "other";
  notes: string;
  reference?: string;
}
// Response: StockMovement
```

##### 2. Stock Transfer Dialog
**Trigger**: "Transfer" button
```typescript
// Uses: WarehouseLocation from shared-data-models.md

interface StockTransferRequest {
  itemId: string;
  quantity: number;
  fromLocation: WarehouseLocation;
  toLocation: WarehouseLocation;
  reason: string;
  scheduledTime?: string;
}
// Response: StockMovement
```

---

### 5. Reports Page
**Route**: `/reports`
**Component**: `ReportsPage`

#### Available Reports
| Report | Data Included | Filters |
|--------|--------------|---------|
| Daily Operations | Orders, fulfillment times, staff performance | Date |
| SLA Compliance | On-time %, breaches, at-risk | Date range |
| Staff Performance | Orders per staff, avg time, accuracy | Date, staff |
| Inventory Movement | Stock in/out, adjustments | Date, category |
| Order Analysis | Volume, value, trends | Date range |

#### Data Structures
```typescript
// Uses: DateRange from shared-data-models.md

interface ReportRequest {
  reportType: "daily_operations" | "sla_compliance" | "staff_performance" | "inventory_movement" | "order_analysis";
  dateRange: DateRange;
  filters: Record<string, any>;
  format: "view" | "pdf" | "excel" | "csv";
  groupBy?: string;
  sortBy?: string;
}

interface DailyOperationsReport {
  date: string;
  totalOrders: number;
  completedOrders: number;
  averageFulfillmentTime: number;
  slaCompliance: number;
  staffMetrics: StaffMetric[];
  hourlyBreakdown: HourlyMetric[];
}

interface StaffMetric {
  staffId: string;
  staffName: string;
  ordersCompleted: number;
  avgTime: number;
  accuracy: number;
}

interface HourlyMetric {
  hour: number;
  orderCount: number;
  completionRate: number;
}
```

#### Available Actions
| Action | Description |
|--------|-------------|
| Generate Report | Create report with filters |
| Export PDF | Download as PDF |
| Export Excel | Download as Excel |
| Schedule Report | Set up recurring reports |
| Share Report | Email to stakeholders |

---

### 6. HRMS Page (Team Management)
**Route**: `/hrms`
**Component**: `HRMSPage`

#### Data Displayed (Team View)
| Section | Source Models |
|---------|---------------|
| Team Overview | `Employee[]` (team members) |
| Attendance | `AttendanceRecord[]` (team) |
| Leave Requests | `LeaveRequest[]` where `status === "pending"` |
| Schedules | `Schedule[]` (team) |
| Performance | Aggregated from `AttendanceRecord[]` and order data |

#### Available Actions
| Action | Dialog | Description |
|--------|--------|-------------|
| View Profile | - | View staff profile |
| Approve Leave | LeaveApprovalDialog | Approve/reject leave |
| Edit Schedule | ScheduleEditDialog | Modify staff schedules |
| Add Shift | AddShiftDialog | Assign new shifts |
| View Attendance | - | Detailed attendance report |
| Export Timesheet | - | Export team timesheets |

#### Popups/Dialogs

##### 1. Leave Approval Dialog
**Trigger**: Click pending leave request
```typescript
// Uses: LeaveRequest, LeaveType, RequestStatus from shared-data-models.md

interface LeaveApprovalDialogData {
  request: LeaveRequest;
  remainingBalance: number;
}

interface LeaveApprovalRequest {
  requestId: string;
  decision: "approved" | "rejected";
  managerNotes: string;
}
```

##### 2. Schedule Edit Dialog
**Trigger**: "Edit Schedule" button
```typescript
// Uses: Shift from shared-data-models.md

interface ScheduleEditRequest {
  employeeId: string;
  weekStartDate: string;
  shifts: Shift[];
  notifyEmployee: boolean;
}
```

---

### 7. Device Management
**Route**: `/device-management`
**Component**: `DeviceManagementPage`

#### Data Displayed
| Field | Type | Source Model |
|-------|------|--------------|
| deviceId | string | `Device.deviceId` |
| deviceType | string | `Device.deviceType` |
| status | DeviceStatus | `Device.status` |
| assignedTo | string | `Device.assignedTo` |
| lastSeen | string | `Device.lastSeen` |
| batteryLevel | number | `Device.batteryLevel` |
| currentZone | string | `Device.currentZone` |

#### Available Actions
| Action | Description |
|--------|-------------|
| View Device | View device details |
| Assign Device | Assign to staff |
| Unassign Device | Remove assignment |
| Report Issue | Log device problem |
| View History | Device activity log |

---

## Navigation Flow

```
Sidebar Menu (Warehouse Manager)
├── Dashboard
│   ├── Quick Stats
│   ├── SLA Overview
│   └── Team Status
├── Order Management (Manager Dashboard)
│   ├── Order Queue
│   │   ├── Assign Order
│   │   ├── Bulk Assign
│   │   └── Prioritize
│   └── Click Order → Manager Workflow Detail
│       ├── Override Status
│       ├── Reassign
│       ├── Split Order
│       └── Contact Customer
├── Inventory
│   ├── Stock Levels
│   ├── Adjust Stock
│   ├── Transfer Stock
│   └── Stock Count
├── Reports
│   ├── Daily Operations
│   ├── SLA Compliance
│   ├── Staff Performance
│   └── Inventory Movement
├── HRMS (Team Management)
│   ├── Team Overview
│   ├── Approve Leave
│   ├── Edit Schedules
│   └── View Timesheets
└── Device Management
    ├── Device List
    └── Assign/Manage Devices
```

---

## API Endpoints Required

### Dashboard
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/dashboard/summary` | GET | - | `DashboardData` |
| `/api/dashboard/sla` | GET | - | `DashboardData.slaMetrics` |
| `/api/dashboard/team-status` | GET | - | `DashboardData.teamStatus` |
| `/api/dashboard/alerts` | GET | `ListQueryParams` | `ListResponse<Alert>` |

### Order Management
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/orders` | GET | `OrderFilters` | `ListResponse<Order>` |
| `/api/orders/:id` | GET | - | `SingleResponse<Order>` |
| `/api/orders/:id/assign` | POST | `{ assigneeId: string }` | `SingleResponse<Order>` |
| `/api/orders/bulk-assign` | POST | `BulkAssignRequest` | `SuccessResponse` |
| `/api/orders/:id/priority` | PATCH | `PrioritizeRequest` | `SingleResponse<Order>` |
| `/api/orders/:id/escalate` | POST | `EscalationRequest` | `SuccessResponse` |
| `/api/orders/:id/status` | PATCH | `StatusOverrideRequest` | `SingleResponse<Order>` |
| `/api/orders/:id/split` | POST | `SplitOrderRequest` | `SingleResponse<Order>[]` |
| `/api/orders/:id/cancel` | POST | `{ reason: string }` | `SingleResponse<Order>` |

### Inventory
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/inventory` | GET | `ListQueryParams` | `ListResponse<InventoryItem>` |
| `/api/inventory/:id` | GET | - | `SingleResponse<InventoryItem>` |
| `/api/inventory/:id/adjust` | POST | `StockAdjustmentRequest` | `StockMovement` |
| `/api/inventory/transfer` | POST | `StockTransferRequest` | `StockMovement` |
| `/api/inventory/count` | POST | `StockCountRequest` | `SuccessResponse` |
| `/api/inventory/:id/history` | GET | `DateRange` | `ListResponse<StockMovement>` |

### Reports
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/reports/daily-operations` | GET | `ReportRequest` | `DailyOperationsReport` |
| `/api/reports/sla-compliance` | GET | `ReportRequest` | `SLAComplianceReport` |
| `/api/reports/staff-performance` | GET | `ReportRequest` | `StaffPerformanceReport` |
| `/api/reports/inventory-movement` | GET | `ReportRequest` | `InventoryMovementReport` |
| `/api/reports/export` | POST | `ReportRequest` | `{ downloadUrl: string }` |
| `/api/reports/schedule` | POST | `ScheduledReportRequest` | `SuccessResponse` |

### HRMS
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/hrms/team` | GET | `ListQueryParams` | `ListResponse<Employee>` |
| `/api/hrms/team/:id` | GET | - | `SingleResponse<Employee>` |
| `/api/hrms/attendance/team` | GET | `DateRange` | `ListResponse<AttendanceRecord>` |
| `/api/hrms/leave/pending` | GET | - | `ListResponse<LeaveRequest>` |
| `/api/hrms/leave/:id/approve` | POST | `LeaveApprovalRequest` | `LeaveRequest` |
| `/api/hrms/schedule/team` | GET | `{ weekStartDate: string }` | `Schedule[]` |
| `/api/hrms/schedule/:id` | PUT | `ScheduleEditRequest` | `Schedule` |
| `/api/hrms/timesheet/team` | GET | `DateRange` | `ListResponse<AttendanceRecord>` |

### Device Management
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/devices` | GET | `ListQueryParams` | `ListResponse<Device>` |
| `/api/devices/:id` | GET | - | `SingleResponse<Device>` |
| `/api/devices/:id/assign` | POST | `{ employeeId: string }` | `Device` |
| `/api/devices/:id/unassign` | POST | - | `Device` |
| `/api/devices/:id/issues` | POST | `DeviceIssueReport` | `SuccessResponse` |

---

## Permissions Summary

| Feature | Create | Read | Update | Delete |
|---------|--------|------|--------|--------|
| Orders | - | All | Status, Assignment, Priority | Cancel |
| Order Items | - | All | - | - |
| Inventory | - | All | Adjust, Transfer | - |
| Staff Profiles | - | Team | - | - |
| Leave Requests | - | Team | Approve/Reject | - |
| Schedules | Yes | Team | Yes | Yes |
| Devices | - | All | Assign/Unassign | - |
| Reports | Yes | All | - | - |
| Alerts | - | All | Acknowledge | - |

---

## Referenced Shared Models
From [shared-data-models.md](./shared-data-models.md):
- **Enums**: `OrderStatus`, `Priority`, `SLAStatus`, `InventoryStatus`, `LeaveType`, `RequestStatus`, `DeviceStatus`, `AlertSeverity`
- **Core**: `Address`, `WarehouseLocation`, `Pagination`, `DateRange`, `Timestamps`
- **Order**: `Order`, `OrderItem`, `OrderTimelineEvent`, `OrderNote`
- **Inventory**: `InventoryItem`, `StockMovement`
- **HRMS**: `Employee`, `AttendanceRecord`, `LeaveRequest`, `Schedule`, `Shift`
- **Device**: `Device`
- **Alert**: `Alert`
- **Audit**: `AuditLog`
- **API**: `ListResponse<T>`, `SingleResponse<T>`, `SuccessResponse`, `ListQueryParams`
