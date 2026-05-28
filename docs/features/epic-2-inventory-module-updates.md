# EPIC-2: Inventory Module Updates

**Epic ID**: EPIC-2
**Epic Name**: Inventory Module Updates
**Module**: Inventory
**Priority**: MEDIUM
**Status**: Pending
**Estimated Hours**: 16-24 hours
**Estimated Duration**: 2-3 working days

---

## Epic Overview

This epic focuses on enhancing the Inventory module with improved usability, scan-based item addition, and automated supplier return workflows. While smaller in scope than other epics, these changes significantly improve warehouse efficiency by streamlining common inventory operations and establishing better integration between Inventory and Order Management modules.

---

## Business Value

### Current Pain Points
1. Inventory table columns misaligned - difficult to read and scan
2. Action popup too small - hard to review inventory details
3. No "Return to Supplier" automated workflow - manual process
4. "Dispose" action lacks clear implementation
5. Add Item flow requires manual entry - slow for existing products
6. No barcode scanning support for quick inventory updates

### Expected Benefits
1. **Accuracy**: Scan-based item addition reduces data entry errors by ~80%
2. **Efficiency**: Automated SUP-RET order creation saves 10-15 minutes per return
3. **Usability**: Larger, scrollable popups improve readability and reduce errors
4. **Integration**: Direct connection between Inventory → Supplier Returns improves tracking
5. **Speed**: Scanning existing items auto-populates data instantly
6. **Clarity**: Proper dispose implementation prevents inventory discrepancies

---

## User Stories Included

| Story ID | Story Name | User Type | Priority | Est. Hours | Dependencies |
|----------|------------|-----------|----------|-----------|--------------|
| DU-009 | Fix Inventory Table Alignment | All User Types | LOW | 2-3 | None |
| DU-010 | Inventory Action Popup Enhancements | Admin/Manager | MEDIUM | 10-14 | None |
| DU-011 | Add Item Scan Field | Admin/Manager | LOW | 6-8 | None |

**Total Stories**: 3
**Total Estimated Hours**: 18-25 hours

---

## Technical Scope

### Files to be Modified
1. **src/components/pages/InventoryPage.tsx** (1,308 lines)
   - Fix table column alignment (all 8 columns)
   - Update Action button click handler
   - Enhance Action popup (size, scrollability)
   - Add "Return to Supplier" workflow
   - Implement "Dispose" action
   - Update "Add Item" button flow
   - Add scan field to Add Item popup

### New Files to be Created
1. **src/components/flows/InventoryActionFlow.tsx**
   - Larger, scrollable popup for inventory actions
   - "Return to Supplier" option handling
   - Supplier email/phone input popup
   - SUP-RET order creation logic
   - "Dispose" confirmation and inventory removal
   - Integration with Order Management mock data

2. **src/components/flows/AddItemFlow.tsx**
   - Scan field as first input
   - Barcode/QR scanning integration
   - Existing item lookup by scan
   - Auto-populate form fields if item found
   - "Product not found" message and manual entry mode
   - Form validation and submission

3. **src/types/inventory.ts** (enhancements)
   - InventoryAction type
   - SupplierReturnRequest type
   - ScanResult type

### Data Model Changes

#### Inventory Types
```typescript
interface InventoryItem {
  id: string
  sku: string
  barcode?: string
  productName: string
  category: string
  quantity: number
  location: string // warehouse location
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'returning-to-supplier' | 'disposed'
  lastUpdated: Date
  addedBy: string
  supplier?: {
    id: string
    name: string
    email: string
    phone: string
  }
}

interface InventoryAction {
  type: 'return-to-supplier' | 'dispose' | 'adjust-quantity' | 'relocate'
  itemId: string
  performedBy: string
  performedAt: Date
  details: any
}

interface SupplierReturnRequest {
  inventoryItemId: string
  supplierId: string
  supplierEmail: string
  supplierPhone: string
  reason: string
  quantity: number
  createdBy: string
  createdAt: Date
  supRetOrderId?: string // Generated SUP-RET-* ID
}

interface ScanResult {
  found: boolean
  item?: InventoryItem
  barcode: string
  scannedAt: Date
}
```

---

## User Experience Flow

### DU-009: Fix Inventory Table Alignment

**Entry Point**: Inventory page → Inventory table

