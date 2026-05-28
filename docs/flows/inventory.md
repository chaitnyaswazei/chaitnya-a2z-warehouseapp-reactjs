# Inventory Flows Documentation

**A2Z POS Warehouse Management Application**
**Version**: 1.0.0
**Last Updated**: 2025-11-26

---

## Table of Contents

1. [Overview](#overview)
2. [Flow Components](#flow-components)
   - [AddItemFlow](#1-additemflow)
   - [AdjustStockFlow](#2-adjuststockflow)
   - [ArchiveItemFlow](#3-archiveitemflow)
   - [BulkUpdateFlow](#4-bulkupdateflow)
   - [CheckInventoryFlow](#5-checkinventoryflow)
   - [ConfigureInventoryFlow](#6-configureinventoryflow)
   - [DeleteItemFlow](#7-deleteitemflow)
   - [EditItemFlow](#8-edititemflow)
   - [ExportInventoryFlow](#9-exportinventoryflow)
   - [FilterCategoryFlow](#10-filtercategoryflow)
   - [FilterInventoryFlow](#11-filterinventoryflow)
   - [FilterLocationFlow](#12-filterlocationflow)
   - [FilterStockStatusFlow](#13-filterstockstatusflow)
3. [Common Patterns](#common-patterns)
4. [Integration Guide](#integration-guide)

---

## Overview

This document provides comprehensive documentation for the 13 inventory management flows in the A2Z POS Warehouse Management Application. These flows handle all core inventory operations including item management, stock adjustments, filtering, archiving, and configuration.

### Key Features

- **Role-Based Access Control**: All flows respect user roles (fulfillment-staff, warehouse-manager, super-admin)
- **Comprehensive Validation**: Multi-step validation with confirmation screens
- **Real-time Updates**: Immediate feedback with toast notifications
- **Progressive Disclosure**: Complex operations broken into manageable steps
- **Responsive Design**: Optimized for desktop and tablet usage

---

## Flow Components

### 1. AddItemFlow

**Purpose**: Enables users to add new inventory items to the warehouse system with complete product information, pricing, and stock management settings.

**Location**: `src/components/flows/inventory/AddItemFlow.tsx`

#### Props

```typescript
interface AddItemFlowProps {
  onBack: () => void;        // Navigate back to previous screen
  onClose: () => void;       // Close the flow and return to main view
  currentRole: UserRole;     // Current user's role for permission checks
}
```

#### User Interactions

1. **SKU Generation**:
   - User can manually enter SKU or auto-generate
   - Auto-generated SKUs use format: `{CATEGORY_PREFIX}-{RANDOM_6_CHARS}`
   - SKU field must be filled before other fields are enabled

2. **Basic Information**:
   - Item Name (required)
   - SKU (required)
   - Category (required) - Select from predefined categories
   - Supplier (optional)
   - Description (optional)
   - Warranty Period (optional)

3. **Pricing**:
   - Unit Cost (required)
   - Sell Price (optional)
   - Real-time margin calculation displayed when both prices entered

4. **Stock Levels**:
   - Minimum Stock (required)
   - Maximum Stock (required)
   - Reorder Point (required)
   - Initial Quantity (optional)
   - Storage Location (optional)

5. **Submission**:
   - Form validates all required fields
   - Shows loading state during submission
   - Displays success toast notification
   - Automatically closes flow on successful addition

#### State Management

```typescript
const [formData, setFormData] = useState({
  name: "",
  sku: "",
  category: "",
  description: "",
  supplier: "",
  warranty: "",
  cost: "",
  sellPrice: "",
  minStock: "",
  maxStock: "",
  reorderPoint: "",
  location: "",
  initialQty: ""
});
const [isSubmitting, setIsSubmitting] = useState(false);
```

#### Related Flows

- **EditItemFlow**: Edit existing items
- **CheckInventoryFlow**: View added items
- **FilterCategoryFlow**: Filter by categories set during item creation

---

### 2. AdjustStockFlow

**Purpose**: Allows authorized users to make manual adjustments to inventory stock levels with reason tracking and validation.

**Location**: `src/components/flows/inventory/AdjustStockFlow.tsx`

#### Props

```typescript
interface AdjustStockFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

1. **Item Information Display**:
   - Shows current stock level prominently
   - Displays SKU and location
   - Calculates and shows new stock level in real-time

2. **Stock Adjustment**:
   - Increment/decrement buttons for quick adjustments
   - Manual numeric input for specific quantities
   - Supports both positive (increase) and negative (decrease) adjustments
   - Prevents adjustments that would result in negative stock

3. **Reason Selection** (required):
   - Damaged Items
   - Found Stock
   - Lost/Missing
   - Received Shipment
   - Merchant Return
   - Count Correction
   - Transfer
   - Other

4. **Notes Field**:
   - Optional text area for additional context
   - Supports multi-line explanations

5. **Visual Feedback**:
   - Color-coded alerts (green for increase, red for decrease)
   - Clear indication of stock change impact

#### State Management

```typescript
const [selectedItem, setSelectedItem] = useState({
  name: string,
  sku: string,
  currentStock: number,
  location: string
});
const [adjustment, setAdjustment] = useState(0);
const [reason, setReason] = useState("");
const [notes, setNotes] = useState("");
```

#### Related Flows

- **CheckInventoryFlow**: View adjustment history
- **ConfigureInventoryFlow**: Configure adjustment permissions

---

### 3. ArchiveItemFlow

**Purpose**: Provides a comprehensive multi-step process for archiving inventory items with impact assessment, data preservation options, and full audit trail.

**Location**: `src/components/flows/inventory/ArchiveItemFlow.tsx`

#### Props

```typescript
interface ArchiveItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: InventoryItem | null;
}
```

#### User Interactions

**Step 1: Archive Reason**
- Select from predefined reasons:
  - Product Discontinued (High impact)
  - Low Demand (Medium impact)
  - Technology Obsolete (High impact)
  - Seasonal Item (Low impact)
  - Quality Issues (Critical impact)
  - Supplier Change (Medium impact)
  - Compliance Issues (Critical impact)
  - Other Reason (Variable impact)
- Custom reason field for "Other"
- Shows approval requirements based on severity

**Step 2: Archive Options**
- Data Preservation Options:
  - Preserve Item Data (checkbox, default: true)
  - Preserve Transaction History (checkbox, default: true)
  - Notify Stakeholders (checkbox, default: true)
- Additional fields:
  - Replacement SKU (optional)
  - Transfer Location (optional)
  - Archive Notes (optional text area)

**Step 3: Impact Assessment**
- Displays severity level (Critical/High/Medium/Low)
- Shows business impact:
  - Current stock count
  - Total movements
  - Monthly sales average
  - Days since created
- System impact summary:
  - Database records affected
  - Historical data impact
  - Reporting implications
- Critical impact warnings for high-risk operations

**Step 4: Final Confirmation**
- Summary of all selections
- Archive options review
- Final confirmation prompt
- Submit button to complete archival

**Success Screen**:
- Archive summary with timestamp
- Data handling summary
- Next steps and important information
- Option to view archived items

#### State Management

```typescript
interface ArchivalData {
  reason: string;
  customReason?: string;
  preserveData: boolean;
  preserveHistory: boolean;
  notifyStakeholders: boolean;
  scheduledDate?: string;
  notes?: string;
  replacementSku?: string;
  transferLocation?: string;
}

const [currentStep, setCurrentStep] = useState(0);
const [isSubmitting, setIsSubmitting] = useState(false);
const [submitted, setSubmitted] = useState(false);
const [archivalData, setArchivalData] = useState<ArchivalData>({...});
```

#### Related Flows

- **DeleteItemFlow**: Permanent deletion alternative
- **CheckInventoryFlow**: View archived items with filter

---

### 4. BulkUpdateFlow

**Purpose**: Enables efficient bulk operations on multiple devices/items with comprehensive device selection, update type configuration, and progress tracking.

**Location**: `src/components/flows/inventory/BulkUpdateFlow.tsx`

#### Props

```typescript
interface BulkUpdateFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Step 1: Select Devices**
- Search bar for filtering devices
- Status filter dropdown (All/Online/Offline/Maintenance)
- Device list with details:
  - Device name and serial number
  - Type badge
  - Status badge
  - Health indicator
  - Location and assigned technician
- Checkbox selection for individual devices
- Select All / Deselect All quick actions
- Selection summary panel
- Import List button for batch selection

**Step 2: Select Update Type**
- Grid of update type cards:
  1. **Firmware Update**: Version selection, force update, scheduling
  2. **Assignment Update**: Technician, location, merchant changes
  3. **Configuration Update**: Config profiles, timezone, language
  4. **Maintenance Status**: Schedule and status updates
  5. **Security Update**: Security levels, certificates, access control
  6. **Tags & Labels**: Device tags, department, priority
- Each card shows:
  - Icon and title
  - Description
  - Available configuration fields
- Compatibility check for selected devices

**Step 3: Configure & Apply**
- Dynamic form fields based on update type
- Update preview showing:
  - Number of devices
  - Estimated time
  - Expected success rate
- Affected devices list
- Important notes and warnings
- Processing progress bar during execution

**Step 4: Results**
- Success/failure summary statistics
- Detailed results table showing:
  - Device details
  - Status (success/failed)
  - Status message
  - Retry option for failures
  - Details view option
- Export results options (Download Report, CSV Export)

#### State Management

```typescript
const [currentStep, setCurrentStep] = useState(1);
const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
const [updateType, setUpdateType] = useState("");
const [searchQuery, setSearchQuery] = useState("");
const [statusFilter, setStatusFilter] = useState("all");
const [isProcessing, setIsProcessing] = useState(false);
const [processingProgress, setProcessingProgress] = useState(0);
const [updateResults, setUpdateResults] = useState<any[]>([]);
```

#### Related Flows

- **EditItemFlow**: Individual item updates
- **ConfigureInventoryFlow**: System-wide configuration

---

### 5. CheckInventoryFlow

**Purpose**: Comprehensive inventory inspection and management interface with detailed item views, movement tracking, adjustment history, and real-time stock information.

**Location**: `src/components/flows/inventory/CheckInventoryFlow.tsx`

#### Props

```typescript
interface CheckInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Main View**:
- Quick Stats Dashboard:
  - In Stock count (green)
  - Low Stock count (yellow)
  - Out of Stock count (red)
  - Overstocked count (blue)

- Search and Filters:
  - Search by SKU, name, or location
  - Category filter dropdown
  - Status filter dropdown
  - Clear filters button
  - Refresh button

- Inventory Cards Grid:
  - Item name and SKU badge
  - Category label
  - Status badge with icon
  - Stock level progress bar
  - Key metrics (Available, Reserved, Min stock, Location)
  - Details button

**Item Details Modal** (3 Tabs):

**Tab 1: Overview**
- Current Stock (large display)
- Available Stock (green)
- Reserved Stock (orange)
- Min/Max/Reorder levels
- Average daily usage
- Last received date
- Supplier information
- Unit cost

**Tab 2: Movement History**
- Movement summary statistics (Inbound, Outbound, Transfers)
- Chronological movement records showing:
  - Movement type icon and badge
  - Quantity change
  - Reason
  - Timestamp and user
  - Reference number
  - Source/destination
  - Notes
  - Stock level transition (before → after)
- Movement analytics:
  - Total inbound/outbound
  - Average movements per day

**Tab 3: Adjustment History**
- Adjustment summary (Increases, Decreases, Total Value)
- Detailed adjustment records:
  - Adjustment type and quantity
  - Reason and category
  - User and approver
  - Timestamp
  - Notes
  - Financial impact
  - Stock level transition
- Adjustment analytics:
  - Total added/removed
  - Category breakdown
- New adjustment interface (role-restricted):
  - Stock adjustment controls
  - Reason selection
  - Quick save functionality

#### State Management

```typescript
const [searchTerm, setSearchTerm] = useState("");
const [categoryFilter, setCategoryFilter] = useState("all");
const [statusFilter, setStatusFilter] = useState("all");
const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
const [isLoading, setIsLoading] = useState(true);
const [isUpdating, setIsUpdating] = useState(false);
const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
const [adjustmentQuantity, setAdjustmentQuantity] = useState(0);
const [adjustmentReason, setAdjustmentReason] = useState("");
```

#### Related Flows

- **AdjustStockFlow**: Make stock adjustments
- **EditItemFlow**: Edit item details
- **FilterInventoryFlow**: Advanced filtering
- **FilterCategoryFlow**: Category-specific filtering

---

### 6. ConfigureInventoryFlow

**Purpose**: System-wide inventory management configuration with settings for automation, notifications, security, and performance optimization.

**Location**: `src/components/flows/inventory/ConfigureInventoryFlow.tsx`

#### Props

```typescript
interface ConfigureInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Tab 1: General Settings**
- Auto Reorder toggle (enable/disable automatic reorder alerts)
- Low Stock Threshold (percentage input)
- Critical Stock Threshold (percentage input)
- Maximum Inventory Age (days input with description)

**Tab 2: Notifications**
- Email Notifications toggle
- SMS Notifications toggle
- Manager Notifications toggle (for critical issues)
- Reorder Alerts toggle (automatic notifications)

**Tab 3: Security**
- Audit Trail toggle (log all inventory changes)
- Access Logging toggle (log user access and actions)
- Data Retention period (days input)
- Backup Frequency dropdown (Hourly/Daily/Weekly)

**Tab 4: Performance**
- Batch Processing Size (number input)
- Sync Interval (minutes input)
- Enable Caching toggle (cache frequently accessed data)
- Data Compression toggle (compress data for storage)

**Save Actions**:
- Cancel button (returns without saving)
- Save Configuration button (with loading state)
- Success toast notification on save

#### State Management

```typescript
const [settings, setSettings] = useState({
  // General Settings
  autoReorderEnabled: true,
  lowStockThreshold: "20",
  criticalStockThreshold: "5",
  maxInventoryAge: "90",

  // Notifications
  emailNotifications: true,
  smsNotifications: false,
  managerNotifications: true,
  reorderAlerts: true,

  // Security
  auditTrail: true,
  accessLogging: true,
  dataRetention: "365",
  backupFrequency: "daily",

  // Performance
  batchSize: "100",
  syncInterval: "5",
  cacheEnabled: true,
  compressionEnabled: true
});
const [isSaving, setIsSaving] = useState(false);
```

#### Related Flows

- **CheckInventoryFlow**: View effects of configuration changes
- **AdjustStockFlow**: Configuration affects adjustment workflows

---

### 7. DeleteItemFlow

**Purpose**: Secure, multi-step permanent deletion process with comprehensive warnings, business impact assessment, and confirmation requirements to prevent accidental data loss.

**Location**: `src/components/flows/inventory/DeleteItemFlow.tsx`

#### Props

```typescript
interface DeleteItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: InventoryItem | null;
}
```

#### User Interactions

**Step 1: Deletion Reason**
- Radio button selection from:
  - Duplicate Entry (Medium risk, no approval)
  - Data Entry Error (Medium risk, no approval)
  - Never Used/Sold (Low risk, no approval)
  - Regulatory Compliance (Critical risk, approval required)
  - Security Concern (Critical risk, approval required)
  - Legal Requirement (Critical risk, approval required)
  - System Cleanup (Low risk, conditional approval)
  - Other Reason (High risk, approval required with custom explanation)
- Each reason shows:
  - Severity badge (Critical/High/Medium/Low)
  - Approval requirement indicator
- Custom reason text area for "Other"

**Step 2: Impact Assessment**
- Severity level alert (color-coded)
- Business Impact Analysis:
  - Inventory impact (units and value to be removed)
  - Orders impact (linked orders count)
  - Reservations impact (active reservations count)
  - History impact (transaction records affected)
- Item Statistics:
  - Total value
  - Total movements
  - Linked orders
  - Active reservations
- System Impact:
  - Database records
  - Historical data
  - Reporting effects

**Step 3: Deletion Options**
- Data Handling Options:
  - Create Data Backup (checkbox, recommended)
  - Notify Stakeholders (checkbox)
  - Permanent Deletion (checkbox, red warning)
- Manager Approval Code (if required)
- Deletion Notes (text area)

**Step 4: Final Confirmation**
- Confirmation Requirements:
  - "I understand consequences" checkbox
  - Type exact phrase to confirm (e.g., "DELETE PT-PRO-2024")
- Summary Review:
  - Item details
  - Deletion reason
  - Risk level
  - Final stock count
  - User performing deletion
  - Data backup status
- Critical final warning with bullet points

**Success Screen**:
- Success confirmation
- Deletion summary (item, reason, quantity, value, user, timestamp)
- Data handling summary (backup status, history marking, stakeholder notifications)
- Important reminders
- Download deletion report option

#### State Management

```typescript
interface DeletionData {
  reason: string;
  customReason?: string;
  confirmationPhrase: string;
  backupData: boolean;
  notifyStakeholders: boolean;
  notes?: string;
  permanentDelete: boolean;
  understandConsequences: boolean;
  managerApproval?: string;
}

const [currentStep, setCurrentStep] = useState(0);
const [isSubmitting, setIsSubmitting] = useState(false);
const [submitted, setSubmitted] = useState(false);
const [deletionData, setDeletionData] = useState<DeletionData>({...});
```

#### Related Flows

- **ArchiveItemFlow**: Non-destructive alternative to deletion
- **CheckInventoryFlow**: Verify deletion completion

---

### 8. EditItemFlow

**Purpose**: Modify existing inventory item details including basic information, pricing, receiving data, and stock management settings.

**Location**: `src/components/flows/inventory/EditItemFlow.tsx`

#### Props

```typescript
interface EditItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Section 1: Basic Information**
- Item Name (required, with icon)
- Category dropdown (required)
- SKU field (required) with:
  - Manual entry
  - Auto-generate button
- Supplier dropdown (optional)
- Description text area (optional, 3 rows)
- Warranty Period dropdown (optional)

**Section 2: Pricing & Cost**
- Unit Cost (required, numeric input with step 0.01)
- Sell Price (optional, numeric input with step 0.01)

**Section 3: Receiving Information**
- Received Date (required, date input)
- Quantity (required, numeric input)
- Received By dropdown (required, staff member selection)

**Section 4: Stock Management**
- Minimum Stock (required, numeric input)
- Maximum Stock (required, numeric input)
- Reorder Point (required, numeric input)
- Storage Location (optional, formatted as Zone-Aisle-Shelf-Bin)

**Save Actions**:
- Save Changes button (validates all required fields)
- Shows loading state during submission
- Success toast on completion
- Automatic close on success

#### State Management

```typescript
const [formData, setFormData] = useState({
  name: string,
  sku: string,
  category: string,
  description: string,
  supplier: string,
  warranty: string,
  cost: string,
  sellPrice: string,
  minStock: string,
  maxStock: string,
  reorderPoint: string,
  location: string,
  orderReceivedDate: string,
  qty: string,
  receivedBy: string
});
const [isSubmitting, setIsSubmitting] = useState(false);
```

#### Related Flows

- **AddItemFlow**: Create new items with similar fields
- **CheckInventoryFlow**: View edited items
- **AdjustStockFlow**: Adjust stock after editing

---

### 9. ExportInventoryFlow

**Purpose**: Multi-step inventory data export wizard with format selection, field customization, filtering options, and progress tracking.

**Location**: `src/components/flows/inventory/ExportInventoryFlow.tsx`

#### Props

```typescript
interface ExportInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Step 1: Format & Filters**
- Export Format Card:
  - CSV (.csv)
  - Excel (.xlsx)
  - PDF Report (.pdf)

- Data Filters Card:
  - Category dropdown (All Categories or specific)
  - Stock Status dropdown (All Status or specific)
  - Location dropdown (All Locations or specific)

- Configure Fields button to proceed

**Step 2: Field Selection**
- Available Fields grid (2 columns):
  - Required fields (marked with *, cannot be unchecked):
    - SKU
    - Product Name
  - Optional fields:
    - Category
    - Current Stock
    - Reserved Stock
    - Available Stock
    - Reorder Level
    - Storage Location
    - Supplier
    - Unit Cost
    - Total Value
    - Received Date
    - Received By
    - Warranty Period

- Export Summary panel:
  - Selected format
  - Estimated record count
  - Number of fields selected
  - Estimated file size

- Actions:
  - Back to Filters button
  - Start Export button (disabled if no fields selected)

**Step 3: Processing**
- Export progress display:
  - Download icon animation
  - "Generating Export" title
  - Processing message
  - Progress bar (0-100%)
  - Record count progress
  - Estimated time remaining

**Step 4: Completion**
- Success confirmation:
  - Green checkmark icon
  - "Export Completed" title
  - Success message

- File Details Card:
  - File icon
  - Generated filename with date
  - Record count and field count
  - Download button with gradient styling

#### State Management

```typescript
const [step, setStep] = useState(1);
const [exportFormat, setExportFormat] = useState("csv");
const [selectedFields, setSelectedFields] = useState<string[]>([
  "sku", "name", "category", "quantity", "location"
]);
const [filters, setFilters] = useState({
  category: "all",
  stockStatus: "all",
  location: "all"
});
const [isExporting, setIsExporting] = useState(false);
const [exportProgress, setExportProgress] = useState(0);
```

#### Related Flows

- **FilterInventoryFlow**: Advanced filtering before export
- **CheckInventoryFlow**: Select items to export

---

### 10. FilterCategoryFlow

**Purpose**: Hierarchical category and subcategory filtering interface with search, selection tracking, and quick action controls.

**Location**: `src/components/flows/inventory/FilterCategoryFlow.tsx`

#### Props

```typescript
interface FilterCategoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Search Bar**:
- Real-time search across category names and subcategories
- Search icon indicator

**Selection Summary** (when filters active):
- Count of selected filters
- Badge display of selected categories (secondary badges)
- Badge display of selected subcategories (outline badges)
- Clear button

**Quick Actions**:
- Select All / Deselect All toggle button
- Clear Filters button

**Category Cards**:
Each category displays:
- Category icon (colored based on selection state)
- Category name and description
- Item count badge
- Selection checkbox
- Subcategory grid (2 columns):
  - Individual checkboxes for each subcategory
  - Subcategory labels

Available Categories:
1. **POS Terminals** (145 items)
   - Touch Screen, Traditional, Mobile, Tablet-based
2. **Receipt Printers** (89 items)
   - Thermal, Dot Matrix, Inkjet, Wireless
3. **Barcode Scanners** (156 items)
   - Handheld, Fixed Mount, 2D, 1D, Bluetooth
4. **Cash Drawers** (67 items)
   - Standard, Heavy Duty, Compact, Locking
5. **Payment Devices** (203 items)
   - Card Readers, PIN Pads, NFC, EMV, Contactless
6. **Accessories** (324 items)
   - Stands, Mounts, Covers, Cases, Tools
7. **Cables & Connectors** (445 items)
   - USB, Serial, Ethernet, Power, Audio

**Action Buttons**:
- Cancel button (returns to previous view)
- Apply Filter button (shows count, disabled if no selection)

#### State Management

```typescript
const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
const [searchTerm, setSearchTerm] = useState("");
```

#### Related Flows

- **FilterInventoryFlow**: Combined with other filters
- **CheckInventoryFlow**: Apply category filters to inventory view

---

### 11. FilterInventoryFlow

**Purpose**: Comprehensive advanced filtering interface with multiple filter dimensions including categories, stock status, locations, price ranges, quantity ranges, and quick filter presets.

**Location**: `src/components/flows/inventory/FilterInventoryFlow.tsx`

#### Props

```typescript
interface FilterInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Search Bar**:
- Search within filtered results
- Real-time filtering

**Active Filters Panel** (when filters applied):
- Filter count display
- Active filter badges with remove buttons
- Clear All button

**Categories Card**:
- Checkbox list:
  - POS Terminals
  - Receipt Printers
  - Barcode Scanners
  - Cash Drawers
  - Payment Devices
  - Accessories
  - Cables

**Stock Status Card**:
- Checkbox list:
  - In Stock
  - Low Stock
  - Out of Stock
  - Overstocked
  - Reserved

**Locations Card** (Hidden for fulfillment-staff):
- Checkbox list:
  - Zone A, B, C, D
  - Receiving
  - Shipping
  - Quality Control
  - Maintenance

**Suppliers Card** (Super-admin only):
- Checkbox list of supplier names

**Price Range Card** (Manager and Admin only):
- Min Price input (numeric)
- Max Price input (numeric)

**Stock Quantity Range Card**:
- Min Quantity input (numeric)
- Max Quantity input (numeric)

**Quick Filters Card**:
- Include Out of Stock Items (checkbox with icon)
- Show Low Stock Alerts (checkbox with icon, default: true)
- Show Overstocked Items (checkbox with icon)

**Action Buttons**:
- Cancel button
- Reset button (clears all filters)
- Apply Filters button (shows active count)

#### State Management

```typescript
interface FilterState {
  categories: string[];
  stockStatus: string[];
  locations: string[];
  priceRange: { min: string; max: string };
  stockRange: { min: string; max: string };
  dateRange: { from: string; to: string };
  suppliers: string[];
  showOutOfStock: boolean;
  showLowStock: boolean;
  showOverstock: boolean;
}

const [filters, setFilters] = useState<FilterState>({...});
const [searchTerm, setSearchTerm] = useState("");
const [appliedFilters, setAppliedFilters] = useState<FilterState | null>(null);
```

#### Related Flows

- **FilterCategoryFlow**: Category-specific filtering
- **FilterLocationFlow**: Location-specific filtering
- **FilterStockStatusFlow**: Stock status filtering
- **CheckInventoryFlow**: Apply combined filters

---

### 12. FilterLocationFlow

**Purpose**: Hierarchical location filtering with zone/aisle navigation, special area selection, utilization tracking, and tabbed interface for organized location management.

**Location**: `src/components/flows/inventory/FilterLocationFlow.tsx`

#### Props

```typescript
interface FilterLocationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Search Bar**:
- Real-time location search
- Searches zones, aisles, and special areas

**Selection Summary** (when locations selected):
- Total location count
- Clear button
- Badge display:
  - Zone badges (secondary style)
  - Aisle badges (outline style)
  - Special area badges (outline style)

**Tab 1: Zones & Aisles**

Zone Cards:
- Zone header with:
  - Zone checkbox (selects entire zone)
  - Building icon
  - Zone name
  - Item count and utilization percentage
  - Utilization badge (color-coded by level)
  - Item count badge

- Aisle Grid (2 columns per zone):
  - Individual aisle checkboxes
  - Aisle names
  - Item counts
  - Utilization percentages (color-coded)

Available Zones:
1. **Zone A** (85% utilized, 456 items)
   - Aisle A1 (90%), A2 (75%), A3 (95%)
2. **Zone B** (60% utilized, 234 items)
   - Aisle B1 (40%), B2 (80%)
3. **Zone C** (25% utilized, 89 items)
   - Aisle C1 (30%), C2 (20%)

**Tab 2: Special Areas**

Special Area Cards:
- Card header with:
  - Checkbox
  - MapPin icon
  - Area name
  - Specialized area description
- Item count badge
- Utilization badge (color-coded)

Available Special Areas:
- Receiving Dock (123 items, 70%)
- Shipping Area (89 items, 45%)
- Quality Control (34 items, 90%)
- Maintenance Bay (12 items, 15%)
- Returns Processing (56 items, 65%)

**Utilization Color Coding**:
- 90%+: Red (over-utilized)
- 70-89%: Yellow (high utilization)
- 50-69%: Green (optimal)
- <50%: Blue (under-utilized)

**Action Buttons**:
- Cancel button
- Reset button
- Apply Filter button (shows count, disabled if no selection)

#### State Management

```typescript
interface LocationFilter {
  selectedZones: string[];
  selectedAisles: string[];
  selectedShelves: string[];
  selectedBins: string[];
  includeEmpty: boolean;
  includeFull: boolean;
  minUtilization: number;
  maxUtilization: number;
  specificLocations: string[];
}

const [filters, setFilters] = useState<LocationFilter>({...});
const [searchTerm, setSearchTerm] = useState("");
const [activeTab, setActiveTab] = useState("zones");
```

#### Related Flows

- **FilterInventoryFlow**: Combined location filtering
- **CheckInventoryFlow**: Apply location filters to inventory

---

### 13. FilterStockStatusFlow

**Purpose**: Stock status-based filtering with visual status indicators, severity levels, item counts, and preset filter options for quick access to common stock scenarios.

**Location**: `src/components/flows/inventory/FilterStockStatusFlow.tsx`

#### Props

```typescript
interface FilterStockStatusFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Stock Status Cards**:
Each card displays:
- Status icon (colored, changes on selection)
- Status name and description
- Item count badge
- Severity level badge (Critical/High/Medium/Low)
- Click to toggle selection

Available Stock Statuses:

1. **In Stock** (847 items)
   - Icon: CheckCircle (green)
   - Description: Items with adequate stock levels
   - Severity: Low

2. **Low Stock** (156 items)
   - Icon: AlertTriangle (yellow)
   - Description: Items below reorder threshold
   - Severity: Medium

3. **Out of Stock** (23 items)
   - Icon: TrendingDown (red)
   - Description: Items with zero inventory
   - Severity: Critical

4. **Overstocked** (89 items)
   - Icon: TrendingUp (blue)
   - Description: Items exceeding maximum stock levels
   - Severity: Medium

5. **Reserved** (234 items)
   - Icon: Clock (purple)
   - Description: Items allocated to pending orders
   - Severity: Low

**Action Buttons**:
- Cancel button
- Reset button (clears all filters)
- Apply Filter button (shows selected count)

#### State Management

```typescript
interface StockStatusFilter {
  includeInStock: boolean;
  includeLowStock: boolean;
  includeOutOfStock: boolean;
  includeOverstocked: boolean;
  includeReserved: boolean;
  stockThreshold: number[];
  showCriticalOnly: boolean;
  showReorderAlerts: boolean;
  minDaysSupply: string;
  maxDaysSupply: string;
}

const [filters, setFilters] = useState<StockStatusFilter>({
  includeInStock: true,
  includeLowStock: true,
  includeOutOfStock: false,
  includeOverstocked: false,
  includeReserved: true,
  stockThreshold: [0, 1000],
  showCriticalOnly: false,
  showReorderAlerts: true,
  minDaysSupply: "",
  maxDaysSupply: ""
});
```

#### Related Flows

- **FilterInventoryFlow**: Combined status filtering
- **CheckInventoryFlow**: Apply status filters to inventory
- **AdjustStockFlow**: Adjust items found through status filtering

---

## Common Patterns

### 1. Role-Based Access Control

All flows implement role checking:

```typescript
interface FlowProps {
  currentRole: UserRole; // "fulfillment-staff" | "warehouse-manager" | "super-admin"
}
```

**Access Levels**:
- **Fulfillment Staff**: Basic inventory viewing and simple operations
- **Warehouse Manager**: Full inventory management except system configuration
- **Super Admin**: Complete access to all features and settings

### 2. Multi-Step Wizards

Complex operations use step-based progression:

```typescript
const [currentStep, setCurrentStep] = useState(0);

const steps = [
  { id: 'step1', title: 'Step Title', description: 'Description' },
  // ...
];
```

**Features**:
- Progress indicators
- Step validation
- Back/Next navigation
- Step summary before submission

### 3. Form Validation

Consistent validation patterns:

```typescript
const [isSubmitting, setIsSubmitting] = useState(false);
const isFormValid = field1 && field2 && field3; // Required fields check

<Button
  disabled={isSubmitting || !isFormValid}
  onClick={handleSubmit}
>
  {isSubmitting ? "Saving..." : "Save"}
</Button>
```

### 4. Toast Notifications

Success/error feedback using Sonner:

```typescript
import { toast } from "sonner";

toast.success("Operation completed", {
  description: "Details about the operation"
});

toast.error("Operation failed", {
  description: "Error details"
});
```

### 5. Loading States

Visual feedback during async operations:

```typescript
{isLoading ? (
  <Skeleton className="h-4 w-48" />
) : (
  <ActualContent />
)}
```

### 6. Search and Filter

Real-time filtering pattern:

```typescript
const [searchTerm, setSearchTerm] = useState("");

const filteredItems = items.filter(item =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase())
);
```

### 7. Modal/Dialog Pattern

Item details viewing:

```typescript
const [selectedItem, setSelectedItem] = useState<Item | null>(null);

<Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
  <DialogContent>
    {/* Item details */}
  </DialogContent>
</Dialog>
```

---

## Integration Guide

### Basic Integration

```typescript
import { AddItemFlow } from "./components/flows/inventory/AddItemFlow";

function InventoryManagement() {
  const [activeFlow, setActiveFlow] = useState<string | null>(null);
  const currentRole = useAuth().role;

  return (
    <>
      <Button onClick={() => setActiveFlow('add-item')}>
        Add Item
      </Button>

      {activeFlow === 'add-item' && (
        <AddItemFlow
          onBack={() => setActiveFlow(null)}
          onClose={() => setActiveFlow(null)}
          currentRole={currentRole}
        />
      )}
    </>
  );
}
```

### Flow Composition

Combining multiple flows:

```typescript
function InventoryOperations() {
  const [activeFlow, setActiveFlow] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const flowComponents = {
    'check': CheckInventoryFlow,
    'add': AddItemFlow,
    'edit': EditItemFlow,
    'adjust': AdjustStockFlow,
    'archive': ArchiveItemFlow,
    'delete': DeleteItemFlow,
    'export': ExportInventoryFlow,
    'configure': ConfigureInventoryFlow,
  };

  const FlowComponent = activeFlow ? flowComponents[activeFlow] : null;

  return (
    <div>
      {/* Navigation */}
      {FlowComponent && (
        <FlowComponent
          onBack={() => setActiveFlow(null)}
          onClose={() => {
            setActiveFlow(null);
            setSelectedItem(null);
          }}
          currentRole={currentRole}
          selectedItem={selectedItem}
        />
      )}
    </div>
  );
}
```

### Error Handling

```typescript
async function handleSubmit() {
  try {
    setIsSubmitting(true);
    await apiCall();
    toast.success("Success message");
    onClose();
  } catch (error) {
    toast.error("Error occurred", {
      description: error.message
    });
  } finally {
    setIsSubmitting(false);
  }
}
```

### Optimistic Updates

```typescript
async function handleUpdate(data) {
  // Update UI immediately
  setLocalState(data);

  try {
    // Sync with backend
    await api.update(data);
  } catch (error) {
    // Revert on failure
    setLocalState(previousState);
    toast.error("Update failed");
  }
}
```

---

## Best Practices

1. **Always validate user input** before submission
2. **Provide clear feedback** through loading states and notifications
3. **Respect role-based permissions** throughout the flow
4. **Handle errors gracefully** with user-friendly messages
5. **Maintain consistent UI patterns** across all flows
6. **Test with different user roles** to ensure proper access control
7. **Optimize for performance** with lazy loading and pagination where appropriate
8. **Document any API dependencies** for backend integration
9. **Use TypeScript interfaces** for type safety
10. **Follow accessibility guidelines** for all interactive elements

---

### 14. FindItemLocationFlow

**Purpose**: Enables real-time search and location discovery of warehouse items with barcode scanning support and instant navigation to found items.

**Location**: `src/components/flows/inventory/FindItemLocationFlow.tsx`

#### Props

```typescript
interface FindItemLocationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

1. **Search Interface**:
   - Search bar with barcode scan button
   - Real-time search with 300ms debounce
   - Search by SKU, item name, or location
   - Search results counter display

2. **Search Results**:
   - Cards displaying matched items
   - Item details: name, SKU, location, quantity
   - Status badges
   - View Details button
   - Navigate button for directions

3. **Search History**:
   - Recent searches displayed when search bar is empty
   - Quick access to previous searches
   - Up to 5 most recent searches stored

4. **Empty States**:
   - Welcome message when no search
   - "No items found" when search returns empty
   - Helpful tips and suggestions

5. **Navigation Flow**:
   - Start navigation to selected item
   - Loading state with route calculation message
   - Transitions to warehouse map view
   - Success confirmation on item found

#### State Management

```typescript
const [searchTerm, setSearchTerm] = useState("");
const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
const [isSearching, setIsSearching] = useState(false);
const [selectedItem, setSelectedItem] = useState<LocationItem | null>(null);
const [showMap, setShowMap] = useState(false);
const [isNavigating, setIsNavigating] = useState(false);
const [foundItem, setFoundItem] = useState(false);
```

#### Related Flows

- **LocateItemNavigationFlow**: Navigation with step-by-step directions
- **MarkAsFoundFlow**: Mark items as found after location
- **SearchItemsFlow**: Alternative search interface

---

### 15. ImportInventoryFlow

**Purpose**: Multi-step wizard for bulk importing inventory data from CSV/Excel files with validation, error handling, and progress tracking.

**Location**: `src/components/flows/inventory/ImportInventoryFlow.tsx`

#### Props

```typescript
interface ImportInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Step 1: File Upload**
- File requirements alert:
  - Supported formats: CSV, XLS, XLSX
  - Maximum file size: 10MB
  - Required columns: SKU, Name, Category, Quantity
  - Optional columns: Cost, Supplier, Location, Description
- Drag and drop zone
- Click to browse file selector
- File format validation

**Step 2: Validation**
- File information display:
  - File name and size
  - Total rows count
  - Valid rows (green badge)
  - Error rows (red badge)
  - Warnings (yellow badge)
- Detected columns display
- Error summary alert
- Choose Different File or Import buttons

**Step 3: Processing**
- Import progress display:
  - Animated upload icon
  - Progress bar (0-100%)
  - Item processing counter
  - Estimated time remaining
  - "Do not close window" warning

**Step 4: Completion**
- Success confirmation
- Import statistics:
  - Items imported (green)
  - Items skipped (red)
- Action buttons:
  - Import More Items
  - Done (closes flow)

#### State Management

```typescript
const [step, setStep] = useState(1);
const [selectedFile, setSelectedFile] = useState<File | null>(null);
const [importProgress, setImportProgress] = useState(0);
const [validationResults, setValidationResults] = useState<any>(null);
const [isProcessing, setIsProcessing] = useState(false);
```

#### Related Flows

- **ExportInventoryFlow**: Reverse operation for exporting data
- **BulkUpdateFlow**: Bulk operations on imported items
- **AddItemFlow**: Manual alternative to importing

---

### 16. InventoryActionFlow

**Purpose**: Dialog-based action selector for inventory operations with item context display and action routing.

**Location**: `src/components/flows/inventory/InventoryActionFlow.tsx`

#### Props

```typescript
interface InventoryActionFlowProps {
  item: InventoryItem | null;
  open: boolean;
  onClose: () => void;
  onMarkDamaged: (item: InventoryItem) => void;
  onReturnToSupplier: (item: InventoryItem) => void;
  onViewDetails: (item: InventoryItem) => void;
}
```

#### User Interactions

1. **Item Details Card**:
   - SKU and Category
   - Stock levels (In Stock, Reserved, Available)
   - Location information
   - Status badge with icon
   - Out of stock warning (if applicable)

2. **Available Actions**:

   **Mark as Damaged**:
   - Red-themed action card
   - AlertCircle icon
   - Description: "Mark this item as damaged or obsolete for proper disposal handling"
   - Border and background styling

   **Return to Supplier**:
   - Blue-themed action card
   - Package icon
   - Description: "Create a supplier return order for defective or incorrect items"

   **View Full Details**:
   - Gray-themed action card
   - Eye icon
   - Description: "Open comprehensive item information and analytics dashboard"

3. **Cancel Button**: Close dialog without action

#### State Management

No local state - fully controlled component through props.

#### Related Flows

- **MarkObsoleteDamagedFlow**: Invoked by Mark as Damaged action
- **ItemDetailsFlow**: Invoked by View Full Details action

---

### 17. ItemDetailsFlow

**Purpose**: Comprehensive read-only view of item information including basic details, pricing, stock management, receiving information, and recent movements.

**Location**: `src/components/flows/inventory/ItemDetailsFlow.tsx`

#### Props

```typescript
interface ItemDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  item?: ItemDetails;
}
```

#### User Interactions

**Header Section**:
- Item name (large display)
- SKU with monospace font
- Item ID
- Status badge

**Quick Stats Grid** (4 cards):
1. **Current Stock**: Large number with units label
2. **Total Value**: Dollar amount with inventory value label
3. Additional metric cards as configured

**Main Content Grid** (2 columns):

**Basic Information Card**:
- Name, SKU, Category, Supplier
- Description (multi-line)
- Warranty period with Shield icon
- Icons for visual identification

**Pricing & Stock Management Card**:
- Unit Cost and Sell Price (monospace)
- Current Stock (bold)
- Total Value
- Min Stock and Max Stock
- Reorder Alert panel (orange):
  - AlertTriangle icon
  - Reorder threshold information

**Receiving Information Card**:
- Received Date
- Received By (with User icon)
- Storage Location (with MapPin icon)
- Last Movement date

**Recent Stock Movements Card**:
- Movement summary statistics
- Scrollable movement list
- Each movement shows:
  - Type icon (TrendingUp/TrendingDown)
  - Movement label (Stock In/Out)
  - Quantity
  - Reason
  - Date

#### State Management

```typescript
// Uses mock data or provided item prop
const itemData = item || {
  // Default mock item structure
};
```

#### Related Flows

- **EditItemFlow**: Edit item details
- **AdjustStockFlow**: Modify stock levels
- **CheckInventoryFlow**: Return to inventory list

---

### 18. LocateItemFlow

**Purpose**: Advanced item location finder with search capabilities, navigation planning, and item management options.

**Location**: `src/components/flows/inventory/LocateItemFlow.tsx`

#### Props

```typescript
interface LocateItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

1. **Search Section**:
   - Search input with barcode scan button
   - Enter key to search
   - Search history display (recent 5 searches)
   - Quick search from history

2. **Search Results**:
   - Item result card (blue border when selected)
   - Item details grid:
     - SKU (monospace)
     - Quantity available
     - Zone and Aisle information
   - Item status and metadata

3. **Search History**:
   - Shows when search bar is empty
   - Click to populate search field
   - Maintains last 5 unique searches

4. **Empty States**:
   - No search: Welcome message with tips
   - No results: Package icon with helpful message

5. **Footer Actions**:
   - Done button (gradient styling)
   - Always visible at bottom

#### State Management

```typescript
const [searchQuery, setSearchQuery] = useState("");
const [selectedItem, setSelectedItem] = useState<any>(null);
const [showNavigationFlow, setShowNavigationFlow] = useState(false);
const [showMarkAsFoundFlow, setShowMarkAsFoundFlow] = useState(false);
const [searchHistory, setSearchHistory] = useState<string[]>([...]);
```

#### Related Flows

- **LocateItemNavigationFlow**: Step-by-step navigation to item
- **MarkAsFoundFlow**: Verify and mark item as found
- **SearchItemsFlow**: Alternative search interface

---

### 19. LocateItemNavigationFlow

**Purpose**: Comprehensive step-by-step navigation system with real-time tracking, voice guidance, waypoint management, and completion metrics.

**Location**: `src/components/flows/inventory/LocateItemNavigationFlow.tsx`

#### Props

```typescript
interface LocateItemNavigationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: SelectedItem | null;
}
```

#### User Interactions

**Header**:
- Navigation icon with gradient
- Item name and location
- Current location badge
- Navigation Active badge (when active)

**Quick Stats** (5 cards):
1. **Distance**: Total distance to destination
2. **Est. Time**: Estimated time to reach
3. **Elapsed**: Real-time elapsed timer
4. **Waypoints**: Completed/Total waypoints
5. **Battery**: Battery level with drain simulation

**Navigation Status**:
- Progress bar with percentage
- Current step card (blue border):
  - Direction arrow icon
  - Step number
  - Instruction text
  - Distance and estimated time
  - Landmark (if preferences enabled)
- Completion alert (green) when finished

**Navigation Controls Card**:
- Start/Pause/Resume buttons
- Complete Step button (when active)
- Reset button
- Report Issue button
- Show/Hide Map toggle
- Share Location button

**Navigation Preferences** (with switches):
- Voice Guidance
- Vibration Alerts
- Auto Progress
- Show Landmarks

**Navigation Steps List**:
- All steps with completion status
- Color-coded by status (completed/current/pending)
- Direction arrows
- Distance and time estimates
- Landmark information

**Destination Item Details Card**:
- Item name and SKU
- Quantity available
- Final location
- Zone, Aisle, Shelf, Bin details
- Status badge

**Footer Actions**:
- Call Support button
- Request Help button
- Back to Search button
- Complete button (gradient)

#### State Management

```typescript
interface NavigationData {
  totalDistance: string;
  estimatedTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
  routeType: 'shortest' | 'fastest' | 'easiest';
  steps: NavigationStep[];
  currentStep: number;
  isActive: boolean;
  isPaused: boolean;
  waypointsCompleted: number;
}

const [navigationState, setNavigationState] = useState<NavigationData>({...});
const [preferences, setPreferences] = useState({...});
const [elapsedTime, setElapsedTime] = useState(0);
const [currentLocation, setCurrentLocation] = useState("Warehouse Entry");
const [batteryLevel, setBatteryLevel] = useState(85);
```

#### Related Flows

- **MarkAsFoundFlow**: Mark item when destination reached
- **LocateItemFlow**: Return to search
- **NavigateToItemFlow**: Alternative navigation interface

---

### 20. ManageItemFlow

**Purpose**: Centralized item management hub with tabbed interface for item details, activity history, and quick access to stock adjustment, archiving, and deletion operations.

**Location**: `src/components/flows/inventory/ManageItemFlow.tsx`

#### Props

```typescript
interface ManageItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Header Card**:
- Item name with Package icon
- Status badge (active/inactive)
- Grid layout of key metrics:
  - SKU
  - Category
  - Stock (large, bold, blue)
  - Location

**Tabs** (2 tabs):

**Tab 1: Details**
- Card with item information:
  - Supplier
  - Last Updated date/time
  - Created By

**Tab 2: Activity**
- Recent activity cards showing:
  - Action performed
  - User who performed action
  - Timestamp (relative)
  - Action details

**Footer Actions**:
- Back button
- Done button (gradient styling)

**Sub-Flows** (conditionally rendered):
- UpdateStockFlow (when stock update requested)
- ArchiveItemFlow (when archive requested)
- DeleteItemFlow (when delete requested)

#### State Management

```typescript
const [activeTab, setActiveTab] = useState("details");
const [showUpdateStock, setShowUpdateStock] = useState(false);
const [showArchiveItem, setShowArchiveItem] = useState(false);
const [showDeleteItem, setShowDeleteItem] = useState(false);
```

#### Related Flows

- **UpdateStockFlow**: Adjust inventory levels
- **ArchiveItemFlow**: Archive items
- **DeleteItemFlow**: Permanently delete items
- **EditItemFlow**: Edit item details

---

### 21. MarkAsFoundFlow

**Purpose**: Comprehensive 4-step verification and documentation process for marking items as found with condition assessment, photo documentation, and completion metrics.

**Location**: `src/components/flows/inventory/MarkAsFoundFlow.tsx`

#### Props

```typescript
interface MarkAsFoundFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: SelectedItem | null;
}
```

#### User Interactions

**Progress Steps** (4 steps):
1. Verify Item
2. Assess Condition
3. Document Findings
4. Confirm & Submit

**Step 1: Verify Item**
- Item details display (name, SKU, location, quantity)
- Verification checks:
  - **Barcode Verification**:
    - Switch toggle
    - Scan button
    - Increases confidence by 5%
  - **Location Verification**:
    - Switch toggle
    - Confirms item in expected location
    - Increases confidence by 3%

**Step 2: Assess Condition**
- Condition selection (radio buttons):
  - Excellent: Perfect condition, no issues (green)
  - Good: Minor wear, fully functional (blue)
  - Fair: Noticeable wear, requires attention (yellow)
  - Damaged: Significant damage, unusable (red)
- Quantity count input:
  - Numeric input
  - Quantity mismatch warning if different
- Issues checklist (8 common issues):
  - Packaging damaged
  - Missing accessories
  - Incorrect quantity
  - Wrong location
  - Barcode unreadable
  - Expiry date concerns
  - Quality control issue
  - Documentation mismatch

**Step 3: Document Findings**
- Notes text area (optional)
- Photo documentation:
  - Capture Photo button
  - Upload button
  - Photo list with delete option
- Issues require follow-up alert (if issues found)

**Step 4: Review & Confirm**
- Summary grid:
  - Item name and SKU
  - Condition badge
  - Quantity found
  - Verification status (barcode, location)
  - Confidence level
  - Photos count
- Notes display (if provided)
- Issues display (if any)
- Follow-up alert (if required)

**Success Screen**:
- Completion summary card:
  - Time to complete
  - Accuracy percentage
  - Efficiency rating
  - Steps taken
- Verification details card:
  - Item condition
  - Quantity verified
  - Verification confidence
  - Verified by and date/time
  - Photos captured
  - Notes
  - Issues identified
- What's Next card:
  - Continue with next task
  - Follow-up required (if issues)
  - Performance updated
- Footer actions:
  - View Report
  - Share Results
  - Continue Working (gradient button)

#### State Management

```typescript
interface VerificationData {
  foundAt: string;
  condition: 'excellent' | 'good' | 'fair' | 'damaged';
  quantity: number;
  verifiedBy: string;
  timestamp: string;
  notes: string;
  photos: string[];
  barcodeVerified: boolean;
  locationVerified: boolean;
  requiresFollowUp: boolean;
  issuesFound: string[];
  confidence: number;
}

const [currentStep, setCurrentStep] = useState(0);
const [verificationData, setVerificationData] = useState<VerificationData>({...});
const [completionMetrics, setCompletionMetrics] = useState<CompletionMetrics>({...});
const [isSubmitting, setIsSubmitting] = useState(false);
const [submitted, setSubmitted] = useState(false);
```

#### Related Flows

- **FindItemLocationFlow**: Search and locate items
- **LocateItemNavigationFlow**: Navigate to item before marking
- **ItemDetailsFlow**: View full item details

---

### 22. MarkObsoleteDamagedFlow

**Purpose**: Specialized flow for marking inventory items as damaged or obsolete with reason tracking, quantity selection, photo documentation, and disposal recommendations.

**Location**: `src/components/flows/inventory/MarkObsoleteDamagedFlow.tsx`

#### Props

```typescript
interface MarkObsoleteDamagedFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  itemData?: {
    id: string;
    name: string;
    sku: string;
    location: string;
    currentStock: number;
  };
}
```

#### User Interactions

**Header**:
- AlertTriangle icon with gradient background
- Title: "Mark Item Status"
- Description

**Main Form Card**:

1. **Marking Reason** (required):
   - Two large selection cards:
     - **Damaged**: Physically damaged or defective (red theme)
     - **Obsolete**: No longer in use or discontinued (orange theme)
   - Visual feedback on selection

2. **Damage Type** (shown only if Damaged selected):
   - Dropdown selection:
     - Physical Damage (Broken/Cracked)
     - Water/Moisture Damage
     - Manufacturing Defect
     - Packaging Damage
     - Other

3. **Quantity to Mark** (required):
   - Increment/decrement buttons
   - Numeric input
   - Shows "of X available"
   - Constrained to current stock

4. **Additional Information**:
   - Text area for notes
   - Context-specific placeholder based on reason
   - Optional field

5. **Photo Documentation** (shown only if Damaged):
   - Drag and drop zone
   - Camera icon
   - Upload button
   - Success confirmation on upload

6. **Recommended Action** (required):
   - Dropdown selection:
     - Return to Supplier
     - Dispose

7. **Summary Panel** (shown when reason selected):
   - Item name
   - Reason badge
   - Quantity
   - Damage type (if applicable)
   - New available stock calculation

**Warnings**:
- Amber alert: "This action cannot be reversed. Items will be immediately removed from available inventory."
- Blue info: Items moved to disposal processing section

**Footer Actions**:
- Cancel button
- Confirm & Mark Item button (gradient, disabled until valid)

#### State Management

```typescript
const [markingReason, setMarkingReason] = useState<MarkingReason>("");
const [damageType, setDamageType] = useState<DamageType>("");
const [quantity, setQuantity] = useState<number>(1);
const [notes, setNotes] = useState("");
const [disposalMethod, setDisposalMethod] = useState<DisposalMethod>("");
const [photoUploaded, setPhotoUploaded] = useState(false);
```

#### Related Flows

- **InventoryActionFlow**: Entry point for marking damaged
- **AdjustStockFlow**: Alternative for stock adjustments
- **DeleteItemFlow**: Complete removal alternative

---

### 23. MonitorInventoryFlow

**Purpose**: Real-time inventory monitoring dashboard with KPIs, zone distribution, stock alerts, and top moving items analysis.

**Location**: `src/components/flows/inventory/MonitorInventoryFlow.tsx`

#### Props

```typescript
interface MonitorInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Tabs** (2 main tabs):
- Overview (with metrics and zones)
- Alerts (with alert count badge if active)

**Tab 1: Overview**

**Key Performance Indicators** (4 cards):
1. **Total Items**:
   - Count with trending indicator
   - Week-over-week change
2. **Total Value**:
   - Dollar amount in millions
   - Month-over-month percentage
3. **Stock Accuracy**:
   - Percentage with progress bar
   - Week-over-week improvement
4. **Daily Movements**:
   - Total movements count
   - Last hour activity

**Zone Distribution & Efficiency Card**:
- Grid of zone cards (2 columns):
  - Zone name and item count
  - Efficiency percentage
  - Critical items badge (if any)
  - Utilization progress bar
  - Used/Capacity metrics

**Top Moving Items Card**:
- Ranked list (1-5):
  - Item name
  - Movement count
  - Trend icon (up/down/stable)
  - Percentage change

**Tab 2: Alerts**

**Alert Summary** (4 cards):
1. Critical (red): Count of critical alerts
2. High Priority (orange): Count of high alerts
3. Medium (yellow): Count of medium alerts
4. Low Priority (blue): Count of low alerts

**Active Inventory Alerts Card**:
- Detailed alert cards showing:
  - Alert icon based on type
  - Item name and SKU
  - Alert type description
  - Location
  - Current stock vs threshold
  - Estimated days left
  - Expiry date (if applicable)
  - Reason/explanation
  - Last updated timestamp
  - Severity badge

Alert types:
- Out of Stock (critical)
- Low Stock (high)
- Overstock (low)
- Expiry (medium)
- Location Mismatch (medium)
- Quality Issue

#### State Management

```typescript
const [selectedMetric, setSelectedMetric] = useState("overview");

// Mock data structures
const overallMetrics = {
  totalItems: number,
  totalValue: number,
  stockAccuracy: number,
  turnoverRate: number,
  // ... additional metrics
};

const zones: InventoryZone[] = [...];
const stockAlerts: StockAlert[] = [...];
const topMovingItems = [...];
```

#### Related Flows

- **AdjustStockFlow**: Address low stock alerts
- **CheckInventoryFlow**: Investigate specific items
- **FilterInventoryFlow**: Filter by alert conditions

---

### 24. NavigateToItemFlow

**Purpose**: Simplified navigation interface with real-time progress tracking, step completion, and customizable navigation preferences.

**Location**: `src/components/flows/inventory/NavigateToItemFlow.tsx`

#### Props

```typescript
interface NavigateToItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: SelectedItem | null;
}
```

#### User Interactions

**Header**:
- Navigation icon
- Item name and location
- Show/Hide Map toggle button
- Navigation Active badge (when started)

**Quick Stats** (4 cards):
1. Distance: Total distance
2. Est. Time: Estimated completion time
3. Elapsed: Real-time timer
4. Progress: Percentage complete

**Navigation Status**:
- **Before Completion**:
  - Progress bar with percentage
  - Current step card:
    - Direction arrow (large, centered)
    - Step number
    - Instruction
    - Distance, time, landmark

- **After Completion**:
  - Green success alert
  - Completion message with elapsed time
  - Reset and Confirm Arrival buttons

**Navigation Controls Card**:
- Start Navigation / Pause / Resume buttons
- Complete Step button (when active)
- Reset button

**Preferences** (with switches):
- Voice Guidance
- Vibration Alerts
- Auto Progress
- Show Landmarks

**Route Steps List**:
- All navigation steps
- Completion checkmarks
- Step instructions
- Distance and time per step
- Landmark information (if enabled)

**Destination Item Card**:
- Item name and SKU
- Quantity available
- Location
- Status badge
- Last movement

**Footer Actions**:
- Share Route button
- Save Route button
- Complete button (gradient)

#### State Management

```typescript
interface NavigationData {
  totalDistance: string;
  estimatedTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
  routeType: 'shortest' | 'fastest' | 'easiest';
  steps: NavigationStep[];
  currentStep: number;
  isActive: boolean;
  isPaused: boolean;
}

const [navigationState, setNavigationState] = useState<NavigationData>({...});
const [preferences, setPreferences] = useState({...});
const [elapsedTime, setElapsedTime] = useState(0);
const [showMap, setShowMap] = useState(false);
```

#### Related Flows

- **LocateItemNavigationFlow**: Advanced navigation with waypoints
- **SearchItemsFlow**: Search before navigating
- **MarkAsFoundFlow**: Confirm arrival at destination

---

### 25. SearchItemsFlow

**Purpose**: Fast, responsive item search interface with real-time results, search history, and instant navigation to found items.

**Location**: `src/components/flows/inventory/SearchItemsFlow.tsx`

#### Props

```typescript
interface SearchItemsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}
```

#### User Interactions

**Header**:
- Search icon with gradient background
- Title: "Search Items"
- Real-time search badge

**Search Input**:
- Search icon (left)
- Input field with autofocus
- Barcode icon (right)
- Placeholder: "Search by item name, SKU, or scan barcode..."
- 500ms debounce on input

**Search History** (when search empty):
- Recent searches label with History icon
- Clickable search term buttons (last 5)
- Populates search field on click

**Search States**:

1. **Loading**:
   - Animated spinner
   - "Searching warehouse..." message

2. **No Results**:
   - Package icon
   - "No Items Found" message
   - Helpful suggestion text

3. **Results Display**:
   - Result count label
   - "Real-time results" badge
   - Scrollable results list

**Result Cards**:
- Item name and SKU badge
- Priority star (if applicable)
- Grid of item details:
  - Location with MapPin icon
  - Quantity with Package icon
  - Distance with Navigation icon
  - Last movement with Clock icon
- Status badge with icon
- Category label
- Two action buttons:
  - Navigate (gradient, primary)
  - Details (outline)

**Item Details Modal** (when selected):
- Blue border card
- Item name header with close button
- Grid of details:
  - SKU, Category
  - Zone, Aisle
  - Shelf, Bin
- Action buttons:
  - Get Directions (gradient)
  - Close (outline)

**Footer**:
- Done button (full width, gradient)

#### State Management

```typescript
const [searchQuery, setSearchQuery] = useState("");
const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
const [isSearching, setIsSearching] = useState(false);
const [selectedItem, setSelectedItem] = useState<SearchResult | null>(null);
const [showNavigationFlow, setShowNavigationFlow] = useState(false);
const [searchHistory, setSearchHistory] = useState<string[]>([...]);
```

#### Related Flows

- **NavigateToItemFlow**: Navigate to search results
- **FindItemLocationFlow**: Alternative search interface
- **ItemDetailsFlow**: View detailed item information

---

### 26. UpdateStockFlow

**Purpose**: Comprehensive 4-step stock adjustment wizard with multiple adjustment types, reason tracking, additional details capture, and visual confirmation.

**Location**: `src/components/flows/inventory/UpdateStockFlow.tsx`

#### Props

```typescript
interface UpdateStockFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: SelectedItem | null;
}
```

#### User Interactions

**Progress Steps** (4 steps):
1. Adjustment Type
2. Quantity & Reason
3. Additional Details
4. Review & Confirm

**Current Item Info Card** (always visible):
- Package icon
- Item name, SKU, location
- Current stock (large, bold)

**Step 1: Adjustment Type**
- Three radio options with icons:
  - **Increase Stock** (Plus icon, green):
    - Add items to inventory
  - **Decrease Stock** (Minus icon, red):
    - Remove items from inventory
  - **Set Exact Stock** (Target icon, blue):
    - Set inventory to specific amount

**Step 2: Quantity & Reason**
- Quantity input:
  - Large numeric input
  - Shows current → new stock calculation
- Reason selection (radio buttons):
  - For Increase:
    - New Stock Received
    - Merchant Return
    - Found Missing Items
    - Transfer In
    - Count Correction
    - Other (with custom reason field)
  - For Decrease:
    - Items Sold
    - Damaged/Defective
    - Expired Items
    - Transfer Out
    - Theft/Loss
    - Count Correction
    - Other (with custom reason field)
- Stock level alert (color-coded):
  - Green: Normal range
  - Orange: Low stock warning
  - Yellow: Overstock warning
  - Red: Out of stock critical

**Step 3: Additional Details**
- Notes text area (optional)
- For Increase adjustments:
  - Batch Number input
  - Unit Cost input
  - Supplier input

**Step 4: Review & Confirm**
- Summary grid:
  - Item name and SKU
  - Adjustment type
  - Quantity
  - Stock change visual (before → after)
  - New status badge
  - Processed by
- Reason display
- Notes display (if provided)
- Stock level warning (if low or out of stock)

**Success Screen**:
- Header with green checkmark
- 3 metric cards:
  - Previous Stock (gray)
  - Current Stock (blue)
  - Change (green/red/blue based on type)
- Adjustment Summary card:
  - All details including type, reason, quantity
  - Processed by and date/time
  - New stock status
  - Notes
- Footer actions:
  - View Transaction Log
  - Continue Working (gradient)

#### State Management

```typescript
interface StockAdjustment {
  type: 'increase' | 'decrease' | 'set';
  quantity: number;
  reason: string;
  customReason?: string;
  batchNumber?: string;
  expiryDate?: string;
  cost?: number;
  supplier?: string;
  notes?: string;
}

const [currentStep, setCurrentStep] = useState(0);
const [isSubmitting, setIsSubmitting] = useState(false);
const [submitted, setSubmitted] = useState(false);
const [adjustment, setAdjustment] = useState<StockAdjustment>({...});
```

#### Related Flows

- **AdjustStockFlow**: Simpler adjustment interface
- **ManageItemFlow**: Entry point for stock updates
- **CheckInventoryFlow**: View adjusted items
- **MonitorInventoryFlow**: Track adjustment impacts

---

## Common Patterns

### 1. Role-Based Access Control

All flows implement role checking:

```typescript
interface FlowProps {
  currentRole: UserRole; // "fulfillment-staff" | "warehouse-manager" | "super-admin"
}
```

**Access Levels**:
- **Fulfillment Staff**: Basic inventory viewing and simple operations
- **Warehouse Manager**: Full inventory management except system configuration
- **Super Admin**: Complete access to all features and settings

### 2. Multi-Step Wizards

Complex operations use step-based progression:

```typescript
const [currentStep, setCurrentStep] = useState(0);

const steps = [
  { id: 'step1', title: 'Step Title', description: 'Description' },
  // ...
];
```

**Features**:
- Progress indicators
- Step validation
- Back/Next navigation
- Step summary before submission

### 3. Form Validation

Consistent validation patterns:

```typescript
const [isSubmitting, setIsSubmitting] = useState(false);
const isFormValid = field1 && field2 && field3; // Required fields check

<Button
  disabled={isSubmitting || !isFormValid}
  onClick={handleSubmit}
>
  {isSubmitting ? "Saving..." : "Save"}
</Button>
```

### 4. Toast Notifications

Success/error feedback using Sonner:

```typescript
import { toast } from "sonner";

toast.success("Operation completed", {
  description: "Details about the operation"
});

toast.error("Operation failed", {
  description: "Error details"
});
```

### 5. Loading States

Visual feedback during async operations:

```typescript
{isLoading ? (
  <Skeleton className="h-4 w-48" />
) : (
  <ActualContent />
)}
```

### 6. Search and Filter

Real-time filtering pattern:

```typescript
const [searchTerm, setSearchTerm] = useState("");

const filteredItems = items.filter(item =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase())
);
```

### 7. Modal/Dialog Pattern

Item details viewing:

```typescript
const [selectedItem, setSelectedItem] = useState<Item | null>(null);

<Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
  <DialogContent>
    {/* Item details */}
  </DialogContent>
</Dialog>
```

---

## Integration Guide

### Basic Integration

```typescript
import { AddItemFlow } from "./components/flows/inventory/AddItemFlow";

function InventoryManagement() {
  const [activeFlow, setActiveFlow] = useState<string | null>(null);
  const currentRole = useAuth().role;

  return (
    <>
      <Button onClick={() => setActiveFlow('add-item')}>
        Add Item
      </Button>

      {activeFlow === 'add-item' && (
        <AddItemFlow
          onBack={() => setActiveFlow(null)}
          onClose={() => setActiveFlow(null)}
          currentRole={currentRole}
        />
      )}
    </>
  );
}
```

### Flow Composition

Combining multiple flows:

```typescript
function InventoryOperations() {
  const [activeFlow, setActiveFlow] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const flowComponents = {
    'check': CheckInventoryFlow,
    'add': AddItemFlow,
    'edit': EditItemFlow,
    'adjust': AdjustStockFlow,
    'archive': ArchiveItemFlow,
    'delete': DeleteItemFlow,
    'export': ExportInventoryFlow,
    'configure': ConfigureInventoryFlow,
  };

  const FlowComponent = activeFlow ? flowComponents[activeFlow] : null;

  return (
    <div>
      {/* Navigation */}
      {FlowComponent && (
        <FlowComponent
          onBack={() => setActiveFlow(null)}
          onClose={() => {
            setActiveFlow(null);
            setSelectedItem(null);
          }}
          currentRole={currentRole}
          selectedItem={selectedItem}
        />
      )}
    </div>
  );
}
```

### Error Handling

```typescript
async function handleSubmit() {
  try {
    setIsSubmitting(true);
    await apiCall();
    toast.success("Success message");
    onClose();
  } catch (error) {
    toast.error("Error occurred", {
      description: error.message
    });
  } finally {
    setIsSubmitting(false);
  }
}
```

### Optimistic Updates

```typescript
async function handleUpdate(data) {
  // Update UI immediately
  setLocalState(data);

  try {
    // Sync with backend
    await api.update(data);
  } catch (error) {
    // Revert on failure
    setLocalState(previousState);
    toast.error("Update failed");
  }
}
```

---

## Best Practices

1. **Always validate user input** before submission
2. **Provide clear feedback** through loading states and notifications
3. **Respect role-based permissions** throughout the flow
4. **Handle errors gracefully** with user-friendly messages
5. **Maintain consistent UI patterns** across all flows
6. **Test with different user roles** to ensure proper access control
7. **Optimize for performance** with lazy loading and pagination where appropriate
8. **Document any API dependencies** for backend integration
9. **Use TypeScript interfaces** for type safety
10. **Follow accessibility guidelines** for all interactive elements

---

**Document Version**: 1.0.0
**Last Updated**: 2025-11-26
**Maintained By**: A2Z POS Development Team
