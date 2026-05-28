/**
 * OrderDetails container — registers the Redux module for the order detail
 * page. The legacy `OrderDetailsPage` keeps owning its API calls until
 * consumers move to the saga `api*` actions.
 */

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useInjectReducer, useInjectSaga } from "redux-injectors";

import { OrderDetailsPage } from "src/components/pages/OrderDetailsPage";
import type { UserRole } from "src/routes/constants";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

export interface OrderDetailsContainerProps {
  currentRole: UserRole;
  orderId: string;
  onBack: () => void;
}

const OrderDetailsContainer = (props: OrderDetailsContainerProps) => {
  useInjectReducer({ key: pageName, reducer });
  useInjectSaga({ key: pageName, saga });
  const dispatch = useDispatch();

  useEffect(
    () => () => {
      dispatch(resetData());
    },
    [dispatch],
  );

  return <OrderDetailsPage {...props} />;
};

export default OrderDetailsContainer;
