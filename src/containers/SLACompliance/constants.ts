import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "SLACompliancePage" as const;

export const ActionTypes = keyMirror(
  ["CLASS_DTO", "RESPONSE_DTO", "RESET_DATA", "API_GET_SLA_PERFORMANCE"] as const,
  pageName,
);
