# EPIC-1: Order Management Enhancements

**Epic ID**: EPIC-1
**Epic Name**: Order Management Enhancements
**Module**: Order Management
**Priority**: HIGH
**Status**: Pending
**Estimated Hours**: 80-120 hours
**Estimated Duration**: 10-15 working days

---

## Epic Overview

This epic encompasses comprehensive enhancements to the Order Management module, introducing three major new workflows (Replacement, Cancellation, Supplier Return) and improving order assignment and management capabilities for all user roles. These changes will enable the warehouse to handle complex order scenarios that previously required manual intervention or were not supported.

---

## Business Value

### Current Pain Points

1. No dedicated replacement order workflow - warehouse staff manually handle replacements
2. Single cancel flow doesn't account for different fulfillment stages
3. No standardized cancellation creation process
4. Supplier returns lack proper processing workflow
5. Manual order assignment creates bottlenecks
6. Order details popup insufficient for complex reviews

### Expected Benefits

1. **Efficiency**: Automated workflows reduce manual processing time by ~60%
2. **Accuracy**: Stage-specific cancel flows prevent inventory discrepancies
3. **Merchant Satisfaction**: Faster replacement processing with transparent pricing
4. **Accountability**: Proper order assignment tracking and reassignment capability
5. **Scalability**: Standardized processes support business growth
6. **Financial Control**: Automated price difference handling in replacements

---

## User Stories Included

| Story ID | Story Name                   | User Type      | Priority | Est. Hours | Dependencies   |
| -------- | ---------------------------- | -------------- | -------- | ---------- | -------------- |
| DU-001   | Replacement Order Flow       | Warehouse User | HIGH     | 16-20      | None           |
| DU-002   | Three Distinct Cancel Flows  | Warehouse User | HIGH     | 20-24      | DU-003, DU-005 |
| DU-003   | Create Cancel Order Button   | All User Types | HIGH     | 8-10       | None           |
| DU-004   | Supplier Return Process Flow | Warehouse User | MEDIUM   | 4-6        | None           |
| DU-005   | Cancel Order Three-Dot Menu  | Manager/Admin  | MEDIUM   | 6-8        | None           |
| DU-006   | Order Details Full Screen    | Manager        | LOW      | 4-6        | None           |
| DU-007   | Edit Order Restrictions      | Manager        | LOW      | 2-3        | DU-006         |
| DU-008   | Auto-Assign Orders to Admin  | Manager        | MEDIUM   | 8-12       | None           |

**Total Stories**: 8
**Total Estimated Hours**: 80-120 hours

---

## Technical Scope

### Files to be Modified

1. **src/components/pages/OrderManagementPage.tsx** (2,600 lines)
   - Add "Create Cancel Order" button
   - Add three-dot menu with "Cancel Order" option
   - Update Process button logic for replacements
   - Update Process button logic for supplier returns
   - Implement order assignment logic
   - Convert order details to full-screen view (Manager role)
   - Add edit restrictions based on shipment status

### New Files to be Created

1. **src/components/flows/ReplacementOrderFlow.tsx**

   - Handle same SKU replacements
   - Handle different SKU replacements
   - Calculate price differences (refund/payment)
   - Generate replacement labels
   - Update inventory accordingly

2. **src/components/flows/CancelOrderFlow.tsx**

   - Stage detection logic (before pick&pack, after pick&pack, after shipping)
   - Unpack workflow for post-pick&pack cancellations
   - Return flow integration for post-shipment cancellations
   - Cancellation label generation
   - Email notification integration

3. **src/components/flows/SupplierReturnFlow.tsx**

   - Mirror existing order processing flow
   - Replace merchant info with supplier info
   - Supplier contact details
   - Return shipping label generation
   - Inventory modification tracking

4. **src/components/pages/OrderDetailsPage.tsx** (Manager role)

   - Full-screen order details view
   - Edit mode with shipment status restrictions
   - Order reassignment interface
   - Action buttons and history

5. **src/types/orders.ts** (enhancements)
   - ReplacementOrder type
   - CancellationStage enum
   - SupplierReturnOrder type
   - OrderAssignment type

