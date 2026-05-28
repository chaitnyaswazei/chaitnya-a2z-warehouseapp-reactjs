import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface AdminDashboardClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
}

export interface AdminDashboardResponseDTO {
  overview: unknown | null;
  auditLogStats: unknown | null;
}

export type AdminDashboardState = FeatureState<
  AdminDashboardClassDTO,
  AdminDashboardResponseDTO
>;

const reducer = createFeatureReducer<AdminDashboardClassDTO, AdminDashboardResponseDTO>(
  ActionTypes,
  {
    classDTO: { isLoading: false, errorMessage: null },
    responseDTO: { overview: null, auditLogStats: null },
  },
);

export default reducer;
