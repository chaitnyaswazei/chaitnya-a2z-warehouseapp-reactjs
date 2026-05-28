# EPIC-3: HRMS Module Improvements

**Epic ID**: EPIC-3
**Epic Name**: HRMS Module Improvements
**Module**: HRMS (Human Resource Management System)
**Priority**: HIGH
**Status**: Pending
**Estimated Hours**: 64-96 hours
**Estimated Duration**: 8-12 working days

---

## Epic Overview

This epic delivers comprehensive enhancements to the HRMS module, transforming it from a basic timesheet/schedule system into a full-featured HR management platform with real-time collaboration, advanced scheduling tools, and location-based access control. The centerpiece is a persistent chat system for leave requests, enabling Manager-Employee communication directly within the platform.

---

## Business Value

### Current Pain Points
1. **Weekend Column Issue**: Single "Weekend" column instead of separate Saturday/Sunday makes schedule management confusing
2. **No Pagination**: Long employee lists cause slow page loads and difficult navigation
3. **Static Timesheets**: Managers cannot edit employee timings directly - must reject and ask employee to resubmit
4. **Poor Leave UX**: Leave requests in accordion format, hard to scan and manage
5. **No Communication**: No way for managers/employees to discuss leave requests - must use external communication
6. **Limited Scheduling**: Can't create multi-week schedules efficiently, no bulk operations
7. **Manual Week Changes**: Changing week filter doesn't auto-update data
8. **No Geofencing**: HRMS accessible from anywhere - timesheet fraud risk
9. **No Table Headers**: Leave request table missing header row
10. **Cluttered UI**: Employee detail pages have unnecessary elements (Cancel button, Notes column, extra divs)

### Expected Benefits
1. **Accuracy**: Separate Saturday/Sunday columns eliminate weekend scheduling errors (~40% reduction)
2. **Efficiency**: Direct time editing saves managers 10-15 minutes per correction
3. **Productivity**: Multi-week scheduling with Copy operations saves 60-80% of schedule creation time
4. **Communication**: In-app chat eliminates email back-and-forth, reduces leave approval time by 30-50%
5. **Compliance**: Geofencing ensures timesheets only managed from office location
6. **Usability**: Pagination improves page load time by 70% for large employee lists
7. **Transparency**: Chat history provides audit trail for leave decisions
8. **Scalability**: Efficient scheduling tools support growing workforce

---

## User Stories Included

| Story ID | Story Name | User Type | Priority | Est. Hours | Dependencies |
|----------|------------|-----------|----------|-----------|--------------|
| DU-012 | HRMS Pagination | All User Types | MEDIUM | 3-4 | None |
| DU-013 | HRMS Table Layout Cleanup | All User Types | LOW | 2-3 | None |
| DU-014 | Change Week Auto-Update | Warehouse User | LOW | 2-3 | None |
| DU-015 | Manager Edit Timings Directly | Admin/Manager | MEDIUM | 6-8 | None |
| DU-016 | Weekend → Saturday/Sunday Columns | All User Types | MEDIUM | 3-4 | None |
| DU-017 | Employee Detail Page Improvements | Admin/Manager | LOW | 4-5 | None |
| DU-018 | Create Schedule Full Page | Admin/Manager | MEDIUM | 4-6 | None |
| DU-019 | Create Schedule Enhancements | Admin/Manager | HIGH | 16-20 | DU-018 |
| DU-020 | Leave Request Chat System | Admin/Manager | HIGH | 20-24 | None |
| DU-021 | Leaves Table Header | All User Types | LOW | 1-2 | None |
| DU-022 | HRMS Geofencing | All User Types | MEDIUM | 6-8 | None |

**Total Stories**: 11
**Total Estimated Hours**: 69-91 hours

---

## Technical Scope

### Files to be Modified
1. **src/components/pages/HRMSPage.tsx** (3,860 lines - largest component)
   - Add pagination to Timesheet and Schedule tables
   - Clean up table layouts
   - Implement Change Week auto-update
   - Remove Weekend column, add Saturday/Sunday columns
   - Add Leaves table header
   - Integrate chat system for Leave Requests
   - Update Employee detail page
   - Convert Create Schedule to full page

2. **src/App.tsx**
   - Add geofencing check for HRMS route
   - Redirect to warning page if outside office location

3. **src/utils/geofencing.ts** (existing)
   - Enhance for HRMS-specific checks
   - Add location permission handling

### New Files to be Created

1. **src/components/flows/TimeEditPopup.tsx**
   - Small popup for inline time editing
   - Time input field (editable)
   - Save/Cancel buttons
   - Validation (working hours, format)

2. **src/components/pages/CreateSchedulePage.tsx**
   - Full-page schedule creation (not modal)
   - Date Picker for multi-week selection
   - Employee list with checkboxes
   - Editable time fields (not dropdowns)
   - Saturday/Sunday separate columns
   - Action buttons: Copy for All, Clear Week, Copy Previous Week
   - Save/Cancel navigation

3. **src/components/pages/EmployeeDetailPage.tsx**
   - Full employee timesheet detail view
   - Approve button at top
   - No Cancel button
   - No Notes column
   - Clean layout without extra divs
   - Back to Timesheet navigation

4. **src/components/flows/LeaveChatComponent.tsx**
   - Accordion-style chat panel
   - Message list with timestamps
   - Sender identification (User/Manager)
   - Message input field
   - Send button
   - Chat persistence (localStorage/mock data)
   - Notification system

5. **src/components/ui/Pagination.tsx**
   - Reusable pagination component
   - Page size selector (10, 25, 50, 100)
   - Previous/Next buttons
   - Page number display
   - Jump to page input

6. **src/components/pages/GeofenceWarningPage.tsx**
   - Warning screen for HRMS outside office
   - Location permission request
   - Explanation message
   - Retry button

7. **src/types/hrms.ts** (enhancements)
   - ChatMessage type
   - LeaveRequestWithChat type
   - ScheduleWeek type
   - TimesheetEntry type with Saturday/Sunday

### Data Model Changes

