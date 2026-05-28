import { Package, Users, RefreshCw, FileText } from "lucide-react";
import { Button } from "../../ui/button";
import { toast } from "sonner";
import { UserRole } from "../../../App";

interface OrderActionsProps {
  currentRole: UserRole;
  hasManagerAccess: boolean;
  onCreateOrder?: () => void;
  onReturnOrder?: () => void;
  onTaskAssignment?: () => void;
  onReports?: () => void;
}

export function OrderActions({
  currentRole,
  hasManagerAccess,
  onCreateOrder,
  onReturnOrder,
  onTaskAssignment,
  onReports,
}: OrderActionsProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <Package className="w-4 h-4 text-white" />
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
            Order Management
          </h1>
          <p className="text-sm text-muted-foreground font-medium leading-tight">
            {hasManagerAccess ? "Order validation, task assignment, and team coordination" : "Pick, Pack and Ship"}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        {hasManagerAccess && (
          <>
            <Button variant="outline" onClick={onTaskAssignment}>
              <Users className="w-4 h-4 mr-2" />
              Assign Tasks
            </Button>
            <Button variant="outline" onClick={() => toast.success("Data refreshed")}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" onClick={onReports}>
              <FileText className="w-4 h-4 mr-2" />
              Reports
            </Button>
          </>
        )}
        {currentRole === "fulfillment-staff" && (
          <Button
            variant="outline"
            onClick={onCreateOrder}
          >
            Create Order
          </Button>
        )}
        <Button
          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90 transition-opacity"
          onClick={onReturnOrder}
        >
          Return Order
        </Button>
      </div>
    </div>
  );
}
