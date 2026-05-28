/**
 * API Configuration
 * Environment-based configuration for API endpoints and Keycloak settings
 */

import { getBaseURL } from '../configuration/network/Constants';

export const API_BASE_URL = getBaseURL();

// API Version prefix
export const API_VERSION = '/api/v1';

// Full API URL
export const API_URL = `${API_BASE_URL}${API_VERSION}`;

// Keycloak Configuration
export const KEYCLOAK_CONFIG = {
  url: import.meta.env.VITE_KEYCLOAK_URL || 'https://id.a2zpos.io',
  realm: import.meta.env.VITE_KEYCLOAK_REALM || 'a2z',
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'a2z_warehouse_app',
};

// API Request Configuration
export const API_CONFIG = {
  // Request timeout in milliseconds (30 seconds)
  timeout: 30000,

  // Retry configuration
  retry: {
    maxRetries: 3,
    retryDelay: 1000, // Base delay in ms
    retryStatusCodes: [408, 429, 500, 502, 503, 504],
  },

  // Token refresh buffer (refresh 5 minutes before expiry)
  tokenRefreshBuffer: 5 * 60 * 1000,
};

// Feature Flags
export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

// API Endpoints - Complete backend API mapping
export const API_ENDPOINTS = {
  // Base endpoints
  base: {
    info: '/api',
    health: '/api/health',
  },

  // Authentication
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    logoutAll: '/auth/logout-all',
    refresh: '/auth/refresh',
    me: '/auth/me',
    permissions: '/auth/permissions',
    checkPermission: '/auth/check-permission',
    validate: '/auth/validate',
    roles: '/auth/roles',
    config: '/auth/config',
    // 2FA
    twoFactorVerify: '/auth/2fa/verify',
    twoFactorSetup: '/auth/2fa/setup',
    twoFactorEnable: '/auth/2fa/enable',
    twoFactorDisable: '/auth/2fa/disable',
    twoFactorStatus: '/auth/2fa/status',
    twoFactorRecoveryCodes: '/auth/2fa/recovery-codes',
    // Sessions
    sessions: '/auth/sessions',
    revokeSession: (id: string) => `/auth/sessions/${id}`,
  },

  // Dashboard
  dashboard: {
    overview: '/dashboard/overview',
    realtime: '/dashboard/realtime',
    inventoryAlerts: '/dashboard/inventory-alerts',
    // Reports
    staffProductivity: '/dashboard/reports/staff-productivity',
    slaPerformance: '/dashboard/reports/sla-performance',
    comparative: '/dashboard/reports/comparative',
    exportReport: '/dashboard/reports/export',
    // Scheduled Reports
    scheduledReports: '/dashboard/scheduled-reports',
    scheduledReportDetail: (id: string) => `/dashboard/scheduled-reports/${id}`,
  },

  // Orders
  orders: {
    list: '/orders',
    detail: (id: string) => `/orders/${id}`,
    status: (id: string) => `/orders/${id}/status`,
    pickItem: (orderId: string, itemId: string) => `/orders/${orderId}/items/${itemId}/pick`,
    pack: (id: string) => `/orders/${id}/pack`,
    assign: (id: string) => `/orders/${id}/assign`,
    bulkAssign: '/orders/bulk-assign',
    priority: (id: string) => `/orders/${id}/priority`,
    cancel: (id: string) => `/orders/${id}/cancel`,
    escalate: (id: string) => `/orders/${id}/escalate`,
    split: (id: string) => `/orders/${id}/split`,
    timeline: (id: string) => `/orders/${id}/timeline`,
    notes: (id: string) => `/orders/${id}/notes`,
    issues: (id: string) => `/orders/${id}/issues`,
    resolveIssue: (orderId: string, issueId: string) => `/orders/${orderId}/issues/${issueId}/resolve`,
  },

  // Inventory
  inventory: {
    list: '/inventory',
    detail: (id: string) => `/inventory/${id}`,
    adjust: (id: string) => `/inventory/${id}/adjust`,
    transfer: '/inventory/transfer',
    history: (id: string) => `/inventory/${id}/history`,
  },

  // HRMS - Attendance
  hrms: {
    // Attendance
    checkIn: '/hrms/attendance/check-in',
    checkOut: '/hrms/attendance/check-out',
    myAttendance: '/hrms/attendance/my',
    myAttendanceSummary: '/hrms/attendance/my/summary',
    dailyAttendance: '/hrms/attendance/daily',
    currentStatus: '/hrms/attendance/current',
    employeeAttendance: (employeeId: string) => `/hrms/attendance/employee/${employeeId}`,
    // Leave
    submitLeave: '/hrms/leave',
    cancelLeave: (id: string) => `/hrms/leave/${id}/cancel`,
    myLeave: '/hrms/leave/my',
    leaveBalance: '/hrms/leave/balance',
    pendingLeave: '/hrms/leave/pending',
    leaveCalendar: '/hrms/leave/calendar',
    leaveToday: '/hrms/leave/today',
    approveLeave: (id: string) => `/hrms/leave/${id}/approve`,
    rejectLeave: (id: string) => `/hrms/leave/${id}/reject`,
    // Schedules
    mySchedule: '/hrms/schedules/my',
    dailySchedule: '/hrms/schedules/daily',
    weeklySchedule: '/hrms/schedules/weekly',
    zoneCoverage: '/hrms/schedules/zone-coverage',
    createSchedule: '/hrms/schedules',
    updateSchedule: (id: string) => `/hrms/schedules/${id}`,
    deleteSchedule: (id: string) => `/hrms/schedules/${id}`,
    bulkSchedule: '/hrms/schedules/bulk',
    copyWeekSchedule: '/hrms/schedules/copy-week',
  },

  // Warehouses
  warehouses: {
    list: '/warehouses',
    detail: (id: string) => `/warehouses/${id}`,
    create: '/warehouses',
    update: (id: string) => `/warehouses/${id}`,
  },

  // Suppliers
  suppliers: {
    list: '/suppliers',
    detail: (id: string) => `/suppliers/${id}`,
    create: '/suppliers',
    update: (id: string) => `/suppliers/${id}`,
    delete: (id: string) => `/suppliers/${id}`,
  },

  // Admin
  admin: {
    // Users
    users: '/admin/users',
    userDetail: (id: string) => `/admin/users/${id}`,
    assignWarehouse: (id: string) => `/admin/users/${id}/assign-warehouse`,
    bulkAssignWarehouse: '/admin/users/bulk-assign-warehouse',
    deactivateUser: (id: string) => `/admin/users/${id}/deactivate`,
    reactivateUser: (id: string) => `/admin/users/${id}/reactivate`,
    createEmployeeProfile: (id: string) => `/admin/users/${id}/employee-profile`,
    // Audit Logs
    auditLogs: '/admin/audit-logs',
    auditLogsStats: '/admin/audit-logs/stats',
    // Configurations
    configurations: '/admin/configurations',
    configurationDetail: (key: string) => `/admin/configurations/${key}`,
    // Notification Preferences
    notificationPreferences: '/admin/notification-preferences',
    notificationPreferencesBulk: '/admin/notification-preferences',
    notificationPreferenceType: (type: string) => `/admin/notification-preferences/${type}`,
    // Integrations
    integrations: '/admin/integrations',
    integrationDetail: (id: string) => `/admin/integrations/${id}`,
    toggleIntegration: (id: string) => `/admin/integrations/${id}/toggle`,
    // Retention Policies
    retentionPolicies: '/admin/retention-policies',
    retentionPolicyDetail: (id: string) => `/admin/retention-policies/${id}`,
  },
};
