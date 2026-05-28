import { UserManagementPage } from "src/components/pages/UserManagementPage";
import { createScaffoldContainer } from "src/utilities/createScaffoldContainer";

import { resetData } from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";

const UserManagementContainer = createScaffoldContainer({
  pageName,
  reducer,
  saga,
  Component: UserManagementPage,
  resetAction: resetData,
});

export default UserManagementContainer;
