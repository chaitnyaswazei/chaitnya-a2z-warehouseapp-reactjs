import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "ReportsPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_GET_STAFF_PRODUCTIVITY",
    "API_GET_SLA_PERFORMANCE",
    "API_GET_COMPARATIVE",
    "API_EXPORT_REPORT",
  ] as const,
  pageName,
);
