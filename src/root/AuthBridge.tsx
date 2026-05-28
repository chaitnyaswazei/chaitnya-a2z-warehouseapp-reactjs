/**
 * AuthBridge — mirrors the legacy `AuthContext` state into the Redux root
 * slice so newly-built containers can read auth via Redux selectors while
 * existing pages keep using `useAuth()` directly.
 *
 * This is the migration seam: once every consumer reads auth from the root
 * slice we can delete `AuthContext` entirely.
 */

import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { useAuth } from "src/contexts/AuthContext";
import { setAuth } from "src/root/actions";

export const AuthBridge = () => {
  const dispatch = useDispatch();
  const auth = useAuth();

  useEffect(() => {
    dispatch(
      setAuth({
        isAuthenticated: auth.isAuthenticated,
        user: auth.user,
        permissions: auth.permissions,
      }),
    );
  }, [
    dispatch,
    auth.isAuthenticated,
    auth.user,
    auth.permissions,
  ]);

  return null;
};

export default AuthBridge;
