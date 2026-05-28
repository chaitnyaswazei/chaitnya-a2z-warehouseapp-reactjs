import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface SupplierManagementClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  search: string;
  page: number;
  pageSize: number;
}

export interface SupplierManagementResponseDTO {
  suppliers: unknown[];
  total: number;
}

export type SupplierManagementState = FeatureState<
  SupplierManagementClassDTO,
  SupplierManagementResponseDTO
>;

const reducer = createFeatureReducer<SupplierManagementClassDTO, SupplierManagementResponseDTO>(
  ActionTypes,
  {
    classDTO: { isLoading: false, errorMessage: null, search: "", page: 1, pageSize: 20 },
    responseDTO: { suppliers: [], total: 0 },
  },
);

export default reducer;
