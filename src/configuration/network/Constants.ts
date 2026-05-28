/**
 * Network layer constants — base URLs and request defaults.
 *
 * Merges the dev/prod resolution logic from `src/config/api.ts` and
 * `src/api/client/config.ts` into a single source of truth.
 */

const isDev = import.meta.env.DEV;

/**
 * Base URL for warehouse API requests.
 * - When `VITE_API_BASE_URL` is set (e.g. http://localhost:8080), requests go there directly.
 * - In dev without env: empty string so the Vite proxy at `/api` forwards to the backend.
 * - In prod without env: falls back to the public host.
 */
export function getBaseURL(): string {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  return isDev ? "" : "https://warehouse-internal.a2zpos.io";
}

export const API_VERSION = "/api/v1";

/**
 * Default request timeout in milliseconds.
 */
export const REQUEST_TIMEOUT =
  Number(import.meta.env.VITE_API_TIMEOUT) || 30_000;

/**
 * Retry configuration for transient failures.
 */
export const RETRY_CONFIG = {
  maxRetries: 3,
  retryDelay: 1_000,
  retryStatusCodes: [408, 429, 500, 502, 503, 504] as readonly number[],
};

/**
 * Endpoints that must not receive an Authorization header.
 */
export const PUBLIC_ENDPOINTS = [
  "/api",
  "/api/health",
  "/api/v1/auth/login",
  "/api/v1/auth/config",
] as const;

export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === "true";

export const KEYCLOAK_CONFIG = {
  url: import.meta.env.VITE_KEYCLOAK_URL || "https://id.a2zpos.io",
  realm: import.meta.env.VITE_KEYCLOAK_REALM || "a2z",
  clientId:
    import.meta.env.VITE_KEYCLOAK_CLIENT_ID || "a2z_warehouse_app",
};
