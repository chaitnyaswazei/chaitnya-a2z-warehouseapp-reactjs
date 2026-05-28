# A2Z Warehouse App — Module Hierarchy

**Roles:** `WU` = Warehouse User · `WM` = Warehouse Manager · `WA` = Warehouse Admin · `All` = all authenticated roles

---

## 1. Layout & Global Shell

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Sidebar** | Logo & branding | App logo, “Warehouse Management” title | All |
| **Sidebar** | Navigation menu | Dashboard | WM, WA |
| **Sidebar** | Navigation menu | Order Management | WU, WM, WA *(route varies by role)* |
| **Sidebar** | Navigation menu | Inventory | All |
| **Sidebar** | Navigation menu | Suppliers | WA |
| **Sidebar** | Navigation menu | HRMS | All |
| **Sidebar** | Navigation menu | Reports & Analytics | WM, WA |
| **Sidebar** | Navigation menu | SLA & Compliance | WA |
| **Sidebar** | Navigation menu | User Management | WA |
| **Sidebar** | Navigation menu | Get Help | All |
| **Sidebar** | Navigation menu | Settings | All |
| **Sidebar** | Network status | Offline indicator, slow connection, reconnect, retry | All |
| **Top Navigation Bar** | Mobile menu | Hamburger toggle (sidebar open/close) | All |
| **Top Navigation Bar** | Notifications | Notification bell, unread count, notification panel | All |
| **Top Navigation Bar** | Notifications | Notification click actions, full notification view | All |
| **Top Navigation Bar** | Role switcher | Switch between WU / WM / WA (demo) | All |
| **Top Navigation Bar** | Theme | Light / dark mode toggle | All |
| **Top Navigation Bar** | User menu | Profile display, logout | All |
| **Top Navigation Bar** | Support (quick) | Open Support Flow dialog | All |

---

## 2. Authentication

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Authentication** | Login | Email & password form | — *(pre-login)* |
| **Authentication** | Login | Show / hide password | — |
| **Authentication** | Login | Submit credentials (API / mock) | — |
| **Authentication** | Two-Factor Auth (2FA) | OTP input (6-digit) | — |
| **Authentication** | Two-Factor Auth (2FA) | Verify OTP & complete login | — |
| **Authentication** | Two-Factor Auth (2FA) | Back to credentials | — |
| **Authentication** | Forgot Password | Enter reset email | — |
| **Authentication** | Forgot Password | Send reset link confirmation | — |
| **Authentication** | Forgot Password | Back to login | — |
| **Authentication** | Post-login routing | Redirect to role home page | WU → Order Mgmt · WM → Manager Dashboard · WA → Admin Dashboard |

---

## 3. Dashboard

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Dashboard** | Welcome Card | Greeting & staff info (name, role, avatar) | WM, WA |
| **Dashboard** | Welcome Card | Time period selector (daily / weekly / monthly / yearly) | WM, WA |
| **Dashboard** | Welcome Card | Shift details (start time, hours logged, live status) | WM, WA |
| **Dashboard** | Welcome Card | Today’s performance (tasks, accuracy, SLA) | WM, WA |
| **Dashboard** | Welcome Card | Trends vs yesterday, achievements | WM, WA |
| **Dashboard** | Critical Alerts | Role-specific alert list | WM, WA |
| **Dashboard** | Critical Alerts | Alert priority badges (Critical / High / Medium) | WM, WA |
| **Dashboard** | Critical Alerts | Alert detail dialog (symptoms, impact, next steps) | WM, WA |
| **Dashboard** | Critical Alerts | Resolve / escalate / assign actions | WM, WA |
| **Dashboard** | Quick Metrics | Role-based KPI cards (orders, tasks, performance, alerts) | WM, WA |
| **Dashboard** | Quick Metrics | Navigate to detail pages on click | WM, WA |
| **Dashboard** | Performance Analytics | Fulfillment performance card | WM |
| **Dashboard** | Performance Analytics | Manager performance card | WM |
| **Dashboard** | Performance Analytics | Admin performance card | WA |
| **Dashboard** | Performance Analytics | Charts (productivity, quality, hourly trends) | WM, WA |
| **Dashboard** | Performance Analytics | Apply filters / export flows | WM, WA |
| **Dashboard** | Activity Feed | Recent warehouse activity stream | WM, WA |
| **Dashboard** | Action Flows (dialogs) | Hardware receiving | WM, WA |
| **Dashboard** | Action Flows (dialogs) | Equipment maintenance | WM, WA |
| **Dashboard** | Action Flows (dialogs) | Team performance | WM, WA |
| **Dashboard** | Action Flows (dialogs) | System configuration | WA |
| **Dashboard** | Action Flows (dialogs) | Monitor devices, device personalization | WM, WA |
| **Dashboard** | Action Flows (dialogs) | Report issue, exception resolution | WM, WA |
| **Dashboard** | Action Flows (dialogs) | Export report, bulk update, SLA compliance flow | WM, WA |

