export const defaultShipmentData = {
  id: "SHIP-2024-001",
  orderNumber: "ORD-789456",
  trackingNumber: "TRK789456123",
  merchant: "TechCorp Solutions",
  merchantContact: "support@techcorp.com",
  merchantName: "Sarah Johnson",
  merchantPhone: "+1 (555) 987-6543",
  merchantEmail: "sarah.johnson@techcorp.com",
  destination: "123 Business Ave, San Francisco, CA 94105",
  origin: "A2Z POS Warehouse, 456 Industrial Blvd, San Francisco, CA 94107",
  status: "in-transit",
  priority: "high",
  driver: "Mike Rodriguez",
  driverPhone: "+1 (555) 123-4567",
  driverEmail: "mike.rodriguez@a2zpos.com",
  vehicle: "VAN-004",
  vehicleType: "Ford Transit Van",
  licensePlate: "CA-789-ABC",
  packages: 3,
  totalWeight: "45.2 lbs",
  totalValue: "$2,847.99",
  dimensions: "24\" x 18\" x 12\"",
  estimatedDelivery: "Today 3:30 PM",
  scheduledDelivery: "Today 2:00 PM - 4:00 PM",
  distance: "12.5 km",
  route: "Route A",
  dispatchTime: "10:30 AM",
  createdDate: "2024-01-15",
  updatedDate: "2024-01-15 15:25:00",
  specialInstructions: "Handle with care - contains sensitive equipment. Merchant prefers rear entrance delivery.",
  insurance: "$5,000",
  signatureRequired: true,
  photosRequired: true
};

export const packageDetails = [
  {
    id: "PKG-001",
    description: "POS Terminal - Clover Station",
    weight: "18.5 lbs",
    dimensions: "12\" x 8\" x 6\"",
    value: "$1,299.00",
    fragile: true,
    hazardous: false
  },
  {
    id: "PKG-002", 
    description: "Receipt Printer - Epson TM-T88V",
    weight: "15.3 lbs",
    dimensions: "8\" x 6\" x 4\"",
    value: "$249.99",
    fragile: false,
    hazardous: false
  },
  {
    id: "PKG-003",
    description: "Cash Drawer & Accessories",
    weight: "11.4 lbs",
    dimensions: "16\" x 12\" x 4\"",
    value: "$1,298.00",
    fragile: false,
    hazardous: false
  }
];

export const statusHistory = [
  {
    id: 1,
    status: "Created",
    timestamp: "2024-01-15 08:00:00",
    location: "A2Z POS Warehouse",
    user: "System",
    notes: "Shipment created from order ORD-789456"
  },
  {
    id: 2,
    status: "Prepared",
    timestamp: "2024-01-15 09:15:00", 
    location: "A2Z POS Warehouse",
    user: "John Smith",
    notes: "All packages prepared and labeled"
  },
  {
    id: 3,
    status: "Loaded",
    timestamp: "2024-01-15 10:30:00",
    location: "A2Z POS Distribution Center",
    user: "Mike Rodriguez",
    notes: "Loaded onto vehicle VAN-004 for delivery"
  },
  {
    id: 4,
    status: "In Transit",
    timestamp: "2024-01-15 11:15:00",
    location: "En route",
    user: "System",
    notes: "Vehicle departed for delivery route"
  },
  {
    id: 5,
    status: "Delivery Attempted",
    timestamp: "2024-01-15 14:30:00",
    location: "Merchant Address",
    user: "Mike Rodriguez",
    notes: "First delivery attempt - merchant not available, left notice"
  }
];

export const deliveryDocuments = [
  {
    id: 1,
    name: "Delivery Receipt",
    type: "PDF",
    size: "245 KB",
    uploadedBy: "Mike Rodriguez",
    uploadedAt: "2024-01-15 14:35:00",
    url: "#"
  },
  {
    id: 2,
    name: "Package Photos",
    type: "ZIP",
    size: "1.2 MB", 
    uploadedBy: "Mike Rodriguez",
    uploadedAt: "2024-01-15 14:32:00",
    url: "#"
  },
  {
    id: 3,
    name: "Delivery Instructions",
    type: "PDF",
    size: "89 KB",
    uploadedBy: "Sarah Johnson",
    uploadedAt: "2024-01-15 13:45:00",
    url: "#"
  }
];

export const financialDetails = {
  subtotal: "$2,847.99",
  tax: "$227.84",
  shipping: "$25.00",
  insurance: "$15.00",
  total: "$3,115.83",
  paymentMethod: "Corporate Credit Card",
  paymentStatus: "Paid",
  invoiceNumber: "INV-2024-001",
  costCenter: "IT Equipment"
};
