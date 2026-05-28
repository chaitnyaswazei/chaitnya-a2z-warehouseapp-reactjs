import { ReportsPage } from "src/components/pages/ReportsPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const ReportsContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: ReportsPage,
  resetAction: resetData,
});

export default ReportsContainer;
