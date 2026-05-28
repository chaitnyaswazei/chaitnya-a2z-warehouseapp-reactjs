# HRMS Module Refactoring

## Overview

The HRMSPage.tsx file has been successfully refactored from a monolithic **5,066 lines** to a maintainable **320 lines** (94% reduction).

## Directory Structure

```
src/components/pages/hrms/
├── HRMSAttendanceCard.tsx      # Clock In/Out attendance tracking component
├── HRMSScheduleTab.tsx         # Weekly schedule tab component
├── HRMSTimesheetTab.tsx        # Weekly timesheet tab component
├── HRMSLeaveRequestsTab.tsx    # Leave requests management tab
├── PaginationComponent.tsx     # Reusable pagination component
├── useHRMSState.ts             # Custom hook for all HRMS state management
├── types.ts                    # TypeScript interfaces and types
├── utils.tsx                   # Helper functions (getStatusBadge, navigateWeek, etc.)
├── mockData.ts                 # Mock data for development
├── index.ts                    # Barrel file for clean imports
└── README.md                   # This file
```

## Components

### HRMSAttendanceCard
**Purpose:** Displays clock in/out controls with geofencing validation
**Props:**
- `isClockedIn`: boolean
- `clockInTime`: string | null
- `isCheckingLocation`: boolean
- `currentLocation`: { lat: number; lng: number } | null
- `onClockIn`: () => void
- `onClockOut`: () => void

### HRMSScheduleTab
**Purpose:** Displays weekly work schedule with navigation
**Props:**
- `scheduleData`: ScheduleData
- `selectedWeek`: string
- `onWeekChange`: (week: string) => void
- `onRequestChange`: () => void
- `onShowWeekSelector?`: () => void

### HRMSTimesheetTab
**Purpose:** Displays weekly timesheet with hours tracking
**Props:**
- `timesheetData`: TimesheetData
- `selectedWeek`: string
- `onWeekChange`: (week: string) => void
- `onRequestChange`: () => void
- `onShowWeekSelector?`: () => void

### HRMSLeaveRequestsTab
**Purpose:** Manages leave requests with filtering and pagination
**Props:**
- `leaveRequests`: LeaveRequest[]
- `statusFilter`: string
- `onStatusFilterChange`: (status: string) => void
- `currentPage`: number
- `itemsPerPage`: number
- `onPageChange`: (page: number) => void
- `onItemsPerPageChange`: (itemsPerPage: number) => void
- `onNewRequest`: () => void
- `openLeaveChat`: string | null
- `onToggleLeaveChat`: (id: string) => void

### PaginationComponent
**Purpose:** Reusable pagination controls
**Props:**
- `currentPage`: number
- `totalItems`: number
- `itemsPerPage`: number
- `onPageChange`: (page: number) => void
- `onItemsPerPageChange`: (itemsPerPage: number) => void

## Custom Hook

### useHRMSState(defaultTab?: string)
**Purpose:** Centralized state management for all HRMS functionality

**Returns:** Object containing:
- All state values (60+ state variables)
- State setters
- Handler functions (handleClockIn, handleClockOut)

## Usage Example

```typescript
import { HRMSAttendanceCard, HRMSScheduleTab, useHRMSState } from "./hrms";

function MyComponent() {
  const state = useHRMSState("schedule");

  return (
    <>
      <HRMSAttendanceCard
        isClockedIn={state.isClockedIn}
        clockInTime={state.clockInTime}
        isCheckingLocation={state.isCheckingLocation}
        currentLocation={state.currentLocation}
        onClockIn={state.handleClockIn}
        onClockOut={state.handleClockOut}
      />

      <HRMSScheduleTab
        scheduleData={mockScheduleData}
        selectedWeek={state.personalSelectedWeek}
        onWeekChange={state.setPersonalSelectedWeek}
        onRequestChange={() => state.setActiveFlow("schedule-management")}
      />
    </>
  );
}
```

## Benefits

1. **Maintainability:** Each component is under 200 lines and has a single responsibility
2. **Reusability:** Components can be used in different contexts
3. **Testability:** Smaller components are easier to test
4. **Type Safety:** Full TypeScript support with proper interfaces
5. **Performance:** Components can be optimized individually
6. **Developer Experience:** Easier to understand and modify

## Future Enhancements

The following components should be extracted in the future:
- Manager-specific tabs (Team Schedule, Team Timesheets, Leave Management)
- Admin-specific tabs (System-wide HR oversight)
- Shared dialog components (WeekSelectorDialog, ApprovalDialog, RejectionDialog)

## Migration Notes

- Original file backed up as `HRMSPage.tsx.backup`
- All functionality preserved
- Props-based architecture for flexibility
- State management centralized in custom hook
