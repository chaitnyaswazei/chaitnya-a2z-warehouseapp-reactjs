import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Truck,
  User,
  Package,
  Phone,
  Eye,
  UserCheck,
  Settings
} from "lucide-react";
import { getStatusColor, getStatusIcon, getPriorityColor } from "./dispatchUtils";
import { UserRole } from "../../App";

interface ShipmentItemProps {
  shipment: {
    id: string;
    orderNumber: string;
    merchant: string;
    driver: string;
    vehicle: string;
    packages: number;
    destination: string;
    distance: string;
    estimatedDelivery: string;
    status: string;
    priority: string;
    trackingNumber: string;
    departureTime: string;
    route: string;
    contact: string;
    notes: string;
    assignedBy: string;
  };
  currentRole: UserRole;
}

export function ShipmentItem({ shipment, currentRole }: ShipmentItemProps) {
  const StatusIcon = getStatusIcon(shipment.status);

  const getShipmentActions = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return (
          <Button variant="outline" size="sm">
            <Eye className="w-4 h-4 mr-1" />
            Track
          </Button>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <UserCheck className="w-4 h-4 mr-1" />
              Reassign
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-1" />
              Monitor
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-1" />
              Configure
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-1" />
              Details
            </Button>
          </div>
        );
      default:
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-1" />
              Track
            </Button>
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4 mr-1" />
              Contact
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="p-4 hover:bg-muted/50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
            <Truck className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">{shipment.id}</span>
              <Badge className={`text-xs ${getStatusColor(shipment.status)}`}>
                <StatusIcon className="w-3 h-3 mr-1" />
                <span className="capitalize">{shipment.status.replace('-', ' ')}</span>
              </Badge>
              <Badge className={`text-xs ${getPriorityColor(shipment.priority)}`}>
                {shipment.priority.toUpperCase()}
              </Badge>
            </div>
            <span className="text-sm text-muted-foreground">{shipment.orderNumber} • {shipment.merchant}</span>
            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
              {currentRole !== "fulfillment-staff" && (
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {shipment.driver}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Truck className="w-3 h-3" />
                {shipment.vehicle}
              </span>
              <span className="flex items-center gap-1">
                <Package className="w-3 h-3" />
                {shipment.packages} packages
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-sm font-medium text-foreground">{shipment.distance}</div>
            <div className="text-xs text-muted-foreground">Distance</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-foreground">{shipment.estimatedDelivery}</div>
            <div className="text-xs text-muted-foreground">ETA</div>
          </div>
          <div className="text-right max-w-48">
            <div className="text-sm font-medium text-foreground truncate">{shipment.destination}</div>
            <div className="text-xs text-muted-foreground">Destination</div>
          </div>
          {getShipmentActions()}
        </div>
      </div>
      {shipment.notes && (
        <div className="mt-2 ml-14 text-xs text-muted-foreground bg-muted p-2 rounded">
          <strong>Notes:</strong> {shipment.notes}
        </div>
      )}
    </div>
  );
}
