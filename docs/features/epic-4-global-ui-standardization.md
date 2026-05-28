# EPIC-4: Global UI Standardization

**Epic ID**: EPIC-4
**Epic Name**: Global UI Standardization
**Module**: Across Whole App
**Priority**: HIGH
**Status**: Pending
**Estimated Hours**: 8-12 hours
**Estimated Duration**: 1-2 working days

---

## Epic Overview

This epic focuses on establishing consistent UI patterns across the entire Warehouse Management Application. These changes may seem small individually, but collectively they create a cohesive, professional, and intuitive user experience. By standardizing modal headers, filters, terminology, and button patterns, we eliminate visual inconsistencies that can confuse users and make the app feel unpolished.

---

## Business Value

### Current Pain Points

1. **Modal Scroll Confusion**: Headers scroll with content, causing users to lose context of what modal they're in
2. **Priority Inconsistency**: Multiple priority levels (High, Medium, Low, Urgent, Critical, etc.) create confusion
3. **Redundant Buttons**: "Close" button AND "X" icon clutter UI and waste space
4. **Terminology Mismatch**: "Merchant" used throughout app when business refers to "Merchants" - creates communication disconnect with clients

### Expected Benefits

1. **Usability**: Fixed headers keep context visible at all times - reduces errors by ~25%
2. **Clarity**: 3 consistent priority levels simplify decision-making and filtering
3. **Efficiency**: Single close mechanism (X icon) declutters UI, improves aesthetic
4. **Professionalism**: Correct terminology ("Merchant") aligns with business language and client expectations
5. **Consistency**: Standardized patterns reduce cognitive load, speed up user training
6. **Scalability**: Established UI patterns make future development faster and more consistent

---

## User Stories Included

| Story ID | Story Name                         | User Type      | Priority | Est. Hours | Dependencies |
| -------- | ---------------------------------- | -------------- | -------- | ---------- | ------------ |
| DU-023   | Fixed Modal Headers                | All User Types | HIGH     | 4-6        | None         |
| DU-024   | Priority Filter Standardization    | All User Types | HIGH     | 2-3        | None         |
| DU-025   | Remove Close Button Where X Exists | All User Types | LOW      | 2-3        | DU-023       |
| DU-026   | Replace Merchant → Merchant        | All User Types | HIGH     | 2-3        | None         |

**Total Stories**: 4
**Total Estimated Hours**: 10-15 hours

---

## Technical Scope

### Files to be Modified

**All Modal/Dialog Components** (~20+ files):

1. **src/components/ui/dialog.tsx** - Base dialog component
2. All flow components:
   - ProcessOrderFlow.tsx
   - ReturnOrderFlow.tsx
   - SLAConfigurationFlow.tsx
   - SystemConfigFlow.tsx
   - WorkflowBuilderFlow.tsx
   - ReplacementOrderFlow.tsx (new, from EPIC-1)
   - CancelOrderFlow.tsx (new, from EPIC-1)
   - SupplierReturnFlow.tsx (new, from EPIC-1)
   - InventoryActionFlow.tsx (new, from EPIC-2)
   - AddItemFlow.tsx (new, from EPIC-2)
   - CreateSchedulePage.tsx (new, from EPIC-3)
   - TimeEditPopup.tsx (new, from EPIC-3)
   - LeaveChatComponent.tsx (new, from EPIC-3)

**All Pages with Filters** (~8+ files):

- OrderManagementPage.tsx
- InventoryPage.tsx
- HRMSPage.tsx
- DashboardPages (if they have priority filters)
- ReportsPage.tsx (if exists)

**All Components with "Merchant" References** (~40+ files):

- OrderManagementPage.tsx (53 instances)
- All order-related flow components
- Dashboard components
- Report components
- Mock data files (orders.ts, merchants.ts → merchants.ts)

---

## User Experience Flow

### DU-023: Fixed Modal Headers

**Entry Point**: Any popup/modal in the application

**Current Problem**:

```
┌────────────────────────────────────┐
│  Process Order - ORD-2025-001  ✕  │ ← Header scrolls with content
│                                    │
│  Merchant: Merchant A              │
│  Items: Product X (2), Product Y(1)│
│  ...                               │
│  [Scroll down...]                  │
│                                    │
│  ...more content...                │
│  [Header is now off-screen!]       │
│  User forgets which order they're  │
│  processing.                       │
│                                    │
│        [Cancel]  [Confirm]         │
└────────────────────────────────────┘
```

