import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { DASHBOARD } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockDashboardOverview,
  getMockStaffProductivity,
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

function* apiGetTeamMetrics(
  action: ApiAction<{ dateFrom?: string; dateTo?: string }>,
): SagaIterator {
  // const response: Response = yield call(apiFetch, `${DASHBOARD.STAFF_PRODUCTIVITY}${...}`, { method: "GET" });
  // const json: { data?: unknown } = yield call([response, "json"]);
  const data = getMockStaffProductivity();
  yield put(updateResponseDTO({ teamMetrics: data }));
  action.onResponse?.({ data });
}

export default function* managerDashboardSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_OVERVIEW, loadingInterceptor, apiGetOverview),
    takeLatest(ActionTypes.API_GET_TEAM_METRICS, loadingInterceptor, apiGetTeamMetrics),
  ]);
}
