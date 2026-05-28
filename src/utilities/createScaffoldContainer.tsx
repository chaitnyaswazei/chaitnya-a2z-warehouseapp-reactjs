/**
 * createScaffoldContainer — builds a feature container that injects a
 * reducer + saga via `redux-injectors` and renders the supplied
 * presentational page unchanged. Used during the migration so each
 * wired feature has a Redux module ready to consume incrementally
 * (`api*` saga actions, `classDTO` / `responseDTO` slices) without
 * forcing a full page rewrite up front.
 */

import { ComponentType, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useInjectReducer, useInjectSaga } from "redux-injectors";
import type { Reducer } from "redux";
import type { Saga } from "redux-saga";

interface ScaffoldOptions<P> {
  pageName: string;
  reducer: Reducer;
  saga: Saga;
  Component: ComponentType<P>;
  resetAction?: () => { type: string };
}

export function createScaffoldContainer<P>(
  options: ScaffoldOptions<P>,
): ComponentType<P> {
  const { pageName, reducer, saga, Component, resetAction } = options;

  const ScaffoldContainer = (props: P) => {
    useInjectReducer({ key: pageName, reducer });
    useInjectSaga({ key: pageName, saga });
    const dispatch = useDispatch();

    useEffect(() => {
      if (!resetAction) return;
      return () => {
        dispatch(resetAction());
      };
    }, [dispatch]);

    return <Component {...(props as P & object)} />;
  };
  ScaffoldContainer.displayName = `Container(${pageName})`;
  return ScaffoldContainer;
}
