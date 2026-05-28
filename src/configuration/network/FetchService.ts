/**
 * apiFetch — unified network entry point for the warehouse app.
 *
 * Mirrors a2zpos `FetchService.apiFetch` but uses native fetch + AbortController
 * and reads the auth token from `SessionService`. Interceptor hooks live in
 * `FetchInterceptor` so the root slice can react to lifecycle events
 * (loader, session expiry, etc.) without coupling to this module.
 */

import SessionService from "src/utilities/SessionService";
import { getBaseURL, PUBLIC_ENDPOINTS, REQUEST_TIMEOUT } from "./Constants";
import { FetchInterceptor } from "./FetchInterceptor";

export interface ApiFetchInit extends Omit<RequestInit, "body"> {
  body?: BodyInit | Record<string, unknown> | null;
  /** Override the default 30s request timeout. */
  timeoutMs?: number;
  /** Skip Authorization header even for non-public paths. */
  skipAuth?: boolean;
}

function isPublicPath(path: string): boolean {
  return PUBLIC_ENDPOINTS.some(
    (endpoint) =>
      path === endpoint ||
      path.endsWith(endpoint) ||
      path.endsWith(`${endpoint}/`),
  );
}

function resolveUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${getBaseURL()}${path}`;
}

function buildHeaders(
  init: ApiFetchInit,
  isPublic: boolean,
  hasJsonBody: boolean,
): Headers {
  const headers = new Headers(init.headers);
  if (hasJsonBody && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (!headers.has("Accept")) headers.set("Accept", "application/json");
  if (!isPublic && !init.skipAuth) {
    const token = SessionService.getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  const warehouseId = SessionService.getWarehouseId();
  if (warehouseId && !headers.has("X-Warehouse-Id")) {
    headers.set("X-Warehouse-Id", warehouseId);
  }
  return headers;
}

function normaliseBody(
  body: ApiFetchInit["body"],
): { body: BodyInit | null; isJson: boolean } {
  if (body === undefined || body === null) {
    return { body: null, isJson: false };
  }
  if (
    typeof body === "string" ||
    body instanceof FormData ||
    body instanceof Blob ||
    body instanceof ArrayBuffer ||
    body instanceof URLSearchParams
  ) {
    return { body, isJson: false };
  }
  return { body: JSON.stringify(body), isJson: true };
}

/**
 * Make an authenticated request against the warehouse API.
 *
 * @example
 *   const res = await apiFetch(ORDERS.LIST, { method: "GET" });
 *   const json = res.ok ? await res.json() : null;
 */
export async function apiFetch(
  path: string,
  init: ApiFetchInit = {},
): Promise<Response> {
  const url = resolveUrl(path);
  const method = (init.method ?? "GET").toUpperCase();
  const isPublic = isPublicPath(path);
  const { body, isJson } = normaliseBody(init.body ?? null);
  const headers = buildHeaders(init, isPublic, isJson);

  const controller = new AbortController();
  const timeoutMs = init.timeoutMs ?? REQUEST_TIMEOUT;
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  const requestInfo = { url, method };
  FetchInterceptor.notifyBeforeRequest(requestInfo);

  try {
    const response = await fetch(url, {
      ...init,
      method,
      headers,
      body,
      signal: init.signal ?? controller.signal,
    });
    if (response.ok) {
      FetchInterceptor.notifyRequestSuccess(response, requestInfo);
    } else {
      FetchInterceptor.notifyRequestFailure(response, requestInfo);
    }
    return response;
  } catch (error) {
    FetchInterceptor.notifyConnectionError(error, requestInfo);
    throw error;
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Convenience helper: parse a JSON response, returning `null` on non-OK.
 */
export async function apiFetchJson<T = unknown>(
  path: string,
  init: ApiFetchInit = {},
): Promise<T | null> {
  const response = await apiFetch(path, init);
  if (!response.ok) return null;
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}
