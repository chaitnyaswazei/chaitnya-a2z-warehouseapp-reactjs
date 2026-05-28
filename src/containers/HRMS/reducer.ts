import { createFeatureReducer, FeatureState } from "src/utilities/createFeatureReducer";

import { ActionTypes } from "./constants";

export interface HRMSClassDTO {
  isLoading: boolean;
  errorMessage: string | null;
  activeTab: string;
}

export interface HRMSResponseDTO {
  myAttendance: unknown[];
  dailyAttendance: unknown[];
  myLeave: unknown[];
  leaveBalance: unknown | null;
  pendingLeave: unknown[];
  mySchedule: unknown[];
  weeklySchedule: unknown[];
}

export type HRMSState = FeatureState<HRMSClassDTO, HRMSResponseDTO>;

const reducer = createFeatureReducer<HRMSClassDTO, HRMSResponseDTO>(ActionTypes, {
  classDTO: { isLoading: false, errorMessage: null, activeTab: "attendance" },
  responseDTO: {
    myAttendance: [],
    dailyAttendance: [],
    myLeave: [],
    leaveBalance: null,
    pendingLeave: [],
    mySchedule: [],
    weeklySchedule: [],
  },
});

export default reducer;
