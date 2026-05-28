import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type { ReportsClassDTO, ReportsResponseDTO } from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<ReportsClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<ReportsResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetStaffProductivity = (
  payload: { dateFrom?: string; dateTo?: string } = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_STAFF_PRODUCTIVITY, payload, onResponse });

export const apiGetSLAPerformance = (
  payload: { dateFrom?: string; dateTo?: string } = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_SLA_PERFORMANCE, payload, onResponse });

export const apiGetComparative = (
  payload: Record<string, unknown> = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_COMPARATIVE, payload, onResponse });

export const apiExportReport = (
  payload: Record<string, unknown>,
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_EXPORT_REPORT, payload, onResponse });
