import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { TableCell, TableRow } from "../../ui/table";
import { UserRole } from "../../../App";
import { ReturnOrder } from "./types";
import { getReturnStatusColor, getPriorityColor } from "./utils";
import { StartReturnComponent, ProcessReturnComponent } from "./ActionButtons";

interface ReturnOrderRowProps {
  returnOrder: ReturnOrder;
  currentRole: UserRole;
  hasManagerAccess: boolean;
  hasFullAccess: boolean;
  onStartReturnProcess: (order: ReturnOrder) => void;
  onNavigateToReturnHandling?: (order: ReturnOrder) => void;
}

export function ReturnOrderRow({
  returnOrder,
  currentRole,
  hasManagerAccess,
  hasFullAccess,
  onStartReturnProcess,
  onNavigateToReturnHandling,
}: ReturnOrderRowProps) {
  return (
    <TableRow className="hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20/70 bg-transparent dark:bg-orange-950/20/50">
      <TableCell className="font-medium">
        <span>{returnOrder.id}</span>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <div className="truncate">{returnOrder.merchantSource}</div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-left">
        <div className="text-sm text-foreground truncate">
          {Array.isArray(returnOrder.itemsReturned) ? returnOrder.itemsReturned.length : (typeof returnOrder.itemsReturned === 'string' ? returnOrder.itemsReturned.split(',').length : returnOrder.itemsReturned)}
        </div>
      </TableCell>
      <TableCell>
        <Badge className={`text-xs ${getReturnStatusColor(returnOrder.returnStatus)} w-20`}>
          <span className="capitalize">{returnOrder.returnStatus === 'pending' ? 'To-Do' : returnOrder.returnStatus}</span>
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <Badge className={`text-xs ${getPriorityColor(returnOrder.priority)} w-16`}>
          {returnOrder.priority}
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <div className="text-sm text-foreground">
          {typeof returnOrder.receivedDate === 'string'
            ? returnOrder.receivedDate.split(' ')[0].split('T')[0]
            : new Date(returnOrder.receivedDate).toISOString().split('T')[0]
          }
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-0.5">
          <StartReturnComponent
            currentRole={currentRole}
            returnOrder={returnOrder}
            onStartReturnProcess={onStartReturnProcess}
          />
          <ProcessReturnComponent
            currentRole={currentRole}
            returnOrder={returnOrder}
            onNavigateToReturnHandling={onNavigateToReturnHandling}
          />

          {hasManagerAccess && (
            <>
              <Button size="sm" className="bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                <span className="hidden sm:inline">Manage</span>
              </Button>
              <Button variant="outline" size="sm" className="border-orange-200 dark:border-orange-800 text-foreground hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20 px-1.5 py-1 h-6 text-xs w-16">
                <span className="hidden sm:inline">Restock</span>
              </Button>
            </>
          )}

          {hasFullAccess && (
            <Button size="sm" className="bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
              <span className="hidden sm:inline">Admin</span>
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
