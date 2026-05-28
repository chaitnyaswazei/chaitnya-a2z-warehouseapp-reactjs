import { SLACompliancePage } from "src/components/pages/SLACompliancePage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const SLAComplianceContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: SLACompliancePage,
  resetAction: resetData,
});

export default SLAComplianceContainer;
