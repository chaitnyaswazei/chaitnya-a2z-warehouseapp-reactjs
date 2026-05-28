import { AdminDashboardPage } from "src/components/pages/AdminDashboardPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const AdminDashboardContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: AdminDashboardPage,
  resetAction: resetData,
});

export default AdminDashboardContainer;
