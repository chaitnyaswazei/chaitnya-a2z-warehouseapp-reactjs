import { ManagerDashboardPage } from "src/components/pages/ManagerDashboardPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const ManagerDashboardContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: ManagerDashboardPage,
  resetAction: resetData,
});

export default ManagerDashboardContainer;