---

## 4. Order Management — Warehouse User

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Order Management (Staff)** | Page header | Title, “Pick, Pack and Ship” subtitle | WU |
| **Order Management (Staff)** | Actions | Create Order | WU |
| **Order Management (Staff)** | Actions | Return Order | WU |
| **Order Management (Staff)** | Metric cards | Assigned Orders | WU |
| **Order Management (Staff)** | Metric cards | New Orders | WU |
| **Order Management (Staff)** | Metric cards | Return Orders | WU |
| **Order Management (Staff)** | Metric cards | Supplier Returns | WU |
| **Order Management (Staff)** | Metric cards | Cancelled Orders | WU |
| **Order Management (Staff)** | Filters | Search by order ID / merchant | WU |
| **Order Management (Staff)** | Filters | Status filter (To-Do, In Progress, Shipped, etc.) | WU |
| **Order Management (Staff)** | Filters | Priority filter | WU |
| **Order Management (Staff)** | Order table | Standard orders (view, open workflow) | WU |
| **Order Management (Staff)** | Order table | Return orders row | WU |
| **Order Management (Staff)** | Order table | Cancellation orders row | WU |
| **Order Management (Staff)** | Order table | Supplier return rows | WU |
| **Order Management (Staff)** | Order table | Replacement / exchange rows | WU |
| **Order Management (Staff)** | Order table | Pagination | WU |
| **Order Management (Staff)** | Quick cancel | Quick cancel popup & reason | WU |
| **Order Management (Staff)** | Modal flows | Order Picking | WU |
| **Order Management (Staff)** | Modal flows | Order Packing | WU |
| **Order Management (Staff)** | Modal flows | Order Validation | WU |
| **Order Management (Staff)** | Modal flows | Task Assignment | WU |
| **Order Management (Staff)** | Modal flows | Delivery Handover | WU |
| **Order Management (Staff)** | Modal flows | Order Tracking | WU |
| **Order Management (Staff)** | Modal flows | Order Configuration | WU |
| **Order Management (Staff)** | Modal flows | SLA Monitoring | WU |
| **Order Management (Staff)** | Modal flows | Order Reporting | WU |
| **Order Management (Staff)** | Modal flows | Substitution Request | WU |
| **Order Management (Staff)** | Modal flows | Damage Report | WU |
| **Order Management (Staff)** | Modal flows | Order Approval | WU |
| **Order Management (Staff)** | Modal flows | Return Process / Inspection / Handling | WU |
| **Order Management (Staff)** | Modal flows | Cancellation Process | WU |
| **Order Management (Staff)** | Modal flows | Unpacking | WU |
| **Order Management (Staff)** | Modal flows | Supplier Return | WU |
| **Order Management (Staff)** | Modal flows | Replacement Order | WU |

---