**New Behavior**:

```
┌────────────────────────────────────┐
│  Process Order - ORD-2025-001  ✕  │ ← FIXED HEADER (sticky)
├────────────────────────────────────┤
│  Merchant: Merchant A              │ ↕
│  Items: Product X (2), Product Y(1)│ Scrollable
│  ...                               │ Content
│  [Scroll down...]                  │ Area
│  ...more content...                │ ↕
│  [Header still visible at top!]    │
│                                    │
├────────────────────────────────────┤
│        [Cancel]  [Confirm]         │ ← FIXED FOOTER (optional)
└────────────────────────────────────┘
```

**Implementation**:

```tsx
// src/components/ui/dialog.tsx
const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, ...props }, ref) => (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-0", // gap-0 instead of gap-4
          "border bg-background shadow-lg duration-200 data-[state=open]:animate-in",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
          "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
          "sm:rounded-lg",
          "max-h-[90vh] overflow-hidden flex flex-col", // NEW: flex container
          className
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
);

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      "p-6 border-b sticky top-0 bg-background z-10", // NEW: sticky header
      className
    )}
    {...props}
  />
);

const DialogBody = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "p-6 overflow-y-auto flex-1", // NEW: scrollable body
      className
    )}
    {...props}
  />
);

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      "p-6 border-t sticky bottom-0 bg-background z-10", // NEW: sticky footer
      className
    )}
    {...props}
  />
);
```

**Usage Pattern**:

```tsx
<Dialog>
  <DialogContent>
    <DialogHeader>
      {" "}
      {/* Sticky at top */}
      <DialogTitle>Process Order - ORD-2025-001</DialogTitle>
      <DialogDescription>Review and process this order</DialogDescription>
    </DialogHeader>

    <DialogBody>
      {" "}
      {/* Scrollable */}
      {/* Long content here */}
    </DialogBody>

    <DialogFooter>
      {" "}
      {/* Sticky at bottom */}
      <Button variant="outline" onClick={onCancel}>
        Cancel
      </Button>
      <Button onClick={onConfirm}>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

**Affected Components**:

- All order processing flows
- All inventory flows
- All HRMS flows
- All configuration flows
- Settings modals
- Confirmation dialogs
- Any custom modal components

**Acceptance Criteria**:

- [ ] Base Dialog component updated with sticky header support
- [ ] DialogHeader has `sticky top-0` positioning
- [ ] DialogBody has `overflow-y-auto` for scrolling
- [ ] DialogFooter has `sticky bottom-0` positioning (optional)
- [ ] DialogContent uses flexbox layout (`flex flex-col`)
- [ ] Max height set to `90vh` to prevent viewport overflow
- [ ] Header visible at all times when content scrolls
- [ ] Footer visible at all times (if present)
- [ ] Works on all screen sizes (desktop, tablet)
- [ ] Z-index stacking correct (header/footer above body)
- [ ] Smooth scrolling behavior
- [ ] All 20+ modal components refactored to use new pattern
- [ ] Tested with short content (no scroll) and long content (scrolling)
- [ ] No visual regressions

---

### DU-024: Priority Filter Standardization

**Entry Point**: Order Management, Inventory, HRMS, Dashboard - any module with priority filters

**Current Problem**:

- Order Management filter: High, Medium, Low, **Urgent**, **Critical**
- Some filters have: Normal, **Low Priority**, **High Priority**
- Inventory might have different set
- Inconsistent across modules → confusing for users

**New Standard**: Only 3 priority levels across entire app

**Standardized Priority Levels**:

1. **High** (Red badge, urgent attention)
2. **Medium** (Yellow/Orange badge, normal priority)
3. **Low** (Green/Gray badge, can wait)

**Changes Required**:

**1. Order Management Page**

```tsx
// BEFORE
<Select value={priorityFilter} onValueChange={setPriorityFilter}>
  <SelectItem value="all">All Priorities</SelectItem>
  <SelectItem value="urgent">Urgent</SelectItem>
  <SelectItem value="high">High</SelectItem>
  <SelectItem value="medium">Medium</SelectItem>
  <SelectItem value="low">Low</SelectItem>
  <SelectItem value="critical">Critical</SelectItem>
