import { InventoryPage } from "src/components/pages/InventoryPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const InventoryContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: InventoryPage,
  resetAction: resetData,
});

export default InventoryContainer;
