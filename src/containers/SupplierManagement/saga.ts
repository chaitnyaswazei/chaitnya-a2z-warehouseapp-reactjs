import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { SUPPLIERS } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import { getMockSuppliers } from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* apiGetSuppliers(action: ApiAction<Record<string, unknown>>): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  // const response: Response = yield call(apiFetch, `${SUPPLIERS.LIST}${buildQuery(...)}`, { method: "GET" });
  // const json: { data?: unknown[]; total?: number } = yield call([response, "json"]);
  const result = getMockSuppliers(action.payload as Parameters<typeof getMockSuppliers>[0]);
  const json = { data: result.data, total: result.total };
  yield put(updateResponseDTO({ suppliers: json.data, total: json.total }));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.(json);
}

function* apiCreateSupplier(action: ApiAction<Record<string, unknown>>): SagaIterator {
  // yield call(apiFetch, SUPPLIERS.CREATE, { method: "POST", body: action.payload });
  action.onResponse?.({
    data: { id: `SUP-${Date.now()}`, ...action.payload, created_at: new Date().toISOString() },
  });
}
function* apiUpdateSupplier(
  action: ApiAction<{ id: string; data: Record<string, unknown> }>,
): SagaIterator {
  // yield call(apiFetch, SUPPLIERS.UPDATE(action.payload.id), { method: "PUT", body: action.payload.data });
  action.onResponse?.({
    data: { id: action.payload.id, ...action.payload.data },
  });
}
function* apiDeleteSupplier(action: ApiAction<{ id: string }>): SagaIterator {
  // yield call(apiFetch, SUPPLIERS.DELETE(action.payload.id), { method: "DELETE", body: {} });
  action.onResponse?.({ data: { id: action.payload.id, deleted: true } });
}

export default function* supplierManagementSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_SUPPLIERS, loadingInterceptor, apiGetSuppliers),
    takeLatest(ActionTypes.API_CREATE_SUPPLIER, loadingInterceptor, apiCreateSupplier),
    takeLatest(ActionTypes.API_UPDATE_SUPPLIER, loadingInterceptor, apiUpdateSupplier),
    takeLatest(ActionTypes.API_DELETE_SUPPLIER, loadingInterceptor, apiDeleteSupplier),
  ]);
}