</Select>

// AFTER
<Select value={priorityFilter} onValueChange={setPriorityFilter}>
  <SelectItem value="all">All Priorities</SelectItem>
  <SelectItem value="high">High</SelectItem>
  <SelectItem value="medium">Medium</SelectItem>
  <SelectItem value="low">Low</SelectItem>
</Select>
```

**2. Inventory Page**

```tsx
// Same 3-option filter
<Select value={priorityFilter} onValueChange={setPriorityFilter}>
  <SelectItem value="all">All Priorities</SelectItem>
  <SelectItem value="high">High</SelectItem>
  <SelectItem value="medium">Medium</SelectItem>
  <SelectItem value="low">Low</SelectItem>
</Select>
```

**3. HRMS Page** (if applicable)

- Same pattern

**4. Dashboard/Reports**

- Same pattern

**5. Mock Data Migration**

```typescript
// src/mockData/orders.ts
// BEFORE
orders: [
  { id: "ORD-001", priority: "urgent", ... },
  { id: "ORD-002", priority: "critical", ... },
  { id: "ORD-003", priority: "high", ... },
]

// AFTER - Map to standard 3 levels
orders: [
  { id: "ORD-001", priority: "high", ... },    // urgent → high
  { id: "ORD-002", priority: "high", ... },    // critical → high
  { id: "ORD-003", priority: "high", ... },
]
```

**Priority Badge Component**:

```tsx
const PriorityBadge = ({
  priority,
}: {
  priority: "high" | "medium" | "low";
}) => {
  const config = {
    high: { color: "bg-red-100 text-red-800 border-red-200", label: "High" },
    medium: {
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      label: "Medium",
    },
    low: { color: "bg-gray-100 text-gray-800 border-gray-200", label: "Low" },
  }[priority];

  return <Badge className={config.color}>{config.label}</Badge>;
};
```

**Modules to Update**:

1. Order Management (ORD-_, RET-_, CNL-_, REP-_, SUP-RET-\*)
2. Inventory (if has priority)
3. HRMS (if has priority)
4. Supplier Returns
5. Replacements
6. Cancellations
7. Dashboard charts/stats
8. Reports/Analytics

**Acceptance Criteria**:

- [ ] Priority filter in Order Management has exactly 3 options: High, Medium, Low
- [ ] Priority filter in Inventory has exactly 3 options: High, Medium, Low
- [ ] Priority filter in all other modules standardized to 3 options
- [ ] "All Priorities" option available in all filters
- [ ] No "Urgent", "Critical", "Normal", etc. options anywhere
- [ ] Mock data updated: all priorities mapped to High/Medium/Low
- [ ] Priority badges consistent: Red (High), Yellow (Medium), Gray (Low)
- [ ] Filter functionality works correctly with new values
- [ ] Data migration script run (if needed for persistent data)
- [ ] Tested across all modules
- [ ] No console errors related to undefined priority values
- [ ] Documentation updated with new priority definitions

---

### DU-025: Remove Close Button Where X Exists

**Entry Point**: Any modal/popup with both "Close" button and "X" icon

**Current Problem**:

```
┌────────────────────────────────────┐
│  Process Order               ✕     │ ← X icon
├────────────────────────────────────┤
│                                    │
│  [Content]                         │
│                                    │
│        [Close]  [Confirm]          │ ← Redundant "Close" button
└────────────────────────────────────┘
```

Two ways to close → confusing, cluttered

**New Behavior**:

```
┌────────────────────────────────────┐
│  Process Order               ✕     │ ← X icon (only close mechanism)
├────────────────────────────────────┤
│                                    │
│  [Content]                         │
│                                    │
│                [Confirm]           │ ← Only action buttons
└────────────────────────────────────┘
```

One way to close (X icon) → clean, clear

**Implementation Strategy**:

**1. Identify All Modals**:

- Grep for "Close" button text
- Check all DialogFooter sections
- Review all flow components

**2. Remove Redundant Buttons**:

```tsx
// BEFORE
<DialogFooter>
  <Button variant="outline" onClick={onClose}>Close</Button>
  <Button variant="outline" onClick={onCancel}>Cancel</Button>
  <Button onClick={onConfirm}>Confirm</Button>
</DialogFooter>

