# TypeScript Types Directory

## Overview

This directory contains comprehensive TypeScript type definitions for the A2Z Warehouse Management Application. All types are organized by domain and can be imported from the barrel export (`src/types/index.ts`).

**Total Lines of Code**: 257 lines across 9 files

---

## Directory Structure

```
src/types/
├── alert.ts          # Alert and notification types
├── common.ts         # Common/shared types (pagination, filters, API responses)
├── device.ts         # Device and maintenance types
├── dispatch.ts       # Shipment, route, and dispatch types
├── hrms.ts           # HRMS (leave, time tracking, scheduling) types
├── index.ts          # Barrel export file
├── inventory.ts      # Inventory and stock management types
├── order.ts          # Order-related types (orders, returns, cancellations)
├── user.ts           # User and permission types
└── README.md         # This file
```

---

## Type Files

### 1. `order.ts` - Order Management Types

**Exports:**
- `OrderStatus` - Order status type union
- `OrderPriority` - Priority levels (low, medium, high)
- `OrderType` - Order type categories
- `OrderItem` - Individual order item interface
- `Order` - Main order interface
- `ReturnOrder` - Return order with extended properties
- `CancellationOrder` - Cancellation order with refund status

**Usage Example:**
```typescript
import { Order, OrderStatus, OrderPriority } from '@/types';

const newOrder: Order = {
  id: 'ORD-001',
  merchantName: 'Acme Corp',
  items: [
    { id: '1', sku: 'SKU-001', name: 'Product A', quantity: 5 }
  ],
  status: 'To-Do',
  priority: 'high',
  type: 'regular',
  date: '2025-11-26',
  totalItems: 5
};
```

---

### 2. `inventory.ts` - Inventory Management Types

**Exports:**
- `StockStatus` - Stock availability status
- `InventoryItem` - Inventory item with location details
- `StockAdjustment` - Stock adjustment record

**Usage Example:**
```typescript
import { InventoryItem, StockStatus } from '@/types';

const item: InventoryItem = {
  id: 'INV-001',
  sku: 'SKU-001',
  name: 'Product A',
  category: 'Electronics',
  location: 'Zone A - Aisle 3 - Shelf 2',
  zone: 'A',
  aisle: '3',
  shelf: '2',
  quantity: 150,
  minQuantity: 20,
  maxQuantity: 500,
  status: 'in-stock',
  lastUpdated: '2025-11-26T10:00:00Z'
};
```

---

### 3. `user.ts` - User and Permission Types

**Exports:**
- `UserRole` - User role type union
- `User` - User profile interface
- `Permission` - Permission definition interface

**Usage Example:**
```typescript
import { User, UserRole } from '@/types';

const user: User = {
  id: 'USR-001',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Warehouse Manager',
  employeeId: 'EMP-001',
  permissions: ['orders.view', 'orders.edit', 'inventory.view']
};
```

---

### 4. `device.ts` - Device Management Types

**Exports:**
- `DeviceStatus` - Device status type union
- `DeviceType` - Device type categories
- `Device` - Device interface
- `MaintenanceRecord` - Maintenance record interface

**Usage Example:**
```typescript
import { Device, DeviceStatus } from '@/types';

const scanner: Device = {
  id: 'DEV-001',
  name: 'Scanner A',
  type: 'scanner',
  status: 'online',
  location: 'Zone A',
  assignedTo: 'USR-001',
  lastSeen: '2025-11-26T10:00:00Z',
  batteryLevel: 85,
  serialNumber: 'SN-123456'
};
```

---

### 5. `dispatch.ts` - Dispatch and Shipping Types

**Exports:**
- `ShipmentStatus` - Shipment status type union
- `Shipment` - Shipment interface
- `Route` - Delivery route interface
- `RouteStop` - Individual route stop interface

