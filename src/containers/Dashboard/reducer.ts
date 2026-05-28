import _ from "lodash";
import type { AnyAction } from "redux";

import type { UserRole } from "src/routes/constants";
import { getInitialDashboardData } from "src/components/pages/utils/dashboardUtils";

import { ActionTypes } from "./constants";

export interface DashboardClassDTO {
  liveUpdates: boolean;
  timePeriod: string;
  activeFlow: string | null;
  isLoading: boolean;
  errorMessage: string | null;
}

export interface DashboardResponseDTO {
  dashboardData: ReturnType<typeof getInitialDashboardData>;
}

export interface DashboardState {
  classDTO: DashboardClassDTO;
  responseDTO: DashboardResponseDTO;
}

const defaultClassDTO: DashboardClassDTO = {
  liveUpdates: true,
  timePeriod: "daily",
  activeFlow: null,
  isLoading: false,
  errorMessage: null,
};

const buildDefaultState = (role: UserRole = "fulfillment-staff"): DashboardState => ({
  classDTO: _.cloneDeep(defaultClassDTO),
  responseDTO: { dashboardData: getInitialDashboardData(role) },
});

export const initialState: DashboardState = buildDefaultState();

export default function reducer(
  stateDTO: DashboardState = initialState,
  action: AnyAction,
): DashboardState {
  const payload = action.payload || {};
  switch (action.type) {
    case ActionTypes.CLASS_DTO:
      return { ...stateDTO, classDTO: { ...stateDTO.classDTO, ...payload } };
    case ActionTypes.RESPONSE_DTO:
      return {
        ...stateDTO,
        responseDTO: { ...stateDTO.responseDTO, ...payload },
      };
    case ActionTypes.RESET_DATA:
      return buildDefaultState(payload.role);
    default:
      return stateDTO;
  }
}