#### HRMS Types
```typescript
interface TimesheetEntry {
  employeeId: string
  employeeName: string
  weekStart: Date
  weekEnd: Date
  monday: { start: string, end: string, hours: number } | null
  tuesday: { start: string, end: string, hours: number } | null
  wednesday: { start: string, end: string, hours: number } | null
  thursday: { start: string, end: string, hours: number } | null
  friday: { start: string, end: string, hours: number } | null
  saturday: { start: string, end: string, hours: number } | null // NEW
  sunday: { start: string, end: string, hours: number } | null   // NEW
  totalHours: number
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: Date
  approvedBy?: string
  approvedAt?: Date
}

interface ScheduleEntry {
  employeeId: string
  employeeName: string
  weekStart: Date
  weekEnd: Date
  monday: { start: string, end: string } | null
  tuesday: { start: string, end: string } | null
  wednesday: { start: string, end: string } | null
  thursday: { start: string, end: string } | null
  friday: { start: string, end: string } | null
  saturday: { start: string, end: string } | null // NEW
  sunday: { start: string, end: string } | null   // NEW
  createdBy: string
  createdAt: Date
}

interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  startDate: Date
  endDate: Date
  days: number
  leaveType: 'sick' | 'vacation' | 'personal' | 'other'
  reason: string
  status: 'pending' | 'accepted' | 'rejected'
  submittedOn: Date
  reviewedBy?: string
  reviewedAt?: Date
  chat: ChatMessage[] // NEW
}

interface ChatMessage {
  id: string
  leaveRequestId: string
  senderId: string
  senderName: string
  senderRole: 'user' | 'manager'
  message: string
  timestamp: Date
  read: boolean
}

interface GeofenceLocation {
  latitude: number
  longitude: number
  radius: number // meters
  name: string // e.g., "Main Warehouse Office"
}

interface GeofenceStatus {
  insideOffice: boolean
  userLocation?: {
    latitude: number
    longitude: number
  }
  distance?: number // meters from office
  lastChecked: Date
}
```

---

## User Experience Flow

### DU-012: HRMS Pagination

**Entry Point**: HRMS page → Timesheet tab OR Schedule tab

**Current Issue**: All employees load at once, slow performance with 50+ employees

**New Behavior**:
- Pagination controls below Timesheet table
- Pagination controls below Schedule table
- Default: 25 items per page
- Page size options: 10, 25, 50, 100

**Pagination UI**:
```
┌──────────────────────────────────────────────────────────┐
│  [Timesheet Table - 25 rows]                             │
└──────────────────────────────────────────────────────────┘

Showing 1-25 of 127 employees

[< Previous]  [1] [2] [3] [4] [5] ... [6]  [Next >]

Items per page: [25 ▼]  Go to page: [___] [Go]
```

**Acceptance Criteria**:
- [ ] Pagination added below Weekly Timesheet table
- [ ] Pagination added below Weekly Schedule table
- [ ] Default page size: 25
- [ ] Page size selector: 10, 25, 50, 100
- [ ] Previous/Next buttons work correctly
- [ ] Page numbers clickable
- [ ] "Go to page" input works
- [ ] Shows "Showing X-Y of Z employees"
- [ ] Works for all user types (Warehouse User, Manager, Admin)
- [ ] Current page highlighted
- [ ] Disabled states for first/last page
- [ ] Page state persists when changing weeks

---

### DU-013: HRMS Table Layout Cleanup

**Entry Point**: HRMS page → Timesheet tab, Schedule tab

**Current Issue**: Tables not in clean, properly formatted layout

**Improvements**:
- Consistent column widths
- Proper header alignment
- Row spacing and padding
- Zebra striping for readability
- Responsive sizing
- Clean borders

**Acceptance Criteria**:
- [ ] Timesheet table has clean, grid-like layout
- [ ] Schedule table has clean, grid-like layout
- [ ] Column widths consistent and appropriate
- [ ] Headers aligned with data
- [ ] Row padding: 12px vertical, 16px horizontal
- [ ] Zebra striping (alternating row colors)
- [ ] Proper borders (subtle, not heavy)
- [ ] Responsive: works on 1024px+ screens
- [ ] Font sizes consistent
- [ ] Works for all user types

---

### DU-014: Change Week Auto-Update

**Entry Point**: HRMS page → Timesheet tab OR Schedule tab → "Change Week" filter

**Current Issue**: Selecting a different week in the filter doesn't update table data automatically

**New Behavior**:
1. User clicks "Change Week" dropdown
2. Dropdown shows week ranges:
   - Week of Nov 4-10, 2025
   - Week of Nov 11-17, 2025 (current - highlighted)
   - Week of Nov 18-24, 2025
   - ... (past 4 weeks, current week, future 4 weeks)
3. User selects different week (e.g., Week of Nov 18-24)
4. **Table data immediately updates** to show timesheet/schedule for selected week
5. Pagination resets to page 1
6. Loading indicator shows briefly during data fetch

**Acceptance Criteria**:
- [ ] Change Week filter in Timesheet tab triggers auto-update
- [ ] Change Week filter in Schedule tab triggers auto-update
- [ ] Selected week displayed in filter button
- [ ] Table data updates without page reload
- [ ] Loading indicator shown during update
- [ ] Pagination resets to page 1 on week change
- [ ] Works for all user types
- [ ] Current week highlighted in dropdown
- [ ] Week format clear: "Week of MMM DD-DD, YYYY"

---

### DU-015: Manager Edit Timings Directly

**Entry Point**: HRMS page → Timesheet tab (Manager/Admin view) → Employee timesheet row

**Current Issue**: Manager must reject entire timesheet to fix one incorrect time entry

**New Behavior**: Click on time field → Inline edit popup → Update time → Save → Instant reflection

**Flow Steps**:
1. Manager views Timesheet table (pending or approved timesheets)
2. Manager notices incorrect time (e.g., Monday shows "8:00 AM - 6:00 PM" but should be "8:00 AM - 5:00 PM")
3. Manager clicks on "6:00 PM" field
4. **Small popup appears** positioned near the clicked field:
   ```
   ┌─────────────────────────────┐
   │  Edit Monday End Time    ✕  │
   ├─────────────────────────────┤
   │  Employee: John Smith       │
   │  Date: Nov 12, 2025         │
   │                             │
   │  End Time:                  │
   │  ┌─────────────┐            │
   │  │ 05:00 PM  ▼ │            │
   │  └─────────────┘            │
   │  (or type: 17:00)           │
   │                             │
   │      [Cancel]  [Save]       │
   └─────────────────────────────┘
   ```
5. Manager selects new time from time picker or types "17:00"
6. Manager clicks "Save"
7. Popup validates time (must be after start time, within 0-24 hours)
8. Time field updates immediately in table
9. Total hours recalculated automatically
10. "Last edited by [Manager Name] at [timestamp]" badge appears on row
11. Success toast: "Monday end time updated to 5:00 PM"