**Current Issue**:
- 8 columns with inconsistent alignment
- Most columns center-aligned when they should be left-aligned
- Numbers should be right-aligned
- Headers don't match data alignment

**New Behavior**:
- **Left-aligned**: Product Name, Category, Location
- **Center-aligned**: SKU, Status badge
- **Right-aligned**: Quantity, Last Updated
- **Center-aligned**: Actions column
- Headers match data alignment

**Visual Example**:
```
| SKU        | Product Name    | Category   | Quantity | Location | Status    | Last Updated | Actions |
| (center)   | (left)          | (left)     | (right)  | (left)   | (center)  | (right)      | (center)|
| --------------------------------------------------------------------------|
| SKU-001    | Product Alpha   | Electronics|      150 | A-12     | In Stock  | 2025-11-10   |    ⋮    |
```

**Acceptance Criteria**:
- [ ] SKU column center-aligned
- [ ] Product Name column left-aligned
- [ ] Category column left-aligned
- [ ] Quantity column right-aligned
- [ ] Location column left-aligned
- [ ] Status column center-aligned (badges)
- [ ] Last Updated column right-aligned
- [ ] Actions column center-aligned
- [ ] Headers match data alignment
- [ ] Consistent across all 3 user roles (Warehouse User, Manager, Admin)
- [ ] Table padding and spacing uniform

---

### DU-010: Inventory Action Popup Enhancements

**Entry Point**: Inventory table → Click Action button (⋮) on row

**Current Issues**:
- Popup too small to review all details
- Not scrollable - information gets cut off
- "Return to Supplier" option exists but has no flow
- "Dispose" option exists but not implemented
- "Recommended Options" dropdown exists but not well-defined

**Enhancement 1: Larger, Scrollable Popup**

**Flow Steps**:
1. Click Action (⋮) button on inventory row
2. Larger popup opens (600px width, 70vh height, max 800px)
3. Popup content:
   - **Header**: Item SKU and Product Name (sticky)
   - **Product Details Section** (scrollable):
     - Product image
     - Full product name
     - Category
     - Current quantity
     - Location
     - Supplier information
     - Last updated
     - Added by
   - **Actions Section** (sticky footer):
     - "Recommended Options" dropdown
     - Action buttons

**Acceptance Criteria**:
- [ ] Popup width: 600px (min), 800px (max)
- [ ] Popup height: 70vh (viewport height)
- [ ] Content scrollable if exceeds height
- [ ] Header section sticky at top (SKU, Product Name)
- [ ] Actions section sticky at bottom
- [ ] All product details visible
- [ ] Proper padding and spacing

---

**Enhancement 2: Return to Supplier Workflow**

**Flow Steps**:
1. In Action popup, open "Recommended Options" dropdown
2. Select "Return to Supplier"
3. **New popup appears** over the Action popup:
   - Title: "Return to Supplier - [Product Name]"
   - Fields:
     - Supplier Name (pre-filled if exists, editable)
     - Supplier Email (required)
     - Supplier Phone (required)
     - Reason for Return (dropdown: Defective, Excess Stock, Wrong Item, Expired, Other)
     - Quantity to Return (number input, max = current quantity)
     - Notes (optional text area)
   - Buttons: "Cancel" | "Create Return Order"
4. User fills supplier details and clicks "Create Return Order"
5. System validation:
   - Email format valid
   - Phone format valid
   - Quantity > 0 and <= current stock
6. If valid:
   - Generate SUP-RET order ID (e.g., SUP-RET-2025-042)
   - Create new order in Order Management with type "SUP-RET"
   - Auto-assign to Warehouse User
   - Update inventory item status to "Returning to Supplier"
   - Reduce inventory quantity by return quantity
   - Show success toast: "Supplier Return Order SUP-RET-2025-042 created and assigned to warehouse"
   - Close both popups
7. Warehouse User can now process SUP-RET order in Order Management

**Data Flow**:
```
Inventory Action Popup
  → Select "Return to Supplier"
    → Supplier Details Popup
      → Create SUP-RET Order
        → Add to Order Management mock data
        → Update Inventory mock data
        → Show success notification
```

