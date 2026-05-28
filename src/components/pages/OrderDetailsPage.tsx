import { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  Package,
  Calendar,
  MapPin,
  User,
  Phone,
  Mail,
  Building,
  Edit,
  AlertCircle,
  CheckCircle,
  Clock,
  Truck,
  History
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Separator } from "../ui/separator";
import { Tooltip, TooltipTrigger, TooltipContent } from "../ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";
import { useOrder, useOrderMutations, useOrderTimeline } from "../../hooks/useOrders";
import { Order as ApiOrder } from "../../api/types/orders.types";

interface OrderDetailsPageProps {
  currentRole: UserRole;
  orderId: string;
  onBack: () => void;
}

interface OrderItem {
  productName: string;
  sku: string;
  quantity: number;
  price: number;
  subtotal: number;
}

interface AssignmentHistory {
  assignedBy: string;
  assignedTo: string;
  assignedAt: string;
  reason: string;
}

interface Order {
  id: string;
  merchantName: string;
  merchantEmail?: string;
  merchantPhone?: string;
  merchantAddress?: string;
  items: number | OrderItem[];
  priority: string;
  status: string;
  assignedTo: string;
  assignedBy?: string;
  assignedAt?: string;
  assignmentHistory?: AssignmentHistory[];
  dueDate: string;
  location: string;
  type: string;
  orderDate?: string;
  subtotal?: number;
  tax?: number;
  shipping?: number;
  total?: number;
}

// Transform API order to local order type
const transformApiOrder = (apiOrder: ApiOrder): Order => {
  return {
    id: apiOrder.id,
    merchantName: apiOrder.merchant?.name || 'Unknown Merchant',
    merchantEmail: apiOrder.merchant?.email,
    merchantPhone: apiOrder.merchant?.phone,
    merchantAddress: apiOrder.merchant?.address
      ? `${apiOrder.merchant.address.street || ''}, ${apiOrder.merchant.address.city || ''}, ${apiOrder.merchant.address.state || ''} ${apiOrder.merchant.address.postal_code || ''}`
      : undefined,
    items: apiOrder.items?.map(item => ({
      productName: item.product_name || item.sku,
      sku: item.sku,
      quantity: item.quantity_ordered,
      price: item.unit_price,
      subtotal: item.quantity_ordered * item.unit_price,
    })) || [],
    priority: apiOrder.priority || 'medium',
    status: apiOrder.status || 'pending',
    assignedTo: apiOrder.assigned_to?.name || 'Unassigned',
    assignedBy: 'System',
    assignedAt: apiOrder.updated_at,
    dueDate: apiOrder.due_date || apiOrder.created_at,
    location: apiOrder.location?.zone || 'Unknown',
    type: apiOrder.type || 'hardware',
    orderDate: apiOrder.created_at,
    subtotal: apiOrder.totals?.subtotal || 0,
    tax: apiOrder.totals?.tax || 0,
    shipping: apiOrder.totals?.shipping || 0,
    total: apiOrder.totals?.total || 0,
  };
};

