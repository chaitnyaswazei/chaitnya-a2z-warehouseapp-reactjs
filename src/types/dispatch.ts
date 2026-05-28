export type ShipmentStatus = 'pending' | 'in-transit' | 'out-for-delivery' | 'delivered' | 'failed';

export interface Shipment {
  id: string;
  orderId: string;
  trackingNumber: string;
  carrier: string;
  status: ShipmentStatus;
  estimatedDelivery: string;
  actualDelivery?: string;
  weight?: number;
  dimensions?: { length: number; width: number; height: number };
}

export interface Route {
  id: string;
  driverId: string;
  driverName: string;
  stops: RouteStop[];
  status: 'planned' | 'in-progress' | 'completed';
  startTime?: string;
  endTime?: string;
  totalDistance?: number;
}

export interface RouteStop {
  id: string;
  orderId: string;
  address: string;
  estimatedArrival: string;
  actualArrival?: string;
  status: 'pending' | 'completed' | 'skipped';
  sequence: number;
}
