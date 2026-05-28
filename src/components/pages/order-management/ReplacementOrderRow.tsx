import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { TableCell, TableRow } from "../../ui/table";
import { UserRole } from "../../../App";
import { ReplacementOrder } from "./types";
import { getReplacementStatusColor, getPriorityColor } from "./utils";

interface ReplacementOrderRowProps {
  replacementOrder: ReplacementOrder;
  currentRole: UserRole;
  hasManagerAccess: boolean;
  hasFullAccess: boolean;
  onStartReplacementProcess: (order: ReplacementOrder) => void;
  onProcessReplacement: (order: ReplacementOrder) => void;
}

export function ReplacementOrderRow({
  replacementOrder,
  currentRole,
  hasManagerAccess,
  hasFullAccess,
  onStartReplacementProcess,
  onProcessReplacement,
}: ReplacementOrderRowProps) {
  return (
    <TableRow className="hover:bg-transparent dark:bg-teal-950/20/70 bg-transparent dark:bg-teal-950/20/50">
      <TableCell className="font-medium">
        <span>{replacementOrder.id}</span>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <div className="truncate">{replacementOrder.merchantName}</div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-left">
        <div className="text-sm text-foreground truncate">
          {Array.isArray(replacementOrder.itemsToReplace) ? replacementOrder.itemsToReplace.length : (typeof replacementOrder.itemsToReplace === 'string' ? replacementOrder.itemsToReplace.split(',').length : replacementOrder.itemsToReplace)}
        </div>
      </TableCell>
      <TableCell>
        <Badge className={`text-xs ${getReplacementStatusColor(replacementOrder.replacementStatus)} w-20`}>
          <span className="capitalize">{replacementOrder.replacementStatus === 'pending' ? 'To-Do' : replacementOrder.replacementStatus}</span>
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <Badge className={`text-xs ${getPriorityColor(replacementOrder.priority)} w-16`}>
          {replacementOrder.priority}
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <div className="text-sm text-foreground">
          {typeof replacementOrder.requestedDate === 'string'
            ? replacementOrder.requestedDate.split(' ')[0].split('T')[0]
            : new Date(replacementOrder.requestedDate).toISOString().split('T')[0]
          }
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-0.5">
          {currentRole === "fulfillment-staff" && (
            <>
              {replacementOrder.replacementStatus === "pending" && (
                <Button
                  size="sm"
                  onClick={() => onStartReplacementProcess(replacementOrder)}
                  className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:opacity-90 px-1.5 py-1 h-6 text-xs text-white w-16"
                >
                  <span className="hidden sm:inline">Start</span>
                </Button>
              )}
              {replacementOrder.replacementStatus === "in-progress" && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onProcessReplacement(replacementOrder)}
                  className="border-teal-200 text-foreground hover:bg-transparent dark:bg-teal-950/20 px-1.5 py-1 h-6 text-xs w-20"
                >
                  <span className="hidden sm:inline">Process</span>
                </Button>
              )}
            </>
          )}

          {hasManagerAccess && (
            <>
              <Button size="sm" className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                <span className="hidden sm:inline">Manage</span>
              </Button>
              <Button variant="outline" size="sm" className="border-teal-200 text-foreground hover:bg-transparent dark:bg-teal-950/20 px-1.5 py-1 h-6 text-xs w-20">
                <span className="hidden sm:inline">Track</span>
              </Button>
            </>
          )}

          {hasFullAccess && (
            <Button size="sm" className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
              <span className="hidden sm:inline">Admin</span>
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
