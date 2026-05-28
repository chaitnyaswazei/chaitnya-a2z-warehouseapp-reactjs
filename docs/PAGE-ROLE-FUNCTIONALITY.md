# A2Z Warehouse App — Page, Role & Functionality Matrix

**Roles**

| Role ID | UI Label |
|---------|----------|
| `fulfillment-staff` | Warehouse User |
| `warehouse-manager` | Warehouse Manager |
| `super-admin` | Warehouse Admin |

**Legend:** ✓ = access · — = no access · ✓* = access with geofencing (HRMS)

---

## Main navigation (sidebar)

| Page | Route ID | Warehouse User | Warehouse Manager | Warehouse Admin | Key functions |
|------|----------|:--------------:|:-----------------:|:---------------:|-------------|
| Login | *(unauthenticated)* | ✓ | ✓ | ✓ | Email/password login, 2FA, forgot password |
| Dashboard | `dashboard` | — | ✓ | ✓ | Welcome metrics, alerts, analytics, activity feed, quick actions |
| Order Management (Staff) | `order-management` | ✓ | —* | —* | Order list, pick/pack/ship flows, returns, cancellations, create order |
| Order Management (Manager) | `manager-dashboard` | — | ✓ | —* | Team orders, assign/reassign, SLA view, worker management |
| Order Management (Admin) | `admin-dashboard` | — | — | ✓ | System-wide orders, workers, performance, full order control |
| Inventory | `inventory` | ✓ | ✓ | ✓ | Stock levels, search/filter, add/edit, adjust, import/export, receiving |
| Receive Inventory | `receive-inventory` | ✓ | ✓ | ✓ | Scan serials, verify items, bin assignment, receiving confirmation |
| Suppliers | `supplier-management` | — | — | ✓ | Supplier CRUD, search, contact/address management |
| HRMS | `hrms` | ✓* | ✓* | ✓* | Clock in/out, schedule, timesheet, leave (role-specific tabs) |
| Reports & Analytics | `reports` | — | ✓ | ✓ | Charts, productivity, SLA, workforce, export/filter flows |
| SLA & Compliance | `sla-compliance` | — | — | ✓ | SLA dashboard, rules, escalations, compliance trends |
| User Management | `user-management` | — | — | ✓ | Users, roles, permissions, bulk actions |
| Get Help | `get-help` | ✓ | ✓ | ✓ | Support tickets, create ticket, ticket detail |
| Settings | `settings` | ✓ | ✓ | ✓ | Profile (view/edit by role), security, appearance |

\*Manager/Admin use their own dashboard route, not `order-management`.

---

## HRMS sub-routes

| Page | Route ID | Warehouse User | Warehouse Manager | Warehouse Admin | Key functions |
|------|----------|:--------------:|:-----------------:|:---------------:|-------------|
| HRMS (default) | `hrms` | ✓* | ✓* | ✓* | Attendance + default tab by role |
| HRMS Schedule | `hrms-schedule` | ✓* | ✓* | ✓* | Personal or team schedule |
| HRMS Leave Requests | `hrms-requests` | ✓* | ✓* | ✓* | Submit/approve leave |
| HRMS Timesheet | `hrms-timesheet` | ✓* | ✓* | ✓* | Personal or team timesheets |
| Create Schedule | *(flow)* | ✓* | ✓* | ✓* | Create/edit shift schedules |

---

## Order workflow & detail pages

| Page | Route ID | Warehouse User | Warehouse Manager | Warehouse Admin | Key functions |
|------|----------|:--------------:|:-----------------:|:---------------:|-------------|
| Order Workflow Detail | `order-workflow-detail` | ✓ | — | — | Picking, packing, shipping, labels, cancel order |
| Manager Workflow Detail | `manager-workflow-detail` | — | ✓ | — | Oversee pipeline, reassign, escalate, monitor progress |
| Admin Workflow Detail | `admin-workflow-detail` | — | — | ✓ | Full admin control, overrides, system monitoring |
| Order Details | `order-details` | — | ✓ | ✓ | Full order view, timeline, edit assignment/status |
| Filtered Orders | `filtered-orders` | ✓ | ✓ | ✓ | Metric-driven filtered list, open workflow |
| Create Order | `create-order` | ✓ | ✓ | ✓ | Manual order creation |