## 5. Order Management — Warehouse Manager

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Order Management (Manager)** | Page header | Title, team coordination subtitle | WM |
| **Order Management (Manager)** | Actions | Assign Tasks | WM |
| **Order Management (Manager)** | Actions | Refresh data | WM |
| **Order Management (Manager)** | Actions | Reports shortcut | WM |
| **Order Management (Manager)** | Actions | Create Order, Return Order | WM |
| **Order Management (Manager)** | Key metrics tabs | Total Orders | WM |
| **Order Management (Manager)** | Key metrics tabs | New Orders | WM |
| **Order Management (Manager)** | Key metrics tabs | Return Orders | WM |
| **Order Management (Manager)** | Key metrics tabs | Supplier Returns | WM |
| **Order Management (Manager)** | Key metrics tabs | Cancelled Orders | WM |
| **Order Management (Manager)** | Orders table | Search & filters (status, priority, SLA) | WM |
| **Order Management (Manager)** | Orders table | View order details | WM |
| **Order Management (Manager)** | Orders table | Edit order / priority | WM |
| **Order Management (Manager)** | Orders table | Assign / reassign staff | WM |
| **Order Management (Manager)** | Orders table | Cancel order | WM |
| **Order Management (Manager)** | Orders table | Open manager workflow | WM |
| **Order Management (Manager)** | Team tools | Auto-assign all tasks flow | WM |
| **Order Management (Manager)** | Team tools | Worker profile dialog | WM |
| **Order Management (Manager)** | Team tools | Worker schedule / edit schedule | WM |
| **Order Management (Manager)** | Team tools | Assign task, overtime, time-off request | WM |
| **Order Management (Manager)** | Order detail dialogs | Order summary, information, timeline | WM |
| **Order Management (Manager)** | Order detail dialogs | Workflow steps & exceptions | WM |

---

## 6. Order Management — Warehouse Admin

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Order Management (Admin)** | Metric cards | System-wide order stats | WA |
| **Order Management (Admin)** | Performance cards | Admin performance overview | WA |
| **Order Management (Admin)** | Orders table | Search, status, priority, SLA filters | WA |
| **Order Management (Admin)** | Orders table | View / edit / cancel / assign orders | WA |
| **Order Management (Admin)** | Orders table | Open admin workflow | WA |
| **Order Management (Admin)** | Worker management | Worker profiles, schedules, tasks | WA |
| **Order Management (Admin)** | Worker management | Overtime, time-off, assign task | WA |
| **Order Management (Admin)** | System actions | Delivery partner configuration | WA |
| **Order Management (Admin)** | System actions | Create order, merchant return navigation | WA |
| **Order Management (Admin)** | Dialogs | Priority change, cancel reason, edit order form | WA |

---

## 7. Order Workflow Detail (Staff)

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Order Workflow (Staff)** | Header | Order ID, merchant, SLA timer, back navigation | WU |
| **Order Workflow (Staff)** | Step 1 — Overview | Merchant information card | WU |
| **Order Workflow (Staff)** | Step 1 — Overview | Order items summary | WU |
| **Order Workflow (Staff)** | Step 1 — Overview | Continue to fulfillment | WU |
| **Order Workflow (Staff)** | Step 2 — Fulfillment | Picking section (scan, pick items by location) | WU |
| **Order Workflow (Staff)** | Step 2 — Fulfillment | Packing section (package type, dimensions, weight) | WU |
| **Order Workflow (Staff)** | Step 2 — Fulfillment | Special handling options | WU |
| **Order Workflow (Staff)** | Step 2 — Fulfillment | Continue to shipping (validation) | WU |
| **Order Workflow (Staff)** | Step 3 — Shipping | Delivery partner selection | WU |
| **Order Workflow (Staff)** | Step 3 — Shipping | Print packing slip | WU |
| **Order Workflow (Staff)** | Step 3 — Shipping | Print shipping label / preview | WU |
| **Order Workflow (Staff)** | Step 3 — Shipping | Request pickup | WU |
| **Order Workflow (Staff)** | Step 3 — Shipping | Complete dispatch | WU |
| **Order Workflow (Staff)** | Step 4 — Tracking | Tracking number & shipment status | WU |
| **Order Workflow (Staff)** | Actions | Cancel order (with reason) | WU |

---

