# Shared Data Models - Backend API Reference

## Overview
This document defines the common data structures shared across all user roles (Fulfillment Staff, Warehouse Manager, Super Admin). These models form the foundation of the backend API.

> **IMPORTANT**: The user's role is determined from the login API response. The frontend receives the role after successful authentication and uses it to control UI access. See [Authentication](#authentication) section below.

---

## Authentication

### Login Request/Response
The login API returns the user's role, which the frontend uses to determine page access and available actions.

```typescript
// POST /api/auth/login
interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  data: {
    user: AuthenticatedUser;
    tokens: AuthTokens;
  };
}

interface AuthenticatedUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: UserRole;                // Role determines UI access
  warehouseId: string;
  warehouseName: string;
  permissions: string[];         // Optional: granular permissions
  avatarUrl?: string;
}

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;             // seconds until access token expires
}
```

### Token Refresh
```typescript
// POST /api/auth/refresh
interface RefreshTokenRequest {
  refreshToken: string;
}

interface RefreshTokenResponse {
  success: boolean;
  data: {
    accessToken: string;
    expiresIn: number;
  };
}
```

### Get Current User
```typescript
// GET /api/auth/me
// Returns: AuthenticatedUser (same as login response user object)
```

---

## Core Enums

### UserRole
```typescript
type UserRole = "fulfillment-staff" | "warehouse-manager" | "super-admin";
```

### OrderStatus
```typescript
type OrderStatus =
  | "pending"      // Order received, awaiting validation
  | "validated"    // Order validated, ready for picking
  | "picking"      // Items being picked from warehouse
  | "packing"      // Items being packed for shipment
  | "ready"        // Ready for dispatch
  | "dispatched"   // Handed to carrier
  | "delivered"    // Successfully delivered
  | "cancelled";   // Order cancelled
```

### Priority
```typescript
type Priority = "low" | "medium" | "high";
```

### SLAStatus
```typescript
type SLAStatus = "on_track" | "at_risk" | "breached";
```

### InventoryStatus
```typescript
type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock";
```

### LeaveType
```typescript
type LeaveType = "annual" | "sick" | "personal" | "unpaid";
```

### RequestStatus
```typescript
type RequestStatus = "pending" | "approved" | "rejected";
```

### UserStatus
```typescript
type UserStatus = "active" | "inactive" | "suspended";
```

### DeviceStatus
```typescript
type DeviceStatus = "online" | "offline" | "maintenance";
```

### AlertSeverity
```typescript
type AlertSeverity = "info" | "warning" | "critical";
```

---

## Core Entities

### Address
Used for customers, merchants, shipping, and warehouses.
```typescript
interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  landmark?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}
```

### Location (Warehouse)
Physical location within a warehouse.
```typescript
interface WarehouseLocation {
  zone: string;      // e.g., "A", "B", "Cold Storage"
  aisle: string;     // e.g., "1", "2"
  shelf: string;     // e.g., "A", "B"
  bin: string;       // e.g., "01", "02"
}
```

### Pagination
Standard pagination for all list endpoints.
```typescript
interface Pagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
```

### DateRange
Used for filtering by date.
```typescript
interface DateRange {
  start: string;  // ISO 8601 date string
  end: string;    // ISO 8601 date string
}
```

### Timestamps
Standard timestamp fields for all entities.
```typescript
interface Timestamps {
  createdAt: string;   // ISO 8601 datetime
  updatedAt: string;   // ISO 8601 datetime
  createdBy?: string;  // User ID
  updatedBy?: string;  // User ID
}
```

---

## Order Domain

### Order
```typescript
interface Order extends Timestamps {
  id: string;
  orderId: string;                    // Display ID (e.g., "ORD-2024-001")

  // Customer Information
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Address;
  billingAddress?: Address;

  // Order Details
  items: OrderItem[];
  itemCount: number;
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
  currency: string;                   // e.g., "USD", "INR"

  // Status & Priority
  status: OrderStatus;
  priority: Priority;
  slaStatus: SLAStatus;

  // Assignment
  assignedTo?: string;                // Employee ID
  assignedAt?: string;
  warehouseId: string;

  // Merchant (for multi-tenant)
  merchantId?: string;

  // Tracking
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;

  // Notes
  customerNotes?: string;
  internalNotes?: string;
}
```

