# Order Workflows - Simplified Flow Documentation

## Overview
This document provides simplified, step-by-step workflows for handling three critical order types in the A2Z POS Warehouse Management System:
- **Pending Orders** - New orders awaiting fulfillment
- **Return Orders** - Merchant returns requiring inspection and restocking
- **Cancelled Orders** - Orders cancelled pre-shipping or post-shipping

---

## 1. Pending Orders Flow

### Purpose
Process new orders from initial picking through packing, shipping, and delivery.

### User Roles
- **Fulfillment Staff**: Execute picking, packing, and shipping tasks
- **Warehouse Manager**: Validate orders, assign tasks, monitor progress
- **Super Admin**: Approve orders, configure workflows, manage exceptions

### Simplified Workflow

#### Step 1: Order Receipt
**Status**: `pending`
- New order appears in Order Management table with orange "Pending" badge
- Order assigned based on priority (Urgent → High → Medium → Low)
- Initial validation checks inventory availability

#### Step 2: Start Processing (Fulfillment Staff)
**Action**: Click **"Start"** button
- Opens Order Workflow Detail Page
- Displays order summary, merchant info, and item list
- Work session timer starts automatically
- Progress stepper shows: Overview → Fulfillment → Shipping → Tracking

#### Step 3: Picking Phase
**Status**: `picking` / `in-progress`
- Staff scans items from warehouse locations
- System validates each item against order
- Progress tracked: "Items Picked: X/Y"
- Can report issues (damaged, missing items)

**Manager Actions Available**:
- Reassign to different staff member
- Adjust priority if needed
- Approve substitutions for out-of-stock items

#### Step 4: Packing Phase
**Action**: Click **"Pack"** button (when all items picked)
- Verify all items present and undamaged
- Select appropriate packaging materials
- Configure package details:
  - Package type (box, envelope, custom)
  - Dimensions (L × W × H)
  - Weight
  - Special handling requirements

**Validation**: Cannot proceed to shipping without package configuration

#### Step 5: Shipping Phase
**Status**: `packed`
- Generate shipping label (carrier selection, service level)
- Print packing slip with order details
- Request carrier pickup if needed
- Scan package for dispatch

#### Step 6: Tracking & Delivery
**Status**: `shipped`
- Order moves to "Shipped" status with green badge
- Real-time tracking updates from carrier
- Merchant notification sent automatically
- Monitor delivery until confirmed

**Available Actions**:
- View tracking information
- Contact merchant or carrier
- Report delivery issues

### Key Features
- **Auto-assignment**: System suggests optimal staff based on workload
- **SLA monitoring**: Alerts if order at risk of missing deadline
- **Quality checks**: Built-in validation at each stage
- **Mobile support**: Full workflow accessible on handheld devices

---

## 2. Return Orders Flow

### Purpose
Process merchant returns with inspection, quality assessment, and inventory restocking.

### User Roles
- **Fulfillment Staff**: Receive returns, conduct inspections, restock items
- **Warehouse Manager**: Approve restocking decisions, handle exceptions
- **Super Admin**: Configure return policies, manage escalations

### Simplified Workflow

#### Step 1: Return Request Received
**Status**: `pending`
- Return order appears in table with orange background tint
- Badge shows "Pending" status
- Displays merchant source, items count, received date
- Assigned to staff member for processing

#### Step 2: Start Return Handling Workflow (Fulfillment Staff)
**Status**: `in-progress`
**Action**: Click **"Process"** button
- Opens comprehensive Return Handling Flow with 6-step guided process
- Progress bar shows current step in workflow
- Each step includes both user actions and automated system actions

---

### Complete Return Handling Flow (6 Steps)

#### **STEP 1: Scan & Verify Return**
**User Actions**:
- Scan barcode on returned item or enter manually
- Click "Verify" to validate against return order

**System Actions**:
- Check return authorization in database
- Validate return policy compliance
- Match scanned item to expected return

**Exception Handling**:
- **Unauthorized Return**: Return not found in system → Manager override or reject
- **Mismatched Item**: Barcode doesn't match order → Manager override or reject  
- **Missing Parts**: Accessories/components missing → Document and proceed with note

**Outcome**: 
- ✅ Verified → Proceed to inspection
- ❌ Failed → Exception resolution required

---

#### **STEP 2: Inspect Item Condition**
**User Actions**:
- **Functionality Test**: Mark as Functional or Non-Functional
- **Cosmetic Condition**: Select Excellent / Good / Fair / Poor
- **Overall Assessment**: Categorize as Resellable / Repairable / Damaged
- **Inspection Notes**: Document defects, missing parts, specific issues
- **Photo Documentation**: Take/upload photos of item condition

