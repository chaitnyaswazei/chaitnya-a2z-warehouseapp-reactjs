/**
 * Hooks Index
 * Re-exports all custom hooks for centralized imports.
 *
 * Generic fetch/mutation hooks (`useApiData`, `useApiMutation`,
 * `useDataFetch`, `useAsyncOperation`) were removed in the Redux migration —
 * new container modules dispatch saga `api*` actions through
 * `redux-injectors` instead. Feature-specific hooks (`useOrders`,
 * `useInventory`, `useHRMS`, etc.) remain until their pages migrate to the
 * container saga pattern.
 */

// Network status
export {
  useNetworkStatus,
  useNetworkMonitor,
  useNetworkRequired,
} from './useNetworkStatus';

// Unsaved changes and form protection
export {
  useUnsavedChanges,
  useFormChanges,
  useWizardProtection,
  useAutoSave,
} from './useUnsavedChanges';

// API Hooks - Orders
export {
  useOrders,
  useOrder,
  useOrderMutations,
  useOrderTimeline,
  useOrderIssues,
} from './useOrders';

// API Hooks - Inventory
export {
  useInventory,
  useInventoryItem,
  useInventoryMutations,
  useMovementHistory,
} from './useInventory';

// API Hooks - Dashboard
export {
  useDashboardOverview,
  useDashboardRealtime,
  useStaffProductivity,
  useSLAPerformance,
  useInventoryAlerts,
  useComparativeAnalytics,
  useScheduledReports,
} from './useDashboard';

// API Hooks - HRMS (Attendance, Leave, Schedules)
export {
  useMyAttendance,
  useAttendanceStatus,
  useAttendanceSummary,
  useAttendanceActions,
  useMyLeaveBalance,
  useMyLeaveRequests,
  useLeaveActions,
  useLeaveCalendar,
  useTodayOnLeave,
  useMySchedule,
  useSchedules,
  useScheduleActions,
} from './useHRMS';

// API Hooks - Users
export {
  useUsers,
  useUser,
  useUserMutations,
  useEmployeeProfile,
} from './useUsers';

// API Hooks - Warehouses
export {
  useWarehouses,
  useWarehouse,
  useWarehouseMutations,
  useWarehouseZones,
} from './useWarehouses';

// API Hooks - Settings
export {
  useAuditLogs,
  useAuditLogStats,
  useConfigurations,
  useNotificationPreferences,
  useIntegrations,
  useRetentionPolicies,
} from './useSettings';

// Re-export types
export type { AppError, ErrorCategory, ErrorSeverity } from '../types/error';
