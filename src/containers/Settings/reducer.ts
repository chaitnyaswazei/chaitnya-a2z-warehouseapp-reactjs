import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface SettingsClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  activeTab: string;
}

export interface SettingsResponseDTO {
  configurations: unknown[];
  integrations: unknown[];
  retentionPolicies: unknown[];
}

export type SettingsState = FeatureState<SettingsClassDTO, SettingsResponseDTO>;

const reducer = createFeatureReducer<SettingsClassDTO, SettingsResponseDTO>(ActionTypes, {
  classDTO: { isLoading: false, errorMessage: null, activeTab: "general" },
  responseDTO: { configurations: [], integrations: [], retentionPolicies: [] },
});

export default reducer;