// AFTER - Remove "Close" if X icon exists
<DialogFooter>
  <Button variant="outline" onClick={onCancel}>Cancel</Button>
  <Button onClick={onConfirm}>Confirm</Button>
</DialogFooter>
```

**3. Keep "Cancel" vs "Close" Logic**:

- **Close**: Just dismisses modal (no action) → Use X icon only
- **Cancel**: Discards changes/progress → Keep "Cancel" button if needed
- **Example**:
  - View-only modal → No "Cancel" or "Close" button, just X icon
  - Form modal → Keep "Cancel" button (discards form), X icon also closes
  - Confirmation modal → Keep "Cancel" (don't proceed), X icon also closes

**4. Ensure X Icon Always Present**:

```tsx
<DialogHeader>
  <DialogTitle>Process Order</DialogTitle>
  <DialogClose>
    {" "}
    {/* X icon always here */}
    <X className="h-4 w-4" />
    <span className="sr-only">Close</span>
  </DialogClose>
</DialogHeader>
```

**Affected Components**:

- ProcessOrderFlow
- ReturnOrderFlow
- CancelOrderFlow
- ReplacementOrderFlow
- SupplierReturnFlow
- InventoryActionFlow
- AddItemFlow
- CreateSchedulePage (if has both)
- TimeEditPopup
- All configuration flows
- All view-only modals

**Acceptance Criteria**:

- [ ] All modals/popups have X icon in header
- [ ] No modal has both "Close" button AND X icon
- [ ] "Close" buttons removed from all view-only modals
- [ ] "Cancel" buttons kept where appropriate (forms, confirmations)
- [ ] X icon click closes modal correctly
- [ ] ESC key closes modal (existing Radix UI behavior)
- [ ] Click outside modal closes it (if configured)
- [ ] Visual consistency across all modals
- [ ] No accidental removal of necessary "Cancel" buttons
- [ ] Tested all ~20+ modal components
- [ ] No regressions in close functionality

---

### DU-026: Replace Merchant → Merchant

**Entry Point**: Entire application

**Business Context**:

- Company refers to buyers as "Merchants" (businesses buying products for resale)
- Current app uses "Merchant" terminology (53+ instances in OrderManagementPage.tsx alone)
- Creates disconnect when clients use the app and see "Merchant" instead of expected "Merchant"

**Scope**: Replace ALL instances of "merchant" with "merchant" across entire codebase

**Search Strategy**:

```bash
# Find all instances (case-insensitive)
grep -ri "merchant" src/

# Expected results: 200+ instances across:
- Component files (.tsx, .ts)
- Mock data files (orders.ts, merchants.ts)
- Type definitions (types.ts)
- Comments and documentation
```

**Categories of Changes**:

**1. UI Text**:

```tsx
// BEFORE
<Label>Merchant Name</Label>
<p>Merchant: {order.merchantName}</p>
<DialogTitle>Merchant Information</DialogTitle>

// AFTER
<Label>Merchant Name</Label>
<p>Merchant: {order.merchantName}</p>
<DialogTitle>Merchant Information</DialogTitle>
```

**2. Variable Names**:

```tsx
// BEFORE
const [merchantName, setMerchantName] = useState("");
const merchantInfo = order.merchant;
const fetchMerchantData = async () => {};

// AFTER
const [merchantName, setMerchantName] = useState("");
const merchantInfo = order.merchant;
const fetchMerchantData = async () => {};
```

**3. Object Properties**:

```typescript
// BEFORE
interface Order {
  merchantId: string;
  merchantName: string;
  merchantEmail: string;
  merchantPhone: string;
}

// AFTER
interface Order {
  merchantId: string;
  merchantName: string;
  merchantEmail: string;
  merchantPhone: string;
}
```

**4. File Names**:

```bash
# BEFORE
src/mockData/merchants.ts
src/types/merchant.ts
src/components/MerchantInfoCard.tsx

# AFTER
src/mockData/merchants.ts
src/types/merchant.ts
src/components/MerchantInfoCard.tsx
```

**5. Mock Data**:

```typescript
// BEFORE
export const merchants = [
  { id: "CUST-001", name: "ABC Corp", ... }
]

// AFTER
export const merchants = [
  { id: "MERCH-001", name: "ABC Corp", ... }
]
```

**6. Comments**:

```typescript
// BEFORE
// Fetch merchant data from API

