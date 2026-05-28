/**
 * LoadingInterceptor — saga wrapper that toggles the global loader.
 *
 * Use as the middle argument of `takeLatest`:
 *   takeLatest(ActionTypes.API_X, loadingInterceptor, apiX)
 */

import { call, put } from "redux-saga/effects";
import { RootActionTypes } from "src/root/constants";
import type { SagaIterator } from "redux-saga";

// `any` is intentional for both the saga's action parameter and the
// interceptor's own action parameter so that redux-saga's `takeLatest`
// 3-arg overload can resolve `HelperWorkerParameters` regardless of the
// worker's specific action shape.
type SagaFn = (action: any) => Generator<unknown, void, unknown>;

export function* loadingInterceptor(saga: SagaFn, action: any): SagaIterator {
  try {
    yield put({ type: RootActionTypes.FETCH_REQUESTED });
    yield call(saga, action);
  } finally {
    yield put({ type: RootActionTypes.FETCH_COMPLETED });
  }
}
