import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { TableCell, TableRow } from "../../ui/table";
import { UserRole } from "../../../App";
import { SupplierReturn } from "./types";
import { getReturnStatusColor, getPriorityColor } from "./utils";

interface SupplierReturnRowProps {
  supplierReturn: SupplierReturn;
  currentRole: UserRole;
  hasManagerAccess: boolean;
  hasFullAccess: boolean;
  onStartSupplierReturnProcess: (order: SupplierReturn) => void;
}

export function SupplierReturnRow({
  supplierReturn,
  currentRole,
  hasManagerAccess,
  hasFullAccess,
  onStartSupplierReturnProcess,
}: SupplierReturnRowProps) {
  return (
    <TableRow className="hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20/70 bg-transparent dark:bg-purple-950/20/50">
      <TableCell className="font-medium">
        <span>{supplierReturn.id}</span>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <div className="truncate">{supplierReturn.supplierName}</div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-left">
        <div className="text-sm text-foreground truncate">
          {Array.isArray(supplierReturn.itemsReturned) ? supplierReturn.itemsReturned.length : (typeof supplierReturn.itemsReturned === 'string' ? supplierReturn.itemsReturned.split(',').length : supplierReturn.itemsReturned)}
        </div>
      </TableCell>
      <TableCell>
        <Badge className={`text-xs ${getReturnStatusColor(supplierReturn.returnStatus)} w-20`}>
          <span className="capitalize">{supplierReturn.returnStatus === 'pending' ? 'To-Do' : supplierReturn.returnStatus}</span>
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <Badge className={`text-xs ${getPriorityColor(supplierReturn.priority)} w-16`}>
          {supplierReturn.priority}
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <div className="text-sm text-foreground">
          {typeof supplierReturn.initiatedDate === 'string'
            ? supplierReturn.initiatedDate.split(' ')[0].split('T')[0]
            : new Date(supplierReturn.initiatedDate).toISOString().split('T')[0]
          }
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-0.5">
          {currentRole === "fulfillment-staff" && (
            <>
              {supplierReturn.returnStatus === "pending" && (
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 px-1.5 py-1 h-6 text-xs text-white w-16"
                  onClick={() => onStartSupplierReturnProcess(supplierReturn)}
                >
                  <span className="hidden sm:inline">Start</span>
                </Button>
              )}
              {supplierReturn.returnStatus === "in-progress" && (
                <Button
                  size="sm"
                  variant="outline"
                  className="border-purple-200 dark:border-purple-800 text-foreground hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20 px-1.5 py-1 h-6 text-xs w-16"
                  onClick={() => onStartSupplierReturnProcess(supplierReturn)}
                >
                  <span className="hidden sm:inline">Process</span>
                </Button>
              )}
            </>
          )}

          {hasManagerAccess && (
            <>
              <Button size="sm" className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                <span className="hidden sm:inline">Manage</span>
              </Button>
              <Button variant="outline" size="sm" className="border-purple-200 dark:border-purple-800 text-foreground hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20 px-1.5 py-1 h-6 text-xs w-20">
                <span className="hidden sm:inline">Contact</span>
              </Button>
            </>
          )}

          {hasFullAccess && (
            <Button size="sm" className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
              <span className="hidden sm:inline">Admin</span>
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
