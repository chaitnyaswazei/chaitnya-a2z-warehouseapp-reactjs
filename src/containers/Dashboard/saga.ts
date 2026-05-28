import { all, put, select, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { DASHBOARD } from "src/configuration/network/path";
// import { showRootDialog } from "src/root/actions";
// import { ROOT_DIALOG_TYPE } from "src/root/constants";
// import { MSG_UNIVERSAL_ERROR } from "src/utilities/CommonConstants";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockDashboardOverview,
  getMockDashboardRealtime,
} from "src/constants/mockApiData";

import { ActionTypes, pageName } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";
import type { DashboardState } from "./reducer";

interface OverviewResponse {
  total_orders?: number;
  pending_orders?: number;
  sla_compliance_rate?: number;
}

interface RealtimeResponse {
  current_picking?: number;
  current_packing?: number;
  staff_on_duty?: number;
}

const selectDashboardData = (state: Record<string, unknown>) =>
  (state[pageName] as DashboardState).responseDTO.dashboardData;

function* apiGetOverview(): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  // const response: Response = yield call(apiFetch, DASHBOARD.OVERVIEW, { method: "GET" });
  // if (!response.ok) {
  //   yield put(updateClassDTO({ isLoading: false, errorMessage: MSG_UNIVERSAL_ERROR }));
  //   yield put(showRootDialog({ type: ROOT_DIALOG_TYPE.WARNING, message: MSG_UNIVERSAL_ERROR }));
  //   return;
  // }
  // const json: ApiEnvelope<OverviewResponse> = yield call([response, "json"]);
  // const overview = json.data || {};

  const overview = getMockDashboardOverview() as OverviewResponse;
  const current = (yield select(selectDashboardData)) as ReturnType<typeof selectDashboardData>;
  yield put(
    updateResponseDTO({
      dashboardData: {
        ...current,
        metrics: {
          totalOrders: overview.total_orders ?? current.metrics.totalOrders,
          pendingTasks: overview.pending_orders ?? current.metrics.pendingTasks,
          teamPerformance: Math.round(
            overview.sla_compliance_rate ?? current.metrics.teamPerformance,
          ),
          alertsCount: current.metrics.alertsCount,
        },
      },
    }),
  );
  yield put(updateClassDTO({ isLoading: false }));
}

function* apiGetRealtime(): SagaIterator {
  // const response: Response = yield call(apiFetch, DASHBOARD.REALTIME, { method: "GET" });
  // if (!response.ok) return;
  // const json: ApiEnvelope<RealtimeResponse> = yield call([response, "json"]);
  // const realtime = json.data || {};

  const realtime = getMockDashboardRealtime() as RealtimeResponse;
  const current = (yield select(selectDashboardData)) as ReturnType<typeof selectDashboardData>;
  const pickingPacking =
    (realtime.current_picking ?? 0) + (realtime.current_packing ?? 0);
  yield put(
    updateResponseDTO({
      dashboardData: {
        ...current,
        realTimeData: {
          processingRate:
            pickingPacking > 0 ? 94 : current.realTimeData.processingRate,
          systemHealth: 99.2,
          activeUsers:
            realtime.staff_on_duty ?? current.realTimeData.activeUsers,
        },
      },
    }),
  );
}

export default function* dashboardSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_OVERVIEW, loadingInterceptor, apiGetOverview),
    takeLatest(ActionTypes.API_GET_REALTIME, apiGetRealtime),
  ]);
}
