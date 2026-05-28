/**
 * SessionService — unified token and warehouse session storage.
 *
 * Replaces both `services/api/tokenService` and `api/client/interceptors.tokenManager`.
 * Owns localStorage keys for auth, refresh, expiry, user, role, warehouse, terminal.
 */

const STORAGE_KEYS = {
  accessToken: "a2z_access_token",
  refreshToken: "a2z_refresh_token",
  expiresAt: "a2z_token_expires_at",
  refreshExpiresAt: "a2z_refresh_expires_at",
  user: "a2z_warehouse_user",
  role: "a2z_warehouse_role",
  warehouseId: "a2z_warehouse_id",
  terminalId: "a2z_warehouse_terminal_id",
  merchantId: "a2z_warehouse_merchant_id",
} as const;

export interface TokenPayload {
  exp?: number;
  iat?: number;
  sub?: string;
  email?: string;
  roles?: string[];
  permissions?: string[];
}

export interface SetTokensInput {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  refresh_expires_in?: number;
}

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage failures (private mode, quota, etc.)
  }
}

function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export const SessionService = {
  getAccessToken(): string | null {
    return safeGet(STORAGE_KEYS.accessToken);
  },

  getRefreshToken(): string | null {
    return safeGet(STORAGE_KEYS.refreshToken);
  },

  setTokens(data: SetTokensInput): void {
    safeSet(STORAGE_KEYS.accessToken, data.access_token);
    if (data.refresh_token) {
      safeSet(STORAGE_KEYS.refreshToken, data.refresh_token);
    }
    const now = Date.now();
    if (data.expires_in) {
      safeSet(STORAGE_KEYS.expiresAt, String(now + data.expires_in * 1000));
    } else {
      const payload = SessionService.decodeToken(data.access_token);
      if (payload?.exp) {
        safeSet(STORAGE_KEYS.expiresAt, String(payload.exp * 1000));
      }
    }
    if (data.refresh_expires_in) {
      safeSet(
        STORAGE_KEYS.refreshExpiresAt,
        String(now + data.refresh_expires_in * 1000),
      );
    }
  },

  clearTokens(): void {
    safeRemove(STORAGE_KEYS.accessToken);
    safeRemove(STORAGE_KEYS.refreshToken);
    safeRemove(STORAGE_KEYS.expiresAt);
    safeRemove(STORAGE_KEYS.refreshExpiresAt);
  },

  isTokenExpired(): boolean {
    const expiry = safeGet(STORAGE_KEYS.expiresAt);
    if (!expiry) return true;
    return Date.now() >= parseInt(expiry, 10);
  },

  shouldRefresh(bufferMs = 60_000): boolean {
    const expiry = safeGet(STORAGE_KEYS.expiresAt);
    if (!expiry) return false;
    return Date.now() >= parseInt(expiry, 10) - bufferMs;
  },

  isRefreshTokenExpired(): boolean {
    const expiry = safeGet(STORAGE_KEYS.refreshExpiresAt);
    if (!expiry) return true;
    return Date.now() >= parseInt(expiry, 10);
  },

  decodeToken(token: string): TokenPayload | null {
    try {
      const parts = token.split(".");
      if (parts.length !== 3) return null;
      const payload = parts[1];
      const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
      return JSON.parse(decoded) as TokenPayload;
    } catch {
      return null;
    }
  },

  isLoggedIn(): boolean {
    return !!SessionService.getAccessToken() && !SessionService.isTokenExpired();
  },

  getWarehouseId(): string | null {
    return safeGet(STORAGE_KEYS.warehouseId);
  },

  setWarehouseId(id: string): void {
    safeSet(STORAGE_KEYS.warehouseId, id);
  },

  getTerminalId(): string | null {
    return safeGet(STORAGE_KEYS.terminalId);
  },

  getMerchantId(): string | null {
    return safeGet(STORAGE_KEYS.merchantId);
  },

  setUser<T>(user: T): void {
    safeSet(STORAGE_KEYS.user, JSON.stringify(user));
  },

  getUser<T>(): T | null {
    const raw = safeGet(STORAGE_KEYS.user);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  setRole(role: string): void {
    safeSet(STORAGE_KEYS.role, role);
  },

  getRole(): string | null {
    return safeGet(STORAGE_KEYS.role);
  },

  clearAll(): void {
    Object.values(STORAGE_KEYS).forEach(safeRemove);
  },
};

export default SessionService;
