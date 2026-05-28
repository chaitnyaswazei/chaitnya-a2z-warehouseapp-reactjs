export interface OrderItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  location: string;
  status: "pending" | "picked" | "packed";
  pickTime?: string;
  notes?: string;
}

export interface Order {
  id: string;
  merchantName: string;
  status: "pending" | "picking" | "packing" | "packed" | "shipped";
  priority: "low" | "medium" | "high";
  items: OrderItem[];
  totalItems: number;
  completedItems: number;
  assignedTo: string;
  startTime: string;
  estimatedCompletion: string;
  specialInstructions?: string;
  merchantAddress: string;
  merchantPhone: string;
  shippingMethod: string;
  trackingNumber?: string;
  signature?: string;
  signatureTimestamp?: string;
  signedBy?: string;
  totalAmount?: number;
  orderId?: string;
  shippedAt?: string;
}

export interface DeliveryPartner {
  id: string;
  name: string;
  displayName: string;
  basePrice: number;
  deliveryTime: string;
  deliveryDays: number;
  slaCompliance: number;
  features: string[];
  recommended?: boolean;
  fastestDelivery?: boolean;
  bestValue?: boolean;
  rateType: string;
  weightSurcharge?: number;
  insuranceIncluded: boolean;
  trackingIncluded: boolean;
}

export interface ItemDetails {
  id: string;
  sku: string;
  name: string;
  quantity?: number;
  location?: string;
  status?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface ScanResult {
  scannedCode: string;
  itemFound: boolean;
  itemDetails?: ItemDetails;
  validationStatus: 'success' | 'error' | 'warning';
  message: string;
}

export interface NotificationRecord {
  id: string;
  channel: string;
  sentAt: string;
  status: "sent" | "delivered" | "failed";
  recipient: string;
}

export interface RescheduleRecord {
  id: string;
  oldDate: string;
  newDate: string;
  reason: string;
  timestamp: string;
  requestedBy: string;
  status: "pending" | "confirmed" | "cancelled";
}

export const deliveryPartners: DeliveryPartner[] = [
  {
    id: "fedex-express",
    name: "FedEx Express",
    displayName: "FedEx Express (2-day)",
    basePrice: 24.99,
    deliveryTime: "2 business days",
    deliveryDays: 2,
    slaCompliance: 98.5,
    features: ["Signature required", "Insurance included", "Real-time tracking"],
    recommended: true,
    rateType: "Standard",
    insuranceIncluded: true,
    trackingIncluded: true
  },
  {
    id: "ups-next-day",
    name: "UPS",
    displayName: "UPS Next Day",
    basePrice: 45.99,
    deliveryTime: "Next business day",
    deliveryDays: 1,
    slaCompliance: 99.2,
    features: ["Next day delivery", "Morning delivery option", "Premium tracking"],
    fastestDelivery: true,
    rateType: "Express",
    weightSurcharge: 2.50,
    insuranceIncluded: true,
    trackingIncluded: true
  },
  {
    id: "dhl-same-day",
    name: "DHL",
    displayName: "DHL Same Day",
    basePrice: 89.99,
    deliveryTime: "Same day",
    deliveryDays: 0,
    slaCompliance: 97.8,
    features: ["Same day delivery", "4-hour delivery window", "Direct delivery"],
    rateType: "Premium",
    weightSurcharge: 5.00,
    insuranceIncluded: true,
    trackingIncluded: true
  },
  {
    id: "usps-priority",
    name: "USPS",
    displayName: "USPS Priority",
    basePrice: 18.99,
    deliveryTime: "2-3 business days",
    deliveryDays: 3,
    slaCompliance: 95.2,
    features: ["Cost effective", "PO Box delivery", "Standard tracking"],
    bestValue: true,
    rateType: "Economy",
    insuranceIncluded: false,
    trackingIncluded: true
  }
];

export const mockOrder: Order = {
  id: "ORD-2024-001",
  orderId: "ORD-2024-001",
  merchantName: "TechCorner Electronics",
  status: "packing",
  priority: "high",
  totalAmount: 2847.99,
  items: [
    {
      id: "ITM-001",
      sku: "POS-TERM-001",
      name: "POS Terminal - Clover Station Pro",
      quantity: 2,
      location: "A1-B3",
      status: "picked",
      pickTime: "2024-01-15 14:30",
      notes: "Handle with care - electronics"
    },
    {
      id: "ITM-002",
      sku: "CARD-READ-001",
      name: "Card Reader - Square Terminal",
      quantity: 1,
      location: "B2-C1",
      status: "picked",
      pickTime: "2024-01-15 14:45"
    },
    {
      id: "ITM-003",
      sku: "PRINT-001",
      name: "Receipt Printer - Star TSP143",
      quantity: 1,
      location: "C1-A2",
      status: "pending"
    },
    {
      id: "ITM-004",
      sku: "CASH-DRAW-001",
      name: "Cash Drawer - APG Series 4000",
      quantity: 1,
      location: "A3-D1",
      status: "picked",
      pickTime: "2024-01-15 15:00"
    }
  ],
  totalItems: 5,
  completedItems: 3,
  assignedTo: "John Smith",
  startTime: "2024-01-15 14:00",
  estimatedCompletion: "2024-01-15 16:30",
  specialInstructions: "Merchant requested expedited shipping. Handle electronics carefully.",
  merchantAddress: "123 Business St, Downtown, NY 10001",
  merchantPhone: "(555) 123-4567",
  shippingMethod: "Express Shipping",
  trackingNumber: "TRK-2024-001-ABC"
};
