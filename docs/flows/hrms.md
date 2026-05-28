# HRMS Domain Flows Documentation

## Overview

The **HRMS (Human Resource Management System)** domain provides comprehensive employee management, time tracking, leave management, and scheduling functionality for the A2Z POS Warehouse Management Application. These flows enable both employees and managers to handle HR-related tasks such as viewing employee profiles, requesting and approving leave, managing timesheets, and viewing work schedules.

## Table of Contents

1. [EmployeeOverviewFlow](#employeeoverviewflow)
2. [LeaveRequestFlow](#leaverequestflow)
3. [TimeManagementFlow](#timemanagementflow)
4. [TimesheetManagementFlow](#timesheetmanagementflow)
5. [ViewScheduleFlow](#viewscheduleflow)
6. [Domain Summary](#domain-summary)

---

## EmployeeOverviewFlow

### Purpose
Displays comprehensive employee profile information, performance metrics, leave balances, and recent HR-related activities. Provides different views based on user role - employees can view their own profile while managers can view any employee's complete information.

### Location
`src/components/flows/hrms/EmployeeOverviewFlow.tsx`

### Props
```typescript
interface EmployeeOverviewFlowProps {
  open: boolean;              // Controls dialog visibility
  onClose: () => void;        // Callback to close the dialog
  currentRole: UserRole;      // Current user's role (affects permissions)
  employeeId: string;         // ID of employee to display
}
```

### User Interactions

**All Users:**
- View employee profile information (name, position, department, contact details)
- Navigate between three tabs: Overview, Leave Balance, and Activity
- View performance metrics (attendance %, productivity %, overtime hours, rating)
- See leave balances (annual, sick, personal days)
- View recent HR activities with status badges

**Managers Only:**
- Edit Profile button - modify employee details
- View Schedule button - access employee's work schedule
- View Timesheets button - review employee's time records

### State Management

**Key State Variables:**
- `activeTab`: Controls which tab is displayed (overview | leave | activity)

**Mock Data:**
- `mockEmployee`: Contains employee profile data (name, position, department, contact info, hours)
- `mockMetrics`: Performance metrics and leave balances
- `mockMetrics.recentActivities`: Array of recent HR activities with status tracking

### Related Flows
- **Called by:** Main HRMS dashboard or employee selection interface
- **Calls to:** ViewScheduleFlow (via View Schedule button), TimesheetManagementFlow (via View Timesheets button)
- **Related to:** LeaveRequestFlow (shows leave request activities), TimeManagementFlow (shows timesheet activities)

### Key Features
- **Three-tab interface:**
  - Overview: Profile card with avatar, metrics grid (4 cards showing attendance, productivity, overtime, rating)
  - Leave Balance: Detailed breakdown of remaining leave days by type
  - Activity: Timeline of recent HR activities with status indicators
- **Status badges:** Color-coded badges for pending (warning), approved (success), rejected (destructive)
- **Role-based UI:** Different action buttons and descriptions based on user role
- **Performance visualization:** Metrics displayed with icon-enhanced cards and color coding

---

## LeaveRequestFlow

### Purpose
Manages the complete leave request lifecycle - employees can submit new leave requests and view their current leave balances, while managers can review, approve, or reject pending leave requests from their team.

### Location
`src/components/flows/hrms/LeaveRequestFlow.tsx`

### Props
```typescript
interface LeaveRequestFlowProps {
  open: boolean;              // Controls dialog visibility
  onClose: () => void;        // Callback to close the dialog
  currentRole: UserRole;      // Current user's role (affects UI layout)
}
```

### User Interactions

**Employees (fulfillment-staff, warehouse-manager):**
- View leave balance overview (annual, sick, personal days)
- Select leave type from dropdown (Annual, Sick, Personal, Emergency)
- Pick start and end dates with date inputs
- See calculated total days requested (auto-calculated)
- Enter reason for leave in textarea
- Submit leave request (validates all fields are filled)
- View list of their submitted requests with status

**Managers:**
- View team leave requests requiring approval
- See request details (employee, dates, duration, reason, balance remaining)
- Approve pending leave requests
- Reject pending leave requests

### State Management

**Key State Variables:**
- `leaveType`: Selected leave type (string)
- `startDate`: Leave start date (string)
- `endDate`: Leave end date (string)
- `reason`: Reason for leave request (string)

**Mock Data:**
- `mockLeaveRequests`: Array of leave requests with employee, dates, status
- `leaveBalances`: Current leave balances by type (annual: 18, sick: 5, personal: 3)

**Helper Functions:**
- `calculateDays()`: Computes total days between start and end dates
- `handleSubmitRequest()`: Processes new leave request submission
- `handleApproveRequest()`: Approves a pending request
- `handleRejectRequest()`: Rejects a pending request

### Related Flows
- **Called by:** Main HRMS dashboard or navigation menu
- **Calls to:** None (terminal flow)
- **Related to:** EmployeeOverviewFlow (shows leave balances), ViewScheduleFlow (impacts work schedule)

### Key Features
- **Dynamic day calculation:** Automatically calculates and displays total days when dates are selected
- **Leave balance display:** Visual cards showing remaining days by leave type
- **Conditional rendering:** Different UI for employees vs managers
- **Status tracking:** Pending, approved, rejected states with color-coded badges
- **Remaining balance indicator:** Shows days remaining after request is approved
- **Form validation:** Submit button disabled until all required fields are filled

---

## TimeManagementFlow

### Purpose
Handles timesheet correction requests where employees can request modifications to their recorded clock-in/out times, and managers can review and approve or reject these correction requests.

### Location
`src/components/flows/hrms/TimeManagementFlow.tsx`

### Props
```typescript
interface TimeManagementFlowProps {
  open: boolean;              // Controls dialog visibility
  onClose: () => void;        // Callback to close the dialog
  currentRole: UserRole;      // Current user's role (affects default view)
}
```

### User Interactions

**Employees:**
- Switch between "New Request" and "My Requests" tabs
- Select request type (Clock-in Correction, Clock-out Correction, Missing Entry, Break Time Adjustment)
- Choose the date requiring correction
- Enter current recorded time and correct time
- Provide reason for correction (required)
- Submit correction request
- View their submitted requests with status
- See rejection reasons for denied requests

**Managers:**
- View all pending timesheet correction requests
- See request details (type, date, current vs requested time, reason)
- Approve pending correction requests
- Reject pending correction requests

### State Management

**Key State Variables:**
- `activeTab`: Controls tab display ("view" | "request") - defaults based on role
- `requestType`: Type of timesheet correction (string)
- `selectedDate`: Date of the time entry to correct (string)
- `currentTime`: Currently recorded time (string)
- `requestedTime`: Corrected time being requested (string)
- `reason`: Justification for correction (string)

**Mock Data:**
- `mockTimesheetRequests`: Array of correction requests with employee, dates, times, status, and rejection reasons

### Related Flows
- **Called by:** Main HRMS dashboard or timesheet management interface
- **Calls to:** None (terminal flow)
- **Related to:** TimesheetManagementFlow (corrects entries created there), EmployeeOverviewFlow (activities appear there)

### Key Features
- **Multiple request types:** Supports various correction scenarios (clock-in, clock-out, missing entry, break adjustment)
- **Dual-tab interface for employees:** Separate tabs for creating new requests and viewing existing ones
- **Rejection feedback:** Shows manager's rejection reason when requests are denied
- **Status badges:** Visual indicators for pending, approved, and rejected states
- **Role-based default view:** Employees see request form first, managers see pending requests
- **Time input validation:** Uses HTML5 time and date inputs for accurate data entry

---

## TimesheetManagementFlow

### Purpose
Provides comprehensive weekly timesheet viewing and editing functionality. Employees can view and edit their time entries, while managers can review, approve, and make corrections to employee timesheets.

### Location
`src/components/flows/hrms/TimesheetManagementFlow.tsx`

### Props
```typescript
interface TimesheetManagementFlowProps {
  open: boolean;              // Controls dialog visibility
  onClose: () => void;        // Callback to close the dialog
  currentRole: UserRole;      // Current user's role (affects available actions)
}
```

### User Interactions

**Employees:**
- View weekly timesheet in table format
- See daily breakdown: day, date, clock-in, clock-out, break time, total hours, status
- Enter edit mode to modify time entries
- Edit clock-in/out times using time inputs
- Adjust break time (0-2 hours in 0.5 increments)
- See auto-calculated total hours per day
- View weekly total hours with target comparison
- Save changes or cancel editing
- See overtime/under-target indicators

**Managers:**
- View employee timesheets (read-only by default)
- Approve entire timesheet
- Request changes from employee
- Edit and correct timesheet entries directly

### State Management

**Key State Variables:**
- `editMode`: Boolean controlling whether timesheet is editable
- `entries`: Array of daily timesheet entries with times, breaks, totals

**Mock Data:**
- `mockTimesheetData`: Contains employee info, week starting date, and 7 days of time entries

**Helper Functions:**
- `handleTimeChange(dayIndex, field, value)`: Updates specific time entry and recalculates totals
- `handleSave()`: Persists timesheet changes and exits edit mode
- Auto-calculation: Computes total hours based on clock-in, clock-out, and break time

**Computed Values:**
- `totalWeeklyHours`: Sum of all daily hours for the week
- Overtime/under-target calculation: Compares total to 40-hour target

### Related Flows
- **Called by:** EmployeeOverviewFlow (via View Timesheets button), main HRMS dashboard
- **Calls to:** None (terminal flow)
- **Related to:** TimeManagementFlow (correction requests modify these entries)

### Key Features
- **Weekly table view:** Complete 7-day timesheet with all time data
- **Inline editing:** Time inputs appear directly in table cells when in edit mode
- **Auto-calculation:** Total hours automatically recalculated when times change
- **Weekly summary card:** Shows total hours, target comparison, and overtime status
- **Status badges:** Visual indicators for submitted, approved, pending, and off days
- **Manager actions card:** Dedicated section for manager approval/editing actions
- **Conditional editing:** Only working days can be edited, off days are read-only
- **Data validation:** Break time limited to reasonable range (0-2 hours)

---

## ViewScheduleFlow

### Purpose
Displays employee work schedules with assigned tasks, allowing workers to view their daily and future task assignments, see task details, and manage their work queue. Provides comprehensive schedule overview with task prioritization and status tracking.

### Location
`src/components/flows/hrms/ViewScheduleFlow.tsx`

### Props
```typescript
interface ViewScheduleFlowProps {
  onBack: () => void;         // Navigate back to previous view
  onClose: () => void;        // Close the schedule flow
  currentRole: UserRole;      // Current user's role
}
```

### User Interactions

**All Users:**
- Switch between "Today" and "Tomorrow" tabs
- View daily task summary (completed vs total tasks, scheduled hours)
- See individual task cards with comprehensive details
- Click task cards to view detailed information
- View task priority, status, and estimated duration
- See task location (zone) and type (picking, packing, receiving, audit)
- Click "View Details" to see expanded task information

**For Current Tasks:**
- Click "Continue" button to resume in-progress tasks

**For Upcoming Tasks:**
- Click "Start Early" button to begin tasks before scheduled time

### State Management

**Key State Variables:**
- `isLoading`: Boolean for loading state (simulated 1-second delay)
- `schedule`: Array of DaySchedule objects containing tasks
- `selectedTask`: Currently selected task for detail view (ScheduleTask | null)

**Mock Data:**
- `mockSchedule`: Array with 2 days of schedules (Today, Tomorrow)
- Each day contains: date, dayName, totalHours, completedTasks, and tasks array
- Each task includes: task number, order number, merchant, times, status, priority, items, zone, type

**Helper Functions:**
- `getStatusColor(status)`: Returns Tailwind classes for status badges
- `getPriorityColor(priority)`: Returns Tailwind classes for priority badges
- `getTypeIcon(type)`: Returns appropriate icon component for task type
- `renderTaskCard(task)`: Renders individual task card with all details
- `renderDaySchedule(daySchedule)`: Renders complete day view with summary and tasks

### Related Flows
- **Called by:** EmployeeOverviewFlow (via View Schedule button), main HRMS dashboard
- **Calls to:** Task detail view (via selectedTask state)
- **Related to:** LeaveRequestFlow (leave affects schedule), TimesheetManagementFlow (tasks affect time entries)

### Key Features
- **Tabbed interface:** Today/Tomorrow views for schedule planning
- **Day summary card:** Visual overview with completed/total tasks, hours, and statistics
- **Task status tracking:** Upcoming, current, completed, overdue states with color coding
- **Priority indicators:** Low, medium, high, urgent badges with distinct colors
- **Task type icons:** Visual indicators for picking, packing, receiving, audit tasks
- **Comprehensive task details:** Time, zone, item count, merchant info on each card
- **Action buttons:** Context-aware buttons (Continue, Start Early, View Details) based on task status
- **Loading state:** Skeleton placeholders during data fetch
- **Empty state:** Informative message when no tasks are scheduled
- **Interactive cards:** Hover effects and click handlers for better UX
- **Gradient styling:** Attractive gradient backgrounds for status emphasis
- **Responsive grid:** Task details displayed in responsive grid layout

---

## Domain Summary

### Purpose of HRMS Domain
The HRMS domain provides a comprehensive human resource management system within the warehouse application, enabling:

1. **Employee Management:** Profile viewing, performance tracking, and employee data access
2. **Leave Management:** Request submission, approval workflow, and balance tracking
3. **Time Tracking:** Timesheet entry, correction requests, and weekly hour management
4. **Schedule Management:** Task assignment viewing, workload planning, and time allocation
5. **Performance Monitoring:** Attendance, productivity, overtime, and rating metrics

### Key Domain Characteristics

**Role-Based Access:**
- **Employees (fulfillment-staff):** Can view their own data, submit requests, manage timesheets
- **Managers (warehouse-manager, admin):** Can view all employee data, approve/reject requests, edit timesheets

**Workflow Integration:**
- Flows are interconnected - leave affects schedules, schedules affect timesheets, timesheets impact performance metrics
- Activities from all flows aggregate in EmployeeOverviewFlow for comprehensive tracking

**Data Structures:**
All flows use consistent data patterns with status tracking (pending, approved, rejected, completed) and type-based categorization.

**UI Patterns:**
- Dialog-based flows with max-width and scrollable content
- Card-enhanced components for information grouping
- Badge system for status and type indicators
- Gradient buttons for primary actions
- Responsive grid layouts for metric display
- Tab-based navigation for related content

### Mock Data Architecture
Currently using client-side mock data for all flows:
- `mockEmployee`, `mockMetrics` (EmployeeOverviewFlow)
- `mockLeaveRequests`, `leaveBalances` (LeaveRequestFlow)
- `mockTimesheetRequests` (TimeManagementFlow)
- `mockTimesheetData` (TimesheetManagementFlow)
- `mockSchedule` (ViewScheduleFlow)

These will be replaced with API calls in production implementation.

### Common Components Used
- Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription
- Card, CardHeader, CardTitle, CardDescription, CardContent
- Button, Input, Label, Textarea, Select
- Badge, Tabs, Avatar, ScrollArea, Skeleton
- Lucide icons for visual enhancement

### Status Badge System
Consistent across all flows:
- **Pending:** Warning color (yellow/orange) with AlertCircle icon
- **Approved/Completed:** Success color (green) with CheckCircle icon
- **Rejected:** Destructive color (red) with XCircle icon
- **Active/Submitted:** Info colors (blue) with Clock icon

### Future Enhancements
Based on code structure, planned features include:
- Real API integration for all data operations
- Advanced filtering and search in schedule view
- Timesheet export functionality
- Leave calendar visualization
- Performance analytics dashboard
- Notification system for approvals/rejections
- Employee self-service portal expansion
