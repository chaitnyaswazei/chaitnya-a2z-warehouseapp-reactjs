import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { ADMIN, DASHBOARD } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockDashboardOverview,
  getMockAuditLogStats,
} from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* apiGetOverview(action: ApiAction<unknown>): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  // const response: Response = yield call(apiFetch, DASHBOARD.OVERVIEW, { method: "GET" });
  // const json: { data?: unknown } = yield call([response, "json"]);
  const data = getMockDashboardOverview();
  yield put(updateResponseDTO({ overview: data }));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ data });
}

function* apiGetAuditLogsStats(action: ApiAction<unknown>): SagaIterator {
  // const response: Response = yield call(apiFetch, ADMIN.AUDIT_LOGS_STATS, { method: "GET" });
  // const json: { data?: unknown } = yield call([response, "json"]);
  const data = getMockAuditLogStats();
  yield put(updateResponseDTO({ auditLogStats: data }));
  action.onResponse?.({ data });
}

export default function* adminDashboardSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_OVERVIEW, loadingInterceptor, apiGetOverview),
    takeLatest(ActionTypes.API_GET_AUDIT_LOGS_STATS, loadingInterceptor, apiGetAuditLogsStats),
  ]);
}