### Data Model Changes

#### New Order Types

```typescript
interface ReplacementOrder extends BaseOrder {
  orderType: 'REP'
  originalOrderId: string
  replacementType: 'same-sku' | 'different-sku'
  originalProduct: Product
  replacementProduct: Product
  priceDifference: number
  paymentStatus: 'refunded' | 'collected' | 'pending' | 'none'
  priceAdjustmentApproval?: {
    required: boolean
    approvedBy?: string
    approvedAt?: Date
  }
}

interface CancellationOrder extends BaseOrder {
  orderType: 'CNL'
  originalOrderId: string
  cancellationStage: 'before-pick-pack' | 'after-pick-pack' | 'after-shipping'
  cancellationReason: string
  unpackWorkflow?: {
    status: 'pending' | 'in-progress' | 'completed'
    assignedTo: string
    itemsReturned: boolean
  }
  labelGenerated: boolean
  labelEmailedTo?: string
}

interface SupplierReturnOrder extends BaseOrder {
  orderType: 'SUP-RET'
  supplierId: string
  supplierName: string
  supplierEmail: string
  supplierPhone: string
  originalInventoryItemId: string
  returnReason: string
  trackingStatus: 'initiated' | 'packaged' | 'shipped' | 'delivered'
}

interface OrderAssignment {
  orderId: string
  assignedTo: string (userId)
  assignedBy: string (userId)
  assignedAt: Date
  reassignmentHistory: Array<{
    from: string
    to: string
    by: string
    at: Date
  }>
}
```

---

## User Experience Flow

### DU-001: Replacement Order Flow

**Entry Points**:

1. Order Management table → REP-\* order row → "Process" button (Direct processing)
2. Return Handling Flow → Step 3: Routing Decision → "Replacement Required" option (Create REP from return)
3. Merchant Return Flow → Return Type Selection → "Replacement Request" (Create REP from merchant return)

**Flow Steps**:

1. Click "Process" on replacement order
2. Modal opens showing:
   - Original order details
   - Original product (SKU, price, quantity)
   - Replacement selection dropdown (filtered by category)
3. Select replacement product:
   - If same SKU → Show confirmation, no price adjustment
   - If different SKU → Show price comparison:
     - Original price: $100
     - New price: $120
     - Difference: +$20 (merchant pays) OR -$20 (merchant refunded)
4. If price difference exists:
   - Show payment/refund section
   - If merchant refuses payment → "Request Admin Approval" button
   - If approved → Continue
5. Generate replacement label (Order ID, REP ID, barcode)
6. Email label option
7. Update order status → "Replacement Processed"
8. Update inventory (return original if applicable, reserve replacement)

**Acceptance Criteria**:

- [ ] Same SKU replacement processes without price adjustment
- [ ] Different SKU shows accurate price difference
- [ ] Refund flow works for cheaper replacements
- [ ] Payment collection works for expensive replacements
- [ ] Admin approval flow works when merchant refuses payment
- [ ] Partial replacements supported (quantity < original)
- [ ] Optional "Refurbished" tag can be added
- [ ] Replacement label generated correctly
- [ ] Email functionality works
- [x] Inventory updated accurately

**Integration with Returns** (Completed 2025-11-18):

- [x] Return handling flow can create replacement orders
- [x] Merchant return flow can create replacement orders
- [x] Replacement orders appear in Order Management table
- [x] Status updates propagate correctly
- [x] Full end-to-end workflow from return → replacement → completion

---

### DU-002: Three Distinct Cancel Flows

**Entry Point**: Order Management table → ORD-\* order with "Cancel" action available

**Flow 1: Cancel Before Pick & Pack**

1. Click "Cancel" on pending order
2. Modal shows: "Order has not been picked yet. This will be an immediate cancellation."
3. Select reason from dropdown (Merchant requested, Out of stock, Pricing error, etc.)
4. Click "Confirm Cancellation"
5. Order status → "Cancelled"
6. No further warehouse action needed
7. Email notification sent to merchant

