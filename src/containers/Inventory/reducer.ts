import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface InventoryClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  filters: Record<string, unknown>;
  search: string;
  page: number;
  pageSize: number;
}

export interface InventoryResponseDTO {
  items: unknown[];
  total: number;
  history: unknown[];
}

export type InventoryState = FeatureState<InventoryClassDTO, InventoryResponseDTO>;

const reducer = createFeatureReducer<InventoryClassDTO, InventoryResponseDTO>(
  ActionTypes,
  {
    classDTO: {
      isLoading: false,
      errorMessage: null,
      filters: {},
      search: "",
      page: 1,
      pageSize: 20,
    },
    responseDTO: { items: [], total: 0, history: [] },
  },
);

export default reducer;