**Acceptance Criteria**:
- [ ] "Return to Supplier" option in "Recommended Options" dropdown
- [ ] Clicking opens new popup with supplier details form
- [ ] Supplier Name pre-filled if exists in inventory item
- [ ] Email field validates email format
- [ ] Phone field validates phone format
- [ ] Reason dropdown populated with options
- [ ] Quantity field validates (> 0, <= current stock)
- [ ] "Create Return Order" button disabled until form valid
- [ ] SUP-RET order ID generated correctly (SUP-RET-YYYY-XXX)
- [ ] Order created in Order Management mock data with correct structure
- [ ] Order auto-assigned to Warehouse User
- [ ] Inventory item status updated to "Returning to Supplier"
- [ ] Inventory quantity reduced by return quantity
- [ ] Success notification shown with order ID
- [ ] Both popups close after creation
- [ ] SUP-RET order appears in Order Management table
- [ ] SUP-RET order has "Process" button (handled by DU-004 in EPIC-1)

---

**Enhancement 3: Dispose Action**

**Flow Steps**:
1. In Action popup, open "Recommended Options" dropdown
2. Select "Dispose"
3. **Confirmation popup appears**:
   - Title: "Dispose Item - [Product Name]"
   - Warning: "This action will permanently remove this item from inventory. This cannot be undone."
   - Fields:
     - Quantity to Dispose (number input, max = current quantity)
     - Reason (dropdown: Damaged, Expired, Defective, Other)
     - Notes (optional text area)
   - Buttons: "Cancel" | "Confirm Dispose"
4. User enters quantity and reason, clicks "Confirm Dispose"
5. System validation:
   - Quantity > 0 and <= current stock
   - Reason selected
6. If valid:
   - Reduce inventory quantity by dispose quantity
   - If quantity becomes 0 → Update status to "Disposed", keep item in table for historical records
   - If quantity > 0 → Keep status as is
   - Log disposal action with user, timestamp, reason
   - Show success toast: "X units of [Product Name] disposed successfully"
   - Close both popups
   - Refresh inventory table

**Acceptance Criteria**:
- [ ] "Dispose" option in "Recommended Options" dropdown
- [ ] Clicking opens confirmation popup with warning
- [ ] Quantity field validates (> 0, <= current stock)
- [ ] Reason dropdown required
- [ ] Notes field optional
- [ ] "Confirm Dispose" button disabled until form valid
- [ ] Inventory quantity reduced correctly
- [ ] If quantity = 0 → status updated to "Disposed"
- [ ] If quantity > 0 → status unchanged
- [ ] Disposal action logged (user, timestamp, reason, quantity)
- [ ] Success notification shown
- [ ] Both popups close
- [ ] Inventory table refreshes with updated quantity/status
- [ ] Disposed items remain in table (not deleted) for records

---

### DU-011: Add Item Scan Field

**Entry Point**: Inventory page → "Add Item" button

**Current Behavior**:
- Click "Add Item" → Modal opens with manual entry fields
- User must type all product details manually
- No scanning support
- Slow for existing products

**New Behavior**:
- Click "Add Item" → Modal opens with **Scan field first**
- User can scan barcode/QR → Auto-populate if exists OR manual entry if not found

**Flow Steps**:

**Scenario 1: Existing Item Scanned**
1. Click "Add Item" button
2. Modal opens with:
   - **First field**: "Scan Item" (barcode input field with scan icon)
   - Placeholder: "Scan barcode or enter manually"
   - Auto-focus on scan field
3. User scans barcode (e.g., "123456789012")
4. System searches mock data for matching barcode/SKU
5. **Item found**:
   - All fields auto-populate:
     - SKU: SKU-001
     - Product Name: Product Alpha
     - Category: Electronics
     - Supplier: Supplier Inc.
     - Barcode: 123456789012
   - Fields remain editable
   - Quantity field empty (user must enter quantity to add)
   - Location field empty (user must enter warehouse location)
6. User enters Quantity and Location
7. Click "Add to Inventory"
8. Item added with updated quantity
9. Success toast: "150 units of Product Alpha added to inventory"
10. Modal closes

**Scenario 2: New Item Scanned (Not Found)**
1. Click "Add Item" button
2. Modal opens with Scan field first
3. User scans barcode (e.g., "999999999999")
4. System searches mock data - **not found**
5. Show message: "Product not found. Please enter details manually."
6. Barcode field shows scanned value (999999999999)
7. All other fields empty and editable:
   - SKU (auto-generated or manual)
   - Product Name
   - Category (dropdown)
   - Quantity
   - Location
   - Supplier Name
   - Supplier Email
   - Supplier Phone
