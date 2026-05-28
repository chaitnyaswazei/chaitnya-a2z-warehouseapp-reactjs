/**
 * Central mock data bridge for the warehouse app.
 *
 * All screens that previously called the backend now read from the single
 * `mockApiData.json` file via the helpers below. Real API calls are
 * commented out at the service / saga / page level. To re-enable a real
 * endpoint, uncomment the network call in its service and stop using the
 * matching helper here.
 */

import mockApiData from "./mockApiData.json";

export const MOCK_API_DATA = mockApiData;

const clone = <T>(value: T): T =>
  typeof structuredClone === "function"
    ? structuredClone(value)
    : (JSON.parse(JSON.stringify(value)) as T);

const paginate = <T>(
  rows: readonly T[],
  page: number,
  limit: number,
): { data: T[]; total: number; page: number; limit: number; totalPages: number } => {
  const start = (page - 1) * limit;
  return {
    data: clone(rows.slice(start, start + limit)) as T[],
    total: rows.length,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(rows.length / limit)),
  };
};

/* -------------------------------------------------------------------------- */
/*                                    Auth                                    */
/* -------------------------------------------------------------------------- */

export const getMockAuthUsers = () => clone(MOCK_API_DATA.auth.users);
export const getMockAuthCredentials = () => clone(MOCK_API_DATA.auth.mockCredentials);
export const getMockLoginResponse = () => clone(MOCK_API_DATA.auth.loginResponse);
export const getMockTwoFactorResponse = () => clone(MOCK_API_DATA.auth.twoFactorVerifyResponse);
export const getMockPermissions = () => clone(MOCK_API_DATA.auth.permissions);

/* -------------------------------------------------------------------------- */
/*                                  Dashboard                                 */
/* -------------------------------------------------------------------------- */

export const getMockDashboardOverview = () => clone(MOCK_API_DATA.dashboard.overview);
export const getMockDashboardRealtime = () => clone(MOCK_API_DATA.dashboard.realtime);
export const getMockInventoryAlerts = () => clone(MOCK_API_DATA.dashboard.inventoryAlerts);
export const getMockStaffProductivity = () => clone(MOCK_API_DATA.dashboard.staffProductivity);
export const getMockSlaPerformance = () => clone(MOCK_API_DATA.dashboard.slaPerformance);
export const getMockComparativeAnalytics = () => clone(MOCK_API_DATA.dashboard.comparativeAnalytics);
export const getMockScheduledReports = () => clone(MOCK_API_DATA.dashboard.scheduledReports);

/* -------------------------------------------------------------------------- */
/*                                   Orders                                   */
/* -------------------------------------------------------------------------- */

export const getMockOrders = (params?: {
  page?: number;
  page_size?: number;
  status?: string;
  priority?: string;
  search?: string;
}) => {
  const page = params?.page ?? 1;
  const limit = params?.page_size ?? 10;
  let rows = MOCK_API_DATA.orders.list as readonly Record<string, unknown>[];
  if (params?.status && params.status !== "all") {
    rows = rows.filter((o) => o.status === params.status);
  }
  if (params?.priority && params.priority !== "all") {
    rows = rows.filter((o) => o.priority === params.priority);
  }
  if (params?.search) {
    const q = params.search.toLowerCase();
    rows = rows.filter((o) =>
      JSON.stringify(o).toLowerCase().includes(q),
    );
  }
  return paginate(rows, page, limit);
};

export const getMockOrderById = (id: string) => {
  const all = MOCK_API_DATA.orders.list as readonly Record<string, unknown>[];
  const found = all.find((o) => o.id === id || o.order_id === id);
  return clone(found ?? MOCK_API_DATA.orders.detail);
};

export const getMockOrderTimeline = () => clone(MOCK_API_DATA.orders.timeline);
export const getMockOrderIssues = () => clone(MOCK_API_DATA.orders.issues);
export const getMockOrderNotes = () => clone(MOCK_API_DATA.orders.notes);

/* -------------------------------------------------------------------------- */
/*                                  Inventory                                 */
/* -------------------------------------------------------------------------- */

export const getMockInventory = (params?: {
  page?: number;
  page_size?: number;
  category?: string;
  status?: string;
  search?: string;
}) => {
  const page = params?.page ?? 1;
  const limit = params?.page_size ?? 10;
  let rows = MOCK_API_DATA.inventory.items as readonly Record<string, unknown>[];
  if (params?.category) {
    rows = rows.filter((i) => i.category === params.category);
  }
  if (params?.status) {
    rows = rows.filter((i) => i.status === params.status || i.stock_status === params.status);
  }
  if (params?.search) {
    const q = params.search.toLowerCase();
    rows = rows.filter((i) =>
      JSON.stringify(i).toLowerCase().includes(q),
    );
  }
  return paginate(rows, page, limit);
};

export const getMockInventoryItemById = (id: string) => {
  const all = MOCK_API_DATA.inventory.items as readonly Record<string, unknown>[];
  return clone(all.find((i) => i.id === id) ?? all[0]);
};

export const getMockMovementHistory = () => clone(MOCK_API_DATA.inventory.movementHistory);

/* -------------------------------------------------------------------------- */
/*                                    HRMS                                    */
/* -------------------------------------------------------------------------- */

