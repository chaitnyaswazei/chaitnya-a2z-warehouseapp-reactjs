import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface ReportsClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  activeReport: string;
}

export interface ReportsResponseDTO {
  staffProductivity: unknown | null;
  slaPerformance: unknown | null;
  comparative: unknown | null;
}

export type ReportsState = FeatureState<ReportsClassDTO, ReportsResponseDTO>;

const reducer = createFeatureReducer<ReportsClassDTO, ReportsResponseDTO>(ActionTypes, {
  classDTO: { isLoading: false, errorMessage: null, activeReport: "staff-productivity" },
  responseDTO: { staffProductivity: null, slaPerformance: null, comparative: null },
});

export default reducer;
