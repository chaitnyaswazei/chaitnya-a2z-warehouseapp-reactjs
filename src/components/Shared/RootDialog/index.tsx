import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "src/components/ui/alert-dialog";
import { hideRootDialog } from "src/root/actions";
import { ROOT_DIALOG_TYPE } from "src/root/constants";
import { getRootDialogDTO } from "src/root/selectors";

const titleFor: Record<string, string> = {
  [ROOT_DIALOG_TYPE.WARNING]: "Warning",
  [ROOT_DIALOG_TYPE.ERROR]: "Error",
  [ROOT_DIALOG_TYPE.INFO]: "Notice",
  [ROOT_DIALOG_TYPE.SUCCESS]: "Success",
};

/**
 * Redux-driven global dialog. Sagas dispatch `showRootDialog` with a `type`
 * and `message`; the existing shadcn `AlertDialog` renders the content so
 * the UI matches the rest of the warehouse app.
 */
const RootDialog = () => {
  const dispatch = useDispatch();
  const rootDialogDTO = useSelector(getRootDialogDTO());

  useEffect(() => {
    if (!rootDialogDTO.show || !rootDialogDTO.timer) return;
    const timer = window.setTimeout(() => dispatch(hideRootDialog()), 3000);
    return () => window.clearTimeout(timer);
  }, [dispatch, rootDialogDTO.show, rootDialogDTO.timer]);

  if (!rootDialogDTO.show) return null;

  const close = () => dispatch(hideRootDialog());

  return (
    <AlertDialog open={rootDialogDTO.show} onOpenChange={(open) => !open && close()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {rootDialogDTO.title ?? titleFor[rootDialogDTO.type] ?? "Notice"}
          </AlertDialogTitle>
          <AlertDialogDescription>{rootDialogDTO.message}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={close}>OK</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RootDialog;