export const getMockAttendanceStatus = () => clone(MOCK_API_DATA.hrms.currentStatus);
export const getMockCheckInResponse = () => clone(MOCK_API_DATA.hrms.checkInResponse);
export const getMockCheckOutResponse = () => clone(MOCK_API_DATA.hrms.checkOutResponse);
export const getMockMyAttendance = () => clone(MOCK_API_DATA.hrms.myAttendance);
export const getMockAttendanceSummary = () => clone(MOCK_API_DATA.hrms.attendanceSummary);
export const getMockLeaveBalance = () => clone(MOCK_API_DATA.hrms.leaveBalance);
export const getMockLeaveRequests = () => clone(MOCK_API_DATA.hrms.leaveRequests);
export const getMockTodayOnLeave = () => clone(MOCK_API_DATA.hrms.todayOnLeave);
export const getMockLeaveCalendar = () => clone(MOCK_API_DATA.hrms.leaveCalendar);
export const getMockSchedules = () => clone(MOCK_API_DATA.hrms.schedules);
export const getMockTimesheet = () => clone(MOCK_API_DATA.hrms.timesheet);
export const getMockScheduleData = () => clone(MOCK_API_DATA.hrms.scheduleData);

/* -------------------------------------------------------------------------- */
/*                                    Users                                   */
/* -------------------------------------------------------------------------- */

export const getMockUsers = (params?: {
  page?: number;
  page_size?: number;
  role?: string;
  status?: string;
}) => {
  const page = params?.page ?? 1;
  const limit = params?.page_size ?? 10;
  let rows = MOCK_API_DATA.users.list as readonly Record<string, unknown>[];
  if (params?.role) rows = rows.filter((u) => u.role === params.role);
  if (params?.status) rows = rows.filter((u) => u.status === params.status);
  return paginate(rows, page, limit);
};

export const getMockUserById = (id: string) => {
  const all = MOCK_API_DATA.users.list as readonly Record<string, unknown>[];
  return clone(all.find((u) => u.id === id) ?? all[0]);
};

/* -------------------------------------------------------------------------- */
/*                          Manager / Admin dashboards                        */
/* -------------------------------------------------------------------------- */

export const getMockManagerWorkers = () => clone(MOCK_API_DATA.managerDashboard.workers);
export const getMockDeliveryPartners = () => clone(MOCK_API_DATA.managerDashboard.deliveryPartners);
export const getMockReturnOrders = () => clone(MOCK_API_DATA.managerDashboard.returnOrders);
export const getMockCancellationOrders = () => clone(MOCK_API_DATA.managerDashboard.cancellationOrders);
export const getMockSupplierReturns = () => clone(MOCK_API_DATA.managerDashboard.supplierReturns);
export const getMockReplacementOrders = () => clone(MOCK_API_DATA.managerDashboard.replacementOrders);

export const getMockAdminOrders = () => clone(MOCK_API_DATA.adminDashboard.orders);
export const getMockAdminWorkers = () => clone(MOCK_API_DATA.adminDashboard.workers);
export const getMockProcessSteps = () => clone(MOCK_API_DATA.adminDashboard.processSteps);
export const getMockAuditStats = () => clone(MOCK_API_DATA.adminDashboard.auditStats);

/* -------------------------------------------------------------------------- */
/*                          Suppliers / Warehouses                            */
/* -------------------------------------------------------------------------- */

export const getMockSuppliers = (params?: { page?: number; page_size?: number; search?: string }) => {
  const page = params?.page ?? 1;
  const limit = params?.page_size ?? 10;
  let rows = MOCK_API_DATA.suppliers.list as readonly Record<string, unknown>[];
  if (params?.search) {
    const q = params.search.toLowerCase();
    rows = rows.filter((s) => JSON.stringify(s).toLowerCase().includes(q));
  }
  return paginate(rows, page, limit);
};

export const getMockSupplierById = (id: string) => {
  const all = MOCK_API_DATA.suppliers.list as readonly Record<string, unknown>[];
  return clone(all.find((s) => s.id === id) ?? all[0]);
};

export const getMockWarehouses = () => clone(MOCK_API_DATA.warehouses.list);
export const getMockWarehouseZones = () => clone(MOCK_API_DATA.warehouses.zones);

/* -------------------------------------------------------------------------- */
/*                          Settings / audit logs                             */
/* -------------------------------------------------------------------------- */

export const getMockConfigurations = () => clone(MOCK_API_DATA.settings.configurations);
export const getMockIntegrations = () => clone(MOCK_API_DATA.settings.integrations);
export const getMockRetentionPolicies = () => clone(MOCK_API_DATA.settings.retentionPolicies);
export const getMockNotificationPreferences = () => clone(MOCK_API_DATA.settings.notificationPreferences);

export const getMockAuditLogs = (params?: { page?: number; page_size?: number }) => {
  const page = params?.page ?? 1;
  const limit = params?.page_size ?? 10;
  return paginate(MOCK_API_DATA.auditLogs.list as readonly Record<string, unknown>[], page, limit);
};

export const getMockAuditLogStats = () => clone(MOCK_API_DATA.auditLogs.stats);

/* -------------------------------------------------------------------------- */
/*                                  Envelopes                                 */
/* -------------------------------------------------------------------------- */

/** Wrap mock payload in the legacy `{ success: true, data }` envelope. */
export const mockSuccessEnvelope = <T>(data: T) => ({ success: true, data });

/** Wrap mock paginated payload in the backend pagination shape. */
export const mockPaginatedEnvelope = <T>(rows: readonly T[], page = 1, limit = 10) => {
  const slice = paginate(rows, page, limit);
  return {
    success: true,
    data: slice.data,
    pagination: {
      page: slice.page,
      page_size: slice.limit,
      total: slice.total,
      total_pages: slice.totalPages,
    },
  };
};
