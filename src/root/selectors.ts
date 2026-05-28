import { createSelector } from "reselect";

import type { RootReduxState } from "src/configuration/store";
import { pageName } from "./constants";
import type { RootStateShape } from "./reducer";

const rootStateSelector = (state: RootReduxState): RootStateShape =>
  state[pageName] as RootStateShape;

export const getIsLoading = () =>
  createSelector(rootStateSelector, (s) => s.isLoading);

export const getRootDialogDTO = () =>
  createSelector(rootStateSelector, (s) => s.rootDialogDTO);

export const getRootToastDTO = () =>
  createSelector(rootStateSelector, (s) => s.rootToastDTO);

export const getAuthDTO = () =>
  createSelector(rootStateSelector, (s) => s.authDTO);

export const getIsOnline = () =>
  createSelector(rootStateSelector, (s) => s.isOnline);