**Usage Example:**
```typescript
import { Route, RouteStop } from '@/types';

const route: Route = {
  id: 'RTE-001',
  driverId: 'DRV-001',
  driverName: 'Mike Wilson',
  stops: [
    {
      id: 'STOP-001',
      orderId: 'ORD-001',
      address: '123 Main St',
      estimatedArrival: '2025-11-26T14:00:00Z',
      status: 'pending',
      sequence: 1
    }
  ],
  status: 'planned',
  totalDistance: 45.5
};
```

---

### 6. `alert.ts` - Alert and Notification Types

**Exports:**
- `AlertSeverity` - Alert severity levels
- `AlertCategory` - Alert category types
- `Alert` - Alert interface
- `Notification` - Notification interface

**Usage Example:**
```typescript
import { Alert, AlertSeverity } from '@/types';

const alert: Alert = {
  id: 'ALT-001',
  title: 'Low Stock Warning',
  message: 'Product A is running low (15 units remaining)',
  severity: 'warning',
  category: 'inventory',
  timestamp: '2025-11-26T10:00:00Z',
  acknowledged: false,
  affectedCount: 1
};
```

---

### 7. `hrms.ts` - HRMS Types

**Exports:**
- `LeaveStatus` - Leave request status
- `LeaveType` - Leave type categories
- `ShiftStatus` - Shift status types
- `LeaveRequest` - Leave request interface
- `TimeEntry` - Time tracking entry interface
- `ScheduleEntry` - Schedule entry interface

**Usage Example:**
```typescript
import { LeaveRequest, LeaveType } from '@/types';

const leaveRequest: LeaveRequest = {
  id: 'LV-001',
  employeeId: 'EMP-001',
  employeeName: 'John Doe',
  type: 'vacation',
  startDate: '2025-12-01',
  endDate: '2025-12-05',
  reason: 'Family vacation',
  status: 'pending',
  submittedAt: '2025-11-26T10:00:00Z'
};
```

---

### 8. `common.ts` - Common/Shared Types

**Exports:**
- `PaginationParams` - Pagination parameters
- `FilterParams` - Filter parameters
- `ApiResponse<T>` - Generic API response wrapper
- `SelectOption` - Select dropdown option
- `TableColumn<T>` - Generic table column definition

**Usage Example:**
```typescript
import { ApiResponse, FilterParams, PaginationParams } from '@/types';

// API Response
const response: ApiResponse<Order[]> = {
  data: [order1, order2],
  success: true,
  message: 'Orders fetched successfully'
};

// Filters
const filters: FilterParams = {
  search: 'Acme',
  status: 'in-progress',
  priority: 'high',
  sortBy: 'date',
  sortOrder: 'desc'
};

// Pagination
const pagination: PaginationParams = {
  page: 1,
  pageSize: 20,
  totalItems: 150,
  totalPages: 8
};
```

---

### 9. `index.ts` - Barrel Export

**Purpose:** Central export point for all types

**Usage:**
```typescript
// Import individual types
import { Order, User, InventoryItem } from '@/types';

// Import type unions
import type { OrderStatus, UserRole, DeviceType } from '@/types';

// Import all
import * as Types from '@/types';
```

---

## Import Patterns

### Recommended Pattern (using barrel export):
```typescript
import { Order, OrderStatus, User, InventoryItem } from '@/types';
```

### Individual File Import (if needed):
```typescript
import { Order } from '@/types/order';
import { User } from '@/types/user';
```

### Type-only Import (recommended for type-only usage):
```typescript
import type { Order, User } from '@/types';
```

---

## Type Safety Features

### 1. **Union Types for Status Fields**
All status fields use union types for compile-time safety:
```typescript
// Compile error if invalid status
const order: Order = {
  status: 'invalid-status' // TS Error!
};
```

### 2. **Optional Properties**
Optional properties are marked with `?`:
```typescript
interface Device {
  batteryLevel?: number; // Optional
  assignedTo?: string;   // Optional
}
```

### 3. **Generic Types**
Generic types for reusable patterns:
```typescript
// Works with any data type
ApiResponse<Order[]>
ApiResponse<User>
TableColumn<InventoryItem>
```