## 8. Order Workflow Detail (Manager / Admin)

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Order Workflow (Manager)** | Overview | Order pipeline status (received → dispatched) | WM |
| **Order Workflow (Manager)** | Team oversight | Picker / packer assignment & progress | WM |
| **Order Workflow (Manager)** | Interventions | Reassign, pause, escalate, communicate | WM |
| **Order Workflow (Admin)** | Full control | System-level order monitoring | WA |
| **Order Workflow (Admin)** | Full control | Overrides, exports, advanced actions | WA |

---

## 9. Order Details & Filtered Orders

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Order Details** | Merchant & order info | Contact, address, items, pricing | WM, WA |
| **Order Details** | Assignment | Current assignee, assignment history | WM, WA |
| **Order Details** | Timeline | Order status timeline (API) | WM, WA |
| **Order Details** | Actions | Edit status / assignment | WM, WA |
| **Filtered Orders** | List | Pre-filtered orders from dashboard metrics | All |
| **Filtered Orders** | Navigation | Open role-appropriate workflow | All |

---

## 10. Create Order & Cancellations / Returns

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Create Order** | Form | Merchant, items, shipping, priority | All |
| **Create Order** | Form | Validation & submit | All |
| **Cancel Order Management** | List | Search, status / stage / priority filters | All |
| **Cancel Order Management** | List | Open unified cancellation workflow | All |
| **Cancel Order Management** | Actions | Create cancel order | All |
| **Create Cancel Order** | Form | Link original order, reason, priority | All |
| **Unified Cancellation Workflow** | Before Pick | Stage-specific cancellation steps | All |
| **Unified Cancellation Workflow** | After Pick | Unpack / restock steps | All |
| **Unified Cancellation Workflow** | After Ship | Post-shipment cancellation steps | All |
| **Cancellation Process** | Single order | Legacy cancellation UI | All |
| **Pre-Shipping Cancellation Workflow** | Workflow | Pre-ship cancellation steps | All |
| **Order Cancellation** | Detail | Process cancellation record | All |
| **Return Inspection** | Inspection | Condition check, photos, serials | All |
| **Return Handling** | Processing | Receive, restock, replacement selection | All |
| **Return Handling** | Processing | Refund / credit steps | All |
| **Merchant Return** | Wizard | Select merchant & products | All |
| **Merchant Return** | Wizard | Return label generate / print | All |
| **Merchant Return** | Wizard | Shipping confirmation | All |

---

## 11. Inventory

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Inventory** | Summary metrics | Stock totals, low stock alerts | All |
| **Inventory** | Toolbar actions | Receive Inventory (page or flow) | All |
| **Inventory** | Toolbar actions | Import Inventory | All |
| **Inventory** | Toolbar actions | Add Item | All |
| **Inventory** | Toolbar actions | Locate Item, Adjust Stock | All |
| **Inventory** | Toolbar actions | Item Details, Manage Item | All |
| **Inventory** | Filters | Category filter (popover) | All |
| **Inventory** | Filters | Stock status filter | All |
| **Inventory** | Filters | Location / zone filter | All |
| **Inventory** | Scan | Barcode / SKU scan & highlight row | All |
| **Inventory** | Inventory table | View item (SKU, qty, location, status) | All |
| **Inventory** | Inventory table | Edit, delete, mark obsolete/damaged | All |
| **Inventory** | Inventory table | Pagination | All |
| **Inventory** | Modal flows | Search Items | All |
| **Inventory** | Modal flows | Add Item / Edit Item / Manage Item | All |
| **Inventory** | Modal flows | Adjust Stock, Locate Item | All |
| **Inventory** | Modal flows | Configure Inventory | All |
| **Inventory** | Modal flows | Import / Export Inventory | All |
| **Inventory** | Modal flows | Hardware Receiving (in-dialog) | All |
| **Inventory** | Modal flows | Assign Count (cycle count) | All |
| **Inventory** | Modal flows | Supplier Return from inventory | All |
| **Inventory** | Modal flows | Mark Obsolete / Damaged | All |

