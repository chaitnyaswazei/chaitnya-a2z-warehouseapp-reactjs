import { Badge } from "../../ui/badge";
import { TableCell, TableRow } from "../../ui/table";
import { UserRole } from "../../../App";
import { CancellationOrder } from "./types";
import { getCancellationStatusColor, getPriorityColor } from "./utils";
import { StartCancellationComponent, PostShippingCancellationComponent } from "./ActionButtons";
import { ManagerManageButton } from "../components/ManagerManageButton";
import { ManagerUpdateButton } from "../components/ManagerUpdateButton";
import { AdminButton } from "../components/AdminButton";

interface CancellationOrderRowProps {
  cancellationOrder: CancellationOrder;
  currentRole: UserRole;
  hasManagerAccess: boolean;
  hasFullAccess: boolean;
  onNavigateToOrderCancellation?: (order: CancellationOrder) => void;
}

export function CancellationOrderRow({
  cancellationOrder,
  currentRole,
  hasManagerAccess,
  hasFullAccess,
  onNavigateToOrderCancellation,
}: CancellationOrderRowProps) {
  return (
    <TableRow className="hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20/70 bg-transparent dark:bg-red-950/20/50">
      <TableCell className="font-medium">
        <span>{cancellationOrder.id}</span>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <div className="truncate">{cancellationOrder.merchantName}</div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-left">
        <div className="text-sm text-foreground truncate">
          {Array.isArray(cancellationOrder.itemsCancelled) ? cancellationOrder.itemsCancelled.length : (typeof cancellationOrder.itemsCancelled === 'string' ? cancellationOrder.itemsCancelled.split(',').length : cancellationOrder.itemsCancelled)}
        </div>
      </TableCell>
      <TableCell>
        <Badge className={`text-xs ${getCancellationStatusColor(cancellationOrder.cancellationStatus)} w-20`}>
          <span className="capitalize">{cancellationOrder.cancellationStatus === 'pending' ? 'To-Do' : cancellationOrder.cancellationStatus}</span>
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <Badge className={`text-xs ${getPriorityColor(cancellationOrder.priority)} w-16`}>
          {cancellationOrder.priority}
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <div className="text-sm text-foreground">
          {typeof cancellationOrder.cancellationDate === 'string'
            ? cancellationOrder.cancellationDate.split(' ')[0].split('T')[0]
            : new Date(cancellationOrder.cancellationDate).toISOString().split('T')[0]
          }
        </div>
      </TableCell>
      <TableCell>
        <StartCancellationComponent
          currentRole={currentRole}
          cancellationOrder={cancellationOrder}
          onNavigateToOrderCancellation={onNavigateToOrderCancellation}
        />

        <PostShippingCancellationComponent
          currentRole={currentRole}
          cancellationOrder={cancellationOrder}
          onNavigateToOrderCancellation={onNavigateToOrderCancellation}
        />

        {hasManagerAccess && (
          <div className="flex items-center gap-3">
            <ManagerManageButton />
            <ManagerUpdateButton />
          </div>
        )}

        {hasFullAccess && (
          <div className="flex items-center gap-0.5">
            <AdminButton />
          </div>
        )}
      </TableCell>
    </TableRow>
  );
}
