import { useState, useEffect } from "react";
import { Package, Clock, ShieldAlert, X, ArrowLeft } from "lucide-react";
import { Button } from "../../ui/button";
import { Order } from "./types";
import { formatTime } from "./utils";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface OrderWorkflowHeaderProps {
  order: Order;
  elapsedTime: number;
  onBack?: () => void;
  onBlockOrder: () => void;
  onCancelOrder: () => void;
}

export function OrderWorkflowHeader({
  order,
  elapsedTime,
  onBack,
  onBlockOrder,
  onCancelOrder
}: OrderWorkflowHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <Package className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
              Order Workflow: {order.id}
            </h1>
            <div className="flex items-center gap-2 px-3 py-1 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-lg font-mono font-bold text-blue-900">
                {formatTime(elapsedTime)}
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-medium leading-tight mt-1">
            {order.merchantName} • {order.merchantName}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          onClick={onBlockOrder}
          className="border-amber-200 text-amber-700 hover:bg-amber-50 hover:text-amber-800"
          disabled={order.status === "shipped"}
        >
          <ShieldAlert className="w-4 h-4 mr-2" />
          Block Order
        </Button>
        <Button
          variant="outline"
          onClick={onCancelOrder}
          className="border-red-200 dark:border-red-800 text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20 hover:text-red-800 dark:text-red-400"
          disabled={order.status === "shipped"}
        >
          <X className="w-4 h-4 mr-2" />
          Cancel Order
        </Button>
        {onBack && (
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Orders
          </Button>
        )}
      </div>
    </div>
  );
}
