# A2Z ERP Backend API Documentation

## Overview

**Base URL:** `https://warehouse-internal.a2zpos.io`

**API Version:** v1

**Authentication:** Keycloak JWT Bearer Token

---

## Authentication

All API endpoints (except Health & Info) require authentication using JWT Bearer tokens.

### Getting a Token

1. POST to `/api/v1/auth/login` with email and password
2. Use the `access_token` in the Authorization header as `Bearer {token}`

### Headers Required

```
Authorization: Bearer {access_token}
Content-Type: application/json
```

---

## Standard Response Format

### Success Response
```json
{
    "success": true,
    "message": "Operation successful",
    "data": { ... }
}
```

### Error Response
```json
{
    "success": false,
    "message": "Error description",
    "error": { ... }
}
```

### Paginated Response
```json
{
    "data": [ ... ],
    "pagination": {
        "page": 1,
        "page_size": 20,
        "total_items": 100,
        "total_pages": 5
    }
}
```

---

## API Endpoints

---

## 1. Health & Info (No Auth Required)

### Health Check
```
GET /api/health
```
**Response:**
```json
{
    "status": "healthy",
    "timestamp": "2024-12-18T12:00:00Z"
}
```

### API Info
```
GET /api
```
**Response:**
```json
{
    "name": "A2Z ERP API",
    "version": "1.0.0",
    "documentation": "/api/docs"
}
```

---

## 2. Authentication

### Login
```
POST /api/v1/auth/login
```
**Body:**
```json
{
    "email": "user@example.com",
    "password": "password123"
}
```
**Response (200):**
```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
        "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "expires_in": 300,
        "refresh_expires_in": 1800,
        "token_type": "Bearer"
    }
}
```

### Refresh Token
```
POST /api/v1/auth/refresh
```
**Body:**
```json
{
    "refresh_token": "{refresh_token}"
}
```

### Get Auth Config (Keycloak)
```
GET /api/v1/auth/config
```
**Response:**
```json
{
    "success": true,
    "data": {
        "url": "https://id.a2zpos.io",
        "realm": "a2z",
        "clientId": "a2z-warehouse"
    }
}
```

### Get Current User
```
GET /api/v1/auth/me
```
**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "keycloak_id": "12345-abcd-6789-efgh",
        "username": "john.doe",
        "email": "john@example.com",
        "full_name": "John Doe",
        "warehouse_id": "abc123-def456",
        "is_active": true,
        "roles": ["warehouse-manager"],
        "permissions": ["orders:read", "orders:write"]
    }
}
```

### Get Permissions
```
GET /api/v1/auth/permissions
```

### Get Roles
```
GET /api/v1/auth/roles
```

### Check Permission
```
POST /api/v1/auth/check-permission
```
**Body:**
```json
{
    "resource": "orders",
    "scope": "write"
}
```

### Validate Token
```
GET /api/v1/auth/validate
```

### Logout
```
POST /api/v1/auth/logout
```

---

## 3. Admin - Users

### List Users
```
GET /api/v1/admin/users
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | int | Page number (default: 1) |
| page_size | int | Items per page (default: 20, max: 100) |
| search | string | Search by name/email |
| warehouse_id | uuid | Filter by warehouse |
| role | string | Filter by role |
| is_active | boolean | Filter by active status |
| sort_by | string | Sort field (default: created_at) |
| sort_order | string | asc/desc (default: desc) |

### Get User
```
GET /api/v1/admin/users/{id}
```

### Update User
```
PUT /api/v1/admin/users/{id}
```
**Body:**
```json
{
    "full_name": "John Updated",
    "email": "john.updated@example.com",
    "is_active": true
}
```

### Assign Warehouse to User
```
POST /api/v1/admin/users/{id}/assign-warehouse
```
**Body:**
```json
{
    "warehouse_id": "uuid-here"
}
```

### Bulk Assign Warehouse
```
POST /api/v1/admin/users/bulk-assign-warehouse
```
**Body:**
```json
{
    "user_ids": [1, 2, 3],
    "warehouse_id": "uuid-here"
}
```

### Deactivate User
```
POST /api/v1/admin/users/{id}/deactivate
```

### Reactivate User
```
POST /api/v1/admin/users/{id}/reactivate
```

### Create Employee Profile
```
POST /api/v1/admin/users/{id}/employee-profile
```
**Body:**
```json
{
    "position": "Warehouse Manager",
    "join_date": "2024-01-15",
    "annual_leave_balance": 15,
    "sick_leave_balance": 10,
    "personal_leave_balance": 5,
    "emergency_contact_name": "Jane Doe",
    "emergency_contact_phone": "+1234567890",
    "emergency_contact_relationship": "Spouse"
}
```