### 4. **Interface Extension**
Extended interfaces for specialized types:
```typescript
// ReturnOrder extends Order with additional properties
interface ReturnOrder extends Order {
  returnReason: string;
  originalOrderId: string;
}
```

---

## Best Practices

### 1. **Always Import from Barrel**
```typescript
// Good
import { Order, User } from '@/types';

// Avoid
import { Order } from '@/types/order';
import { User } from '@/types/user';
```

### 2. **Use Type-only Imports When Possible**
```typescript
// For type annotations only
import type { Order } from '@/types';

// For both types and runtime values
import { Order, type OrderStatus } from '@/types';
```

### 3. **Leverage Type Inference**
```typescript
// TypeScript can infer the type
const orders = getOrders(); // returns Order[]

// Explicit typing when needed
const order: Order = getOrder();
```

### 4. **Use Union Types for Enums**
```typescript
// Preferred (union type)
export type OrderStatus = 'To-Do' | 'in-progress' | 'shipped';

// Avoid (enum)
enum OrderStatus {
  TODO = 'To-Do',
  IN_PROGRESS = 'in-progress'
}
```

---

## Integration Examples

### React Component with Types
```typescript
import React from 'react';
import { Order, OrderStatus } from '@/types';

interface OrderCardProps {
  order: Order;
  onStatusChange: (status: OrderStatus) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onStatusChange }) => {
  return (
    <div>
      <h3>{order.merchantName}</h3>
      <span>{order.status}</span>
      <button onClick={() => onStatusChange('shipped')}>
        Mark as Shipped
      </button>
    </div>
  );
};
```

### API Integration with Types
```typescript
import { ApiResponse, Order, FilterParams } from '@/types';

async function fetchOrders(
  filters: FilterParams
): Promise<ApiResponse<Order[]>> {
  const response = await fetch('/api/orders', {
    method: 'POST',
    body: JSON.stringify(filters)
  });
  return response.json();
}
```

### State Management with Types
```typescript
import { create } from 'zustand';
import { Order, User, Alert } from '@/types';

interface AppState {
  orders: Order[];
  currentUser: User | null;
  alerts: Alert[];
  setOrders: (orders: Order[]) => void;
  setCurrentUser: (user: User) => void;
  addAlert: (alert: Alert) => void;
}

const useStore = create<AppState>((set) => ({
  orders: [],
  currentUser: null,
  alerts: [],
  setOrders: (orders) => set({ orders }),
  setCurrentUser: (user) => set({ currentUser: user }),
  addAlert: (alert) => set((state) => ({
    alerts: [...state.alerts, alert]
  }))
}));
```

---

## Type Coverage

| Module | Types | Interfaces | Total |
|--------|-------|------------|-------|
| Order | 3 | 4 | 7 |
| Inventory | 1 | 2 | 3 |
| User | 1 | 2 | 3 |
| Device | 2 | 2 | 4 |
| Dispatch | 1 | 3 | 4 |
| Alert | 2 | 2 | 4 |
| HRMS | 3 | 3 | 6 |
| Common | 0 | 5 | 5 |
| **Total** | **13** | **23** | **36** |

---

## Future Enhancements

### Planned Additions:
1. **Validation Types** - Zod or Yup schema types
2. **Form Types** - React Hook Form integration types
3. **API Types** - REST API endpoint types
4. **WebSocket Types** - Real-time update types
5. **Reporting Types** - Analytics and reporting types
6. **Integration Types** - Third-party integration types

---

## Related Documentation

- [Architecture Overview](../../docs/architecture/tech-stack.md)
- [Coding Standards](../../docs/architecture/coding-standards.md)
- [Component Documentation](../components/README.md)
- [API Documentation](../../docs/api/README.md)

---

**Last Updated**: 2025-11-26
**Version**: 1.0.0
**Maintainer**: A2Z POS Team
