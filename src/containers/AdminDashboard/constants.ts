import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "AdminDashboardPage" as const;

export const ActionTypes = keyMirror(
  ["CLASS_DTO", "RESPONSE_DTO", "RESET_DATA", "API_GET_OVERVIEW", "API_GET_AUDIT_LOGS_STATS"] as const,
  pageName,
);