**Editable Fields**:
- Monday Start, Monday End
- Tuesday Start, Tuesday End
- Wednesday Start, Wednesday End
- Thursday Start, Thursday End
- Friday Start, Friday End
- Saturday Start, Saturday End (NEW)
- Sunday Start, Sunday End (NEW)

**Validation Rules**:
- End time must be after start time
- Times must be in valid format (HH:MM AM/PM or HH:MM 24-hour)
- Total hours per day: 0-24 hours
- Can't edit approved timesheets older than 30 days (configurable)

**Acceptance Criteria**:
- [ ] Manager/Admin can click on any time field in Timesheet table
- [ ] Small popup appears positioned near clicked field
- [ ] Popup shows employee name and date
- [ ] Time picker allows selection of new time
- [ ] Manual time input works (type "17:00" or "5:00 PM")
- [ ] Validation prevents invalid times (end < start)
- [ ] "Save" button updates time immediately in table
- [ ] Total hours recalculated correctly
- [ ] "Last edited by" badge shown on edited rows
- [ ] Success notification displayed
- [ ] Popup closes after save
- [ ] Cancel button discards changes
- [ ] Works for both Timesheet and Schedule tabs
- [ ] Audit log tracks edits (who, when, old value, new value)

---

### DU-016: Weekend → Saturday/Sunday Columns

**Entry Point**: HRMS page → Timesheet tab, Schedule tab

**Current Layout**:
```
| Employee | Mon | Tue | Wed | Thu | Fri | Weekend | Total | Status |
```

**New Layout**:
```
| Employee | Mon | Tue | Wed | Thu | Fri | Sat | Sun | Total | Status |
```

**Changes**:
- Remove single "Weekend" column
- Add separate "Saturday" column
- Add separate "Sunday" column
- Update data model to store Saturday/Sunday separately
- Update total hours calculation
- Update all HRMS flows (Create Schedule, Edit Timesheet, etc.)

**Data Migration**:
```typescript
// Old format
weekend: { start: "9:00 AM", end: "1:00 PM", hours: 4 }

// New format
saturday: { start: "9:00 AM", end: "1:00 PM", hours: 4 }
sunday: null
```

**Acceptance Criteria**:
- [ ] "Weekend" column removed from Timesheet table
- [ ] "Weekend" column removed from Schedule table
- [ ] "Saturday" column added to Timesheet table
- [ ] "Sunday" column added to Timesheet table
- [ ] "Saturday" column added to Schedule table
- [ ] "Sunday" column added to Schedule table
- [ ] Column order: Mon, Tue, Wed, Thu, Fri, Sat, Sun, Total, Status
- [ ] Saturday data displays correctly
- [ ] Sunday data displays correctly
- [ ] Total hours calculation includes Saturday + Sunday
- [ ] Null values handled (employee not scheduled for Sat/Sun)
- [ ] Works in all HRMS views (User, Manager, Admin)
- [ ] Create Schedule page has Sat/Sun columns
- [ ] Edit Timesheet popup has Sat/Sun fields
- [ ] Mock data updated with new structure
- [ ] All user types see new columns

---

### DU-017: Employee Detail Page Improvements

**Entry Point**: HRMS page → Timesheet tab (Manager/Admin) → Click employee name

**Current Issues**:
- Cancel button serves no purpose (confusing)
- Approve button at bottom (hard to find)
- Notes column clutters table (rarely used)
- Extra div below "Back to Timesheet" button (visual bug)
- Accordion format hard to scan

**New Layout**:
```
┌────────────────────────────────────────────────────────┐
│  [← Back to Timesheet]            [Approve Timesheet]  │  ← Approve at top
├────────────────────────────────────────────────────────┤
│  Employee: John Smith                                  │
│  Week: Nov 11-17, 2025                                 │
│  Total Hours: 42.5                                     │
│                                                        │
│  ┌──────────────────────────────────────────────────┐ │
│  │  Day  │ Start   │ End     │ Hours │ Edited By   │ │  ← No Notes column
│  ├──────────────────────────────────────────────────┤ │
│  │ Mon   │ 8:00 AM │ 5:00 PM │ 8.0   │ -           │ │
│  │ Tue   │ 8:00 AM │ 5:00 PM │ 8.0   │ -           │ │
│  │ Wed   │ 8:00 AM │ 6:00 PM │ 9.0   │ Manager A   │ │
│  │ Thu   │ 8:00 AM │ 5:00 PM │ 8.0   │ -           │ │
│  │ Fri   │ 8:00 AM │ 5:00 PM │ 8.0   │ -           │ │
│  │ Sat   │ 9:00 AM │ 12:00PM │ 3.0   │ -           │ │
│  │ Sun   │ -       │ -       │ 0.0   │ -           │ │
│  └──────────────────────────────────────────────────┘ │
│                                                        │
│  Status: Pending Approval                              │
│  Submitted: Nov 17, 2025 at 5:30 PM                    │
└────────────────────────────────────────────────────────┘
                                                          ← No extra div here
```

**Changes**:
1. Remove Cancel button (no purpose on detail page)
2. Move Approve button to top-right (next to Back button)
3. Remove Notes column from table
4. Remove extra div/section below Back button
5. Ensure proper alignment and spacing
6. Saturday/Sunday columns included

**Acceptance Criteria**:
- [ ] Clicking employee name opens detail page (not popup)
- [ ] Cancel button does NOT exist on detail page
- [ ] Approve button at top-right corner of page
- [ ] Approve button has primary styling (green/blue)
- [ ] Notes column removed from day-by-day table
- [ ] Saturday and Sunday rows included in table
- [ ] "Edited By" column shows manager name if time was edited
- [ ] No extra div/spacing below "Back to Timesheet" button
- [ ] Layout clean and well-spaced
- [ ] Back button navigates to Timesheet tab
- [ ] Approve button approves timesheet and returns to Timesheet tab
- [ ] Responsive design works on 1024px+ screens

---

### DU-018: Create Schedule Full Page

**Entry Point**: HRMS page → Schedule tab (Manager/Admin) → "Create New Schedule" button

**Current Behavior**: Button opens popup modal

**New Behavior**: Button navigates to full-page schedule creation view

