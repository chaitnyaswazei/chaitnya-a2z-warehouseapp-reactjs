import type { AnyAction } from "redux";

import { RootActionTypes } from "./constants";
import type {
  RootAuthDTO,
  RootDialogDTO,
  RootToastDTO,
} from "./reducer";

export const updateDTO = (payload: Record<string, unknown>): AnyAction => ({
  type: RootActionTypes.UPDATE_DTO,
  payload,
});

export const showRootDialog = (
  payload: Partial<RootDialogDTO>,
): AnyAction => ({
  type: RootActionTypes.SHOW_DIALOG,
  payload,
});

export const hideRootDialog = (): AnyAction => ({
  type: RootActionTypes.HIDE_DIALOG,
});

export const showRootToast = (
  payload: Partial<RootToastDTO>,
): AnyAction => ({
  type: RootActionTypes.SHOW_TOAST,
  payload,
});

export const hideRootToast = (): AnyAction => ({
  type: RootActionTypes.HIDE_TOAST,
});

export const setAuth = (payload: Partial<RootAuthDTO>): AnyAction => ({
  type: RootActionTypes.SET_AUTH,
  payload,
});

export const clearAuth = (): AnyAction => ({
  type: RootActionTypes.CLEAR_AUTH,
});

export const setNetworkStatus = (isOnline: boolean): AnyAction => ({
  type: RootActionTypes.SET_NETWORK_STATUS,
  payload: { isOnline },
});

export const apiLogin = (
  payload: { email: string; password: string },
  onResponse?: (result: { ok: boolean; data?: unknown; error?: string }) => void,
): AnyAction => ({
  type: RootActionTypes.API_LOGIN,
  payload,
  onResponse,
} as AnyAction);

export const apiLogout = (): AnyAction => ({
  type: RootActionTypes.API_LOGOUT,
});

export const apiRefreshUser = (): AnyAction => ({
  type: RootActionTypes.API_REFRESH_USER,
});

export const sessionExpired = (): AnyAction => ({
  type: RootActionTypes.SESSION_EXPIRED,
});

export const permissionDenied = (): AnyAction => ({
  type: RootActionTypes.PERMISSION_DENIED,
});
