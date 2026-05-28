import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type { InventoryClassDTO, InventoryResponseDTO } from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<InventoryClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<InventoryResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetItems = (
  payload: Record<string, unknown> = {},
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_ITEMS, payload, onResponse });

export const apiAdjust = (
  payload: { itemId: string; quantity: number; reason?: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_ADJUST, payload, onResponse });

export const apiTransfer = (
  payload: { itemId: string; fromWarehouseId: string; toWarehouseId: string; quantity: number },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_TRANSFER, payload, onResponse });

export const apiGetHistory = (
  payload: { itemId: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_HISTORY, payload, onResponse });