8. User fills all fields manually
9. Click "Add to Inventory"
10. New item created in inventory
11. Success toast: "New item [Product Name] added to inventory"
12. Modal closes

**Scenario 3: Manual Entry (No Scan)**
1. Click "Add Item" button
2. Modal opens with Scan field first
3. User skips scan field, tabs to SKU field
4. User enters data manually (same as current flow)
5. Click "Add to Inventory"
6. Item added
7. Modal closes

**UI Layout**:
```
┌─────────────────────────────────────────────┐
│  Add Item to Inventory                  ✕   │
├─────────────────────────────────────────────┤
│                                             │
│  [Scan Icon] Scan Item *                    │
│  ┌─────────────────────────────────────┐   │
│  │ Scan barcode or enter manually...   │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ─── OR ENTER MANUALLY ───                  │
│                                             │
│  SKU *                                      │
│  ┌─────────────────────────────────────┐   │
│  │                                     │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  Product Name *                             │
│  ┌─────────────────────────────────────┐   │
│  │                                     │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ... (other fields)                         │
│                                             │
│         [Cancel]  [Add to Inventory]        │
└─────────────────────────────────────────────┘
```

**Acceptance Criteria**:
- [ ] "Add Item" button opens modal
- [ ] Scan field is first field in modal
- [ ] Scan field auto-focused on open
- [ ] Scan field accepts barcode input (numeric, alphanumeric)
- [ ] On scan, system searches inventory mock data by barcode/SKU
- [ ] If item found → All fields auto-populate (SKU, Product Name, Category, Supplier, Barcode)
- [ ] If item found → Quantity and Location remain empty (user must enter)
- [ ] If item found → User can edit any field
- [ ] If item not found → Show "Product not found" message
- [ ] If item not found → Barcode field retains scanned value
- [ ] If item not found → All other fields empty for manual entry
- [ ] Manual entry works without scanning (skip scan field)
- [ ] Form validation works (required fields)
- [ ] "Add to Inventory" creates/updates inventory item
- [ ] Success notification shown
- [ ] Modal closes after successful add
- [ ] Inventory table refreshes with new/updated item

---

## Implementation Strategy

### Phase 1: Visual Fixes (2-3 hours)
**Task**: DU-009
**Goal**: Fix table alignment for better readability

1. Update InventoryPage.tsx table column classes
2. Test alignment across all user roles
3. Verify responsiveness

**Deliverables**:
- [ ] All columns aligned correctly
- [ ] Headers match data alignment
- [ ] Consistent across user roles

---

### Phase 2: Action Popup Enhancements (10-14 hours)
**Task**: DU-010
**Goal**: Larger popup, Return to Supplier, Dispose workflows

1. Create InventoryActionFlow.tsx component:
   - Larger, scrollable popup layout
   - Sticky header and footer sections
2. Implement "Return to Supplier" flow:
   - Supplier details popup
   - Form validation
   - SUP-RET order creation
   - Inventory status update
3. Implement "Dispose" flow:
   - Confirmation popup
   - Quantity reduction
   - Status update
   - Action logging
4. Integration with Order Management mock data
5. Testing all scenarios

**Deliverables**:
- [ ] Larger, scrollable Action popup
- [ ] "Return to Supplier" creates SUP-RET orders
- [ ] SUP-RET orders appear in Order Management
- [ ] "Dispose" removes items from inventory
- [ ] All validations working
- [ ] Success notifications

---

### Phase 3: Scan Field Implementation (6-8 hours)
**Task**: DU-011
**Goal**: Scan-based item addition

1. Create AddItemFlow.tsx component:
   - Scan field as first input
   - Barcode lookup logic
   - Auto-populate on match
   - "Not found" message display
   - Manual entry mode
2. Barcode input handling (keyboard, scanner device)
3. Form validation and submission
4. Testing with existing and new items

**Deliverables**:
- [ ] Scan field functional
- [ ] Existing items auto-populate
- [ ] New items manual entry
- [ ] Form validation working
- [ ] Add to inventory successful

---

### Phase 4: Testing & Integration (4-6 hours)
**Goal**: End-to-end testing, integration validation

1. Test Inventory → SUP-RET order → Order Management flow
2. Test Dispose workflow and inventory updates
3. Test Scan field with various barcodes
4. Playwright MCP UI validation
5. Bug fixes and refinements

