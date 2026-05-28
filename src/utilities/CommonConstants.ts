/**
 * Common constants — shared messages, regex, defaults.
 * TypeScript port of a2zpos `CommonConstants`.
 */

export const MSG_UNIVERSAL_ERROR =
  "Something went wrong. Please try again later.";

export const MSG_NETWORK_ERROR =
  "Network error. Please check your connection and try again.";

export const MSG_SESSION_EXPIRED = "Your session has expired. Please sign in again.";

export const MSG_PERMISSION_DENIED =
  "You do not have permission to perform this action.";

export const DATE_FORMAT_DEFAULT = "YYYY-MM-DD";
export const DATETIME_FORMAT_DEFAULT = "YYYY-MM-DD HH:mm:ss";

export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_US: /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/,
  NUMERIC: /^\d+$/,
  DECIMAL: /^\d+(\.\d+)?$/,
} as const;

export const DEFAULT_PAGE_SIZE = 20;
export const DEFAULT_DEBOUNCE_MS = 600;
