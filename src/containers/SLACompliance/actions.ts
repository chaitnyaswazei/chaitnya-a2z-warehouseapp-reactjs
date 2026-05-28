import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type {
  SLAComplianceClassDTO,
  SLAComplianceResponseDTO,
} from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<SLAComplianceClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<SLAComplianceResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetSLAPerformance = (
  payload: { dateFrom?: string; dateTo?: string } = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_SLA_PERFORMANCE, payload, onResponse });
