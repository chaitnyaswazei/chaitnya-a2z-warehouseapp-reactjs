import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { ORDERS } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import { getMockOrders } from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* apiGetOrders(
  action: ApiAction<Record<string, unknown>>,
): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  // const response: Response = yield call(
  //   apiFetch,
  //   `${ORDERS.LIST}${buildQuery(action.payload || {})}`,
  //   { method: "GET" },
  // );
  // const json: OrdersListResponse = yield call([response, "json"]);

  const result = getMockOrders(action.payload as Parameters<typeof getMockOrders>[0]);
  const json = { data: result.data, total: result.total };
  yield put(updateResponseDTO({ orders: json.data, total: json.total }));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.(json);
}

function* apiAssignOrder(
  action: ApiAction<{ orderId: string; assigneeId: string }>,
): SagaIterator {
  // yield call(apiFetch, ORDERS.ASSIGN(action.payload.orderId), { method: "POST", body: ... });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, orderId: action.payload.orderId });
}

function* apiCancelOrder(
  action: ApiAction<{ orderId: string; reason?: string }>,
): SagaIterator {
  // yield call(apiFetch, ORDERS.CANCEL(action.payload.orderId), { method: "POST", body: { reason } });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, orderId: action.payload.orderId });
}

function* apiUpdatePriority(
  action: ApiAction<{ orderId: string; priority: string }>,
): SagaIterator {
  // yield call(apiFetch, ORDERS.PRIORITY(action.payload.orderId), { method: "PATCH", body: ... });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, orderId: action.payload.orderId });
}

function* apiPickItem(
  action: ApiAction<{ orderId: string; itemId: string; quantity?: number }>,
): SagaIterator {
  // yield call(apiFetch, ORDERS.PICK_ITEM(action.payload.orderId, action.payload.itemId), { ... });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true });
}

function* apiPackOrder(
  action: ApiAction<{ orderId: string }>,
): SagaIterator {
  // yield call(apiFetch, ORDERS.PACK(action.payload.orderId), { method: "POST", body: {} });
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ success: true, orderId: action.payload.orderId });
}

export default function* orderManagementSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_ORDERS, loadingInterceptor, apiGetOrders),
    takeLatest(ActionTypes.API_ASSIGN_ORDER, loadingInterceptor, apiAssignOrder),
    takeLatest(ActionTypes.API_CANCEL_ORDER, loadingInterceptor, apiCancelOrder),
    takeLatest(ActionTypes.API_UPDATE_PRIORITY, loadingInterceptor, apiUpdatePriority),
    takeLatest(ActionTypes.API_PICK_ITEM, loadingInterceptor, apiPickItem),
    takeLatest(ActionTypes.API_PACK_ORDER, loadingInterceptor, apiPackOrder),
  ]);
}
