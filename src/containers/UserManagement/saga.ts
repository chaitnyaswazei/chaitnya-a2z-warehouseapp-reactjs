import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { ADMIN } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import { getMockUsers } from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* apiGetUsers(action: ApiAction<Record<string, unknown>>): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  // const response: Response = yield call(apiFetch, `${ADMIN.USERS}${buildQuery(...)}`, { method: "GET" });
  // const json: { data?: unknown[]; total?: number } = yield call([response, "json"]);
  const result = getMockUsers(action.payload as Parameters<typeof getMockUsers>[0]);
  const json = { data: result.data, total: result.total };
  yield put(updateResponseDTO({ users: json.data, total: json.total }));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.(json);
}

function* apiCreateUser(action: ApiAction<Record<string, unknown>>): SagaIterator {
  // yield call(apiFetch, ADMIN.USERS, { method: "POST", body: action.payload });
  action.onResponse?.({
    data: { id: `USR-${Date.now()}`, ...action.payload, created_at: new Date().toISOString() },
  });
}
function* apiUpdateUser(
  action: ApiAction<{ userId: string; data: Record<string, unknown> }>,
): SagaIterator {
  // yield call(apiFetch, ADMIN.USER_DETAIL(action.payload.userId), { method: "PUT", body: action.payload.data });
  action.onResponse?.({
    data: { id: action.payload.userId, ...action.payload.data },
  });
}
function* apiDeactivateUser(action: ApiAction<{ userId: string }>): SagaIterator {
  // yield call(apiFetch, ADMIN.DEACTIVATE_USER(action.payload.userId), { method: "POST", body: {} });
  action.onResponse?.({ data: { id: action.payload.userId, status: "inactive" } });
}
function* apiReactivateUser(action: ApiAction<{ userId: string }>): SagaIterator {
  // yield call(apiFetch, ADMIN.REACTIVATE_USER(action.payload.userId), { method: "POST", body: {} });
  action.onResponse?.({ data: { id: action.payload.userId, status: "active" } });
}
function* apiAssignWarehouse(
  action: ApiAction<{ userId: string; warehouseId: string }>,
): SagaIterator {
  // yield call(apiFetch, ADMIN.ASSIGN_WAREHOUSE(action.payload.userId), { method: "POST", body: { warehouse_id } });
  action.onResponse?.({
    data: { id: action.payload.userId, warehouse_id: action.payload.warehouseId },
  });
}

export default function* userManagementSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_USERS, loadingInterceptor, apiGetUsers),
    takeLatest(ActionTypes.API_CREATE_USER, loadingInterceptor, apiCreateUser),
    takeLatest(ActionTypes.API_UPDATE_USER, loadingInterceptor, apiUpdateUser),
    takeLatest(ActionTypes.API_DEACTIVATE_USER, loadingInterceptor, apiDeactivateUser),
    takeLatest(ActionTypes.API_REACTIVATE_USER, loadingInterceptor, apiReactivateUser),
    takeLatest(ActionTypes.API_ASSIGN_WAREHOUSE, loadingInterceptor, apiAssignWarehouse),
  ]);
}
