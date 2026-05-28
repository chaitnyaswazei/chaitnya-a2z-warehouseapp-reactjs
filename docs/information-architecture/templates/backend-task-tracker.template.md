# Backend Task Tracker

> **INSTRUCTIONS**: Copy this file to your backend project root as `backend-task-tracker.md`. Check off tasks as you complete them. This tracks your progress across all 4 phases.

---

## Progress Summary

| Phase | Total Tasks | Completed | Progress |
|-------|-------------|-----------|----------|
| Phase 1: Core | 20 | 0 | 0% |
| Phase 2: Operations | 25 | 0 | 0% |
| Phase 3: Management | 20 | 0 | 0% |
| Phase 4: Administration | 25 | 0 | 0% |
| **Total** | **90** | **0** | **0%** |

---

## Phase 1: Core (MVP)

> **Goal**: Basic authentication and CRUD operations
> **Reference**: `api-overview.md`, `shared-data-models.md`

### 1.1 Project Setup
- [ ] Initialize project (npm init / create venv)
- [ ] Install dependencies (express/fastapi, jwt, orm, etc.)
- [ ] Setup folder structure
- [ ] Configure environment variables
- [ ] Setup database connection

### 1.2 Database Schema - Core Tables
- [ ] Create `users` table
  - id, email, password_hash, first_name, last_name, role, warehouse_id, status, created_at, updated_at
- [ ] Create `warehouses` table
  - id, name, address, created_at
- [ ] Create `orders` table
  - id, order_id, customer_name, customer_email, customer_phone, status, priority, assigned_to, warehouse_id, total_amount, created_at, updated_at
- [ ] Create `order_items` table
  - id, order_id, sku, product_name, quantity, unit_price, picked_quantity, status
- [ ] Create `inventory_items` table
  - id, sku, product_name, category, quantity, reserved_quantity, reorder_level, location_zone, location_aisle, location_shelf, location_bin, status

### 1.3 Authentication Endpoints
> **CRITICAL**: Login response MUST include `role` field!

- [ ] `POST /api/auth/login` - User login
  - [ ] Validate email/password
  - [ ] Generate JWT tokens
  - [ ] Return user object WITH ROLE
  - [ ] Return access & refresh tokens
- [ ] `POST /api/auth/logout` - User logout
  - [ ] Invalidate refresh token
- [ ] `POST /api/auth/refresh` - Refresh access token
  - [ ] Validate refresh token
  - [ ] Generate new access token
- [ ] `GET /api/auth/me` - Get current user
  - [ ] Return user profile with role
- [ ] JWT middleware for protected routes
- [ ] Test: Login returns correct role for each user type

### 1.4 Orders CRUD
- [ ] `GET /api/orders` - List orders
  - [ ] Pagination (page, pageSize)
  - [ ] Filter by status
  - [ ] Filter by priority
  - [ ] Filter by date range
  - [ ] Search by order_id, customer_name
  - [ ] Role-based filtering (staff sees assigned only, manager sees warehouse)
- [ ] `GET /api/orders/:id` - Get single order
  - [ ] Include order items
  - [ ] Include customer info
- [ ] Response format matches `shared-data-models.md`

### 1.5 Inventory Read
- [ ] `GET /api/inventory` - List inventory
  - [ ] Pagination
  - [ ] Filter by category
  - [ ] Filter by status (in_stock, low_stock, out_of_stock)
  - [ ] Search by sku, product_name
- [ ] `GET /api/inventory/:id` - Get single item

---

## Phase 2: Operations

> **Goal**: Order workflow and daily operations
> **Reference**: `fulfillment-staff.md`, `warehouse-manager.md`

### 2.1 Order Workflow
- [ ] `PATCH /api/orders/:id/status` - Update order status
  - [ ] Validate status transitions (pending→validated→picking→packing→ready)
  - [ ] Create timeline entry
- [ ] `POST /api/orders/:id/items/:itemId/pick` - Mark item as picked
  - [ ] Update picked_quantity
  - [ ] Update item status