**System Actions**:
- Create inspection record in database
- Upload documentation to cloud storage
- Link photos to return order

**Condition Categories**:
- 📦 **Resellable**: Like-new or minor cosmetic wear, fully functional
- 🔧 **Repairable**: Non-functional but can be refurbished
- 🗑️ **Damaged**: Beyond repair, disposal/recycling required

**Outcome**: Condition assessment determines routing decision

---

#### **STEP 3: Routing Decision**
**User Actions**:
- Review inspection results summary
- Select destination zone based on condition:
  - 📦 **Restock Zone**: Return to inventory for immediate resale
  - 🔧 **Repair Zone**: Send to workshop for refurbishment
  - 🗑️ **Disposal Zone**: Process for recycling/disposal
- Confirm routing decision

**System Actions**:
- Apply routing logic based on condition assessment
- Check if manager approval required (disposal or high-value repair)
- Notify relevant department teams (restock, repair, or disposal)
- Queue approval request if needed

**Manager Approval Required For**:
- Disposal routing (ensure proper authorization)
- Repairable items assessed as damaged (verify repair feasibility)

**Approval Process**:
- System sends notification to manager
- Auto-approval simulation (2 seconds) or manual approval
- Cannot proceed until approved

**Outcome**: Routing zone confirmed → Physical tagging

---

#### **STEP 4: Physical Routing & Tagging**
**User Actions**:
- Click "Generate Tag" to create physical routing tag
- Print tag (shows barcode, routing zone, condition)
- Attach physical tag to item
- Move item to designated zone
- Click "Confirm Item Moved to Zone"

**System Actions**:
- Generate unique routing tag ID (format: ZONE-ORDERID-TIMESTAMP)
- Update item location in warehouse management system
- Track movement history

**Tag Information Includes**:
- Routing tag number
- Destination zone
- Item condition
- Return order ID

**Zone Locations**:
- **Restock Zone**: Aisle 12, Bay C
- **Repair Zone**: Workshop Area 3  
- **Disposal Zone**: Processing Dock 2

**Outcome**: Item physically routed and location updated

---

#### **STEP 5: Update Inventory & ERP Systems**
**Automated Process** (User clicks "Start System Updates"):

**Warehouse Inventory System**:
- Update stock levels based on routing:
  - Restock: +1 Available Stock
  - Repair: +1 Repair Queue
  - Disposal: +1 Disposal Queue
- Adjust location tracking
- Update item condition/grade if restocked

**ERP Integration**:
- Sync financial records
- Process merchant account credit/refund
- Close return RMA (Return Merchandise Authorization)
- Update accounting ledgers
- Generate return processing report

**System Actions Timeline**:
1. Inventory update (1.5 seconds)
2. ERP sync begins (additional 1.5 seconds)
3. Completion confirmation

**Outcome**: All systems synchronized and up-to-date

---

#### **STEP 6: Completion & Summary**
**Final Confirmation**:
- Display complete processing summary
- Show all recorded information:
  - Condition assessment
  - Routing decision
  - Physical tag number
  - System sync status

**Processing Summary Includes**:
- ✅ Condition: Resellable/Repairable/Damaged
- ✅ Routing: Restock/Repair/Disposal zone
- ✅ Tag Number: Unique identifier
- ✅ Systems: All synced and updated

**Next Actions** (Automatic):
- **If Restocked**: Item available for new orders
- **If Repair**: Queued for technician assessment
- **If Disposal**: Scheduled for proper disposal/recycling
- Merchant refund processed automatically
- Return documentation archived

**Outcome**: Return fully processed, workflow closed

---

### Metrics & Performance Targets

**Return Handling Flow Metrics**:
- **Total Processing Time**: Target <20 minutes per return
- **Inspection Time**: Target <8 minutes per item
- **System Update Time**: <5 seconds (automated)
- **Restock Rate**: Target >75% of returns
- **Same-Day Processing**: Target 95% of returns

### Return Types Handled
- **Merchant Returns**: Change of mind, wrong item ordered
- **Defective Returns**: Item not functioning properly
- **Damaged in Transit**: Shipping damage claims
- **Warranty Returns**: Manufacturer warranty claims

### Key Features
- **Photo documentation**: Capture evidence of item condition
- **Automated routing**: System suggests restocking vs. rejection
- **Quality standards**: Built-in acceptance criteria
- **Manager oversight**: Approval workflow for high-value decisions

---

## 3. Cancelled Orders Flow

### Purpose
Handle order cancellations efficiently with two distinct pathways based on shipping status.

### User Roles
- **Fulfillment Staff**: Execute cancellation tasks, restock items
- **Warehouse Manager**: Approve cancellations, manage refunds
- **Super Admin**: Override policies, handle complex cases

