import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "OrderManagementPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_GET_ORDERS",
    "API_ASSIGN_ORDER",
    "API_CANCEL_ORDER",
    "API_UPDATE_PRIORITY",
    "API_PICK_ITEM",
    "API_PACK_ORDER",
  ] as const,
  pageName,
);