**Flow 2: Cancel After Pick & Pack (Before Shipment)**

1. Click "Cancel" on picked/packed order
2. Modal shows: "Order has been picked and packed. Requires unpack workflow."
3. Select reason from dropdown
4. Click "Confirm Cancellation"
5. Order status → "Cancellation Pending - Unpack Required"
6. Warehouse user sees "Unpack" task
7. Warehouse user performs unpack, scans items back to inventory
8. System auto-generates return label (shared with merchant)
9. Items returned to inventory
10. Order status → "Cancelled"

**Flow 3: Cancel After Shipping**

1. Click "Cancel" on shipped order
2. Modal shows: "Order has been shipped. This will follow return process."
3. Select reason from dropdown
4. Click "Confirm Cancellation"
5. System initiates return flow:
   - Generate return label
   - Email to merchant
   - Wait for return shipment
6. Warehouse user processes return (inspection, refund/collection, restocking/reject)
7. Order status → "Cancelled - Returned"

**Acceptance Criteria**:

- [ ] System correctly detects order fulfillment stage
- [ ] Correct cancel flow triggered based on stage
- [ ] Before pick&pack: immediate cancellation works
- [ ] After pick&pack: unpack workflow initiates
- [ ] Warehouse user can complete unpack task
- [ ] Items returned to inventory with correct quantities
- [ ] After shipping: return flow initiates automatically
- [ ] Return label auto-generated and emailed
- [ ] Cancellation reasons captured correctly
- [ ] Status updates reflect current stage
- [ ] Merchant receives email notifications at each stage

---

### DU-003: Create Cancel Order Button

**Entry Point**: Order Management table → Action toolbar

**Flow Steps**:

1. User clicks "Create Cancel Order" button (beside "Create Return Order")
2. Modal opens with form:
   - Order ID input (search/scan)
   - Auto-populate: Order details, items, quantity, merchant info
3. Select cancellation reason (dropdown/text field)
4. Generate Cancellation Label section:
   - Shows: Order ID, Cancel ID (CNL-2025-XXX), merchant info, barcode/QR
   - Preview label
5. Email label checkbox with merchant email pre-filled
6. Click "Create Cancellation"
7. New CNL-\* order appears in table with status "Cancelled - Awaiting Pickup"
8. After pickup/mailing, warehouse user marks as "Received"
9. Process follows standard return process

**Acceptance Criteria**:

- [ ] Button appears in Order Management toolbar for all user types
- [ ] Modal matches Return Order creation UX
- [ ] Order search/lookup works
- [ ] Order details auto-populate correctly
- [ ] Cancellation reasons dropdown populated
- [ ] Label generation works (matching Return Label format)
- [ ] Label shows Order ID, Cancel ID, merchant info, barcode/QR
- [ ] Email functionality works
- [ ] CNL-\* order appears in table after creation
- [ ] Status workflow matches return process after receipt

---

### DU-004: Supplier Return Process Flow

**Entry Point**: Order Management table → SUP-RET-\* order row → "Process" button

**Flow Steps**:

1. Click "Process" on supplier return order
2. Modal opens showing (identical to regular order "Start" flow, but with supplier info):
   - Supplier name, email, phone
   - Product details (SKU, quantity, reason for return)
   - Return address
3. Warehouse user processes items:
   - Scan items
   - Package for return shipment
   - Generate shipping label
4. Update inventory status (mark as "Returning to Supplier")
5. Track shipment status until delivered to supplier
6. Inventory item removed after delivery confirmation

**Acceptance Criteria**:

- [ ] SUP-RET-\* orders show "Process" button in Actions column
- [ ] Flow matches existing "Start" button UX pattern
- [ ] Supplier information displayed instead of merchant information
- [ ] Supplier name field populated
- [ ] Supplier email field populated
- [ ] Supplier phone field populated
- [ ] Product scanning works
- [ ] Shipping label generation works
- [ ] Inventory status updates to "Returning to Supplier"
- [ ] Tracking integration works
- [ ] Inventory removed after delivery confirmation

