import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "UserManagementPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_GET_USERS",
    "API_CREATE_USER",
    "API_UPDATE_USER",
    "API_DEACTIVATE_USER",
    "API_REACTIVATE_USER",
    "API_ASSIGN_WAREHOUSE",
  ] as const,
  pageName,
);
