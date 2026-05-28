import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type {
  OrderDetailsClassDTO,
  OrderDetailsResponseDTO,
} from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (
  payload: Partial<OrderDetailsClassDTO>,
): AnyAction => ({ type: ActionTypes.CLASS_DTO, payload });

export const updateResponseDTO = (
  payload: Partial<OrderDetailsResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetOrder = (
  orderId: string,
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_ORDER, payload: { orderId }, onResponse });

export const apiGetTimeline = (
  orderId: string,
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_GET_TIMELINE, payload: { orderId }, onResponse });

export const apiUpdateStatus = (
  payload: { orderId: string; status: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_UPDATE_STATUS, payload, onResponse });

export const apiAddNote = (
  payload: { orderId: string; note: string },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_ADD_NOTE, payload, onResponse });
