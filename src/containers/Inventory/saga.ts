import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { INVENTORY } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockInventory,
  getMockMovementHistory,
} from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* apiGetItems(action: ApiAction<Record<string, unknown>>): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  // const response: Response = yield call(apiFetch, `${INVENTORY.LIST}${buildQuery(...)}`, { method: "GET" });
  // const json: { data?: unknown[]; total?: number } = yield call([response, "json"]);
  const result = getMockInventory(action.payload as Parameters<typeof getMockInventory>[0]);
  const json = { data: result.data, total: result.total };
  yield put(updateResponseDTO({ items: json.data, total: json.total }));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.(json);
}

function* apiAdjust(
  action: ApiAction<{ itemId: string; quantity: number; reason?: string }>,
): SagaIterator {
  // yield call(apiFetch, INVENTORY.ADJUST(action.payload.itemId), { method: "POST", body: ... });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, ...action.payload });
}

function* apiTransfer(
  action: ApiAction<{ itemId: string; fromWarehouseId: string; toWarehouseId: string; quantity: number }>,
): SagaIterator {
  // yield call(apiFetch, INVENTORY.TRANSFER, { method: "POST", body: ... });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, ...action.payload });
}

function* apiGetHistory(action: ApiAction<{ itemId: string }>): SagaIterator {
  // const response: Response = yield call(apiFetch, INVENTORY.HISTORY(action.payload.itemId), { method: "GET" });
  // const json: { data?: unknown[] } = yield call([response, "json"]);
  const data = getMockMovementHistory();
  yield put(updateResponseDTO({ history: data }));
  action.onResponse?.({ data });
}

export default function* inventorySaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_ITEMS, loadingInterceptor, apiGetItems),
    takeLatest(ActionTypes.API_ADJUST, loadingInterceptor, apiAdjust),
    takeLatest(ActionTypes.API_TRANSFER, loadingInterceptor, apiTransfer),
    takeLatest(ActionTypes.API_GET_HISTORY, apiGetHistory),
  ]);
}
