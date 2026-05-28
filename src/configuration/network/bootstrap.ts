/**
 * Wire `FetchInterceptor` lifecycle events into the Redux root slice.
 *
 * Registered once at app boot from `root/index.tsx`. Sagas that call
 * `apiFetch` automatically toggle the global loader via
 * `loadingInterceptor`; this module additionally maps HTTP 401 / 403 /
 * connection errors to root slice actions so the user sees consistent
 * session-expired / permission-denied feedback.
 */

import type { Store } from "redux";

import { FetchInterceptor } from "src/configuration/network/FetchInterceptor";
import {
  permissionDenied,
  sessionExpired,
  showRootDialog,
} from "src/root/actions";
import { ROOT_DIALOG_TYPE } from "src/root/constants";
import { MSG_NETWORK_ERROR } from "src/utilities/CommonConstants";

let registered = false;

export function registerFetchInterceptor(store: Store): void {
  if (registered) return;
  registered = true;

  FetchInterceptor.register({
    onRequestFailure(response) {
      switch (response.status) {
        case 401:
          store.dispatch(sessionExpired());
          break;
        case 403:
          store.dispatch(permissionDenied());
          break;
        default:
          break;
      }
    },
    onConnectionError(error) {
      // Browser-native abort errors (timeout) bubble through here too.
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      store.dispatch(
        showRootDialog({
          type: ROOT_DIALOG_TYPE.ERROR,
          message: MSG_NETWORK_ERROR,
        }),
      );
    },
  });
}
