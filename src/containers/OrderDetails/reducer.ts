import _ from "lodash";
import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";

export interface OrderDetailsClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  activeOrderId: string | null;
}

export interface OrderDetailsResponseDTO {
  order: unknown | null;
  timeline: unknown[];
}

export interface OrderDetailsState {
  classDTO: OrderDetailsClassDTO;
  responseDTO: OrderDetailsResponseDTO;
}

const defaultClassDTO: OrderDetailsClassDTO = {
  isLoading: false,
  errorMessage: null,
  activeOrderId: null,
};

const defaultResponseDTO: OrderDetailsResponseDTO = {
  order: null,
  timeline: [],
};

const initialState: OrderDetailsState = {
  classDTO: _.cloneDeep(defaultClassDTO),
  responseDTO: _.cloneDeep(defaultResponseDTO),
};

export default function reducer(
  stateDTO: OrderDetailsState = initialState,
  action: AnyAction,
): OrderDetailsState {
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
