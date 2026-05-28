import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { DASHBOARD } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import { getMockSlaPerformance } from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* apiGetSLAPerformance(
  action: ApiAction<{ dateFrom?: string; dateTo?: string }>,
): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  // const response: Response = yield call(apiFetch, `${DASHBOARD.SLA_PERFORMANCE}${...}`, { method: "GET" });
  // const json: { data?: unknown } = yield call([response, "json"]);
  const data = getMockSlaPerformance();
  yield put(updateResponseDTO({ performance: data }));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ data });
}

export default function* slaComplianceSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_SLA_PERFORMANCE, loadingInterceptor, apiGetSLAPerformance),
  ]);
}
