import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  MapPin,
  Truck,
  Package,
  CheckCircle,
  X,
  Clock,
  Phone,
  Navigation
} from "lucide-react";
import { UserRole } from "../../../App";

interface Order {
  id: string;
  merchantName?: string;
  status?: string;
  dueDate?: string;
  items?: number;
}

interface OrderTrackingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: UserRole;
}

export function OrderTrackingFlow({ open, onOpenChange, order, currentRole }: OrderTrackingFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  if (!open || !order) return null;

  const trackingEvents = [
    { time: "10:30 AM", status: "Order Shipped", location: "Warehouse", icon: Package },
    { time: "11:45 AM", status: "In Transit", location: "Distribution Center", icon: Truck },
    { time: "2:15 PM", status: "Out for Delivery", location: "Local Facility", icon: Navigation },
    { time: "Expected", status: "Delivered", location: "Merchant Address", icon: CheckCircle }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Order Tracking</h2>
              <p className="text-sm text-muted-foreground">Order {order?.id}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              <Card>
                <CardHeader>
                  <CardTitle>Tracking Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <AsyncDataContainer
                    isLoading={isLoading}
                    isEmpty={trackingEvents.length === 0}
                    error={error ? toAppError(error) : null}
                    skeletonType="list"
                    skeletonCount={4}
                    emptyState={{
                      icon: MapPin,
                      title: "No Tracking Events",
                      description: "No tracking information available for this order",
                      variant: "default" as const,
                    }}
                  >
                    <div className="space-y-4">
                      {trackingEvents.map((event, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            index < 2 ? 'bg-transparent dark:bg-green-950/30' : 'bg-muted'
                          }`}>
                            <event.icon className={`w-4 h-4 ${
                              index < 2 ? 'text-green-600' : 'text-muted-foreground'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{event.status}</div>
                            <div className="text-sm text-muted-foreground">{event.location}</div>
                          </div>
                          <div className="text-sm text-muted-foreground">{event.time}</div>
                        </div>
                      ))}
                    </div>
                  </AsyncDataContainer>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </div>

        <div className="border-t p-6">
          <Button onClick={() => onOpenChange(false)} className="w-full">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