**Flow Steps**:
1. Manager clicks "Create New Schedule" button in Schedule tab
2. App navigates to `/hrms/schedule/create` (new route)
3. Full-page form displays (NOT popup)
4. Page includes:
   - Header: "Create Weekly Schedule" + Back button + Save/Cancel buttons
   - Employee list with checkboxes (select multiple)
   - Week selection (Date Picker)
   - Time fields for each day (Mon-Sun, including Sat/Sun separately)
   - Action buttons: Copy for All, Clear Week, Copy Previous Week (see DU-019)
5. Manager fills schedule and clicks "Save Schedule"
6. App navigates back to Schedule tab
7. New schedules appear in Schedule table

**Page Layout**:
```
┌────────────────────────────────────────────────────────────────┐
│  [← Back]  Create Weekly Schedule      [Cancel] [Save Schedule]│
├────────────────────────────────────────────────────────────────┤
│  Week Selection: [📅 Nov 18-24, 2025 ▼]                        │
│                                                                │
│  Actions: [Copy for All] [Clear Week] [Copy Previous Week]    │  ← DU-019
│                                                                │
│  Select Employees:                                             │
│  ☑ Select All                                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │ ☑ John Smith      ☑ Jane Doe      ☑ Bob Johnson       │   │
│  │ ☑ Alice Wong      ☐ Charlie Brown ☑ Diana Prince      │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                │
│  Schedule Times:                                               │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Day │ Start Time    │ End Time      │                    │ │
│  ├──────────────────────────────────────────────────────────┤ │
│  │ Mon │ [08:00 AM ▼]  │ [05:00 PM ▼]  │                    │ │
│  │ Tue │ [        ]    │ [        ]    │  (editable fields) │ │
│  │ Wed │ [        ]    │ [        ]    │                    │ │
│  │ Thu │ [        ]    │ [        ]    │                    │ │
│  │ Fri │ [        ]    │ [        ]    │                    │ │
│  │ Sat │ [        ]    │ [        ]    │  ← NEW             │ │
│  │ Sun │ [        ]    │ [        ]    │  ← NEW             │ │
│  └──────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────┘
```

**Acceptance Criteria**:
- [ ] "Create New Schedule" navigates to full page (NOT popup)
- [ ] New route created: `/hrms/schedule/create`
- [ ] Page accessible by Manager and Admin only
- [ ] Header has Back button, Cancel button, Save Schedule button
- [ ] Week selection uses Date Picker component
- [ ] Employee list shows all employees with checkboxes
- [ ] "Select All" checkbox toggles all employees
- [ ] Time fields are editable text inputs (NOT dropdowns)
- [ ] Monday through Sunday fields present (7 rows)
- [ ] Saturday and Sunday separate from "Weekend"
- [ ] Save Schedule creates schedule for all selected employees
- [ ] Cancel button returns to Schedule tab without saving
- [ ] Back button returns to Schedule tab without saving
- [ ] Validation prevents empty schedules
- [ ] Success notification after save

---

### DU-019: Create Schedule Enhancements

**Entry Point**: Create Schedule page → Action buttons

**Enhancements**:
1. **Date Picker for Multiple Weeks**
2. **Editable Time Fields** (not dropdowns)
3. **Employee Checkboxes**
4. **Copy for All Button**
5. **Clear Week Button**
6. **Copy Previous Week Button**

**Enhancement 1: Date Picker for Multiple Weeks**

**Flow**:
1. Manager clicks Date Picker
2. Calendar popup shows with week view
3. Manager can select start week
4. Manager enters number of weeks (1-n, no maximum)
5. Warning if less than 1 week: "Please create schedules for at least 1-3 weeks in advance"
6. Warning if less than 3 weeks: "Recommended: Maintain 1-3 weeks of schedules prepared at all times"
7. Manager confirms selection
8. Schedule creation applies to selected weeks

**UI**:
```
Week Selection:
┌───────────────────────────────────────┐
│  Start Week: [📅 Nov 18, 2025  ▼]    │
│  Number of Weeks: [3        ] weeks   │
│  End Week: Dec 9, 2025                │
│                                       │
│  ⚠ Tip: Maintain 1-3 weeks of         │
│     schedules prepared at all times   │
└───────────────────────────────────────┘
```

**Acceptance Criteria**:
- [ ] Date Picker allows week selection
- [ ] "Number of Weeks" input field (min: 1, no max)
- [ ] End week calculated and displayed automatically
- [ ] Warning shown if < 1 week selected
- [ ] Notification if < 3 weeks: "Recommended to prepare 1-3 weeks"
- [ ] Schedule creation works for multiple weeks
- [ ] Same time applied to all selected weeks

---

**Enhancement 2: Editable Time Fields**

**Current**: Dropdown time selectors (slow, limited options)
**New**: Editable text input fields (fast, any time)

**Flow**:
1. Manager clicks on Start Time field for Monday
2. Can either:
   - Type directly: "0830" or "8:30 AM" or "08:30"
   - Click to open time picker dropdown
3. System normalizes input to "8:30 AM" format
4. Same for all day/time fields

**Acceptance Criteria**:
- [ ] All time fields are text inputs (NOT dropdown-only)
- [ ] Manager can type time directly
- [ ] Multiple formats accepted: "0830", "8:30 AM", "08:30", "8:30am"
- [ ] System normalizes to "HH:MM AM/PM" format
- [ ] Time picker dropdown still available (click icon)
- [ ] Invalid times show error message
- [ ] Tab navigation works between fields

---

**Enhancement 3: Employee Checkboxes**

**Current**: Possibly no bulk selection
**New**: Checkbox in front of each employee name

**Acceptance Criteria**:
- [ ] Checkbox before each employee name
- [ ] "Select All" checkbox at top
- [ ] "Select All" toggles all employee checkboxes
- [ ] Individual checkbox selection works
- [ ] Selected employee count displayed: "12 employees selected"
- [ ] Only selected employees get schedule created
- [ ] Visual indication of selected employees (highlight/background color)

---

**Enhancement 4: Copy for All Button**

**Purpose**: Manager sets Monday times, clicks "Copy for All" → applies Mon times to Tue-Sun

**Flow**:
1. Manager enters Monday Start Time: 8:00 AM
2. Manager enters Monday End Time: 5:00 PM
3. Manager selects employees using checkboxes (e.g., 5 employees selected)
4. Manager clicks "Copy for All" button
5. System confirms: "Apply Monday schedule (8:00 AM - 5:00 PM) to all days (Tue-Sun) for 5 selected employees?"
6. Manager clicks "Confirm"
7. Tuesday through Sunday fields auto-fill with "8:00 AM - 5:00 PM"
8. Manager can then edit individual days if needed (e.g., change Saturday to 9:00 AM - 1:00 PM)

