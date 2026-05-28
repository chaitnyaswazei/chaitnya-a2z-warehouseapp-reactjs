import { useState, useEffect } from 'react';
import { Package, Search, Filter, Plus, Clock, CheckCircle, XCircle, AlertTriangle, Eye, Edit, UserCheck, Settings, RefreshCw, MapPin, User, Calendar, DollarSign, TrendingUp, AlertCircle, FileText, Truck, ChevronRight, MoreHorizontal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from "../ui/dialog";
import { ScrollArea } from "../ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import { UserRole } from "../../App";
import { AsyncDataContainer } from "../ui/async-data-container";

interface HardwareOrdersPageProps {
  currentRole: UserRole;
}

interface OrderItem {
  name: string;
  quantity: number;
  status: string;
}

interface TimelineStage {
  stage: string;
  completed: boolean;
  time: string | null;
}

interface MerchantContact {
  name: string;
  phone: string;
  email: string;
}

interface Order {
  id: string;
  merchant: string;
  items: number;
  status: string;
  priority: string;
  created: string;
  dueDate: string;
  assignedTo: string;
  value: string;
  progress: number;
  location: string;
  itemsList: OrderItem[];
  timeline: TimelineStage[];
  merchantContact: MerchantContact;
  shippingAddress: string;
  trackingNumber?: string;
}

export function HardwareOrdersPage({ currentRole }: HardwareOrdersPageProps) {
  const [pageIsLoading, setPageIsLoading] = useState(false);
  const [pageError, setPageError] = useState<Error | null>(null);

  // State management
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [showNewOrderDialog, setShowNewOrderDialog] = useState(false);
  const [showAssignOrderDialog, setShowAssignOrderDialog] = useState(false);
  const [showConfigureDialog, setShowConfigureDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [newOrderData, setNewOrderData] = useState({
    merchantName: "",
    items: [],
    priority: "medium",
    dueDate: "",
    specialRequirements: ""
  });

  const orders = [
    {
      id: "ORD-001",
      merchant: "TechCorp Solutions",
      items: 15,
      status: "pending",
      priority: "high",
      created: "2 hours ago",
      dueDate: "Today, 4:00 PM",
      assignedTo: "John Smith",
      value: "$2,450",
      progress: 25,
      location: "Zone A-12",
      itemsList: [
        { name: "POS Terminal", quantity: 5, status: "pending" },
        { name: "Card Reader", quantity: 5, status: "pending" },
        { name: "Receipt Printer", quantity: 5, status: "pending" }
      ],
      timeline: [
        { stage: "Order Created", completed: true, time: "2 hours ago" },
        { stage: "Inventory Check", completed: true, time: "1.5 hours ago" },
        { stage: "Picking", completed: false, time: null },
        { stage: "Packing", completed: false, time: null },
        { stage: "Dispatch", completed: false, time: null }
      ],
      merchantContact: {
        name: "John Martinez",
        phone: "+1 555-0123",
        email: "john@techcorp.com"
      },
      shippingAddress: "123 Business Ave, Tech City, CA 90210"
    },
    {
      id: "ORD-002", 
      merchant: "Retail Express",
      items: 8,
      status: "processing",
      priority: "medium",
      created: "5 hours ago",
      dueDate: "Tomorrow, 10:00 AM",
      assignedTo: "Sarah Johnson",
      value: "$1,200",
      progress: 65,
      location: "Zone B-8",
      itemsList: [
        { name: "Mobile POS", quantity: 3, status: "picked" },
        { name: "Cash Drawer", quantity: 3, status: "picked" },
        { name: "Barcode Scanner", quantity: 2, status: "packing" }
      ],
      timeline: [
        { stage: "Order Created", completed: true, time: "5 hours ago" },
        { stage: "Inventory Check", completed: true, time: "4.5 hours ago" },
        { stage: "Picking", completed: true, time: "2 hours ago" },
        { stage: "Packing", completed: false, time: null },
        { stage: "Dispatch", completed: false, time: null }
      ],
      merchantContact: {
        name: "Lisa Chen",
        phone: "+1 555-0456",
        email: "lisa@retailexpress.com"
      },
      shippingAddress: "456 Retail Blvd, Commerce City, NY 10001"
    },
    {
      id: "ORD-003",
      merchant: "Quick Mart",
      items: 23,
      status: "ready",
      priority: "low",
      created: "1 day ago",
      dueDate: "Tomorrow, 2:00 PM",
      assignedTo: "Mike Chen",
      value: "$3,800",
      progress: 90,
      location: "Zone C-15",
      itemsList: [
        { name: "POS System Bundle", quantity: 10, status: "ready" },
        { name: "Payment Terminal", quantity: 10, status: "ready" },
        { name: "Accessories Kit", quantity: 3, status: "ready" }
      ],
      timeline: [
        { stage: "Order Created", completed: true, time: "1 day ago" },
        { stage: "Inventory Check", completed: true, time: "22 hours ago" },
        { stage: "Picking", completed: true, time: "18 hours ago" },
        { stage: "Packing", completed: true, time: "16 hours ago" },
        { stage: "Dispatch", completed: false, time: null }
      ],
      merchantContact: {
        name: "Robert Kim",
        phone: "+1 555-0789",
        email: "robert@quickmart.com"
      },
      shippingAddress: "789 Quick St, Fast City, TX 75001"
    },
    {
      id: "ORD-004",
      merchant: "Food Haven",
      items: 12,
      status: "shipped",
      priority: "medium",
      created: "2 days ago",
      dueDate: "Completed",
      assignedTo: "Lisa Wang",
      value: "$1,950",
      progress: 100,
      location: "Shipped",
      trackingNumber: "TRK123456789",
      itemsList: [
        { name: "Kitchen Display System", quantity: 4, status: "shipped" },
        { name: "Order Tablet", quantity: 4, status: "shipped" },
        { name: "Printer", quantity: 4, status: "shipped" }
      ],
      timeline: [
        { stage: "Order Created", completed: true, time: "2 days ago" },
        { stage: "Inventory Check", completed: true, time: "2 days ago" },
        { stage: "Picking", completed: true, time: "1.5 days ago" },
        { stage: "Packing", completed: true, time: "1 day ago" },
        { stage: "Dispatch", completed: true, time: "8 hours ago" }
      ],
      merchantContact: {
        name: "Maria Rodriguez",
        phone: "+1 555-0321",
        email: "maria@foodhaven.com"
      },
      shippingAddress: "321 Food Court, Culinary City, FL 33101"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "processing": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "ready": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "shipped": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="w-3 h-3" />;
      case "processing": return <AlertTriangle className="w-3 h-3" />;
      case "ready": return <CheckCircle className="w-3 h-3" />;
      case "shipped": return <CheckCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400"; 
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getPageTitle = () => {
    switch (currentRole) {
      case "fulfillment-staff": return "My Assigned Orders";
      case "warehouse-manager": return "Team Orders Management";
      case "super-admin": return "All Hardware Orders";
      default: return "Hardware Orders";
    }
  };

  const getPageDescription = () => {
    switch (currentRole) {
      case "fulfillment-staff": return "View and manage your assigned hardware orders";
      case "warehouse-manager": return "Oversee team performance and order allocation";
      case "super-admin": return "Monitor and configure all hardware order operations";
      default: return "Manage and track POS hardware orders";
    }
  };

  const getStatsForRole = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return [
          { title: "My Active Orders", value: 5, color: "blue" },
          { title: "Completed Today", value: 8, color: "green" },
          { title: "Pending Items", value: 23, color: "yellow" },
          { title: "My Performance", value: "94%", color: "purple" }
        ];
      case "warehouse-manager":
        return [
          { title: "Team Orders", value: 12, color: "blue" },
          { title: "Team Completed", value: 24, color: "green" },
          { title: "Overdue Items", value: 3, color: "red" },
          { title: "Team Efficiency", value: "91%", color: "purple" }
        ];
      case "super-admin":
        return [
          { title: "Total Orders", value: 127, color: "blue" },
          { title: "Daily Revenue", value: "$12.4K", color: "green" },
          { title: "System Alerts", value: 2, color: "red" },
          { title: "Overall SLA", value: "96%", color: "purple" }
        ];
      default:
        return [
          { title: "Pending Orders", value: 12, color: "yellow" },
          { title: "Processing", value: 8, color: "blue" },
          { title: "Ready to Ship", value: 5, color: "green" },
          { title: "Shipped Today", value: 23, color: "gray" }
        ];
    }
  };

  const handleViewMyTasks = () => {
    // Filter orders assigned to current user
    const myOrders = orders.filter(order => order.assignedTo === "John Smith");
    setSelectedOrder(myOrders[0] || null);
    setShowOrderDetails(true);
  };

  const handleAssignOrders = () => {
    setShowAssignOrderDialog(true);
  };

  const handleNewOrder = () => {
    setShowNewOrderDialog(true);
  };

  const handleConfigure = () => {
    setShowConfigureDialog(true);
  };

  const getActionButtons = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleViewMyTasks}>
              <Eye className="w-4 h-4 mr-2" />
              View My Tasks
            </Button>
          </div>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">

            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" onClick={handleNewOrder}>
              <Plus className="w-4 h-4 mr-2" />
              New Order
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleConfigure}>
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </Button>
            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" onClick={handleNewOrder}>
              <Plus className="w-4 h-4 mr-2" />
              New Order
            </Button>
          </div>
        );
      default:
        return (
          <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90" onClick={handleNewOrder}>
            <Plus className="w-4 h-4 mr-2" />
            New Order
          </Button>
        );
    }
  };

  const handleWorkOnOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleReassignOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowAssignOrderDialog(true);
  };

  const handleMonitorOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleEditOrder = (order: Order) => {
    setSelectedOrder(order);
    setNewOrderData({
      merchantName: order.merchant,
      items: order.itemsList || [],
      priority: order.priority,
      dueDate: order.dueDate,
      specialRequirements: ""
    });
    setShowNewOrderDialog(true);
  };

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const getOrderActions = (order: Order) => {
    switch (currentRole) {
      case "fulfillment-staff":
        return order.assignedTo === "John Smith" ? (
          <Button variant="outline" size="sm" onClick={() => handleWorkOnOrder(order)}>
            <Eye className="w-4 h-4 mr-1" />
            Work on This
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled>
            Not Assigned
          </Button>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleReassignOrder(order)}>
              <UserCheck className="w-4 h-4 mr-1" />
              Reassign
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleMonitorOrder(order)}>
              <Eye className="w-4 h-4 mr-1" />
              Monitor
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleEditOrder(order)}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleViewDetails(order)}>
              <Eye className="w-4 h-4 mr-1" />
              Details
            </Button>
          </div>
        );
      default:
        return (
          <Button variant="outline" size="sm" onClick={() => handleViewDetails(order)}>
            <Eye className="w-4 h-4 mr-1" />
            View Details
          </Button>
        );
    }
  };

  const shouldShowOrder = (order: Order) => {
    // Role-based filtering
    if (currentRole === "fulfillment-staff" && order.assignedTo !== "John Smith") {
      return false;
    }
    
    // Search filtering
    if (searchTerm && !order.merchant.toLowerCase().includes(searchTerm.toLowerCase()) && !order.id.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Status filtering
    if (statusFilter !== "all" && order.status !== statusFilter) {
      return false;
    }
    
    // Priority filtering
    if (priorityFilter !== "all" && order.priority !== priorityFilter) {
      return false;
    }
    
    return true;
  };

  const handleCreateNewOrder = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Add new order to list (in real app, this would be handled by state management)
    const newOrder = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      merchant: newOrderData.merchantName,
      items: newOrderData.items.length || Math.floor(Math.random() * 20) + 1,
      status: "pending",
      priority: newOrderData.priority,
      created: "Just now",
      dueDate: newOrderData.dueDate || "Tomorrow",
      assignedTo: "Unassigned",
      value: `${Math.floor(Math.random() * 5000) + 1000}`,
      progress: 0,
      location: "Pending Assignment",
      itemsList: newOrderData.items,
      timeline: [
        { stage: "Order Created", completed: true, time: "Just now" },
        { stage: "Inventory Check", completed: false, time: null },
        { stage: "Picking", completed: false, time: null },
        { stage: "Packing", completed: false, time: null },
        { stage: "Dispatch", completed: false, time: null }
      ],
      merchantContact: {
        name: "Contact Name",
        phone: "+1 555-0000",
        email: "contact@merchant.com"
      },
      shippingAddress: "Address to be confirmed"
    };
    
    orders.unshift(newOrder);
    
    setIsLoading(false);
    setShowNewOrderDialog(false);
    setNewOrderData({
      merchantName: "",
      items: [],
      priority: "medium",
      dueDate: "",
      specialRequirements: ""
    });
  };

  const handleAssignOrder = async (orderId: string, staffMember: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update order assignment
    const orderIndex = orders.findIndex(order => order.id === orderId);
    if (orderIndex >= 0) {
      orders[orderIndex].assignedTo = staffMember;
      orders[orderIndex].status = "assigned";
    }
    
    setIsLoading(false);
    setShowAssignOrderDialog(false);
  };

  const filteredOrders = orders.filter(shouldShowOrder);
  const stats = getStatsForRole();

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError}>
    <div className="flex-1 bg-muted/30 min-h-full w-full">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 3xl:px-16 py-4 sm:py-6 lg:py-8">
        <div className="mx-auto space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10 max-w-none xl:max-w-[1400px] 2xl:max-w-[1600px] 3xl:max-w-[1800px]">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Package className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">{getPageTitle()}</h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">{getPageDescription()}</p>
            </div>
          </div>
          {getActionButtons()}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border border-border/60 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Package className={`w-5 h-5 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and Search */}
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder={currentRole === "fulfillment-staff" ? "Search my orders..." : "Search by order ID, merchant name..."} 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">To-Do</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="ready">Ready</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                

              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders List */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle>
              {currentRole === "fulfillment-staff" ? "My Orders" : "Recent Orders"}
            </CardTitle>
            <CardDescription>
              {currentRole === "fulfillment-staff" 
                ? "Track progress on your assigned orders" 
                : "Manage hardware orders and track fulfillment progress"
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <div key={order.id} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-foreground">{order.id}</span>
                        <span className="text-sm text-muted-foreground">{order.merchant}</span>
                        {currentRole !== "fulfillment-staff" && (
                          <span className="text-xs text-muted-foreground">Assigned to: {order.assignedTo}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`text-xs ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span className="ml-1 capitalize">{order.status === 'pending' ? 'To-Do' : order.status}</span>
                        </Badge>
                        <Badge className={`text-xs ${getPriorityColor(order.priority)}`}>
                          {order.priority.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">{order.items}</span> items
                      </div>
                      {currentRole === "super-admin" && (
                        <div>
                          <span className="font-medium">{order.value}</span>
                        </div>
                      )}
                      <div>
                        Created {order.created}
                      </div>
                      <div>
                        Due: <span className="font-medium">{order.dueDate}</span>
                      </div>
                      {getOrderActions(order)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order Details Dialog */}
      <Dialog open={showOrderDetails} onOpenChange={setShowOrderDetails}>
        <DialogContent className="w-[96vw] h-[90vh] flex flex-col p-0">
          <DialogTitle className="sr-only">Order Details</DialogTitle>
          <DialogDescription className="sr-only">
            View detailed information about the selected order including timeline, items, and progress.
          </DialogDescription>
          
          {/* Fixed Header */}
          <div className="flex-shrink-0 border-b bg-card p-6 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    Order {selectedOrder?.id}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedOrder?.merchant} • {selectedOrder?.items} items
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={`${getStatusColor(selectedOrder?.status)} text-xs`}>
                  {getStatusIcon(selectedOrder?.status)}
                  <span className="ml-1 capitalize">{selectedOrder?.status}</span>
                </Badge>
                <Badge className={`${getPriorityColor(selectedOrder?.priority)} text-xs`}>
                  {selectedOrder?.priority?.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-6">
                {selectedOrder && (
                  <Tabs defaultValue="overview" className="space-y-6">
                    <TabsList>
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="timeline">Timeline</TabsTrigger>
                      <TabsTrigger value="items">Items</TabsTrigger>
                      <TabsTrigger value="logistics">Logistics</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-6">
                      {/* Progress Section */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5" />
                            Order Progress
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Overall Progress</span>
                              <span className="text-sm text-muted-foreground">{selectedOrder.progress}%</span>
                            </div>
                            <Progress value={selectedOrder.progress} className="w-full" />
                            <div className="text-xs text-muted-foreground">
                              {selectedOrder.progress < 100 ? 'In Progress' : 'Completed'}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2">
                              <Package className="w-4 h-4 text-blue-600" />
                              <div>
                                <p className="text-sm font-medium">Items</p>
                                <p className="text-lg font-bold">{selectedOrder.items}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-green-600" />
                              <div>
                                <p className="text-sm font-medium">Value</p>
                                <p className="text-lg font-bold">{selectedOrder.value}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-purple-600" />
                              <div>
                                <p className="text-sm font-medium">Assigned</p>
                                <p className="text-sm font-semibold">{selectedOrder.assignedTo}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-orange-600" />
                              <div>
                                <p className="text-sm font-medium">Location</p>
                                <p className="text-sm font-semibold">{selectedOrder.location}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Merchant Information */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Merchant Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label className="text-sm font-medium text-muted-foreground">Business Name</Label>
                              <p className="text-sm">{selectedOrder.merchant}</p>
                            </div>
                            {selectedOrder.merchantContact && (
                              <>
                                <div>
                                  <Label className="text-sm font-medium text-muted-foreground">Contact Person</Label>
                                  <p className="text-sm">{selectedOrder.merchantContact.name}</p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium text-muted-foreground">Phone</Label>
                                  <p className="text-sm">{selectedOrder.merchantContact.phone}</p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium text-muted-foreground">Email</Label>
                                  <p className="text-sm">{selectedOrder.merchantContact.email}</p>
                                </div>
                              </>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="timeline" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Order Timeline</CardTitle>
                          <CardDescription>Track the progress of this order through each stage</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {selectedOrder.timeline?.map((stage, index) => (
                              <div key={index} className="flex items-center gap-4">
                                <div className={`w-3 h-3 rounded-full ${
                                  stage.completed ? 'bg-transparent dark:bg-green-950/200' : 'bg-gray-300'
                                }`} />
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className={`font-medium ${
                                      stage.completed ? 'text-foreground' : 'text-muted-foreground'
                                    }`}>
                                      {stage.stage}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                      {stage.time || 'Pending'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="items" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Order Items</CardTitle>
                          <CardDescription>Detailed list of items in this order</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {selectedOrder.itemsList?.map((item, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                <div>
                                  <p className="font-medium">{item.name}</p>
                                  <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                </div>
                                <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                                  {item.status}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="logistics" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Shipping & Logistics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label className="text-sm font-medium text-muted-foreground">Shipping Address</Label>
                            <p className="text-sm mt-1">{selectedOrder.shippingAddress}</p>
                          </div>
                          
                          {selectedOrder.trackingNumber && (
                            <div>
                              <Label className="text-sm font-medium text-muted-foreground">Tracking Number</Label>
                              <p className="text-sm mt-1 font-mono">{selectedOrder.trackingNumber}</p>
                            </div>
                          )}
                          
                          <div>
                            <Label className="text-sm font-medium text-muted-foreground">Due Date</Label>
                            <p className="text-sm mt-1">{selectedOrder.dueDate}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                )}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>

      {/* New Order Dialog */}
      <Dialog open={showNewOrderDialog} onOpenChange={setShowNewOrderDialog}>
        <DialogContent className="max-w-2xl">
          <DialogTitle>Create New Order</DialogTitle>
          <DialogDescription>
            Create a new hardware order for a merchant
          </DialogDescription>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="merchantName">Merchant Name *</Label>
              <Input
                id="merchantName"
                value={newOrderData.merchantName}
                onChange={(e) => setNewOrderData(prev => ({ ...prev, merchantName: e.target.value }))}
                placeholder="Enter merchant business name"
              />
            </div>
            
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={newOrderData.priority}
                onValueChange={(value) => setNewOrderData(prev => ({ ...prev, priority: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="datetime-local"
                value={newOrderData.dueDate}
                onChange={(e) => setNewOrderData(prev => ({ ...prev, dueDate: e.target.value }))}
              />
            </div>
            
            <div>
              <Label htmlFor="specialRequirements">Special Requirements</Label>
              <Textarea
                id="specialRequirements"
                value={newOrderData.specialRequirements}
                onChange={(e) => setNewOrderData(prev => ({ ...prev, specialRequirements: e.target.value }))}
                placeholder="Any special handling or delivery requirements..."
                rows={3}
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowNewOrderDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateNewOrder}
              disabled={!newOrderData.merchantName || isLoading}
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Order
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Assign Order Dialog */}
      <Dialog open={showAssignOrderDialog} onOpenChange={setShowAssignOrderDialog}>
        <DialogContent className="max-w-lg">
          <DialogTitle>Assign Order</DialogTitle>
          <DialogDescription>
            Assign this order to a team member
          </DialogDescription>
          
          {selectedOrder && (
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-medium">{selectedOrder.id} - {selectedOrder.merchant}</p>
                <p className="text-sm text-muted-foreground">{selectedOrder.items} items • {selectedOrder.priority} priority</p>
              </div>
              
              <div>
                <Label>Assign to Team Member</Label>
                <Select
                  onValueChange={(value) => handleAssignOrder(selectedOrder.id, value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="John Smith">John Smith</SelectItem>
                    <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
                    <SelectItem value="Mike Chen">Mike Chen</SelectItem>
                    <SelectItem value="Lisa Wang">Lisa Wang</SelectItem>
                    <SelectItem value="Robert Kim">Robert Kim</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowAssignOrderDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Assigning...
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4 mr-2" />
                  Assign Order
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Configure Dialog */}
      <Dialog open={showConfigureDialog} onOpenChange={setShowConfigureDialog}>
        <DialogContent className="max-w-2xl">
          <DialogTitle>System Configuration</DialogTitle>
          <DialogDescription>
            Configure order processing settings and SLA parameters
          </DialogDescription>
          
          <Tabs defaultValue="sla" className="space-y-4">
            <TabsList>
              <TabsTrigger value="sla">SLA Settings</TabsTrigger>
              <TabsTrigger value="workflow">Workflow</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>

            <TabsContent value="sla" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label>Standard Processing Time (hours)</Label>
                  <Input type="number" defaultValue="24" />
                </div>
                <div>
                  <Label>High Priority SLA (hours)</Label>
                  <Input type="number" defaultValue="12" />
                </div>
                <div>
                  <Label>Warning Threshold (%)</Label>
                  <Input type="number" defaultValue="75" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="workflow" className="space-y-4">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Configure automatic workflow transitions and validation rules.</p>
                <div className="p-4 border rounded-lg">
                  <p className="font-medium">Auto-assign new orders</p>
                  <p className="text-sm text-muted-foreground">Automatically assign orders to available staff based on workload</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Configure notification settings for order events.</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">SLA breach warnings</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Order completion notifications</span>
                    <input type="checkbox" defaultChecked />
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowConfigureDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              <Settings className="w-4 h-4 mr-2" />
              Save Configuration
            </Button>
          </div>
        </DialogContent>
      </Dialog>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
