import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type {
  OrderManagementClassDTO,
  OrderManagementResponseDTO,
} from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (
  payload: Partial<OrderManagementClassDTO>,
): AnyAction => ({ type: ActionTypes.CLASS_DTO, payload });

export const updateResponseDTO = (
  payload: Partial<OrderManagementResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetOrders = (
  payload: Record<string, unknown> = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_ORDERS, payload, onResponse });

export const apiAssignOrder = (
  payload: { orderId: string; assigneeId: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_ASSIGN_ORDER, payload, onResponse });

export const apiCancelOrder = (
  payload: { orderId: string; reason?: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_CANCEL_ORDER, payload, onResponse });

export const apiUpdatePriority = (
  payload: { orderId: string; priority: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_UPDATE_PRIORITY, payload, onResponse });

export const apiPickItem = (
  payload: { orderId: string; itemId: string; quantity?: number },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_PICK_ITEM, payload, onResponse });

export const apiPackOrder = (
  payload: { orderId: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_PACK_ORDER, payload, onResponse });