---

### DU-005: Cancel Order Three-Dot Menu

**Entry Point**: Order Management table (Manager/Admin view) → Three-dot menu on order row

**Flow Steps**:

1. Click three-dot (⋮) menu on order row
2. Menu shows options: View Details, Edit, **Cancel Order**, Reassign, etc.
3. Click "Cancel Order"
4. Popup opens with:
   - Order details summary (Order ID, items, merchant, status)
   - "Reason for Cancellation" dropdown or text field
5. Select reason and click "Confirm"
6. System determines appropriate cancel flow (same as DU-002)
7. Order status updates to "Cancelled"
8. Notification sent to merchant

**Acceptance Criteria**:

- [ ] Three-dot menu exists for Manager/Admin roles
- [ ] "Cancel Order" option appears in menu
- [ ] Popup shows order details correctly
- [ ] Reason dropdown/field works
- [ ] Cancellation triggers correct flow (same as Warehouse User flow)
- [ ] Order status updates to "Cancelled"
- [ ] Works identically to Warehouse User "Create Cancel Order" flow
- [ ] Merchant notification sent

---

### DU-006: Order Details Full Screen

**Entry Point**: Order Management table (Manager view) → Click on order row or "View Details"

**Current Behavior**: Order details open in popup/modal
**New Behavior**: Order details open as full screen page

**Flow Steps**:

1. Manager clicks on order row
2. App navigates to full screen order details page (new route: `/orders/:orderId`)
3. Page shows:
   - Header: Order ID, status badge, back button
   - Order information sections (expandable/tabs)
   - Product details table
   - Merchant information
   - Timeline/history
   - Actions section (Edit, Cancel, Reassign, etc.)
4. Click "Back to Orders" to return to table

**Acceptance Criteria**:

- [ ] Manager role sees full-screen view (NOT popup)
- [ ] New route created: `/orders/:orderId`
- [ ] All order information displayed comprehensively
- [ ] Layout is clean and well-organized
- [ ] Back button navigates to Order Management table
- [ ] Actions available from this screen (Edit, Cancel, etc.)
- [ ] Warehouse User and Admin still see popup (only Manager gets full screen)

---

### DU-007: Edit Order Restrictions

**Entry Point**: Order Details page → Edit button or Edit popup

**Current Behavior**: Orders can be edited anytime
**New Behavior**: Orders can only be edited if not yet shipped

**Flow Steps**:

1. Manager opens order details
2. System checks order status
3. If status is "Pending", "In Progress", "Picked", "Packed" → Edit button enabled
4. If status is "Shipped", "Delivered", "Cancelled", "Returned" → Edit button disabled/hidden
5. If user tries to edit shipped order, show message: "This order has been shipped and cannot be edited"

**Acceptance Criteria**:

- [ ] Edit button disabled for shipped orders
- [ ] Edit button enabled for non-shipped orders
- [ ] Status check includes: Shipped, Delivered, In Transit
- [ ] Clear error message shown if edit attempted on shipped order
- [ ] Edit restrictions apply to Edit button in order details
- [ ] Edit restrictions apply to Edit option in three-dot menu
- [ ] Admin can still edit shipped orders (override capability)

---

### DU-008: Auto-Assign Orders to Admin

**Entry Point**: New order creation (system-level)

**Current Behavior**: Orders not assigned
**New Behavior**: All new orders auto-assigned to Admin, Admin can reassign to Managers

**Flow Steps**:

1. **New Order Created**:

   - System automatically sets `assignedTo: "admin-user-id"`
   - Assignment timestamp recorded
   - Order appears in Admin's queue

2. **Admin Reassigns Order** (via Order Details):

   - Admin opens order details
   - Clicks "Reassign" button
   - Modal shows dropdown of Warehouse Managers
   - Admin selects manager and clicks "Confirm"
   - Order `assignedTo` updated
   - Reassignment added to history
   - Manager receives notification

3. **Admin Reassigns Order** (via Three-Dot Menu):

   - Admin clicks three-dot menu on order row
   - Selects "Reassign"
   - Same modal flow as above

