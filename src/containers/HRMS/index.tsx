import { HRMSPage } from "src/components/pages/HRMSPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const HRMSContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: HRMSPage,
  resetAction: resetData,
});

export default HRMSContainer;