---

## 12. Receive Inventory (Page)

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Receive Inventory** | Step 1 — Shipment Information | Supplier, PO, expected date, notes | All |
| **Receive Inventory** | Step 2 — Scan Hardware Items | Scan serials / barcodes, add line items | All |
| **Receive Inventory** | Step 2 — Scan Hardware Items | Quantity & condition per item | All |
| **Receive Inventory** | Step 3 — Categorize Items | Stock vs damaged allocation | All |
| **Receive Inventory** | Step 3 — Categorize Items | Photos, damage description | All |
| **Receive Inventory** | Completion | Confirm receiving, back navigation | All |

---

## 13. Suppliers

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Suppliers** | List | Search, pagination | WA |
| **Suppliers** | List | View supplier details | WA |
| **Suppliers** | CRUD | Create supplier | WA |
| **Suppliers** | CRUD | Edit supplier | WA |
| **Suppliers** | CRUD | Delete supplier | WA |
| **Suppliers** | Form fields | Code, company, contact, email, phone, website, address | WA |

---

## 14. HRMS

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **HRMS** | Geofencing | Location check before access | All |
| **HRMS** | Attendance card | Clock in / clock out | All |
| **HRMS** | Attendance card | Location verification on clock | All |
| **HRMS (Staff)** | Schedule tab | Personal weekly schedule | WU |
| **HRMS (Staff)** | Timesheet tab | Hours logged, week selector | WU |
| **HRMS (Staff)** | Timesheet tab | Request time change (flow) | WU |
| **HRMS (Staff)** | Leave Requests tab | Submit leave request | WU |
| **HRMS (Staff)** | Leave Requests tab | View / cancel own requests | WU |
| **HRMS (Staff)** | Leave Requests tab | Leave history | WU |
| **HRMS (Manager/Admin)** | Team Schedule tab | View team shifts | WM, WA |
| **HRMS (Manager/Admin)** | Team Schedule tab | Create schedule (CreateSchedulePage) | WM, WA |
| **HRMS (Manager/Admin)** | Team Timesheets tab | Review / approve timesheets | WM, WA |
| **HRMS (Manager/Admin)** | Leave Requests tab | Approve / deny team leave | WM, WA |
| **HRMS** | Modal flows | Timesheet Management | WM, WA |
| **HRMS** | Modal flows | Schedule Management | WM, WA |
| **HRMS** | Modal flows | Time Management | All |
| **HRMS** | Modal flows | Leave Request | All |
| **HRMS** | Modal flows | Employee Overview | WM, WA |

---

## 15. Reports & Analytics

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Reports & Analytics** | Global controls | Date range selector | WM, WA |
| **Reports & Analytics** | Global controls | Export / schedule / filter flows | WM, WA |
| **Reports (Manager)** | Order Processing tab | SLA compliance KPI cards | WM |
| **Reports (Manager)** | Order Processing tab | Order processing charts | WM |
| **Reports (Manager)** | Inventory tab | Inventory analytics & tables | WM |
| **Reports (Manager)** | Workforce tab | Staff productivity metrics | WM |
| **Reports (Admin)** | Warehouse Performance tab | Operational performance charts | WA |
| **Reports (Admin)** | Inventory Analytics tab | Stock & turnover analytics | WA |
| **Reports (Admin)** | Workforce tab | Team utilization & productivity | WA |

---

## 16. SLA & Compliance

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **SLA & Compliance** | Dashboard tab | Overall compliance % | WA |
| **SLA & Compliance** | Dashboard tab | Active violations count | WA |
| **SLA & Compliance** | Dashboard tab | Active SLA rules count | WA |
| **SLA & Compliance** | Dashboard tab | Average response time | WA |
| **SLA & Compliance** | Dashboard tab | 7-day compliance trend chart | WA |
| **SLA & Compliance** | Dashboard tab | Active escalations list | WA |
| **SLA & Compliance** | Dashboard tab | Escalation detail dialog | WA |
| **SLA & Compliance** | Dashboard tab | SLA rules status overview | WA |
| **SLA & Compliance** | SLA Rules tab | List all SLA rules | WA |
| **SLA & Compliance** | SLA Rules tab | Create / edit SLA rule | WA |
| **SLA & Compliance** | SLA Rules tab | Pause / activate / delete rule | WA |
| **SLA & Compliance** | SLA Rules tab | Confirm action dialogs | WA |

