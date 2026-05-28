# Module Hierarchy — Inventory, Suppliers, Reports, SLA, User Management, Get Help, Settings

**Roles:** WU = Warehouse User · WM = Warehouse Manager · WA = Warehouse Admin · All = all three roles

Format: **Module → Sub-Module → Sub-Sub-Module** (numbered features)

---

## 1. Inventory Module

**Route:** `inventory` · **Roles:** All

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Page title & role-based description | All |
| | | 2. Return to Supplier (initiate supplier return flow) | All |
| | | 3. Receive Inventory (navigate to page or open flow dialog) | All |
| | | 4. Import Inventory *(Manager & Admin only)* | WM, WA |
| | | 5. Add Item *(Manager & Admin only)* | WM, WA |
| **2** | **Search & Scan** | 1. Barcode / SKU scan input | All |
| | | 2. Search by item name, SKU, category | All |
| | | 3. Clear search | All |
| | | 4. Highlight matched row on scan | All |
| **3** | **Filters** | 1. Items (category) — multi-select popover | All |
| | | 2. Categories: POS Terminals, Receipt Printers, Barcode Scanners, Cash Drawers, Payment Devices, Accessories, Cables & Connectors | All |
| | | 3. Stock Status — multi-select popover | All |
| | | 4. Statuses: In Stock, Low Stock, Out of Stock, Overstocked, Reserved | All |
| | | 5. Location (Zone A/B/C) — multi-select popover | WM, WA |
| | | 6. Apply filter on each popover | All |
| **4** | **Inventory Table** | 1. Item Details column (name, SKU) | All |
| | | 2. Location column | All |
| | | 3. Status badge | All |
| | | 4. Total (in stock) quantity | All |
| | | 5. Reserved quantity | All |
| | | 6. Available quantity | All |
| | | 7. Damage (Out of Warranty) | All |
| | | 8. Damage (In Warranty) | All |
| | | 9. Reorder level *(Manager & Admin)* | WM, WA |
| | | 10. Row actions: Locate *(User)* / Edit, Adjust, View *(Manager & Admin)* | Role-based |
| | | 11. Pagination (Previous / Next, page count) | All |
| **5** | **Receive Inventory** *(sub-page: `receive-inventory`)* | See **1.5 Receive Inventory** below | All |
| **6** | **Modal / Dialog Flows** | 1. Search Items Flow | All |
| | | 2. Add Item Flow | WM, WA |
| | | 3. Edit Item Flow | WM, WA |
| | | 4. Manage Item Flow | WM, WA |
| | | 5. Item Details Flow | WM, WA |
| | | 6. Adjust Stock Flow | WM, WA |
| | | 7. Locate Item Flow | All |
| | | 8. Configure Inventory Flow | WM, WA |
| | | 9. Import Inventory Flow | WM, WA |
| | | 10. Export Inventory Flow | WM, WA |
| | | 11. Hardware Receiving Flow (in-dialog) | All |
| | | 12. Assign Count Flow (cycle count) | WM, WA |
| | | 13. Mark Obsolete / Damaged Flow | WM, WA |
| | | 14. Inventory Action Flow | WM, WA |
| | | 15. Filter flows (inventory, category, stock status, location) | All |
| **7** | **Supplier Return** *(full-page overlay)* | 1. Supplier Return Flow from inventory | All |

### 1.5 Receive Inventory *(child of Inventory)*

**Route:** `receive-inventory` · **Roles:** All

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Back navigation | All |
| | | 2. Progress indicator (% complete) | All |
| **2** | **Step 1 — Shipment Information** | 1. Supplier / PO details | All |
| | | 2. Expected delivery date | All |
| | | 3. Shipment notes | All |
| | | 4. Mark complete & go to Step 2 | All |
| **3** | **Step 2 — Scan Hardware Items** | 1. Scan serial / barcode | All |
| | | 2. Add line items (SKU, name, category) | All |
| | | 3. Received quantity & condition (new / refurbished / damaged) | All |
| | | 4. Serial numbers capture | All |
| | | 5. Photos & damage description | All |
| | | 6. Mark complete & go to Step 3 | All |
| **4** | **Step 3 — Categorize Items** | 1. Stock vs damaged allocation per item | All |
| | | 2. Stock quantity input | All |
| | | 3. Damaged quantity input | All |
| | | 4. Validation (total = received qty) | All |
| | | 5. Complete receiving | All |

