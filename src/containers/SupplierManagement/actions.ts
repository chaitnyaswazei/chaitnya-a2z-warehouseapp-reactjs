import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type {
  SupplierManagementClassDTO,
  SupplierManagementResponseDTO,
} from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (
  payload: Partial<SupplierManagementClassDTO>,
): AnyAction => ({ type: ActionTypes.CLASS_DTO, payload });

export const updateResponseDTO = (
  payload: Partial<SupplierManagementResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetSuppliers = (
  payload: Record<string, unknown> = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_SUPPLIERS, payload, onResponse });

export const apiCreateSupplier = (
  payload: Record<string, unknown>,
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_CREATE_SUPPLIER, payload, onResponse });

export const apiUpdateSupplier = (
  payload: { id: string; data: Record<string, unknown> },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_UPDATE_SUPPLIER, payload, onResponse });

export const apiDeleteSupplier = (
  payload: { id: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_DELETE_SUPPLIER, payload, onResponse });
