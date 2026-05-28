import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type {
  AdminDashboardClassDTO,
  AdminDashboardResponseDTO,
} from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<AdminDashboardClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<AdminDashboardResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetOverview = (onResponse?: OnResponse): AnyAction => ({
  type: ActionTypes.API_GET_OVERVIEW,
  payload: {},
  onResponse,
});

export const apiGetAuditLogsStats = (onResponse?: OnResponse): AnyAction => ({
  type: ActionTypes.API_GET_AUDIT_LOGS_STATS,
  payload: {},
  onResponse,
});
