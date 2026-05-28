# Backend API Overview

> This document provides a consolidated view of all API requirements for the A2Z Warehouse Management System.

## Quick Links
- [Shared Data Models](./shared-data-models.md) - All TypeScript interfaces and types
- [Fulfillment Staff](./fulfillment-staff.md) - Staff role pages and endpoints
- [Warehouse Manager](./warehouse-manager.md) - Manager role pages and endpoints
- [Super Admin](./super-admin.md) - Admin role pages and endpoints

---

## Authentication & Authorization

### Authentication Method
- **Recommended**: JWT (JSON Web Tokens)
- Token should be sent in `Authorization: Bearer <token>` header
- Refresh token mechanism for session management

### Login Response (Role Determination)
> **IMPORTANT**: The user's role is determined from the login API response. The frontend uses this role to show/hide pages and features.

```typescript
// POST /api/auth/login
// Request
interface LoginRequest {
  email: string;
  password: string;
}

// Response
interface LoginResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      role: UserRole;              // <-- Role comes from here
      warehouseId: string;
      warehouseName: string;
      permissions: string[];
    };
    tokens: {
      accessToken: string;
      refreshToken: string;
      expiresIn: number;          // seconds
    };
  };
}
```

The frontend stores this role and uses it to:
1. Show/hide sidebar menu items
2. Enable/disable actions on pages
3. Filter API requests by user scope
4. Redirect to appropriate dashboard

### User Roles
```typescript
type UserRole = "fulfillment-staff" | "warehouse-manager" | "super-admin";
```

### Role Hierarchy
```
super-admin
    └── warehouse-manager
            └── fulfillment-staff
```

### Endpoint Access Matrix

| Endpoint Prefix | fulfillment-staff | warehouse-manager | super-admin |
|-----------------|-------------------|-------------------|-------------|
| `/api/orders` | Assigned only | Warehouse only | All |
| `/api/inventory` | Read only | Read/Write | Full |
| `/api/hrms` | Self only | Team | All |
| `/api/devices` | - | Read/Assign | Full |
| `/api/reports` | - | Generate | Full + Custom |
| `/api/admin/*` | - | - | Full |

---

## API Design Guidelines

### Base URL Structure
```
Production: https://api.a2zwarehouse.com/v1
Staging:    https://api-staging.a2zwarehouse.com/v1
```

### Request/Response Format
- **Content-Type**: `application/json`
- **Date Format**: ISO 8601 (`2024-12-10T14:30:00.000Z`)
- **Currency**: Store as integers (cents/paise), convert on display

### Standard Response Wrappers

#### Success (Single Item)
```json
{
  "data": { ... },
  "meta": {
    "timestamp": "2024-12-10T14:30:00.000Z"
  }
}
```

#### Success (List)
```json
{
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalItems": 150,
    "totalPages": 8
  },
  "meta": {
    "timestamp": "2024-12-10T14:30:00.000Z"
  }
}
```

#### Error
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid order status",
    "details": {
      "field": "status",
      "received": "invalid",
      "expected": ["pending", "validated", "picking", ...]
    }
  },
  "meta": {
    "timestamp": "2024-12-10T14:30:00.000Z",
    "requestId": "req_abc123"
  }
}
```

### Standard Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `pageSize` | number | Items per page (default: 20, max: 100) |
| `sortBy` | string | Field to sort by |
| `sortOrder` | "asc" \| "desc" | Sort direction (default: "desc") |
| `search` | string | Global search query |

### HTTP Status Codes
| Code | Usage |
|------|-------|
| 200 | Success |
| 201 | Created |
| 204 | No Content (successful delete) |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (no/invalid token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not Found |
| 409 | Conflict (duplicate, state conflict) |
| 422 | Unprocessable Entity (business rule violation) |
| 500 | Internal Server Error |

---

## Complete API Endpoint List

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login - **Returns user role in response** |
| POST | `/api/auth/logout` | User logout |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password with token |
| GET | `/api/auth/me` | Get current user profile (includes role) |

### Orders (All Roles)
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/orders` | All | List orders (filtered by role) |
| GET | `/api/orders/:id` | All | Get order details |
| PATCH | `/api/orders/:id/status` | All | Update order status |
| POST | `/api/orders/:id/items/:itemId/pick` | Staff | Mark item as picked |
| POST | `/api/orders/:id/pack` | Staff | Mark order as packed |
| POST | `/api/orders/:id/issues` | Staff | Report an issue |
| POST | `/api/orders/:id/assign` | Manager+ | Assign order to staff |
| POST | `/api/orders/bulk-assign` | Manager+ | Bulk assign orders |
| PATCH | `/api/orders/:id/priority` | Manager+ | Update priority |
| POST | `/api/orders/:id/escalate` | Manager+ | Escalate order |
| POST | `/api/orders/:id/split` | Manager+ | Split order |
| POST | `/api/orders/:id/cancel` | Manager+ | Cancel order |
| POST | `/api/orders/:id/notes` | All | Add note to order |
| GET | `/api/orders/:id/timeline` | All | Get order timeline |