---

## 4. Admin - Settings

### Get Audit Logs
```
GET /api/v1/admin/audit-logs
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | int | Page number |
| page_size | int | Items per page (max: 100) |
| user_id | int | Filter by user |
| entity_type | string | Filter by entity type |
| entity_id | string | Filter by entity ID |
| action | string | Filter by action |
| start_date | date | Start date filter |
| end_date | date | End date filter |

### Get Audit Log Stats
```
GET /api/v1/admin/audit-logs/stats
```
**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| start_date | date | Yes | Start date |
| end_date | date | Yes | End date |

### Configurations

#### Get Configurations
```
GET /api/v1/admin/configurations
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| category | string | Filter by category |

#### Create Configuration
```
POST /api/v1/admin/configurations
```
**Body:**
```json
{
    "key": "max_orders_per_day",
    "value": 100,
    "type": "integer",
    "category": "orders",
    "description": "Maximum orders per day",
    "is_public": false
}
```

#### Update Configuration
```
PUT /api/v1/admin/configurations/{key}
```
**Body:**
```json
{
    "value": 150
}
```

### Notification Preferences

#### Get Notification Preferences
```
GET /api/v1/admin/notification-preferences
```

#### Update Notification Preference
```
PUT /api/v1/admin/notification-preferences/{type}
```
**Body:**
```json
{
    "email_enabled": true,
    "push_enabled": false,
    "in_app_enabled": true,
    "settings": {}
}
```

#### Bulk Update Notification Preferences
```
PUT /api/v1/admin/notification-preferences
```
**Body:**
```json
{
    "preferences": {
        "order_updates": {
            "email_enabled": true,
            "push_enabled": false
        },
        "inventory_alerts": {
            "email_enabled": true,
            "in_app_enabled": true
        }
    }
}
```

### Integrations

#### List Integrations
```
GET /api/v1/admin/integrations
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| type | string | Filter by type: pos/erp/shipping/payment/notification |
| warehouse_id | uuid | Filter by warehouse |

#### Create Integration
```
POST /api/v1/admin/integrations
```
**Body:**
```json
{
    "name": "Shipping Integration",
    "type": "shipping",
    "provider": "fedex",
    "config": {
        "api_key": "xxx",
        "account_number": "123"
    },
    "warehouse_id": null,
    "is_active": true
}
```

#### Update Integration
```
PUT /api/v1/admin/integrations/{id}
```

#### Toggle Integration
```
POST /api/v1/admin/integrations/{id}/toggle
```

#### Delete Integration
```
DELETE /api/v1/admin/integrations/{id}
```

### Retention Policies

#### List Retention Policies
```
GET /api/v1/admin/retention-policies
```

#### Create Retention Policy
```
POST /api/v1/admin/retention-policies
```
**Body:**
```json
{
    "entity_type": "audit_logs",
    "retention_days": 365,
    "action": "archive",
    "is_active": true
}
```
**Action Values:** `archive`, `delete`, `anonymize`

#### Update Retention Policy
```
PUT /api/v1/admin/retention-policies/{id}
```

---

## 5. Dashboard

### Get Overview
```
GET /api/v1/dashboard/overview
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| warehouse_id | uuid | Filter by warehouse |

**Response:**
```json
{
    "success": true,
    "data": {
        "orders": {
            "today_total": 45,
            "pending": 12,
            "in_progress": 8,
            "completed_today": 25
        },
        "sla": {
            "breached": 2,
            "at_risk": 5
        },
        "inventory": {
            "low_stock_items": 15,
            "out_of_stock_items": 3
        },
        "staff": {
            "on_duty": 10
        },
        "generated_at": "2024-12-18T12:00:00Z"
    }
}
```

### Get Realtime Metrics
```
GET /api/v1/dashboard/realtime
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| warehouse_id | uuid | Filter by warehouse |

### Get Staff Productivity Report
```
GET /api/v1/dashboard/reports/staff-productivity
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| start_date | date | Start date (default: -1 month) |
| end_date | date | End date (default: today) |
| warehouse_id | uuid | Filter by warehouse |

### Get SLA Performance Report
```
GET /api/v1/dashboard/reports/sla-performance
```

### Get Inventory Alerts
```
GET /api/v1/dashboard/inventory-alerts
```
**Response:**
```json
{
    "success": true,
    "data": {
        "low_stock": { "count": 5, "items": [...] },
        "out_of_stock": { "count": 2, "items": [...] },
        "expiring_soon": { "count": 3, "items": [...] }
    }
}
```

