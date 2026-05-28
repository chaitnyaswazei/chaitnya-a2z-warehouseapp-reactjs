import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { ORDERS } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockOrderById,
  getMockOrderTimeline,
} from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* apiGetOrder(action: ApiAction<{ orderId: string }>): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null, activeOrderId: action.payload.orderId }));
  // const response: Response = yield call(apiFetch, ORDERS.DETAIL(action.payload.orderId), { method: "GET" });
  // const json: Envelope<unknown> = yield call([response, "json"]);
  const data = getMockOrderById(action.payload.orderId);
  yield put(updateResponseDTO({ order: data }));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ data });
}

function* apiGetTimeline(action: ApiAction<{ orderId: string }>): SagaIterator {
  // const response: Response = yield call(apiFetch, ORDERS.TIMELINE(action.payload.orderId), { method: "GET" });
  // const json: Envelope<unknown[]> = yield call([response, "json"]);
  const data = getMockOrderTimeline();
  yield put(updateResponseDTO({ timeline: data }));
  action.onResponse?.({ data });
}

function* apiUpdateStatus(
  action: ApiAction<{ orderId: string; status: string }>,
): SagaIterator {
  // const response: Response = yield call(apiFetch, ORDERS.STATUS(action.payload.orderId), {
  //   method: "POST",
  //   body: { status: action.payload.status },
  // });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, ...action.payload });
}

function* apiAddNote(
  action: ApiAction<{ orderId: string; note: string }>,
): SagaIterator {
  // const response: Response = yield call(apiFetch, ORDERS.NOTES(action.payload.orderId), {
  //   method: "POST",
  //   body: { note: action.payload.note },
  // });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, ...action.payload });
}

export default function* orderDetailsSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_ORDER, loadingInterceptor, apiGetOrder),
    takeLatest(ActionTypes.API_GET_TIMELINE, apiGetTimeline),
    takeLatest(ActionTypes.API_UPDATE_STATUS, loadingInterceptor, apiUpdateStatus),
    takeLatest(ActionTypes.API_ADD_NOTE, loadingInterceptor, apiAddNote),
  ]);
}
