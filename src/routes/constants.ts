/**
 * Centralised route definitions for the warehouse app.
 *
 * Mirrors a2zpos `routes/constants` — `PageType` is the union of every
 * page key in the in-app router. `App.tsx` re-exports `PageType` from here
 * for backward compatibility during the migration.
 */

export type PageType =
  | "dashboard"
  | "order-management"
  | "filtered-orders"
  | "inventory"
  | "receive-inventory"
  | "reports"
  | "sla-compliance"
  | "user-management"
  | "hrms"
  | "hrms-schedule"
  | "hrms-requests"
  | "hrms-timesheet"
  | "manager-dashboard"
  | "admin-dashboard"
  | "order-workflow-detail"
  | "manager-workflow-detail"
  | "admin-workflow-detail"
  | "quality-score-detail"
  | "sla-performance-detail"
  | "productivity-detail"
  | "team-efficiency-detail"
  | "open-issues-detail"
  | "processing-rate-detail"
  | "daily-operations-detail"
  | "staff-utilization-detail"
  | "order-fulfillment-detail"
  | "cancellation-process"
  | "pre-shipping-cancellation"
  | "pre-shipping-cancellation-workflow"
  | "post-shipping-cancellation"
  | "cancel-management"
  | "create-cancel-order"
  | "unified-cancellation-workflow"
  | "order-cancellation"
  | "return-inspection"
  | "return-handling"
  | "merchant-return"
  | "create-order"
  | "order-details"
  | "settings"
  | "get-help"
  | "supplier-management";

export type UserRole = "fulfillment-staff" | "warehouse-manager" | "super-admin";