### Get Comparative Analytics
```
GET /api/v1/dashboard/reports/comparative
```
**Query Parameters (all required):**
| Parameter | Type | Description |
|-----------|------|-------------|
| current_start_date | date | Current period start |
| current_end_date | date | Current period end |
| previous_start_date | date | Previous period start |
| previous_end_date | date | Previous period end |
| warehouse_id | uuid | Filter by warehouse (optional) |

### Export Report
```
POST /api/v1/dashboard/reports/export
```
**Body:**
```json
{
    "report_type": "staff_productivity",
    "format": "csv",
    "start_date": "2024-12-01",
    "end_date": "2024-12-18",
    "warehouse_id": null
}
```
**Report Types:** `staff_productivity`, `sla_performance`, `inventory_alerts`, `order_summary`, `attendance_summary`

**Formats:** `csv`, `xlsx`, `pdf`, `json`

### Scheduled Reports

#### List Scheduled Reports
```
GET /api/v1/dashboard/scheduled-reports
```

#### Create Scheduled Report
```
POST /api/v1/dashboard/scheduled-reports
```
**Body:**
```json
{
    "name": "Weekly Productivity Report",
    "report_type": "staff_productivity",
    "parameters": {},
    "frequency": "weekly",
    "day_of_week": "monday",
    "time_of_day": "09:00",
    "recipients": ["manager@example.com"],
    "format": "pdf",
    "warehouse_id": null
}
```
**Frequency:** `daily`, `weekly`, `monthly`

#### Update Scheduled Report
```
PUT /api/v1/dashboard/scheduled-reports/{id}
```

#### Delete Scheduled Report
```
DELETE /api/v1/dashboard/scheduled-reports/{id}
```

---

## 6. HRMS - Attendance

### Check In
```
POST /api/v1/hrms/attendance/check-in
```
**Body (optional GPS data):**
```json
{
    "latitude": 37.7749,
    "longitude": -122.4194,
    "accuracy": 10.5
}
```

### Check Out
```
POST /api/v1/hrms/attendance/check-out
```

### Get My Attendance
```
GET /api/v1/hrms/attendance/my
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| start_date | date | Start date (default: start of month) |
| end_date | date | End date (default: today) |

### Get My Attendance Summary
```
GET /api/v1/hrms/attendance/my/summary
```

### Get Current Status (Managers)
```
GET /api/v1/hrms/attendance/current
```
Shows who's currently checked in.

### Get Daily Report (Managers)
```
GET /api/v1/hrms/attendance/daily
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| date | date | Date (default: today) |
| warehouse_id | uuid | Filter by warehouse |
| page | int | Page number |
| page_size | int | Items per page (max: 100) |

### Get Employee Attendance (Managers)
```
GET /api/v1/hrms/attendance/employee/{employeeId}
```

---

## 7. HRMS - Leave

### Submit Leave Request
```
POST /api/v1/hrms/leave
```
**Body:**
```json
{
    "leave_type": "annual",
    "start_date": "2024-12-25",
    "end_date": "2024-12-27",
    "reason": "Holiday vacation"
}
```
**Leave Types:** `annual`, `sick`, `personal`, `unpaid`

### Get My Leave Requests
```
GET /api/v1/hrms/leave/my
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| status | string | Filter: pending/approved/rejected/cancelled |
| page | int | Page number |
| page_size | int | Items per page |

### Get My Leave Balance
```
GET /api/v1/hrms/leave/balance
```
**Response:**
```json
{
    "success": true,
    "data": {
        "annual": { "balance": 15, "used": 5, "pending": 2 },
        "sick": { "balance": 10, "used": 1, "pending": 0 },
        "personal": { "balance": 5, "used": 0, "pending": 0 }
    }
}
```

### Cancel Leave Request
```
POST /api/v1/hrms/leave/{id}/cancel
```

### Get Pending Requests (Managers)
```
GET /api/v1/hrms/leave/pending
```

### Approve Leave Request (Managers)
```
POST /api/v1/hrms/leave/{id}/approve
```
**Body (optional):**
```json
{
    "notes": "Approved. Enjoy your vacation!"
}
```

### Reject Leave Request (Managers)
```
POST /api/v1/hrms/leave/{id}/reject
```
**Body:**
```json
{
    "notes": "Critical project deadline. Please reschedule."
}
```

### Get Leave Calendar (Managers)
```
GET /api/v1/hrms/leave/calendar
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| year | int | Year (default: current) |
| month | int | Month (default: current) |
| warehouse_id | uuid | Filter by warehouse |