- [ ] `POST /api/orders/:id/pack` - Mark order as packed
- [ ] `POST /api/orders/:id/issues` - Report an issue
  - [ ] Create issue record
  - [ ] Support photo attachments (URLs)

### 2.2 Order Timeline & Notes
- [ ] Create `order_timeline` table
- [ ] Create `order_notes` table
- [ ] `GET /api/orders/:id/timeline` - Get order history
- [ ] `POST /api/orders/:id/notes` - Add note to order

### 2.3 Inventory Management (Manager)
- [ ] `POST /api/inventory/:id/adjust` - Adjust stock
  - [ ] Support add/remove/set operations
  - [ ] Record reason
  - [ ] Create stock movement record
- [ ] `POST /api/inventory/transfer` - Transfer between locations
- [ ] Create `stock_movements` table
- [ ] `GET /api/inventory/:id/history` - Movement history

### 2.4 HRMS - Attendance
- [ ] Create `employees` table (extends users)
- [ ] Create `attendance_records` table
- [ ] `POST /api/hrms/attendance/checkin` - Clock in
  - [ ] Record location (lat/long)
  - [ ] Validate geofence (optional)
- [ ] `POST /api/hrms/attendance/checkout` - Clock out
- [ ] `GET /api/hrms/attendance/history` - Personal history

### 2.5 HRMS - Leave
- [ ] Create `leave_requests` table
- [ ] `GET /api/hrms/leave/balance` - Get leave balance
- [ ] `POST /api/hrms/leave/request` - Submit leave request
- [ ] `GET /api/hrms/leave/history` - Personal leave history

### 2.6 HRMS - Schedule
- [ ] Create `schedules` table
- [ ] Create `shifts` table
- [ ] `GET /api/hrms/schedule` - Get personal schedule

### 2.7 Dashboard (Manager)
- [ ] `GET /api/dashboard/summary` - Dashboard data
  - [ ] Order counts by status
  - [ ] Today's totals
- [ ] `GET /api/dashboard/sla` - SLA metrics
- [ ] `GET /api/dashboard/team-status` - Team availability
- [ ] `GET /api/dashboard/alerts` - Active alerts

---

## Phase 3: Management

> **Goal**: Manager features and reporting
> **Reference**: `warehouse-manager.md`

### 3.1 Order Assignment
- [ ] `POST /api/orders/:id/assign` - Assign to staff
- [ ] `POST /api/orders/bulk-assign` - Bulk assign
- [ ] `PATCH /api/orders/:id/priority` - Update priority
- [ ] `POST /api/orders/:id/escalate` - Escalate order
- [ ] `POST /api/orders/:id/split` - Split order
- [ ] `POST /api/orders/:id/cancel` - Cancel order

### 3.2 Team Management
- [ ] `GET /api/hrms/team` - List team members
- [ ] `GET /api/hrms/team/:id` - Staff profile
- [ ] `GET /api/hrms/attendance/team` - Team attendance
- [ ] `GET /api/hrms/leave/pending` - Pending leave requests
- [ ] `POST /api/hrms/leave/:id/approve` - Approve/reject leave
- [ ] `GET /api/hrms/schedule/team` - Team schedules
- [ ] `PUT /api/hrms/schedule/:id` - Update staff schedule
- [ ] `GET /api/hrms/timesheet/team` - Team timesheets

### 3.3 Reports
- [ ] `GET /api/reports/daily-operations` - Daily ops report
- [ ] `GET /api/reports/sla-compliance` - SLA report
- [ ] `GET /api/reports/staff-performance` - Staff metrics
- [ ] `GET /api/reports/inventory-movement` - Stock movement
- [ ] `POST /api/reports/export` - Export report (PDF/Excel)
- [ ] `POST /api/reports/schedule` - Schedule recurring report

### 3.4 Device Management
- [ ] Create `devices` table
- [ ] `GET /api/devices` - List devices
- [ ] `GET /api/devices/:id` - Device details
- [ ] `POST /api/devices/:id/assign` - Assign device
- [ ] `POST /api/devices/:id/unassign` - Unassign device
- [ ] `POST /api/devices/:id/issues` - Report device issue

