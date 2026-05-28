import { Button } from "../../ui/button";
import { UserRole } from "../../../App";
import { CancellationOrder, ReturnOrder } from "./types";

interface StartCancellationComponentProps {
  currentRole: UserRole;
  cancellationOrder: CancellationOrder;
  onNavigateToOrderCancellation?: (order: CancellationOrder) => void;
}

export const StartCancellationComponent = ({
  currentRole,
  cancellationOrder,
  onNavigateToOrderCancellation
}: StartCancellationComponentProps) => {
  if (currentRole !== "fulfillment-staff" || cancellationOrder.cancellationStatus !== "pending") {
    return null;
  }

  return (
    <div className="flex items-center gap-0.5">
      <Button
        size="sm"
        onClick={() => {
          if (onNavigateToOrderCancellation) {
            onNavigateToOrderCancellation(cancellationOrder);
          }
        }}
        className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 px-1.5 py-1 h-6 text-xs w-20"
        title={`Process cancellation for order ${cancellationOrder.id}`}
        aria-label={`Start cancellation handling workflow for order ${cancellationOrder.id}`}
      >
        <span className="hidden sm:inline">Process</span>
      </Button>
    </div>
  );
};

interface PostShippingCancellationComponentProps {
  currentRole: UserRole;
  cancellationOrder: CancellationOrder;
  onNavigateToOrderCancellation?: (order: CancellationOrder) => void;
}

export const PostShippingCancellationComponent = ({
  currentRole,
  cancellationOrder,
  onNavigateToOrderCancellation
}: PostShippingCancellationComponentProps) => {
  if (currentRole !== "fulfillment-staff" || cancellationOrder.cancellationStatus !== "in-progress") {
    return null;
  }

  return (
    <div className="flex items-center gap-0.5">
      <Button
        size="sm"
        variant="outline"
        className="border-blue-200 dark:border-blue-800 text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 px-1.5 py-1 h-6 text-xs w-16"
        onClick={() => {
          if (onNavigateToOrderCancellation) {
            onNavigateToOrderCancellation(cancellationOrder);
          }
        }}
        title={`Process cancellation for order ${cancellationOrder.id}`}
        aria-label={`Start cancellation handling workflow for order ${cancellationOrder.id}`}
      >
        <span className="hidden sm:inline">Process</span>
      </Button>
    </div>
  );
};

interface StartReturnComponentProps {
  currentRole: UserRole;
  returnOrder: ReturnOrder;
  onStartReturnProcess: (order: ReturnOrder) => void;
}

export const StartReturnComponent = ({
  currentRole,
  returnOrder,
  onStartReturnProcess
}: StartReturnComponentProps) => {
  if (currentRole !== "fulfillment-staff" || returnOrder.returnStatus !== "pending") {
    return null;
  }

  return (
    <div className="flex items-center gap-0.5">
      <Button
        size="sm"
        onClick={() => onStartReturnProcess(returnOrder)}
        className="bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 px-1.5 py-1 h-6 text-xs text-white w-16"
        title={`Start return process for order ${returnOrder.id}`}
        aria-label={`Initiate return workflow for order ${returnOrder.id}`}
      >
        <span className="hidden sm:inline">Start</span>
      </Button>
    </div>
  );
};

interface ProcessReturnComponentProps {
  currentRole: UserRole;
  returnOrder: ReturnOrder;
  onNavigateToReturnHandling?: (order: ReturnOrder) => void;
}

export const ProcessReturnComponent = ({
  currentRole,
  returnOrder,
  onNavigateToReturnHandling
}: ProcessReturnComponentProps) => {
  if (currentRole !== "fulfillment-staff" || returnOrder.returnStatus !== "in-progress") {
    return null;
  }

  return (
    <div className="flex items-center gap-0.5">
      <Button
        size="sm"
        variant="outline"
        className="border-orange-200 dark:border-orange-800 text-foreground hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20 px-1.5 py-1 h-6 text-xs w-16"
        onClick={() => {
          if (onNavigateToReturnHandling) {
            onNavigateToReturnHandling(returnOrder);
          }
        }}
        title={`Process return for order ${returnOrder.id}`}
        aria-label={`Start return handling workflow for order ${returnOrder.id}`}
      >
        <span className="hidden sm:inline">Process</span>
      </Button>
    </div>
  );
};