**Deliverables**:
- [ ] All flows tested end-to-end
- [ ] Integration with Order Management verified
- [ ] Playwright tests passing
- [ ] Zero console errors

---

## Testing Strategy

### Unit Tests
- [ ] Table column alignment rendering
- [ ] Action popup size and scroll behavior
- [ ] "Return to Supplier" form validation
- [ ] SUP-RET order creation logic
- [ ] "Dispose" quantity calculation
- [ ] Scan field barcode lookup
- [ ] Auto-populate logic for existing items
- [ ] Manual entry for new items

### Integration Tests
- [ ] Inventory Action → Return to Supplier → SUP-RET Order created → Appears in Order Management
- [ ] Inventory Action → Dispose → Inventory quantity updated
- [ ] Add Item → Scan existing → Auto-populate → Add → Inventory updated
- [ ] Add Item → Scan new → Manual entry → Add → New item created

### UI/UX Tests (Playwright MCP)
- [ ] Navigate to Inventory page
- [ ] Verify table columns aligned correctly
- [ ] Click Action button, verify larger popup opens
- [ ] Select "Return to Supplier", verify supplier popup opens
- [ ] Fill supplier form, verify SUP-RET order created
- [ ] Verify SUP-RET order appears in Order Management
- [ ] Select "Dispose", verify confirmation popup
- [ ] Dispose item, verify quantity updated
- [ ] Click "Add Item", verify scan field focused first
- [ ] Enter barcode, verify auto-populate (if exists)
- [ ] Enter invalid barcode, verify "not found" message

### Edge Cases
- [ ] Dispose entire quantity (status → "Disposed")
- [ ] Return to Supplier with partial quantity
- [ ] Scan field with invalid barcode format
- [ ] SUP-RET order creation with missing supplier info
- [ ] Multiple items with same barcode (conflict resolution)
- [ ] Network delay during order creation

---

## Success Metrics

### Quantitative
- [ ] 100% of acceptance criteria met for all 3 user stories
- [ ] Zero console errors during flows
- [ ] Action popup loads in < 500ms
- [ ] Scan field lookup completes in < 200ms
- [ ] All Playwright UI tests passing
- [ ] Code coverage > 80% for new components

### Qualitative
- [ ] Table readability improved (UX Expert review)
- [ ] Action popup usability enhanced
- [ ] Scan workflow intuitive and fast
- [ ] Error messages clear and helpful
- [ ] Visual consistency maintained

---

## Risks and Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Barcode scanner device compatibility issues | Medium | Medium | Test with multiple scanner types, fallback to keyboard input |
| SUP-RET order creation fails silently | High | Low | Add error handling, rollback inventory changes on failure |
| Duplicate barcodes in system | Medium | Low | Add barcode uniqueness validation, conflict resolution UI |
| Action popup performance with large datasets | Medium | Low | Implement virtualization if needed, optimize rendering |
| Dispose action accidental clicks | High | Low | Confirmation popup with warning, require reason selection |

---

## Dependencies

### External
- Barcode scanning library (e.g., QuaggaJS, html5-qrcode)
- Barcode scanner hardware (optional, keyboard input fallback)

### Internal
- Order Management mock data structure (for SUP-RET orders)
- EPIC-1 DU-004: Supplier Return Process Flow (processes SUP-RET orders)
- Inventory mock data structure updates

---

## Acceptance Criteria (Epic Level)

- [ ] All 3 user stories completed and tested
- [ ] Inventory table columns aligned properly across all roles
- [ ] Action popup larger, scrollable, and user-friendly
- [ ] "Return to Supplier" creates SUP-RET orders successfully
- [ ] SUP-RET orders appear in Order Management and can be processed
- [ ] "Dispose" removes items from inventory with proper logging
- [ ] Scan field auto-populates existing items
- [ ] Scan field handles "not found" gracefully
- [ ] Manual entry still works without scanning
- [ ] All flows tested via Playwright MCP
- [ ] Zero console errors
- [ ] Code reviewed and approved
- [ ] Documentation complete

---

## Related Epics
- **EPIC-1**: Order Management Enhancements (SUP-RET order processing)
- **EPIC-4**: Global UI Standardization (modal header fixes)

---

**Epic Owner**: Dev Agent
**Reviewers**: UX Expert Agent, QA Agent
**Last Updated**: 2025-11-14
**Next Review**: After implementation completion
