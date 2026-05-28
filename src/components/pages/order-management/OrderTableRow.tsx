import { X, MoreVertical } from "lucide-react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { TableCell, TableRow } from "../../ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { UserRole } from "../../../App";
import { Order } from "./types";
import { getStatusColor, getPriorityColor } from "./utils";

interface OrderTableRowProps {
  order: Order;
  currentRole: UserRole;
  hasManagerAccess: boolean;
  hasFullAccess: boolean;
  onStart: (order: Order) => void;
  onContinue: (order: Order) => void;
  onViewShipping: (order: Order) => void;
  onManage: (order: Order) => void;
  onTrack: (order: Order) => void;
  onCancel: (order: Order) => void;
  onAdmin: (order: Order) => void;
  onQuickCancel: (order: Order) => void;
}

export function OrderTableRow({
  order,
  currentRole,
  hasManagerAccess,
  hasFullAccess,
  onStart,
  onContinue,
  onViewShipping,
  onManage,
  onTrack,
  onCancel,
  onAdmin,
  onQuickCancel,
}: OrderTableRowProps) {
  return (
    <TableRow className="hover:bg-muted/50">
      <TableCell className="font-medium">
        <span>{order.id}</span>
      </TableCell>
      <TableCell className="hidden sm:table-cell">
        <div className="truncate">{order.merchantName}</div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-left">
        <div className="truncate">4</div>
      </TableCell>
      <TableCell>
        <Badge className={`text-xs ${getStatusColor(order.status)} w-20`}>
          <span className="capitalize">{order.status === 'pending' ? 'To-Do' : order.status}</span>
        </Badge>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-left">
        <Badge className={`text-xs ${getPriorityColor(order.priority)} w-16`}>
          {order.priority}
        </Badge>
      </TableCell>
      {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
        <TableCell className="hidden xl:table-cell">
          <div className="flex items-center gap-2">
            <span className="text-sm text-foreground">{order.assignedTo}</span>
          </div>
        </TableCell>
      )}
      <TableCell className="hidden lg:table-cell text-left">
        <div className="text-sm text-foreground">
          {typeof order.dueDate === 'string'
            ? order.dueDate.split(' ')[0].split('T')[0]
            : new Date(order.dueDate).toISOString().split('T')[0]
          }
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-0.5">
          {order.status === "pending" && (
            <Button
              size="sm"
              onClick={() => onStart(order)}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 w-16 px-2 py-1 h-7 text-xs"
            >
              Start
            </Button>
          )}
          {order.status === "in-progress" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onContinue(order)}
              className="w-16 px-2 py-1 h-7 text-xs"
            >
              Continue
            </Button>
          )}
          {currentRole === "fulfillment-staff" && order.status === "shipped" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onViewShipping(order)}
              className="px-1.5 py-1 h-6 text-xs border-green-200 dark:border-green-800 text-foreground hover:bg-green-50 dark:hover:bg-green-950/20 dark:bg-green-950/20 w-16"
            >
              <span className="hidden sm:inline">View</span>
            </Button>
          )}

          {hasManagerAccess && (
            <>
              <Button
                size="sm"
                onClick={() => onManage(order)}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 px-1.5 py-1 h-6 text-xs w-16"
              >
                <span className="hidden sm:inline">Manage</span>
              </Button>
              <Button variant="outline" size="sm" onClick={() => onTrack(order)} className="px-1.5 py-1 h-6 text-xs w-16">
                <span className="hidden sm:inline">Track</span>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onCancel(order)}
                className="border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-transparent dark:hover:bg-red-950/20 px-1.5 py-1 h-6 text-xs w-16"
              >
                <X className="w-3 h-3 sm:mr-1" />
                <span className="hidden sm:inline">Cancel</span>
              </Button>
            </>
          )}

          {hasFullAccess && (
            <Button
              size="sm"
              onClick={() => onAdmin(order)}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 px-1.5 py-1 h-6 text-xs w-16"
            >
              <span className="hidden sm:inline">Admin</span>
            </Button>
          )}

          {hasManagerAccess && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => onQuickCancel(order)}
                >
                  <X className="mr-2 h-4 w-4" />
                  Cancel Order
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