### Inventory
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/inventory` | All | List inventory items |
| GET | `/api/inventory/:id` | All | Get item details |
| POST | `/api/inventory/:id/adjust` | Manager+ | Adjust stock |
| POST | `/api/inventory/transfer` | Manager+ | Transfer stock |
| POST | `/api/inventory/count` | Manager+ | Create stock count |
| GET | `/api/inventory/:id/history` | Manager+ | Get movement history |

### HRMS
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| POST | `/api/hrms/attendance/checkin` | All | Clock in |
| POST | `/api/hrms/attendance/checkout` | All | Clock out |
| GET | `/api/hrms/attendance/history` | All | Get attendance history |
| GET | `/api/hrms/schedule` | All | Get personal schedule |
| GET | `/api/hrms/leave/balance` | All | Get leave balance |
| POST | `/api/hrms/leave/request` | All | Submit leave request |
| GET | `/api/hrms/leave/history` | All | Get leave history |
| GET | `/api/hrms/team` | Manager+ | Get team list |
| GET | `/api/hrms/team/:id` | Manager+ | Get staff profile |
| GET | `/api/hrms/attendance/team` | Manager+ | Get team attendance |
| GET | `/api/hrms/leave/pending` | Manager+ | Get pending requests |
| POST | `/api/hrms/leave/:id/approve` | Manager+ | Approve/reject leave |
| GET | `/api/hrms/schedule/team` | Manager+ | Get team schedules |
| PUT | `/api/hrms/schedule/:id` | Manager+ | Update staff schedule |
| GET | `/api/hrms/timesheet/team` | Manager+ | Get team timesheets |

### Dashboard
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/dashboard/summary` | Manager+ | Dashboard data |
| GET | `/api/dashboard/sla` | Manager+ | SLA metrics |
| GET | `/api/dashboard/team-status` | Manager+ | Team availability |
| GET | `/api/dashboard/alerts` | Manager+ | Active alerts |

### Devices
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/devices` | Manager+ | List devices |
| GET | `/api/devices/:id` | Manager+ | Device details |
| POST | `/api/devices/:id/assign` | Manager+ | Assign device |
| POST | `/api/devices/:id/unassign` | Manager+ | Unassign device |
| POST | `/api/devices/:id/issues` | Manager+ | Report device issue |

### Reports
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/reports/daily-operations` | Manager+ | Daily ops report |
| GET | `/api/reports/sla-compliance` | Manager+ | SLA report |
| GET | `/api/reports/staff-performance` | Manager+ | Staff metrics |
| GET | `/api/reports/inventory-movement` | Manager+ | Stock movement |
| POST | `/api/reports/export` | Manager+ | Export report |
| POST | `/api/reports/schedule` | Manager+ | Schedule report |

### Admin - Orders
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/admin/orders` | Admin | All orders (cross-warehouse) |
| POST | `/api/admin/orders/:id/force-status` | Admin | Force status change |
| POST | `/api/admin/orders/:id/reassign-warehouse` | Admin | Move to warehouse |
| POST | `/api/admin/orders/:id/sla-override` | Admin | Override SLA |
| GET | `/api/admin/orders/:id/audit-trail` | Admin | Complete history |
| PUT | `/api/admin/orders/:id` | Admin | Edit any field |
| DELETE | `/api/admin/orders/:id` | Admin | Delete order |

### Admin - Users
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/admin/users` | Admin | List all users |
| POST | `/api/admin/users` | Admin | Create user |
| GET | `/api/admin/users/:id` | Admin | User details |
| PUT | `/api/admin/users/:id` | Admin | Update user |
| DELETE | `/api/admin/users/:id` | Admin | Delete user |
| PATCH | `/api/admin/users/:id/role` | Admin | Change role |
| POST | `/api/admin/users/:id/reset-password` | Admin | Reset password |
| GET | `/api/admin/users/:id/activity` | Admin | Activity log |
| POST | `/api/admin/users/bulk-import` | Admin | Import users |