### OrderItem
```typescript
interface OrderItem {
  id: string;
  orderId: string;

  // Product Information
  sku: string;
  productId: string;
  productName: string;
  description?: string;
  imageUrl?: string;

  // Quantity & Pricing
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  discount?: number;

  // Fulfillment
  pickedQuantity: number;
  packedQuantity: number;
  status: "pending" | "partial" | "picked" | "packed";

  // Location
  location: WarehouseLocation;

  // Inventory Reference
  inventoryItemId: string;
}
```

### OrderTimeline
```typescript
interface OrderTimelineEvent {
  id: string;
  orderId: string;
  timestamp: string;
  eventType: string;
  status: OrderStatus;
  description: string;
  performedBy: string;           // User ID
  performedByName: string;
  metadata?: Record<string, any>;
}
```

### OrderNote
```typescript
interface OrderNote {
  id: string;
  orderId: string;
  content: string;
  createdBy: string;
  createdByName: string;
  createdAt: string;
  isInternal: boolean;           // Internal vs customer-visible
}
```

---

## Inventory Domain

### InventoryItem
```typescript
interface InventoryItem extends Timestamps {
  id: string;
  sku: string;
  barcode?: string;

  // Product Details
  productName: string;
  description?: string;
  category: string;
  subcategory?: string;
  brand?: string;
  imageUrl?: string;

  // Stock Levels
  quantity: number;
  reservedQuantity: number;      // Reserved for orders
  availableQuantity: number;     // quantity - reservedQuantity

  // Thresholds
  reorderLevel: number;          // Minimum before reorder alert
  reorderQuantity: number;       // Default reorder amount
  maxQuantity?: number;          // Maximum storage capacity

  // Status
  status: InventoryStatus;

  // Location
  location: WarehouseLocation;
  warehouseId: string;

  // Pricing
  cost: number;                  // Purchase cost
  price: number;                 // Selling price
  currency: string;

  // Supplier
  supplierId?: string;
  supplierName?: string;
  supplierSku?: string;

  // Attributes
  weight?: number;
  weightUnit?: string;
  dimensions?: {
    length: number;
    width: number;
    height: number;
    unit: string;
  };

  // Tracking
  expiryDate?: string;
  batchNumber?: string;
  serialNumbers?: string[];
}
```

### StockMovement
```typescript
interface StockMovement extends Timestamps {
  id: string;
  inventoryItemId: string;
  sku: string;

  movementType: "in" | "out" | "transfer" | "adjustment";
  quantity: number;
  previousQuantity: number;
  newQuantity: number;

  reason: string;
  reference?: string;            // Order ID, PO number, etc.

  fromLocation?: WarehouseLocation;
  toLocation?: WarehouseLocation;

  performedBy: string;
  notes?: string;
}
```

---

## User & Employee Domain

### User
```typescript
interface User extends Timestamps {
  id: string;
  email: string;

  // Profile
  firstName: string;
  lastName: string;
  fullName: string;              // Computed: firstName + lastName
  phone?: string;
  avatarUrl?: string;

  // Role & Access
  role: UserRole;
  permissions: string[];

  // Assignment
  warehouseId: string;
  warehouseName: string;
  department?: string;
  reportsTo?: string;            // Manager's User ID

  // Status
  status: UserStatus;
  lastLogin?: string;

  // Security
  passwordChangedAt?: string;
  requirePasswordChange: boolean;
}
```

### Employee (HRMS Extension)
```typescript
interface Employee extends User {
  employeeId: string;            // HR system ID
  position: string;
  joinDate: string;

  // Leave Balances
  leaveBalance: {
    annual: number;
    sick: number;
    personal: number;
    used: {
      annual: number;
      sick: number;
      personal: number;
    };
  };

  // Emergency Contact
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
}
```

---

## HRMS Domain

