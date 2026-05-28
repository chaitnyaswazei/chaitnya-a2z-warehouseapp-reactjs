import { SupplierManagementPage } from "src/components/pages/SupplierManagementPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const SupplierManagementContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: SupplierManagementPage,
  resetAction: resetData,
});

export default SupplierManagementContainer;
