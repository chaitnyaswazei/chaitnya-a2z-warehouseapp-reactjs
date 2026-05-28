import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "Root" as const;

export const RootActionTypes = keyMirror(
  [
    "UPDATE_DTO",
    "RESET_DATA",
    "FETCH_REQUESTED",
    "FETCH_COMPLETED",
    "SHOW_DIALOG",
    "HIDE_DIALOG",
    "SHOW_TOAST",
    "HIDE_TOAST",
    "SET_AUTH",
    "CLEAR_AUTH",
    "SET_NETWORK_STATUS",
    "API_LOGIN",
    "API_LOGOUT",
    "API_REFRESH_USER",
    "SESSION_EXPIRED",
    "PERMISSION_DENIED",
  ] as const,
  pageName,
);

export const ROOT_DIALOG_TYPE = {
  WARNING: "warning",
  ERROR: "error",
  INFO: "info",
  SUCCESS: "success",
} as const;

export type RootDialogType =
  (typeof ROOT_DIALOG_TYPE)[keyof typeof ROOT_DIALOG_TYPE];
