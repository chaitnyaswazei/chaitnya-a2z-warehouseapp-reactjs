import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface SLAComplianceClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  timePeriod: string;
}

export interface SLAComplianceResponseDTO {
  performance: unknown | null;
}

export type SLAComplianceState = FeatureState<
  SLAComplianceClassDTO,
  SLAComplianceResponseDTO
>;

const reducer = createFeatureReducer<SLAComplianceClassDTO, SLAComplianceResponseDTO>(
  ActionTypes,
  {
    classDTO: { isLoading: false, errorMessage: null, timePeriod: "daily" },
    responseDTO: { performance: null },
  },
);

export default reducer;
