# Fulfillment Staff - Information Architecture

> **Note**: This document references shared data models defined in [shared-data-models.md](./shared-data-models.md).
> All types like `Order`, `OrderItem`, `InventoryItem`, `Address`, `Priority`, `OrderStatus`, etc. are defined there.

## Role Overview
- **Role ID**: `fulfillment-staff`
- **Primary Focus**: Day-to-day order fulfillment operations
- **Access Level**: Operational (limited to assigned tasks and personal HRMS)

### Role Determination
> The user's role is returned from the **login API response**. When `role: "fulfillment-staff"` is received, the frontend shows only the pages and actions documented below. See [Authentication in shared-data-models.md](./shared-data-models.md#authentication) for login response structure.

---

## Accessible Pages

### 1. Order Management Page
**Route**: `/order-management`
**Component**: `OrderManagementPage`

#### Data Displayed
| Field | Type | Source Model |
|-------|------|--------------|
| orderId | string | `Order.orderId` |
| customerName | string | `Order.customerName` |
| status | OrderStatus | `Order.status` |
| itemCount | number | `Order.itemCount` |
| totalAmount | number | `Order.totalAmount` |
| createdAt | string | `Order.createdAt` |
| priority | Priority | `Order.priority` |
| assignedTo | string | `Order.assignedTo` |

#### Available Actions
| Action | Button/Trigger | Description |
|--------|---------------|-------------|
| View Order Details | Click on order row | Navigate to workflow detail |
| Start Picking | "Start Picking" button | Begin picking process for order |
| Start Packing | "Start Packing" button | Begin packing after picking complete |
| Mark Ready | "Mark Ready" button | Set order as ready for dispatch |
| Filter Orders | Filter dropdowns | Filter by status, date, priority |
| Search Orders | Search input | Search by order ID or customer |
| Refresh | Refresh button | Reload order list |

#### API Response
```typescript
// Uses: ListResponse<Order>, Pagination, DateRange from shared-data-models.md

interface OrderListResponse extends ListResponse<Order> {
  filters: {
    status?: OrderStatus;
    dateRange?: DateRange;
    priority?: Priority;
  };
}
```

---

### 2. Order Workflow Detail Page
**Route**: `/order-workflow/:orderId`
**Component**: `OrderWorkflowDetailPage`

#### Data Displayed
| Section | Source Models |
|---------|---------------|
| Order Header | `Order` (orderId, status, priority, createdAt) |
| Customer Info | `Order` (customerName, customerEmail, customerPhone, shippingAddress) |
| Order Items | `OrderItem[]` |
| Timeline | `OrderTimelineEvent[]` |
| Notes | `OrderNote[]` |

#### Workflow States & Actions

| State | Available Actions | Transitions To |
|-------|------------------|----------------|
| pending | Validate Order, Cancel Order | validated |
| validated | Start Picking, Assign to Self | picking |
| picking | Mark Item Picked, Complete Picking, Report Issue | packing |
| packing | Mark Packed, Print Label, Report Issue | ready |
| ready | View Details only | (awaits dispatch by manager) |

#### Popups/Dialogs

##### 1. Item Pick Dialog
**Trigger**: Click "Pick Item" on line item
```typescript
// Uses: WarehouseLocation from shared-data-models.md

interface ItemPickDialogData {
  itemId: string;
  sku: string;
  productName: string;
  quantity: number;
  location: WarehouseLocation;
  pickedQuantity: number;
  status: "pending" | "partial" | "complete";
}
```
**Actions**: Confirm Pick, Report Short, Skip Item

##### 2. Report Issue Dialog
**Trigger**: "Report Issue" button
```typescript
// Uses: AlertSeverity from shared-data-models.md

interface IssueReport {
  orderId: string;
  itemId?: string;
  issueType: "damaged" | "missing" | "wrong_item" | "quantity_mismatch" | "other";
  description: string;
  photos?: string[];
  severity: AlertSeverity;
}
```
**Actions**: Submit Issue, Cancel

##### 3. Print Label Dialog
**Trigger**: "Print Label" button in packing
```typescript
// Uses: Address from shared-data-models.md

interface LabelData {
  orderId: string;
  customerName: string;
  shippingAddress: Address;
  trackingNumber?: string;
  carrier: string;
  weight: number;
  dimensions: { length: number; width: number; height: number };
}
```
**Actions**: Print, Preview, Cancel

---

### 3. Inventory Page
**Route**: `/inventory`
**Component**: `InventoryPage`

#### Data Displayed (Read-Only for Staff)
| Field | Type | Source Model |
|-------|------|--------------|
| sku | string | `InventoryItem.sku` |
| productName | string | `InventoryItem.productName` |
| category | string | `InventoryItem.category` |
| quantity | number | `InventoryItem.quantity` |
| location | WarehouseLocation | `InventoryItem.location` |
| reorderLevel | number | `InventoryItem.reorderLevel` |
| status | InventoryStatus | `InventoryItem.status` |

#### Available Actions
| Action | Description |
|--------|-------------|
| View Item Details | See full item information |
| Search | Search by SKU or name |
| Filter by Category | Filter inventory list |
| Filter by Status | Filter by stock status |

**Note**: Fulfillment Staff has READ-ONLY access to inventory. No stock adjustments allowed.

