import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface UserManagementClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  search: string;
  filters: Record<string, unknown>;
  page: number;
  pageSize: number;
}

export interface UserManagementResponseDTO {
  users: unknown[];
  total: number;
}

export type UserManagementState = FeatureState<
  UserManagementClassDTO,
  UserManagementResponseDTO
>;

const reducer = createFeatureReducer<UserManagementClassDTO, UserManagementResponseDTO>(
  ActionTypes,
  {
    classDTO: {
      isLoading: false,
      errorMessage: null,
      search: "",
      filters: {},
      page: 1,
      pageSize: 20,
    },
    responseDTO: { users: [], total: 0 },
  },
);

export default reducer;
