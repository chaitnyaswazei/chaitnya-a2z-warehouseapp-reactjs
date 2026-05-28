# Return Handling Process Flow

## Complete Warehouse Return Process for Multi-Item Box

This document describes the complete return handling workflow for a box containing multiple items, with item-by-item inspection and routing.

---

## Process Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    RETURN HANDLING WORKFLOW                              │
│                    (7-Step Process)                                      │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Step 1: Box-Level Scan & Verification

```
┌──────────────────────────────────────┐
│   📦 SCAN RETURN BOX                 │
│                                      │
│   Input: Return Box Barcode          │
│   Action: Verify against system      │
└──────────┬───────────────────────────┘
           │
           ▼
      ┌─────────┐
      │ Valid?  │
      └────┬────┘
           │
     ┌─────┴─────┐
     │           │
    YES         NO
     │           │
     ▼           ▼
  ✅ LOAD    ⚠️ EXCEPTION
  ALL ITEMS    HANDLING
     │           │
     │      ┌────┴────┐
     │      │ Manager │
     │      │Override?│
     │      └────┬────┘
     │           │
     │      ┌────┴────┐
     │     YES       NO
     │      │         │
     │      ▼         ▼
     │   PROCEED   REJECT
     │      │      RETURN
     └──────┴───────────┐
                        │
                        ▼
                   Continue to
                   Item Inspection
```

**Expected Items Loaded:**
- Clover Mini POS Terminal (CLV-MINI-001)
- Receipt Printer TP-80 (TP-80-BLK)
- Cash Drawer Standard (CD-STD-16)

---

## Step 2: Item-Level Inspection Loop

### For Each Item in Box:

```
┌─────────────────────────────────────────────────────────────────┐
│  ITEM INSPECTION LOOP (Repeat for each product)                 │
└─────────────────────────────────────────────────────────────────┘

    ┌──────────────────────┐
    │ 1️⃣  SCAN ITEM         │
    │                      │
    │ Scan Product Barcode │
    └──────┬───────────────┘
           │
           ▼
      ┌─────────┐
      │Present? │
      └────┬────┘
           │
     ┌─────┴──────┐
     │            │
    YES          NO
     │            │
     ▼            ▼
  INSPECT    MARK MISSING
     │            │
     │            └──────┐
     ▼                   │
┌──────────────────┐     │
│ 2️⃣  FUNCTIONALITY │     │
│     TEST         │     │
│                  │     │
│  ○ Pass          │     │
│  ○ Fail          │     │
└────┬─────────────┘     │
     │                   │
     ▼                   │
┌──────────────────┐     │
│ 3️⃣  COSMETIC      │     │
│     CONDITION    │     │
│                  │     │
│  ○ Excellent     │     │
│  ○ Good          │     │
│  ○ Fair          │     │
│  ○ Poor          │     │
└────┬─────────────┘     │
     │                   │
     ▼                   │
┌──────────────────┐     │
│ 4️⃣  ASSESSMENT    │     │
│                  │     │
│  ○ Resellable    │     │
│  ○ Repairable    │     │
│  ○ Damaged       │     │
└────┬─────────────┘     │
     │                   │
     ▼                   │
┌──────────────────┐     │
│ 5️⃣  NOTES &       │     │
│     PHOTO        │     │
│                  │     │
│  Document issues │     │
│  Take photo      │     │
└────┬─────────────┘     │
     │                   │
     └───────────────────┘
              │
              ▼
        ┌──────────┐
        │All Items │
        │Complete? │
        └────┬─────┘
             │
        ┌────┴────┐
       NO        YES
        │          │
        └──────┐   │
    Inspect     │   │
    Next Item   ▼   ▼
           Proceed to
        Overall Assessment
```

---

## Step 3: Overall Assessment

```
┌─────────────────────────────────────┐
│  📋 OVERALL RETURN ASSESSMENT        │
│                                     │
│  Review all product results         │
│  Add overall notes                  │
│  Take overall photo                 │
└──────────┬──────────────────────────┘
           │
           ▼
    Proceed to Routing
```

---

## Step 4: Routing Decision (Parallel Handling)

```
┌──────────────────────────────────────────────────────────────────┐
│  🗺️  ROUTING DECISION - Items can go to different zones          │
└──────────────────────────────────────────────────────────────────┘

  Assessment Results:
  ┌─────────────┬─────────────┬─────────────┐
  │ RESELLABLE  │ REPAIRABLE  │  DAMAGED    │
  │     2       │      1      │      0      │
  └─────┬───────┴──────┬──────┴──────┬──────┘
        │              │             │
        ▼              ▼             ▼
  ┌──────────┐   ┌──────────┐  ┌──────────┐
  │  📦 BOX  │   │  🔧 BOX  │  │  🗑️ BOX  │
  │ RESTOCK  │   │ REPAIR   │  │ DISPOSAL │
  │  ZONE    │   │ STATION  │  │   AREA   │
  └──────────┘   └──────────┘  └──────────┘
       │              │             │
       │              │             ▼
       │              │        Manager
       │              │        Approval
       │              │        Required
       │              │             │
       └──────────────┴─────────────┘
                      │
                      ▼
              Select Primary Zone
              (or split if needed)
                      │
                      ▼
           ┌──────────────────┐
           │ Damaged items?   │
           └────┬─────────────┘
                │
          ┌─────┴─────┐
         YES         NO
          │           │
          ▼           ▼
     🔔 Request   Auto-approve
     Manager         │
     Approval        │
          │          │
          └──────┬───┘
                 │
                 ▼
          Approval Status
                 │
            ┌────┴────┐
        Approved   Rejected
            │          │
            ▼          ▼
        Proceed    Return to
        to Tag     Assessment
```

