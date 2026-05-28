import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { TableCell, TableRow } from "../../ui/table";
import { UserRole } from "../../../App";
import { ExchangeOrder } from "./types";
import { getStatusColor, getPriorityColor } from "./utils";

interface ExchangeOrderRowProps {
  exchangeOrder: ExchangeOrder;
  currentRole: UserRole;
  hasManagerAccess: boolean;
  hasFullAccess: boolean;
}

export function ExchangeOrderRow({
  exchangeOrder,
  currentRole,
  hasManagerAccess,
  hasFullAccess,
}: ExchangeOrderRowProps) {
  return (
    <TableRow className="hover:bg-indigo-50 dark:hover:bg-indigo-950/20 dark:bg-indigo-950/20/70 bg-transparent dark:bg-indigo-950/20/50">
      <TableCell className="font-medium">
        <div className="flex items-center gap-2">
          <span>{exchangeOrder.id}</span>
          <Badge className="text-[10px] bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400">
            Exchange
          </Badge>
        </div>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <div className="truncate">{exchangeOrder.merchantName}</div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-left">
        <div className="text-sm text-foreground truncate">
          {exchangeOrder.items}
        </div>
      </TableCell>
      <TableCell>
        <Badge className={`text-xs ${getStatusColor(exchangeOrder.status)} w-20`}>
          <span className="capitalize">{exchangeOrder.status === 'pending' ? 'To-Do' : exchangeOrder.status}</span>
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <Badge className={`text-xs ${getPriorityColor(exchangeOrder.priority)} w-16`}>
          {exchangeOrder.priority}
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <div className="text-sm text-foreground">
          {exchangeOrder.dueDate.split(' ')[0]}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-0.5">
          {currentRole === "fulfillment-staff" && exchangeOrder.status === "pending" && (
            <Button
              size="sm"
              onClick={() => {
                toast.info("Exchange order workflow", {
                  description: `Starting exchange fulfillment for ${exchangeOrder.id}`
                });
              }}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 px-1.5 py-1 h-6 text-xs text-white w-16"
            >
              <span className="hidden sm:inline">Start</span>
            </Button>
          )}

          {hasManagerAccess && (
            <>
              <Button size="sm" className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
                <span className="hidden sm:inline">Manage</span>
              </Button>
              <Button variant="outline" size="sm" className="border-indigo-200 text-foreground hover:bg-transparent dark:bg-indigo-950/20 px-1.5 py-1 h-6 text-xs w-20">
                <span className="hidden sm:inline">Track</span>
              </Button>
            </>
          )}

          {hasFullAccess && (
            <Button size="sm" className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16">
              <span className="hidden sm:inline">Admin</span>
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
