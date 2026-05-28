/**
 * HRMS mock data — re-exports from the central
 * `src/constants/mockApiData.json` via the typed bridge.
 *
 * Keep this thin file in place to avoid breaking existing imports; new code
 * should import directly from `@/constants/mockApiData`.
 */

import type {
  TimesheetData,
  ScheduleData,
  LeaveRequest,
} from "./types";
import {
  getMockTimesheet,
  getMockScheduleData,
  getMockLeaveRequests,
} from "../../../constants/mockApiData";

export const mockTimesheetData: TimesheetData =
  getMockTimesheet() as unknown as TimesheetData;

export const mockScheduleData: ScheduleData =
  getMockScheduleData() as unknown as ScheduleData;

export const mockLeaveRequests: LeaveRequest[] =
  getMockLeaveRequests() as unknown as LeaveRequest[];
