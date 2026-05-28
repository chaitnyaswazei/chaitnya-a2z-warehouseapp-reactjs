/**
 * Redux store configuration with dynamic reducer/saga injection.
 *
 * Mirrors a2zpos `configuration/store` — uses `@reduxjs/toolkit` for the base
 * store and `redux-injectors` for runtime feature module mounting.
 */

import { configureStore } from "@reduxjs/toolkit";
import { combineReducers, type Reducer, type StoreEnhancer } from "redux";
import { createInjectorsEnhancer } from "redux-injectors";
import createSagaMiddleware from "redux-saga";

import rootReducer from "src/root/reducer";
import rootSaga from "src/root/saga";
import { pageName as rootPageName } from "src/root/constants";

const sagaMiddleware = createSagaMiddleware();

const staticReducers: Record<string, Reducer> = {
  [rootPageName]: rootReducer as Reducer,
};

function createReducer(
  injectedReducers: Record<string, Reducer> = {},
): Reducer {
  return combineReducers({ ...staticReducers, ...injectedReducers });
}

const injectorsEnhancer = createInjectorsEnhancer({
  createReducer,
  runSaga: sagaMiddleware.run,
}) as unknown as StoreEnhancer;

export const store = configureStore({
  reducer: createReducer(),
  middleware: (getDefault) =>
    getDefault({ thunk: false, serializableCheck: false }).concat(
      sagaMiddleware,
    ),
  enhancers: (getDefault) => getDefault().concat(injectorsEnhancer),
  devTools: import.meta.env.DEV,
});

sagaMiddleware.run(rootSaga);

export type RootReduxState = ReturnType<typeof store.getState> &
  Record<string, unknown>;
export type AppDispatch = typeof store.dispatch;

export default store;
