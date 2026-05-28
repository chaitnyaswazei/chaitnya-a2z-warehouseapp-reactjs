import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type { HRMSClassDTO, HRMSResponseDTO } from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<HRMSClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<HRMSResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiCheckIn = (
  payload: { latitude?: number; longitude?: number },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_CHECK_IN, payload, onResponse });

export const apiCheckOut = (
  payload: { latitude?: number; longitude?: number },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_CHECK_OUT, payload, onResponse });

export const apiGetMyAttendance = (
  payload: Record<string, unknown> = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_MY_ATTENDANCE, payload, onResponse });

export const apiGetDailyAttendance = (
  payload: { date?: string } = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_DAILY_ATTENDANCE, payload, onResponse });

export const apiSubmitLeave = (
  payload: Record<string, unknown>,
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_SUBMIT_LEAVE, payload, onResponse });

export const apiGetMyLeave = (
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_MY_LEAVE, payload: {}, onResponse });

export const apiGetLeaveBalance = (
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_LEAVE_BALANCE, payload: {}, onResponse });

export const apiGetPendingLeave = (
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_PENDING_LEAVE, payload: {}, onResponse });

export const apiApproveLeave = (
  payload: { leaveId: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_APPROVE_LEAVE, payload, onResponse });

export const apiRejectLeave = (
  payload: { leaveId: string; reason?: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_REJECT_LEAVE, payload, onResponse });

export const apiGetMySchedule = (
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_MY_SCHEDULE, payload: {}, onResponse });

export const apiGetWeeklySchedule = (
  payload: { startDate?: string } = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_WEEKLY_SCHEDULE, payload, onResponse });