---

## 2. Suppliers Module

**Route:** `supplier-management` · **Roles:** Warehouse Admin only

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Title “Supplier Management” | WA |
| | | 2. Subtitle — manage vendors | WA |
| | | 3. Add Supplier button | WA |
| **2** | **Search & Filters** | 1. Search by name, code, email | WA |
| | | 2. Status filter: All / Active / Inactive | WA |
| | | 3. Debounced search (API) | WA |
| **3** | **Suppliers Table** | 1. Code column | WA |
| | | 2. Company name & city/state/country | WA |
| | | 3. Contact name | WA |
| | | 4. Email | WA |
| | | 5. Phone | WA |
| | | 6. Active / Inactive badge | WA |
| | | 7. Row actions menu: View, Edit, Delete | WA |
| | | 8. Loading & empty states | WA |
| | | 9. Error state with Retry | WA |
| | | 10. Pagination | WA |
| **4** | **Create Supplier** | 1. Basic Information: Supplier Code, Company Name | WA |
| | | 2. Contact Name, Email, Phone, Website | WA |
| | | 3. Address: Street, City, State, Postal Code, Country | WA |
| | | 4. Submit create (API) | WA |
| **5** | **Edit Supplier** | 1. Pre-filled form from selected supplier | WA |
| | | 2. Update supplier (API) | WA |
| **6** | **View Supplier** | 1. Read-only supplier details dialog | WA |
| | | 2. Company, contact, address display | WA |
| **7** | **Delete Supplier** | 1. Delete confirmation dialog | WA |
| | | 2. Confirm delete (API) | WA |

---

## 3. Reports & Analytics Module

**Route:** `reports` · **Roles:** Warehouse Manager, Warehouse Admin

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Title “Reports & Analytics” | WM, WA |
| | | 2. Role-based subtitle (operational vs strategic) | WM, WA |
| | | 3. Date range selector: Last 24h / 7 days / 30 days / 3 months | WM, WA |
| **2** | **Global Controls** | 1. Auto-refresh data (30s interval) | WM, WA |
| | | 2. Export data (CSV toast) | WM, WA |
| | | 3. API: Staff productivity, SLA performance, scheduled reports | WM, WA |

### 3.1 Warehouse Manager — Tabs

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Tab: Order Processing** | 1. SLA / order KPI metric cards (4 cards, date-range aware) | WM |
| | | 2. Order Processing chart (Shipped, In Progress, To-Do, Cancelled, Blocked) | WM |
| | | 3. Hourly / daily / weekly / monthly chart labels by date range | WM |
| **2** | **Tab: Inventory** | 1. Inventory metrics grid (5 KPI cards) | WM |
| | | 2. Inventory by Category table (units, cost, stock status) | WM |
| | | 3. Top Performing Items list | WM |
| | | 4. Recent Activity feed (stock adjust, receive, alerts) | WM |
| **3** | **Tab: Workforce** | 1. Total Staff card | WM |
| | | 2. Attendance Rate card (date-range aware) | WM |
| | | 3. Pending Leave Requests card | WM |
| | | 4. Overtime Hours card | WM |
| | | 5. Leave Request chart (Applied / Approved / Rejected) | WM |
| | | 6. Staff productivity data tables | WM |

### 3.2 Warehouse Admin — Tabs

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Tab: Warehouse Performance** | 1. SLA / order KPI metric cards | WA |
| | | 2. Order Processing composed chart | WA |
| **2** | **Tab: Inventory Analytics** | 1. Inventory analytics KPI cards | WA |
| | | 2. Inventory Trends & Stock Levels chart | WA |
| | | 3. Inventory Breakdown by Category table | WA |
| | | 4. Cost insights metrics (operating cost, cost per order, labor, storage) | WA |
| | | 5. Budget summary (spend, YTD, over/under budget) | WA |
| **3** | **Tab: Workforce** | 1. HRMS summary cards (staff, attendance, leaves, overtime) | WA |
| | | 2. Leave request analytics chart | WA |
| | | 3. Workforce productivity tables | WA |

