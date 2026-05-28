import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "OrderDetailsPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_GET_ORDER",
    "API_GET_TIMELINE",
    "API_UPDATE_STATUS",
    "API_ADD_NOTE",
  ] as const,
  pageName,
);