### Simplified Workflow

#### Type A: Pre-Shipping Cancellation
**When**: Order cancelled before shipping label generated

##### Step 1: Cancellation Request
**Status**: `pending-cancellation`
- Cancellation appears in table with red background tint
- Displays cancellation reason, date, merchant info
- Assigned to staff for processing

##### Step 2: Start Pre-Shipping Cancellation (Fulfillment Staff)
**Action**: Click **"Start"** button
- Opens Pre-Shipping Cancellation Workflow Page
- Shows order status: `picked`, `packing`, or `packed`
- Displays items that need to be returned to inventory

##### Step 3: Unpack & Verify Items
- If order already packed, unpack carefully
- Verify all items present and undamaged
- Scan each item to confirm identity
- Check for any quality issues from handling

##### Step 4: Restock Items
- Return items to original warehouse locations
- Update inventory quantities
- Mark items as available for new orders
- Document any damage that occurred during initial processing

##### Step 5: Complete Cancellation
**Status**: `cancelled`
- Process full refund to merchant
- Cancel any reserved inventory allocations
- Generate cancellation report
- Send merchant notification

**Timeline**: Typically 5-15 minutes per order

---

#### Type B: Post-Shipping Cancellation
**When**: Order cancelled after shipping (merchant refused delivery, return to sender)

##### Step 1: Package Return Notification
**Status**: `in-transit-cancelled`
- Carrier notifies of refused delivery or return
- Order status updated to show post-shipping cancellation
- Package tracking shows "Returning to Sender"

##### Step 2: Receive Returned Package (Fulfillment Staff)
**Action**: Click **"Process"** button when package arrives
- Opens Post-Shipping Cancellation Page
- Scan package tracking number
- Record package condition at receipt

##### Step 3: Package Inspection
Similar to Return Order inspection:
- **Check package integrity**: Damage during shipping?
- **Open and inspect contents**: All items present?
- **Item condition assessment**: 
  - Unopened/sealed: Full resale value
  - Opened but unused: Minor restocking
  - Used/damaged: Reduced value or rejection
- **Photo documentation**: Required for insurance claims

##### Step 4: Restocking or Rejection
**Option A: Restock to Inventory**
- Items in saleable condition
- Update inventory with returned items
- Apply location assignments
- Mark as available for sale

**Option B: Quality Downgrade**
- Items with packaging damage
- Mark as "open box" or "refurbished"
- Adjust pricing accordingly
- Route to clearance section

**Option C: Reject & Liquidate**
- Items damaged or unsaleable
- Route to liquidation or disposal
- File insurance claim if applicable

##### Step 5: Financial Processing
**Status**: `completed`
- Calculate refund:
  - Deduct original shipping costs
  - Apply restocking fees if policy allows
  - Account for return shipping costs
- Process adjusted refund
- Update accounting records

##### Step 6: Carrier Coordination
- Review shipping costs incurred
- File claims for damaged shipments
- Update carrier performance metrics
- Investigate delivery failure root cause

**Timeline**: Typically 2-7 days (depends on carrier return speed)

---

## Quick Reference: Status Badge Color Coding

### Regular Orders
- 🟠 **Pending** - Orange badge - Awaiting processing
- 🔵 **In Progress** - Blue badge - Currently being fulfilled
- 🟢 **Shipped** - Green badge - En route to merchant
- ⚫ **Delivered** - Gray badge - Successfully completed

### Return Orders
- 🟠 **Pending** - Orange badge on orange background - Return received, awaiting inspection
- 🔵 **In Progress** - Blue badge on orange background - Currently inspecting
- 🟢 **Completed** - Green badge on orange background - Restocked and refunded

### Cancellation Orders
- 🟠 **Pending** - Orange badge on red background - Cancellation requested
- 🔵 **In Progress** - Blue badge on red background - Processing cancellation
- ⚫ **Cancelled** - Gray badge on red background - Fully processed and refunded

---

## Role-Based Actions Summary

### Fulfillment Staff
**Pending Orders**:
- Start order workflow
- Pick items
- Pack items
- Generate shipping label

**Return Orders**:
- Start return process
- Inspect returned items
- Restock or reject items

**Cancellation Orders**:
- Start cancellation process
- Unpack and verify items (pre-shipping)
- Inspect returned package (post-shipping)
- Restock items

### Warehouse Manager
**Pending Orders**:
- Manage order workflow
- Validate orders
- Assign/reassign tasks
- Track order progress
- Approve substitutions

**Return Orders**:
- Manage return workflow
- Approve restocking decisions
- Handle high-value returns
- Restock approval

**Cancellation Orders**:
- Manage cancellation workflow
- Approve refund amounts
- Update inventory status
- Review cancellation metrics