---

## 4. SLA & Compliance Module

**Route:** `sla-compliance` · **Roles:** Warehouse Admin only

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Title “SLA & Compliance Management” | WA |
| | | 2. Admin-only label | WA |
| | | 3. Access denied screen for non-admin roles | Non-WA |
| **2** | **Tab: Dashboard** | 1. Overall Compliance % KPI | WA |
| | | 2. Active Violations count KPI | WA |
| | | 3. Active SLA Rules KPI (e.g. 4 of 5, paused count) | WA |
| | | 4. Avg Response Time KPI | WA |
| | | 5. 7-Day Compliance Trend area chart | WA |
| | | 6. Active Escalations list (open items) | WA |
| | | 7. Escalation click → detail dialog | WA |
| | | 8. Resolved escalation sample in list | WA |
| | | 9. SLA Rules Status overview (Order Picking, Packing, Dispatch, Delivery, Returns) | WA |
| | | 10. Rule status badges: Active / Paused | WA |
| **3** | **Tab: SLA Rules** | 1. Search SLA rules | WA |
| | | 2. Create SLA Rule button | WA |
| | | 3. Rules table: Name, Compliance %, Escalation L1/L2/L3, Status | WA |
| | | 4. Edit rule | WA |
| | | 5. Pause / Activate rule | WA |
| | | 6. Empty state when no matches | WA |
| **4** | **SLA Configuration Flow** | 1. Create / edit SLA rule dialog | WA |
| | | 2. Rule parameters & thresholds | WA |
| **5** | **Confirm Action Dialog** | 1. Confirm pause / activate / delete | WA |
| **6** | **Escalation Details Dialog** | 1. Escalation level indicator (L1/L2/L3) | WA |
| | | 2. Order information (order ID, priority) | WA |
| | | 3. Escalated to, timestamp, description | WA |
| | | 4. Resolution actions | WA |

---

## 5. User Management Module

**Route:** `user-management` · **Roles:** Warehouse Admin only

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Title “User Management” | WA |
| | | 2. Add User button | WA |
| **2** | **Stats Overview** | 1. Total Users | WA |
| | | 2. Active Users | WA |
| | | 3. Inactive Users | WA |
| | | 4. Administrators count | WA |
| **3** | **Tab: Users** | 1. Search by name, email, employee ID | WA |
| | | 2. Filter by role (system + custom roles) | WA |
| | | 3. Active / Inactive toggle | WA |
| | | 4. Users table: Employee ID, Name, Email, Role, Status, Last Login | WA |
| | | 5. Row actions: Edit, View permissions, Suspend, Delete | WA |
| | | 6. Bulk select users | WA |
| | | 7. Bulk deactivate / activate | WA |
| | | 8. Bulk delete | WA |
| | | 9. Pagination | WA |
| **4** | **Create / Edit User Dialog** | 1. Basic Information: First name, Last name | WA |
| | | 2. Email, Employee ID, Phone | WA |
| | | 3. Role assignment (fulfillment-staff / warehouse-manager / super-admin / custom) | WA |
| | | 4. Status (active / inactive) | WA |
| | | 5. Temporary password & require password change | WA |
| | | 6. Save user | WA |
| **5** | **Suspend User Dialog** | 1. Confirm suspend single user | WA |
| **6** | **Delete User Dialog** | 1. Confirm delete single user | WA |
| **7** | **Bulk Suspend / Delete Dialogs** | 1. Confirm bulk deactivate or delete | WA |
| **8** | **View Permissions Dialog** | 1. View user permission list | WA |
| **9** | **Tab: Roles** | 1. System roles cards (Warehouse User, Manager, Admin) | WA |
| | | 2. View system role permissions | WA |
| | | 3. Edit system role permissions dialog | WA |
| | | 4. Custom roles grid | WA |
| | | 5. Create custom role | WA |
| | | 6. Edit custom role | WA |
| | | 7. View role permissions | WA |
| | | 8. Delete custom role | WA |
| | | 9. Empty state — “Create Your First Role” | WA |
| **10** | **Create / Edit Role Dialog** | 1. Role name, description, color | WA |
| | | 2. Permissions: Inventory, Orders, Team, Reports | WA |
| | | 3. Quality access, System config, Audit access toggles | WA |
| | | 4. Save role | WA |

