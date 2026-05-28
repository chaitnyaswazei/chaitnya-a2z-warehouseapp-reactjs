import { SettingsPage } from "src/components/pages/SettingsPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const SettingsContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: SettingsPage,
  resetAction: resetData,
});

export default SettingsContainer;
