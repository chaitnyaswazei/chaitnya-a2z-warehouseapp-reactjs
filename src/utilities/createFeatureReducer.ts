/**
 * createFeatureReducer — produces the standard `classDTO` / `responseDTO`
 * reducer shape every container module shares. Each feature supplies its
 * ActionTypes (`CLASS_DTO`, `RESPONSE_DTO`, `RESET_DATA`) and the initial
 * DTOs; the helper returns a typed reducer matching the a2zpos pattern.
 */

import _ from "lodash";
import type { AnyAction, Reducer } from "redux";

interface ActionTypeMap {
  CLASS_DTO: string;
  RESPONSE_DTO: string;
  RESET_DATA: string;
}

export interface FeatureState<C, R> {
  classDTO: C;
  responseDTO: R;
}

export type FeatureReducer<C, R> = Reducer<FeatureState<C, R>> & {
  initialState: FeatureState<C, R>;
};

export function createFeatureReducer<C extends object, R extends object>(
  ActionTypes: ActionTypeMap,
  defaults: { classDTO: C; responseDTO: R },
): FeatureReducer<C, R> {
  const initialState: FeatureState<C, R> = {
    classDTO: _.cloneDeep(defaults.classDTO),
    responseDTO: _.cloneDeep(defaults.responseDTO),
  };

  const reducer = function reducer(
    stateDTO: FeatureState<C, R> = initialState,
    action: AnyAction,
  ): FeatureState<C, R> {
    const payload = action.payload || {};
    switch (action.type) {
      case ActionTypes.CLASS_DTO:
        return { ...stateDTO, classDTO: { ...stateDTO.classDTO, ...payload } };
      case ActionTypes.RESPONSE_DTO:
        return {
          ...stateDTO,
          responseDTO: { ...stateDTO.responseDTO, ...payload },
        };
      case ActionTypes.RESET_DATA:
        return _.cloneDeep(initialState);
      default:
        return stateDTO;
    }
  } as FeatureReducer<C, R>;

  // Expose the initial state so selectors can fall back to it before the
  // reducer is mounted by `useInjectReducer` on the first render.
  reducer.initialState = initialState;
  return reducer;
}
