import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "SupplierManagementPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_GET_SUPPLIERS",
    "API_CREATE_SUPPLIER",
    "API_UPDATE_SUPPLIER",
    "API_DELETE_SUPPLIER",
  ] as const,
  pageName,
);