### AttendanceRecord
```typescript
interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;

  // Check In/Out
  checkIn?: string;
  checkInLocation?: {
    latitude: number;
    longitude: number;
    accuracy: number;
  };
  isCheckInWithinGeofence: boolean;

  checkOut?: string;
  checkOutLocation?: {
    latitude: number;
    longitude: number;
    accuracy: number;
  };
  isCheckOutWithinGeofence: boolean;

  // Calculated
  hoursWorked: number;
  overtimeHours: number;

  // Status
  status: "present" | "absent" | "late" | "half_day" | "on_leave";
  notes?: string;
}
```

### LeaveRequest
```typescript
interface LeaveRequest extends Timestamps {
  id: string;
  employeeId: string;
  employeeName: string;

  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;

  reason: string;
  attachments?: string[];

  status: RequestStatus;

  // Approval
  approvedBy?: string;
  approvedByName?: string;
  approvedAt?: string;
  approverNotes?: string;

  // Balance Impact
  balanceBefore: number;
  balanceAfter: number;
}
```

### Shift
```typescript
interface Shift {
  id: string;
  employeeId: string;
  date: string;

  startTime: string;             // "09:00"
  endTime: string;               // "17:00"
  breakDuration: number;         // minutes

  assignedZone?: string;
  notes?: string;

  // Actual
  actualStartTime?: string;
  actualEndTime?: string;
}
```

### Schedule
```typescript
interface Schedule {
  employeeId: string;
  employeeName: string;
  weekStartDate: string;
  shifts: Shift[];
}
```

---

## Device Domain

### Device
```typescript
interface Device extends Timestamps {
  id: string;
  deviceId: string;              // Hardware ID

  deviceType: "scanner" | "printer" | "tablet" | "handheld";
  model: string;
  manufacturer?: string;
  serialNumber?: string;

  // Status
  status: DeviceStatus;
  lastSeen: string;
  batteryLevel?: number;         // Percentage
  firmwareVersion?: string;

  // Assignment
  assignedTo?: string;           // Employee ID
  assignedToName?: string;
  assignedAt?: string;

  // Location
  warehouseId: string;
  currentZone?: string;
}
```

---

## SLA Domain

### SLAConfiguration
```typescript
interface SLAConfiguration {
  id: string;
  name: string;
  description?: string;

  // Scope
  orderTypes: string[];
  warehouses: string[];
  merchants?: string[];

  // Rules
  rules: SLARule[];

  // Escalation
  escalationPath: EscalationLevel[];

  active: boolean;
  effectiveFrom: string;
  effectiveTo?: string;
}
```

### SLARule
```typescript
interface SLARule {
  stage: OrderStatus;
  maxDuration: number;
  unit: "minutes" | "hours" | "days";
  warningThreshold: number;      // Percentage of max before warning
  breachThreshold: number;       // When it's considered breached
}
```

### EscalationLevel
```typescript
interface EscalationLevel {
  level: number;
  delayMinutes: number;          // Minutes after breach
  notifyRoles: UserRole[];
  notifyUsers: string[];         // Specific user IDs
  actions?: string[];            // Automated actions
}
```

---

## Merchant Domain

### Merchant
```typescript
interface Merchant extends Timestamps {
  id: string;

  // Business Info
  businessName: string;
  legalName: string;
  taxId?: string;

  // Contact
  contactPerson: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };

  address: Address;

  // Service
  tier: "basic" | "standard" | "premium" | "enterprise";
  status: "active" | "suspended" | "pending";

  // Metrics
  totalOrders: number;
  totalRevenue: number;

  // API Access
  apiEnabled: boolean;
  apiKey?: string;
  webhookUrl?: string;

  // Custom Settings
  customSLAId?: string;
  paymentTerms?: string;
}
```

---

## Alert & Notification Domain

