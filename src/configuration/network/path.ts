/**
 * Centralised API path catalogue.
 *
 * Merges endpoints from `src/config/api.ts` and `src/api/client/config.ts`
 * into a single source grouped by domain. All paths include the `/api/v1`
 * prefix so callers can pass them straight to `apiFetch`.
 */

import { API_VERSION } from "./Constants";

const v1 = (path: string) => `${API_VERSION}${path}`;

export const BASE = {
  INFO: "/api",
  HEALTH: "/api/health",
} as const;

export const AUTH = {
  LOGIN: v1("/auth/login"),
  LOGOUT: v1("/auth/logout"),
  LOGOUT_ALL: v1("/auth/logout-all"),
  REFRESH: v1("/auth/refresh"),
  ME: v1("/auth/me"),
  PERMISSIONS: v1("/auth/permissions"),
  CHECK_PERMISSION: v1("/auth/check-permission"),
  VALIDATE: v1("/auth/validate"),
  ROLES: v1("/auth/roles"),
  CONFIG: v1("/auth/config"),
  TWO_FACTOR_VERIFY: v1("/auth/2fa/verify"),
  TWO_FACTOR_SETUP: v1("/auth/2fa/setup"),
  TWO_FACTOR_ENABLE: v1("/auth/2fa/enable"),
  TWO_FACTOR_DISABLE: v1("/auth/2fa/disable"),
  TWO_FACTOR_STATUS: v1("/auth/2fa/status"),
  TWO_FACTOR_RECOVERY_CODES: v1("/auth/2fa/recovery-codes"),
  SESSIONS: v1("/auth/sessions"),
  REVOKE_SESSION: (id: string) => v1(`/auth/sessions/${id}`),
} as const;

export const DASHBOARD = {
  OVERVIEW: v1("/dashboard/overview"),
  REALTIME: v1("/dashboard/realtime"),
  INVENTORY_ALERTS: v1("/dashboard/inventory-alerts"),
  STAFF_PRODUCTIVITY: v1("/dashboard/reports/staff-productivity"),
  SLA_PERFORMANCE: v1("/dashboard/reports/sla-performance"),
  COMPARATIVE: v1("/dashboard/reports/comparative"),
  EXPORT_REPORT: v1("/dashboard/reports/export"),
  SCHEDULED_REPORTS: v1("/dashboard/scheduled-reports"),
  SCHEDULED_REPORT_DETAIL: (id: string) =>
    v1(`/dashboard/scheduled-reports/${id}`),
} as const;

export const ORDERS = {
  LIST: v1("/orders"),
  DETAIL: (id: string) => v1(`/orders/${id}`),
  STATUS: (id: string) => v1(`/orders/${id}/status`),
  PICK_ITEM: (orderId: string, itemId: string) =>
    v1(`/orders/${orderId}/items/${itemId}/pick`),
  PACK: (id: string) => v1(`/orders/${id}/pack`),
  ASSIGN: (id: string) => v1(`/orders/${id}/assign`),
  BULK_ASSIGN: v1("/orders/bulk-assign"),
  PRIORITY: (id: string) => v1(`/orders/${id}/priority`),
  CANCEL: (id: string) => v1(`/orders/${id}/cancel`),
  ESCALATE: (id: string) => v1(`/orders/${id}/escalate`),
  SPLIT: (id: string) => v1(`/orders/${id}/split`),
  TIMELINE: (id: string) => v1(`/orders/${id}/timeline`),
  NOTES: (id: string) => v1(`/orders/${id}/notes`),
  ISSUES: (id: string) => v1(`/orders/${id}/issues`),
  RESOLVE_ISSUE: (orderId: string, issueId: string) =>
    v1(`/orders/${orderId}/issues/${issueId}/resolve`),
} as const;

export const INVENTORY = {
  LIST: v1("/inventory"),
  DETAIL: (id: string) => v1(`/inventory/${id}`),
  ADJUST: (id: string) => v1(`/inventory/${id}/adjust`),
  TRANSFER: v1("/inventory/transfer"),
  HISTORY: (id: string) => v1(`/inventory/${id}/history`),
} as const;