---

## Cancellation & returns

| Page | Route ID | Warehouse User | Warehouse Manager | Warehouse Admin | Key functions |
|------|----------|:--------------:|:-----------------:|:---------------:|-------------|
| Cancel Order Management | `cancel-management` | ✓ | ✓ | ✓ | List cancellations, filters, open workflow |
| Create Cancel Order | `create-cancel-order` | ✓ | ✓ | ✓ | Initiate new cancellation |
| Unified Cancellation Workflow | `unified-cancellation-workflow` | ✓ | ✓ | ✓ | Before-pick / after-pick / after-ship steps |
| Cancellation Process | `cancellation-process` | ✓ | ✓ | ✓ | Single-order cancellation process |
| Pre-Shipping Cancellation Workflow | `pre-shipping-cancellation-workflow` | ✓ | ✓ | ✓ | Pre-ship cancellation steps |
| Order Cancellation | `order-cancellation` | ✓ | ✓ | ✓ | Process cancellation record |
| Return Inspection | `return-inspection` | ✓ | ✓ | ✓ | Inspect returned items, condition, photos |
| Return Handling | `return-handling` | ✓ | ✓ | ✓ | Receive, restock, replacement, refund steps |
| Merchant Return | `merchant-return` | ✓ | ✓ | ✓ | Merchant return wizard, return labels |

---

## Analytics drill-down pages

| Page | Route ID | Warehouse User | Warehouse Manager | Warehouse Admin | Key functions |
|------|----------|:--------------:|:-----------------:|:---------------:|-------------|
| Quality Score Detail | `quality-score-detail` | ✓ | ✓ | ✓ | Quality KPIs, trends, role-scoped view |
| SLA Performance Detail | `sla-performance-detail` | ✓ | ✓ | ✓ | SLA compliance, breaches |
| Productivity Detail | `productivity-detail` | ✓ | ✓ | ✓ | Tasks, efficiency metrics |
| Team Efficiency Detail | `team-efficiency-detail` | ✓ | ✓ | ✓ | Team throughput, bottlenecks |
| Open Issues Detail | `open-issues-detail` | ✓ | ✓ | ✓ | Active exceptions/issues |
| Processing Rate Detail | `processing-rate-detail` | ✓ | ✓ | ✓ | Throughput, orders/hour |
| Daily Operations Detail | `daily-operations-detail` | ✓ | ✓ | ✓ | Daily ops summary |
| Staff Utilization Detail | `staff-utilization-detail` | — | ✓ | ✓ | Staff active/idle, productivity by employee |
| Order Fulfillment Detail | `order-fulfillment-detail` | — | — | ✓ | Fulfillment rate, failed orders |

---

## Order Management — embedded flows (modals)

Available from **Order Management** (`order-management`) for Warehouse User; manager/admin dashboards have overlapping oversight actions.

| Flow | Warehouse User | Warehouse Manager | Warehouse Admin | Purpose |
|------|:--------------:|:-----------------:|:---------------:|---------|
| Order Picking | ✓ | ✓ | ✓ | Pick items, scan, verify |
| Order Packing | ✓ | ✓ | ✓ | Pack order, packing slip |
| Order Validation | ✓ | ✓ | ✓ | Validate order before ship |
| Task Assignment | ✓ | ✓ | ✓ | Assign tasks to staff |
| Delivery Handover | ✓ | ✓ | ✓ | Dispatch / courier handover |
| Order Tracking | ✓ | ✓ | ✓ | Track shipment status |
| Order Configuration | ✓ | ✓ | ✓ | Configure order settings |
| SLA Monitoring | ✓ | ✓ | ✓ | Monitor order SLA |
| Order Reporting | ✓ | ✓ | ✓ | Role-scoped reports |
| Substitution Request | ✓ | ✓ | ✓ | Request item substitution |
| Damage Report | ✓ | ✓ | ✓ | Report damaged goods |
| Order Approval | ✓ | ✓ | ✓ | Approve pending orders |
| Return Process | ✓ | ✓ | ✓ | Start return workflow |
| Return Inspection (flow) | ✓ | ✓ | ✓ | Inspect returns in-dialog |
| Return Handling (flow) | ✓ | ✓ | ✓ | Handle return in-dialog |
| Cancellation Process (flow) | ✓ | ✓ | ✓ | Cancel in-dialog |
| Unpacking | ✓ | ✓ | ✓ | Unpack cancelled/shipped items |
| Supplier Return | ✓ | ✓ | ✓ | Return stock to supplier |
| Replacement Order | ✓ | ✓ | ✓ | Create replacement order |

