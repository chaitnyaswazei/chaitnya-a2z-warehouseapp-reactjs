/**
 * Common runtime validators — TypeScript port of a2zpos `CommonValidators`.
 */

export function isUndefinedOrNull(value: unknown): value is null | undefined {
  return value === undefined || value === null;
}

export function isUndefinedNullOrBlank(value: unknown): boolean {
  return isUndefinedOrNull(value) || value === "";
}

export function isUndefinedNullOrTrimBlank(value: unknown): boolean {
  if (isUndefinedOrNull(value)) return true;
  if (typeof value !== "string") return false;
  return value.trim().length === 0;
}

export function isEmptyArray(value: unknown): boolean {
  return !Array.isArray(value) || value.length === 0;
}

export function isEmptyObject(value: unknown): boolean {
  if (!value || typeof value !== "object") return true;
  return Object.keys(value as Record<string, unknown>).length === 0;
}

export function isValidEmail(value: unknown): boolean {
  if (typeof value !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidNumber(value: unknown): boolean {
  if (typeof value === "number") return !Number.isNaN(value);
  if (typeof value === "string" && value.trim() !== "") {
    return !Number.isNaN(Number(value));
  }
  return false;
}

export function isPositiveNumber(value: unknown): boolean {
  return isValidNumber(value) && Number(value) > 0;
}
