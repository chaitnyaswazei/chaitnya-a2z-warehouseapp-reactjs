import _ from "lodash";
import type { AnyAction } from "redux";

import { RootActionTypes, RootDialogType } from "./constants";

export interface RootDialogDTO {
  show: boolean;
  type: RootDialogType;
  message: string;
  title?: string;
  timer?: boolean;
}

export interface RootToastDTO {
  show: boolean;
  type: "info" | "success" | "warning" | "error";
  message: string;
}

export interface RootAuthDTO {
  isAuthenticated: boolean;
  user: unknown | null;
  permissions: string[];
}

export interface RootStateShape {
  isLoading: boolean;
  pendingFetches: number;
  rootDialogDTO: RootDialogDTO;
  rootToastDTO: RootToastDTO;
  authDTO: RootAuthDTO;
  isOnline: boolean;
}

const defaultDialog: RootDialogDTO = {
  show: false,
  type: "info",
  message: "",
};

const defaultToast: RootToastDTO = {
  show: false,
  type: "info",
  message: "",
};

const defaultAuth: RootAuthDTO = {
  isAuthenticated: false,
  user: null,
  permissions: [],
};

const initialState: RootStateShape = {
  isLoading: false,
  pendingFetches: 0,
  rootDialogDTO: defaultDialog,
  rootToastDTO: defaultToast,
  authDTO: defaultAuth,
  isOnline: true,
};

export default function reducer(
  stateDTO: RootStateShape = initialState,
  action: AnyAction,
): RootStateShape {
  const state = _.cloneDeep(stateDTO);
  const payload = action.payload || {};

  switch (action.type) {
    case RootActionTypes.UPDATE_DTO: {
      return { ...state, ...payload };
    }
    case RootActionTypes.RESET_DATA: {
      return _.cloneDeep(initialState);
    }
    case RootActionTypes.FETCH_REQUESTED: {
      const pendingFetches = state.pendingFetches + 1;
      return { ...state, pendingFetches, isLoading: true };
    }
    case RootActionTypes.FETCH_COMPLETED: {
      const pendingFetches = Math.max(0, state.pendingFetches - 1);
      return { ...state, pendingFetches, isLoading: pendingFetches > 0 };
    }
    case RootActionTypes.SHOW_DIALOG: {
      return {
        ...state,
        rootDialogDTO: { ...defaultDialog, show: true, ...payload },
      };
    }
    case RootActionTypes.HIDE_DIALOG: {
      return { ...state, rootDialogDTO: defaultDialog };
    }
    case RootActionTypes.SHOW_TOAST: {
      return {
        ...state,
        rootToastDTO: { ...defaultToast, show: true, ...payload },
      };
    }
    case RootActionTypes.HIDE_TOAST: {
      return { ...state, rootToastDTO: defaultToast };
    }
    case RootActionTypes.SET_AUTH: {
      return { ...state, authDTO: { ...defaultAuth, ...payload } };
    }
    case RootActionTypes.CLEAR_AUTH: {
      return { ...state, authDTO: defaultAuth };
    }
    case RootActionTypes.SET_NETWORK_STATUS: {
      return { ...state, isOnline: !!payload.isOnline };
    }
    default:
      return stateDTO;
  }
}