**Acceptance Criteria**:
- [ ] "Copy for All" button at top of form
- [ ] Button disabled if Monday times empty
- [ ] Button disabled if no employees selected
- [ ] Confirmation popup shows Mon times and employee count
- [ ] Clicking Confirm fills Tue-Sun with Monday times
- [ ] Individual day fields remain editable after copy
- [ ] Works for all selected employees
- [ ] Undo option available (Clear Week button)

---

**Enhancement 5: Clear Week Button**

**Purpose**: Remove all time entries for selected employees

**Flow**:
1. Manager has filled some time fields
2. Manager realizes mistake or wants to start over
3. Manager selects employees using checkboxes
4. Manager clicks "Clear Week" button
5. System confirms: "Clear all schedule times for 3 selected employees?"
6. Manager clicks "Confirm"
7. All time fields (Mon-Sun) cleared for selected employees
8. Unselected employees unaffected

**Acceptance Criteria**:
- [ ] "Clear Week" button at top of form
- [ ] Button disabled if no employees selected
- [ ] Confirmation popup shows employee count
- [ ] Clicking Confirm clears all Mon-Sun times for selected employees
- [ ] Unselected employees' times unchanged
- [ ] Can use after "Copy for All" to undo

---

**Enhancement 6: Copy Previous Week Button**

**Purpose**: Auto-fill schedule using previous week's data for continuity

**Flow**:
1. Manager creating schedule for "Week of Nov 18-24"
2. Manager selects employees using checkboxes (e.g., 8 employees)
3. Manager clicks "Copy Previous Week" button
4. System fetches schedules for "Week of Nov 11-17" for selected employees
5. System confirms: "Copy schedules from Nov 11-17 to Nov 18-24 for 8 selected employees?"
6. Manager clicks "Confirm"
7. All time fields auto-fill with previous week's schedule:
   - If employee worked Mon 8-5 last week → fills Mon 8-5 this week
   - If employee had no Saturday last week → leaves Saturday empty
8. Manager can edit any fields as needed

**Edge Cases**:
- If previous week schedule doesn't exist → show error: "No schedules found for week of Nov 11-17 for these employees"
- If some employees have previous week, others don't → copy for those who have it, leave blank for others

