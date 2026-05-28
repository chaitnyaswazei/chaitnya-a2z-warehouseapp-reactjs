import { createSelector } from "reselect";

import type { RootReduxState } from "src/configuration/store";

import { pageName } from "./constants";
import reducer, { type SupplierManagementState } from "./reducer";

// Fall back to the reducer's initialState before `useInjectReducer` has
// mounted the slice on the first render.
const stateSelector = (state: RootReduxState): SupplierManagementState =>
  (state[pageName] as SupplierManagementState | undefined) ?? reducer.initialState;

export const getClassDTO = () => createSelector(stateSelector, (s) => s.classDTO);
export const getResponseDTO = () => createSelector(stateSelector, (s) => s.responseDTO);
