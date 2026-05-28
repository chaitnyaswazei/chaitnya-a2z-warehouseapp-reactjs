import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface ManagerDashboardClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  timePeriod: string;
}

export interface ManagerDashboardResponseDTO {
  overview: unknown | null;
  teamMetrics: unknown | null;
}

export type ManagerDashboardState = FeatureState<
  ManagerDashboardClassDTO,
  ManagerDashboardResponseDTO
>;

const reducer = createFeatureReducer<ManagerDashboardClassDTO, ManagerDashboardResponseDTO>(
  ActionTypes,
  {
    classDTO: { isLoading: false, errorMessage: null, timePeriod: "daily" },
    responseDTO: { overview: null, teamMetrics: null },
  },
);

export default reducer;
