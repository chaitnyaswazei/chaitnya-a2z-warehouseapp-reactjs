import type { AnyAction } from "redux";

import { ActionTypes } from "./constants";
import type { SettingsClassDTO, SettingsResponseDTO } from "./reducer";

type OnResponse<T = unknown> = (result: T) => void;

export const updateClassDTO = (payload: Partial<SettingsClassDTO>): AnyAction => ({
  type: ActionTypes.CLASS_DTO,
  payload,
});

export const updateResponseDTO = (
  payload: Partial<SettingsResponseDTO>,
): AnyAction => ({ type: ActionTypes.RESPONSE_DTO, payload });

export const resetData = (): AnyAction => ({ type: ActionTypes.RESET_DATA });

export const apiGetConfigurations = (onResponse?: OnResponse): AnyAction => ({
  type: ActionTypes.API_GET_CONFIGURATIONS,
  payload: {},
  onResponse,
});

export const apiUpdateConfiguration = (
  payload: { key: string; value: unknown },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_UPDATE_CONFIGURATION, payload, onResponse });

export const apiGetIntegrations = (onResponse?: OnResponse): AnyAction => ({
  type: ActionTypes.API_GET_INTEGRATIONS,
  payload: {},
  onResponse,
});

export const apiToggleIntegration = (
  payload: { integrationId: string; enabled: boolean },
  onResponse?: OnResponse,
): AnyAction => ({ type: ActionTypes.API_TOGGLE_INTEGRATION, payload, onResponse });

export const apiGetRetentionPolicies = (onResponse?: OnResponse): AnyAction => ({
  type: ActionTypes.API_GET_RETENTION_POLICIES,
  payload: {},
  onResponse,
});