export function OrderDetailsPage({ currentRole, orderId, onBack }: OrderDetailsPageProps) {
  // API hooks
  const { order: apiOrder, isLoading: isLoadingOrder, error: orderError, refetch } = useOrder(orderId);
  const { assign, cancel, isLoading: isMutating } = useOrderMutations();
  const { timeline, isLoading: isLoadingTimeline } = useOrderTimeline(orderId);

  // Local state for order (with fallback to mock data)
  const [order, setOrder] = useState<Order | null>(null);
  const isLoading = isLoadingOrder || isMutating;

  // Mock data for orders (fallback when API is unavailable)
  const mockOrders: Order[] = [
    {
      id: "ORD-2024-001",
      merchantName: "Sarah Johnson",
      merchantEmail: "sarah.johnson@example.com",
      merchantPhone: "(555) 111-2222",
      merchantAddress: "456 Business Ave, Tech City, CA 94000",
      items: [
        { productName: "POS Terminal", sku: "POS-001", quantity: 2, price: 299.99, subtotal: 599.98 },
        { productName: "Receipt Printer", sku: "PRT-002", quantity: 2, price: 149.99, subtotal: 299.98 },
        { productName: "Barcode Scanner", sku: "SCN-003", quantity: 1, price: 89.99, subtotal: 89.99 }
      ],
      priority: "high",
      status: "in-progress",
      assignedTo: "John Smith",
      assignedBy: "System",
      assignedAt: "2024-01-15T14:00:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "John Smith",
          assignedAt: "2024-01-15T14:00:00Z",
          reason: "Auto-assigned based on skills and workload"
        }
      ],
      dueDate: "01/15/2024 4:30 PM",
      location: "Zone A",
      type: "hardware",
      orderDate: "01/15/2024 2:00 PM",
      subtotal: 989.95,
      tax: 79.20,
      shipping: 15.00,
      total: 1084.15
    },
    {
      id: "ORD-2025-001",
      merchantName: "TechCorp Solutions",
      merchantEmail: "contact@techcorp.com",
      merchantPhone: "(555) 123-4567",
      merchantAddress: "123 Tech Street, Silicon Valley, CA 94025",
      items: [
        { productName: "POS Terminal X1", sku: "POS-X1-001", quantity: 5, price: 299.99, subtotal: 1499.95 },
        { productName: "Receipt Printer", sku: "PRT-R2-002", quantity: 5, price: 149.99, subtotal: 749.95 },
        { productName: "Barcode Scanner", sku: "SCN-B3-003", quantity: 2, price: 89.99, subtotal: 179.98 }
      ],
      priority: "high",
      status: "pending",
      assignedTo: "Admin",
      assignedBy: "System",
      assignedAt: "2025-01-10T10:30:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-10T10:30:00Z",
          reason: "Auto-assigned on order creation"
        }
      ],
      dueDate: "01/15/2025 2:00 PM",
      location: "Zone A",
      type: "hardware",
      orderDate: "01/10/2025 10:30 AM",
      subtotal: 2429.88,
      tax: 194.39,
      shipping: 25.00,
      total: 2649.27
    },
    {
      id: "ORD-2025-008",
      merchantName: "SmartRetail Inc",
      merchantEmail: "orders@smartretail.com",
      merchantPhone: "(555) 234-5678",
      merchantAddress: "456 Retail Avenue, New York, NY 10001",
      items: [
        { productName: "POS Terminal Pro", sku: "POS-PRO-001", quantity: 10, price: 399.99, subtotal: 3999.90 },
        { productName: "Cash Drawer", sku: "CAS-D1-002", quantity: 2, price: 199.99, subtotal: 399.98 }
      ],
      priority: "high",
      status: "pending",
      assignedTo: "Admin",
      assignedBy: "System",
      assignedAt: "2025-01-09T15:15:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-09T15:15:00Z",
          reason: "Auto-assigned on order creation"
        }
      ],
      dueDate: "01/15/2025 2:30 PM",
      location: "Zone A",
      type: "hardware",
      orderDate: "01/09/2025 3:15 PM",
      subtotal: 4399.88,
      tax: 351.99,
      shipping: 35.00,
      total: 4786.87
    },
    {
      id: "ORD-2025-002",
      merchantName: "Retail Express",
      merchantEmail: "support@retailexpress.com",
      merchantPhone: "(555) 345-6789",
      merchantAddress: "789 Commerce Blvd, Chicago, IL 60601",
      items: [
        { productName: "Tablet POS", sku: "TAB-POS-001", quantity: 8, price: 249.99, subtotal: 1999.92 }
      ],
      priority: "medium",
      status: "in-progress",
      assignedTo: "Warehouse Manager 1",
      assignedBy: "Admin",
      assignedAt: "2025-01-11T14:20:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-11T09:45:00Z",
          reason: "Auto-assigned on order creation"
        },
        {
          assignedBy: "Admin",
          assignedTo: "Warehouse Manager 1",
          assignedAt: "2025-01-11T14:20:00Z",
          reason: "Reassigned for workload balancing"
        }
      ],
      dueDate: "01/15/2025 4:00 PM",
      location: "Zone B",
      type: "merchant",
      orderDate: "01/11/2025 9:45 AM",
      subtotal: 1999.92,
      tax: 159.99,
      shipping: 20.00,
      total: 2179.91
    },
    {
      id: "ORD-2025-003",
      merchantName: "Quick Mart",
      merchantEmail: "info@quickmart.com",
      merchantPhone: "(555) 456-7890",
      merchantAddress: "321 Quick Lane, Los Angeles, CA 90001",
      items: [
        { productName: "Mobile POS", sku: "MOB-POS-001", quantity: 15, price: 199.99, subtotal: 2999.85 }
      ],
      priority: "high",
      status: "pending",
      assignedTo: "Admin",
      assignedBy: "System",
      assignedAt: "2025-01-12T11:20:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-12T11:20:00Z",
          reason: "Auto-assigned on order creation"
        }
      ],
      dueDate: "01/15/2025 12:00 PM",
      location: "Zone C",
      type: "hardware",
      orderDate: "01/12/2025 11:20 AM",
      subtotal: 2999.85,
      tax: 239.99,
      shipping: 30.00,
      total: 3269.84
    },
    {
      id: "ORD-2025-004",
      merchantName: "Food Haven",
      merchantEmail: "orders@foodhaven.com",
      merchantPhone: "(555) 567-8901",
      merchantAddress: "654 Food Court, Miami, FL 33101",
      items: [
        { productName: "Kitchen Display System", sku: "KDS-001", quantity: 6, price: 449.99, subtotal: 2699.94 }
      ],
      priority: "low",
      status: "shipped",
      assignedTo: "Warehouse Manager 2",
      assignedBy: "Admin",
      assignedAt: "2025-01-08T14:30:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-08T14:30:00Z",
          reason: "Auto-assigned on order creation"
        },
        {
          assignedBy: "Admin",
          assignedTo: "Warehouse Manager 2",
          assignedAt: "2025-01-08T15:00:00Z",
          reason: "Assigned to specialist for food service equipment"
        }
      ],
      dueDate: "01/14/2025 10:00 AM",
      location: "Dispatch",
      type: "merchant",
      orderDate: "01/08/2025 2:30 PM",
      subtotal: 2699.94,
      tax: 215.99,
      shipping: 40.00,
      total: 2955.93
    },
    {
      id: "ORD-2025-005",
      merchantName: "Digital Store",
      merchantEmail: "admin@digitalstore.com",
      merchantPhone: "(555) 678-9012",
      merchantAddress: "987 Digital Way, Austin, TX 78701",
      items: [
        { productName: "Self-Checkout Kiosk", sku: "SCK-001", quantity: 3, price: 899.99, subtotal: 2699.97 },
        { productName: "Payment Terminal", sku: "PAY-T1-002", quantity: 6, price: 179.99, subtotal: 1079.94 }
      ],
      priority: "medium",
      status: "shipped",
      assignedTo: "Warehouse Manager 3",
      assignedBy: "Admin",
      assignedAt: "2025-01-07T16:45:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-07T16:45:00Z",
          reason: "Auto-assigned on order creation"
        },
        {
          assignedBy: "Admin",
          assignedTo: "Warehouse Manager 3",
          assignedAt: "2025-01-07T17:00:00Z",
          reason: "Assigned to available team member"
        }
      ],
      dueDate: "01/13/2025 3:00 PM",
      location: "Dispatch",
      type: "hardware",
      orderDate: "01/07/2025 4:45 PM",
      subtotal: 3779.91,
      tax: 302.39,
      shipping: 45.00,
      total: 4127.30
    },
    {
      id: "ORD-2025-006",
      merchantName: "Metro Goods",
      merchantEmail: "contact@metrogoods.com",
      merchantPhone: "(555) 789-0123",
      merchantAddress: "147 Metro Plaza, Seattle, WA 98101",
      items: [
        { productName: "Handheld Scanner", sku: "HHS-001", quantity: 4, price: 129.99, subtotal: 519.96 }
      ],
      priority: "high",
      status: "shipped",
      assignedTo: "Warehouse Manager 1",
      assignedBy: "Admin",
      assignedAt: "2025-01-06T13:15:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-06T13:15:00Z",
          reason: "Auto-assigned on order creation"
        },
        {
          assignedBy: "Admin",
          assignedTo: "Warehouse Manager 1",
          assignedAt: "2025-01-06T13:30:00Z",
          reason: "High priority order - assigned to senior manager"
        }
      ],
      dueDate: "01/14/2025 5:00 PM",
      location: "Dispatch",
      type: "hardware",
      orderDate: "01/06/2025 1:15 PM",
      subtotal: 519.96,
      tax: 41.60,
      shipping: 15.00,
      total: 576.56
    },
    {
      id: "ORD-2025-007",
      merchantName: "Urban Market",
      merchantEmail: "sales@urbanmarket.com",
      merchantPhone: "(555) 890-1234",
      merchantAddress: "258 Urban Center, Portland, OR 97201",
      items: [
        { productName: "Weighing Scale", sku: "WS-001", quantity: 10, price: 79.99, subtotal: 799.90 }
      ],
      priority: "low",
      status: "in-progress",
      assignedTo: "Warehouse Manager 2",
      assignedBy: "Admin",
      assignedAt: "2025-01-10T08:00:00Z",
      assignmentHistory: [
        {
          assignedBy: "System",
          assignedTo: "Admin",
          assignedAt: "2025-01-10T08:00:00Z",
          reason: "Auto-assigned on order creation"
        },
        {
          assignedBy: "Admin",
          assignedTo: "Warehouse Manager 2",
          assignedAt: "2025-01-10T09:00:00Z",
          reason: "Reassigned for workload distribution"
        }
      ],
      dueDate: "01/16/2025 11:00 AM",
      location: "Zone B",
      type: "merchant",
      orderDate: "01/10/2025 8:00 AM",
      subtotal: 799.90,
      tax: 63.99,
      shipping: 12.00,
      total: 875.89
    }
  ];

  useEffect(() => {
    // Use API order if available, otherwise fallback to mock data
    if (apiOrder) {
      setOrder(transformApiOrder(apiOrder));
    } else if (orderError || !isLoadingOrder) {
      // Fallback to mock data if API fails or returns no data
      const foundOrder = mockOrders.find(o => o.id === orderId);
      if (foundOrder) {
        setOrder(foundOrder);
      }
    }
  }, [apiOrder, orderError, isLoadingOrder, orderId]);

  // Helper function to determine if an order can be edited
  const canEditOrder = (status: string): boolean => {
    const shippedStatuses = ['shipped', 'delivered', 'in-transit'];
    return !shippedStatuses.includes(status.toLowerCase());
  };

  // Check if current order is editable
  const isOrderEditable = canEditOrder(order?.status || '');

  const handleBack = () => {
    onBack();
  };

  const handleEditOrder = () => {
    if (!isOrderEditable) {
      console.log("Cannot edit shipped, delivered, or in-transit orders");
      return;
    }
    // TODO: Implement edit order modal/functionality
    console.log("Edit order:", orderId);
  };

  const handleReassignOrder = async (newAssignee: string) => {
    if (!order) return;

    // Try API first
    const result = await assign(order.id, {
      assignee_id: newAssignee,
      reason: "Reassigned for workload balancing"
    });

    if (result) {
      // API success - refetch to get updated data
      refetch();
      toast.success(`Order ${order.id} reassigned to ${newAssignee}`);
    } else {
      // Fallback to local update if API fails
      const newAssignment: AssignmentHistory = {
        assignedBy: "Admin",
        assignedTo: newAssignee,
        assignedAt: new Date().toISOString(),
        reason: "Reassigned for workload balancing"
      };

      const updatedOrder = {
        ...order,
        assignedTo: newAssignee,
        assignedBy: "Admin",
        assignedAt: new Date().toISOString(),
        assignmentHistory: [
          ...(order.assignmentHistory || []),
          newAssignment
        ]
      };

      setOrder(updatedOrder);
      toast.success(`Order ${order.id} reassigned to ${newAssignee}`);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string; icon: React.ComponentType<{ className?: string }> }> = {
      pending: { label: "Pending", className: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-300", icon: Clock },
      "in-progress": { label: "In Progress", className: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-300", icon: Package },
      shipped: { label: "Shipped", className: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-300", icon: Truck },
      delivered: { label: "Delivered", className: "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-300", icon: CheckCircle }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge className={`${config.className} px-3 py-1 flex items-center gap-1.5`}>
        <Icon className="h-3.5 w-3.5" />
        {config.label}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig: Record<string, { label: string; className: string }> = {
      high: { label: "High Priority", className: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-300" },
      medium: { label: "Medium Priority", className: "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-300" },
      low: { label: "Low Priority", className: "bg-muted text-foreground border-border" }
    };

    const config = priorityConfig[priority] || priorityConfig.medium;

    return (
      <Badge className={`${config.className} px-3 py-1`}>
        {config.label}
      </Badge>
    );
  };

  const calculateItemsTotal = (items: number | OrderItem[]) => {
    if (typeof items === 'number') {
      return items;
    }
    return items.reduce((sum, item) => sum + item.quantity, 0);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-muted">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-muted-foreground">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-muted">
        <Card className="max-w-md w-full">
          <CardHeader>
            <div className="flex items-center gap-3">
              <AlertCircle className="h-8 w-8 text-red-500" />
              <div>
                <CardTitle>Order Not Found</CardTitle>
                <CardDescription>The order {orderId} could not be found.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button onClick={handleBack} className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Orders
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="min-h-screen bg-muted">
      <div className="mx-auto p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-row items-start md:items-center justify-between gap-4 mb-6">
          <Button
            onClick={handleBack}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
          </Button>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-transparent dark:bg-red-950/20 dark:hover:bg-red-950/20 dark:bg-red-950/20"
            >
              <AlertCircle className="h-4 w-4" />
              Cancel Order
            </Button>
          </div>
        </div>


        {/* Order Header Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <CardTitle className="text-2xl md:text-3xl">{order.id}</CardTitle>
                  {getStatusBadge(order.status)}
                  {getPriorityBadge(order.priority)}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Ordered on {order.orderDate || order.dueDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Due by {order.dueDate}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{order.location}</span>
                </div>
                {currentRole === "super-admin" ? (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Assigned to:</span>
                    <Select value={order.assignedTo} onValueChange={handleReassignOrder}>
                      <SelectTrigger className="w-[200px] h-8">
                        <SelectValue placeholder="Assign to..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Admin">Admin</SelectItem>
                        <SelectItem value="Warehouse Manager 1">Warehouse Manager 1</SelectItem>
                        <SelectItem value="Warehouse Manager 2">Warehouse Manager 2</SelectItem>
                        <SelectItem value="Warehouse Manager 3">Warehouse Manager 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>Assigned to: <span className="font-medium">{order.assignedTo}</span></span>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Merchant Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Merchant Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Merchant Name</p>
                  <p className="font-medium text-lg">{order.merchantName}</p>
                </div>

                {order.merchantEmail && (
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a href={`mailto:${order.merchantEmail}`} className="text-blue-600 hover:underline">
                        {order.merchantEmail}
                      </a>
                    </div>
                  </div>
                )}

                {order.merchantPhone && (
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a href={`tel:${order.merchantPhone}`} className="text-blue-600 hover:underline">
                        {order.merchantPhone}
                      </a>
                    </div>
                  </div>
                )}

                {order.merchantAddress && (
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <p className="text-foreground">{order.merchantAddress}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Order Items
                </CardTitle>
                <CardDescription>
                  {calculateItemsTotal(order.items)} item(s) total
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted hover:bg-muted">
                        <TableHead>Product Name</TableHead>
                        <TableHead>SKU</TableHead>
                        <TableHead>Qty</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Subtotal</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {Array.isArray(order.items) ? (
                        order.items.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium text-muted-foreground">{item.productName}</TableCell>
                            <TableCell className="text-muted-foreground">{item.sku}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>${item.price.toFixed(2)}</TableCell>
                            <TableCell className="font-medium">${item.subtotal.toFixed(2)}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} className="text-muted-foreground">
                            {order.items} items (details not available)
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${(order.subtotal || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">${(order.tax || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">${(order.shipping || 0).toFixed(2)}</span>
                  </div>

                  <Separator className="my-2" />

                  <div className="flex justify-between text-base">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-lg">${(order.total || 0).toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Information */}
            <Card>
              <CardHeader>
                <CardTitle>Order Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Order Type</p>
                  <p className="font-medium capitalize">{order.type}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Order Status</p>
                  <div className="mt-1">{getStatusBadge(order.status)}</div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Priority Level</p>
                  <div className="mt-1">{getPriorityBadge(order.priority)}</div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Warehouse Location</p>
                  <p className="font-medium">{order.location}</p>
                </div>
              </CardContent>
            </Card>

            {/* Order Timeline (Placeholder) */}
            <Card>
              <CardHeader>
                <CardTitle>Order Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-transparent dark:bg-blue-950/30 p-1 mt-0.5">
                      <CheckCircle className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Order Placed</p>
                      <p className="text-muted-foreground text-xs">{order.orderDate || order.dueDate}</p>
                    </div>
                  </div>

                  {order.status !== "pending" && (
                    <div className="flex items-start gap-3">
                      <div className="rounded-full bg-transparent dark:bg-blue-950/30 p-1 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Processing Started</p>
                        <p className="text-muted-foreground text-xs">Assigned to {order.assignedTo}</p>
                      </div>
                    </div>
                  )}

                  {order.status === "shipped" && (
                    <div className="flex items-start gap-3">
                      <div className="rounded-full bg-transparent dark:bg-blue-950/30 p-1 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Order Shipped</p>
                        <p className="text-muted-foreground text-xs">In transit to merchant</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Assignment History */}
            {(currentRole === "warehouse-manager" || currentRole === "super-admin") && order.assignmentHistory && order.assignmentHistory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5" />
                    Assignment History
                  </CardTitle>
                  <CardDescription>
                    Track all assignment changes for this order
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {order.assignmentHistory.map((assignment, index) => (
                      <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b last:border-b-0 last:pb-0">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="rounded-full bg-transparent dark:bg-blue-950/30 p-1.5 mt-0.5">
                            <User className="h-3.5 w-3.5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">
                              Assigned to <span className="text-blue-600">{assignment.assignedTo}</span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">by {assignment.assignedBy}</p>
                            <p className="text-xs text-muted-foreground mt-1 italic">{assignment.reason}</p>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground sm:text-right ml-10 sm:ml-0">
                          {new Date(assignment.assignedAt).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
