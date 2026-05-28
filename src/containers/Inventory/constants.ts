import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "InventoryPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_GET_ITEMS",
    "API_ADJUST",
    "API_TRANSFER",
    "API_GET_HISTORY",
  ] as const,
  pageName,
);