#### API Response
```typescript
// Uses: ListResponse<InventoryItem> from shared-data-models.md
type InventoryListResponse = ListResponse<InventoryItem>;
```

---

### 4. HRMS Page
**Route**: `/hrms`
**Component**: `HRMSPage`

#### Data Displayed (Personal Only)
| Section | Source Models |
|---------|---------------|
| Profile | `Employee` (name, employeeId, department, position, email, phone) |
| Attendance | `AttendanceRecord` (checkIn, checkOut, hoursWorked, status) |
| Schedule | `Schedule`, `Shift[]` |
| Leave Balance | `Employee.leaveBalance` |
| Timesheet | `AttendanceRecord[]` (aggregated) |

#### Available Actions
| Action | Dialog/Flow | Description |
|--------|-------------|-------------|
| Check In | GeofenceCheckInDialog | Clock in with location verification |
| Check Out | GeofenceCheckOutDialog | Clock out |
| Request Leave | LeaveRequestDialog | Submit leave application |
| View Schedule | - | View assigned shifts |
| View Timesheet | - | View hours worked |

#### Popups/Dialogs

##### 1. Geofence Check-In Dialog
**Trigger**: "Check In" button
```typescript
// Related to: AttendanceRecord from shared-data-models.md

interface CheckInRequest {
  employeeId: string;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
    accuracy: number;
  };
}

interface CheckInResponse {
  success: boolean;
  isWithinGeofence: boolean;
  attendanceRecord: AttendanceRecord;
}
```
**Validation**: Must be within warehouse geofence boundary

##### 2. Leave Request Dialog
**Trigger**: "Request Leave" button
```typescript
// Uses: LeaveRequest, LeaveType from shared-data-models.md

interface LeaveRequestInput {
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  attachments?: string[];
}
// Response: LeaveRequest
```
**Actions**: Submit Request, Cancel

##### 3. Schedule View
```typescript
// Uses: Schedule, Shift from shared-data-models.md
// No additional types needed - uses shared models directly
```

---

## Navigation Flow

```
Sidebar Menu (Fulfillment Staff)
├── Order Management
│   └── Click Order → Order Workflow Detail
│       ├── Pick Items Flow
│       ├── Pack Order Flow
│       └── Report Issue Flow
├── Inventory (Read-Only)
│   └── View Item Details
└── HRMS (Personal)
    ├── Check In/Out
    ├── View Schedule
    ├── Request Leave
    └── View Timesheet
```

---

## API Endpoints Required

### Order Management
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/orders` | GET | `ListQueryParams` | `ListResponse<Order>` |
| `/api/orders/:id` | GET | - | `SingleResponse<Order>` |
| `/api/orders/:id/status` | PATCH | `{ status: OrderStatus }` | `SingleResponse<Order>` |
| `/api/orders/:id/items/:itemId/pick` | POST | `ItemPickDialogData` | `SingleResponse<OrderItem>` |
| `/api/orders/:id/pack` | POST | - | `SingleResponse<Order>` |
| `/api/orders/:id/issues` | POST | `IssueReport` | `SuccessResponse` |

### Inventory
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/inventory` | GET | `ListQueryParams` | `ListResponse<InventoryItem>` |
| `/api/inventory/:id` | GET | - | `SingleResponse<InventoryItem>` |

### HRMS
| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/hrms/attendance/checkin` | POST | `CheckInRequest` | `CheckInResponse` |
| `/api/hrms/attendance/checkout` | POST | `CheckInRequest` | `AttendanceRecord` |
| `/api/hrms/attendance/history` | GET | `DateRange` | `ListResponse<AttendanceRecord>` |
| `/api/hrms/schedule` | GET | `{ weekStartDate: string }` | `Schedule` |
| `/api/hrms/leave/balance` | GET | - | `Employee.leaveBalance` |
| `/api/hrms/leave/request` | POST | `LeaveRequestInput` | `LeaveRequest` |
| `/api/hrms/leave/history` | GET | `ListQueryParams` | `ListResponse<LeaveRequest>` |

---

## Permissions Summary

| Feature | Create | Read | Update | Delete |
|---------|--------|------|--------|--------|
| Orders (assigned) | - | Yes | Status only | - |
| Order Items | - | Yes | Pick status | - |
| Inventory | - | Yes | - | - |
| Personal Attendance | Yes | Yes | - | - |
| Leave Requests | Yes | Yes | - | - |
| Personal Profile | - | Yes | Limited | - |

---

## Referenced Shared Models
From [shared-data-models.md](./shared-data-models.md):
- **Enums**: `OrderStatus`, `Priority`, `InventoryStatus`, `LeaveType`, `RequestStatus`, `AlertSeverity`
- **Core**: `Address`, `WarehouseLocation`, `Pagination`, `DateRange`, `Timestamps`
- **Order**: `Order`, `OrderItem`, `OrderTimelineEvent`, `OrderNote`
- **Inventory**: `InventoryItem`
- **HRMS**: `Employee`, `AttendanceRecord`, `LeaveRequest`, `Schedule`, `Shift`
- **API**: `ListResponse<T>`, `SingleResponse<T>`, `SuccessResponse`, `ListQueryParams`