---

## 17. User Management

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **User Management** | Users tab | User list with search | WA |
| **User Management** | Users tab | Filter by role, active/inactive | WA |
| **User Management** | Users tab | Add user dialog | WA |
| **User Management** | Users tab | Edit user dialog | WA |
| **User Management** | Users tab | Delete / suspend user | WA |
| **User Management** | Users tab | Bulk select, bulk delete / suspend | WA |
| **User Management** | Users tab | View user permissions | WA |
| **User Management** | Roles tab | System roles list | WA |
| **User Management** | Roles tab | Custom roles list | WA |
| **User Management** | Roles tab | Create / edit custom role | WA |
| **User Management** | Roles tab | Permission matrix (inventory, orders, team, reports, quality, system, audit) | WA |
| **User Management** | Roles tab | Delete role confirmation | WA |

---

## 18. Get Help & Support

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Get Help** | Ticket list | Search tickets | All |
| **Get Help** | Ticket list | Filter by status, priority | All |
| **Get Help** | Ticket list | Sort (newest / oldest), pagination | All |
| **Get Help** | Create ticket | Subject, category, priority, description | All |
| **Get Help** | Create ticket | Related to (lead / merchant), entity selector | All |
| **Get Help** | Ticket Detail | View ticket info & conversation | All |
| **Get Help** | Ticket Detail | Update status / replies | All |
| **Support Flow** *(Top nav / sidebar)* | Quick support | Role-aware support dialog | All |

---

## 19. Settings

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Settings** | Profile tab | View profile fields | All |
| **Settings** | Profile tab | Edit profile *(editable for WA only)* | All / WA |
| **Settings** | Profile tab | Timezone selection | All |
| **Settings** | Security tab | Change password | All |
| **Settings** | Security tab | Show / hide password | All |
| **Settings** | Appearance tab | Theme / display preferences | All |
| **Settings** | Notifications *(in code)* | Order-stage notification rules | WA |
| **Settings** | Notifications *(in code)* | Recipients, email/SMS/push, quiet hours | WA |

---

## 20. Analytics Drill-Down Pages

| Module | Sub-Module | Sub-Sub-Module / Features | Roles |
|--------|------------|---------------------------|-------|
| **Quality Score Detail** | Overview | Personal / team / org quality score | All |
| **Quality Score Detail** | Metrics | Trends, targets, breakdown | All |
| **SLA Performance Detail** | Overview | SLA compliance & breaches | All |
| **Productivity Detail** | Overview | Tasks completed, efficiency | All |
| **Team Efficiency Detail** | Overview | Team throughput & bottlenecks | All |
| **Open Issues Detail** | List | Active exceptions & status | All |
| **Processing Rate Detail** | Charts | Orders/hour, throughput trends | All |
| **Daily Operations Detail** | Summary | Daily ops KPIs | All |
| **Staff Utilization Detail** | Team view | Per-employee utilization & productivity | WM, WA |
| **Order Fulfillment Detail** | Analytics | Fulfillment rate, failed orders | WA |

---

## 21. Components Not in Main Navigation *(built, not routed in App.tsx)*

| Module | Sub-Module | Notes |
|--------|------------|-------|
| Devices | Device list & management | Component exists |
| Dispatch | Dispatch & handover | Component exists |
| Picklists | Picklist management | Component exists |
| Audit Logs | System audit trail | Component exists |
| Merchant Uploads | Merchant data upload to POS | Component exists |
| Hardware Orders | Hardware-specific orders | Component exists |

---

*Generated from `src/App.tsx`, `Sidebar.tsx`, and page components. See also `docs/PAGE-ROLE-FUNCTIONALITY.md`.*
