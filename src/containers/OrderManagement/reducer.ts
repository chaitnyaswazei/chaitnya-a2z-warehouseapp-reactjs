import _ from "lodash";
import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";

export interface OrderManagementClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  filters: Record<string, unknown>;
  page: number;
  pageSize: number;
}

export interface OrderManagementResponseDTO {
  orders: unknown[];
  total: number;
}

export interface OrderManagementState {
  classDTO: OrderManagementClassDTO;
  responseDTO: OrderManagementResponseDTO;
}

const defaultClassDTO: OrderManagementClassDTO = {
  isLoading: false,
  errorMessage: null,
  filters: {},
  page: 1,
  pageSize: 20,
};

const defaultResponseDTO: OrderManagementResponseDTO = {
  orders: [],
  total: 0,
};

const initialState: OrderManagementState = {
  classDTO: _.cloneDeep(defaultClassDTO),
  responseDTO: _.cloneDeep(defaultResponseDTO),
};

export default function reducer(
  stateDTO: OrderManagementState = initialState,
  action: AnyAction,
): OrderManagementState {
  const payload = action.payload || {};
  switch (action.type) {
    case ActionTypes.CLASS_DTO:
      return { ...stateDTO, classDTO: { ...stateDTO.classDTO, ...payload } };
    case ActionTypes.RESPONSE_DTO:
      return { ...stateDTO, responseDTO: { ...stateDTO.responseDTO, ...payload } };
    case ActionTypes.RESET_DATA:
      return _.cloneDeep(initialState);
    default:
      return stateDTO;
  }
}
