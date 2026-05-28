import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type {
  UserManagementClassDTO,
  UserManagementResponseDTO,
} from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<UserManagementClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<UserManagementResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetUsers = (
  payload: Record<string, unknown> = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_USERS, payload, onResponse });

export const apiCreateUser = (
  payload: Record<string, unknown>,
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_CREATE_USER, payload, onResponse });

export const apiUpdateUser = (
  payload: { userId: string; data: Record<string, unknown> },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_UPDATE_USER, payload, onResponse });

export const apiDeactivateUser = (
  payload: { userId: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_DEACTIVATE_USER, payload, onResponse });

export const apiReactivateUser = (
  payload: { userId: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_REACTIVATE_USER, payload, onResponse });

export const apiAssignWarehouse = (
  payload: { userId: string; warehouseId: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_ASSIGN_WAREHOUSE, payload, onResponse });
