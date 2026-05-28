import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type {
  ManagerDashboardClassDTO,
  ManagerDashboardResponseDTO,
} from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<ManagerDashboardClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<ManagerDashboardResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetOverview = (onResponse?: OnResponse): AnyAction => ({
  type: ActionTypes.API_GET_OVERVIEW,
  payload: {},
  onResponse,
});

export const apiGetTeamMetrics = (
  payload: { dateFrom?: string; dateTo?: string } = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_TEAM_METRICS, payload, onResponse });