// AFTER
// Fetch merchant data from API
```

**7. Type Names**:

```typescript
// BEFORE
type Merchant = { ... }
type MerchantInfo = { ... }

// AFTER
type Merchant = { ... }
type MerchantInfo = { ... }
```

**Implementation Approach**:

**Phase 1: Find & Replace (Automated)**

1. Use VSCode global find/replace
2. Search: `merchant` (case-insensitive)
3. Replace: `merchant`
4. Review each replacement carefully (some may be in comments, strings, etc.)

**Phase 2: Manual Review**

1. Check all UI text visible to users
2. Verify all variable/function names updated
3. Update all type definitions
4. Rename files if necessary
5. Update imports after file renames

**Phase 3: Mock Data**

1. Rename merchants.ts → merchants.ts
2. Update all merchant IDs: CUST-001 → MERCH-001
3. Update object properties
4. Update references throughout app

**Phase 4: Testing**

1. Build project - check for TypeScript errors
2. Run app - verify all pages load
3. Visual check - all UI text says "Merchant"
4. Check console - no errors about undefined merchant properties
5. Playwright MCP validation

**Edge Cases to Consider**:

- **B2C vs B2B**: If app ever needs to support both merchants (end users) and merchants (businesses), we may need both terms. For now, client specifies "merchant" only.
- **API Contracts**: If connecting to real backend, ensure API expects "merchant" or map on frontend
- **Historical Data**: If persistent data exists with "merchant" fields, may need migration
- **Third-party Libraries**: Some libraries might use "merchant" in their APIs - don't change those

**Files Most Affected** (estimated):

1. OrderManagementPage.tsx (~53 instances)
2. ProcessOrderFlow.tsx (~15 instances)
3. ReturnOrderFlow.tsx (~10 instances)
4. mockData/orders.ts (~20 instances)
5. mockData/merchants.ts → merchants.ts (entire file)
6. types/orders.ts (~8 instances)
7. DashboardPages (~15 instances)
8. All new flow components from EPIC-1, EPIC-2

**Acceptance Criteria**:

- [ ] Zero instances of "merchant" in user-facing text
- [ ] All variable names use "merchant"
- [ ] All type definitions use "merchant"
- [ ] All object properties use "merchant"
- [ ] Mock data file renamed: merchants.ts → merchants.ts
- [ ] All IDs updated: CUST-_ → MERCH-_
- [ ] All imports updated after file renames
- [ ] TypeScript compilation succeeds (no type errors)
- [ ] App runs without errors
- [ ] Visual verification: All UI says "Merchant"
- [ ] Playwright MCP tests pass
- [ ] No console errors
- [ ] Comments and documentation updated
- [ ] Grep search for "merchant" returns 0 results (excluding node_modules, third-party)

**Estimated Instances**:

- UI Text: ~100 instances
- Variable Names: ~50 instances
- Type Definitions: ~20 instances
- Mock Data: ~30 instances
- Comments: ~15 instances
  **Total**: ~215 instances

---

## Implementation Strategy

### Phase 1: Foundation (4-6 hours)

**Task**: DU-023, DU-024
**Goal**: Establish core UI standards (modals, filters)

1. Update Dialog base component for sticky headers
2. Refactor DialogHeader, DialogBody, DialogFooter
3. Update all existing modals to use new pattern
4. Standardize priority filters across all modules
5. Update priority badges
6. Migrate mock data to 3 priority levels

**Deliverables**:

- [ ] All modals have fixed headers
- [ ] All priority filters use 3 levels only
- [ ] Priority badges consistent

---

### Phase 2: Cleanup (2-3 hours)

**Task**: DU-025
**Goal**: Remove redundant UI elements

1. Identify all modals with Close + X icon
2. Remove redundant Close buttons
3. Keep necessary Cancel buttons
4. Verify X icon always present
5. Test close functionality

**Deliverables**:

- [ ] No modals have both Close button and X icon
- [ ] All modals close correctly

---

### Phase 3: Terminology Update (2-3 hours)

**Task**: DU-026
**Goal**: Replace merchant → merchant globally

1. Global find/replace "merchant" → "merchant"
2. Manual review of all changes
3. Rename files (merchants.ts → merchants.ts)
4. Update imports
5. Update mock data IDs
6. Build and test

**Deliverables**:

- [ ] All instances of "merchant" replaced with "merchant"
- [ ] App builds and runs without errors
- [ ] All UI text updated

---

### Phase 4: Testing & Validation (2-3 hours)

**Goal**: Comprehensive testing of all changes

1. TypeScript compilation check
2. Visual regression testing
3. Playwright MCP validation on all modules
4. Cross-browser testing
5. Bug fixes

**Deliverables**:

- [ ] All acceptance criteria met
- [ ] Zero console errors
- [ ] Playwright tests passing

---

## Testing Strategy

### Unit Tests

- [ ] Dialog component renders with sticky header
- [ ] Priority filter accepts only High/Medium/Low
- [ ] Priority badge renders correct colors
- [ ] Modal close via X icon works
- [ ] ESC key closes modal

### Integration Tests

- [ ] All modals across app have fixed headers
- [ ] All filters use standardized 3 priorities
- [ ] All UI text says "Merchant" (not "Merchant")
- [ ] Close functionality works on all modals

### Visual Regression Tests (Playwright MCP)

- [ ] Navigate to Order Management, open modal, verify fixed header
- [ ] Scroll modal content, verify header stays visible
- [ ] Open priority filter, verify only 3 options
- [ ] Check Order Management for "Merchant" text (not "Merchant")
- [ ] Verify modals have X icon, no Close button
- [ ] Test all modules (Order Management, Inventory, HRMS)

### Grep Tests (Verification)

```bash
# Should return 0 results
grep -ri "merchant" src/ | grep -v "node_modules" | wc -l

