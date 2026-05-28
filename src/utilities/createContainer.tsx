/**
 * createContainer — small helper that mirrors the a2zpos `compose(...)`
 * boilerplate. Returns a component wrapped in `injectReducer`,
 * `injectSaga`, `withSuspense`, and `withRouter`, leaving the caller free
 * to focus on `mapStateToProps` / `mapDispatchToProps` per feature.
 */

import type { ComponentType } from "react";
import { compose } from "redux";
import { connect, type MapDispatchToPropsParam, type MapStateToPropsParam } from "react-redux";
import { injectReducer, injectSaga, SagaInjectionModes } from "redux-injectors";
import type { Reducer } from "redux";
import type { Saga } from "redux-saga";

import { withRouter } from "src/utilities/withRouter";
import { withSuspense } from "src/utilities/withSuspense";

interface CreateContainerOptions<TStateProps, TDispatchProps, TOwnProps> {
  pageName: string;
  reducer: Reducer;
  saga: Saga;
  Component: ComponentType<TStateProps & TDispatchProps & TOwnProps>;
  mapStateToProps?: MapStateToPropsParam<TStateProps, TOwnProps, unknown>;
  mapDispatchToProps?: MapDispatchToPropsParam<TDispatchProps, TOwnProps>;
  sagaMode?: SagaInjectionModes;
}

export function createContainer<TStateProps, TDispatchProps, TOwnProps>(
  options: CreateContainerOptions<TStateProps, TDispatchProps, TOwnProps>,
): ComponentType<TOwnProps> {
  const {
    pageName,
    reducer,
    saga,
    Component,
    mapStateToProps,
    mapDispatchToProps,
    sagaMode = SagaInjectionModes.RESTART_ON_REMOUNT,
  } = options;

  const withReducer = injectReducer({ key: pageName, reducer });
  const withSagaHoc = injectSaga({ key: pageName, saga, mode: sagaMode });
  const withConnect = connect(mapStateToProps, mapDispatchToProps);

  const enhance = compose(
    withReducer,
    withSagaHoc,
    withConnect,
  ) as (c: ComponentType<object>) => ComponentType<TOwnProps>;

  return enhance(withSuspense(withRouter(Component as ComponentType<object>)));
}
