import { keyMirror } from "src/utilities/keyMirror";

export const pageName = "HRMSPage" as const;

export const ActionTypes = keyMirror(
  [
    "CLASS_DTO",
    "RESPONSE_DTO",
    "RESET_DATA",
    "API_CHECK_IN",
    "API_CHECK_OUT",
    "API_GET_MY_ATTENDANCE",
    "API_GET_DAILY_ATTENDANCE",
    "API_SUBMIT_LEAVE",
    "API_GET_MY_LEAVE",
    "API_GET_LEAVE_BALANCE",
    "API_GET_PENDING_LEAVE",
    "API_APPROVE_LEAVE",
    "API_REJECT_LEAVE",
    "API_GET_MY_SCHEDULE",
    "API_GET_WEEKLY_SCHEDULE",
  ] as const,
  pageName,
);
