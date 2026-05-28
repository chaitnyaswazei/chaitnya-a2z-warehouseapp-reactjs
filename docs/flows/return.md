# Return Flows Documentation

**A2Z POS Warehouse Management System**
**Version:** 1.0.0
**Last Updated:** 2025-11-26

---

## Table of Contents

1. [Overview](#overview)
2. [Damage Report Flow](#1-damage-report-flow)
3. [Merchant Return Flow](#2-merchant-return-flow)
4. [Return Handling Flow](#3-return-handling-flow)
5. [Return Inspection Flow](#4-return-inspection-flow)
6. [Return Process Flow](#5-return-process-flow)
7. [Substitution Request Flow](#6-substitution-request-flow)
8. [Supplier Return Flow](#7-supplier-return-flow)
9. [Unpacking Flow](#8-unpacking-flow)
10. [Domain Summary](#domain-summary)
11. [Integration Points](#integration-points)

---

## Overview

The Return domain encompasses all workflows related to handling returned items, damage reports, merchant returns, supplier returns, and item substitutions. These flows ensure proper documentation, inspection, routing, and processing of returned merchandise.

### Domain Context

- **Purpose**: Manage all return-related operations including damage reporting, merchant returns, supplier returns, and item substitutions
- **Key Users**: Warehouse Staff, Quality Control, Managers, Warehouse Operators
- **Related Domains**: Inventory Management, Order Management, Merchant Relations, Supplier Relations

---

## 1. Damage Report Flow

### Purpose
Comprehensive damage and issue reporting system for warehouse items with multi-step documentation, approval workflows, and automated notifications.

### Location
`src/components/flows/return/DamageReportFlow.tsx`

### Props

```typescript
interface DamageReportFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  currentRole: UserRole;
}
```

**Required Props:**
- `open`: Controls dialog visibility
- `onOpenChange`: Callback for dialog state changes
- `order`: Order object containing order details
- `currentRole`: Current user's role for permission checks

### User Interactions

#### Step 1: Report Type Selection
- **Issue Types Available:**
  - Physical Damage - Broken, cracked, or physically damaged items
  - Missing Items - Items not found in expected location
  - Packaging Damage - Damaged packaging affecting product integrity
  - Water Damage - Items damaged by water or moisture
  - Manufacturing Defect - Items with manufacturing defects
  - Evidence of Tampering - Items showing signs of tampering or theft

- **Reporter Information Display:**
  - Employee name and ID
  - Current location
  - Contact information

- **Report Settings:**
  - Urgency level selection (Low, Medium, High, Critical)
  - Affects shipping schedule checkbox
  - Notify warehouse manager immediately checkbox

#### Step 2: Item Selection
- View all order items with details (SKU, quantity, value, location)
- Select affected items using checkboxes
- Real-time calculation of total value at risk
- Visual indicators for selected items

#### Step 3: Details & Documentation
- **Detailed Description:**
  - Damage details text area
  - Root cause selection (handling, packaging, transport, storage, equipment, human error, supplier, unknown)

- **Photo Documentation:**
  - Take photo or upload file
  - Multiple photo support
  - Visual preview of uploaded photos

- **Immediate Action:**
  - Action taken selection (quarantine, replace, repair, investigate, dispose, return-supplier)
  - Preventive measures documentation

#### Step 4: Review & Submit
- **Report Summary:**
  - Report ID generation (DMG-XXXXXX)
  - Priority badge with color coding
  - Items affected count
  - Total value at risk
  - Photos count
  - Action taken display
  - Shipping impact indicator

- **Timeline & Next Steps:**
  - Report submitted (immediate)
  - Manager review (within 2 hours)
  - Investigation if needed (1-2 business days)
  - Resolution & closure (3-5 business days)

- **Notifications:**
  - Confirmation email sent
  - Manager notification (if enabled)
  - Dispatch team alert (if affects shipping)
  - Emergency escalation (if critical priority)

### State Management

```typescript
// Step tracking
const [currentStep, setCurrentStep] = useState(1);

// Report type and urgency
const [reportType, setReportType] = useState("");
const [urgencyLevel, setUrgencyLevel] = useState("medium");

// Item selection
const [selectedItems, setSelectedItems] = useState<string[]>([]);

// Documentation
const [damageDetails, setDamageDetails] = useState("");
const [damagePhotos, setDamagePhotos] = useState<string[]>([]);

// Actions and settings
const [immediateAction, setImmediateAction] = useState("");
const [rootCause, setRootCause] = useState("");
const [preventiveMeasures, setPreventiveMeasures] = useState("");
const [affectsShipping, setAffectsShipping] = useState(false);
const [notifyManager, setNotifyManager] = useState(true);

// Reporter info (pre-populated)
const [reporterInfo, setReporterInfo] = useState({
  name: "John Smith",
  id: "EMP-001",
  location: "Zone A",
  timestamp: new Date().toISOString(),
  contact: "john.smith@a2zpos.com",
  phone: "+1 (555) 123-4567"
});
```

### Related Flows
- **Order Management**: Links to original order
- **Inventory Management**: Updates stock status for damaged items
- **Return Handling Flow**: May trigger return processing
- **Supplier Return Flow**: May initiate supplier return for defective items

### Key Features
- 4-step wizard with validation at each step
- Real-time value calculation for damaged items
- Priority-based color coding and notifications
- Comprehensive photo documentation
- Automated notification system
- Timeline visualization for expected resolution

---

## 2. Merchant Return Flow

### Purpose
Complete merchant return and refund workflow with merchant selection, order selection, return type determination, item selection, and documentation. Supports both refunds and replacement requests.

### Location
`src/components/flows/return/MerchantReturnFlow.tsx`

### Props

```typescript
interface MerchantReturnFlowProps {
  onBack: () => void;
  onCreateReplacementOrder?: (order: ReplacementOrder) => void;
}

interface ReplacementOrder {
  merchantId: string;
  merchantName: string;
  originalOrderId: string;
  items: OrderItem[];
  returnReason: string;
  notes: string;
}
```

**Required Props:**
- `onBack`: Callback to return to previous view

**Optional Props:**
- `onCreateReplacementOrder`: Callback triggered when replacement order is created

### User Interactions

#### Step 1: Merchant Selection
- Search merchants by name or ID
- View merchant details:
  - Merchant ID badge
  - Location
  - Total orders count
- Click to select merchant

#### Step 2: Order Selection
- View all orders for selected merchant
- Order details displayed:
  - Order ID
  - Status (Delivered, etc.)
  - Order date
  - Total items count
  - Total value
- Click to select order for return

#### Step 3: Return Type Selection
- **Complete Refund:**
  - Full refund for the order
  - Merchant receives money back
  - Manual process with confirmation required
  - Badges: "Manual Process", "Requires Confirmation"

- **Replacement Request:**
  - Replace defective/damaged items with new ones
  - No refund needed
  - Item exchange with same product
  - Badges: "Item Exchange", "Same Product"

#### Step 4: Item Selection
- View all order items
- Checkbox selection for each item
- Item details displayed:
  - Product name
  - SKU
  - Quantity
  - Price
- "Select All" / "Deselect All" option
- Selected items count display

#### Step 5: Details & Documentation
- **Return Reason (required):**
  - Multi-line text area for explanation
  - Placeholder guides user on what to describe

- **Supporting Photos (optional):**
  - Camera capture or file upload
  - Multiple photos support
  - Photo preview with remove option
  - Grid layout for photo display

- **Refund Confirmation (for refund type):**
  - Warning alert about manual processing
  - Checkbox confirmation required
  - Acknowledgment that refund will be processed outside system

#### Step 6: Confirmation
- **Success Display:**
  - Green checkmark icon
  - Request submitted confirmation
  - Action type (Refund/Replacement)

- **Request Summary:**
  - Merchant name
  - Order ID
  - Type badge
  - Items count
  - Refund status (if applicable) - "Manual Processing Required"

- **Warnings (for refunds):**
  - Reminder to manually process refund
  - Reminder to notify merchant after completion

### State Management

```typescript
// Step navigation
type Step = 'merchant-selection' | 'order-selection' | 'return-type' |
            'item-selection' | 'details' | 'confirmation';
const [currentStep, setCurrentStep] = useState<Step>('merchant-selection');

// Merchant selection
const [searchQuery, setSearchQuery] = useState('');
const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);

// Order selection
const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

// Return type
type ReturnType = 'refund' | 'replacement' | null;
const [returnType, setReturnType] = useState<ReturnType>(null);

// Item selection
const [selectedItems, setSelectedItems] = useState<string[]>([]);

// Documentation
const [returnReason, setReturnReason] = useState('');
const [photos, setPhotos] = useState<string[]>([]);
const [refundConfirmed, setRefundConfirmed] = useState(false);
```

### Related Flows
- **Order Management**: Accesses original order data
- **Replacement Order Flow**: Creates replacement orders when replacement type selected
- **Inventory Management**: Updates inventory based on returned items
- **Merchant Relations**: Notifies merchant of return status

### Key Features
- 6-step guided workflow with progress indicators
- Dynamic merchant and order search
- Dual-path return types (refund vs replacement)
- Flexible item selection (all or specific)
- Photo documentation support
- Manual refund process with confirmation requirement
- Automatic replacement order creation
- Comprehensive return summary

---

## 3. Return Handling Flow

### Purpose
Complete end-to-end workflow for processing return orders including scanning, verification, inspection, routing decisions, physical routing, and inventory updates. Supports exception handling and replacement order creation.

### Location
`src/components/flows/return/ReturnHandlingFlow.tsx`

### Props

```typescript
interface ReturnHandlingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnOrder: {
    id: string;
    merchantSource: string;
    itemsReturned: string;
    returnStatus: string;
    returnDate: string;
    location: string;
    assignedTo?: string;
    priority?: string;
    onCreateReplacementOrder?: (order: ReplacementOrder) => void;
  } | null;
}
```

### User Interactions

#### Step 1: Scan & Verify
- **Return Order Details Display:**
  - Order ID
  - Merchant name
  - Items returned
  - Return date

- **Barcode Scanning:**
  - Input field for manual entry or scanner input
  - Verify button to validate barcode
  - Real-time verification status

- **Verification Outcomes:**
  - **Success**: Green confirmation, automatic progression to inspection
  - **Failure**: Red alert with exception type
    - Mismatch - Item doesn't match return order
    - Unauthorized - Return not authorized
    - Missing parts - Components or accessories missing

- **Exception Resolution:**
  - Manager Override button - Accept with exception noted
  - Reject Return button - Return to merchant for correction

- **System Actions:**
  - Checking return authorization
  - Validating return policy compliance

#### Step 2: Inspection
- **Functionality Test:**
  - Functional / Non-Functional buttons
  - Visual feedback for selection

- **Cosmetic Condition:**
  - Dropdown selection: Excellent, Good, Fair, Poor
  - Like New, Minor Wear, Visible Wear, Significant Damage descriptions

- **Overall Condition Assessment:**
  - Resellable - Item can be restocked
  - Repairable - Item needs repair before resale
  - Damaged - Item cannot be resold

- **Inspection Notes:**
  - Multi-line text area
  - Document defects, issues, or observations

- **Photo Documentation:**
  - Take Photo or Upload File buttons
  - Photo upload confirmation

- **Replacement Requirements:**
  - Toggle for replacement needed
  - Replacement type selection:
    - Same Item Replacement - Identical product
    - Different Item Replacement - Alternative product
    - Refund Only - No replacement

- **Price Difference Handling (for different item):**
  - SKU search and selection
  - Original product price display
  - Replacement product price display
  - Price difference calculation
  - Payment/refund notice based on difference
  - Collection options: Collect Payment Now, Collect at Delivery, Process Refund

- **System Actions:**
  - Creating inspection record
  - Uploading documentation

#### Step 3: Routing Decision
- **Inspection Results Display:**
  - Functionality badge
  - Condition badge

- **Routing Zone Selection:**
  - **Restock Zone** (enabled if resellable):
    - Return to inventory for resale
    - Green color coding
    - Location: Aisle 12, Bay C

  - **Repair Zone** (enabled if not resellable):
    - Send for refurbishment and testing
    - Blue color coding
    - Location: Workshop Area 3

  - **Disposal Zone**:
    - Process for proper disposal/recycling
    - Red color coding
    - Location: Processing Dock 2

  - **Replacement** (if replacement required):
    - Create replacement order for merchant
    - Purple color coding
    - Generates REP-YYYY-XXXXX order

- **Approval Requirements:**
  - High-value items or disposal require manager approval
  - Approval status display (pending/approved/rejected)
  - Simulated approval process (2 seconds)

- **System Actions:**
  - Applying routing logic
  - Notifying relevant teams

#### Step 4: Physical Routing
- **Destination Zone Display:**
  - Zone icon and name
  - Zone-specific location
  - Estimated routing time (5-10 minutes)

- **Physical Tag Generation:**
  - Generate Tag button
  - Tag format: [ZONE]-[ORDER_ID]-[TIMESTAMP]
  - Visual tag display with barcode-like appearance
  - Routing zone and condition badges

- **Movement Confirmation:**
  - Confirm Item Moved to Zone button
  - Visual confirmation when completed

- **System Actions:**
  - Generating routing tag
  - Updating item location

#### Step 5: Inventory Update
- **Warehouse Inventory System:**
  - Status: Updating / Complete
  - Stock adjustment display based on routing zone:
    - Restock: +1 Available Stock
    - Repair: +1 Repair Queue
    - Disposal: +1 Disposal Queue

- **ERP Integration:**
  - Status: Syncing / Complete
  - ERP updates listed:
    - Financial records updated
    - Merchant account credited
    - Return RMA closed

- **Progress Indicators:**
  - Animated pulse for in-progress
  - Green checkmark for completed
  - Detailed completion messages

#### Step 6: Completion
- **Success Display:**
  - Large green checkmark icon
  - "Processing Complete" message
  - Order ID confirmation

- **Processing Summary:**
  - Condition badge
  - Routing zone badge
  - Physical tag number
  - Systems sync status

- **Next Actions:**
  - Routing-specific next steps
  - Merchant refund processing
  - Return documentation archiving

### State Management

```typescript
// Step management
type FlowStep = "scan-verify" | "inspection" | "routing-decision" |
                "physical-routing" | "inventory-update" | "completion";
const [currentStep, setCurrentStep] = useState<FlowStep>("scan-verify");

// Step 1: Scan & Verify
const [scannedBarcode, setScannedBarcode] = useState("");
const [verificationStatus, setVerificationStatus] = useState<"pending" | "verified" | "failed">("pending");
const [exceptionType, setExceptionType] = useState<ExceptionType>(null);

// Step 2: Inspection
const [conditionAssessment, setConditionAssessment] = useState<ConditionType>("");
const [inspectionNotes, setInspectionNotes] = useState("");
const [photoUploaded, setPhotoUploaded] = useState(false);
const [functionalityTest, setFunctionalityTest] = useState<"pass" | "fail" | "">("");
const [cosmeticCondition, setCosmeticCondition] = useState<"excellent" | "good" | "fair" | "poor" | "">("");
const [replacementRequired, setReplacementRequired] = useState<boolean>(false);
const [replacementType, setReplacementType] = useState<"same-item" | "different-item" | "refund-only" | "">("");
const [selectedReplacementSKU, setSelectedReplacementSKU] = useState("");
const [replacementPrice, setReplacementPrice] = useState<number>(0);
const [priceDifference, setPriceDifference] = useState<number>(0);

// Step 3: Routing Decision
const [routingZone, setRoutingZone] = useState<RoutingZone>("");
const [requiresApproval, setRequiresApproval] = useState(false);
const [approvalStatus, setApprovalStatus] = useState<"pending" | "approved" | "rejected">("pending");

// Step 4: Physical Routing
const [physicalTag, setPhysicalTag] = useState("");
const [destinationConfirmed, setDestinationConfirmed] = useState(false);

// Step 5: Inventory Update
const [inventoryUpdated, setInventoryUpdated] = useState(false);
const [erpSynced, setErpSynced] = useState(false);
```

### Related Flows
- **Replacement Order Creation**: Automatically creates REP orders when replacement zone selected
- **Inventory Management**: Updates stock levels based on routing decision
- **Supplier Return Flow**: May trigger for defective items requiring supplier return
- **Merchant Return Flow**: Receives returns from merchant return workflow

### Key Features
- 6-step comprehensive return processing workflow
- Barcode scanning with real-time verification
- Exception handling with manager override capability
- Multi-level inspection (functional, cosmetic, overall)
- Intelligent routing based on condition assessment
- Approval workflow for high-value/disposal items
- Physical tag generation for item tracking
- Dual-system inventory updates (warehouse + ERP)
- Automated replacement order generation
- Price difference calculation and payment handling
- Complete audit trail and documentation

---

## 4. Return Inspection Flow

### Purpose
Detailed quality inspection workflow for returned items with visual inspection, functional testing, and comprehensive documentation. Generates inspection reports with scoring and recommendations.

### Location
`src/components/flows/return/ReturnInspectionFlow.tsx`

### Props

```typescript
interface ReturnInspectionFlowProps {
  returnOrder: ReturnOrderData;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}

interface ReturnOrderData {
  id: string;
  returnId: string;
  orderId: string;
  status: string;
  reason?: string;
  itemName?: string;
  quantity?: number;
}
```

### User Interactions

#### Step 1: Visual Inspection
- **Inspection Checklist by Category:**

  **Physical Inspection:**
  - No scratches or dents on exterior
  - All buttons present and responsive

  **Display Inspection:**
  - Screen intact and undamaged

  **Connectivity Inspection:**
  - All ports and connectors clean

  **Accessories Inspection:**
  - Cables included and undamaged
  - Original packaging materials

  **Identification:**
  - Serial numbers and labels intact

  **Hygiene:**
  - Device cleaned and sanitized

- **Pass/Fail Buttons:**
  - Green "Pass" button with checkmark
  - Red "Fail" button with X icon
  - Visual feedback for selection

- **Visual Inspection Notes:**
  - Text area for documenting defects
  - Missing items documentation
  - Concern notes

#### Step 2: Functional Testing
- **Test Categories:**

  **Basic Tests:**
  - Power on correctly - Power cycle test

  **Network Tests:**
  - Network connectivity working - Wi-Fi/Ethernet connection

  **Interface Tests:**
  - Display clear and responsive - Screen brightness and touch

  **Payment Tests:**
  - Payment processing functional - Test transaction processing

  **Printing Tests:**
  - Receipt printing works - Print test receipt

  **Scanning Tests:**
  - Barcode scanning accurate - Scan various barcode types

  **Software Tests:**
  - Software loads without errors - Boot sequence and app loading

  **Performance Tests:**
  - Response time acceptable - Speed and performance test

- **Test Results:**
  - Pass/Fail buttons for each test
  - Test-specific notes input field
  - Test description displayed

- **Performance Assessment:**
  - Real-time functionality score calculation
  - Progress bar visualization
  - Score ranges:
    - Excellent: 95%+
    - Good: 85-94%
    - Fair: 70-84%
    - Poor: 50-69%
    - Defective: <50%

#### Step 3: Documentation
- **Inspection Summary:**
  - Return ID
  - Overall condition badge with color coding
  - Functionality score percentage

- **Test Results:**
  - Visual checks passed count
  - Functional tests passed count
  - Overall pass rate percentage

- **Final Assessment:**
  - Inspector recommendation dropdown:
    - Restock - Ready for Sale
    - Minor Repair Required
    - Major Repair Required
    - Damaged - Cannot Resell
    - Requires Refurbishment

  - Inspector notes and recommendations
  - Multi-line text area for detailed notes

- **Warning Alert:**
  - Reminder about report importance
  - Accuracy and completeness requirement

### State Management

```typescript
// Step tracking
const [currentStep, setCurrentStep] = useState(0);

// Inspection results
const [inspectionResults, setInspectionResults] = useState<InspectionResults>({});
const [notes, setNotes] = useState("");
const [overallCondition, setOverallCondition] = useState("");

// Visual inspection
const [visualResults, setVisualResults] = useState<Record<string, boolean>>({});

// Functional testing
const [functionalResults, setFunctionalResults] = useState<Record<string, boolean>>({});
const [testNotes, setTestNotes] = useState<Record<string, string>>({});

// Scoring
const [functionalityScore, setFunctionalityScore] = useState(0);
```

**Score Calculation:**
```typescript
const calculateScore = () => {
  const visualPassed = Object.values(visualResults).filter(Boolean).length;
  const functionalPassed = Object.values(functionalResults).filter(Boolean).length;
  const totalChecks = visualChecks.length + functionalTests.length;
  const totalPassed = visualPassed + functionalPassed;
  return Math.round((totalPassed / totalChecks) * 100);
};
```

### Related Flows
- **Return Handling Flow**: Provides detailed inspection data for routing decisions
- **Return Process Flow**: Feeds condition assessment to processing workflow
- **Quality Control**: Generates quality metrics and reports
- **Inventory Management**: Updates item condition status

### Key Features
- 3-step comprehensive inspection workflow
- Category-based visual inspection checklist (8 categories)
- Comprehensive functional testing suite (8 test categories)
- Real-time score calculation and visualization
- Performance grading with color-coded badges
- Test-specific note-taking capability
- Inspector recommendation system
- Final assessment documentation
- Pass/fail tracking for all inspection points
- Detailed reporting for decision-making

---

## 5. Return Process Flow

### Purpose
Streamlined 3-step workflow for processing returns including unpacking, inspection, and final disposition decision. Simplified alternative to the comprehensive Return Handling Flow.

### Location
`src/components/flows/return/ReturnProcessFlow.tsx`

### Props

```typescript
interface ReturnProcessFlowProps {
  returnOrder: ReturnOrder;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}

interface ReturnOrder {
  id: string;
  merchantSource: string;
  itemsReturned: string;
  returnStatus: string;
}
```

### User Interactions

#### Step 1: Unpack Items
- **Return Details Display:**
  - Return ID
  - Merchant name
  - Items to unpack description

- **Unpacking Location Selection:**
  - Return Zone A
  - Return Zone B
  - QC Area
  - Inspection Area

- **Items Found Verification:**
  - Quantity input field
  - Verify items found against expected

- **Unpacking Notes:**
  - Text area for observations
  - Packaging conditions
  - Missing items notes
  - General observations

- **Warning Alert:**
  - Reminder to handle items carefully
  - Proper packaging material disposal

#### Step 2: Inspect Items
- **Overall Condition Selection:**
  - Excellent - Like New
  - Good - Minor Usage
  - Fair - Noticeable Wear
  - Poor - Significant Damage
  - Defective - Non-functional

- **Physical Inspection Checklist:**
  - No visible damage
  - All components present
  - Clean and sanitized

- **Functional Testing Checklist:**
  - Powers on correctly
  - All features working
  - Connectivity tested

- **Inspection Notes:**
  - Text area for defect documentation
  - Issue recording
  - Special observations

#### Step 3: Process Return Decision
- **Disposition Options:**

  **Restock Items Card:**
  - Green theme
  - "Items are in good condition and can be restocked for sale"
  - "Restock to Inventory" button

  **Mark as Damaged Card:**
  - Red theme
  - "Items are damaged and cannot be resold"
  - "Send to Damaged Goods" button

- **Processing Summary:**
  - Return ID
  - Condition (from inspection)
  - Location (from unpacking setup)

- **Final Processing Notes:**
  - Text area for decision rationale
  - Additional notes about processing

### State Management

```typescript
// Step tracking
const [currentStep, setCurrentStep] = useState(0);
const [completedSteps, setCompletedSteps] = useState<number[]>([]);

// Unpacking data
const [location, setLocation] = useState("");
const [quantity, setQuantity] = useState("");
const [notes, setNotes] = useState("");

// Inspection data
const [condition, setCondition] = useState("");
```

### Related Flows
- **Return Handling Flow**: Full-featured alternative for complex returns
- **Inventory Management**: Updates stock based on restock/damaged decision
- **Quality Control**: Feeds inspection data to quality metrics
- **Merchant Relations**: Notifies merchant of return processing completion

### Key Features
- Simplified 3-step workflow
- Quick unpacking location assignment
- Basic condition assessment
- Binary disposition decision (restock vs damaged)
- Progress tracking with visual indicators
- Step-by-step validation
- Notes at each step for documentation
- Streamlined for routine returns
- Fast processing for simple cases

---

## 6. Substitution Request Flow

### Purpose
Comprehensive workflow for requesting product substitutions when original items are unavailable, damaged, or discontinued. Supports merchant approval for significant price differences and alternative product selection.

### Location
`src/components/flows/return/SubstitutionRequestFlow.tsx`

### Props

```typescript
interface SubstitutionRequestFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  currentRole: UserRole;
}
```

### User Interactions

#### Step 1: Select Item & Reason
- **Order Items Display:**
  - Item image/icon
  - Product name
  - SKU, quantity, unit price
  - Status badge:
    - Out of Stock (red)
    - Damaged (orange)
    - Discontinued (yellow)

- **Item Selection:**
  - Click card to select item
  - Selected item highlighted
  - Checkmark indicator

- **Substitution Reason:**
  - Dropdown selection:
    - Out of Stock
    - Damaged Inventory
    - Product Discontinued
    - Quality Issue
    - Supplier Delay
    - Merchant Request
    - Other

- **Additional Notes:**
  - Text area for context
  - Explanation of substitution need

#### Step 2: Choose Substitute
- **Original Item Display:**
  - Card showing selected item
  - SKU and price
  - Status badge showing reason

- **Search Substitutes:**
  - Search input field
  - Filters by product name or SKU
  - Real-time filtering

- **Substitute Product Cards:**
  - Product name (with upgrade/basic indicators)
  - SKU and unit price
  - Category
  - In stock quantity
  - Compatibility badge:
    - Full Match (green)
    - Partial Match (yellow)
  - Price difference indicator:
    - Positive (red, shows +$XX.XX)
    - Negative (green, shows -$XX.XX)
  - Key features (first 2 shown, +X more if applicable)
  - Selected checkmark when chosen

- **Product Details:**
  - Full compatibility information
  - Stock availability
  - Feature list
  - Price comparison

#### Step 3: Review & Submit
- **Substitution Summary:**

  **Side-by-side Comparison:**
  - Original Item (gray background):
    - Name, SKU, unit price
  - Substitute Item (blue background):
    - Name, SKU, unit price

  **Impact Analysis:**
  - Quantity being substituted
  - Price impact (per quantity):
    - Red if increase
    - Green if decrease
  - Compatibility level

  **Substitution Details:**
  - Reason for substitution
  - Additional notes (if provided)

- **Approval Notice:**
  - Warning card if price difference exceeds $50
  - "Merchant Approval Required" badge
  - Explanation that merchant will be notified

- **Next Steps Information:**
  - Request sent to warehouse manager
  - Merchant notification process
  - Confirmation wait time

#### Step 4: Completion
- **Success Display:**
  - Green checkmark icon
  - "Substitution Request Submitted" title
  - Success message

- **Request Details:**
  - Request ID (SUB-XXXXXX format)
  - Original item name
  - Substitute item name
  - Status badge: "Pending Approval"

- **Action Buttons:**
  - Track Request (view status)
  - New Request (start another substitution)

### State Management

```typescript
// Step tracking
const [currentStep, setCurrentStep] = useState(1);

// Item selection
const [selectedItem, setSelectedItem] = useState<OrderItem | null>(null);
const [substitutionReason, setSubstitutionReason] = useState("");
const [requestNotes, setRequestNotes] = useState("");

// Substitute selection
const [searchTerm, setSearchTerm] = useState("");
const [selectedSubstitute, setSelectedSubstitute] = useState<SubstituteProduct | null>(null);

// Approval tracking
const [merchantApprovalRequired, setMerchantApprovalRequired] = useState(false);
```

**Price Impact Calculation:**
```typescript
const calculatePriceImpact = () => {
  if (!selectedItem || !selectedSubstitute) return 0;
  return (selectedSubstitute.unitPrice - selectedItem.unitPrice) * selectedItem.quantity;
};
```

### Related Flows
- **Order Management**: Updates original order with substitution
- **Inventory Management**: Checks availability and reserves substitute items
- **Merchant Relations**: Notifies merchant of substitution request
- **Approval Workflow**: Routes to manager for approval when needed

### Key Features
- 4-step guided substitution workflow
- Status-based item filtering (out-of-stock, damaged, discontinued)
- Intelligent substitute recommendations
- Real-time price impact calculation
- Compatibility scoring system
- Feature comparison display
- Search and filter capabilities
- Automatic approval routing for significant price changes ($50+ threshold)
- Request tracking system
- Complete audit trail
- Multi-item substitution support
- Merchant notification system

---

## 7. Supplier Return Flow

### Purpose
Complete workflow for returning defective or incorrect items to suppliers. Includes supplier selection, item selection with quantity management, review summary, and return label generation.

### Location
`src/components/flows/return/SupplierReturnFlow.tsx`

### Props

```typescript
interface SupplierReturnFlowProps {
  order: SupplierReturnOrder;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  asPage?: boolean; // Can render as dialog or full page
}

interface SupplierReturnOrder {
  id: string;
  merchantSource: string;
  itemsReturned: number;
}
```

### User Interactions

#### Step 1: Select Supplier
- **Supplier Search:**
  - Dropdown with integrated search
  - Search by name, ID, or location
  - Real-time filtering

- **Supplier Information Display:**
  - Supplier name
  - Supplier ID badge
  - Location with map pin icon
  - Email with mail icon
  - Phone with phone icon
  - Blue themed info card

- **Mock Suppliers Available:**
  - TechParts Distribution (Chicago, IL)
  - Global Electronics Supply (Los Angeles, CA)
  - Prime Hardware Solutions (Houston, TX)
  - Quality Components Inc (Atlanta, GA)
  - Express Tech Wholesale (Phoenix, AZ)
  - Reliable Parts Co (Seattle, WA)

- **Continue Button:**
  - Disabled until supplier selected
  - Gradient blue/purple styling

#### Step 2: Select Items to Return
- **Supplier Context:**
  - Selected supplier badge
  - Item count display

- **Item Selection Table:**
  - Checkbox for each item
  - Item name
  - SKU
  - Damage (In Warranty) quantity badge:
    - Red badge if > 0
    - Gray outline if 0
  - Items with 0 damage disabled and grayed out

- **Quantity Controls (for selected items):**
  - Purple-themed quantity section
  - Minus button
  - Number input field (center-aligned)
  - Plus button
  - "of X available" text
  - Validation: Cannot exceed available quantity

- **Item Details:**
  - Product image placeholder
  - Full product name
  - SKU reference
  - Available return quantity

- **Selection Summary:**
  - Total items selected count
  - Real-time quantity updates

#### Step 3: Review Summary
- **Supplier Details Card (Blue themed):**
  - Supplier name
  - Supplier ID
  - Location with icon
  - Phone with icon
  - Email with icon

- **Items Being Returned Card:**
  - Purple package icon
  - Total items badge
  - Item list with:
    - Product name
    - SKU
    - Quantity badge (purple themed)

- **Return Information:**
  - Return ID (from order)
  - Gray background card

- **Confirm Button:**
  - "Confirm and Generate Return Label"
  - Gradient blue/purple styling

#### Step 4: Generate Return Label
- **Success Display:**
  - Large green checkmark icon
  - "Return Label Generated Successfully" title
  - Description text

- **Return Summary Card:**
  - Supplier name
  - Return ID
  - Label number (SUP-RET-YYYY-XXXXX format)
  - Total items count
  - Item details dropdown:
    - Each item with quantity badge
    - Compact display

- **Action Buttons:**
  - Print Label (printer icon)
  - Download PDF (file icon)
  - Both buttons equal width, outlined

- **Complete Button:**
  - "Complete and Notify Supplier"
  - Checkmark icon
  - Gradient blue/purple styling

### State Management

```typescript
// Step management (accordion-based)
const [openAccordion, setOpenAccordion] = useState<string>("step-1");
const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

// Supplier selection
const [selectedSupplierId, setSelectedSupplierId] = useState<string>("");
const [supplierSearchQuery, setSupplierSearchQuery] = useState("");

// Item selection
const [selectedItemIds, setSelectedItemIds] = useState<Set<string>>(new Set());
const [itemReturnQtys, setItemReturnQtys] = useState<ItemReturnQty[]>([]);

// Return label
const [returnLabel] = useState(() => {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `SUP-RET-${year}-${randomNum}`;
});
const [returnLabelGenerated, setReturnLabelGenerated] = useState(false);
```

### Related Flows
- **Inventory Management**: Updates damage inventory counts
- **Supplier Relations**: Notifies supplier of return
- **Return Handling Flow**: May receive items from return handling
- **Quality Control**: Documents defective items for supplier feedback

### Key Features
- Accordion-based step navigation with completion indicators
- Comprehensive supplier database with full contact information
- Damage (In Warranty) inventory tracking
- Granular quantity control for each item
- Automatic return label generation (SUP-RET-YYYY-XXXXX format)
- Print and download capabilities
- Dual render modes (dialog or full page)
- Real-time validation and error prevention
- Cannot select items with no damage inventory
- Cannot exceed available return quantities
- Complete audit trail with system actions logged
- Supplier notification on completion

---

## 8. Unpacking Flow

### Purpose
Systematic workflow for unpacking cancelled order items with workspace setup, item-by-item unpacking, condition assessment, and comprehensive documentation.

### Location
`src/components/flows/return/UnpackingFlow.tsx`

### Props

```typescript
interface UnpackingFlowProps {
  cancellationOrder: CancellationOrder;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}
```

### User Interactions

#### Step 1: Setup Workspace
- **Cancellation Details:**
  - Cancellation ID
  - Merchant name

- **Unpacking Location Selection:**
  - Inspection Area 1
  - Inspection Area 2
  - Returns Processing Bay
  - Quality Control Station

- **Items to Unpack Preview:**
  - Item cards showing:
    - Product name
    - SKU
    - Packaging type (Original Box, Bubble Wrap)
    - Quantity badge
    - "Ready for unpacking" status

- **Setup Checklist:**
  - Workspace is clean and organized
  - Tools and documentation ready
  - Items are accessible and identifiable
  - All checkboxes must be completed

- **Setup Notes:**
  - Text area for observations
  - Workspace setup documentation
  - Pre-unpacking condition notes

#### Step 2: Unpack and Inspect Items
- **Item Unpacking Cards:**
  - Product name and SKU
  - Expected quantity
  - Status badge:
    - Complete (green) - All items unpacked
    - In Progress (secondary) - Partial unpacking
    - Not Started (outline) - No items unpacked

- **Unpacking Controls:**
  - Minus button
  - Number input (center-aligned)
  - Plus button
  - "/ X" total quantity display
  - Min: 0, Max: expected quantity

- **Condition Assessment (shown after items unpacked):**

  **Physical Condition Checklist:**
  - Items undamaged
  - All components present
  - Original packaging intact

  **Overall Condition Dropdown:**
  - Excellent
  - Good
  - Fair
  - Poor
  - Damaged

  **Item Notes:**
  - Specific observations
  - Damage documentation
  - Missing component notes

- **Progress Statistics:**
  - Items Unpacked (blue card, shows count)
  - Items in Good Condition (green card, excellent/good count)
  - Items with Issues (red card, poor/damaged count)

- **Warning Alert:**
  - Reminder to document damages thoroughly
  - Usage for inventory and merchant communication

#### Step 3: Document Results
- **Unpacking Summary:**
  - Cancellation ID
  - Total items expected
  - Items unpacked count
  - Items in good condition (green)
  - Items with issues (red)

- **Processing Status:**
  - Workspace prepared (checkmark)
  - Items unpacked and inspected (checkmark)
  - Ready for documentation (clock icon)

- **Next Steps Cards:**

  **Inventory Update:**
  - Package icon
  - "Items will be updated in inventory system"

  **Documentation:**
  - File text icon
  - "Unpacking report will be generated"

  **Issue Resolution:**
  - Alert triangle icon
  - "Damaged items will be flagged for review"

- **Final Documentation:**
  - Unpacking completion summary
  - Overall assessment
  - Significant findings
  - Recommendations
  - Multi-line text area

- **Complete Button:**
  - Green themed
  - Checkmark icon
  - "Complete Unpacking Process"

- **Final Warning:**
  - Completion will finalize process
  - Updates all relevant systems
  - Ensure proper documentation before proceeding

### State Management

```typescript
// Step tracking
const [currentStep, setCurrentStep] = useState(0);
const [completedSteps, setCompletedSteps] = useState<number[]>([]);

// Workspace setup
const [unpackingLocation, setUnpackingLocation] = useState("");
const [notes, setNotes] = useState("");

// Item unpacking
const [unpackedItems, setUnpackedItems] = useState<Record<string, number>>({});

// Condition tracking
const [itemConditions, setItemConditions] = useState<Record<string, ItemCondition>>({});

interface ItemCondition {
  undamaged?: boolean;
  complete?: boolean;
  packaging?: boolean;
  overall?: string;
  notes?: string;
}
```

### Related Flows
- **Cancellation Order Management**: Processes items from cancelled orders
- **Inventory Management**: Updates inventory based on unpacking results
- **Quality Control**: Documents condition for quality metrics
- **Return Handling Flow**: May feed damaged items to return processing

### Key Features
- 3-step systematic unpacking workflow
- Workspace preparation and safety checklist
- Item-by-item quantity tracking
- Progressive condition assessment (only shown after unpacking)
- Real-time statistics dashboard
- Physical and cosmetic condition checklists
- Overall condition grading system
- Item-specific note-taking
- Processing status indicators
- Next steps visualization
- Final summary and documentation
- Validation before completion
- Inventory system integration preparation

---

## Domain Summary

### Return Domain Overview

The Return domain is a comprehensive system for managing all aspects of returned merchandise, from initial damage reporting through final disposition. It encompasses 8 specialized workflows that handle different return scenarios:

1. **Damage Report Flow** - Internal damage and issue reporting
2. **Merchant Return Flow** - Processing returns from merchants
3. **Return Handling Flow** - End-to-end return processing
4. **Return Inspection Flow** - Quality inspection and scoring
5. **Return Process Flow** - Simplified return processing
6. **Substitution Request Flow** - Product substitution management
7. **Supplier Return Flow** - Returning items to suppliers
8. **Unpacking Flow** - Systematic unpacking of returns

### Common Patterns

#### Multi-Step Workflows
All return flows use step-based progression with:
- Visual step indicators
- Progress bars
- Validation at each step
- Back/Next navigation
- Step completion tracking

#### State Management Pattern
```typescript
// Common state structure
const [currentStep, setCurrentStep] = useState(0);
const [completedSteps, setCompletedSteps] = useState<number[]>([]);
const [formData, setFormData] = useState({});
const [notes, setNotes] = useState("");
```

#### Documentation Requirements
- Notes/comments at each step
- Photo documentation support
- Condition assessment
- Final summary generation

#### Role-Based Access
- Props include `currentRole` for permission checks
- Certain actions require manager approval
- Role-specific workflow visibility

### Data Flow Architecture

```
Merchant/Warehouse → Return Initiation
                  ↓
            Return Processing
                  ↓
     ┌────────────┼────────────┐
     ↓            ↓            ↓
  Restock      Repair      Disposal
     ↓            ↓            ↓
  Inventory   Workshop   Disposal Queue
     ↓            ↓            ↓
     └────────────┴────────────┘
                  ↓
          Inventory Update
                  ↓
           ERP Sync
```

### Integration Points

#### Internal Systems
- **Inventory Management**: Stock level updates, location tracking
- **Order Management**: Return linking, order status updates
- **Quality Control**: Inspection data, quality metrics
- **Warehouse Management**: Location routing, tag generation
- **ERP System**: Financial records, merchant credits

#### External Communication
- **Merchant Notifications**: Return status, approval requests
- **Supplier Communication**: Return authorization, RMA creation
- **Manager Alerts**: Approval requests, critical issues
- **System Notifications**: Email, SMS, in-app notifications

### Key Metrics & Reporting

#### Return Processing Metrics
- Average processing time per return
- Inspection pass/fail rates
- Routing distribution (restock/repair/disposal)
- Value at risk totals

#### Quality Metrics
- Functionality scores
- Condition assessment distribution
- Common failure points
- Supplier quality trends

#### Operational Metrics
- Returns per merchant
- Processing efficiency
- Exception rates
- Approval turnaround times

### Business Rules

#### Validation Rules
1. **Barcode Verification**: Returns must match authorized return orders
2. **Quantity Validation**: Cannot exceed original order quantities
3. **Condition Requirements**: Minimum condition standards for restocking
4. **Approval Thresholds**: High-value items require manager approval
5. **Price Difference Limits**: Substitutions >$50 require merchant approval

#### Routing Logic
```typescript
if (condition === "resellable" && functionalityTest === "pass") {
  route = "restock";
} else if (condition === "repairable" && cosmeticDamage === "minor") {
  route = "repair";
} else if (condition === "damaged" || functionalityTest === "fail") {
  route = "disposal";
}
```

#### Approval Requirements
- Disposal routing requires manager approval
- High-value returns (>$500) require manager review
- Supplier returns require purchase manager approval
- Substitutions with price increases require merchant approval

### Error Handling

#### Exception Types
1. **Verification Failures**: Barcode mismatch, unauthorized returns
2. **Condition Issues**: Unexpected damage, missing components
3. **Inventory Discrepancies**: Quantity mismatches
4. **System Errors**: ERP sync failures, label generation errors

#### Recovery Actions
- Manager override capability
- Manual entry fallback options
- Retry mechanisms for system operations
- Exception queues for review

### Best Practices

#### For Users
1. Complete all required fields before progression
2. Document thoroughly with photos and notes
3. Verify item condition accurately
4. Follow routing recommendations
5. Escalate unusual cases promptly

#### For Developers
1. Maintain consistent state management patterns
2. Implement proper validation at each step
3. Provide clear user feedback
4. Handle edge cases gracefully
5. Log all actions for audit trail

---

## Integration Points

### Inventory Management System
- **Update Operations:**
  - Stock level adjustments (restock, damage, disposal)
  - Location updates (zone routing)
  - Condition status changes
  - Reserve/unreserve operations

- **Data Exchange:**
  - Real-time stock checks
  - Location availability
  - Item condition records

### Order Management System
- **Return Linking:**
  - Original order association
  - Return order creation
  - Replacement order generation

- **Status Updates:**
  - Return initiated
  - Return processing
  - Return completed
  - Refund processed

### ERP System
- **Financial Operations:**
  - Merchant credit processing
  - Inventory value adjustments
  - Cost allocation (repair, disposal)

- **Data Synchronization:**
  - Return RMA records
  - Financial transactions
  - Supplier return authorizations

### Quality Control System
- **Inspection Data:**
  - Visual inspection results
  - Functional test results
  - Condition scores
  - Photo documentation

- **Quality Metrics:**
  - Pass/fail rates
  - Common defect tracking
  - Supplier quality scores

### Notification System
- **Email Notifications:**
  - Return confirmations
  - Approval requests
  - Status updates
  - Exception alerts

- **SMS Alerts:**
  - Critical issues
  - Manager approvals
  - High-value returns

### Supplier Management System
- **Return Authorizations:**
  - RMA creation
  - Return label generation
  - Supplier notifications

- **Quality Feedback:**
  - Defect reporting
  - Damage patterns
  - Return reason analysis

### Warehouse Management System
- **Physical Operations:**
  - Tag generation
  - Location routing
  - Zone management
  - Movement tracking

- **Resource Allocation:**
  - Workspace assignment
  - Equipment availability
  - Staff assignment

---

**Document End**

For additional information or workflow clarifications, please refer to the individual flow component files or contact the development team.

---

**Revision History:**
- v1.0.0 (2025-11-26): Initial comprehensive documentation of all return flows