### Get Employees On Leave Today (Managers)
```
GET /api/v1/hrms/leave/today
```

---

## 8. HRMS - Schedules

### Get My Schedule
```
GET /api/v1/hrms/schedules/my
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| start_date | date | Start date (default: start of week) |
| end_date | date | End date (default: end of week) |

### Create Schedule (Managers)
```
POST /api/v1/hrms/schedules
```
**Body:**
```json
{
    "employee_id": "uuid",
    "date": "2024-12-20",
    "start_time": "09:00",
    "end_time": "17:00",
    "break_duration": 60,
    "assigned_zone": "Zone A",
    "notes": "Morning shift"
}
```

### Update Schedule (Managers)
```
PUT /api/v1/hrms/schedules/{id}
```

### Delete Schedule (Managers)
```
DELETE /api/v1/hrms/schedules/{id}
```

### Bulk Create Schedules (Managers)
```
POST /api/v1/hrms/schedules/bulk
```
**Body:**
```json
{
    "schedules": [
        {
            "employee_id": "uuid1",
            "date": "2024-12-20",
            "start_time": "09:00",
            "end_time": "17:00"
        },
        {
            "employee_id": "uuid2",
            "date": "2024-12-20",
            "start_time": "14:00",
            "end_time": "22:00"
        }
    ]
}
```

### Copy Week Schedule (Managers)
```
POST /api/v1/hrms/schedules/copy-week
```
**Body:**
```json
{
    "source_week_start": "2024-12-16",
    "target_week_start": "2024-12-23",
    "warehouse_id": "uuid"
}
```

### Get Daily Schedule (Managers)
```
GET /api/v1/hrms/schedules/daily
```

### Get Weekly Schedule (Managers)
```
GET /api/v1/hrms/schedules/weekly
```

### Get Zone Coverage (Managers)
```
GET /api/v1/hrms/schedules/zone-coverage
```
**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| warehouse_id | uuid | Yes | Warehouse ID |
| date | date | No | Date (default: today) |

---

## 9. Inventory

### List Inventory Items
```
GET /api/v1/inventory
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | int | Page number |
| page_size | int | Items per page (max: 100) |
| category | string | Filter by category |
| status | string | Filter by status |
| search | string | Search by name/SKU |
| location_zone | string | Filter by zone |
| warehouse_id | uuid | Filter by warehouse |
| sort_by | string | Sort field (default: product_name) |
| sort_order | string | asc/desc (default: asc) |

### Get Inventory Item
```
GET /api/v1/inventory/{id}
```

### Adjust Stock (Managers)
```
POST /api/v1/inventory/{id}/adjust
```
**Body:**
```json
{
    "adjustment_type": "add",
    "quantity": 50,
    "reason": "Received shipment",
    "notes": "PO-12345",
    "reference": "PO-12345"
}
```
**Adjustment Types:** `add`, `remove`, `set`

### Transfer Stock (Managers)
```
POST /api/v1/inventory/transfer
```
**Body:**
```json
{
    "item_id": "uuid",
    "quantity": 20,
    "from_location": {
        "zone": "A",
        "aisle": "1",
        "shelf": "3",
        "bin": "B"
    },
    "to_location": {
        "zone": "B",
        "aisle": "2",
        "shelf": "1",
        "bin": "A"
    },
    "reason": "Reorganization",
    "notes": "Moving to high-traffic zone"
}
```

### Get Movement History (Managers)
```
GET /api/v1/inventory/{id}/history
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| movement_type | string | Filter: in/out/transfer/adjustment |
| start_date | date | Start date filter |
| end_date | date | End date filter |
| page | int | Page number |
| page_size | int | Items per page (max: 100) |

---

## 10. Orders

### List Orders
```
GET /api/v1/orders
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | int | Page number |
| page_size | int | Items per page (max: 100) |
| status | string | Filter by status |
| priority | string | Filter: high/medium/low |
| sla_status | string | Filter: met/at_risk/breached |
| assigned_to | int | Filter by assignee user ID |
| warehouse_id | uuid | Warehouse filter |
| search | string | Search order number |
| start_date | date | Start date filter |
| end_date | date | End date filter |
| sort_by | string | Sort field (default: created_at) |
| sort_order | string | asc/desc (default: desc) |

**Order Status Values:**
- `pending`
- `assigned`
- `picking`
- `packing`
- `ready_for_pickup`
- `completed`
- `cancelled`

### Get Order
```
GET /api/v1/orders/{id}
```

