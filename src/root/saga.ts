import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { AUTH } from "src/configuration/network/path";
import SessionService from "src/utilities/SessionService";
import { MSG_SESSION_EXPIRED } from "src/utilities/CommonConstants";
import {
  getMockAuthUsers,
  getMockLoginResponse,
} from "src/constants/mockApiData";

import { RootActionTypes, ROOT_DIALOG_TYPE } from "./constants";
import { clearAuth, setAuth, showRootDialog } from "./actions";

interface LoginAction {
  type: string;
  payload: { email: string; password: string };
  onResponse?: (result: { ok: boolean; data?: unknown; error?: string }) => void;
}

function* apiLogout(): SagaIterator {
  // const refreshToken = SessionService.getRefreshToken();
  // if (refreshToken) {
  //   yield call(apiFetch, AUTH.LOGOUT, {
  //     method: "POST",
  //     body: { refresh_token: refreshToken },
  //   });
  // }
  SessionService.clearAll();
  yield put(clearAuth());
}

function* sessionExpired(): SagaIterator {
  SessionService.clearTokens();
  yield put(clearAuth());
  yield put(
    showRootDialog({
      type: ROOT_DIALOG_TYPE.WARNING,
      message: MSG_SESSION_EXPIRED,
    }),
  );
}

function* apiLogin(action: LoginAction): SagaIterator {
  // const response: Response = yield call(apiFetch, AUTH.LOGIN, {
  //   method: "POST",
  //   body: { email: action.payload.email, password: action.payload.password },
  // });
  // const json: { data?: ... } = yield call([response, "json"]);

  const users = getMockAuthUsers() as Record<string, { user: unknown }>;
  const lookup = users[action.payload.email?.toLowerCase?.() ?? ""];
  if (!lookup) {
    action.onResponse?.({ ok: false, error: "Invalid credentials" });
    return;
  }

  const tokens = getMockLoginResponse() as {
    access_token: string;
    refresh_token: string;
    expires_in: number;
  };
  SessionService.setTokens({
    access_token: tokens.access_token,
    refresh_token: tokens.refresh_token,
    expires_in: tokens.expires_in,
    refresh_expires_in: tokens.expires_in,
  });
  yield put(
    setAuth({ isAuthenticated: true, user: lookup.user, permissions: [] }),
  );
  action.onResponse?.({ ok: true, data: tokens });
}

export default function* rootSaga(): SagaIterator {
  yield all([
    takeLatest(RootActionTypes.API_LOGIN, apiLogin),
    takeLatest(RootActionTypes.API_LOGOUT, apiLogout),
    takeLatest(RootActionTypes.SESSION_EXPIRED, sessionExpired),
  ]);
}
