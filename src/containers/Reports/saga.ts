import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { DASHBOARD } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockStaffProductivity,
  getMockSlaPerformance,
  getMockComparativeAnalytics,
} from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";
import type { ReportsResponseDTO } from "./reducer";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* writeReport(key: keyof ReportsResponseDTO, data: unknown, action: ApiAction<unknown>): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  yield put(
    updateResponseDTO({ [key]: data ?? null } as Partial<ReportsResponseDTO>),
  );
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ data });
}

function* apiGetStaffProductivity(action: ApiAction<Record<string, unknown>>): SagaIterator {
  // yield call(getReport, DASHBOARD.STAFF_PRODUCTIVITY, "staffProductivity", action);
  yield* writeReport("staffProductivity", getMockStaffProductivity(), action);
}
function* apiGetSLAPerformance(action: ApiAction<Record<string, unknown>>): SagaIterator {
  // yield call(getReport, DASHBOARD.SLA_PERFORMANCE, "slaPerformance", action);
  yield* writeReport("slaPerformance", getMockSlaPerformance(), action);
}
function* apiGetComparative(action: ApiAction<Record<string, unknown>>): SagaIterator {
  // yield call(getReport, DASHBOARD.COMPARATIVE, "comparative", action);
  yield* writeReport("comparative", getMockComparativeAnalytics(), action);
}
function* apiExportReport(action: ApiAction<Record<string, unknown>>): SagaIterator {
  // yield call(apiFetch, DASHBOARD.EXPORT_REPORT, { method: "POST", body: action.payload });
  action.onResponse?.({
    data: { report_id: `EXPORT-${Date.now()}`, generated_at: new Date().toISOString() },
  });
}

export default function* reportsSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_STAFF_PRODUCTIVITY, loadingInterceptor, apiGetStaffProductivity),
    takeLatest(ActionTypes.API_GET_SLA_PERFORMANCE, loadingInterceptor, apiGetSLAPerformance),
    takeLatest(ActionTypes.API_GET_COMPARATIVE, loadingInterceptor, apiGetComparative),
    takeLatest(ActionTypes.API_EXPORT_REPORT, loadingInterceptor, apiExportReport),
  ]);
}