### Alert
```typescript
interface Alert extends Timestamps {
  id: string;

  title: string;
  message: string;
  severity: AlertSeverity;

  // Source
  source: string;                // System component
  sourceId?: string;             // Related entity ID
  sourceType?: string;           // Order, Inventory, etc.

  // Targeting
  targetRoles?: UserRole[];
  targetUsers?: string[];
  warehouseId?: string;

  // Status
  isRead: boolean;
  isAcknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;

  // Actions
  actionUrl?: string;
  actionLabel?: string;
}
```

### AlertRule
```typescript
interface AlertRule {
  id: string;
  name: string;
  description?: string;

  // Condition
  condition: {
    metric: string;
    operator: "gt" | "lt" | "eq" | "gte" | "lte";
    threshold: number;
  };

  severity: AlertSeverity;

  // Notification
  channels: ("email" | "sms" | "push" | "webhook")[];
  recipients: string[];

  // Behavior
  cooldown: number;              // Minutes before re-alerting
  active: boolean;
}
```

---

## Audit Domain

### AuditLog
```typescript
interface AuditLog {
  id: string;
  timestamp: string;

  // Actor
  userId: string;
  userName: string;
  userRole: UserRole;
  ipAddress?: string;
  userAgent?: string;

  // Action
  action: string;                // "CREATE", "UPDATE", "DELETE", etc.
  resource: string;              // "Order", "User", etc.
  resourceId: string;

  // Details
  previousValue?: Record<string, any>;
  newValue?: Record<string, any>;
  changes?: {
    field: string;
    from: any;
    to: any;
  }[];

  // Context
  warehouseId?: string;
  metadata?: Record<string, any>;
}
```

---

## API Response Wrappers

### List Response
```typescript
interface ListResponse<T> {
  data: T[];
  pagination: Pagination;
  filters?: Record<string, any>;
}
```

### Single Response
```typescript
interface SingleResponse<T> {
  data: T;
}
```

### Error Response
```typescript
interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
    field?: string;              // For validation errors
  };
}
```

### Success Response
```typescript
interface SuccessResponse {
  success: boolean;
  message: string;
  data?: Record<string, any>;
}
```

---

## Common Query Parameters

### List Endpoints
```typescript
interface ListQueryParams {
  page?: number;                 // Default: 1
  pageSize?: number;             // Default: 20, Max: 100
  sortBy?: string;               // Field name
  sortOrder?: "asc" | "desc";    // Default: "desc"
  search?: string;               // Global search
}
```

### Date Filtering
```typescript
interface DateFilterParams {
  startDate?: string;            // ISO 8601
  endDate?: string;              // ISO 8601
  dateField?: string;            // Which date field to filter
}
```

---

## Role-Based Field Access

| Entity | Fulfillment Staff | Warehouse Manager | Super Admin |
|--------|------------------|-------------------|-------------|
| Order | Assigned only | All in warehouse | All |
| Order.financials | Hidden | Read | Read/Write |
| Inventory | Read only | Read/Write | Full |
| User | Self only | Team | All |
| Employee | Self only | Team | All |
| LeaveRequest | Self (create/read) | Team (approve) | All |
| Merchant | - | Read | Full |
| SLAConfiguration | - | Read | Full |
| AuditLog | - | Limited | Full |
| AlertRule | - | - | Full |

---

## Data Validation Rules

### Order
- `orderId`: Unique, format: `ORD-YYYY-NNNN`
- `customerEmail`: Valid email format
- `customerPhone`: Valid phone format
- `totalAmount`: >= 0
- `itemCount`: >= 1

### InventoryItem
- `sku`: Unique, alphanumeric, max 50 chars
- `quantity`: >= 0
- `reorderLevel`: >= 0
- `cost`, `price`: >= 0

### User
- `email`: Unique, valid email format
- `role`: Must be valid UserRole
- `warehouseId`: Must exist

### LeaveRequest
- `startDate` <= `endDate`
- `totalDays`: Auto-calculated
- Cannot overlap with existing approved leave

---

## Timestamps Format
All timestamps use ISO 8601 format:
```
2024-12-10T14:30:00.000Z
```

## Currency Format
- Store amounts as integers (cents/paise) to avoid floating-point issues
- Display conversion: `amount / 100`
- Default currency: Configurable per tenant
