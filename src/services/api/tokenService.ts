/**
 * @deprecated Use `src/utilities/SessionService` instead.
 *
 * Thin facade kept so the legacy axios stack (`httpClient`) continues to
 * compile. All persistence now flows through the unified `SessionService`
 * so both the legacy `services/api` and newer `api/` stacks share a single
 * source of truth for the auth token.
 */

import SessionService, {
  type TokenPayload as SessionTokenPayload,
} from "src/utilities/SessionService";

export type TokenPayload = SessionTokenPayload;

class TokenService {
  getAccessToken(): string | null {
    return SessionService.getAccessToken();
  }

  getRefreshToken(): string | null {
    return SessionService.getRefreshToken();
  }

  setTokens(accessToken: string, refreshToken?: string): void {
    SessionService.setTokens({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
  }

  clearTokens(): void {
    SessionService.clearTokens();
  }

  hasToken(): boolean {
    return !!SessionService.getAccessToken();
  }

  isTokenExpired(): boolean {
    return SessionService.isTokenExpired();
  }

  willExpireSoon(bufferMs: number = 5 * 60 * 1000): boolean {
    return SessionService.shouldRefresh(bufferMs);
  }

  decodeToken(token: string): TokenPayload | null {
    return SessionService.decodeToken(token);
  }

  getUserFromToken(): { sub?: string; email?: string; roles?: string[] } | null {
    const token = SessionService.getAccessToken();
    if (!token) return null;
    const payload = SessionService.decodeToken(token);
    if (!payload) return null;
    return { sub: payload.sub, email: payload.email, roles: payload.roles };
  }

  getTimeUntilExpiry(): number {
    const expiry = (() => {
      const token = SessionService.getAccessToken();
      const payload = token ? SessionService.decodeToken(token) : null;
      return payload?.exp ? payload.exp * 1000 : 0;
    })();
    return Math.max(0, expiry - Date.now());
  }
}

export const tokenService = new TokenService();
