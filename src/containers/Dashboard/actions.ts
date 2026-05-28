import type { AnyAction } from "redux";

import type { UserRole } from "src/routes/constants";

import { ActionTypes } from "./constants";
import type { DashboardClassDTO, DashboardResponseDTO } from "./reducer";

export const updateClassDTO = (
  payload: Partial<DashboardClassDTO>,
): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<DashboardResponseDTO>,
): AnyAction => ({
  type: ActionTypes.RESPONSE_DTO,
  payload,
});

export const resetData = (role?: UserRole): AnyAction => ({
  type: ActionTypes.RESET_DATA,
  payload: { role },
});

export const apiGetOverview = (): AnyAction => ({
  type: ActionTypes.API_GET_OVERVIEW,
});

export const apiGetRealtime = (): AnyAction => ({
  type: ActionTypes.API_GET_REALTIME,
});