4. **Viewing Assignment**:
   - Order table shows "Assigned To" column
   - Order details shows assignment section with history

**Data Model**:

```typescript
interface Order {
  // ... existing fields
  assignedTo: string; // userId
  assignedBy: string; // userId (always "admin" for new orders)
  assignedAt: Date;
  assignmentHistory: Array<{
    from: string;
    to: string;
    by: string;
    at: Date;
    reason?: string;
  }>;
}
```

**Acceptance Criteria**:

- [ ] All new orders have `assignedTo` = Admin user ID
- [ ] Assignment timestamp captured on creation
- [ ] Order table shows "Assigned To" column
- [ ] Admin can reassign via Order Details page
- [ ] Admin can reassign via three-dot menu "Reassign" option
- [ ] Reassignment modal shows list of Warehouse Managers
- [ ] Reassignment updates order assignment
- [ ] Reassignment history tracked (from, to, by, at)
- [ ] Manager receives notification on assignment
- [ ] Order details shows current assignment and history

---

## Implementation Strategy

### Phase 1: Foundation (16-24 hours)

**Tasks**: DU-003, DU-005, DU-006
**Goal**: Establish Cancel Order entry points and Order Details infrastructure

1. Create "Create Cancel Order" button and modal
2. Add "Cancel Order" to three-dot menu
3. Create OrderDetailsPage.tsx for full-screen view
4. Set up routing for Manager role

**Deliverables**:

- Cancel Order button functional (without flows)
- Three-dot menu option working
- Full-screen order details page (Manager)
- Cancel order modal UI complete

---

### Phase 2: Simple Flows (12-18 hours)

**Tasks**: DU-004, DU-007, DU-008
**Goal**: Implement straightforward enhancements

1. Build Supplier Return Flow (mirror existing flow)
2. Add edit restrictions based on shipment status
3. Implement auto-assignment logic and reassignment interface

**Deliverables**:

- SUP-RET-\* orders process correctly
- Edit restrictions enforced
- New orders auto-assigned to Admin
- Reassignment functionality working

---

### Phase 3: Complex Flows (36-48 hours)

**Tasks**: DU-001, DU-002
**Goal**: Build Replacement and Cancellation flows

1. Build ReplacementOrderFlow.tsx:

   - Same SKU logic
   - Different SKU logic
   - Price calculation
   - Payment/refund handling
   - Admin approval for refused payments
   - Partial replacement support
   - Label generation

2. Build CancelOrderFlow.tsx:
   - Stage detection logic
   - Flow 1: Before Pick&Pack
   - Flow 2: After Pick&Pack (unpack workflow)
   - Flow 3: After Shipping (return integration)
   - Label generation
   - Email notifications

**Deliverables**:

- Replacement flow fully functional with all scenarios
- Three cancel flows working based on order stage
- Unpack workflow for post-pick cancellations
- Return integration for post-ship cancellations
- Labels generating correctly
- Email notifications working

---

### Phase 4: Testing & Polish (16-20 hours)

**Goal**: Comprehensive testing, bug fixes, UX refinement

1. Unit testing for all flows
2. Integration testing across order types
3. User acceptance testing (UAT)
4. Playwright MCP UI validation
5. Bug fixes and refinements
6. Documentation updates

**Deliverables**:

- All user stories pass acceptance criteria
- Zero console errors
- Playwright test suite passing
- User documentation complete

---

## Testing Strategy

### Unit Tests

- [ ] ReplacementOrderFlow: Same SKU replacement
- [ ] ReplacementOrderFlow: Different SKU replacement
- [ ] ReplacementOrderFlow: Price calculation (higher/lower/equal)
- [ ] ReplacementOrderFlow: Admin approval flow
- [ ] CancelOrderFlow: Stage detection logic
- [ ] CancelOrderFlow: Before Pick&Pack cancellation
- [ ] CancelOrderFlow: After Pick&Pack unpack workflow
- [ ] CancelOrderFlow: After Shipping return flow
- [ ] OrderAssignment: Auto-assignment to Admin
- [ ] OrderAssignment: Reassignment logic