---

## Inventory — embedded flows

| Flow | Warehouse User | Warehouse Manager | Warehouse Admin | Purpose |
|------|:--------------:|:-----------------:|:---------------:|---------|
| Search Items | ✓ | ✓ | ✓ | Find inventory items |
| Add / Edit / Manage Item | ✓ | ✓ | ✓ | CRUD inventory |
| Adjust Stock | ✓ | ✓ | ✓ | Quantity adjustments |
| Locate Item | ✓ | ✓ | ✓ | Bin/zone lookup |
| Filter (inventory, category, status, location) | ✓ | ✓ | ✓ | Advanced filters |
| Import / Export | ✓ | ✓ | ✓ | Bulk data |
| Hardware Receiving | ✓ | ✓ | ✓ | Receive hardware into stock |
| Mark Obsolete/Damaged | ✓ | ✓ | ✓ | Write-off damaged stock |
| Assign Count | ✓ | ✓ | ✓ | Assign cycle count tasks |
| Configure Inventory | ✓ | ✓ | ✓ | Inventory settings |

---

## Role × sidebar access (summary)

| Sidebar item | Warehouse User | Warehouse Manager | Warehouse Admin |
|--------------|:--------------:|:-----------------:|:---------------:|
| Dashboard | — | ✓ | ✓ |
| Order Management | ✓ | ✓ | ✓ |
| Inventory | ✓ | ✓ | ✓ |
| Suppliers | — | — | ✓ |
| HRMS | ✓* | ✓* | ✓* |
| Reports & Analytics | — | ✓ | ✓ |
| SLA & Compliance | — | — | ✓ |
| User Management | — | — | ✓ |
| Get Help | ✓ | ✓ | ✓ |
| Settings | ✓ | ✓ | ✓ |

---

## API permissions by role (`AuthContext`)

| Permission | Warehouse User | Warehouse Manager | Warehouse Admin |
|------------|:--------------:|:-----------------:|:---------------:|
| `orders.view` | ✓ | ✓ | ✓ |
| `orders.pick` | ✓ | — | ✓ |
| `orders.pack` | ✓ | — | ✓ |
| `orders.manage` | — | ✓ | ✓ |
| `inventory.view` | ✓ | ✓ | ✓ |
| `inventory.manage` | — | ✓ | ✓ |
| `reports.view` | — | ✓ | ✓ |
| `*` (all) | — | — | ✓ |

---

## Staged pages (not wired in `App.tsx`)

These page components exist as future features. They are intentionally **not**
wired into the active router, **not** migrated to container modules, and **not**
included in `tsc --noEmit` (see `tsconfig.json` `exclude`). They stay as parked
scaffolding until product is ready to enable them; do not delete.

| Component | Intended purpose |
|-----------|------------------|
| `DevicesPage` | Device inventory / personalization |
| `DispatchPage` | Dispatch & handover |
| `PicklistsPage` | Picklist management |
| `AuditLogsPage` | Audit trail |
| `MerchantUploadsPage` | Merchant data upload |
| `HardwareOrdersPage` | Hardware-specific orders |

When wiring any of the above:

1. Add a `containers/<Feature>/` module (the 6-file Redux pattern — see
   `containers/Dashboard/` for the worked example, or `containers/Inventory/`
   for the scaffold pattern that defers fetching to the existing page).
2. Replace the page's direct service / hook calls with `apiFetch` from
   `configuration/network/FetchService` driven by saga `api*` actions.
3. Register the lazy import in `App.tsx` against `./containers/<Feature>`
   rather than `./components/pages/<Feature>Page`.
4. Update this document and remove the page from the `tsconfig.json` exclude
   list so it is type-checked in CI.

---

*Source: `src/App.tsx` (`hasPageAccess`), `src/components/Sidebar.tsx`, page components. Last updated: May 2026.*
