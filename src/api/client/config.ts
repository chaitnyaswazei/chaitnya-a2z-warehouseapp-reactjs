import { getBaseURL } from '../../configuration/network/Constants';

export const API_CONFIG = {
  baseURL: getBaseURL(),
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
  tokenRefreshThreshold: 60, // Refresh when less than 60 seconds remaining
};

// API Endpoints
export const API_ENDPOINTS = {
  // Health & Info (No Auth Required)
  health: '/api/health',
  info: '/api',

  // Authentication
  login: '/api/v1/auth/login',
  refresh: '/api/v1/auth/refresh',
  logout: '/api/v1/auth/logout',
  me: '/api/v1/auth/me',
  authConfig: '/api/v1/auth/config',
  permissions: '/api/v1/auth/permissions',
  roles: '/api/v1/auth/roles',
  checkPermission: '/api/v1/auth/check-permission',
  validate: '/api/v1/auth/validate',

  // Admin - Users
  users: '/api/v1/admin/users',
  usersBulkAssign: '/api/v1/admin/users/bulk-assign',

  // Admin - Settings
  auditLogs: '/api/v1/admin/audit-logs',
  auditLogStats: '/api/v1/admin/audit-logs/stats',
  configurations: '/api/v1/admin/configurations',
  notificationPreferences: '/api/v1/admin/notification-preferences',
  integrations: '/api/v1/admin/integrations',
  retentionPolicies: '/api/v1/admin/retention-policies',

  // Dashboard
  dashboardOverview: '/api/v1/dashboard/overview',
  dashboardRealtime: '/api/v1/dashboard/realtime',
  dashboardStaffProductivity: '/api/v1/dashboard/reports/staff-productivity',
  dashboardSLA: '/api/v1/dashboard/reports/sla-performance',
  dashboardInventoryAlerts: '/api/v1/dashboard/inventory-alerts',
  dashboardComparative: '/api/v1/dashboard/reports/comparative',
  dashboardExport: '/api/v1/dashboard/reports/export',
  dashboardScheduledReports: '/api/v1/dashboard/scheduled-reports',

  // HRMS - Attendance
  attendanceCheckIn: '/api/v1/hrms/attendance/check-in',
  attendanceCheckOut: '/api/v1/hrms/attendance/check-out',
  attendanceMy: '/api/v1/hrms/attendance/my',
  attendanceMySummary: '/api/v1/hrms/attendance/my/summary',
  attendanceStatus: '/api/v1/hrms/attendance/status',
  attendanceDaily: '/api/v1/hrms/attendance/daily',
  attendanceEmployee: '/api/v1/hrms/attendance/employee',

  // HRMS - Leave
  leaveRequest: '/api/v1/hrms/leave/request',
  leaveMy: '/api/v1/hrms/leave/my',
  leaveBalance: '/api/v1/hrms/leave/balance',
  leavePending: '/api/v1/hrms/leave/pending',
  leaveCalendar: '/api/v1/hrms/leave/calendar',
  leaveTodayOnLeave: '/api/v1/hrms/leave/today',

  // HRMS - Schedules
  schedules: '/api/v1/hrms/schedules',
  schedulesMy: '/api/v1/hrms/schedules/my',
  schedulesBulk: '/api/v1/hrms/schedules/bulk',
  schedulesCopyWeek: '/api/v1/hrms/schedules/copy-week',
  schedulesDaily: '/api/v1/hrms/schedules/daily',
  schedulesWeekly: '/api/v1/hrms/schedules/weekly',
  schedulesZoneCoverage: '/api/v1/hrms/schedules/zone-coverage',

  // Inventory
  inventory: '/api/v1/inventory',

  // Orders
  orders: '/api/v1/orders',
  ordersBulkAssign: '/api/v1/orders/bulk-assign',

  // Warehouses
  warehouses: '/api/v1/warehouses',

  // Suppliers
  suppliers: '/api/v1/suppliers',
} as const;

// Endpoints that don't require authentication
export const PUBLIC_ENDPOINTS = [
  API_ENDPOINTS.health,
  API_ENDPOINTS.info,
  API_ENDPOINTS.login,
  API_ENDPOINTS.authConfig,
];