### Super Admin
**All Order Types**:
- Full admin workflow access
- Override system decisions
- Configure policies and rules
- Access to all administrative functions
- System-wide reporting and analytics

---

## Performance Metrics

### Key Performance Indicators (KPIs)

#### Pending Orders
- **Average Time to Ship**: Target <24 hours for standard orders
- **Pick Accuracy**: Target >99.5%
- **Pack Accuracy**: Target >99.8%
- **On-Time Shipping**: Target >95%

#### Return Orders
- **Inspection Time**: Target <15 minutes per order
- **Restock Rate**: Target >80% of returns
- **Return Processing Time**: Target <48 hours
- **Merchant Refund Speed**: Target <3 business days

#### Cancellation Orders
- **Pre-Shipping Cancellation Time**: Target <30 minutes
- **Post-Shipping Processing Time**: Target <2 hours after receipt
- **Restock Rate**: Target >90% (pre-shipping), >70% (post-shipping)
- **Refund Processing Time**: Target <24 hours

---

## Best Practices

### For Fulfillment Staff
1. **Always scan items**: Prevents picking/packing errors
2. **Document everything**: Photo evidence protects against disputes
3. **Check item condition**: Quality gate at every step
4. **Use proper packaging**: Reduces damage and returns
5. **Communicate issues**: Report problems immediately

### For Warehouse Managers
1. **Monitor SLAs**: Proactive intervention prevents delays
2. **Review exceptions**: Learn from issues to prevent recurrence
3. **Balance workload**: Optimize staff assignments
4. **Approve promptly**: Don't let approvals become bottlenecks
5. **Analyze trends**: Identify systemic issues

### For Super Admins
1. **Configure policies**: Clear rules reduce decision time
2. **Monitor system health**: Prevent technical bottlenecks
3. **Review metrics**: Data-driven process improvements
4. **Manage escalations**: Handle complex cases efficiently
5. **Train staff**: Continuous improvement culture

---

## Troubleshooting Common Issues

### Pending Orders

**Issue**: Items not found in warehouse
- **Solution**: Use "Locate Item" flow to find alternate location
- **Escalation**: Manager can approve substitution or cancel item

**Issue**: Package too large for standard boxes
- **Solution**: Select "Custom" package type, enter dimensions
- **Escalation**: Manager approval required for oversized shipments

**Issue**: Shipping label won't print
- **Solution**: Check printer connection, retry generation
- **Escalation**: Use backup label printer or manual entry

### Return Orders

**Issue**: Return doesn't match original order
- **Solution**: Document discrepancy, contact merchant
- **Escalation**: Manager reviews and approves rejection

**Issue**: Item condition unclear (between categories)
- **Solution**: Document with photos, err on conservative side
- **Escalation**: Manager makes final condition determination

**Issue**: Merchant disputes refund amount
- **Solution**: Review inspection photos and notes
- **Escalation**: Admin can override refund calculation

### Cancellation Orders

**Issue**: Items already shipped when cancellation received
- **Solution**: Immediately contact carrier to intercept
- **Escalation**: Process as post-shipping cancellation if intercept fails

**Issue**: Package received damaged from return shipping
- **Solution**: Document damage, file carrier claim
- **Escalation**: Manager approves liquidation vs. repair

**Issue**: Items missing from returned package
- **Solution**: Compare to original order, document shortage
- **Escalation**: Admin handles insurance claim and merchant communication

---

## System Integration Points

### Inventory Management
- Real-time stock updates on pick/pack/cancel/return
- Location tracking for efficient item retrieval
- Condition-based inventory classification

### Merchant Notifications
- Order confirmation and tracking updates
- Return receipt confirmation
- Refund processing notifications
- Cancellation confirmations

### Financial Systems
- Order payment processing
- Refund calculations and processing
- Accounting reconciliation
- Revenue recognition adjustments

### Carrier Integration
- Shipping label generation
- Tracking number assignment
- Pickup scheduling
- Return shipping coordination

### Reporting & Analytics
- Order fulfillment metrics
- Return rate analysis
- Cancellation trend tracking
- Staff performance metrics

---

## Document Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2025-10-14 | Initial simplified workflow documentation | System |

---

## Related Documentation
- [Order Management Module](/docs/HARDWARE_ORDERS_MODULE.md)
- [Inventory Module](/docs/INVENTORY_MODULE.md)
- [Reports & Analytics](/docs/REPORTS_ANALYTICS_MODULE.md)
- [Unified Popup System](/docs/UNIFIED_POPUP_SYSTEM.md)

---

**Note**: This document provides simplified workflows for training and reference. Actual system behavior may include additional validation steps, approval requirements, or custom workflows based on organizational policies configured by administrators.