### Admin - SLA
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/admin/sla/overview` | Admin | SLA dashboard |
| GET | `/api/admin/sla/by-warehouse` | Admin | Per-warehouse metrics |
| GET | `/api/admin/sla/breaches` | Admin | Breach list |
| GET | `/api/admin/sla/configurations` | Admin | SLA rules |
| POST | `/api/admin/sla/configurations` | Admin | Create SLA rule |
| PUT | `/api/admin/sla/configurations/:id` | Admin | Update SLA rule |
| DELETE | `/api/admin/sla/configurations/:id` | Admin | Delete SLA rule |
| GET | `/api/admin/sla/targets` | Admin | SLA targets |
| POST | `/api/admin/sla/targets` | Admin | Create target |
| GET | `/api/admin/sla/trends` | Admin | Historical data |

### Admin - Merchants
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/admin/merchants` | Admin | List merchants |
| POST | `/api/admin/merchants` | Admin | Create merchant |
| GET | `/api/admin/merchants/:id` | Admin | Merchant details |
| PUT | `/api/admin/merchants/:id` | Admin | Update merchant |
| POST | `/api/admin/merchants/:id/suspend` | Admin | Suspend merchant |
| GET | `/api/admin/merchants/:id/api-config` | Admin | API configuration |
| PUT | `/api/admin/merchants/:id/api-config` | Admin | Update API config |
| POST | `/api/admin/merchants/:id/regenerate-key` | Admin | New API key |

### Admin - Configuration
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/admin/config/alerts` | Admin | Alert rules |
| POST | `/api/admin/config/alerts` | Admin | Create alert rule |
| PUT | `/api/admin/config/alerts/:id` | Admin | Update alert rule |
| DELETE | `/api/admin/config/alerts/:id` | Admin | Delete alert rule |
| GET | `/api/admin/config/analytics` | Admin | Analytics config |
| PUT | `/api/admin/config/analytics` | Admin | Update analytics |
| GET | `/api/admin/config/system` | Admin | System settings |
| PUT | `/api/admin/config/system` | Admin | Update settings |

### Admin - Audit
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/admin/audit-logs` | Admin | All audit logs |
| POST | `/api/admin/audit-logs/export` | Admin | Export logs |
| POST | `/api/admin/audit-logs/search` | Admin | Search logs |

---

## Database Schema Suggestions

### Core Tables
```
users
orders
order_items
order_timeline
order_notes
inventory_items
stock_movements
```

### HRMS Tables
```
employees (extends users)
attendance_records
leave_requests
schedules
shifts
```

### Configuration Tables
```
warehouses
merchants
sla_configurations
sla_rules
alert_rules
```

### System Tables
```
audit_logs
devices
sessions
```

### Key Relationships
```
orders -> order_items (1:N)
orders -> order_timeline (1:N)
orders -> order_notes (1:N)
orders -> users (N:1, assigned_to)
orders -> warehouses (N:1)
orders -> merchants (N:1)

inventory_items -> stock_movements (1:N)
inventory_items -> warehouses (N:1)

users -> attendance_records (1:N)
users -> leave_requests (1:N)
users -> warehouses (N:1)

schedules -> shifts (1:N)
```

---

## Implementation Priority

### Phase 1: Core (MVP)
1. Authentication (`/api/auth/*`)
2. Orders CRUD (`/api/orders/*`)
3. Basic Inventory (`/api/inventory` - read)
4. User profile (`/api/auth/me`)

### Phase 2: Operations
1. Order workflow (pick, pack, status updates)
2. Inventory adjustments
3. Basic HRMS (attendance, leave)
4. Dashboard endpoints

### Phase 3: Management
1. Team management (Manager features)
2. Reports
3. Device management
4. SLA tracking

### Phase 4: Administration
1. User management
2. SLA configuration
3. Merchant management
4. System configuration
5. Audit logs

---

## Testing Checklist

### For Each Endpoint
- [ ] Returns correct status codes
- [ ] Validates required fields
- [ ] Enforces role-based access
- [ ] Filters data by user's scope (warehouse, team)
- [ ] Pagination works correctly
- [ ] Search/filter parameters work
- [ ] Audit log entry created (for mutations)
- [ ] Error responses are consistent

### Security Checklist
- [ ] JWT validation on all protected routes
- [ ] Role checks before data access
- [ ] SQL injection prevention (parameterized queries)
- [ ] Input sanitization
- [ ] Rate limiting
- [ ] CORS configuration
- [ ] HTTPS only

---

## Questions for Backend Developer

Before starting implementation, clarify:

1. **Database**: PostgreSQL, MySQL, MongoDB?
2. **Framework**: Node.js (Express/Fastify), Python (FastAPI/Django), Go, etc.?
3. **Hosting**: AWS, GCP, Azure, self-hosted?
4. **File Storage**: S3, local, etc. (for attachments, exports)?
5. **Email Service**: SendGrid, SES, etc. (for notifications)?
6. **Real-time**: WebSockets needed for live updates?
7. **Caching**: Redis for session/caching?
8. **Search**: Elasticsearch for complex searches?

---

## Files to Share with Backend Developer

1. **`shared-data-models.md`** - All TypeScript interfaces (convert to backend language)
2. **`api-overview.md`** - This file (endpoint list + guidelines)
3. **Role-specific docs** - For detailed request/response per feature:
   - `fulfillment-staff.md`
   - `warehouse-manager.md`
   - `super-admin.md`
