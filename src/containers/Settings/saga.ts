import { all, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

// import { apiFetch } from "src/configuration/network/FetchService";
// import { ADMIN } from "src/configuration/network/path";
import { loadingInterceptor } from "src/utilities/LoadingInterceptor";
import {
  getMockConfigurations,
  getMockIntegrations,
  getMockRetentionPolicies,
} from "src/constants/mockApiData";

import { ActionTypes } from "./constants";
import { updateClassDTO, updateResponseDTO } from "./actions";
import type { SettingsResponseDTO } from "./reducer";

interface ApiAction<P = unknown> {
  type: string;
  payload: P;
  onResponse?: (result: unknown) => void;
}

function* writeList<K extends keyof SettingsResponseDTO>(
  key: K,
  data: unknown,
  action: ApiAction<unknown>,
): SagaIterator {
  yield put(updateClassDTO({ isLoading: true, errorMessage: null }));
  yield put(updateResponseDTO({ [key]: data as never } as Partial<SettingsResponseDTO>));
  yield put(updateClassDTO({ isLoading: false }));
  action.onResponse?.({ data });
}

function* apiGetConfigurations(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, ADMIN.CONFIGURATIONS, "configurations", action);
  yield* writeList("configurations", getMockConfigurations(), action);
}
function* apiUpdateConfiguration(
  action: ApiAction<{ key: string; value: unknown }>,
): SagaIterator {
  // yield call(apiFetch, ADMIN.CONFIGURATION_DETAIL(action.payload.key), { method: "PUT", body: { value } });
  action.onResponse?.({
    data: { ...action.payload, updated_at: new Date().toISOString() },
  });
}
function* apiGetIntegrations(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, ADMIN.INTEGRATIONS, "integrations", action);
  yield* writeList("integrations", getMockIntegrations(), action);
}
function* apiToggleIntegration(
  action: ApiAction<{ integrationId: string; enabled: boolean }>,
): SagaIterator {
  // yield call(apiFetch, ADMIN.TOGGLE_INTEGRATION(action.payload.integrationId), { method: "POST", body: { enabled } });
  action.onResponse?.({ data: action.payload });
}
function* apiGetRetentionPolicies(action: ApiAction<unknown>): SagaIterator {
  // yield call(getList, ADMIN.RETENTION_POLICIES, "retentionPolicies", action);
  yield* writeList("retentionPolicies", getMockRetentionPolicies(), action);
}

export default function* settingsSaga(): SagaIterator {
  yield all([
    takeLatest(ActionTypes.API_GET_CONFIGURATIONS, loadingInterceptor, apiGetConfigurations),
    takeLatest(ActionTypes.API_UPDATE_CONFIGURATION, loadingInterceptor, apiUpdateConfiguration),
    takeLatest(ActionTypes.API_GET_INTEGRATIONS, loadingInterceptor, apiGetIntegrations),
    takeLatest(ActionTypes.API_TOGGLE_INTEGRATION, loadingInterceptor, apiToggleIntegration),
    takeLatest(ActionTypes.API_GET_RETENTION_POLICIES, loadingInterceptor, apiGetRetentionPolicies),
  ]);
}