### Integration Tests

- [ ] Create Cancel Order → Process Cancel Order → Complete
- [ ] Create Replacement Order → Process → Complete
- [ ] Supplier Return Order → Process → Track → Complete
- [ ] Order Assignment → Reassignment → Notification
- [ ] Cancel Order (Shipped) → Return Flow → Complete

### UI/UX Tests (Playwright MCP)

- [ ] Navigate to Order Management page
- [ ] Verify "Create Cancel Order" button exists
- [ ] Click button, verify modal opens
- [ ] Fill cancellation form, verify label generation
- [ ] Verify REP-\* order "Process" button opens replacement flow
- [ ] Verify three-dot menu shows "Cancel Order" for Manager
- [ ] Verify order details open full-screen for Manager
- [ ] Verify edit button disabled for shipped orders
- [ ] Verify new orders show Admin assignment

### Edge Cases

- [ ] Replacement with $0 price difference
- [ ] Cancel order with missing stage data
- [ ] Reassign order to manager who no longer exists
- [ ] Unpack workflow interrupted mid-process
- [ ] Supplier return tracking timeout
- [ ] Multiple reassignments in quick succession

---

## Success Metrics

### Quantitative

- [ ] 100% of acceptance criteria met for all 8 user stories
- [ ] Zero console errors during flow execution
- [ ] Page load time < 2 seconds for Order Details full screen
- [ ] All Playwright UI tests passing
- [ ] Code coverage > 80% for new components

### Qualitative

- [ ] Flows intuitive and easy to follow (UX Expert review)
- [ ] Error messages clear and actionable
- [ ] Visual consistency with existing app design
- [ ] Responsive design works on tablet/desktop
- [ ] Accessibility standards met (ARIA labels, keyboard navigation)

---

## Risks and Mitigations

| Risk                                     | Impact | Likelihood | Mitigation                                                  |
| ---------------------------------------- | ------ | ---------- | ----------------------------------------------------------- |
| Price calculation errors in replacements | High   | Medium     | Extensive testing with edge cases, manual verification step |
| Stage detection fails for cancellations  | High   | Medium     | Robust status checking, fallback to manual stage selection  |
| Unpack workflow incomplete/abandoned     | Medium | Medium     | Add resume capability, timeout notifications                |
| Reassignment notifications not received  | Medium | Low        | Email + in-app notification redundancy                      |
| Label generation fails                   | High   | Low        | Error handling, retry mechanism, manual label option        |
| Inventory sync issues                    | High   | Medium     | Transaction-based updates, reconciliation checks            |

---

## Dependencies

### External

- Email service integration for label delivery
- Payment gateway for replacement price differences (if real payments)
- Barcode/QR generation library
- Shipping/tracking API for supplier returns

### Internal

- Mock data structure updates for new order types
- User management system for assignment/reassignment
- Notification system for alerts
- Inventory system for stock updates

---

## Acceptance Criteria (Epic Level)

- [ ] All 8 user stories completed and tested
- [ ] Replacement flow handles all scenarios (same/different SKU, price differences, approvals)
- [ ] Three cancel flows work correctly based on order stage
- [ ] Cancel Order creation matches Return Order UX
- [ ] Supplier Return orders process identically to regular orders
- [ ] Manager sees full-screen order details
- [ ] Edit restrictions enforced for shipped orders
- [ ] New orders auto-assigned to Admin
- [ ] Admin can reassign orders to Managers
- [ ] All flows tested via Playwright MCP
- [ ] Zero console errors
- [ ] Code reviewed and approved
- [ ] Documentation complete

---

## Related Epics

- **EPIC-4**: Global UI Standardization (fixed modal headers, priority filters)
- **EPIC-2**: Inventory Module Updates (supplier return order creation from inventory)

---

**Epic Owner**: Dev Agent
**Reviewers**: Architect Agent, UX Expert Agent, QA Agent
**Last Updated**: 2025-11-14
**Next Review**: After Phase 1 completion
