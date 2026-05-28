import { createSelector } from "reselect";

import type { RootReduxState } from "src/configuration/store";

import { pageName } from "./constants";
import reducer, { type AdminDashboardState } from "./reducer";

// Fall back to the reducer's initialState before `useInjectReducer` has
// mounted the slice on the first render.
const stateSelector = (state: RootReduxState): AdminDashboardState =>
  (state[pageName] as AdminDashboardState | undefined) ?? reducer.initialState;

export const getClassDTO = () => createSelector(stateSelector, (s) => s.classDTO);
export const getResponseDTO = () => createSelector(stateSelector, (s) => s.responseDTO);
