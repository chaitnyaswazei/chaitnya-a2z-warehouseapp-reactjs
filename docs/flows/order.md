# Order Flows Documentation

**A2Z POS Warehouse Management Application**
**Version:** 1.0.0
**Last Updated:** January 2025

---

## Table of Contents

1. [Overview](#overview)
2. [Flow Architecture](#flow-architecture)
3. [Order Flow Components](#order-flow-components)
   - [CancellationProcessFlow](#cancellationprocessflow)
   - [CancelOrderFlow](#cancelorderflow)
   - [CreateCancelOrderModal](#createcancelordermodal)
   - [CreateNewOrderFlow](#createneworderflow)
   - [OrderApprovalFlow](#orderapprovalflow)
   - [OrderConfigurationFlow](#orderconfigurationflow)
   - [OrderPackingFlow](#orderpackingflow)
   - [OrderPickingFlow](#orderpickingflow)
   - [OrderPipelineFlow](#orderpipelineflow)
   - [OrderReportingFlow](#orderreportingflow)
   - [OrderTrackingFlow](#ordertrackingflow)
   - [OrderValidationFlow](#ordervalidationflow)
   - [OrderValidationManagerFlow](#ordervalidationmanagerflow)
   - [ReplacementOrderFlow](#replacementorderflow)
   - [ShipOrderFlow](#shiporderflow)
   - [ViewOrdersFlow](#viewordersflow)
4. [Order Lifecycle](#order-lifecycle)
5. [State Management Patterns](#state-management-patterns)
6. [Integration Points](#integration-points)
7. [Domain Summary](#domain-summary)

---

## Overview

The Order domain encompasses all workflows related to order management in the A2Z POS Warehouse Management Application. This includes order creation, validation, processing (picking, packing, shipping), cancellation, replacement, tracking, and reporting. The system supports multiple user roles (Super Admin, Warehouse Manager, Fulfillment Staff) with role-based access control throughout all flows.

**Key Capabilities:**
- Complete order lifecycle management from creation to delivery
- Multi-stage validation and approval workflows
- Real-time order tracking and pipeline visualization
- Cancellation and replacement order handling with intelligent routing
- Comprehensive reporting and analytics
- Role-based access control and permissions
- Integration with inventory, shipping, and notification systems

---

## Flow Architecture

All order flows follow consistent architectural patterns:

### Common Technical Stack
- **Framework:** React with TypeScript
- **State Management:** React Hooks (useState, useEffect)
- **UI Components:** shadcn/ui component library
- **Styling:** CSS variables with dark mode support
- **Notifications:** Sonner toast library
- **Icons:** Lucide React

### Design Patterns
1. **Multi-step Wizard Pattern:** Complex flows are broken into sequential steps with progress indicators
2. **Modal/Dialog Pattern:** Most flows are presented in overlay dialogs for focused user experience
3. **Role-Based Rendering:** Components adapt UI based on currentRole prop
4. **Optimistic UI Updates:** Immediate feedback with background API calls
5. **Progressive Disclosure:** Show complexity only when needed

---

## Order Flow Components

### CancellationProcessFlow

**Purpose:** Handles the physical process of retrieving, unpacking, and returning cancelled order items back to inventory.

**Location:** `src/components/flows/order/CancellationProcessFlow.tsx`

**Props:**
```typescript
interface CancellationProcessFlowProps {
  cancellationOrder: CancellationOrder | null;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}

interface CancellationOrder {
  id: string;
  merchantName: string;
  status?: string;
  items?: number;
}
```

**User Interactions:**
- **Step 1: Item Retrieval**
  - Select warehouse zone starting point
  - Scan or manually adjust quantity for each item retrieved
  - Track retrieval progress with visual progress bar
  - Add retrieval notes for issues or special observations

- **Step 2: Unpacking**
  - Verify item condition with checklist (undamaged, packaging intact, accessories present)
  - Document any damages or missing components
  - Add item-specific notes
  - Complete unpacking summary

- **Step 3: Inventory Update**
  - Select inventory action for each item (restock, hold for review, mark damaged, report missing)
  - Review cancellation summary statistics
  - Add final completion notes
  - Execute inventory update and complete process

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(0);
const [completedSteps, setCompletedSteps] = useState<number[]>([]);
const [notes, setNotes] = useState("");
const [retrievalLocation, setRetrievalLocation] = useState("");
const [itemsFound, setItemsFound] = useState<Record<string, number>>({});
const [inventoryUpdates, setInventoryUpdates] = useState<Record<string, InventoryUpdate>>({});
```

**Related Flows:**
- CancelOrderFlow (initiates cancellation)
- CreateCancelOrderModal (creates cancellation request)
- ViewOrdersFlow (cancellation entry point)

---

### CancelOrderFlow

**Purpose:** Intelligent cancellation routing system that determines appropriate cancellation workflow based on order status (before pick, after pick, after ship).

**Location:** `src/components/flows/order/CancelOrderFlow.tsx`

**Props:**
```typescript
interface CancelOrderFlowProps {
  order: Order;
  cancellationReason: string;
  onComplete: (stage: CancellationStage, data: CancellationResult) => void;
  onCancel: () => void;
}

type CancellationStage = "before-pick" | "after-pick" | "after-ship";
```

**User Interactions:**

**Flow 1: Immediate Cancellation (Before Pick&Pack)**
- Review order status transition
- Confirm immediate cancellation
- Email notification sent automatically
- No inventory changes required

**Flow 2: Unpack Workflow (After Pick&Pack)**
- View multi-step unpacking progress
- Automatic status transitions: Cancellation Requested → Unpacking → Unpacked → Cancelled
- Email notifications at each stage
- Items returned to inventory automatically

**Flow 3: Return Flow (After Shipping)**
- Generate return order ID
- Create return shipping label
- Link return to original order
- Merchant receives return instructions
- Track return progress in separate flow

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(0);
const [unpackingProgress, setUnpackingProgress] = useState(0);
const [isProcessing, setIsProcessing] = useState(false);
```

**Key Functions:**
- `getOrderCancellationStage(status: string): CancellationStage` - Determines which cancellation flow to use
- `sendCancellationEmail()` - Sends stage-appropriate notifications
- `generateReturnOrderId()` - Creates unique return order identifiers
- `updateInventoryFromCancellation()` - Returns items to available stock

**Related Flows:**
- CreateCancelOrderModal (parent component)
- CancellationProcessFlow (extended processing for after-pick)
- ViewOrdersFlow (entry point)

---

### CreateCancelOrderModal

**Purpose:** Entry point for order cancellation that collects cancellation reason and email preferences before routing to appropriate cancellation flow.

**Location:** `src/components/flows/order/CreateCancelOrderModal.tsx`

**Props:**
```typescript
interface CreateCancelOrderModalProps {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCancellationComplete?: (stage: CancellationStage, data: CancellationResult) => void;
}
```

**User Interactions:**
- View order details and cancellation stage indicator
- Select cancellation reason from predefined list:
  - Merchant requested cancellation
  - Out of stock - unable to fulfill
  - Incorrect address - undeliverable
  - Duplicate order
  - Pricing error
  - Payment issue
  - Product discontinued
  - And 5 more options
- Optional: Enable email label delivery with email validation
- Auto-generated cancellation label (format: CNL-YYYY-#####)
- Proceed to appropriate cancellation flow based on order status

**State Management:**
```typescript
const [cancellationReason, setCancellationReason] = useState<string>("");
const [emailLabel, setEmailLabel] = useState<boolean>(false);
const [email, setEmail] = useState<string>("");
const [emailError, setEmailError] = useState<string>("");
const [showFlow, setShowFlow] = useState<boolean>(false);
```

**Related Flows:**
- CancelOrderFlow (child component - shows after form submission)
- ViewOrdersFlow (parent component)

---

### CreateNewOrderFlow

**Purpose:** Multi-step wizard for creating new warehouse orders with merchant information, product selection, and order configuration.

**Location:** `src/components/flows/order/CreateNewOrderFlow.tsx`

**Props:**
```typescript
interface CreateNewOrderFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

**User Interactions:**

**Step 1: Merchant Info (Information Gathering)**
- Enter merchant ID and business name
- Add contact person details
- Input email and phone number
- Provide complete shipping address

**Step 2: Add Products (Product Selection)**
- Search products by name or SKU
- View product catalog with categories
- Add items to order with quantity adjustment (+/- buttons)
- See selected items with quantities in separate section
- Remove items if needed

**Step 3: Review & Settings (Order Configuration)**
- Set priority level (Low, Medium, High, Critical)
- Choose requested delivery date
- Add special handling instructions
- Review order summary (merchant, contact, item count, priority)

**Step 4: Creating (Progress Display)**
- Animated progress bar
- Status messages during creation
- Validation steps visualization

**Step 5: Complete (Confirmation)**
- Display generated order ID
- Show order summary card
- Options: View Order Details or Create Another Order

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(1);
const [orderData, setOrderData] = useState({
  merchantId: "",
  merchantName: "",
  contactPerson: "",
  contactEmail: "",
  contactPhone: "",
  shippingAddress: "",
  priority: "medium",
  requestedDelivery: "",
  specialInstructions: "",
  items: [] as OrderItem[]
});
const [isCreating, setIsCreating] = useState(false);
const [creationProgress, setCreationProgress] = useState(0);
```

**Related Flows:**
- ViewOrdersFlow (navigation entry point)
- OrderValidationFlow (next step after creation)

---

### OrderApprovalFlow

**Purpose:** Placeholder flow for order approval interface (to be implemented).

**Location:** `src/components/flows/order/OrderApprovalFlow.tsx`

**Props:**
```typescript
interface OrderApprovalFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: UserRole;
}
```

**Current Status:** Minimal implementation - displays placeholder message. Future implementation will include:
- Order approval workflow
- Manager review and authorization
- Approval conditions and notes
- Integration with OrderValidationManagerFlow

**Related Flows:**
- OrderValidationManagerFlow (approval decision component)
- ViewOrdersFlow (entry point)

---

### OrderConfigurationFlow

**Purpose:** System-wide configuration interface for warehouse operations, workflow settings, notifications, integrations, and SLA targets.

**Location:** `src/components/flows/order/OrderConfigurationFlow.tsx`

**Props:**
```typescript
interface OrderConfigurationFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
}
```

**User Interactions:**

**Tab 1: Warehouse Configuration**
- Manage active warehouse zones (Zone A, B, C, D)
- Configure picking method (Wave, Batch, Zone, Cluster)
- Set number of packing stations
- Define max orders per picker
- Enable/disable auto-assignment
- Select priority rules (SLA-based, value-based, merchant tier, FIFO, shipping date)

**Tab 2: Workflow Settings**
- Toggle auto-validation for simple orders
- Require manager approval
- Set merchant approval threshold for substitutions
- Enable packing quality checks
- Configure real-time tracking
- Enable SLA monitoring

**Tab 3: Notifications**
- Configure notification triggers:
  - Order Received
  - Picking Started
  - Packing Complete
  - Shipping Ready
  - Delays
  - Exceptions
- Set up escalation rules and conditions

**Tab 4: Integration**
- Enable inventory synchronization
- Configure merchant notifications
- Activate carrier integration
- Set up accounting sync
- Enable advanced analytics

**Tab 5: SLA Configuration**
- Set time targets for each stage:
  - Picking Time (minutes)
  - Packing Time (minutes)
  - Shipping Preparation (minutes)
  - Total Fulfillment (minutes)
- Define escalation threshold percentage
- View current performance metrics

**State Management:**
```typescript
const [activeTab, setActiveTab] = useState("warehouse");
const [configurations, setConfigurations] = useState({
  warehouse: { zones, pickingMethod, packingStations, maxOrdersPerPicker, autoAssignment, priorityRules },
  workflow: { autoValidation, managerApprovalRequired, merchantApprovalThreshold, packingQualityChecks, trackingEnabled, slaMonitoring },
  notifications: { orderReceived, pickingStarted, packingComplete, shippingReady, delays, exceptions },
  integration: { inventorySync, merchantNotifications, carrierIntegration, accountingSync, analyticsEnabled },
  sla: { pickingTime, packingTime, shippingTime, totalFulfillment, escalationThreshold }
});
```

**Related Flows:**
- All order flows (affected by configuration settings)
- OrderReportingFlow (analytics settings)

---

### OrderPackingFlow

**Purpose:** Comprehensive packing workflow with item verification, package selection, quality control, and shipping label generation.

**Location:** `src/components/flows/order/OrderPackingFlow.tsx`

**Props:**
```typescript
interface OrderPackingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: UserRole;
}
```

**User Interactions:**

**Step 1: Verify Items**
- View picked items list with quantities and weights
- Verify each item with checkboxes
- See fragile item indicators
- Review package requirements (weight, fragile count, special handling, insurance)

**Step 2: Package Selection**
- Choose package type:
  - Small Box (30x20x15cm, max 11 lb)
  - Medium Box (40x30x20cm, max 22 lb)
  - Large Box (50x40x30cm, max 44 lb)
  - Fragile Package (Bubble Wrap, max 33 lb)
  - Custom Packaging
- Enter actual package weight
- Add optional packing notes
- View packing instructions:
  - Use bubble wrap for fragile items
  - Include packing slip in transparent pouch
  - Seal package securely with tape
  - Attach shipping label to top surface

**Step 3: Quality Control**
- Complete quality checklist:
  - All items verified against order
  - Packaging is secure and intact
  - Shipping label is correct and readable
  - All required documents included
- Scan or enter shipping label barcode
- Print label and capture photo proof
- Report issues if needed (packaging damage, missing documents)

**Step 4: Ready to Ship**
- Review packing summary (package type, weight, item count, quality check status)
- View generated tracking number
- Options: View Package details or Mark Ready for Pickup

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(1);
const [selectedPackageType, setSelectedPackageType] = useState("");
const [packageWeight, setPackageWeight] = useState("");
const [qualityCheckPassed, setQualityCheckPassed] = useState(false);
const [shippingLabel, setShippingLabel] = useState("");
const [packingNotes, setPackingNotes] = useState("");
const [packingStartTime] = useState(new Date());
const [qualityChecks, setQualityChecks] = useState({
  itemsVerified: false,
  packagingIntact: false,
  labelsCorrect: false,
  documentsIncluded: false,
  weightsAccurate: false,
  barcodeScanned: false
});
```

**Related Flows:**
- OrderPickingFlow (previous stage)
- ShipOrderFlow (next stage)
- ViewOrdersFlow (navigation)

---

### OrderPickingFlow

**Purpose:** Interactive picking workflow with barcode scanning, quantity tracking, issue reporting, and navigation between items.

**Location:** `src/components/flows/order/OrderPickingFlow.tsx`

**Props:**
```typescript
interface OrderPickingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: UserRole;
}
```

**User Interactions:**

**Step 1: Review Order**
- View order summary (merchant, due date, priority, total items)
- See complete items list with:
  - SKU and item name
  - Required quantity
  - Warehouse location
  - Visual item placeholder

**Step 2: Pick Items (Main Workflow)**
- **Current Item Card** shows:
  - Item location with map pin icon
  - Item image and details
  - Required vs picked vs remaining quantities
  - Progress bar for current item

- **Scanning Interface:**
  - Scan or manually enter barcode
  - Expected barcode displayed for reference
  - Camera scan button
  - Auto-fill button (for testing)
  - Confirmation feedback on successful scan

- **Quantity Control:**
  - Manual adjustment with +/- buttons
  - Current quantity display
  - Cannot exceed required quantity

- **Issue Reporting:**
  - Report Damaged Items
  - Report Missing Items
  - Request Substitution

- **Navigation:**
  - Previous Item button
  - Next Item button
  - Auto-advance to next item when current item complete
  - Jump to any item directly

**Step 3: Complete**
- View picking summary for all items
- See completion status for each item (picked quantity / required quantity)
- Send to Packing button

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(1);
const [scannedCode, setScannedCode] = useState("");
const [pickedItems, setPickedItems] = useState<PickedItem[]>([]);
const [currentItem, setCurrentItem] = useState(0);
const [showSubstitution, setShowSubstitution] = useState(false);
const [showDamageReport, setShowDamageReport] = useState(false);
const [pickingStartTime] = useState(new Date());
```

**Related Flows:**
- OrderValidationFlow (previous stage)
- OrderPackingFlow (next stage)
- ViewOrdersFlow (navigation)

---

### OrderPipelineFlow

**Purpose:** Visual pipeline management dashboard showing real-time order status across all processing stages with detailed tracking and analytics.

**Location:** `src/components/flows/order/OrderPipelineFlow.tsx`

**Props:**
```typescript
interface OrderPipelineFlowProps {
  onClose: () => void;
  onBack: () => void;
  currentRole: UserRole;
}
```

**User Interactions:**

**Overview Tab:**
- **Pipeline Statistics Cards:**
  - Active Orders count
  - Delayed Orders (requires attention)
  - Average Completion Time
  - On-Time Delivery Rate

- **Pipeline Visualization:**
  - Status breakdown across stages:
    - Pending
    - Picking
    - Packing
    - Quality Check
    - Ready to Ship
    - Shipped
  - Visual count display for each stage

**Active Orders Tab:**
- **Search & Filters:**
  - Search by order number or merchant name
  - Filter by status (all, pending, picking, packing, quality_check, ready_to_ship, delayed)
  - Filter by priority (all, low, medium, high, urgent)
  - Results count badge

- **Order Cards:** Each order displays:
  - Merchant initials badge (color-coded)
  - Merchant name and priority badge
  - Order number, item count, order value
  - Location (warehouse zone)
  - Assigned staff member
  - Estimated completion time
  - Status badge with icon
  - Progress bar showing completion percentage
  - Current stage description
  - Active alerts (if any)
  - Quick view button

**Order Detail View:**
- **Header Actions:**
  - Pause Order
  - Reassign to another team member
  - Resume button

- **Order Information Card:**
  - Merchant details
  - Priority and status badges
  - Current location and assigned staff
  - Estimated completion time

- **Progress Timeline:**
  - Visual timeline of order stages:
    - Order Received (timestamp)
    - Picking Started (timestamp)
    - Items Collected (timestamp)
    - Quality Check (timestamp)
    - Ready to Ship (timestamp)
  - Status indicators (completed/in-progress/pending)
  - Overall progress percentage

- **Active Alerts Section:**
  - Lists critical issues and warnings
  - Resolve button for each alert

**State Management:**
```typescript
const [selectedTab, setSelectedTab] = useState("active");
const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
const [filterStatus, setFilterStatus] = useState<string>("all");
const [filterPriority, setFilterPriority] = useState<string>("all");
const [searchTerm, setSearchTerm] = useState("");
```

**Related Flows:**
- ViewOrdersFlow (alternative order management view)
- All processing flows (picking, packing, shipping)

---

### OrderReportingFlow

**Purpose:** Role-based reporting and analytics interface that adapts based on user role (Super Admin: reports, Manager: order creation, Staff: task management).

**Location:** `src/components/flows/order/OrderReportingFlow.tsx`

**Props:**
```typescript
interface OrderReportingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
}
```

**User Interactions:**

**Super Admin Experience:**

**Tab 1: Generate Report**
- **Report Type Selection:**
  - Performance Report (SLA compliance, fulfillment times, efficiency)
  - Operational Report (order volumes, processing stages, workflow)
  - Quality Report (error rates, damage reports, merchant satisfaction)
  - Financial Report (order values, costs, profit margins)
  - Team Performance (individual/team productivity, training needs)

- **Report Configuration:**
  - Date range selection (today, yesterday, last 7 days, last 30 days, last quarter, custom)
  - Output format (PDF, Excel, CSV, JSON)
  - Custom filters (priority, status, merchant, order value range)
  - Metrics selection (checkboxes for specific metrics by category)

- **Delivery Options:**
  - Email recipients (comma-separated)
  - Schedule report (daily, weekly, monthly)
  - Send now or schedule

**Tab 2: Saved Reports**
- List of configured report templates
- Each template shows:
  - Report name and type
  - Schedule frequency
  - Last generated date
  - Recipients count
- Actions: Download, Preview, Send Now, Edit

**Tab 3: Analytics Dashboard**
- KPI cards (Total Orders, Avg Fulfillment, SLA Compliance, Error Rate)
- Order volume trend chart
- Performance by stage breakdown

**Tab 4: System Settings**
- Alert configuration
- User management links

**Warehouse Manager Experience:**

**Tab 1: Create Order**
- Quick start templates (Urgent, Bulk, Custom)
- Order type selection with estimated times
- Merchant information form
- Order details (delivery date, status, special instructions)
- Recent orders reference list

**Tab 2: Manage Orders**
- Order management tools placeholder
- View All Orders button

**Tab 3: Team Reports**
- Same analytics dashboard as Super Admin

**Fulfillment Staff Experience:**

**Tab 1: New Task**
- Personal dashboard showing active tasks
- Quick task templates (6 categories):
  - Order Picking
  - Order Packing
  - Inventory Count
  - Quality Check
  - Equipment Check
  - Training Task
- Task details form (title, description, priority, due date, estimated time)

**Tab 2: My Tasks**
- Active tasks list placeholder
- View My Tasks button

**Tab 3: Performance**
- Personal performance metrics:
  - Tasks This Week
  - Efficiency Rate
  - Average Task Time
  - Top Performer badge
- Weekly performance goal progress bar

**State Management:**
```typescript
const [activeTab, setActiveTab] = useState(() => {
  // Default tab based on role
  switch (currentRole) {
    case "super-admin": return "generate";
    case "warehouse-manager": return "create-order";
    case "fulfillment-staff": return "new-task";
    default: return "generate";
  }
});
const [reportType, setReportType] = useState("");
const [dateRange, setDateRange] = useState("last-week");
const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
const [customFilters, setCustomFilters] = useState({...});
const [reportFormat, setReportFormat] = useState("pdf");
const [emailRecipients, setEmailRecipients] = useState("");
const [scheduleEnabled, setScheduleEnabled] = useState(false);
```

**Related Flows:**
- OrderConfigurationFlow (system settings)
- ViewOrdersFlow (order management)
- CreateNewOrderFlow (order creation alternative)

---

### OrderTrackingFlow

**Purpose:** Simple tracking interface displaying order journey from warehouse to delivery with timeline visualization.

**Location:** `src/components/flows/order/OrderTrackingFlow.tsx`

**Props:**
```typescript
interface OrderTrackingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: UserRole;
}
```

**User Interactions:**
- View tracking timeline with events:
  - Order Shipped (time, "Warehouse")
  - In Transit (time, "Distribution Center")
  - Out for Delivery (time, "Local Facility")
  - Delivered (expected time, "Merchant Address")
- Each event shows:
  - Status icon (different for each stage)
  - Status name
  - Location description
  - Timestamp or "Expected"
- Visual indicators show completed vs pending stages (green vs gray)

**State Management:** No local state - purely presentational component using order prop

**Related Flows:**
- ViewOrdersFlow (accessed from order details)
- ShipOrderFlow (creates tracking information)

---

### OrderValidationFlow

**Purpose:** Comprehensive 4-step order validation workflow for initial order review, stock verification, financial checks, and approval decisions.

**Location:** `src/components/flows/order/OrderValidationFlow.tsx`

**Props:**
```typescript
interface OrderValidationFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: OrderData;
  currentRole: UserRole;
}
```

**User Interactions:**

**Step 1: Review Details**
- **Order Information Card:**
  - Order ID, date, priority badge, order value

- **Merchant Information Card:**
  - Merchant name and type
  - Contact email and phone
  - Complete shipping address

- **Order Items & Availability Card:**
  - Each item shows:
    - Name, SKU, stock status badge
    - Quantity required vs available
    - Unit price and total
  - Stock status: Available (green), Partial (yellow), Out of Stock (red)

- **Financial Information Card:**
  - Subtotal, tax, shipping, total
  - Payment method and status badge

**Step 2: Validation Checks**
- **Validation Checklist:** (checkboxes)
  - Merchant information verified (contact details, address, credentials)
  - All items available in stock (sufficient inventory)
  - Delivery address validated (format and delivery area)
  - Payment method verified (credit check, authorization)
  - Special requirements reviewed (delivery instructions, packaging, timelines)

- **Success Indicator:** Green alert when all checks complete

- **Risk Assessment:** Three cards showing:
  - Credit Risk: Low
  - Delivery Risk: Normal
  - Order Value: Medium

**Step 3: Approval Decision**
- **Decision Selection:**
  - Approve Order
  - Approve with Conditions
  - Reject Order
  - Place on Hold

- **Approval Notes:** Text area for conditions or reasons

- **Order Configuration** (if approved):
  - Priority Level (Urgent, High, Medium, Low)
  - Due Date (datetime picker)

- **Staff Assignment:**
  - Select from available pickers
  - Shows: name, role, availability status, efficiency percentage

**Step 4: Complete**
- Success/failure icon (green checkmark or red X)
- Result message based on decision
- **Validation Summary Card:**
  - Order ID
  - Decision
  - Priority
  - Assigned staff member
  - Notes (if provided)
- Action buttons: View Order, Start Processing (or Send Notification if rejected)

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(1);
const [validationChecks, setValidationChecks] = useState({
  merchantInfo: false,
  itemsAvailable: false,
  addressValid: false,
  paymentConfirmed: false,
  specialRequirements: false
});
const [approvalDecision, setApprovalDecision] = useState("");
const [approvalNotes, setApprovalNotes] = useState("");
const [assignedStaff, setAssignedStaff] = useState("");
const [priority, setPriority] = useState(order?.priority || "medium");
const [dueDate, setDueDate] = useState("");
```

**Related Flows:**
- CreateNewOrderFlow (previous step)
- OrderValidationManagerFlow (enhanced manager validation)
- OrderPickingFlow (next step after approval)

---

### OrderValidationManagerFlow

**Purpose:** Enhanced multi-stage validation workflow for warehouse managers with payment verification, stock management, substitution approval, compliance checks, and final assignment.

**Location:** `src/components/flows/order/OrderValidationManagerFlow.tsx`

**Props:**
```typescript
interface OrderValidationManagerFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: string;
  onComplete?: (result: ValidationResult) => void;
}
```

**User Interactions:**

**Step 1: Order Details Verification**
- **Order Information Card:**
  - Order ID, merchant, item count, order value

- **Priority & Status Card:**
  - Priority badge
  - Current status
  - Received timestamp

- Verify Details button to proceed

**Step 2: Payment Verification**
- **Payment Status Card:**
  - Status badge (Approved/Pending/Failed)
  - Amount, payment method, transaction ID, processing time

- **Issue Alerts:**
  - Payment pending: "Processing in progress, may take up to 5 minutes"
  - Payment failed: "Contact finance team for resolution"
  - Manager Override checkbox (if issues exist)

- Actions: Refresh Status, Verify Payment

**Step 3: Stock Availability Check**
- **Overall Status:** Badge showing Available/Partial/Unavailable

- **Item-by-Item Breakdown:**
  - Each item card shows:
    - Name and stock status badge
    - Required vs Available quantity
    - Warehouse location
    - Shortage action message (if applicable)

- **Critical Shortage Alert:**
  - Displayed if stock unavailable
  - Manager Override checkbox for partial fulfillment

- Verify Stock button

**Step 4: Substitution Management**
- Lists all requested substitutions
- Each substitution shows:
  - Original item name
  - Original SKU → Suggested SKU
  - Substitution reason
  - Status badge (Pending/Approved/Rejected)
  - Approve/Reject buttons

- Success message if no substitutions needed
- Complete Review button

**Step 5: Compliance & Policy Check**
- **Policy Compliance:**
  - Order value within limits ✓
  - Merchant verification complete ✓
  - Shipping regulations met ✓
  - Tax calculations verified ✓

- **Risk Assessment:**
  - Fraud score: Low ✓
  - Delivery restrictions: None ✓
  - Export controls: Cleared ✓
  - Payment risk: Minimal ✓

- Green alert: "Order meets all company policies and regulatory requirements"
- Confirm Compliance button

**Step 6: Final Validation Approval**
- **Validation Notes:** Text area for optional notes

- **Assignment Preference:**
  - Auto-assign based on efficiency
  - Auto-assign by workload
  - Manual assignment (shows team member dropdown)

- **Validation Summary:**
  - Order ID
  - Validation timestamp
  - Approved substitutions count
  - Manager Override status

- Complete Validation button (disabled until all checks pass or override enabled)

**Progress Tracking:**
- Progress bar showing percentage complete
- Horizontal step indicators with status colors:
  - Completed steps: green background
  - Current step: blue background
  - Pending steps: gray background
- Previous/Next navigation buttons

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(0);
const [validationNotes, setValidationNotes] = useState("");
const [managerOverride, setManagerOverride] = useState(false);
const [substitutionDecisions, setSubstitutionDecisions] = useState<Record<string, boolean>>({});
const [assignmentPreference, setAssignmentPreference] = useState("auto");
const [preferredAssignee, setPreferredAssignee] = useState("");

const [steps, setSteps] = useState<ValidationStep[]>([
  { id: "order-details", title: "Order Details Verification", status: "pending", canProceed: true },
  { id: "payment-verification", title: "Payment Verification", status: dynamic, canProceed: dynamic },
  { id: "stock-availability", title: "Stock Availability Check", status: dynamic, canProceed: dynamic },
  { id: "substitution-review", title: "Substitution Management", status: dynamic, canProceed: true },
  { id: "compliance-check", title: "Compliance & Policy Check", status: "passed", canProceed: true },
  { id: "final-approval", title: "Final Validation Approval", status: "pending", canProceed: true }
]);
```

**Validation Result:**
```typescript
interface ValidationResult {
  validated: boolean;
  validatedAt: string;
  validatedBy: string;
  validationNotes?: string;
  nextAction: "assignment" | "substitution-review" | "escalation";
  criticalIssues: string[];
  warnings: string[];
  substitutionsApproved: number;
  assignedTo?: string;
}
```

**Related Flows:**
- OrderValidationFlow (simpler version for non-managers)
- CreateNewOrderFlow (previous step)
- OrderPickingFlow (next step after validation)

---

### ReplacementOrderFlow

**Purpose:** Multi-step wizard for creating replacement orders with options for same SKU or different SKU replacement, including price comparison and manager approval for significant price differences.

**Location:** `src/components/flows/order/ReplacementOrderFlow.tsx`

**Props:**
```typescript
interface ReplacementOrderFlowProps {
  order: Order;
  open: boolean;
  onClose: () => void;
  onStatusUpdate?: () => void;
  currentRole: UserRole;
}
```

**User Interactions:**

**Step 1: Select Replacement Type**
- **Same SKU Replacement:**
  - "Replace with identical product"
  - "Item received was damaged or defective"
  - Icon: Package

- **Different SKU Replacement:**
  - "Replace with alternative product"
  - "Original product unavailable or merchant requests upgrade/downgrade"
  - Icon: RefreshCw

**Step 2: Replacement Details**

**For Same SKU:**
- Displays original product information
- Shows: SKU, name, quantity, unit price, warehouse location
- Reason selection dropdown (mandatory):
  - Damaged in transit
  - Manufacturing defect
  - Missing parts/components
  - Wrong item shipped
  - Quality issue
  - Other (specify)
- Notes text area for additional details

**For Different SKU:**
- **Search Interface:**
  - Search bar for finding replacement products
  - Product list showing:
    - Product name, SKU, category
    - Current stock quantity
    - Unit price
    - "Select" button

- **Selected Product Card:**
  - Product details
  - Stock availability check
  - Comparison: Original price vs Replacement price

- **Reason Selection:**
  - Out of stock
  - Product discontinued
  - Merchant requested upgrade
  - Merchant requested downgrade
  - Better alternative available
  - Other (specify)

- Notes text area

**Step 3: Price Review** (only for different SKU)
- **Comparison Card:**
  - Original Product (name, price)
  - New Product (name, price)
  - Price Difference (highlighted if >$100)

- **Manager Approval Required Alert** (if price difference >$100):
  - Orange warning alert
  - "Price difference exceeds $100 threshold. Manager approval required."
  - Manager Code input field
  - Verify Code button
  - Success message when approved

**Step 4: Confirmation**
- **Summary Cards:**
  - Replacement Order Information (order ID, type, status)
  - Original Product details
  - Replacement Product details
  - Price Information (original, replacement, difference)
  - Manager Approval status (if applicable)
  - Notes

- **Instructions:**
  - "A new pick order has been created"
  - "Original order marked for return processing"
  - "Merchant will be notified"

- **Next Steps:**
  - Process Replacement button (creates order)
  - Close button

**State Management:**
```typescript
const [currentStep, setCurrentStep] = useState(0);
const [replacementType, setReplacementType] = useState<"same" | "different" | null>(null);
const [selectedReason, setSelectedReason] = useState("");
const [notes, setNotes] = useState("");
const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
const [searchQuery, setSearchQuery] = useState("");
const [managerApprovalGranted, setManagerApprovalGranted] = useState(false);
```

**Related Flows:**
- ViewOrdersFlow (entry point)
- OrderPickingFlow (next step for replacement order)

---

### ShipOrderFlow

**Purpose:** 4-step shipping workflow for packed orders including review, carrier selection, tracking generation, and shipment confirmation.

**Location:** `src/components/flows/order/ShipOrderFlow.tsx`

**Props:**
```typescript
interface ShipOrderFlowProps {
  onBack?: () => void;
  onClose: () => void;
  currentRole: UserRole;
  orderId?: string;
  orderData?: Order;
}
```

**User Interactions:**

**Step 1: Review Order**
- **Order Information Card:**
  - Order ID, merchant name, priority badge
  - Order date and shipping address
  - Item count and total weight

- **Items Review:**
  - List of packed items
  - Each item: name, SKU, quantity, weight

- **Ready to Ship Checklist:**
  - All items picked and verified ✓
  - Package sealed and labeled ✓
  - Quality checks passed ✓
  - Documentation included ✓

- Confirm & Continue button

**Step 2: Shipping Configuration**
- **Carrier Selection:**
  - Radio buttons for carriers:
    - FedEx (Standard, Overnight)
    - UPS (Ground, 2-Day)
    - USPS (Priority, Express)
    - DHL (International)
  - Each shows delivery time and cost estimate

- **Package Details:**
  - Weight input field
  - Dimensions inputs (L x W x H)
  - Package type dropdown

- **Shipping Options:**
  - Signature required checkbox
  - Insurance checkbox with value input
  - Saturday delivery checkbox
  - Hold at location checkbox

- **Tracking Number:**
  - Auto-generated or manual entry
  - Format validation

- Continue to Processing button

**Step 3: Processing**
- **Animated Progress:**
  - Progress bar (0% → 100%)
  - Status messages:
    - "Generating shipping label..."
    - "Creating tracking record..."
    - "Updating order status..."
    - "Notifying merchant..."
  - Spinning loader icon

**Step 4: Success**
- **Success Icon:** Large green checkmark
- "Order Successfully Shipped!" heading
- **Shipment Summary Card:**
  - Tracking number (with copy button)
  - Carrier and service level
  - Estimated delivery date
  - Shipping cost

- **Next Steps Instructions:**
  - Tracking link available
  - Email notification sent to merchant
  - Order moved to shipped status

- **Action Buttons:**
  - Print Shipping Label
  - View Tracking Details
  - Ship Another Order

**State Management:**
```typescript
const [step, setStep] = useState<"review" | "shipping" | "processing" | "success">("review");
const [shippingData, setShippingData] = useState({
  carrier: "",
  service: "",
  weight: "",
  dimensions: { length: "", width: "", height: "" },
  trackingNumber: "",
  packageType: "",
  requiresSignature: false,
  insurance: false,
  insuranceValue: "",
  saturdayDelivery: false,
  holdAtLocation: false
});
const [isProcessing, setIsProcessing] = useState(false);
const [selectedCarrier, setSelectedCarrier] = useState<string | null>(null);
```

**Related Flows:**
- OrderPackingFlow (previous stage)
- ViewOrdersFlow (entry point via "Ship Order" action)
- OrderTrackingFlow (next stage for tracking)

---

### ViewOrdersFlow

**Purpose:** Main order management interface with search, filtering, detailed order views, and integration with other order flows.

**Location:** `src/components/flows/order/ViewOrdersFlow.tsx`

**Props:**
```typescript
interface ViewOrdersFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

**User Interactions:**

**Main Order List:**
- **Search & Filters:**
  - Search bar (by order number, merchant name, or shipping address)
  - Status filter dropdown (All, Validation, Picking, Packing, Ready to Ship, Shipped, Delivered, Cancelled)
  - Priority filter dropdown (All, Low, Medium, High, Urgent)

- **Order Cards:**
  - Each card displays:
    - Order ID and merchant name
    - Priority badge (color-coded)
    - Status badge with icon
    - Item count and total value
    - Creation date
    - Assigned staff member
    - Quick action button (View Details)

- **Empty State:**
  - Shows when no orders match filters
  - Suggestions to adjust filters or create new order

**Order Details Modal:**

Opens when clicking on an order card. Contains 3 tabs:

**Tab 1: Overview**
- **Order Header:**
  - Order ID and creation date
  - Priority and status badges
  - Merchant name and contact info

- **Order Information:**
  - Shipping address
  - Order value
  - Item count
  - Special instructions (if any)

- **Timeline:**
  - Visual timeline of order progress
  - Each stage shows:
    - Stage name
    - Status icon (complete/in-progress/pending)
    - Timestamp

- **Action Buttons:**
  - Assign to Me (opens AssignToMeFlow dialog)
  - Ship Order (opens ShipOrderFlow dialog)
  - Cancel Order
  - Create Replacement

**Tab 2: Items**
- Complete list of order items
- Each item row shows:
  - Product image placeholder
  - SKU and product name
  - Quantity ordered
  - Unit price
  - Total price
  - Stock status

- **Order Totals:**
  - Subtotal
  - Tax
  - Shipping
  - Total (highlighted)

**Tab 3: Tracking**
- Tracking information display
- Shows if tracking available:
  - Carrier name
  - Tracking number (with copy button)
  - Estimated delivery date
  - Current location
  - Delivery status

- View Full Tracking button (opens OrderTrackingFlow)

**Integrated Dialogs:**

**AssignToMeFlow:**
- Simple dialog confirming assignment
- Shows order ID and current user
- "Assign to Me" action button
- Updates order card immediately

**ShipOrderFlow:**
- Opens in dialog overlay
- Full shipping workflow (4 steps)
- On completion, updates order status to "Shipped"
- Closes modal and refreshes order list

**State Management:**
```typescript
const [searchTerm, setSearchTerm] = useState("");
const [statusFilter, setStatusFilter] = useState("all");
const [priorityFilter, setPriorityFilter] = useState("all");
const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
const [isLoading, setIsLoading] = useState(false);
const [isUpdating, setIsUpdating] = useState(false);
const [assignFlowOpen, setAssignFlowOpen] = useState(false);
const [shipFlowOpen, setShipFlowOpen] = useState(false);
const [flowOrder, setFlowOrder] = useState<Order | null>(null);
```

**Related Flows:**
- CreateNewOrderFlow (accessible via "Create Order" button)
- OrderValidationFlow (for new orders)
- OrderPickingFlow (via assigned orders)
- OrderPackingFlow (via packed orders)
- ShipOrderFlow (integrated dialog)
- CancelOrderFlow (via cancel action)
- ReplacementOrderFlow (via replacement action)
- OrderTrackingFlow (via tracking tab)

---

## Order Lifecycle

The complete order lifecycle in the A2Z POS Warehouse Management System:

### 1. Order Creation
**Entry Points:**
- `CreateNewOrderFlow` - Manual order creation by managers
- `OrderReportingFlow` - Quick order creation for managers
- API/System integration (not shown in flows)

**Output:** New order in "Validation" status

### 2. Validation
**Flows:**
- `OrderValidationFlow` - Standard validation for all users
- `OrderValidationManagerFlow` - Enhanced validation for managers with:
  - Payment verification
  - Stock availability checks
  - Substitution approval
  - Compliance verification

**Decision Points:**
- Approve → Proceed to Assignment
- Approve with Conditions → Proceed with notes
- Reject → Send notification, end flow
- Hold → Wait for resolution

**Output:** Validated order ready for assignment

### 3. Assignment
**Methods:**
- Auto-assignment based on efficiency
- Auto-assignment based on workload
- Manual assignment by manager

**Integration:** `ViewOrdersFlow` ("Assign to Me" action)

**Output:** Order assigned to picker, status changes to "Assigned"

### 4. Picking
**Flow:** `OrderPickingFlow`

**Process:**
1. Review order and items
2. Navigate warehouse using location codes
3. Scan barcodes to confirm items
4. Report issues (damage, missing, substitution needed)
5. Complete picking for all items

**Output:** Order status "Picked", ready for packing

### 5. Packing
**Flow:** `OrderPackingFlow`

**Process:**
1. Verify all picked items
2. Select appropriate package type
3. Complete quality control checklist
4. Generate and attach shipping label
5. Mark ready for shipment

**Output:** Order status "Packed", ready to ship

### 6. Shipping
**Flow:** `ShipOrderFlow`

**Process:**
1. Review packed order
2. Select carrier and service level
3. Generate tracking number
4. Confirm shipment
5. Print label and documentation

**Output:** Order status "Shipped", tracking active

### 7. Tracking & Delivery
**Flow:** `OrderTrackingFlow`

**Process:**
- Real-time status updates from carrier
- Location tracking
- Estimated delivery updates
- Delivery confirmation

**Output:** Order status "Delivered"

### 8. Exceptions & Special Cases

**Cancellation Path:**
- **Entry:** `CreateCancelOrderModal`
- **Router:** `CancelOrderFlow` determines path based on status
- **Path 1:** Before picking → Immediate cancellation
- **Path 2:** After picking → `CancellationProcessFlow` (unpack & restock)
- **Path 3:** After shipping → Return order generation

**Replacement Path:**
- **Entry:** `ReplacementOrderFlow` from `ViewOrdersFlow`
- **Types:** Same SKU or Different SKU
- **Process:** Creates new replacement order, marks original for return
- **Approval:** Manager approval required for price differences >$100

---

## State Management Patterns

### Common State Patterns

**1. Multi-Step Wizard State:**
```typescript
const [currentStep, setCurrentStep] = useState(0);
const [completedSteps, setCompletedSteps] = useState<number[]>([]);
```
Used in: CancellationProcessFlow, OrderValidationFlow, OrderValidationManagerFlow, ReplacementOrderFlow, ShipOrderFlow, OrderPickingFlow, OrderPackingFlow

**2. Form Data State:**
```typescript
const [formData, setFormData] = useState({
  field1: "",
  field2: "",
  nestedObject: { ... }
});
```
Used in: CreateNewOrderFlow, OrderReportingFlow, OrderValidationFlow

**3. Dialog/Modal State:**
```typescript
const [open, setOpen] = useState(false);
const [selectedItem, setSelectedItem] = useState<Item | null>(null);
```
Used in: All modal-based flows

**4. Loading/Processing State:**
```typescript
const [isLoading, setIsLoading] = useState(false);
const [isProcessing, setIsProcessing] = useState(false);
const [progress, setProgress] = useState(0);
```
Used in: CreateNewOrderFlow, CancelOrderFlow, ShipOrderFlow

**5. Filter/Search State:**
```typescript
const [searchTerm, setSearchTerm] = useState("");
const [statusFilter, setStatusFilter] = useState("all");
const [priorityFilter, setPriorityFilter] = useState("all");
```
Used in: ViewOrdersFlow, OrderPipelineFlow, OrderReportingFlow

**6. Validation State:**
```typescript
const [validationChecks, setValidationChecks] = useState({
  check1: false,
  check2: false,
  check3: false
});
```
Used in: OrderValidationFlow, OrderPackingFlow

**7. Selection State:**
```typescript
const [selectedItems, setSelectedItems] = useState<string[]>([]);
const [activeTab, setActiveTab] = useState("overview");
```
Used in: OrderReportingFlow, ViewOrdersFlow, OrderPipelineFlow

### State Update Patterns

**Immutable Updates:**
```typescript
// Object updates
setFormData(prev => ({ ...prev, field: value }));

// Array updates
setItems(prev => [...prev, newItem]);
setItems(prev => prev.filter(item => item.id !== id));
setItems(prev => prev.map(item => item.id === id ? updated : item));
```

**Conditional State Updates:**
```typescript
const handleAction = () => {
  if (condition) {
    setState(newValue);
  }
  // Side effects
  toast.success("Action completed");
};
```

---

## Integration Points

### Internal System Integrations

**1. Inventory System**
- **Flow:** CancellationProcessFlow, OrderPackingFlow, OrderPickingFlow
- **Operations:** Stock checks, reservations, updates, returns
- **Functions:** `updateInventoryFromCancellation()`, stock availability checks

**2. Notification System**
- **Flow:** CancelOrderFlow, ShipOrderFlow, OrderValidationManagerFlow
- **Library:** Sonner toast notifications
- **Functions:** `sendCancellationEmail()`, toast.success(), toast.error()

**3. User Management**
- **Flow:** All flows (via currentRole prop)
- **Roles:** super-admin, warehouse-manager, fulfillment-staff
- **Access Control:** Role-based UI rendering, permission checks

**4. Order Database**
- **Operations:** CRUD operations on orders
- **Status Updates:** All processing flows update order status
- **Queries:** ViewOrdersFlow, OrderPipelineFlow

### External System Integrations

**1. Shipping Carriers**
- **Flow:** ShipOrderFlow
- **Carriers:** FedEx, UPS, USPS, DHL
- **Operations:** Rate calculation, label generation, tracking creation

**2. Payment Gateway**
- **Flow:** OrderValidationManagerFlow
- **Operations:** Payment verification, credit checks, authorization

**3. Email Service**
- **Flow:** CancelOrderFlow, ShipOrderFlow
- **Operations:** Transactional emails, notifications, return labels

**4. Analytics Platform**
- **Flow:** OrderReportingFlow
- **Operations:** Metrics collection, report generation, data export

### Component Integration Patterns

**Parent-Child Flow Pattern:**
```typescript
// Parent
const [dialogOpen, setDialogOpen] = useState(false);
<ChildFlow
  open={dialogOpen}
  onOpenChange={setDialogOpen}
  onComplete={(data) => handleComplete(data)}
/>
```
Example: ViewOrdersFlow → ShipOrderFlow

**Sibling Flow Pattern:**
```typescript
// Shared state in common parent
const [selectedOrder, setSelectedOrder] = useState(null);
<FlowA order={selectedOrder} onSelect={setSelectedOrder} />
<FlowB order={selectedOrder} />
```
Example: OrderPipelineFlow components

**Sequential Flow Pattern:**
```typescript
// Flow A completes, triggers Flow B
const handleFlowAComplete = () => {
  // Update state
  setStage("flowB");
};
```
Example: OrderValidationFlow → OrderPickingFlow

---

## Domain Summary

### Core Domain Concepts

**1. Order Entity**
The central domain object representing a customer order request with:
- **Identity:** Unique order ID (format: ORD-YYYY-####)
- **Merchant Information:** Name, contact, shipping details
- **Items:** Product list with quantities and SKUs
- **Financial:** Pricing, tax, shipping, payment status
- **Status:** Current processing stage
- **Priority:** Urgency level (Low, Medium, High, Urgent)
- **Metadata:** Timestamps, assignments, tracking

**2. Order Status Lifecycle**
```
Validation → Assigned → Picking → Packed → Shipped → Delivered
     ↓          ↓          ↓         ↓        ↓
  Cancelled ←─────────────────────────────────┘
```

**3. Business Rules**

**Cancellation Rules:**
- Before picking: Immediate cancellation, no inventory impact
- After picking: Requires unpacking process, inventory return
- After shipping: Generates return order, return label creation

**Substitution Rules:**
- Price difference >$100: Requires manager approval
- Must provide reason for substitution
- Stock availability check before approval

**Validation Rules:**
- All items must have available stock (or manager override)
- Payment must be verified (or manager override)
- Address must be valid and deliverable
- Merchant information must be complete
- Compliance checks must pass

**Assignment Rules:**
- Auto-assignment options: efficiency-based or workload-based
- Manual assignment available to managers
- Staff availability and performance metrics considered

### Key Performance Indicators (KPIs)

**1. Operational Metrics**
- Order Volume (total orders processed)
- Average Fulfillment Time (target: <120 minutes)
- SLA Compliance Rate (target: >95%)
- On-Time Delivery Rate (target: >94%)

**2. Quality Metrics**
- Error Rate (target: <1%)
- Damage Rate
- Return Rate
- Merchant Satisfaction Score

**3. Efficiency Metrics**
- Picking Time per Order
- Packing Time per Order
- Staff Efficiency Percentage
- Orders per Hour (throughput)

**4. Financial Metrics**
- Order Value Analysis
- Processing Costs
- Shipping Costs
- Cancellation Impact

### User Roles and Responsibilities

**Super Admin:**
- Full system access
- Generate comprehensive reports
- Configure system settings
- Manage users and permissions
- View all analytics and metrics
- Override any restrictions

**Warehouse Manager:**
- Create and manage orders
- Validate and approve orders
- Assign staff to orders
- Review and approve substitutions
- Handle exceptions and escalations
- Access team performance reports
- Configure warehouse operations

**Fulfillment Staff:**
- Execute assigned picking tasks
- Complete packing workflows
- Create personal task lists
- Track personal performance
- Report issues and damages
- Request substitutions

### Integration Requirements

**Must Have:**
- Inventory management system (real-time stock updates)
- User authentication and authorization
- Notification service (email, SMS)
- Shipping carrier APIs

**Should Have:**
- Payment gateway integration
- Analytics and reporting platform
- Barcode scanning hardware
- Label printing system

**Nice to Have:**
- Warehouse management system (WMS)
- Customer relationship management (CRM)
- Enterprise resource planning (ERP)
- Business intelligence (BI) tools

### Technical Characteristics

**Performance:**
- Order list renders <2 seconds for 1000+ orders
- Search/filter operations <500ms
- Modal/dialog open <100ms
- Real-time updates via websockets or polling

**Scalability:**
- Support 10,000+ concurrent orders
- Handle 100+ simultaneous users
- Process 500+ orders per hour
- Store unlimited order history

**Reliability:**
- 99.9% uptime requirement
- Data persistence at each step
- Graceful error handling
- Automatic retry for failed operations

**Security:**
- Role-based access control (RBAC)
- Secure API communication
- Audit logging for all actions
- Payment data encryption
- Session management

### Future Enhancements

**Planned Features:**
- Mobile app for fulfillment staff
- Voice-assisted picking
- AI-powered demand forecasting
- Automated substitution suggestions
- Advanced analytics dashboard
- Multi-warehouse support
- International shipping support
- Batch order processing
- Integration with popular e-commerce platforms

---

**Document Version:** 1.0.0
**Last Updated:** January 2025
**Maintained By:** A2Z POS Development Team
**Next Review:** Quarterly or after major feature releases
