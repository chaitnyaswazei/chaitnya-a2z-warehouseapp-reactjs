import { useState, useEffect } from "react";
import { CheckCircle, Package, MapPin } from "lucide-react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Order } from "./types";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface OrderPickingSectionProps {
  order: Order;
  onItemAction: (itemId: string, action: "pick" | "pack") => void;
}

export function OrderPickingSection({ order, onItemAction }: OrderPickingSectionProps) {
  return (
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead className="bg-muted border-b">
                <tr>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground w-[35%]">Item</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground w-[20%]">Qty</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground w-[20%]">Location</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground w-[20%]">Status</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground w-[15%]">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {order.items
                  .sort((a, b) => {
                    // Sort by zone, then by aisle for optimal picking
                    const getZone = (location: string) => location.split('-')[0];
                    const getAisle = (location: string) => location.split('-')[1];

                    if (getZone(a.location) !== getZone(b.location)) {
                      return getZone(a.location).localeCompare(getZone(b.location));
                    }
                    return getAisle(a.location).localeCompare(getAisle(b.location));
                  })
                  .map((item) => {
                    return (
                      <tr key={item.id} className="hover:bg-muted transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-medium text-foreground text-sm">{item.name}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-foreground">{item.quantity}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-purple-600" />
                            <span className="font-semibold text-foreground">{item.location}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={`${
                            item.status === "picked" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800" :
                            item.status === "packed" ? "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800" :
                            "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800"
                          }`}>
                            {item.status === "picked" ? "Picked" :
                             item.status === "packed" ? "Packed" : "Pending"}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          {item.status === "pending" && (
                            <Button
                              size="sm"
                              onClick={() => onItemAction(item.id, "pick")}
                              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 h-7 text-xs"
                            >
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Pick
                            </Button>
                          )}

                          {item.status === "picked" && (
                            <Button
                              size="sm"
                              onClick={() => onItemAction(item.id, "pack")}
                              className="bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90 text-white h-7 text-xs"
                            >
                              <Package className="w-3 h-3 mr-1" />
                              Pack
                            </Button>
                          )}

                          {item.status === "packed" && (
                            <CheckCircle className="w-5 h-5 text-purple-600" />
                          )}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
  );
}