# Should return 0 results (priority options)
grep -ri "urgent\|critical" src/components/ | grep -i priority | wc -l

# Should return 0 results (Close buttons with X icon)
# (Manual check - harder to automate)
```

---

## Success Metrics

### Quantitative

- [ ] 100% of acceptance criteria met for all 4 user stories
- [ ] 0 instances of "merchant" in codebase (excluding third-party)
- [ ] 100% of modals have fixed headers
- [ ] 100% of priority filters use 3 levels
- [ ] 0 modals with both Close button and X icon
- [ ] Zero console errors after changes
- [ ] All Playwright UI tests passing

### Qualitative

- [ ] UI feels more consistent and professional (UX Expert review)
- [ ] Terminology aligns with business language
- [ ] Modal headers clearly visible at all times
- [ ] Priority system intuitive and simple

---

## Risks and Mitigations

| Risk                                                | Impact | Likelihood | Mitigation                                                       |
| --------------------------------------------------- | ------ | ---------- | ---------------------------------------------------------------- |
| Breaking existing functionality during find/replace | High   | Medium     | Manual review of each replacement, comprehensive testing         |
| Missing some "merchant" instances                   | Medium | Low        | Use multiple search methods (grep, IDE search), code review      |
| Priority data migration issues                      | Medium | Low        | Test with mock data first, validate all priority values          |
| Modal scroll behavior breaking on some browsers     | Low    | Low        | Cross-browser testing, fallback styles                           |
| Accidentally removing necessary Cancel buttons      | Medium | Low        | Careful review of each modal's purpose, keep Cancel where needed |

---

## Dependencies

### External

- None (all internal changes)

### Internal

- All modal components must be updated
- Mock data structure changes (merchants → merchants)
- Type definition changes
- All pages with priority filters

---

## Acceptance Criteria (Epic Level)

- [ ] All 4 user stories completed and tested
- [ ] All modal headers fixed (sticky) across entire app
- [ ] All priority filters standardized to 3 levels (High, Medium, Low)
- [ ] All redundant Close buttons removed
- [ ] All instances of "merchant" replaced with "merchant"
- [ ] TypeScript compilation succeeds
- [ ] App runs without errors
- [ ] All flows tested via Playwright MCP
- [ ] Zero console errors
- [ ] Code reviewed and approved
- [ ] Documentation updated

---

## Related Epics

- **EPIC-1**: Order Management Enhancements (new modals need fixed headers)
- **EPIC-2**: Inventory Module Updates (new modals need fixed headers)
- **EPIC-3**: HRMS Module Improvements (new modals need fixed headers)

**Note**: This epic should be completed EARLY in the implementation timeline, as it establishes UI patterns that all other epics will follow.

---

**Epic Owner**: Dev Agent
**Reviewers**: UX Expert Agent, QA Agent
**Last Updated**: 2025-11-14
**Next Review**: After implementation completion
