/**
 * OrderManagement container — registers the Redux module and renders the
 * existing `OrderManagementPage` unchanged. The 6-file module gives feature
 * code (and future incremental refactoring) a stable place to dispatch
 * `api*` actions; the underlying page still owns the legacy hook-based
 * fetching while migration is in progress.
 */

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useInjectReducer, useInjectSaga } from "redux-injectors";

import { OrderManagementPage } from "src/components/pages/OrderManagementPage";
import type { OrderManagementPageProps } from "src/components/pages/order-management";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

export type { OrderManagementPageProps };

const OrderManagementContainer = (props: OrderManagementPageProps) => {
  useInjectReducer({ key: pageName, reducer });
  useInjectSaga({ key: pageName, saga });
  const dispatch = useDispatch();

  useEffect(
    () => () => {
      dispatch(resetData());
    },
    [dispatch],
  );

  return <OrderManagementPage {...props} />;
};

export default OrderManagementContainer;
