import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter
} from "../../ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { AlertCircle, Package, Eye, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../../ui/utils";

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  inStock: number;
  reserved: number;
  available: number;
  location: string;
  status: string;
}

interface InventoryActionFlowProps {
  item: InventoryItem | null;
  open: boolean;
  onClose: () => void;
  onMarkDamaged: (item: InventoryItem) => void;
  onReturnToSupplier: (item: InventoryItem) => void;
  onViewDetails: (item: InventoryItem) => void;
}

export function InventoryActionFlow({
  item,
  open,
  onClose,
  onMarkDamaged,
  onReturnToSupplier,
  onViewDetails
}: InventoryActionFlowProps) {
  if (!item) return null;

  const getStockStatus = (status: string) => {
    switch (status) {
      case "in-stock": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "low-stock": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "out-of-stock": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStockIcon = (status: string) => {
    switch (status) {
      case "in-stock": return <TrendingUp className="w-4 h-4" />;
      case "low-stock": return <AlertCircle className="w-4 h-4" />;
      case "out-of-stock": return <TrendingDown className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const isOutOfStock = item.inStock === 0;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogTitle className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
            <Package className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <span>Inventory Actions</span>
            <p className="text-sm font-normal text-muted-foreground mt-0.5">{item.name}</p>
          </div>
        </DialogTitle>
        <DialogDescription className="sr-only">
          Choose an action to perform on this inventory item
        </DialogDescription>

        <DialogBody>
          <div className="space-y-6">
            {/* Item Details Card */}
            <Card className="border-indigo-200 dark:border-indigo-800 bg-transparent dark:bg-indigo-950/20/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Item Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">SKU:</span>
                    <span className="ml-2 font-medium text-foreground">{item.sku}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Category:</span>
                    <span className="ml-2 font-medium text-foreground capitalize">{item.category}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">In Stock:</span>
                    <span className="ml-2 font-medium text-foreground">{item.inStock}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Reserved:</span>
                    <span className="ml-2 font-medium text-foreground">{item.reserved}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Available:</span>
                    <span className="ml-2 font-medium text-foreground">{item.available}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <span className="ml-2 font-medium text-foreground">{item.location}</span>
                  </div>
                </div>
                <div className="pt-2 flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  <Badge className={cn("text-xs", getStockStatus(item.status))}>
                    <span className="flex items-center gap-1">
                      {getStockIcon(item.status)}
                      <span className="capitalize">{item.status.replace('-', ' ')}</span>
                    </span>
                  </Badge>
                </div>

                {/* Out of Stock Warning */}
                {isOutOfStock && (
                  <div className="mt-3 p-2 rounded-md bg-transparent dark:bg-red-950/20 border border-red-200 dark:border-red-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-red-800 dark:text-red-400">
                      This item is currently out of stock. Some actions may not be available.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Cards */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Available Actions</h3>

              {/* Mark as Damaged */}
              <button
                onClick={() => {
                  onMarkDamaged(item);
                }}
                className={cn(
                  "w-full p-4 rounded-lg border-2 text-left transition-all",
                  "border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20/50 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20 hover:border-red-300",
                  "focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-transparent dark:bg-red-950/30 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-red-900">Mark as Damaged</h4>
                    <p className="text-xs text-red-700 mt-1">
                      Mark this item as damaged or obsolete for proper disposal handling
                    </p>
                  </div>
                </div>
              </button>

              {/* Return to Supplier */}
              <button
                onClick={() => {
                  onReturnToSupplier(item);
                }}
                className={cn(
                  "w-full p-4 rounded-lg border-2 text-left transition-all",
                  "border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20/50 hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300",
                  "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-lg">
                    <Package className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-blue-900">Return to Supplier</h4>
                    <p className="text-xs text-blue-700 mt-1">
                      Create a supplier return order for defective or incorrect items
                    </p>
                  </div>
                </div>
              </button>

              {/* View Full Details */}
              <button
                onClick={() => {
                  onViewDetails(item);
                }}
                className={cn(
                  "w-full p-4 rounded-lg border-2 text-left transition-all",
                  "border-border bg-muted/50 hover:bg-muted hover:border-border",
                  "focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <Eye className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-foreground">View Full Details</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Open comprehensive item information and analytics dashboard
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </DialogBody>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
