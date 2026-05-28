/**
 * Root app shell — wires the Redux Provider, global overlays, and the
 * existing `App` page renderer. During the migration `App.tsx` still owns
 * authentication and routing; the root slice provides supplemental loading,
 * dialog, and toast behaviour for sagas as features migrate.
 */

import { ReactNode } from "react";
import { Provider } from "react-redux";

import CustomToast from "src/components/Shared/CustomToast";
import Loader from "src/components/Shared/Loader";
import RootDialog from "src/components/Shared/RootDialog";
import { registerFetchInterceptor } from "src/configuration/network/bootstrap";
import store from "src/configuration/store";

registerFetchInterceptor(store);

interface RootProvidersProps {
  children: ReactNode;
}

export const RootProviders = ({ children }: RootProvidersProps) => (
  <Provider store={store}>
    {children}
    <Loader />
    <RootDialog />
    <CustomToast />
  </Provider>
);

export default RootProviders;