**Acceptance Criteria**:
- [ ] "Copy Previous Week" button at top of form
- [ ] Button disabled if no employees selected
- [ ] System fetches previous week's schedules correctly
- [ ] Confirmation popup shows date ranges and employee count
- [ ] Clicking Confirm auto-fills all fields with previous week data
- [ ] Works for all 7 days (Mon-Sun)
- [ ] Employee-specific schedules copied (not same for all)
- [ ] Error message if previous week not found
- [ ] Partial copy works (some employees have previous week, others don't)
- [ ] Fields remain editable after copy

---

**Epic-Level Acceptance Criteria for DU-019**:
- [ ] Date Picker allows multi-week selection (1-n weeks)
- [ ] Warnings shown for < 3 weeks recommendation
- [ ] All time fields editable (type directly)
- [ ] Checkboxes for all employees + Select All
- [ ] "Copy for All" applies Monday → all days for selected employees
- [ ] "Clear Week" clears all times for selected employees
- [ ] "Copy Previous Week" auto-fills from previous week schedules
- [ ] All 3 buttons work correctly with employee selection
- [ ] Confirmation popups for all bulk actions
- [ ] Individual edits possible after bulk operations
- [ ] Saturday and Sunday included in all operations

---

### DU-020: Leave Request Chat System

**Entry Point**: HRMS page → Leave Requests tab (Manager/Admin view)

**Current State**:
- Leave requests in accordion format
- Accept/Reject buttons only
- No communication between manager and employee
- Manager must email/call employee for clarification

**New Feature**: Persistent chat system with message icon, accordion panel, status-based visibility

**Architecture**:
```
LeaveRequest {
  id, employeeId, startDate, endDate, reason, status,
  chat: ChatMessage[]  ← NEW
}

ChatMessage {
  id, leaveRequestId, senderId, senderRole, message, timestamp, read
}
```

**UI Layout**:
```
┌────────────────────────────────────────────────────────────────────┐
│  Leave Requests                                                    │
├────────────────────────────────────────────────────────────────────┤
│  Employee     │ Days │ Status  │ Submitted  │ Actions              │
│  ──────────────────────────────────────────────────────────────────│
│  John Smith   │ 3    │ Pending │ Nov 10     │ ✓ ✗ 💬 (3 new)      │  ← Pending
│  ▼ Chat with John Smith                                           │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │  John: I need leave for family emergency (Nov 10, 2:30 PM)   │ │
│  │  Manager: Is it urgent? Can it wait till next week? (3:15PM) │ │
│  │  John: Yes, urgent. Need to travel. (3:20 PM)                │ │
│  │                                                               │ │
│  │  [Type message...                               ] [Send]     │ │
│  └──────────────────────────────────────────────────────────────┘ │
│  ──────────────────────────────────────────────────────────────────│
│  Jane Doe     │ 5    │ Accepted│ Nov 5      │ 💬                  │  ← Accepted
│  ──────────────────────────────────────────────────────────────────│
│  Bob Johnson  │ 2    │ Rejected│ Nov 3      │ 💬                  │  ← Rejected
└────────────────────────────────────────────────────────────────────┘
```

**Button Visibility by Status**:

| Status   | Accept | Reject | Message Icon | Chat Panel |
|----------|--------|--------|--------------|------------|
| Pending  | ✓      | ✓      | 💬 (+ count) | Editable   |
| Accepted | ✗      | ✗      | 💬           | Read-only  |
| Rejected | ✗      | ✗      | 💬           | Read-only  |

**Flow Steps**:

**Scenario 1: Manager Chatting Before Decision (Pending Leave)**

1. Manager sees leave request from John Smith (Status: Pending)
2. Leave row shows: Accept ✓ | Reject ✗ | Message 💬 (with badge "3" indicating 3 unread messages)
3. Manager clicks Message icon 💬
4. Accordion expands below that leave row showing chat panel
5. Chat panel displays message history:
   - John Smith: "I need leave for a family emergency" (Nov 10, 2:30 PM)
   - Manager A: "Is it urgent? Can it wait till next week?" (Nov 10, 3:15 PM)
   - John Smith: "Yes, it's urgent. I need to travel today." (Nov 10, 3:20 PM)
6. Manager types new message: "Understood. Approved for 3 days."
7. Manager clicks Send button
8. Message appears in chat with timestamp and "Manager" label
9. John Smith (if logged in) sees notification: "New message on your leave request"
10. Manager clicks Accept ✓ button
11. Leave status → Accepted
12. Chat panel becomes read-only (still viewable for history)

**Scenario 2: Viewing Chat History (Accepted Leave)**

1. Manager clicks on Accepted leave request row
2. Only Message icon 💬 visible (no Accept/Reject buttons)
3. Manager clicks Message icon
4. Accordion expands showing full chat history (read-only)
5. Message input disabled: "This leave request has been accepted. Chat is read-only."
6. Manager can review conversation for reference

**Scenario 3: Viewing Chat History (Rejected Leave)**

1. Manager clicks on Rejected leave request row
2. Only Message icon 💬 visible (no Accept/Reject buttons)
3. Manager clicks Message icon
4. Accordion expands showing full chat history (read-only)
5. Shows rejection reason and previous conversation
6. Read-only mode

**Chat Features**:
- **Timestamps**: Every message shows "Nov 10, 3:15 PM"
- **Sender Labels**: "John Smith" vs "Manager A" (shows manager name)
- **Unread Badges**: Message icon shows count of unread messages: 💬 (3)
- **Notifications**: User receives in-app notification when manager sends message
- **Persistence**: Chat stored in mock data (localStorage or mock API)
- **Audit Trail**: All messages logged for compliance
- **Character Limit**: 500 characters per message
- **Auto-scroll**: Chat panel scrolls to latest message

**Data Storage**:
```typescript
// localStorage or mock data
leaveRequests: [
  {
    id: "LR-001",
    employeeId: "EMP-123",
    employeeName: "John Smith",
    startDate: "2025-11-15",
    endDate: "2025-11-17",
    days: 3,
    reason: "Family emergency",
    status: "pending",
    submittedOn: "2025-11-10T14:30:00Z",
    chat: [
      {
        id: "MSG-001",
        leaveRequestId: "LR-001",
        senderId: "EMP-123",
        senderName: "John Smith",
        senderRole: "user",
        message: "I need leave for a family emergency",
        timestamp: "2025-11-10T14:30:00Z",
        read: true
      },
      {
        id: "MSG-002",
        leaveRequestId: "LR-001",
        senderId: "MGR-456",
        senderName: "Manager A",
        senderRole: "manager",
        message: "Is it urgent? Can it wait till next week?",
        timestamp: "2025-11-10T15:15:00Z",
        read: true
      },
      // ... more messages
    ]
  }
]
```

**Acceptance Criteria**:
- [ ] Message icon 💬 added beside each leave request in table
- [ ] **Pending Leaves**: Accept ✓, Reject ✗, Message 💬 all visible
- [ ] **Accepted Leaves**: Only Message 💬 visible
- [ ] **Rejected Leaves**: Only Message 💬 visible
- [ ] Clicking Message icon expands accordion chat panel below that row
- [ ] Chat panel displays message history with timestamps
- [ ] Messages show sender name and role (User or Manager)
- [ ] Message input field at bottom of chat panel
- [ ] Send button sends message and adds to chat
- [ ] Messages persist (localStorage or mock data)
- [ ] Unread message count badge shown on Message icon: 💬 (3)
- [ ] Badge updates when new messages received
- [ ] Badge clears when chat panel opened (marks as read)
- [ ] **Pending status**: Chat panel editable (can send messages)
- [ ] **Accepted/Rejected status**: Chat panel read-only
- [ ] Read-only message shown: "This leave request has been [accepted/rejected]. Chat is read-only."
- [ ] Notifications sent to user when manager sends message
- [ ] Character limit: 500 characters per message
- [ ] Empty message cannot be sent
- [ ] Chat auto-scrolls to latest message on open
- [ ] Multiple leave requests can have chats open simultaneously
- [ ] Clicking outside accordion or Message icon again collapses chat panel
- [ ] Works for Manager and Admin user types
- [ ] User (employee) can also see and respond to chat on their leave requests

---

### DU-021: Leaves Table Header

**Entry Point**: HRMS page → Leave Requests tab

**Current Issue**: No header row above leave information, just list of accordion items

**New Behavior**: Proper table with header row

**Current Layout**:
```
[Leave request accordion 1]
[Leave request accordion 2]
[Leave request accordion 3]
```

**New Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│  Employee Name    │ Days │ Status   │ Submitted On │ Actions   │  ← NEW HEADER
├─────────────────────────────────────────────────────────────────┤
│  John Smith       │ 3    │ Pending  │ Nov 10, 2025 │ ✓ ✗ 💬    │
│  Jane Doe         │ 5    │ Accepted │ Nov 5, 2025  │ 💬        │
│  Bob Johnson      │ 2    │ Rejected │ Nov 3, 2025  │ 💬        │
└─────────────────────────────────────────────────────────────────┘
```

**Header Columns**:
1. **Employee Name** (left-aligned)
2. **Days** (center-aligned)
3. **Status** (center-aligned, with badge styling)
4. **Submitted On** (left-aligned, date format)
5. **Actions** (center-aligned, buttons/icons)

**Acceptance Criteria**:
- [ ] Header row added above leave request list
- [ ] 5 columns: Employee Name, Days, Status, Submitted On, Actions
- [ ] Header text: bold, slightly larger font
- [ ] Header background: subtle color (light gray or theme color)
- [ ] Column alignment matches data alignment
- [ ] Header sticky on scroll (if table scrollable)
- [ ] Works for all user types
- [ ] Responsive design maintained

---

### DU-022: HRMS Geofencing

**Entry Point**: App → HRMS module route

**Business Requirement**: HRMS module only accessible when user is physically inside the office. Other modules (Order Management, Inventory) accessible from anywhere.

**Implementation**: Browser geolocation API + office location boundaries

**Geofence Configuration**:
```typescript
const OFFICE_LOCATION: GeofenceLocation = {
  latitude: 37.7749,      // San Francisco example
  longitude: -122.4194,
  radius: 100,            // 100 meters
  name: "Main Warehouse Office"
}
```

**Flow Steps**:

**Scenario 1: User Inside Office**
1. User clicks on HRMS module in navigation
2. App requests browser geolocation permission (if not already granted)
3. User grants permission
4. App gets user location: { lat: 37.7750, lng: -122.4195 }
5. App calculates distance to office: 15 meters
6. Distance < 100 meters → **Inside office**
7. HRMS page loads normally
8. User can manage timesheets, schedules, leave requests

**Scenario 2: User Outside Office**
1. User clicks on HRMS module in navigation
2. App requests geolocation permission
3. User grants permission
4. App gets user location: { lat: 37.8000, lng: -122.5000 }
5. App calculates distance to office: 3,500 meters
6. Distance > 100 meters → **Outside office**
7. App redirects to `/hrms/geofence-warning` page
8. Warning page displays:
   ```
   ┌───────────────────────────────────────────────┐
   │          🔒 Location Restricted               │
   ├───────────────────────────────────────────────┤
   │  The HRMS module is only accessible when      │
   │  you are inside the office location.          │
   │                                               │
   │  Your current location: 3.5 km from office    │
   │  Required: Within 100 meters of office        │
   │                                               │
   │  You have read-only access to your schedule   │
   │  and leave requests from this location.       │
   │                                               │
   │  To manage timesheets, please access from     │
   │  inside the office.                           │
   │                                               │
   │  Office Location: Main Warehouse Office       │
   │  Address: 123 Main St, San Francisco, CA      │
   │                                               │
   │        [View My Schedule] [Go Back]           │
   └───────────────────────────────────────────────┘
   ```

**Scenario 3: User Denies Location Permission**
1. User clicks on HRMS module
2. App requests geolocation permission
3. User clicks "Block" or "Deny"
4. App shows permission required message:
   ```
   ┌───────────────────────────────────────────────┐
   │      📍 Location Permission Required          │
   ├───────────────────────────────────────────────┤
   │  The HRMS module requires location access to  │
   │  verify you are inside the office.            │
   │                                               │
   │  Please enable location permissions in your   │
   │  browser settings.                            │
   │                                               │
   │  Chrome: Settings → Privacy → Site Settings   │
   │          → Location → Allow                   │
   │                                               │
   │  [Enable Location] [Go Back]                  │
   └───────────────────────────────────────────────┘
   ```

**Scenario 4: Warehouse User Role - Read-Only Access Outside Office**
1. Warehouse User outside office tries to access HRMS
2. Geofencing blocks full access
3. User can view (read-only):
   - Their own schedule
   - Their own submitted timesheets
   - Their own leave requests
4. User CANNOT:
   - Submit new timesheets
   - Edit timesheets
   - Create leave requests
   - Approve/reject (managers only anyway)
5. All edit buttons disabled with tooltip: "Available only from office location"

**Other Modules - Accessible Anywhere**:
- ✅ Order Management
- ✅ Inventory
- ✅ Dashboard
- ✅ Settings
- ✅ Reports
- ❌ HRMS (office only)

**Technical Implementation**:
```typescript
// src/utils/geofencing.ts
export async function checkGeofence(): Promise<GeofenceStatus> {
  try {
    const position = await getCurrentPosition()
    const userLat = position.coords.latitude
    const userLng = position.coords.longitude

    const distance = calculateDistance(
      userLat, userLng,
      OFFICE_LOCATION.latitude, OFFICE_LOCATION.longitude
    )

    return {
      insideOffice: distance <= OFFICE_LOCATION.radius,
      userLocation: { latitude: userLat, longitude: userLng },
      distance: distance,
      lastChecked: new Date()
    }
  } catch (error) {
    // Permission denied or geolocation unavailable
    throw new GeofenceError("Location permission required")
  }
}

function calculateDistance(lat1, lng1, lat2, lng2): number {
  // Haversine formula for distance between two coordinates
  // Returns distance in meters
}

// src/App.tsx
const HRMSRoute = () => {
  const [geofenceStatus, setGeofenceStatus] = useState<GeofenceStatus | null>(null)

  useEffect(() => {
    checkGeofence()
      .then(status => setGeofenceStatus(status))
      .catch(error => {
        // Show permission required page
      })
  }, [])

  if (!geofenceStatus?.insideOffice) {
    return <GeofenceWarningPage />
  }

  return <HRMSPage />
}
```

**Acceptance Criteria**:
- [ ] Browser geolocation permission requested on HRMS access
- [ ] User location calculated correctly
- [ ] Distance to office calculated using Haversine formula
- [ ] If inside 100m radius → HRMS loads normally
- [ ] If outside 100m radius → Redirect to geofence warning page
- [ ] Warning page shows distance from office
- [ ] Warning page explains read-only access for Warehouse User
- [ ] "View My Schedule" button shows read-only schedule (Warehouse User)
- [ ] "Go Back" button returns to previous page
- [ ] Permission denied → Show permission required page with instructions
- [ ] "Enable Location" button triggers permission request again
- [ ] Other modules (Order Management, Inventory) unaffected by geofencing
- [ ] Geofence check runs every time HRMS accessed (not cached indefinitely)
- [ ] Geofence status cached for 5 minutes (avoid repeated permission requests)
- [ ] If user moves from inside → outside office while using HRMS → show warning banner
- [ ] Warning banner: "You've left the office area. Some features are now read-only."
- [ ] Manager/Admin see same geofencing rules
- [ ] Configurable office location (can be updated in settings)
- [ ] Works on desktop and mobile browsers
- [ ] Falls back gracefully if geolocation API unavailable

---

## Implementation Strategy

### Phase 1: Foundation (10-12 hours)
**Tasks**: DU-012, DU-013, DU-014, DU-016, DU-021
**Goal**: Clean up existing UI, fix layouts, add basic features

1. Implement pagination component (DU-012)
2. Clean up table layouts (DU-013)
3. Implement Change Week auto-update (DU-014)
4. Remove Weekend, add Saturday/Sunday columns (DU-016)
5. Add Leaves table header (DU-021)

**Deliverables**:
- [ ] Pagination working on Timesheet/Schedule tables
- [ ] Tables clean and properly formatted
- [ ] Change Week filter updates data automatically
- [ ] Saturday/Sunday separate columns
- [ ] Leaves table has header row

---

### Phase 2: Manager Tools (14-18 hours)
**Tasks**: DU-015, DU-017, DU-018
**Goal**: Empower managers with direct edit capabilities and better views

1. Build TimeEditPopup component (DU-015)
2. Create EmployeeDetailPage (DU-017)
3. Create CreateSchedulePage full-page view (DU-018)

**Deliverables**:
- [ ] Managers can edit timesheet times directly
- [ ] Employee detail page improved (no Cancel, Approve at top, etc.)
- [ ] Create Schedule opens as full page (not modal)

---

### Phase 3: Advanced Scheduling (16-20 hours)
**Task**: DU-019
**Goal**: Multi-week scheduling with bulk operations

1. Implement Date Picker for multiple weeks
2. Convert time dropdowns to editable fields
3. Add employee checkboxes with Select All
4. Build "Copy for All" functionality
5. Build "Clear Week" functionality
6. Build "Copy Previous Week" functionality

**Deliverables**:
- [ ] Multi-week schedule creation works
- [ ] All 3 bulk operation buttons functional
- [ ] Editable time fields work
- [ ] Employee selection works

---

### Phase 4: Chat System (20-24 hours)
**Task**: DU-020
**Goal**: Persistent chat for leave requests

1. Design ChatMessage data model
2. Build LeaveChatComponent:
   - Accordion panel
   - Message list
   - Message input
   - Send functionality
3. Implement chat persistence (localStorage)
4. Add unread message badges
5. Implement status-based button visibility
6. Add notifications
7. Test read-only mode for Accepted/Rejected leaves

**Deliverables**:
- [ ] Message icon appears on all leave requests
- [ ] Chat panel expands/collapses correctly
- [ ] Messages persist across sessions
- [ ] Unread badges work
- [ ] Notifications sent
- [ ] Read-only mode for Accepted/Rejected leaves

---

### Phase 5: Geofencing (6-8 hours)
**Task**: DU-022
**Goal**: Location-based HRMS access control

1. Enhance geofencing utils
2. Add geolocation permission handling
3. Build GeofenceWarningPage
4. Implement distance calculation
5. Add route protection for HRMS
6. Test inside/outside office scenarios
7. Add read-only mode for Warehouse User outside office

**Deliverables**:
- [ ] Geofencing blocks HRMS outside office
- [ ] Warning page shows distance
- [ ] Permission handling works
- [ ] Read-only access for Warehouse User outside office
- [ ] Other modules unaffected

---

### Phase 6: Testing & Polish (8-12 hours)
**Goal**: Comprehensive testing, bug fixes, UX refinement

1. Unit tests for all new components
2. Integration tests for chat, scheduling, geofencing
3. Playwright MCP UI validation
4. Bug fixes
5. Performance optimization (pagination, chat)
6. Documentation

**Deliverables**:
- [ ] All user stories pass acceptance criteria
- [ ] Zero console errors
- [ ] Playwright tests passing
- [ ] Performance benchmarks met
- [ ] Documentation complete

---

## Testing Strategy

### Unit Tests
- [ ] Pagination component (page changes, size selector)
- [ ] TimeEditPopup validation
- [ ] Chat message send/receive
- [ ] Geofencing distance calculation
- [ ] Copy for All logic
- [ ] Clear Week logic
- [ ] Copy Previous Week data fetch

### Integration Tests
- [ ] Timesheet table → Edit time → Save → Reflects in table
- [ ] Create Schedule → Multi-week → Save → Appears in Schedule table
- [ ] Leave request → Chat → Send message → Notification
- [ ] HRMS access → Geofence check → Block if outside
- [ ] Change Week → Data refresh → Pagination reset

### UI/UX Tests (Playwright MCP)
- [ ] Navigate to HRMS page
- [ ] Verify pagination controls exist
- [ ] Click page 2, verify data changes
- [ ] Click time field, verify popup opens
- [ ] Edit time, save, verify table updates
- [ ] Navigate to Create Schedule, verify full page (not modal)
- [ ] Select multiple weeks, verify end date calculation
- [ ] Click "Copy for All", verify confirmation, verify fields filled
- [ ] Click Message icon on leave, verify chat panel opens
- [ ] Send chat message, verify appears in panel
- [ ] Deny location permission, verify warning page shown

### Edge Cases
- [ ] Pagination with 0 employees
- [ ] Edit time with invalid format
- [ ] Chat with 500+ character message
- [ ] Geofencing near boundary (99m, 101m from office)
- [ ] Copy Previous Week with no previous data
- [ ] Multi-week schedule with 52 weeks
- [ ] Leave chat with simultaneous messages (race condition)
- [ ] Geofence permission revoked mid-session

---

## Success Metrics

### Quantitative
- [ ] 100% of acceptance criteria met for all 11 user stories
- [ ] Zero console errors
- [ ] Page load time < 3 seconds with pagination
- [ ] Chat message delivery < 500ms
- [ ] Geofence check < 1 second
- [ ] All Playwright UI tests passing
- [ ] Code coverage > 80%

### Qualitative
- [ ] UI clean and professional (UX Expert review)
- [ ] Chat interface intuitive
- [ ] Bulk operations save significant time (user feedback)
- [ ] Geofencing clear and non-intrusive
- [ ] Error messages helpful

---

## Risks and Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Chat data loss | High | Low | Implement localStorage backup + export feature |
| Geofencing inaccurate (GPS drift) | Medium | Medium | Use larger radius (100m), allow manual override for edge cases |
| Browser location permission blocked | High | Medium | Provide clear instructions, fallback to manual location entry |
| Copy Previous Week performance issues | Medium | Low | Optimize data fetching, add loading indicators |
| Multi-week schedule creation timeout | Medium | Low | Implement batch creation, progress indicators |
| Chat notifications overwhelming | Low | Low | Add notification preferences, mute option |

---

## Dependencies

### External
- Browser Geolocation API
- Date/time picker library (react-datepicker or similar)
- Notification library (for chat alerts)

### Internal
- Mock data expansion for chat persistence
- User management system for sender identification
- Notification system integration

---

## Acceptance Criteria (Epic Level)

- [ ] All 11 user stories completed and tested
- [ ] Pagination improves performance for large datasets
- [ ] Saturday/Sunday separate columns throughout HRMS
- [ ] Managers can edit timesheet times directly
- [ ] Multi-week scheduling with bulk operations works
- [ ] Chat system enables Manager-Employee communication on leave requests
- [ ] Geofencing restricts HRMS access to office location
- [ ] All flows tested via Playwright MCP
- [ ] Zero console errors
- [ ] Code reviewed and approved
- [ ] Documentation complete

---

## Related Epics
- **EPIC-4**: Global UI Standardization (fixed modal headers)
- **EPIC-1**: Order Management (chat pattern may be reused)

---

**Epic Owner**: Dev Agent
**Reviewers**: Architect Agent, UX Expert Agent, QA Agent
**Last Updated**: 2025-11-14
**Next Review**: After Phase 3 completion
