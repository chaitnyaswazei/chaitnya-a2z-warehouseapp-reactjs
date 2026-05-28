import { createSelector } from "reselect";

import type { RootReduxState } from "src/configuration/store";

import { pageName } from "./constants";
import { initialState, type DashboardState } from "./reducer";

// Fall back to `initialState` while `useInjectReducer` is still mounting
// the reducer on the first render — otherwise `state[pageName]` is
// undefined and downstream `s.classDTO` access throws.
const stateSelector = (state: RootReduxState): DashboardState =>
  (state[pageName] as DashboardState | undefined) ?? initialState;

export const getClassDTO = () =>
  createSelector(stateSelector, (s) => s.classDTO);

export const getResponseDTO = () =>
  createSelector(stateSelector, (s) => s.responseDTO);
