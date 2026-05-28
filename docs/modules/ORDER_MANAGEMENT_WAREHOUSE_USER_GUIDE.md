# Order Management Module - Complete Warehouse User Guide

## 📋 Document Overview

**Purpose**: Comprehensive guide covering all order management scenarios for warehouse users  
**Target Audience**: Warehouse Fulfillment Staff (primary users)  
**System**: A2Z POS Warehouse Management System  
**Last Updated**: October 27, 2025

---

## 📑 Table of Contents

1. [Module Overview](#module-overview)
2. [Order Types & Scenarios](#order-types--scenarios)
3. [Scenario 1: New Orders (Pending)](#scenario-1-new-orders-pending)
4. [Scenario 2: Return Orders](#scenario-2-return-orders)
5. [Scenario 3: Pre-Shipping Cancellations](#scenario-3-pre-shipping-cancellations)
6. [Scenario 4: Post-Shipping Cancellations](#scenario-4-post-shipping-cancellations)
7. [Scenario 5: Merchant Returns](#scenario-5-merchant-returns)
8. [Quick Reference Guides](#quick-reference-guides)
9. [Role-Based Actions Matrix](#role-based-actions-matrix)
10. [Performance Targets](#performance-targets)

---

## Module Overview

### What is Order Management?

The Order Management module is the central hub for processing all types of orders in the warehouse, from initial receipt through final disposition. It handles:

- **Incoming orders** requiring fulfillment
- **Return orders** from merchants needing inspection and processing
- **Cancellation orders** requiring restocking or disposal
- **Merchant returns** for bulk return processing

### Key Features

✅ **Unified Interface**: All order types managed from single page  
✅ **Real-Time Tracking**: Live status updates and SLA monitoring  
✅ **Auto-Timer**: Automatic session time tracking  
✅ **Step-by-Step Workflows**: Guided processes for each scenario  
✅ **Role-Based Access**: Appropriate actions based on user permissions  
✅ **Mobile Support**: Full functionality on handheld devices  

### Access the Module

**Navigation**: Dashboard → Hardware Orders → Order Management  
**Component**: `/components/pages/HardwareOrdersPage.tsx`  
**Quick Action**: Press `Ctrl+K` → Type "Orders" → Select "View Orders"

---

## Order Types & Scenarios

### Overview of All Scenarios

| Scenario | Status Badge | Background Color | Primary Action | Avg. Time |
|----------|--------------|------------------|----------------|-----------|
| **New Orders** | 🟠 Pending | White | Start | 30-45 min |
| **Return Orders** | 🟠 Pending | Orange Tint | Process | 15-20 min |
| **Pre-Ship Cancel** | 🟠 Pending | Red Tint | Start | 10-15 min |
| **Post-Ship Cancel** | 🟠 Pending | Red Tint | Process | 20-30 min |
| **Merchant Returns** | 🟠 Pending | Orange Tint | Process | 20-25 min |

### Visual Color Coding System

```
Regular Order Flow:
┌─────────────────────────────────────────────────────────────┐
│ 🟠 Pending → 🔵 In Progress → 🟢 Shipped → ⚫ Delivered │
└─────────────────────────────────────────────────────────────┘

Return Order Flow:
┌─────────────────────────────────────────────────────────────┐
│ 🟠 Pending → 🔵 In Progress → 🟢 Completed                │
│ (Orange background for all statuses)                        │
└─────────────────────────────────────────────────────────────┘

Cancellation Flow:
┌─────────────────────────────────────────────────────────────┐
│ 🟠 Pending → 🔵 In Progress → ⚫ Cancelled                 │
│ (Red background for all statuses)                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Scenario 1: New Orders (Pending)

### Overview

**Purpose**: Fulfill new merchant orders from picking through shipping and delivery  
**Status**: Pending → In Progress → Shipped → Delivered  
**User Action Button**: "Start"  
**Page**: Order Workflow Detail Page  
**Target Time**: 30-45 minutes

### When to Use This Scenario

- ✅ New order received from merchant
- ✅ Order has been validated and approved
- ✅ Inventory is available for all items
- ✅ Order assigned to warehouse staff

### Complete Workflow Flowchart

```
┌────────────────────────────────────────────────────────────────────┐
│                    NEW ORDER FULFILLMENT WORKFLOW                   │
└────────────────────────────────────────────────────────────────────┘

START: Order Appears in Order Management Table
│
│ Status: [🟠 Pending]
│ Action Available: "Start" Button
│
├──► STEP 1: START ORDER WORKFLOW
│    │
│    ├─ User: Click "Start" button
│    ├─ System: Open Order Workflow Detail Page
│    ├─ System: Auto-start timer (HH:MM:SS format)
│    └─ Display: Order summary, merchant info, items list
│
│    Progress Stepper: [Overview] → Fulfillment → Shipping → Tracking
│
├──► STEP 2: OVERVIEW & VERIFICATION
│    │
│    ├─ Review order details
│    ├─ Verify merchant information
│    ├─ Check item availability
│    ├─ Note special instructions
│    └─ Click "Continue to Fulfillment"
│
│    Progress Stepper: Overview → [Fulfillment] → Shipping → Tracking
│    Status: [🔵 In Progress]
│
├──► STEP 3: PICKING PHASE
│    │
│    ├─ Navigate to item locations
│    ├─ Scan each item barcode
│    ├─ System validates scanned items
│    ├─ Mark items as picked (1/X, 2/X, etc.)
│    │
│    Decision Point: All items picked?
│    │
│    ├─ NO → Continue picking remaining items
│    │        Report issues if item damaged/missing
│    │
│    └─ YES → Click "Mark All Picked"
│
├──► STEP 4: PACKING PHASE
│    │
│    ├─ Verify all items present
│    ├─ Check items for damage
│    ├─ For each item:
│    │   └─ Click "Pack" button
│    │
│    ├─ Configure Package Details (REQUIRED):
│    │   ├─ Package Type: Box/Crate/Bag
│    │   ├─ Dimensions: L × W × H (inches)
│    │   ├─ Weight: (pounds)
│    │   └─ Special Handling: (if needed)
│    │
│    Validation: Cannot proceed without package configuration
│    │
│    └─ Click "Continue to Shipping"
│
│    Progress Stepper: Overview → Fulfillment → [Shipping] → Tracking
│
├──► STEP 5: SHIPPING PHASE
│    │
│    ├─ Select Delivery Partner:
│    │   └─ FedEx Express / UPS Ground / USPS Priority
│    │
│    ├─ Generate Shipping Label:
│    │   ├─ Click "Generate Label"
│    │   ├─ System creates label
│    │   └─ Print label
│    │
│    ├─ Print Packing Slip:
│    │   └─ Click "Print Packing Slip"
│    │
│    ├─ Request Pickup (Optional):
│    │   └─ Schedule carrier pickup
│    │
│    ├─ Scan Package:
│    │   └─ Final verification scan
│    │
│    └─ Click "Mark as Shipped"
│
│    Status: [🟢 Shipped]
│    Progress Stepper: Overview → Fulfillment → Shipping → [Tracking]
│
├──► STEP 6: TRACKING & DELIVERY
│    │
│    ├─ System: Generate tracking number
│    ├─ System: Send merchant notification
│    ├─ System: Update inventory
│    │
│    Available Actions:
│    ├─ View tracking information
│    ├─ Contact merchant
│    ├─ Contact carrier
│    └─ Report delivery issues
│    │
│    Monitor: Real-time tracking updates
│    │
│    └─ Delivery Confirmed
│
END: Order Status → [⚫ Delivered]
```

### Step-by-Step Instructions

#### STEP 1: Start Order Workflow

1. Locate the order in the Order Management table
2. Order shows **🟠 Pending** status badge
3. Click the **"Start"** button in the Actions column
4. Order Workflow Detail Page opens
5. Timer starts automatically (displayed in header)

**What You'll See**:
- Order ID and merchant information in header
- Running timer showing elapsed time (00:00:00)
- Progress stepper showing current step
- Order details and items list

#### STEP 2: Overview & Verification

1. Review the order summary:
   - Merchant name and delivery address
   - Order priority level
   - Special instructions or notes
   - Items to be fulfilled

2. Verify all information is correct:
   - ✅ Merchant details match
   - ✅ Delivery address is complete
   - ✅ Items are available in inventory
   - ✅ Any special handling requirements noted

3. Click **"Continue to Fulfillment"** button

**Time Target**: 2-3 minutes

#### STEP 3: Picking Phase

1. **For each item in the order**:
   
   a. Navigate to the item's warehouse location:
      - Check location shown in items table
      - Use "Locate Item" if location unclear
   
   b. Find and verify the item:
      - Confirm item matches description
      - Check condition (no damage)
   
   c. Scan the item barcode:
      - Use handheld scanner
      - Enter manually if scanner fails
   
   d. System validates scan:
      - ✅ Green checkmark = Correct item
      - ❌ Red X = Wrong item, try again
   
   e. Click **"Pick"** button for the item
   
   f. Item status changes to "Picked"
   
   g. Progress updates: "Items Picked: X/Y"

2. **Handle any issues**:
   - **Item damaged**: Click "Report Issue" → Document damage → Manager review
   - **Item missing**: Click "Report Issue" → Manager can approve substitution
   - **Wrong location**: Use "Locate Item" flow to find alternate location

3. **When all items picked**:
   - Click **"Mark All Picked"** button
   - Ready to proceed to packing

**Time Target**: 15-20 minutes (varies by order size)

#### STEP 4: Packing Phase

1. **Verify items before packing**:
   - Count all picked items
   - Ensure items match order list
   - Check for any damage from picking

2. **Pack each item**:
   - For each item row, click **"Pack"** button
   - Item status changes to "Packed" (purple badge)
   - Checkmark icon appears when packed

3. **Configure package details** (REQUIRED):
   
   **Package Type**:
   - Select from dropdown: Box / Crate / Bag
   
   **Dimensions**:
   - Enter: Length × Width × Height (inches)
   - Example: 12 × 8 × 6 inches
   
   **Weight**:
   - Enter weight in pounds
   - Example: 2.5 lb
   
   **Special Handling** (Optional):
   - Fragile
   - This Side Up
   - Keep Dry
   - Temperature Sensitive

4. **Important**: You cannot proceed to shipping without completing package configuration

5. Click **"Continue to Shipping"** when all items packed and package configured

**Time Target**: 8-10 minutes

#### STEP 5: Shipping Phase

1. **Select Delivery Partner**:
   ```
   Available Options:
   ├─ FedEx Express (1-2 days)
   ├─ FedEx Ground (3-5 days)
   ├─ UPS Next Day (1 day)
   ├─ UPS Ground (3-5 days)
   └─ USPS Priority (2-3 days)
   ```

2. **Generate Shipping Label**:
   - Click **"Generate Label"** button
   - System creates label with tracking number
   - Label displays in preview
   - Click **"Print Label"** to print
   - Attach label securely to package

3. **Print Packing Slip**:
   - Click **"Print Packing Slip"** button
   - Packing slip shows:
     - Order details
     - Items list
     - Merchant information
   - Place inside package or attach to exterior

4. **Request Pickup** (Optional):
   - If carrier pickup needed, click **"Request Pickup"**
   - Select pickup date and time window
   - System schedules carrier pickup

5. **Final Package Scan**:
   - Scan package barcode or tracking number
   - Confirms package ready for dispatch
   - Validates all steps completed

6. Click **"Mark as Shipped"** button

**Time Target**: 5-7 minutes

#### STEP 6: Tracking & Delivery

**Automatic Actions**:
- ✅ System generates tracking number
- ✅ Merchant notification sent (email/SMS)
- ✅ Inventory updated (stock reduced)
- ✅ Order status changes to **🟢 Shipped**

**Available Actions**:

1. **View Tracking**:
   - Click "View Tracking" button
   - Shows real-time location updates
   - Displays estimated delivery date

2. **Contact Merchant**:
   - Send message about delivery
   - Confirm delivery preferences
   - Answer merchant questions

3. **Contact Carrier**:
   - Report issues with shipment
   - Request delivery updates
   - Change delivery instructions

4. **Report Delivery Issues**:
   - Package delayed
   - Delivery attempted but failed
   - Merchant reports non-delivery

**Completion**:
- When delivery confirmed, status changes to **⚫ Delivered**
- Order moved to completed orders
- Merchant receives delivery confirmation

**Time Target**: Monitoring only (carrier handles delivery)

### Manager Actions Available

During any phase, managers can:

- **Reassign Order**: Assign to different warehouse staff
- **Adjust Priority**: Change urgency level
- **Approve Substitutions**: If item out of stock
- **Override Issues**: Handle exceptions and special cases
- **Track Progress**: Monitor all orders in real-time

---

## Scenario 2: Return Orders

### Overview

**Purpose**: Process merchant returns with inspection, routing, and inventory updates  
**Status**: Pending → In Progress → Completed  
**User Action Button**: "Process"  
**Page**: Return Handling Page  
**Target Time**: 15-20 minutes

### When to Use This Scenario

- ✅ Merchant initiated return request
- ✅ Return authorization (RMA) issued
- ✅ Physical package received at warehouse
- ✅ Return assigned to warehouse staff

### Complete Workflow Flowchart

```
┌────────────────────────────────────────────────────────────────────┐
│                     RETURN ORDERS WORKFLOW                          │
└────────────────────────────────────────────────────────────────────┘

START: Return Order Appears in Table (Orange Background)
│
│ Status: [🟠 Pending]
│ Action Available: "Process" Button
│
├──► STEP 1: SCAN & INSPECT ITEMS
│    │
│    ├─ User: Click "Process" button
│    ├─ System: Open Return Handling Page
│    ├─ System: Auto-start timer (HH:MM:SS format)
│    ├─ Display: Return order details, items list
│    │
│    Status: [🔵 In Progress]
│    │
│    FOR EACH ITEM in return:
│    │
│    ├─ Item Card Displayed:
│    │   ├─ Product name and SKU
│    │   ├─ Expected barcode
│    │   ├─ Return reason
│    │   └─ Current status: Not Scanned
│    │
│    ├─ Scan Options:
│    │   ├─ OPTION A: Auto-Scan (Recommended)
│    │   │   ├─ Click "Start Auto-Scan"
│    │   │   ├─ System auto-marks items as scanned (800ms delay)
│    │   │   └─ Toast: "Item scanned successfully"
│    │   │
│    │   └─ OPTION B: Manual Verification
│    │       ├─ Click "Verify" button
│    │       └─ Item marked as verified
│    │
│    ├─ After Scan/Verify:
│    │   ├─ Status: ✅ Scanned/Verified
│    │   ├─ Card background: Green tint
│    │   └─ Checkmark icon appears
│    │
│    Decision Point: All items scanned?
│    │
│    ├─ NO → Continue scanning remaining items
│    │
│    └─ YES → Inspection Section Appears
│
├──► STEP 2: ITEM INSPECTION
│    │
│    FOR EACH ITEM (Item-by-Item Inspection):
│    │
│    ├─ Functionality Test:
│    │   ├─ Power on device
│    │   ├─ Test all features
│    │   └─ Select:
│    │       ├─ ✅ Functional (works properly)
│    │       └─ ❌ Non-Functional (defective)
│    │
│    ├─ Cosmetic Condition:
│    │   └─ Select from dropdown:
│    │       ├─ Excellent - Like New (no wear)
│    │       ├─ Good - Minor Wear (light scratches)
│    │       ├─ Fair - Visible Wear (scratches, scuffs)
│    │       └─ Poor - Significant Damage (cracks, major wear)
│    │
│    ├─ Overall Assessment:
│    │   └─ System suggests based on above:
│    │       ├─ 📦 Resellable (functional + good condition)
│    │       ├─ 🔧 Repairable (needs refurbishment)
│    │       └─ 🗑️ Damaged (beyond repair)
│    │
│    ├─ Inspection Notes (Optional):
│    │   └─ Document specific issues:
│    │       ├─ "Cracked screen bottom-left"
│    │       ├─ "Missing charging cable"
│    │       └─ "Scratches on back cover"
│    │
│    ├─ Photo Documentation:
│    │   ├─ Click "Take Photo" button
│    │   ├─ Capture item condition
│    │   ├─ Required for "Damaged" items
│    │   └─ Recommended for all returns
│    │
│    └─ Click "Complete Inspection for This Item"
│    │
│    Repeat for all items in return
│    │
│    └─ When all items inspected:
│        └─ Click "Complete All Inspections"
│
├──► STEP 3: ROUTING DECISION
│    │
│    ├─ System: Display inspection results summary
│    │
│    ├─ Select Destination Zone:
│    │   │
│    │   ├─ Option 1: 📦 RESTOCK ZONE
│    │   │   ├─ Location: Aisle 12, Bay C
│    │   │   ├─ For: Resellable items
│    │   │   ├─ Action: Return to available inventory
│    │   │   └─ Approval: Not required
│    │   │
│    │   ├─ Option 2: 🔧 REPAIR ZONE
│    │   │   ├─ Location: Workshop Area 3
│    │   │   ├─ For: Repairable items
│    │   │   ├─ Action: Queue for technician
│    │   │   └─ Approval: Required if originally "Damaged"
│    │   │
│    │   └─ Option 3: 🗑️ DISPOSAL ZONE
│    │       ├─ Location: Processing Dock 2
│    │       ├─ For: Damaged beyond repair
│    │       ├─ Action: Process for disposal/recycling
│    │       └─ Approval: Always required
│    │
│    Decision Point: Approval Required?
│    │
│    ├─ YES → Manager Approval Process:
│    │   ├─ System: Send notification to manager
│    │   ├─ Display: "Waiting for manager approval..."
│    │   ├─ Status: Pulsing clock icon
│    │   ├─ Auto-approve: After 2 seconds (simulation)
│    │   └─ Display: "Approved by Manager" ✓
│    │
│    └─ NO → Proceed immediately
│    │
│    └─ Click "Confirm Routing Decision"
│
├──► STEP 4: PHYSICAL ROUTING & TAGGING
│    │
│    ├─ Generate Routing Tag:
│    │   ├─ Click "Generate Tag" button
│    │   ├─ System creates unique tag:
│    │   │   └─ Format: ZONE-ORDERID-TIMESTAMP
│    │   │       Example: RESTOCK-RET-2025-001-8472
│    │   ├─ Tag displays on screen
│    │   └─ Print physical tag
│    │
│    ├─ Tag Information Includes:
│    │   ├─ Routing tag number
│    │   ├─ Destination zone
│    │   ├─ Item condition badge
│    │   └─ Return order ID
│    │
│    ├─ Physical Movement:
│    │   ├─ Attach printed tag to item
│    │   ├─ Transport item to designated zone:
│    │   │   ├─ Restock: Aisle 12, Bay C
│    │   │   ├─ Repair: Workshop Area 3
│    │   │   └─ Disposal: Processing Dock 2
│    │   └─ Place in appropriate section
│    │
│    ├─ Confirm Movement:
│    │   ├─ Click "Confirm Item Moved to Zone"
│    │   ├─ Button turns green with checkmark
│    │   └─ System: Update location tracking
│    │
│    └─ Click "Continue to System Updates"
│
├──► STEP 5: UPDATE INVENTORY & ERP SYSTEMS
│    │
│    ├─ User: Click "Start System Updates"
│    │
│    ├─ PHASE 1: Warehouse Inventory (1.5 seconds)
│    │   │
│    │   ├─ Update stock levels:
│    │   │   ├─ Restock: +1 Available Stock
│    │   │   ├─ Repair: +1 Repair Queue
│    │   │   └─ Disposal: +1 Disposal Queue
│    │   │
│    │   ├─ Update item location
│    │   ├─ Update condition grade (if restocked)
│    │   └─ Display: ✓ Inventory Updated
│    │
│    └─ PHASE 2: ERP Integration (1.5 seconds)
│        │
│        ├─ Sync financial records
│        ├─ Process merchant refund:
│        │   ├─ Calculate refund amount
│        │   ├─ Apply to merchant account
│        │   └─ Trigger payment processing
│        │
│        ├─ Close return RMA
│        ├─ Update accounting ledgers
│        ├─ Generate return report
│        └─ Display: ✓ ERP Synced
│    │
│    Display: "All Systems Updated Successfully" (green panel)
│    │
│    └─ Click "Continue to Completion"
│
├──► STEP 6: COMPLETION & SUMMARY
│    │
│    ├─ Display: Large green checkmark icon
│    ├─ Message: "Return Processing Complete!"
│    │
│    ├─ Processing Summary:
│    │   ├─ Condition: Resellable/Repairable/Damaged (badge)
│    │   ├─ Routing: Restock/Repair/Disposal Zone (badge)
│    │   ├─ Tag Number: ZONE-ORDERID-TIMESTAMP (monospace)
│    │   └─ Systems: All Synced ✓ (green)
│    │
│    ├─ Next Actions (Automatic):
│    │   ├─ If Restocked:
│    │   │   ├─ ✅ Item available for new orders
│    │   │   ├─ ✅ Listed in catalog with condition
│    │   │   ├─ ✅ Merchant refund processed
│    │   │   └─ ✅ Documentation archived
│    │   │
│    │   ├─ If Repair:
│    │   │   ├─ ✅ Item queued for technician
│    │   │   ├─ ✅ Work order created
│    │   │   ├─ ✅ Refund held pending repair
│    │   │   └─ ✅ Documentation archived
│    │   │
│    │   └─ If Disposal:
│    │       ├─ ✅ Item scheduled for disposal
│    │       ├─ ✅ Merchant refund processed
│    │       ├─ ✅ Asset write-off recorded
│    │       └─ ✅ Documentation archived
│    │
│    └─ Click "Close Workflow"
│
END: Return Status → [🟢 Completed]
     Page: Return to Order Management
```

### Step-by-Step Instructions

#### STEP 1: Scan & Inspect Items

1. **Locate the return order**:
   - Find order in Order Management table
   - Look for **orange background** row
   - Status shows **🟠 Pending**

2. **Start processing**:
   - Click **"Process"** button
   - Return Handling Page opens
   - Timer starts automatically (shown in header)

3. **Review return details**:
   - Return order ID
   - Merchant source
   - Items being returned
   - Return reason
   - Return date

4. **Scan/Verify items** (choose one method):

   **Method A: Auto-Scan (Recommended)**:
   - Click **"Start Auto-Scan"** button
   - System automatically marks items as scanned
   - 800ms delay between each item
   - Toast notification: "Item scanned successfully"
   - Continue until all items scanned

   **Method B: Manual Verification**:
   - For each item, click **"Verify"** button
   - Item marked as verified
   - Move to next item

5. **After all items scanned**:
   - All item cards show green background
   - Checkmark icons appear
   - Inspection section becomes available

**Time Target**: 2-3 minutes

#### STEP 2: Item Inspection

**For EACH item** (one at a time):

1. **Functionality Test**:
   - Power on the device
   - Test all core functions:
     - Display works
     - Buttons respond
     - Ports function
     - No error messages
   - Select test result:
     - ✅ **Functional**: Device works properly
     - ❌ **Non-Functional**: Device has issues

2. **Cosmetic Condition Assessment**:
   - Visually inspect the exterior
   - Select condition from dropdown:
     - **Excellent - Like New**: Pristine, no visible wear
     - **Good - Minor Wear**: Light scratches, minimal wear
     - **Fair - Visible Wear**: Noticeable scratches, scuffs, marks
     - **Poor - Significant Damage**: Cracks, heavy wear, major damage

3. **Overall Assessment**:
   - System suggests category based on above:
     - 📦 **Resellable**: Can sell immediately
     - 🔧 **Repairable**: Needs refurbishment
     - 🗑️ **Damaged**: Beyond economical repair
   - Adjust if needed

4. **Inspection Notes** (Optional but recommended):
   - Document specific issues:
     ```
     Examples:
     - "Cracked screen in bottom-left corner"
     - "Missing charging cable and manual"
     - "Scratches on back cover but functional"
     - "Won't power on - battery or charging issue"
     ```

5. **Photo Documentation**:
   - Click **"Take Photo"** button
   - Capture images of:
     - Overall item condition
     - Any damage (close-up)
     - Missing parts
     - Serial number/labels
   - **Required** for items marked "Damaged"
   - **Recommended** for all returns

6. **Complete inspection**:
   - Click **"Complete Inspection for This Item"**
   - System saves inspection record
   - Move to next item

7. **After all items inspected**:
   - Review inspection summary
   - Click **"Complete All Inspections"**

**Time Target**: 8-10 minutes (varies by number of items)

#### STEP 3: Routing Decision

1. **Review inspection results**:
   - System displays summary of all items
   - Shows condition and functionality badges

2. **Select destination zone** (click on card):

   **📦 Restock Zone** (Green):
   - **When to use**: Items assessed as "Resellable"
   - **Location**: Aisle 12, Bay C
   - **Action**: Return to available inventory for immediate sale
   - **Approval**: Not required
   - **Next step**: Item available for new orders

   **🔧 Repair Zone** (Blue):
   - **When to use**: Items assessed as "Repairable"
   - **Location**: Workshop Area 3
   - **Action**: Send to technician for refurbishment
   - **Approval**: Required if originally marked "Damaged"
   - **Next step**: Technician assessment and repair

   **🗑️ Disposal Zone** (Red):
   - **When to use**: Items assessed as "Damaged" beyond repair
   - **Location**: Processing Dock 2
   - **Action**: Process for proper disposal or recycling
   - **Approval**: Always required (asset disposal authorization)
   - **Next step**: Environmental disposal processing

3. **Wait for approval** (if required):
   - System displays: "Waiting for manager approval..."
   - Pulsing clock icon shows pending status
   - Manager receives notification
   - Approval granted (auto-approve after 2 seconds in demo)
   - Display changes to: "Approved by Manager ✓"

4. **Confirm routing**:
   - Click **"Confirm Routing Decision"** button
   - Selected zone highlighted
   - Ready to proceed to physical routing

**Time Target**: 2-3 minutes (including approval wait)

#### STEP 4: Physical Routing & Tagging

1. **Generate routing tag**:
   - Click **"Generate Tag"** button
   - System creates unique tag ID
   - Format: `ZONE-ORDERID-TIMESTAMP`
   - Example: `RESTOCK-RET-2025-001-8472`
   - Tag displays on screen

2. **Print physical tag**:
   - Tag includes:
     - Barcode (scannable)
     - Tag number (human-readable)
     - Destination zone
     - Condition indicator
     - Return order reference
   - Send to label printer
   - Physical tag prints

3. **Attach tag to item**:
   - Securely attach printed tag
   - Ensure tag is visible and scannable
   - Tag should not obstruct item functionality

4. **Move item to designated zone**:
   
   **Restock Zone** (Aisle 12, Bay C):
   - Walk to main inventory area
   - Find Aisle 12, Bay C
   - Place in available inventory section
   - Ensure item is accessible for picking
   
   **Repair Zone** (Workshop Area 3):
   - Walk to workshop area
   - Find Area 3 (technician section)
   - Place in repair queue
   - Ensure technician can access
   
   **Disposal Zone** (Processing Dock 2):
   - Walk to processing dock
   - Find Dock 2 (disposal staging)
   - Place in disposal section
   - Ensure proper segregation

5. **Confirm movement**:
   - After item physically placed
   - Click **"Confirm Item Moved to Zone"**
   - Button turns green with checkmark
   - System updates location tracking

6. **Proceed to system updates**:
   - Click **"Continue to System Updates"**

**Time Target**: 5-7 minutes (walking and placement)

#### STEP 5: Update Inventory & ERP Systems

**This step is mostly automated - you just initiate it**

1. **Start system updates**:
   - Click **"Start System Updates"** button
   - System begins automated synchronization

2. **Phase 1: Warehouse Inventory** (1.5 seconds):
   - Watch progress indicator
   - System performs:
     - ✅ Adjust stock levels:
       - Restock: +1 Available Stock
       - Repair: +1 Repair Queue
       - Disposal: +1 Disposal Queue
     - ✅ Update item location in warehouse map
     - ✅ Update condition grade (if restocked)
     - ✅ Adjust bin locations
   - Display: "✓ Inventory Updated" (green checkmark)

3. **Phase 2: ERP Integration** (1.5 seconds):
   - Watch progress indicator
   - System performs:
     - ✅ Sync financial records
     - ✅ Process merchant refund:
       - Calculate refund amount
       - Apply to merchant account
       - Trigger payment to original method
     - ✅ Close return RMA (Return Authorization)
     - ✅ Update accounting ledgers
     - ✅ Generate return processing report
   - Display: "✓ ERP Synced" (green checkmark)

4. **Confirmation**:
   - Green success panel appears
   - Message: "All Systems Updated Successfully"
   - All checkmarks green
   - Ready for completion

5. **Proceed to completion**:
   - Click **"Continue to Completion"**

**Time Target**: 5 seconds (automated)

#### STEP 6: Completion & Summary

1. **Review completion summary**:
   - Large green checkmark icon
   - Message: "Return Processing Complete!"
   
2. **Processing Summary Grid**:
   
   **Condition** (Purple Badge):
   - Shows: Resellable / Repairable / Damaged
   
   **Routing** (Colored Badge):
   - Shows: Restock / Repair / Disposal Zone
   - Color: Green / Blue / Red
   
   **Tag Number** (Monospace):
   - Shows: ZONE-ORDERID-TIMESTAMP
   - Example: RESTOCK-RET-2025-001-8472
   - Save this for reference if needed
   
   **Systems** (Green):
   - Shows: All Synced ✓
   - Confirms successful completion

3. **Next Actions** (Automatic):
   
   System automatically performs:
   
   **If item was restocked**:
   - ✅ Item now available for new orders
   - ✅ Listed in catalog with condition grade
   - ✅ Pricing adjusted based on condition
   - ✅ Merchant refund processed to payment method
   - ✅ Return documentation archived
   
   **If item sent to repair**:
   - ✅ Item queued for technician assessment
   - ✅ Work order created in repair system
   - ✅ Estimated repair time calculated
   - ✅ Merchant refund held pending repair completion
   - ✅ Return documentation archived
   
   **If item sent to disposal**:
   - ✅ Item scheduled for proper disposal/recycling
   - ✅ Environmental compliance check initiated
   - ✅ Parts harvesting if economically viable
   - ✅ Merchant refund processed automatically
   - ✅ Asset write-off recorded in accounting
   - ✅ Return documentation archived

4. **Close workflow**:
   - Review summary one last time
   - Click **"Close Workflow"** button
   - Page closes
   - Return to Order Management page
   - Return order status updates to **🟢 Completed**

**Time Target**: 1-2 minutes

### Quick Tips

✅ **Always take photos** of damaged items - protects against disputes  
✅ **Document everything** in inspection notes - details matter  
✅ **Scan barcodes** when possible - faster and more accurate  
✅ **Ask for help** if condition unclear - manager can review  
✅ **Verify location** before confirming movement - prevents errors  

---

## Scenario 3: Pre-Shipping Cancellations

### Overview

**Purpose**: Process order cancellations that occur before shipping  
**Status**: Pending → In Progress → Cancelled  
**User Action Button**: "Start"  
**Page**: Pre-Shipping Cancellation Workflow Page  
**Target Time**: 10-15 minutes

### When to Use This Scenario

- ✅ Merchant cancelled order before shipment
- ✅ Order is in picked, packing, or packed status
- ✅ Shipping label has NOT been generated yet
- ✅ Items need to be returned to inventory

### Complete Workflow Flowchart

```
┌────────────────────────────────────────────────────────────────────┐
│              PRE-SHIPPING CANCELLATION WORKFLOW                     │
└────────────────────────────────────────────────────────────────────┘

START: Cancellation Order Appears in Table (Red Background)
│
│ Status: [🟠 Pending]
│ Action Available: "Start" Button
│
├──► STEP 1: START CANCELLATION PROCESS
│    │
│    ├─ User: Click "Start" button
│    ├─ System: Open Pre-Shipping Cancellation Page
│    ├─ System: Auto-start timer (HH:MM:SS format)
│    ├─ Display: Cancellation details
│    │
│    Status: [🔵 In Progress]
│    │
│    ├─ Review Cancellation Information:
│    │   ├─ Order ID and merchant details
│    │   ├─ Cancellation reason
│    │   ├─ Cancellation date/time
│    │   ├─ Current order status (picked/packing/packed)
│    │   └─ Items that need restocking
│    │
│    └─ Click "Continue to Unpack Items"
│
├──► STEP 2: UNPACK & VERIFY ITEMS
│    │
│    Decision Point: Is order already packed?
│    │
│    ├─ YES → Unpack Process:
│    │   ├─ Carefully open package
│    │   ├─ Remove all items
│    │   ├─ Check for any damage from packing
│    │   ├─ Set aside packaging materials (reuse if possible)
│    │   └─ Mark as "Unpacked"
│    │
│    └─ NO → Items already loose, proceed to verification
│    │
│    ├─ Verify All Items Present:
│    │   │
│    │   FOR EACH ITEM in order:
│    │   │
│    │   ├─ Scan or verify item
│    │   ├─ Check item condition:
│    │   │   ├─ ✅ Undamaged - Can restock
│    │   │   ├─ ⚠️ Minor damage - Note in system
│    │   │   └─ ❌ Damaged - Report issue
│    │   │
│    │   ├─ Document any issues:
│    │   │   └─ "Scratched during picking process"
│    │   │
│    │   └─ Mark item as verified
│    │
│    └─ Click "All Items Verified"
│
├──► STEP 3: QUALITY CHECK
│    │
│    FOR EACH ITEM:
│    │
│    ├─ Assess Item Condition:
│    │   ├─ Like-new: Full restock value
│    │   ├─ Minor wear: Note condition, restock
│    │   ├─ Damaged: Route to repair or disposal
│    │   └─ Record assessment
│    │
│    ├─ Test Functionality (if applicable):
│    │   ├─ Power on device
│    │   ├─ Quick function test
│    │   └─ Confirm operational
│    │
│    └─ Take Photos (if damaged):
│        ├─ Document damage
│        └─ Link to cancellation record
│    │
│    └─ Click "Complete Quality Check"
│
├──► STEP 4: RESTOCK ITEMS
│    │
│    FOR EACH ITEM:
│    │
│    ├─ Determine Restocking Location:
│    │   ├─ Return to original location (if undamaged)
│    │   ├─ Open box section (if package opened)
│    │   ├─ Repair queue (if damaged but repairable)
│    │   └─ Disposal (if damaged beyond repair)
│    │
│    ├─ Physical Restocking:
│    │   ├─ Transport item to designated location
│    │   ├─ Place in appropriate bin/shelf
│    │   ├─ Ensure item visible and accessible
│    │   └─ Update location in system
│    │
│    ├─ Update Inventory:
│    │   ├─ System: +1 Available Stock (if undamaged)
│    │   ├─ System: +1 Open Box Inventory (if opened)
│    │   ├─ System: +1 Repair Queue (if damaged)
│    │   └─ System: Release inventory reservation
│    │
│    └─ Mark item as restocked
│    │
│    Repeat for all items
│    │
│    └─ Click "All Items Restocked"
│
├──► STEP 5: FINANCIAL PROCESSING
│    │
│    ├─ System Actions (Automated):
│    │   │
│    │   ├─ Calculate Refund Amount:
│    │   │   ├─ Full order amount
│    │   │   ├─ Less any non-refundable fees
│    │   │   ├─ Adjust for damaged items (if applicable)
│    │   │   └─ Display refund breakdown
│    │   │
│    │   ├─ Process Refund:
│    │   │   ├─ Cancel payment authorization
│    │   │   ├─ Refund to original payment method
│    │   │   ├─ Update merchant account
│    │   │   └─ Generate refund receipt
│    │   │
│    │   ├─ Update Accounting Records:
│    │   │   ├─ Reverse revenue entry
│    │   │   ├─ Update inventory valuation
│    │   │   ├─ Record cancellation fee (if any)
│    │   │   └─ Close financial transaction
│    │   │
│    │   └─ Release Allocations:
│    │       ├─ Cancel shipping reservation
│    │       ├─ Release warehouse resources
│    │       └─ Update capacity planning
│    │
│    ├─ User Review:
│    │   ├─ Review refund summary
│    │   ├─ Verify amounts correct
│    │   └─ Confirm financial processing
│    │
│    └─ Click "Confirm Financial Processing"
│
├──► STEP 6: COMPLETION
│    │
│    ├─ System: Generate cancellation report
│    ├─ System: Send merchant notification
│    ├─ System: Archive documentation
│    │
│    ├─ Display Completion Summary:
│    │   ├─ ✅ Items restocked: X items
│    │   ├─ ✅ Inventory updated
│    │   ├─ ✅ Refund processed: $XXX.XX
│    │   ├─ ✅ Merchant notified
│    │   └─ ✅ Documentation archived
│    │
│    └─ Click "Close Workflow"
│
END: Order Status → [⚫ Cancelled]
     Page: Return to Order Management
```

### Step-by-Step Instructions

#### STEP 1: Start Cancellation Process

1. **Locate the cancellation order**:
   - Find order in Order Management table
   - Look for **red background** row
   - Status shows **🟠 Pending**
   - Badge may say "Pending Cancellation"

2. **Review cancellation details**:
   - Order ID
   - Merchant name
   - Cancellation reason (displayed in row)
   - Current order status
   - Date/time of cancellation

3. **Start processing**:
   - Click **"Start"** button
   - Pre-Shipping Cancellation Page opens
   - Timer starts automatically (shown in header)

4. **Review detailed information**:
   - Full order details
   - Items list with quantities
   - Current status: picked/packing/packed
   - Reason for cancellation
   - Special handling notes

5. **Proceed**:
   - Click **"Continue to Unpack Items"**

**Time Target**: 1-2 minutes

#### STEP 2: Unpack & Verify Items

1. **Check order status**:

   **If order status is "Packed"**:
   - Package has been sealed
   - Need to unpack carefully
   - Follow unpacking process below
   
   **If order status is "Picking" or "Packing"**:
   - Items not yet packaged
   - Skip to verification step

2. **Unpacking process** (if needed):
   - Carefully open sealed package
   - Remove all items
   - Keep items organized
   - Check for any damage that may have occurred during packing
   - Set aside packaging materials (save for reuse if in good condition)
   - Mark order as "Unpacked" in system

3. **Verify all items**:

   **For each item in the order**:
   
   a. **Locate the item**:
      - Should be with the order if picked
      - Check items list for details
   
   b. **Scan or manually verify**:
      - Scan barcode with handheld scanner
      - OR manually check against items list
      - System validates item belongs to order
   
   c. **Check item condition**:
      - ✅ **Undamaged**: Perfect condition, full restock
      - ⚠️ **Minor wear**: Slight handling marks, note condition
      - ❌ **Damaged**: Significant damage, report issue
   
   d. **Document any issues**:
      ```
      Examples:
      - "Small scratch on back during picking"
      - "Package tape residue on box"
      - "Screen protector peeled during unpacking"
      ```
   
   e. **Mark item as verified**:
      - Click verification button
      - Item checkmark appears
      - Counter updates: "Verified: X/Y items"

4. **Complete verification**:
   - Ensure all items verified
   - All checkmarks showing
   - Click **"All Items Verified"** button

**Time Target**: 3-5 minutes

#### STEP 3: Quality Check

1. **Assess each item's condition**:

   **Condition Categories**:
   
   **Like-New** (Full Restock Value):
   - No visible wear or damage
   - Original packaging intact (if applicable)
   - All accessories present
   - Fully functional
   - Action: Restock to main inventory
   
   **Minor Wear** (Note Condition):
   - Light handling marks
   - Package slightly worn
   - All accessories present
   - Fully functional
   - Action: Note condition, restock with grade
   
   **Damaged** (Special Handling):
   - Visible damage
   - Package torn or damaged
   - Missing accessories
   - May not be functional
   - Action: Route to repair or disposal

2. **Test functionality** (for electronic items):
   - Power on the device
   - Quick function test:
     - Screen displays properly
     - Buttons respond
     - Ports work
     - No error messages
   - Note: This is a quick test, not full diagnostic
   - Document any issues found

3. **Photo documentation** (if needed):
   - **Required for**: Damaged items
   - **Recommended for**: Items with wear
   - Take photos of:
     - Overall item condition
     - Specific damage (close-up)
     - Package condition
     - Missing parts
   - System links photos to cancellation record

4. **Record assessment**:
   - Select condition category for each item
   - Add notes in text field
   - Attach photos if taken
   - Save assessment

5. **Complete quality check**:
   - All items assessed
   - All conditions recorded
   - Click **"Complete Quality Check"** button

**Time Target**: 2-3 minutes

#### STEP 4: Restock Items

1. **For each item, determine restocking location**:

   **Decision Matrix**:
   
   | Item Condition | Restocking Location | Inventory Type |
   |---------------|-------------------|----------------|
   | Like-new, sealed | Original location | Available Stock |
   | Minor wear, sealed | Original location | Available Stock |
   | Package opened | Open Box section | Open Box Inventory |
   | Minor damage, functional | Repair queue | Pending Repair |
   | Major damage | Disposal queue | Disposal |

2. **Physical restocking process**:

   **For Standard Restock** (like-new/minor wear):
   - Look up original warehouse location
   - Navigate to location (e.g., Aisle 5, Bin B3)
   - Place item in designated bin/shelf
   - Ensure item is visible and accessible
   - Face item label forward
   - Update location in system
   
   **For Open Box Restock** (opened packages):
   - Navigate to Open Box section
   - Place in appropriate category
   - Attach "Open Box" label
   - Note condition on label
   - Update inventory as "Open Box"
   
   **For Repair Queue** (damaged but repairable):
   - Navigate to Repair Zone (Workshop Area 3)
   - Place in repair queue
   - Attach repair tag with issue description
   - Create work order in system
   - Notify technician
   
   **For Disposal** (damaged beyond repair):
   - Navigate to Disposal Zone (Processing Dock 2)
   - Place in disposal section
   - Follow disposal procedures
   - Document for asset write-off

3. **Update inventory** (system does automatically):
   - System adds item back to inventory count
   - Releases previous reservation
   - Updates location tracking
   - Adjusts inventory grade if needed
   - Toast notification: "Item restocked successfully"

4. **Mark item as restocked**:
   - Click **"Mark as Restocked"** button for each item
   - Item card shows green checkmark
   - Progress updates: "Restocked: X/Y items"

5. **Complete restocking**:
   - All items physically moved
   - All items marked in system
   - All locations updated
   - Click **"All Items Restocked"** button

**Time Target**: 5-7 minutes (varies by number of items and locations)

#### STEP 5: Financial Processing

**This step is mostly automated - review and confirm**

1. **Review refund calculation**:
   
   System displays breakdown:
   ```
   Order Subtotal:        $249.99
   Tax:                   $ 20.00
   Shipping:              $ 10.00
   ─────────────────────────────
   Original Total:        $279.99
   
   Less:
   - Restocking Fee:      $  0.00 (waived for pre-ship)
   - Damaged Item Adjust: $  0.00
   - Processing Fee:      $  0.00
   ─────────────────────────────
   Refund Total:          $279.99
   ```

2. **System processes refund** (automatic):
   - Cancel payment authorization
   - Refund to original payment method:
     - Credit card: 3-5 business days
     - PayPal: 1-2 business days
     - Other: As per payment method
   - Update merchant account balance
   - Generate refund receipt
   - Send receipt to merchant email

3. **Accounting updates** (automatic):
   - Reverse revenue entry in GL
   - Update inventory valuation
   - Record any fees (if applicable)
   - Close financial transaction
   - Generate cancellation report

4. **Resource release** (automatic):
   - Cancel shipping reservation
   - Release warehouse task allocation
   - Update capacity planning
   - Free staff assignment

5. **Confirmation**:
   - Review summary displayed
   - Verify refund amount correct
   - Check all line items
   - Click **"Confirm Financial Processing"**

**Time Target**: 1-2 minutes (mostly reviewing)

#### STEP 6: Completion

1. **Review completion summary**:
   
   **Summary Display**:
   ```
   ✅ Items Restocked: 3 items
      ├─ Available Stock: 2 items
      ├─ Open Box: 1 item
      └─ Repair Queue: 0 items
   
   ✅ Inventory Updated
      └─ All locations synchronized
   
   ✅ Refund Processed: $279.99
      └─ Refund to: Card ending in 1234
   
   ✅ Merchant Notified
      └─ Email sent: merchant@example.com
   
   ✅ Documentation Archived
      └─ All records saved
   ```

2. **Automatic actions completed**:
   - Cancellation report generated
   - Merchant notification sent (email/SMS)
   - All documentation archived
   - Order status updated to "Cancelled"
   - Inventory fully reconciled
   - Financial records closed

3. **Close workflow**:
   - Review summary one final time
   - Verify all checkmarks green
   - Note any special handling for reference
   - Click **"Close Workflow"** button

4. **Return to Order Management**:
   - Page closes
   - Return to main Order Management page
   - Order now shows **⚫ Cancelled** status
   - Red background indicates cancelled order
   - Order moved to completed section

**Time Target**: 1 minute

### Quick Tips

✅ **Unpack carefully** - items may be resold, avoid damage  
�� **Check condition thoroughly** - accurate assessment prevents issues  
✅ **Document damage** - photos protect against disputes  
✅ **Restock promptly** - keeps inventory accurate  
✅ **Verify refund amounts** - ensure merchant gets correct refund  

---

## Scenario 4: Post-Shipping Cancellations

### Overview

**Purpose**: Process cancellations after item has shipped (return to sender, refused delivery)  
**Status**: Pending → In Progress → Cancelled  
**User Action Button**: "Process"  
**Page**: Post-Shipping Cancellation Page  
**Target Time**: 20-30 minutes (depends on package arrival)

### When to Use This Scenario

- ✅ Merchant cancelled order AFTER shipping
- ✅ Package was refused by merchant at delivery
- ✅ Carrier returning package to warehouse ("Return to Sender")
- ✅ Package has arrived back at warehouse
- ✅ Need to inspect returned package and restock items

### Complete Workflow Flowchart

```
┌────────────────────────────────────────────────────────────────────┐
│              POST-SHIPPING CANCELLATION WORKFLOW                    │
└────────────────────────────────────────────────────────────────────┘

START: Cancellation Order Appears in Table (Red Background)
│
│ Status: [🟠 Pending] - Waiting for package return
│ Note: "Package in transit - Return to sender"
│
│ ⏱️ WAITING PERIOD (2-7 days)
│ └─ Carrier returns package to warehouse
│
├──► PACKAGE ARRIVES AT WAREHOUSE
│    │
│    ├─ Receiving dock scans package
│    ├─ System matches tracking number to cancellation
│    ├─ Status: Package received
│    └─ Action Available: "Process" Button
│
├──► STEP 1: START POST-SHIPPING PROCESS
│    │
│    ├─ User: Click "Process" button
│    ├─ System: Open Post-Shipping Cancellation Page
│    ├─ System: Auto-start timer (HH:MM:SS format)
│    ├─ Display: Cancellation and shipping details
│    │
│    Status: [🔵 In Progress]
│    │
│    ├─ Review Information:
│    │   ├─ Order ID and merchant details
│    │   ├─ Original ship date
│    │   ├─ Return tracking number
│    │   ├─ Return reason (refused, cancelled, etc.)
│    │   ├─ Carrier and service used
│    │   └─ Shipping costs incurred
│    │
│    └─ Click "Continue to Package Inspection"
│
├──► STEP 2: RECEIVE RETURNED PACKAGE
│    │
│    ├─ Scan Package Tracking Number:
│    │   ├─ Use handheld scanner
│    │   ├─ Scan carrier barcode/tracking label
│    │   └─ System validates package matches order
│    │
│    ├─ Record Package Condition at Receipt:
│    │   │
│    │   ├─ External Package Condition:
│    │   │   ├─ ✅ Intact: No visible damage
│    │   │   ├─ ⚠️ Minor Damage: Corner crush, light wear
│    │   │   ├─ ❌ Major Damage: Torn, crushed, water damaged
│    │   │   └─ Document with photos
│    │   │
│    │   ├─ Carrier Markings:
│    │   │   ├─ Note "Refused by Merchant"
│    │   │   ├─ Note "Return to Sender"
│    │   │   └─ Note delivery attempt dates
│    │   │
│    │   └─ Seal Status:
│    │       ├─ Sealed: Original tape intact
│    │       ├─ Opened: Evidence of tampering
│    │       └─ Resealed: Carrier resealed package
│    │
│    └─ Click "Package Received - Continue to Inspection"
│
├──► STEP 3: PACKAGE INSPECTION
│    │
│    ├─ Open Package (if sealed):
│    │   ├─ Carefully open sealed package
│    │   ├─ Check for evidence of opening during transit
│    │   └─ Remove all contents
│    │
│    ├─ Verify Contents:
│    │   │
│    │   FOR EACH ITEM in original order:
│    │   │
│    │   ├─ Check Item Present:
│    │   │   ├─ ✅ Present
│    │   │   └─ ❌ Missing (document)
│    │   │
│    │   ├─ Check Item Condition:
│    │   │   ├─ Unopened/Sealed:
│    │   │   │   ├─ Original packaging intact
│    │   │   │   ├─ Seals unbroken
│    │   │   │   ├─ Full resale value
│    │   │   │   └─ Action: Standard restock
│    │   │   │
│    │   │   ├─ Opened but Unused:
│    │   │   │   ├─ Package opened
│    │   │   │   ├─ Item appears unused
│    │   │   │   ├─ All accessories present
│    │   │   │   └─ Action: Open box restock
│    │   │   │
│    │   │   └─ Used or Damaged:
│    │   │       ├─ Evidence of use
│    │   │       ├─ Damage present
│    │   │       ├─ Missing parts
│    │   │       └─ Action: Repair/Disposal
│    │   │
│    │   ├─ Functionality Test:
│    │   │   ├─ Power on (if applicable)
│    │   │   ├─ Quick function test
│    │   │   └─ Document any issues
│    │   │
│    │   └─ Photo Documentation:
│    │       ├─ Required for: Damaged items
│    │       ├─ Required for: Missing items
│    │       ├─ Recommended for: Opened packages
│    │       └─ Photos of: Overall, damage, missing parts
│    │
│    Decision Point: Insurance Claim Needed?
│    │
│    ├─ YES → File Insurance Claim:
│    │   ├─ Major shipping damage
│    │   ├─ Missing items (carrier responsibility)
│    │   ├─ Package tampering
│    │   └─ Document with photos and reports
│    │
│    └─ NO → Proceed to restocking
│    │
│    └─ Click "Complete Package Inspection"
│
├──► STEP 4: RESTOCKING OR REJECTION DECISION
│    │
│    FOR EACH ITEM, determine disposition:
│    │
│    ├─ OPTION A: RESTOCK TO INVENTORY
│    │   │
│    │   ├─ Criteria:
│    │   │   ├─ Unopened/sealed packaging
│    │   │   ├─ No damage
│    │   │   ├─ All accessories present
│    │   │   └─ Fully functional
│    │   │
│    │   ├─ Action:
│    │   │   ├─ Update inventory: +1 Available Stock
│    │   │   ├─ Assign to original location
│    │   │   ├─ Mark as "Available" status
│    │   │   └─ Full resale value
│    │   │
│    │   └─ Physical Movement:
│    │       ├─ Transport to original location
│    │       ├─ Place in designated bin/shelf
│    │       └─ Update location tracking
│    │
│    ├─ OPTION B: OPEN BOX / QUALITY DOWNGRADE
│    │   │
│    │   ├─ Criteria:
│    │   │   ├─ Package opened
│    │   │   ├─ Item unused or light use
│    │   │   ├─ Minor cosmetic issues
│    │   │   └─ Functional but not "like new"
│    │   │
│    │   ├─ Action:
│    │   │   ├─ Update inventory: +1 Open Box
│    │   │   ├─ Assign to Open Box section
│    │   │   ├─ Mark as "Open Box" status
│    │   │   ├─ Adjust pricing (typically 10-20% off)
│    │   │   └─ Note condition in description
│    │   │
│    │   └─ Physical Movement:
│    │       ├─ Transport to Open Box section
│    │       ├─ Attach "Open Box" label
│    │       └─ Update inventory grade
│    │
│    └─ OPTION C: REJECT & LIQUIDATE
│        │
│        ├─ Criteria:
│        │   ├─ Significant damage
│        │   ├─ Heavy use/wear
│        │   ├─ Missing critical parts
│        │   └─ Not economical to repair
│        │
│        ├─ Action:
│        │   ├─ Route to liquidation/disposal
│        │   ├─ File insurance claim (if applicable)
│        │   ├─ Document damage thoroughly
│        │   └─ Write off asset value
│        │
│        └─ Physical Movement:
│            ├─ Transport to Disposal Zone
│            ├─ Process for liquidation or recycling
│            └─ Update accounting records
│    │
│    └─ Click "All Items Processed"
│
├──► STEP 5: FINANCIAL PROCESSING
│    │
│    ├─ Calculate Adjusted Refund:
│    │   │
│    │   ├─ Start with Order Total: $XXX.XX
│    │   │
│    │   ├─ Deduct Costs:
│    │   │   ├─ Original Shipping: $XX.XX (non-refundable)
│    │   │   ├─ Return Shipping: $XX.XX (if billed to merchant)
│    │   │   ├─ Restocking Fee: $XX.XX (per policy)
│    │   │   ├─ Damaged Item Value: $XX.XX (if applicable)
│    │   │   └─ Open Box Discount: $XX.XX (if applicable)
│    │   │
│    │   └─ Adjusted Refund Total: $XXX.XX
│    │
│    ├─ Refund Processing Options:
│    │   │
│    │   Decision Point: Full or Partial Refund?
│    │   │
│    │   ├─ FULL REFUND (Items perfect condition):
│    │   │   ├─ Process full amount to merchant
│    │   │   ├─ Less original shipping (non-refundable)
│    │   │   └─ Refund method: Original payment
│    │   │
│    │   └─ PARTIAL REFUND (Items damaged/used):
│    │       ├─ Calculate adjustments
│    │       ├─ Notify merchant of deductions
│    │       ├─ Process adjusted amount
│    │       └─ Provide detailed breakdown
│    │
│    ├─ Update Accounting:
│    │   ├─ Reverse original revenue
│    │   ├─ Record shipping expenses
│    │   ├─ Account for restocking fees
│    │   ├─ Adjust inventory valuation
│    │   └─ Close financial transaction
│    │
│    └─ Click "Process Refund"
│
├──► STEP 6: CARRIER COORDINATION
│    │
│    ├─ Review Shipping Costs:
│    │   ├─ Original outbound shipping
│    │   ├─ Return shipping costs
│    │   └─ Total shipping expense
│    │
│    ├─ File Claims (if applicable):
│    │   │
│    │   Claim Types:
│    │   │
│    │   ├─ Damage Claim:
│    │   │   ├─ Package damaged in transit
│    │   │   ├─ Submit photos and documentation
│    │   │   ├─ Request reimbursement
│    │   │   └─ Track claim status
│    │   │
│    │   ├─ Lost Package Claim:
│    │   │   ├─ Package not delivered (rare for returns)
│    │   │   ├─ Submit tracking history
│    │   │   └─ Request investigation
│    │   │
│    │   └─ Service Failure:
│    │       ├─ Multiple delivery attempts failed
│    │       ├─ Delivery to wrong address
│    │       └─ Request shipping refund
│    │
│    ├─ Update Carrier Performance Metrics:
│    │   ├─ Log delivery attempt status
│    │   ├─ Note reason for return
│    │   ├─ Track carrier reliability
│    │   └─ Use data for carrier selection
│    │
│    ├─ Investigate Root Cause:
│    │   ├─ Why was delivery refused?
│    │   │   ├─ Merchant not home
│    │   │   ├─ Wrong address
│    │   │   ├─ Merchant changed mind
│    │   │   └─ Package damaged
│    │   │
│    │   └─ How to prevent in future?
│    │       ├─ Better address validation
│    │       ├─ Delivery notifications
│    │       ├─ Signature requirements
│    │       └─ Improved packaging
│    │
│    └─ Click "Complete Carrier Review"
│
├──► STEP 7: COMPLETION
│    │
│    ├─ System: Generate completion report
│    ├─ System: Send merchant notification
│    ├─ System: Archive documentation
│    │
│    ├─ Display Completion Summary:
│    │   │
│    │   ├─ 📦 Items Restocked:
│    │   │   ├─ Available Stock: X items
│    │   │   ├─ Open Box: X items
│    │   │   ├─ Repair Queue: X items
│    │   │   └─ Liquidation: X items
│    │   │
│    │   ├─ 💰 Financial Summary:
│    │   │   ├─ Order Total: $XXX.XX
│    │   │   ├─ Deductions: $XX.XX
│    │   │   ├─ Refund Issued: $XXX.XX
│    │   │   └─ Refund Method: Card ending XXXX
│    │   │
│    │   ├─ 🚚 Shipping Summary:
│    │   │   ├─ Original Shipping: $XX.XX
│    │   │   ├─ Return Shipping: $XX.XX
│    │   │   ├─ Claims Filed: X claims
│    │   │   └─ Total Shipping Cost: $XX.XX
│    │   │
│    │   ├─ ✅ Actions Completed:
│    │   │   ├─ Package inspected
│    │   │   ├─ Items restocked
│    │   │   ├─ Refund processed
│    │   │   ├─ Merchant notified
│    │   │   └─ Documentation archived
│    │   │
│    │   └─ 📊 Performance Metrics:
│    │       ├─ Processing Time: XX min
│    │       ├─ Restock Rate: XX%
│    │       └─ Refund Amount: $XXX.XX
│    │
│    └─ Click "Close Workflow"
│
END: Order Status → [⚫ Cancelled]
     Timeline: Package arrival → Processing complete (typically 2-7 days total)
```

### Step-by-Step Instructions

#### WAITING PERIOD: Package Return Transit

**Before you can process** (2-7 days typically):

1. **Order cancellation initiated**:
   - Merchant cancels after shipping
   - OR merchant refuses delivery at door
   - System logs cancellation request

2. **Carrier processes return**:
   - Carrier marks as "Return to Sender"
   - Package begins return journey
   - Tracking updates show return progress

3. **Order status while waiting**:
   - Status: **🟠 Pending**
   - Note: "Package in transit - Return to sender"
   - Tracking: Link to carrier tracking
   - Action: "Process" button disabled (grayed out)
   - Wait for: Package arrival at warehouse

4. **Package arrival notification**:
   - Receiving dock scans returned package
   - System matches tracking number to order
   - Status updates: "Package received - Ready to process"
   - Action: "Process" button becomes enabled
   - Notification sent to assigned warehouse staff

**Time**: 2-7 days (carrier dependent)

#### STEP 1: Start Post-Shipping Process

1. **Locate the returned package order**:
   - Find in Order Management table
   - **Red background** row
   - Status: **🟠 Pending**
   - Note: "Package received"

2. **Review order information**:
   - Order ID
   - Merchant name
   - Original ship date
   - Return reason
   - Carrier used
   - Tracking number

3. **Start processing**:
   - Click **"Process"** button
   - Post-Shipping Cancellation Page opens
   - Timer starts automatically (displayed in header)

4. **Review detailed information**:
   - Complete order history:
     - When order placed
     - When order shipped
     - When cancellation requested
     - When package returned
   - Shipping details:
     - Carrier and service level
     - Original shipping cost
     - Return shipping cost
     - Total shipping expense
   - Return reason:
     - Merchant refused delivery
     - Merchant cancelled post-ship
     - Delivery failed (multiple attempts)
     - Wrong address

5. **Proceed to inspection**:
   - Click **"Continue to Package Inspection"**

**Time Target**: 2-3 minutes

#### STEP 2: Receive Returned Package

1. **Locate the physical package**:
   - Check receiving dock area
   - Look for package with order ID or tracking number
   - May have carrier "Return to Sender" markings

2. **Scan package tracking number**:
   - Use handheld scanner
   - Scan carrier barcode on label
   - System validates: "Package matched to order"
   - If scan fails, manually enter tracking number

3. **Inspect external package condition**:

   **Package Condition Assessment**:
   
   **✅ Intact Package**:
   - No visible damage
   - Box structure sound
   - All sides intact
   - Original tape seals present
   - Action: Proceed normally
   
   **⚠️ Minor Damage**:
   - Corner crushing
   - Light wear/scuffing
   - Minor tape damage
   - Slight box deformation
   - Action: Document with photos, inspect contents carefully
   
   **❌ Major Damage**:
   - Box torn or crushed significantly
   - Water damage visible
   - Package open or resealed
   - Evidence of impact
   - Action: Document thoroughly, file insurance claim

4. **Check carrier markings**:
   - Look for stickers/stamps:
     - "Refused by Merchant"
     - "Return to Sender"
     - "Delivery Attempted - No Response"
     - "Undeliverable"
   - Note delivery attempt dates (if shown)
   - Check for customs marks (international returns)

5. **Document seal status**:
   - **Sealed**: Original warehouse tape intact
   - **Opened**: Evidence package was opened
   - **Resealed**: Carrier or merchant resealed package
   - Take photo of seal/tape condition

6. **Take external photos**:
   - All six sides of package
   - Any damage areas (close-up)
   - Carrier labels and markings
   - Seal status
   - These photos support insurance claims if needed

7. **Record in system**:
   - Select package condition from dropdown
   - Add notes about carrier markings
   - Upload external photos
   - Click **"Package Received - Continue to Inspection"**

**Time Target**: 3-5 minutes

#### STEP 3: Package Inspection

1. **Open the package** (if sealed):
   - Use appropriate tool (box cutter, scissors)
   - Cut carefully to avoid damaging contents
   - Check for evidence of previous opening:
     - Original tape vs. new tape
     - Signs of tampering
     - Items appear disturbed
   - Save package if significantly damaged (for claims)

2. **Remove all contents**:
   - Take out all items
   - Check for packing materials
   - Look for invoices/packing slips
   - Ensure package completely empty

3. **Verify contents against original order**:

   **For EACH item in the original order**:
   
   a. **Check if item is present**:
      - ✅ **Present**: Item in package
      - ❌ **Missing**: Item not found
        - Document missing item
        - Check if partially shipped
        - May indicate theft or carrier loss
        - Will need insurance claim
   
   b. **Assess item condition**:
      
      **Condition Category 1: Unopened/Sealed**
      - Characteristics:
        - Original retail packaging intact
        - Manufacturer seals unbroken
        - Shrink wrap still on (if applicable)
        - No evidence of opening
        - "New" condition
      - Value: Full resale value (100%)
      - Action: Standard restock to main inventory
      - Location: Original warehouse location
      
      **Condition Category 2: Opened but Unused**
      - Characteristics:
        - Package opened
        - Item appears unused
        - No signs of wear
        - All accessories present
        - Protective films still on screen (if applicable)
      - Value: Minor reduction (90-95%)
      - Action: Restock as "Open Box"
      - Location: Open Box section
      
      **Condition Category 3: Used or Damaged**
      - Characteristics:
        - Evidence of use
        - Wear marks visible
        - Scratches or dents
        - Missing accessories
        - Damaged in shipping
      - Value: Significant reduction (50-80%)
      - Action: Route to repair or disposal
      - Location: Repair zone or disposal
   
   c. **Test functionality** (for electronic items):
      - Power on device
      - Quick function check:
        - Display works
        - Buttons respond
        - Ports functional
        - No error messages
      - Note: Quick test only, not full diagnostic
      - Document any issues found
   
   d. **Document each item**:
      - Record condition category
      - Note any damage or issues
      - List missing accessories
      - Add specific observations
      
   e. **Take photos of each item**:
      - **Required for**:
        - All damaged items
        - Missing items (empty spots)
        - Opened packages
      - **Recommended for**:
        - High-value items
        - Items with wear
      - Photo contents:
        - Overall item condition
        - Specific damage (close-up)
        - Serial number/labels
        - Package interior

4. **Decision: Insurance claim needed?**:

   **File insurance claim if**:
   - Major shipping damage (crushed, water damage)
   - Items missing (carrier responsibility)
   - Evidence of package tampering
   - Value over insurance threshold ($100+)
   
   **Claim filing process**:
   - Document damage thoroughly with photos
   - Note carrier and tracking number
   - Estimate damage value
   - Submit through carrier portal
   - Track claim status
   - Timeline: 2-4 weeks for resolution

5. **Complete inspection**:
   - All items verified (present/missing)
   - All conditions recorded
   - All photos taken and uploaded
   - Insurance claims filed if needed
   - Click **"Complete Package Inspection"**

**Time Target**: 8-12 minutes

#### STEP 4: Restocking or Rejection Decision

**For each item, choose appropriate disposition**:

1. **OPTION A: Restock to Main Inventory**

   **When to use**:
   - Item is unopened/sealed
   - No damage present
   - All accessories included
   - Fully functional
   - Meets "new" condition standards

   **Process**:
   
   a. Select "Restock to Main Inventory"
   
   b. System actions (automatic):
      - Update inventory: +1 Available Stock
      - Add to main inventory count
      - Assign to original warehouse location
      - Mark status: "Available"
      - Set condition grade: "New"
      - Full resale value retained
   
   c. Physical movement:
      - Look up original location (shown on screen)
      - Example: "Aisle 7, Bin B4, Shelf 2"
      - Navigate to location
      - Place item in designated spot
      - Face label forward
      - Ensure item accessible
      - Scan location barcode to confirm
   
   d. Confirm in system:
      - Click "Mark as Restocked"
      - Green checkmark appears
      - Location updated in system
      - Item now available for new orders

   **Time**: 3-4 minutes per item

2. **OPTION B: Open Box / Quality Downgrade**

   **When to use**:
   - Package opened but item unused
   - Minor cosmetic issues
   - Item functional but not "like new"
   - All accessories present
   - Acceptable for discounted resale

   **Process**:
   
   a. Select "Restock as Open Box"
   
   b. System actions (automatic):
      - Update inventory: +1 Open Box
      - Create open box listing
      - Assign to Open Box section
      - Mark status: "Open Box"
      - Adjust pricing: Typically 10-20% discount
      - Note condition in description
   
   c. Physical movement:
      - Navigate to Open Box section
      - Usually separate area or section
      - Place in appropriate category
      - Attach "Open Box" label:
        - Print label with condition notes
        - Include discount percentage
        - Note any missing accessories
      - Ensure clearly marked
   
   d. Document condition:
      - Add detailed condition notes:
        ```
        Examples:
        - "Open box - package opened, item unused"
        - "Minor scratch on back cover, fully functional"
        - "Missing retail packaging, has manual"
        ```
      - Set discount percentage
      - Upload photos to listing
   
   e. Confirm in system:
      - Click "Mark as Open Box"
      - Yellow checkmark appears
      - Inventory grade updated
      - Discounted price active

   **Time**: 4-5 minutes per item

3. **OPTION C: Reject & Liquidate**

   **When to use**:
   - Significant damage present
   - Heavy use or wear
   - Missing critical parts
   - Not functional
   - Repair cost exceeds value
   - Not suitable for resale

   **Process**:
   
   a. Select "Reject - Route to Liquidation"
   
   b. System actions (automatic):
      - Remove from active inventory
      - Create liquidation record
      - Calculate asset write-off
      - Update accounting:
        - Reduce inventory value
        - Record loss
        - Adjust COGS
      - Flag for disposal/liquidation
   
   c. File insurance claim (if applicable):
      - Required for carrier damage
      - Required for missing items
      - Submit documentation:
        - Photos of damage
        - Original order value
        - Current salvage value
      - Track claim status
   
   d. Physical movement:
      - Navigate to Disposal Zone
      - Location: Processing Dock 2
      - Place in liquidation section
      - Attach disposal tag:
        - Reason for disposal
        - Original value
        - Claim number (if filed)
   
   e. Choose disposal method:
      - **Liquidation**: Sell to liquidator
      - **Parts Harvesting**: Salvage usable parts
      - **Recycling**: Electronic waste recycling
      - **Disposal**: Proper waste disposal
   
   f. Confirm in system:
      - Click "Mark for Liquidation"
      - Red X appears
      - Asset written off
      - Documentation archived

   **Time**: 5-6 minutes per item

4. **After processing all items**:
   - Review summary of dispositions:
     - X items restocked
     - X items open box
     - X items liquidation
   - Verify all items accounted for
   - Click **"All Items Processed"**

**Time Target**: 10-15 minutes total (varies by number of items)

#### STEP 5: Financial Processing

1. **Review refund calculation**:

   System displays detailed breakdown:
   
   ```
   ┌─────────────────────────────────────────────────────┐
   │              REFUND CALCULATION                      │
   ├─────────────────────────────────────────────────────┤
   │                                                      │
   │ ORIGINAL ORDER                                       │
   │   Order Subtotal:              $249.99              │
   │   Sales Tax:                   $ 20.00              │
   │   Original Shipping:           $ 15.00              │
   │   ─────────────────────────────────────              │
   │   Original Total:              $284.99              │
   │                                                      │
   │ DEDUCTIONS                                           │
   │   Original Shipping:          -$ 15.00 (1)          │
   │   Return Shipping:            -$ 12.00 (2)          │
   │   Restocking Fee (15%):       -$ 37.50 (3)          │
   │   Open Box Discount:          -$  0.00 (4)          │
   │   Damaged Item Adjustment:    -$  0.00 (5)          │
   │   ─────────────────────────────────────              │
   │   Total Deductions:            $ 64.50              │
   │                                                      │
   │ REFUND TO MERCHANT                                   │
   │   Refund Amount:               $220.49              │
   │   Refund Method:               Card ending 1234     │
   │   Processing Time:             3-5 business days    │
   │                                                      │
   └─────────────────────────────────────────────────────┘
   
   Notes:
   (1) Original shipping non-refundable per policy
   (2) Return shipping charged to merchant
   (3) 15% restocking fee for post-ship cancellations
   (4) No adjustment if items in perfect condition
   (5) Deduct value for damaged/missing items
   ```

2. **Refund decision types**:

   **FULL REFUND** (minus shipping):
   - Use when: All items perfect condition
   - Deductions: Only original shipping
   - Amount: Full order value - shipping
   - Merchant notification: Standard refund message
   
   **PARTIAL REFUND** (with adjustments):
   - Use when: Items damaged, used, or missing
   - Deductions:
     - Shipping costs
     - Restocking fee
     - Damage value
     - Open box discount
   - Amount: Calculated based on condition
   - Merchant notification: Itemized breakdown sent

3. **System processes refund** (automatic):
   
   a. Cancel any pending charges
   
   b. Process refund to original payment method:
      - Credit Card: 3-5 business days
      - Debit Card: 5-7 business days
      - PayPal: 1-2 business days
      - Bank Transfer: 5-10 business days
   
   c. Update merchant account:
      - Post refund credit
      - Update order history
      - Record transaction
   
   d. Generate refund receipt:
      - Itemized breakdown
      - Explanation of deductions
      - Expected refund date
   
   e. Send merchant notification:
      - Email with refund details
      - Breakdown of charges
      - Timeline for refund
      - Merchant service contact

4. **Update accounting records** (automatic):
   - Reverse original revenue entry
   - Record shipping expenses:
     - Original outbound shipping
     - Return inbound shipping
   - Post restocking fee (if charged)
   - Adjust inventory valuation:
     - Items restocked at value
     - Open box at reduced value
     - Liquidation items written off
   - Update financial statements
   - Close transaction in GL

5. **Review and confirm**:
   - Review refund calculation
   - Verify all deductions correct
   - Confirm amount matches policy
   - Check refund method correct
   - Click **"Process Refund"**

**Time Target**: 3-5 minutes

#### STEP 6: Carrier Coordination

1. **Review shipping costs summary**:
   ```
   Shipping Cost Analysis:
   ├─ Original Outbound:  $15.00 (to merchant)
   ├─ Return Inbound:     $12.00 (back to warehouse)
   └─ Total Expense:      $27.00 (net cost to business)
   ```

2. **File claims if applicable**:

   **Damage Claim**:
   - **When**: Package damaged during shipping
   - **Requirements**:
     - Photos of external damage
     - Photos of internal damage
     - Original packaging required
     - Value of damaged items
   - **Process**:
     - Submit via carrier portal
     - Provide documentation
     - Keep damaged items for inspection
     - Timeline: 2-4 weeks
   - **Reimbursement**: Up to declared value

   **Lost Package Claim** (rare for returns):
   - **When**: Package shows delivered but not received
   - **Requirements**:
     - Tracking showing delivery
     - Confirmation not received
     - Investigation period
   - **Process**:
     - Request carrier investigation
     - Provide delivery details
     - Wait for investigation result
   - **Reimbursement**: Up to shipping value

   **Service Failure Claim**:
   - **When**: Multiple failed delivery attempts
   - **When**: Delivered to wrong address
   - **Requirements**:
     - Tracking history
     - Delivery attempt records
     - Address verification
   - **Process**:
     - Request shipping refund
     - Provide evidence of failure
     - Escalate if needed
   - **Reimbursement**: Shipping cost refund

3. **Update carrier performance metrics**:
   
   System tracks:
   - **On-Time Delivery Rate**:
     - Was original delivery on time?
     - How many attempts made?
   - **Return Rate**:
     - How many packages returned?
     - Reasons for returns?
   - **Damage Rate**:
     - How many packages damaged?
     - Severity of damage?
   - **Cost per Delivery**:
     - Average shipping cost
     - Return shipping cost
   
   Used for:
   - Carrier selection decisions
   - Contract negotiations
   - Service level adjustments
   - Route optimization

4. **Investigate root cause**:

   **Why was delivery refused/returned?**
   
   Common reasons:
   - **Merchant Not Home**:
     - Multiple delivery attempts
     - No safe place to leave
     - Signature required
     - Solution: Better delivery notifications
   
   - **Wrong Address**:
     - Merchant entered incorrect address
     - Address incomplete
     - Address validation failed
     - Solution: Improve address verification
   
   - **Merchant Changed Mind**:
     - Buyer's remorse
     - Found better price
     - No longer needed
     - Solution: Clear return policy
   
   - **Package Damaged**:
     - Merchant refused damaged package
     - Correct decision by merchant
     - Solution: Better packaging

   **How to prevent in future?**
   - Better address validation at checkout
   - Delivery notifications (SMS/email)
   - Require signature for high-value items
   - Improve packaging standards
   - Offer delivery preferences
   - Provide tracking proactively

5. **Document learnings**:
   - Add notes about this case
   - Flag patterns if recurring
   - Suggest improvements
   - Update procedures if needed

6. **Complete carrier review**:
   - All claims filed
   - Metrics updated
   - Root cause documented
   - Click **"Complete Carrier Review"**

**Time Target**: 3-5 minutes

#### STEP 7: Completion

1. **Review comprehensive completion summary**:

   ```
   ┌────────────────────────────────────────────────────┐
   │         POST-SHIPPING CANCELLATION COMPLETE         │
   ├────────────────────────────────────────────────────┤
   │                                                     │
   │ 📦 ITEMS RESTOCKED                                  │
   │   ├─ Available Stock: 2 items                       │
   │   │   └─ Locations: Aisle 7 B4, Aisle 3 C2         │
   │   ├─ Open Box: 1 item                               │
   │   │   └─ Location: Open Box Section B               │
   │   ├─ Repair Queue: 0 items                          │
   │   └─ Liquidation: 0 items                           │
   │                                                     │
   │ 💰 FINANCIAL SUMMARY                                │
   │   ├─ Original Order Total: $284.99                  │
   │   ├─ Deductions Applied: $64.50                     │
   │   │   ├─ Shipping: $27.00                           │
   │   │   └─ Restocking Fee: $37.50                     │
   │   ├─ Refund Issued: $220.49                         │
   │   ├─ Refund Method: Visa ending 1234                │
   │   └─ Refund ETA: 3-5 business days                  │
   │                                                     │
   │ 🚚 SHIPPING SUMMARY                                 │
   │   ├─ Original Shipping: $15.00                      │
   │   ├─ Return Shipping: $12.00                        │
   │   ├─ Total Shipping Cost: $27.00                    │
   │   ├─ Claims Filed: 0 claims                         │
   │   └─ Carrier: FedEx Ground                          │
   │                                                     │
   │ ✅ ACTIONS COMPLETED                                │
   │   ├─ ✓ Package received and inspected               │
   │   ├─ ✓ All items verified and processed             │
   │   ├─ ✓ Items restocked to inventory                 │
   │   ├─ ✓ Refund processed to merchant                 │
   │   ├─ ✓ Merchant notification sent                   │
   │   ├─ ✓ Accounting records updated                   │
   │   ├─ ✓ Carrier metrics updated                      │
   │   └─ ✓ Documentation archived                       │
   │                                                     │
   │ 📊 PERFORMANCE METRICS                              │
   │   ├─ Total Processing Time: 23 minutes              │
   │   ├─ Restock Rate: 100% (3/3 items)                 │
   │   ├─ Open Box Rate: 33% (1/3 items)                 │
   │   └─ Refund Percentage: 77% of original             │
   │                                                     │
   └────────────────────────────────────────────────────┘
   ```

2. **Automatic system actions completed**:
   - ✅ Completion report generated
   - ✅ Merchant notification sent (email with refund details)
   - ✅ Manager notification sent (daily summary)
   - ✅ Accounting notification (transaction closed)
   - ✅ All documentation archived:
     - Package photos
     - Inspection notes
     - Item condition assessments
     - Financial transaction records
     - Carrier claim documentation
   - ✅ Order status updated to **⚫ Cancelled**
   - ✅ Inventory fully reconciled
   - ✅ Performance metrics recorded

3. **Close workflow**:
   - Review summary for accuracy
   - Note tag numbers if needed for reference
   - Verify all checkmarks green
   - Any special notes for future reference?
   - Click **"Close Workflow"** button

4. **Return to Order Management**:
   - Page closes
   - Return to main Order Management page
   - Order now shows:
     - Status: **⚫ Cancelled**
     - Background: Red tint
     - Date completed
   - Order moved to completed cancellations section

**Time Target**: 2-3 minutes

### Quick Tips

✅ **Document everything** - photos protect against claims disputes  
✅ **Test items thoroughly** - verify functionality before restocking  
✅ **File claims promptly** - carrier deadlines are strict  
✅ **Track shipping costs** - use data for carrier selection  
✅ **Communicate clearly** - explain deductions to merchants  

### Special Considerations

**High-Value Items** (>$500):
- Manager approval required for liquidation
- More thorough functionality testing
- Additional photo documentation
- Insurance claim threshold usually met

**International Returns**:
- Customs documentation required
- May incur additional fees
- Longer transit times (7-14 days)
- Currency conversion considerations

**Damaged in Transit**:
- Always file carrier claim
- Keep all packaging for inspection
- Document damage thoroughly
- May recover shipping + item value

---

## Scenario 5: Merchant Returns

### Overview

**Purpose**: Process bulk returns from merchant partners (different from individual merchant returns)  
**Status**: Pending → In Progress → Completed  
**User Action Button**: "Process"  
**Page**: Merchant Return Page  
**Target Time**: 20-25 minutes (varies by quantity)

### When to Use This Scenario

- ✅ Merchant/retailer returning multiple items
- ✅ Bulk return shipment received
- ✅ Business-to-business (B2B) return
- ✅ May include pallets or large quantities
- ✅ Different policies than consumer returns

### Complete Workflow Flowchart

```
┌────────────────────────────────────────────────────────────────────┐
│                   MERCHANT RETURNS WORKFLOW                         │
└────────────────────────────────────────────────────────────────────┘

START: Merchant Return Order Appears in Table (Orange Background)
│
│ Status: [🟠 Pending]
│ Type: Merchant Return (B2B)
│ Action Available: "Process" Button
│
├──► STEP 1: START MERCHANT RETURN PROCESS
│    │
│    ├─ User: Click "Process" button
│    ├─ System: Open Merchant Return Page
│    ├─ System: Auto-start timer (HH:MM:SS format)
│    ├─ Display: Merchant and return details
│    │
│    Status: [🔵 In Progress]
│    │
│    ├─ Review Merchant Information:
│    │   ├─ Merchant name and account number
│    │   ├─ Return authorization (RMA) number
│    │   ├─ Return reason code
│    │   ├─ Quantity of items
│    │   ├─ Shipment method (pallet, boxes, etc.)
│    │   └─ Special instructions
│    │
│    └─ Click "Continue to Receiving"
│
├──► STEP 2: RECEIVE MERCHANT SHIPMENT
│    │
│    ├─ Verify Shipment Details:
│    │   ├─ Merchant name matches RMA
│    │   ├─ Tracking/BOL number correct
│    │   ├─ Number of boxes/pallets
│    │   └─ Condition of shipment
│    │
│    ├─ Scan BOL (Bill of Lading):
│    │   ├─ Scan carrier document
│    │   └─ System links to merchant return
│    │
│    ├─ Count Packages:
│    │   ├─ Expected: X boxes/pallets
│    │   ├─ Received: Count physical units
│    │   └─ Mark any discrepancies
│    │
│    ├─ Inspect External Condition:
│    │   ├─ Check for shipping damage
│    │   ├─ Document any issues
│    │   └─ Take photos if damaged
│    │
│    └─ Click "Shipment Received"
│
├──► STEP 3: UNPACK & VERIFY ITEMS
│    │
│    ├─ Open Merchant Shipment:
│    │   ├─ Carefully unpack boxes/pallets
│    │   ├─ Keep packing materials
│    │   └─ Organize items for inspection
│    │
│    ├─ Count Items:
│    │   │
│    │   FOR EACH SKU in return:
│    │   │
│    │   ├─ Expected Quantity: From RMA
│    │   ├─ Actual Quantity: Physical count
│    │   │
│    │   Decision Point: Quantities match?
│    │   │
│    │   ├─ YES → Mark as verified
│    │   │
│    │   └─ NO → Discrepancy Process:
│    │       ├─ Document difference
│    │       ├─ Recount to confirm
│    │       ├─ Note in system
│    │       └─ Flag for merchant communication
│    │
│    ├─ Verify SKUs:
│    │   ├─ Scan each item type
│    │   ├─ Match to RMA line items
│    │   └─ Document any mismatches
│    │
│    └─ Click "All Items Counted and Verified"
│
├──► STEP 4: QUALITY INSPECTION (SAMPLING)
│    │
│    ├─ Determine Inspection Method:
│    │   │
│    │   Decision Point: Inspection Level?
│    │   │
│    │   ├─ Option A: 100% Inspection
│    │   │   └─ When: High-value items, quality issues history
│    │   │
│    │   ├─ Option B: Statistical Sampling
│    │   │   └─ When: Large quantities, trusted merchant
│    │   │
│    │   └─ Option C: Random Sampling
│    │       └─ When: Standard return, good merchant history
│    │
│    ├─ Perform Inspection:
│    │   │
│    │   FOR EACH SAMPLED ITEM:
│    │   │
│    │   ├─ Visual Inspection:
│    │   │   ├─ Package condition
│    │   │   ├─ Item appearance
│    │   │   └─ Completeness check
│    │   │
│    │   ├─ Functionality Test (if applicable):
│    │   │   ├─ Power on test
│    │   │   ├─ Basic function check
│    │   │   └─ Document any issues
│    │   │
│    │   └─ Condition Assessment:
│    │       ├─ New/Unopened: Full value
│    │       ├─ Open Box: Reduced value
│    │       ├─ Damaged: Deduction or rejection
│    │       └─ Defective: Return to vendor
│    │
│    ├─ Calculate Pass/Fail Rate:
│    │   ├─ Items Inspected: X
│    │   ├─ Items Passed: X
│    │   ├─ Items Failed: X
│    │   └─ Pass Rate: XX%
│    │
│    Decision Point: Pass rate acceptable?
│    │
│    ├─ YES (>95% pass rate) → Accept return
│    │
│    └─ NO (<95% pass rate) → Escalate:
│        ├─ Notify merchant of quality issues
│        ├─ Manager review required
│        ├─ May reject partial or full return
│        └─ Negotiate credit adjustment
│    │
│    └─ Click "Complete Quality Inspection"
│
├──► STEP 5: RESTOCKING DECISION & PROCESSING
│    │
│    FOR EACH SKU, determine disposition:
│    │
│    ├─ OPTION A: RESTOCK TO MAIN INVENTORY
│    │   │
│    │   ├─ Criteria:
│    │   │   ├─ Items meet quality standards
│    │   │   ├─ Packaging acceptable
│    │   │   └─ Saleable condition
│    │   │
│    │   ├─ System Actions:
│    │   │   ├─ Update inventory: +X units
│    │   │   ├─ Restore to available stock
│    │   │   └─ Update location assignments
│    │   │
│    │   └─ Physical Movement:
│    │       ├─ Assign warehouse locations
│    │       ├─ Transport to locations
│    │       └─ Update location tracking
│    │
│    ├─ OPTION B: RESTOCK WITH GRADE ADJUSTMENT
│    │   │
│    │   ├─ Criteria:
│    │   │   ├─ Items functional but not "new"
│    │   │   ├─ Open box or minor wear
│    │   │   └─ Reduced value accepted
│    │   │
│    │   ├─ System Actions:
│    │   │   ├─ Update inventory: +X units (graded)
│    │   │   ├─ Mark as "Open Box" or "Refurbished"
│    │   │   └─ Adjust pricing accordingly
│    │   │
│    │   └─ Physical Movement:
│    │       ├─ Route to graded inventory section
│    │       └─ Label with condition grade
│    │
│    ├─ OPTION C: RETURN TO VENDOR (RTV)
│    │   │
│    │   ├─ Criteria:
│    │   │   ├─ Defective items
│    │   │   ├─ Quality issues
│    │   │   └─ Vendor responsible
│    │   │
│    │   ├─ System Actions:
│    │   │   ├─ Create vendor return
│    │   │   ├─ Generate RTV number
│    │   │   └─ Request vendor credit
│    │   │
│    │   └─ Physical Movement:
│    │       ├─ Segregate RTV items
│    │       ├─ Prepare for vendor shipment
│    │       └─ Track vendor credit status
│    │
│    └─ OPTION D: REJECT & REFUSE CREDIT
│        │
│        ├─ Criteria:
│        │   ├─ Items not as described
│        │   ├─ Significant damage
│        │   └─ Unauthorized return
│        │
│        ├─ System Actions:
│        │   ├─ Reject return in system
│        │   ├─ Document rejection reason
│        │   └─ Notify merchant
│        │
│        └─ Physical Movement:
│            ├─ Segregate rejected items
│            └─ Prepare for return to merchant
│    │
│    └─ Click "Complete Restocking Decisions"
│
├──► STEP 6: FINANCIAL RECONCILIATION
│    │
│    ├─ Calculate Credit Amount:
│    │   │
│    │   FOR EACH SKU:
│    │   │
│    │   ├─ Accepted Quantity: X units
│    │   ├─ Unit Credit Value: $XX.XX
│    │   ├─ Total SKU Credit: $XXX.XX
│    │   │
│    │   ├─ Apply Adjustments:
│    │   │   ├─ Quality deductions
│    │   │   ├─ Restocking fees
│    │   │   └─ Processing charges
│    │   │
│    │   └─ Subtotal: $XXX.XX
│    │
│    ├─ Total Credit Summary:
│    │   ├─ Gross Return Value: $X,XXX.XX
│    │   ├─ Less: Deductions: $XXX.XX
│    │   ├─ Less: Fees: $XX.XX
│    │   └─ Net Credit: $X,XXX.XX
│    │
│    ├─ Process Merchant Credit:
│    │   ├─ Post to merchant account
│    │   ├─ Update accounts payable
│    │   ├─ Generate credit memo
│    │   └─ Send to merchant
│    │
│    ├─ Update Accounting:
│    │   ├─ Inventory valuation adjustment
│    │   ├─ COGS reconciliation
│    │   ├─ Merchant account balance
│    │   └─ Financial period close items
│    │
│    └─ Click "Process Financial Reconciliation"
│
├──► STEP 7: MERCHANT COMMUNICATION
│    │
│    ├─ Generate Return Report:
│    │   ├─ Items received breakdown
│    │   ├─ Quantity verification results
│    │   ├─ Quality inspection summary
│    │   ├─ Credit calculation details
│    │   └─ Any issues or discrepancies
│    │
│    ├─ Send Merchant Notification:
│    │   │
│    │   Email Contents:
│    │   ├─ Return processed confirmation
│    │   ├─ Credit amount applied
│    │   ├─ Detailed line item breakdown
│    │   ├─ Any rejected items explanation
│    │   ├─ Attached detailed report (PDF)
│    │   └─ Contact for questions
│    │
│    ├─ Update Merchant Account:
│    │   ├─ Post credit to account
│    │   ├─ Update return history
│    │   ├─ Track return patterns
│    │   └─ Update merchant metrics
│    │
│    └─ Click "Send Merchant Notification"
│
├──► STEP 8: COMPLETION & ARCHIVAL
│    │
│    ├─ Display Completion Summary:
│    │   │
│    │   ├─ 📦 ITEMS PROCESSED
│    │   │   ├─ Total Items Received: XX units
│    │   │   ├─ Accepted & Restocked: XX units
│    │   │   ├─ Graded Inventory: XX units
│    │   │   ├─ Returned to Vendor: XX units
│    │   │   └─ Rejected: XX units
│    │   │
│    │   ├─ 💰 FINANCIAL SUMMARY
│    │   │   ├─ Gross Return Value: $X,XXX.XX
│    │   │   ├─ Net Credit Issued: $X,XXX.XX
│    │   │   └─ Credit Posted: Merchant Account
│    │   │
│    │   ├─ ✅ QUALITY METRICS
│    │   │   ├─ Inspection Pass Rate: XX%
│    │   │   ├─ Items Tested: XX items
│    │   │   └─ Defect Rate: X%
│    │   │
│    │   └─ 📊 PERFORMANCE
│    │       ├─ Processing Time: XX minutes
│    │       ├─ Restock Rate: XX%
│    │       └─ Credit Accuracy: XX%
│    │
│    ├─ System Actions (Automatic):
│    │   ├─ Archive all documentation
│    │   ├─ Store inspection photos
│    │   ├─ Save credit memo
│    │   ├─ Record transaction history
│    │   └─ Update metrics dashboards
│    │
│    └─ Click "Close Workflow"
│
END: Merchant Return Status → [🟢 Completed]
     Inventory: Updated with returned items
     Merchant: Credited for accepted returns
```

### Key Differences from Merchant Returns

| Aspect | Merchant Returns | Merchant Returns |
|--------|-----------------|------------------|
| **Volume** | Single items | Bulk quantities (dozens to hundreds) |
| **Packaging** | Individual boxes | Pallets, bulk containers |
| **Inspection** | 100% inspection | Statistical sampling acceptable |
| **Speed** | Process immediately | May batch for efficiency |
| **Credit** | Refund to consumer | Credit to merchant account |
| **Restocking Fee** | Often waived | May apply per contract |
| **Documentation** | Basic | Comprehensive (credit memo, reports) |
| **Quality Standards** | Consumer grade | May accept B-stock/open box |
| **Communication** | Email confirmation | Detailed report + account update |

### Merchant Return Policies

**Return Window**:
- Standard: 30 days from delivery
- Extended: 60-90 days for certain merchants
- Seasonal: Different for holiday merchandise

**Eligible Items**:
- Unopened merchandise
- Shelf pulls (never sold)
- Seasonal overstock
- Marketing samples

**Non-Eligible Items**:
- Used or damaged by merchant
- Expired products
- Customized items
- Clearance/final sale

**Restocking Fees**:
- Standard: 15-20% of value
- No fee: Defective items, vendor errors
- Negotiable: Based on volume and relationship

---

## Quick Reference Guides

### 1. Status Badge Quick Reference

```
┌─────────────────────────────────────────────────────────────┐
│              ORDER STATUS VISUAL GUIDE                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ 🟠 PENDING                                                   │
│    ├─ New Order: White background                            │
│    ├─ Return Order: Orange/yellow background                 │
│    └─ Cancellation: Red/pink background                      │
│                                                              │
│ 🔵 IN PROGRESS                                               │
│    ├─ Currently being processed                              │
│    ├─ Staff assigned                                         │
│    └─ Timer running                                          │
│                                                              │
│ 🟢 SHIPPED / COMPLETED                                       │
│    ├─ Regular Order: Shipped to merchant                     │
│    ├─ Return: Processed and restocked                        │
│    └─ Success state                                          │
│                                                              │
│ ⚫ DELIVERED / CANCELLED                                     │
│    ├─ Order completed successfully                           │
│    ├─ Cancellation processed                                 │
│    └─ Final closed state                                     │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 2. Action Buttons by Order Type

| Order Type | Status | Button Text | Opens Page | Color |
|-----------|--------|-------------|------------|-------|
| New Order | Pending | **Start** | Order Workflow Detail | Blue gradient |
| Return Order | Pending | **Process** | Return Handling | Orange |
| Pre-Ship Cancel | Pending | **Start** | Pre-Ship Cancellation | Red |
| Post-Ship Cancel | Pending | **Process** | Post-Ship Cancellation | Red |
| Merchant Return | Pending | **Process** | Merchant Return | Orange |

### 3. Timer Display Reference

All workflows include an auto-start timer displayed in the header:

```
Format: HH:MM:SS
Example: 00:15:32 (15 minutes, 32 seconds elapsed)

Location: Top right of page header
Style: Monospace font, blue background
Icon: Clock icon to the left
```

### 4. Common Keyboard Shortcuts

*(If implemented)*

| Shortcut | Action |
|---------|--------|
| `Ctrl+K` | Open Quick Actions |
| `Ctrl+Enter` | Submit current form/step |
| `Esc` | Close current dialog |
| `Tab` | Navigate to next field |
| `Shift+Tab` | Navigate to previous field |

### 5. Photo Documentation Checklist

**When taking photos for any workflow**:

✅ **Required Photos**:
- Overall item condition (full view)
- Any damage areas (close-up)
- Serial number or identifying labels
- Missing parts (empty spaces in package)

✅ **Photo Tips**:
- Use good lighting
- Keep camera steady
- Show scale (ruler or common object)
- Multiple angles for damage
- Clear, in-focus images

✅ **Upload Process**:
- Click "Take Photo" or "Upload Photo" button
- Select photo from device
- Add caption/description
- Confirm upload
- Checkmark appears when uploaded

---

## Role-Based Actions Matrix

### Warehouse User (Fulfillment Staff)

**Primary Role**: Execute warehouse operations and workflows

| Scenario | Available Actions |
|----------|------------------|
| **New Orders** | ✅ Start workflow<br>✅ Pick items<br>✅ Pack items<br>✅ Generate shipping label<br>✅ Scan packages<br>❌ Reassign orders<br>❌ Approve substitutions |
| **Return Orders** | ✅ Process returns<br>✅ Scan items<br>✅ Inspect condition<br>✅ Select routing<br>✅ Generate tags<br>✅ Move items<br>❌ Override routing<br>❌ Approve disposal |
| **Pre-Ship Cancel** | ✅ Start cancellation<br>✅ Unpack items<br>✅ Verify items<br>✅ Quality check<br>✅ Restock items<br>❌ Adjust refund amount<br>❌ Override policy |
| **Post-Ship Cancel** | ✅ Process returned package<br>✅ Inspect package<br>✅ Verify contents<br>✅ Assess condition<br>✅ Restock/route items<br>❌ Approve write-offs<br>❌ File insurance claims (escalate only) |
| **Merchant Returns** | ✅ Receive shipment<br>✅ Count items<br>✅ Perform inspections<br>✅ Restock items<br>❌ Approve discrepancies<br>❌ Negotiate credits |

### Warehouse Manager

**Primary Role**: Supervise operations, approve exceptions, manage staff

| Scenario | Available Actions (Includes all Staff actions +) |
|----------|------------------------------------------------|
| **New Orders** | ✅ Reassign orders<br>✅ Adjust priorities<br>✅ Approve substitutions<br>✅ Handle exceptions<br>✅ Monitor all orders<br>✅ Override SLA alerts |
| **Return Orders** | ✅ Approve routing decisions<br>✅ Override condition assessment<br>✅ Approve disposal<br>✅ Handle high-value returns<br>✅ Resolve exceptions |
| **Pre-Ship Cancel** | ✅ Approve refund adjustments<br>✅ Handle damaged item disputes<br>✅ Override restocking decisions<br>✅ Review cancellation patterns |
| **Post-Ship Cancel** | ✅ Approve liquidation<br>✅ File insurance claims<br>✅ Negotiate with carriers<br>✅ Adjust refund calculations<br>✅ Handle escalations |
| **Merchant Returns** | ✅ Approve discrepancies<br>✅ Negotiate credit adjustments<br>✅ Reject returns<br>✅ Escalate quality issues<br>✅ Manage merchant relationships |

### Super Admin

**Primary Role**: System configuration, full override authority, escalation resolution

| Scenario | Available Actions (Includes all Manager actions +) |
|----------|---------------------------------------------------|
| **All Scenarios** | ✅ Full system access<br>✅ Override any decision<br>✅ Configure policies<br>✅ Modify workflows<br>✅ Access all reports<br>✅ Manage user permissions<br>✅ System configuration<br>✅ Data export/import<br>✅ Audit trail access |

---

## Performance Targets

### Scenario-Based Targets

| Scenario | Target Time | Key Metrics | Quality Target |
|----------|------------|-------------|----------------|
| **New Orders** | 30-45 min | • Pick accuracy: >99.5%<br>• Pack accuracy: >99.8%<br>• On-time ship: >95% | Zero mispicks |
| **Return Orders** | 15-20 min | • Inspection time: <8 min<br>• Restock rate: >75%<br>• Same-day process: 95% | Accurate condition assessment |
| **Pre-Ship Cancel** | 10-15 min | • Restock time: <30 min<br>• Restock rate: >90%<br>• Refund time: <24 hrs | No inventory discrepancies |
| **Post-Ship Cancel** | 20-30 min<br>*(processing time)* | • Restock rate: >70%<br>• Open box rate: <30%<br>• Claim rate: <10% | Accurate damage assessment |
| **Merchant Returns** | 20-25 min<br>*(per batch)* | • Inspection rate: >95% pass<br>• Credit accuracy: >99%<br>• Discrepancy: <5% | Quality sampling valid |

### Overall Performance Indicators

**Productivity Metrics**:
- Orders processed per hour (by type)
- Items picked per hour
- Returns processed per day
- Accuracy rate (picks, packs, assessments)

**Quality Metrics**:
- Mispick rate: <0.5%
- Condition assessment accuracy: >98%
- Merchant satisfaction: >95%
- Return rate: <5%

**Efficiency Metrics**:
- Average fulfillment time
- Time to ship (order receipt → shipment)
- Return processing time
- Inventory accuracy: >99%

---

## Document Change Log

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2025-10-27 | Initial comprehensive guide created | System |
| | | • All 5 scenarios documented | |
| | | • Complete flowcharts added | |
| | | • Step-by-step instructions | |
| | | • Quick reference guides | |
| | | • Role-based actions | |
| | | • Performance targets | |

---

## Related Documentation

- **[Order Workflows Simplified](/docs/ORDER_WORKFLOWS_SIMPLIFIED.md)** - Original workflow documentation
- **[Return Handling Flow](/docs/RETURN_HANDLING_FLOW.md)** - Detailed return flow technical docs
- **[Hardware Orders Module](/docs/HARDWARE_ORDERS_MODULE.md)** - Complete module specification
- **[Inventory Module](/docs/INVENTORY_MODULE.md)** - Inventory management
- **[Unified Popup System](/docs/UNIFIED_POPUP_SYSTEM.md)** - System-wide dialogs and popups

---

## Support & Training

**Need Help?**
- **During Workflow**: Click "Help" button in top right
- **General Questions**: Contact warehouse manager
- **Technical Issues**: Submit support ticket
- **Training**: Access training videos in Settings → Help & Training

**Contact Information**:
- Warehouse Manager: warehouse.manager@a2zpos.com
- Technical Support: support@a2zpos.com
- Emergency: ext. 911 (internal)

---

**END OF DOCUMENT**

*This guide is maintained by the A2Z POS Warehouse Management Team and is updated regularly to reflect system changes and process improvements.*
