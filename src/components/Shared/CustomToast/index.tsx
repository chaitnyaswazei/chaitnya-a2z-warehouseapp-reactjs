import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

import { hideRootToast } from "src/root/actions";
import { getRootToastDTO } from "src/root/selectors";

/**
 * Redux-driven toast bridge. Watches the root `rootToastDTO` and emits the
 * corresponding `sonner` toast so the visual treatment matches the rest of
 * the warehouse app (no new toast UI is introduced).
 */
const CustomToast = () => {
  const dispatch = useDispatch();
  const rootToastDTO = useSelector(getRootToastDTO());

  useEffect(() => {
    if (!rootToastDTO.show || !rootToastDTO.message) return;
    switch (rootToastDTO.type) {
      case "success":
        toast.success(rootToastDTO.message);
        break;
      case "warning":
        toast.warning(rootToastDTO.message);
        break;
      case "error":
        toast.error(rootToastDTO.message);
        break;
      default:
        toast.info(rootToastDTO.message);
    }
    dispatch(hideRootToast());
  }, [dispatch, rootToastDTO.show, rootToastDTO.type, rootToastDTO.message]);

  return null;
};

export default CustomToast;
