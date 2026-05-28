import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "ManagerDashboardPage" as const;

export const ActionTypes = keyMirror(
  ["CLASS_DTO", "RESPONSE_DTO", "RESET_DATA", "API_GET_OVERVIEW", "API_GET_TEAM_METRICS"] as const,
  pageName,
);