export const HRMS = {
  CHECK_IN: v1("/hrms/attendance/check-in"),
  CHECK_OUT: v1("/hrms/attendance/check-out"),
  MY_ATTENDANCE: v1("/hrms/attendance/my"),
  MY_ATTENDANCE_SUMMARY: v1("/hrms/attendance/my/summary"),
  DAILY_ATTENDANCE: v1("/hrms/attendance/daily"),
  CURRENT_STATUS: v1("/hrms/attendance/current"),
  EMPLOYEE_ATTENDANCE: (employeeId: string) =>
    v1(`/hrms/attendance/employee/${employeeId}`),
  SUBMIT_LEAVE: v1("/hrms/leave"),
  CANCEL_LEAVE: (id: string) => v1(`/hrms/leave/${id}/cancel`),
  MY_LEAVE: v1("/hrms/leave/my"),
  LEAVE_BALANCE: v1("/hrms/leave/balance"),
  PENDING_LEAVE: v1("/hrms/leave/pending"),
  LEAVE_CALENDAR: v1("/hrms/leave/calendar"),
  LEAVE_TODAY: v1("/hrms/leave/today"),
  APPROVE_LEAVE: (id: string) => v1(`/hrms/leave/${id}/approve`),
  REJECT_LEAVE: (id: string) => v1(`/hrms/leave/${id}/reject`),
  MY_SCHEDULE: v1("/hrms/schedules/my"),
  DAILY_SCHEDULE: v1("/hrms/schedules/daily"),
  WEEKLY_SCHEDULE: v1("/hrms/schedules/weekly"),
  ZONE_COVERAGE: v1("/hrms/schedules/zone-coverage"),
  CREATE_SCHEDULE: v1("/hrms/schedules"),
  UPDATE_SCHEDULE: (id: string) => v1(`/hrms/schedules/${id}`),
  DELETE_SCHEDULE: (id: string) => v1(`/hrms/schedules/${id}`),
  BULK_SCHEDULE: v1("/hrms/schedules/bulk"),
  COPY_WEEK_SCHEDULE: v1("/hrms/schedules/copy-week"),
} as const;

export const WAREHOUSES = {
  LIST: v1("/warehouses"),
  DETAIL: (id: string) => v1(`/warehouses/${id}`),
  CREATE: v1("/warehouses"),
  UPDATE: (id: string) => v1(`/warehouses/${id}`),
} as const;

export const SUPPLIERS = {
  LIST: v1("/suppliers"),
  DETAIL: (id: string) => v1(`/suppliers/${id}`),
  CREATE: v1("/suppliers"),
  UPDATE: (id: string) => v1(`/suppliers/${id}`),
  DELETE: (id: string) => v1(`/suppliers/${id}`),
} as const;

export const ADMIN = {
  USERS: v1("/admin/users"),
  USER_DETAIL: (id: string) => v1(`/admin/users/${id}`),
  ASSIGN_WAREHOUSE: (id: string) => v1(`/admin/users/${id}/assign-warehouse`),
  BULK_ASSIGN_WAREHOUSE: v1("/admin/users/bulk-assign-warehouse"),
  DEACTIVATE_USER: (id: string) => v1(`/admin/users/${id}/deactivate`),
  REACTIVATE_USER: (id: string) => v1(`/admin/users/${id}/reactivate`),
  EMPLOYEE_PROFILE: (id: string) => v1(`/admin/users/${id}/employee-profile`),
  AUDIT_LOGS: v1("/admin/audit-logs"),
  AUDIT_LOGS_STATS: v1("/admin/audit-logs/stats"),
  CONFIGURATIONS: v1("/admin/configurations"),
  CONFIGURATION_DETAIL: (key: string) => v1(`/admin/configurations/${key}`),
  NOTIFICATION_PREFERENCES: v1("/admin/notification-preferences"),
  NOTIFICATION_PREFERENCE_TYPE: (type: string) =>
    v1(`/admin/notification-preferences/${type}`),
  INTEGRATIONS: v1("/admin/integrations"),
  INTEGRATION_DETAIL: (id: string) => v1(`/admin/integrations/${id}`),
  TOGGLE_INTEGRATION: (id: string) => v1(`/admin/integrations/${id}/toggle`),
  RETENTION_POLICIES: v1("/admin/retention-policies"),
  RETENTION_POLICY_DETAIL: (id: string) => v1(`/admin/retention-policies/${id}`),
} as const;
