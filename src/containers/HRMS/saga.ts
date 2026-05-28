import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { HRMS } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockMyAttendance,
  getMockLeaveBalance,
  getMockLeaveRequests,
  getMockSchedules,
  getMockCheckInResponse,
  getMockCheckOutResponse,
} from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateResponseDTO } from "./actions";
import type { HRMSResponseDTO } from "./reducer";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* setList<K extends keyof HRMSResponseDTO>(
  key: K,
  data: unknown,
  action: ApiAction<unknown>,
): SagaIterator {
  yield put(updateResponseDTO({ [key]: data as never } as Partial<HRMSResponseDTO>));
  action.onResponse?.({ data });
}

function* apiCheckIn(action: ApiAction<{ latitude?: number; longitude?: number }>): SagaIterator {
  // yield call(apiFetch, HRMS.CHECK_IN, { method: "POST", body: action.payload });
  const data = getMockCheckInResponse();
  yield put(updateResponseDTO({}));
  action.onResponse?.({ data });
}

function* apiCheckOut(action: ApiAction<{ latitude?: number; longitude?: number }>): SagaIterator {
  // yield call(apiFetch, HRMS.CHECK_OUT, { method: "POST", body: action.payload });
  const data = getMockCheckOutResponse();
  yield put(updateResponseDTO({}));
  action.onResponse?.({ data });
}

function* apiGetMyAttendance(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, HRMS.MY_ATTENDANCE, "myAttendance", action);
  yield* setList("myAttendance", getMockMyAttendance(), action);
}
function* apiGetDailyAttendance(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, HRMS.DAILY_ATTENDANCE, "dailyAttendance", action);
  yield* setList("dailyAttendance", getMockMyAttendance(), action);
}
function* apiSubmitLeave(action: ApiAction<Record<string, unknown>>): SagaIterator {
  // yield call(mutate, HRMS.SUBMIT_LEAVE, action.payload, action.onResponse);
  action.onResponse?.({
    data: { id: `LR-${Date.now()}`, ...action.payload, status: "pending" },
  });
}
function* apiGetMyLeave(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, HRMS.MY_LEAVE, "myLeave", action);
  yield* setList("myLeave", getMockLeaveRequests(), action);
}
function* apiGetLeaveBalance(action: ApiAction<unknown>): SagaIterator {
  // const response: Response = yield call(apiFetch, HRMS.LEAVE_BALANCE, { method: "GET" });
  // const json: { data?: unknown } = yield call([response, "json"]);
  const data = getMockLeaveBalance();
  yield put(updateResponseDTO({ leaveBalance: data }));
  action.onResponse?.({ data });
}
function* apiGetPendingLeave(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, HRMS.PENDING_LEAVE, "pendingLeave", action);
  const all = getMockLeaveRequests() as Array<{ status: string }>;
  yield* setList(
    "pendingLeave",
    all.filter((r) => r.status === "pending"),
    action,
  );
}
function* apiApproveLeave(action: ApiAction<{ leaveId: string }>): SagaIterator {
  // yield call(mutate, HRMS.APPROVE_LEAVE(action.payload.leaveId), {}, action.onResponse);
  action.onResponse?.({ data: { id: action.payload.leaveId, status: "approved" } });
}
function* apiRejectLeave(action: ApiAction<{ leaveId: string; reason?: string }>): SagaIterator {
  // yield call(mutate, HRMS.REJECT_LEAVE(action.payload.leaveId), { reason: action.payload.reason }, action.onResponse);
  action.onResponse?.({
    data: { id: action.payload.leaveId, status: "rejected", reason: action.payload.reason },
  });
}
function* apiGetMySchedule(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, HRMS.MY_SCHEDULE, "mySchedule", action);
  yield* setList("mySchedule", getMockSchedules(), action);
}
function* apiGetWeeklySchedule(action: ApiAction<{ startDate?: string }>): SagaIterator {
  // yield call(getList, `${HRMS.WEEKLY_SCHEDULE}${params}`, "weeklySchedule", ...);
  yield* setList("weeklySchedule", getMockSchedules(), action as ApiAction<unknown>);
}

export default function* hrmsSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_CHECK_IN, loadingInterceptor, apiCheckIn),
    takeLatest(ActionTypes.API_CHECK_OUT, loadingInterceptor, apiCheckOut),
    takeLatest(ActionTypes.API_GET_MY_ATTENDANCE, loadingInterceptor, apiGetMyAttendance),
    takeLatest(ActionTypes.API_GET_DAILY_ATTENDANCE, loadingInterceptor, apiGetDailyAttendance),
    takeLatest(ActionTypes.API_SUBMIT_LEAVE, loadingInterceptor, apiSubmitLeave),
    takeLatest(ActionTypes.API_GET_MY_LEAVE, loadingInterceptor, apiGetMyLeave),
    takeLatest(ActionTypes.API_GET_LEAVE_BALANCE, loadingInterceptor, apiGetLeaveBalance),
    takeLatest(ActionTypes.API_GET_PENDING_LEAVE, loadingInterceptor, apiGetPendingLeave),
    takeLatest(ActionTypes.API_APPROVE_LEAVE, loadingInterceptor, apiApproveLeave),
    takeLatest(ActionTypes.API_REJECT_LEAVE, loadingInterceptor, apiRejectLeave),
    takeLatest(ActionTypes.API_GET_MY_SCHEDULE, loadingInterceptor, apiGetMySchedule),
    takeLatest(ActionTypes.API_GET_WEEKLY_SCHEDULE, loadingInterceptor, apiGetWeeklySchedule),
  ]);
}