---

## 6. Get Help Module

**Route:** `get-help` · **Roles:** All

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Title “Get Help” | All |
| | | 2. Subtitle — submit and track support tickets | All |
| | | 3. Create Ticket button | All |
| **2** | **Ticket List** | 1. Search tickets, subject, merchant | All |
| | | 2. Status filter: All / Open / In Progress / Resolved | All |
| | | 3. Priority filter: All / Low / Medium / High | All |
| | | 4. Sort: Newest / Oldest first | All |
| | | 5. Table columns: Ticket #, Subject, Merchant, Status, Priority, Date, Assigned To | All |
| | | 6. View ticket (row action) | All |
| | | 7. Status & priority badges | All |
| | | 8. Pagination | All |
| **3** | **Create Ticket Dialog** | 1. Subject | All |
| | | 2. Category (select) | All |
| | | 3. Priority | All |
| | | 4. Related to: Lead / Merchant / Other | All |
| | | 5. Entity selector (lead or merchant list) | All |
| | | 6. Description (textarea) | All |
| | | 7. Attachments (file upload) | All |
| | | 8. Assigned To (auto-assign or team) | All |
| | | 9. Submit ticket | All |
| **4** | **Ticket Detail** *(sub-view)* | 1. Back to ticket list | All |
| | | 2. Ticket info accordion (ID, merchant, status, priority, category) | All |
| | | 3. Conversation / chat messages | All |
| | | 4. Send new message | All |
| | | 5. Activity log accordion | All |
| | | 6. Attachments accordion & download | All |

---

## 7. Settings Module

**Route:** `settings` · **Roles:** All

| # | Sub-Module | Sub-Sub-Module / Features | Roles |
|---|------------|---------------------------|-------|
| **1** | **Page Header** | 1. Title “Settings” | All |
| | | 2. Subtitle — system preferences | All |
| | | 3. Save Changes button *(Profile tab for Admin, Security, Appearance)* | All |
| **2** | **Tab: Profile** | 1. View profile information | All |
| | | 2. Edit First Name *(Admin only)* | WA |
| | | 3. Edit Last Name *(Admin only)* | WA |
| | | 4. Edit Email *(Admin only)* | WA |
| | | 5. Edit Phone *(Admin only)* | WA |
| | | 6. Timezone selection *(Admin only)* | WA |
| | | 7. Read-only notice for non-admin (“Contact administrator”) | WU, WM |
| **3** | **Tab: Security** | 1. Change Password card | All |
| | | 2. Current password (show/hide) | All |
| | | 3. New password | All |
| | | 4. Confirm new password | All |
| | | 5. Update Password button | All |
| | | 6. Two-Factor Authentication card | All |
| | | 7. SMS Authentication toggle | All |
| **4** | **Tab: Appearance** | 1. Theme Preferences card | All |
| | | 2. Theme select: Light / Dark / System | All |
| **5** | **Notifications** *(logic in code)* | 1. Order-stage notification rules (received, packed, ready to ship, shipped, delivered) | WA |
| | | 2. Delivery methods: Email, SMS, Push | WA |
| | | 3. Recipients: Merchant, Sales Admin, Warehouse Admin, Manager, Staff | WA |
| | | 4. Quiet hours, batch notifications, digest emails | WA |

---

## Quick reference — Sidebar access

| Module | WU | WM | WA |
|--------|:--:|:--:|:--:|
| Inventory | ✓ | ✓ | ✓ |
| Suppliers | — | — | ✓ |
| Reports & Analytics | — | ✓ | ✓ |
| SLA & Compliance | — | — | ✓ |
| User Management | — | — | ✓ |
| Get Help | ✓ | ✓ | ✓ |
| Settings | ✓ | ✓ | ✓ |

---

*Source: `InventoryPage.tsx`, `ReceiveInventoryPage.tsx`, `SupplierManagementPage.tsx`, `ReportsPage.tsx`, `SLACompliancePage.tsx`, `UserManagementPage.tsx`, `GetHelpPage.tsx`, `TicketDetailPage.tsx`, `SettingsPage.tsx`*