### Update Order Status
```
PATCH /api/v1/orders/{id}/status
```
**Body:**
```json
{
    "status": "picking"
}
```

### Pick Item
```
POST /api/v1/orders/{id}/items/{itemId}/pick
```
**Body:**
```json
{
    "picked_quantity": 5
}
```
*Note: Order must be in 'picking' status*

### Pack Order
```
POST /api/v1/orders/{id}/pack
```
*Note: Order must be in 'packing' status*

### Assign Order (Managers)
```
POST /api/v1/orders/{id}/assign
```
**Body:**
```json
{
    "assignee_id": "user_id_or_uuid"
}
```

### Bulk Assign Orders (Managers)
```
POST /api/v1/orders/bulk-assign
```
**Body:**
```json
{
    "order_ids": ["uuid1", "uuid2", "uuid3"],
    "assignee_id": "user_uuid"
}
```
*Max 50 orders per request*

### Update Order Priority (Managers)
```
PATCH /api/v1/orders/{id}/priority
```
**Body:**
```json
{
    "priority": "high",
    "reason": "Customer request for expedited shipping"
}
```

### Cancel Order (Managers)
```
POST /api/v1/orders/{id}/cancel
```
**Body:**
```json
{
    "reason": "Customer requested cancellation"
}
```

### Escalate Order
```
POST /api/v1/orders/{id}/escalate
```
**Body:**
```json
{
    "reason": "Item not found at expected location"
}
```

### Split Order (Managers)
```
POST /api/v1/orders/{id}/split
```
**Body:**
```json
{
    "item_ids": ["item_uuid1", "item_uuid2"],
    "reason": "Partial fulfillment - some items out of stock"
}
```

### Get Order Timeline
```
GET /api/v1/orders/{id}/timeline
```

### Add Note to Order
```
POST /api/v1/orders/{id}/notes
```
**Body:**
```json
{
    "content": "Customer called to confirm delivery address",
    "is_internal": true
}
```

### Order Issues

#### Get Order Issues
```
GET /api/v1/orders/{id}/issues
```

#### Report Issue
```
POST /api/v1/orders/{id}/issues
```
**Body:**
```json
{
    "issue_type": "missing_item",
    "description": "Item SKU-12345 not found at location A-1-3",
    "severity": "high",
    "item_id": "order_item_uuid"
}
```

#### Resolve Issue (Managers)
```
POST /api/v1/orders/{id}/issues/{issueId}/resolve
```
**Body:**
```json
{
    "resolution_notes": "Item found in alternate location B-2-5. Updated inventory."
}
```

---

## 11. Warehouses

### List Warehouses
```
GET /api/v1/warehouses
```
**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | int | Page number |
| page_size | int | Items per page (max: 100) |
| is_active | boolean | Filter by active status |
| search | string | Search by name |
| sort_by | string | Sort field (default: name) |
| sort_order | string | asc/desc (default: asc) |

### Get Warehouse
```
GET /api/v1/warehouses/{id}
```

### Create Warehouse
```
POST /api/v1/warehouses
```
**Body:**
```json
{
    "name": "West Coast Warehouse",
    "code": "WCW-001",
    "address": "123 Industrial Way",
    "city": "Los Angeles",
    "state": "CA",
    "postal_code": "90001",
    "country": "USA",
    "timezone": "America/Los_Angeles",
    "operating_hours": {
        "monday": {"start": "08:00", "end": "18:00"},
        "tuesday": {"start": "08:00", "end": "18:00"}
    },
    "zones": ["A", "B", "C"]
}
```

### Update Warehouse
```
PUT /api/v1/warehouses/{id}
```

---

## Error Codes

| HTTP Code | Description |
|-----------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

## Role-Based Access

| Role | Description |
|------|-------------|
| super-admin | Full system access |
| warehouse-manager | Manage warehouse operations, staff, and orders |
| warehouse-staff | Process orders, check-in/out, view schedules |

Endpoints marked with **(Managers)** require manager-level permissions or higher.

---

## Notes for Frontend Implementation

1. **Token Expiry**: Access tokens expire in 5 minutes (300s). Implement token refresh logic.
2. **Pagination**: Most list endpoints support pagination with `page` and `page_size` parameters.
3. **Filtering**: List endpoints support various filters via query parameters.
4. **Sorting**: Use `sort_by` and `sort_order` parameters for custom sorting.
5. **UUID Format**: Most resource IDs use UUID format.
6. **Date Format**: Use ISO 8601 format (YYYY-MM-DD) for dates.
7. **Time Format**: Use HH:mm format for times.
