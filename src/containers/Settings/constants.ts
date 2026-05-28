import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "SettingsPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_GET_CONFIGURATIONS",
    "API_UPDATE_CONFIGURATION",
    "API_GET_INTEGRATIONS",
    "API_TOGGLE_INTEGRATION",
    "API_GET_RETENTION_POLICIES",
  ] as const,
  pageName,
);