---

## Step 5: Physical Routing & Tagging

```
┌─────────────────────────────────────┐
│  🏷️  PHYSICAL ROUTING                │
└─────────────────────────────────────┘

  1. Generate Routing Tag
     ├─ Format: [ZONE]-[ORDER]-[TIMESTAMP]
     └─ Example: RESTOCK-RET-789-152341

  2. Print Tag
     └─ Physical label for box/items

  3. Move to Destination
     ├─ Restock Zone → Aisle A, Sections 1-5
     ├─ Repair Station → Service Area B
     └─ Disposal Area → Loading Dock C

  4. Confirm Placement
     └─ Check box to confirm items moved

┌──────────────────────────────────────────────────────────────┐
│                    PARALLEL ROUTING EXAMPLE                  │
│                                                              │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐│
│  │ Item 1: Clover │  │ Item 2: Printer│  │ Item 3: Drawer ││
│  │ Resellable     │  │ Repairable     │  │ Resellable     ││
│  │       ↓        │  │       ↓        │  │       ↓        ││
│  │   RESTOCK      │  │    REPAIR      │  │   RESTOCK      ││
│  │   Zone A-1     │  │   Service B    │  │   Zone A-2     ││
│  └────────────────┘  └────────────────┘  └────────────────┘│
└──────────────────────────────────────────────────────────────┘
```

---

## Step 6: Inventory & System Update

```
┌─────────────────────────────────────┐
│  💾 UPDATE SYSTEMS                   │
└─────────────────────────────────────┘

  Parallel System Updates:

  ┌──────────────────┐
  │ 1. INVENTORY DB  │
  │                  │
  │ ✓ Add items back │
  │ ✓ Update counts  │
  │ ✓ Set locations  │
  │ ✓ Mark condition │
  └────────┬─────────┘
           │
  ┌────────┴─────────┐
  │ 2. ERP SYNC      │
  │                  │
  │ ✓ Financial data │
  │ ✓ Stock levels   │
  │ ✓ Return cost    │
  └────────┬─────────┘
           │
  ┌────────┴─────────┐
  │ 3. ORDER STATUS  │
  │                  │
  │ ✓ Close return   │
  │ ✓ Update merchant│
  │ ✓ Generate report│
  └────────┬─────────┘
           │
           ▼
    All Systems Updated
```

---

## Step 7: Completion

```
┌─────────────────────────────────────┐
│  ✅ COMPLETION SUMMARY               │
└─────────────────────────────────────┘

  Final Report:
  ┌────────────────────────────────┐
  │ Return Order: RET-ORD-789      │
  │ Products Processed: 3          │
  │ Routing Zone: Restock          │
  │ Tag: RESTOCK-RET-789-152341    │
  │ Systems: ✓ Updated             │
  │ Status: ✓ Complete             │
  └────────────────────────────────┘

  Actions:
  ┌────────────────────────────────┐
  │ [Return to Order Management]   │
  └────────────────────────────────┘
```

---

## Decision Points Summary

### 🔍 Key Decision Points in Flow:

1. **Box Verification** (Step 1)
   - Valid → Load items
   - Invalid → Exception handling → Manager override or Reject

2. **Item Presence** (Step 2)
   - Present → Inspect
   - Missing → Mark and document

3. **Condition Assessment** (Step 2)
   - Resellable → Restock Zone
   - Repairable → Repair Station
   - Damaged → Disposal Area (requires approval)

4. **Manager Approval** (Step 4)
   - Required for: Damaged items, High-value items
   - Approved → Continue routing
   - Rejected → Return to assessment

5. **Parallel Routing** (Step 5)
   - Items can be split to different zones
   - Each item gets appropriate routing based on condition
   - Tag tracks final destination

---

## Data Flow Between Steps

```
Step 1: Box Scan
  ↓ (Return Order Data + Expected Items List)
Step 2: Item Inspection
  ↓ (Individual Item Assessments)
Step 3: Overall Assessment
  ↓ (Aggregated Results + Notes)
Step 4: Routing Decision
  ↓ (Routing Zone + Approval Status)
Step 5: Physical Routing
  ↓ (Tag Number + Placement Confirmation)
Step 6: System Update
  ↓ (Inventory Changes + ERP Sync)
Step 7: Completion
  ↓ (Final Report)
```

---

## Implementation Features

### ✨ Current Implementation Highlights:

1. **Item-by-Item Processing**
   - Each product scanned individually
   - Independent condition assessment
   - Individual routing decisions possible

2. **Parallel Handling Support**
   - Items can go to different zones
   - Mixed conditions in single return
   - Flexible routing logic

3. **Complete Data Capture**
   - Functionality tests
   - Cosmetic condition
   - Photo documentation
   - Detailed notes

4. **Approval Workflow**
   - Automatic approval triggers
   - Manager override capability
   - Role-based permissions

5. **System Integration**
   - Inventory updates
   - ERP synchronization
   - Order closure
   - Audit trail

---

## User Flow Navigation

```
Order Management Page
        │
        │ [Click "Process" button on return order]
        ▼
Return Handling Page (New dedicated page)
        │
        ├─ Step 1: Scan Box
        ├─ Step 2: Inspect Items (loop)
        ├─ Step 3: Overall Assessment
        ├─ Step 4: Routing Decision
        ├─ Step 5: Physical Routing
        ├─ Step 6: System Update
        └─ Step 7: Completion
                │
                │ [Click "Return to Order Management"]
                ▼
        Order Management Page
```

---

**Note:** This flow is implemented in `/components/pages/ReturnHandlingPage.tsx` and can be accessed by clicking the "Process" button on any in-progress return order in the Order Management page.