---

## Phase 4: Administration

> **Goal**: Admin features and system configuration
> **Reference**: `super-admin.md`

### 4.1 Admin Order Management
- [ ] `GET /api/admin/orders` - All orders (cross-warehouse)
- [ ] `POST /api/admin/orders/:id/force-status` - Force status
- [ ] `POST /api/admin/orders/:id/reassign-warehouse` - Move warehouse
- [ ] `POST /api/admin/orders/:id/sla-override` - Override SLA
- [ ] `GET /api/admin/orders/:id/audit-trail` - Full audit trail
- [ ] `PUT /api/admin/orders/:id` - Edit any field
- [ ] `DELETE /api/admin/orders/:id` - Delete order

### 4.2 User Management
- [ ] `GET /api/admin/users` - List all users
- [ ] `POST /api/admin/users` - Create user
- [ ] `GET /api/admin/users/:id` - User details
- [ ] `PUT /api/admin/users/:id` - Update user
- [ ] `DELETE /api/admin/users/:id` - Delete user
- [ ] `PATCH /api/admin/users/:id/role` - Change role
- [ ] `POST /api/admin/users/:id/reset-password` - Reset password
- [ ] `GET /api/admin/users/:id/activity` - Activity log
- [ ] `POST /api/admin/users/bulk-import` - Bulk import

### 4.3 SLA Configuration
- [ ] Create `sla_configurations` table
- [ ] Create `sla_rules` table
- [ ] `GET /api/admin/sla/overview` - SLA dashboard
- [ ] `GET /api/admin/sla/by-warehouse` - Per-warehouse metrics
- [ ] `GET /api/admin/sla/breaches` - Breach list
- [ ] `GET /api/admin/sla/configurations` - SLA rules
- [ ] `POST /api/admin/sla/configurations` - Create rule
- [ ] `PUT /api/admin/sla/configurations/:id` - Update rule
- [ ] `DELETE /api/admin/sla/configurations/:id` - Delete rule
- [ ] `GET /api/admin/sla/targets` - SLA targets
- [ ] `POST /api/admin/sla/targets` - Create target

### 4.4 Merchant Management
- [ ] Create `merchants` table
- [ ] `GET /api/admin/merchants` - List merchants
- [ ] `POST /api/admin/merchants` - Create merchant
- [ ] `GET /api/admin/merchants/:id` - Merchant details
- [ ] `PUT /api/admin/merchants/:id` - Update merchant
- [ ] `POST /api/admin/merchants/:id/suspend` - Suspend
- [ ] `GET /api/admin/merchants/:id/api-config` - API config
- [ ] `PUT /api/admin/merchants/:id/api-config` - Update API config
- [ ] `POST /api/admin/merchants/:id/regenerate-key` - New API key

### 4.5 System Configuration
- [ ] Create `alert_rules` table
- [ ] `GET /api/admin/config/alerts` - Alert rules
- [ ] `POST /api/admin/config/alerts` - Create rule
- [ ] `PUT /api/admin/config/alerts/:id` - Update rule
- [ ] `DELETE /api/admin/config/alerts/:id` - Delete rule
- [ ] `GET /api/admin/config/system` - System settings
- [ ] `PUT /api/admin/config/system` - Update settings

### 4.6 Audit Logs
- [ ] Create `audit_logs` table
- [ ] Middleware to log all mutations
- [ ] `GET /api/admin/audit-logs` - All logs
- [ ] `POST /api/admin/audit-logs/export` - Export logs
- [ ] `POST /api/admin/audit-logs/search` - Search logs

---

## Completion Log

| Date | Tasks Completed | Notes |
|------|-----------------|-------|
| [Date] | [List tasks] | [Any notes] |
| | | |

---

## Reference Documents
- `BACKEND-START-HERE.md` - Starting guide
- `api-overview.md` - All endpoints
- `shared-data-models.md` - All interfaces
- `fulfillment-staff.md` - Staff features
- `warehouse-manager.md` - Manager features
- `super-admin.md` - Admin features
