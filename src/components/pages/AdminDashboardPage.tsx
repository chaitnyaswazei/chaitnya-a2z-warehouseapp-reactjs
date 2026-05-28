import React, { useState, useEffect } from "react";
import {
  Package,
  Users,
  AlertTriangle,
  Clock,
  CheckCircle,
  UserCheck,
  Truck,
  Eye,
  Edit3,
  Target,
  MapPin,
  Calendar,
  BarChart3,
  Bell,
  XCircle,
  User,
  Mail,
  Shield,
  Database,
  Save,
  X,
  Check,
  Circle,
  CalendarDays,
  Briefcase,
  ArrowLeft,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { UnifiedDialog } from "../ui/unified-dialog";
import { ScrollArea } from "../ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Textarea } from "../ui/textarea";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Switch } from "../ui/switch";

// Import extracted components
import {
  useAdminDashboard,
  AdminPerformanceCards,
  AdminMetricCards,
  AdminOrdersTable,
  createOrderHandlers,
  createWorkerHandlers,
  mockDeliveryPartners,
  performanceMetricsData,
  efficiencyData,
} from "./admin-dashboard";
import { AsyncDataContainer } from "../ui/async-data-container";

interface AdminDashboardPageProps {
  currentRole: UserRole;
  onNavigateToMerchantReturn?: () => void;
  onNavigateToOrderDetails?: (orderId: string) => void;
  onNavigateToCreateOrder?: () => void;
}

export function AdminDashboardPage({
  currentRole,
  onNavigateToMerchantReturn,
  onNavigateToOrderDetails,
  onNavigateToCreateOrder
}: AdminDashboardPageProps) {
  // Use the custom hook for all state management
  const {
    orders,
    setOrders,
    workers,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    slaFilter,
    setSlaFilter,
    isViewDetailsOpen,
    setIsViewDetailsOpen,
    isEditOrderOpen,
    setIsEditOrderOpen,
    isCancelOrderOpen,
    setIsCancelOrderOpen,
    cancelReason,
    setCancelReason,
    editFormData,
    setEditFormData,
    isPriorityDialogOpen,
    setIsPriorityDialogOpen,
    isAssignOrderDialogOpen,
    setIsAssignOrderDialogOpen,
    orderForAction,
    setOrderForAction,
    selectedPriority,
    setSelectedPriority,
    isWorkerProfileOpen,
    setIsWorkerProfileOpen,
    isWorkerScheduleOpen,
    setIsWorkerScheduleOpen,
    isAssignTaskOpen,
    setIsAssignTaskOpen,
    selectedWorker,
    setSelectedWorker,
    isEditScheduleOpen,
    setIsEditScheduleOpen,
    isRequestTimeOffOpen,
    setIsRequestTimeOffOpen,
    isAssignOvertimeOpen,
    setIsAssignOvertimeOpen,
    selectedTaskId,
    setSelectedTaskId,
    filteredOrders,
    stats,
    systemConfig,
  } = useAdminDashboard();

  // Loading/error states for AsyncDataContainer
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Create handlers
  const orderHandlers = createOrderHandlers(
    setOrders,
    setOrderForAction,
    setIsViewDetailsOpen,
    setIsEditOrderOpen,
    setIsCancelOrderOpen,
    setIsPriorityDialogOpen,
    setIsAssignOrderDialogOpen,
    setEditFormData,
    setCancelReason,
    setSelectedPriority,
    onNavigateToOrderDetails
  );

  const workerHandlers = createWorkerHandlers(
    setSelectedWorker,
    setIsWorkerProfileOpen,
    setIsWorkerScheduleOpen,
    setIsAssignTaskOpen,
    setIsEditScheduleOpen,
    setIsRequestTimeOffOpen,
    setIsAssignOvertimeOpen
  );

  const handleSpecialHandlingChange = (handling: string, checked: boolean) => {
    orderHandlers.handleSpecialHandlingChange(handling, checked, editFormData, setEditFormData);
  };

  const handleConfirmEditOrder = () => {
    const success = orderHandlers.handleConfirmEditOrder(orderForAction, editFormData);
    if (success) {
      setIsEditOrderOpen(false);
      setOrderForAction(null);
    }
  };

  const handleConfirmCancelOrder = () => {
    const success = orderHandlers.handleConfirmCancelOrder(orderForAction, cancelReason);
    if (success) {
      setIsCancelOrderOpen(false);
      setOrderForAction(null);
      setCancelReason("");
    }
  };

  // Assignment dialog state
  const [assignmentNotes, setAssignmentNotes] = useState("");
  const [sendPushNotification, setSendPushNotification] = useState(true);
  const [sendEmailNotification, setSendEmailNotification] = useState(false);

  // View Details Page (full page, not dialog)
  if (isViewDetailsOpen && orderForAction) {
    // Mock order items for display
    const orderItems = [
      { name: "POS Terminal", sku: "POS-001", qty: 2, price: 299.99, subtotal: 599.98 },
      { name: "Receipt Printer", sku: "PRT-002", qty: 2, price: 149.99, subtotal: 299.98 },
      { name: "Barcode Scanner", sku: "SCN-003", qty: 1, price: 89.99, subtotal: 89.99 },
    ];
    const subtotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
    const tax = subtotal * 0.08;
    const shipping = 15.00;
    const total = subtotal + tax + shipping;

    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto space-y-6">
          {/* Header with Order Info and Buttons */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-foreground">{orderForAction.id}</h1>
              </div>
              {/* Date info with icons */}
              <div className="flex items-center gap-6 mt-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Ordered on {orderForAction.createdAt}</span>
                </div>
                <div className="flex items-center gap-2 text-orange-600">
                  <Clock className="w-4 h-4" />
                  <span>Due by {orderForAction.lastUpdated}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="text-red-600 border-red-200 hover:bg-red-50"
                onClick={() => {
                  setIsViewDetailsOpen(false);
                  orderHandlers.handleCancelOrder(orderForAction);
                }}
              >
                Cancel Order
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsViewDetailsOpen(false);
                  setOrderForAction(null);
                }}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Orders
              </Button>
            </div>
          </div>

          {/* Order Details Content - Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - 2/3 width */}
            <div className="lg:col-span-2 space-y-6">
              {/* Merchant Information */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <User className="w-5 h-5 text-blue-600" />
                    Merchant Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Merchant Name</p>
                    <p className="font-semibold text-lg">{orderForAction.merchantName}</p>
                  </div>
                  {orderForAction.merchantEmail && (
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span className="text-blue-600">{orderForAction.merchantEmail}</span>
                      </div>
                    </div>
                  )}
                  {orderForAction.merchantPhone && (
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-muted-foreground" />
                        <span className="text-blue-600">{orderForAction.merchantPhone}</span>
                      </div>
                    </div>
                  )}
                  {orderForAction.merchantAddress && (
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{orderForAction.merchantAddress}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Package className="w-5 h-5 text-blue-600" />
                    Order Items
                  </CardTitle>
                  <CardDescription>{orderItems.length} item(s) total</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Product Name</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">SKU</th>
                          <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Qty</th>
                          <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Price</th>
                          <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orderItems.map((item, index) => (
                          <tr key={index} className="border-b last:border-0">
                            <td className="py-3 px-2 text-blue-600 font-medium">{item.name}</td>
                            <td className="py-3 px-2 text-muted-foreground">{item.sku}</td>
                            <td className="py-3 px-2 text-left text-blue-600">{item.qty}</td>
                            <td className="py-3 px-2 text-right">${item.price.toFixed(2)}</td>
                            <td className="py-3 px-2 text-right font-medium">${item.subtotal.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - 1/3 width */}
            <div className="space-y-6">
              {/* Order Summary */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t">
                    <span className="font-medium">Total</span>
                    <span className="font-bold text-xl">${total.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Order Information */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base">Order Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Order Type</p>
                    <p className="font-medium">Hardware</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Order Status</p>
                    <Badge className={`mt-1 ${orderForAction.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {orderForAction.status === 'pending' ? 'To-Do' : orderForAction.status === 'in-progress' ? 'In Progress' : orderForAction.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Priority Level</p>
                    <Badge className={`mt-1 ${orderForAction.priority === 'high' ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' :
                                             orderForAction.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                      {orderForAction.priority === 'high' ? 'High Priority' : orderForAction.priority === 'medium' ? 'Medium Priority' : 'Low Priority'}
                    </Badge>
                  </div>
                  {orderForAction.slaStatus && (
                    <div>
                      <p className="text-sm text-muted-foreground">SLA Status</p>
                      <Badge className={`mt-1 ${orderForAction.slaStatus === 'on-time' ? 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300' :
                                               orderForAction.slaStatus === 'at-risk' ? 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300' :
                                               'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300'}`}>
                        {orderForAction.slaStatus === 'on-time' ? 'On-Time' : orderForAction.slaStatus === 'at-risk' ? 'At-Risk' : 'Overdue'}
                      </Badge>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Warehouse Location</p>
                    <p className="font-medium">{orderForAction.warehouse || 'Zone A'}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Order Timeline */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base">Order Timeline</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Order Placed</p>
                      <p className="text-sm text-muted-foreground">{orderForAction.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Processing Started</p>
                      <p className="text-sm text-muted-foreground">Assigned to {orderForAction.assignedStaff || 'John Smith'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Assignment History */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Clock className="w-5 h-5" />
                    Assignment History
                  </CardTitle>
                  <CardDescription>Track all assignment changes for this order</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm">
                        Assigned to <span className="text-blue-600 font-medium">{orderForAction.assignedStaff || 'John Smith'}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">by System</p>
                      <p className="text-xs text-muted-foreground">Auto-assigned based on skills and workload</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {orderForAction.createdAt}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Package className="w-4 h-4 text-white" />
            </div>
            <div className="space-y-1">
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">Order Management</h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">Complete warehouse oversight and system administration</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={() => onNavigateToCreateOrder?.()}
              variant="outline"
            >
              Create Order
            </Button>
            <Button
              onClick={() => onNavigateToMerchantReturn?.()}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 text-white font-medium"
            >
              Return Order
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <AdminMetricCards stats={stats} />

        {/* Main Content */}
        <div className="w-full space-y-6">
          {/* Performance Metrics */}
          <AdminPerformanceCards />

          {/* Orders Table with Filters */}
          <AdminOrdersTable
            filteredOrders={filteredOrders}
            onViewDetails={orderHandlers.handleViewDetails}
            onEditOrder={orderHandlers.handleEditOrder}
            onAssignOrder={orderHandlers.handleAssignOrder}
            onEditPriority={orderHandlers.handleEditPriority}
            onCancelOrder={orderHandlers.handleCancelOrder}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            slaFilter={slaFilter}
            setSlaFilter={setSlaFilter}
          />
        </div>

      {/* Worker Profile Dialog */}
      <UnifiedDialog
        open={isWorkerProfileOpen}
        onOpenChange={setIsWorkerProfileOpen}
        title={`Worker Profile - ${selectedWorker?.name}`}
        description="Complete worker information and performance data"
      >
        <ScrollArea className="h-full">
          <div className="p-6">
            {selectedWorker && (
              <div className="space-y-8">
                {/* Worker Header */}
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="text-lg">{selectedWorker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{selectedWorker.name}</h3>
                    <p className="text-sm text-muted-foreground">ID: {selectedWorker.id}</p>
                    <Badge className={`mt-1 ${selectedWorker.status === 'available' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' :
                                               selectedWorker.status === 'busy' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                                               selectedWorker.status === 'break' ? 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400' :
                                               'bg-muted text-foreground'}`}>
                      {selectedWorker.status}
                    </Badge>
                  </div>
                </div>

                {/* Worker Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground border-b border-border pb-2">Work Information</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Role</span>
                        <span className="text-sm font-medium text-foreground">{selectedWorker.role}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Warehouse</span>
                        <span className="text-sm font-medium text-foreground">{selectedWorker.warehouse}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Zone</span>
                        <span className="text-sm font-medium text-foreground">{selectedWorker.zone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Current Location</span>
                        <span className="text-sm font-medium text-foreground">{selectedWorker.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground border-b border-border pb-2">Schedule & Activity</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Shift</span>
                        <span className="text-sm font-medium text-foreground">
                          {(() => {
                            const convertTo12Hour = (time24: string) => {
                              const [hours, minutes] = time24.split(':');
                              const hour = parseInt(hours);
                              const ampm = hour >= 12 ? 'PM' : 'AM';
                              const hour12 = hour % 12 || 12;
                              return `${hour12}:${minutes} ${ampm}`;
                            };
                            return `${convertTo12Hour(selectedWorker.shiftStart)} - ${convertTo12Hour(selectedWorker.shiftEnd)}`;
                          })()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Last Activity</span>
                        <span className="text-sm font-medium text-foreground">{selectedWorker.lastActivity}</span>
                      </div>
                      {selectedWorker.currentOrder && (
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Current Order</span>
                          <span className="text-sm font-medium text-blue-600">{selectedWorker.currentOrder}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="space-y-4">
                  <h4 className="font-medium text-foreground border-b border-border pb-2">Performance Metrics</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                      <p className="text-sm text-blue-700 mb-2">Efficiency</p>
                      <div className="flex items-center space-x-3">
                        <Progress value={selectedWorker.efficiency} className="flex-1" />
                        <span className="text-lg font-semibold text-blue-800 dark:text-blue-400">{selectedWorker.efficiency}%</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-sm text-green-700 mb-2">Orders Completed</p>
                      <p className="text-2xl font-semibold text-green-800 dark:text-green-400">{selectedWorker.ordersCompleted}</p>
                    </div>
                    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-lg border border-amber-200">
                      <p className="text-sm text-amber-700 mb-2">Current Workload</p>
                      <div className="flex items-center space-x-3">
                        <Progress value={selectedWorker.workload} className="flex-1" />
                        <span className="text-lg font-semibold text-amber-800">{selectedWorker.workload}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  <h4 className="font-medium text-foreground border-b border-border pb-2">Skills & Expertise</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedWorker.skills.map((skill, index) => (
                      <Badge key={index} variant="outline" className="px-3 py-1 text-sm bg-muted border-border">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </UnifiedDialog>

      {/* Edit Order Dialog */}
      <Dialog open={isEditOrderOpen} onOpenChange={setIsEditOrderOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-primary" />
              Edit Order
            </DialogTitle>
            <DialogDescription>
              Modify order details for {orderForAction?.id}
            </DialogDescription>
          </DialogHeader>

          {orderForAction && (
            <div className="overflow-y-auto flex-1 p-6">
              <div className="space-y-6">
                {/* Priority Level */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Priority Level *</Label>
                  <Select value={editFormData.priority} onValueChange={(value) => setEditFormData(prev => ({ ...prev, priority: value as "" | "low" | "medium" | "high" }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          Low Priority
                        </div>
                      </SelectItem>
                      <SelectItem value="medium">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                          Medium Priority
                        </div>
                      </SelectItem>
                      <SelectItem value="high">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500"></div>
                          High Priority
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Shipping & Delivery */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Shipping Method</Label>
                    <Select value={editFormData.shippingMethod} onValueChange={(value) => setEditFormData(prev => ({ ...prev, shippingMethod: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select shipping method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Standard Shipping">Standard Shipping (3-5 days)</SelectItem>
                        <SelectItem value="Express Shipping">Express Shipping (1-2 days)</SelectItem>
                        <SelectItem value="Express Overnight">Express Overnight</SelectItem>
                        <SelectItem value="Same Day Delivery">Same Day Delivery</SelectItem>
                        <SelectItem value="Local Pickup">Local Pickup</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Delivery Partner</Label>
                    <Select value={editFormData.deliveryPartner} onValueChange={(value) => setEditFormData(prev => ({ ...prev, deliveryPartner: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select delivery partner" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockDeliveryPartners.map((partner) => (
                          <SelectItem key={partner.id} value={partner.name}>
                            {partner.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Special Handling */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Special Handling Requirements</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Fragile", "Express", "Signature Required", "Temperature Sensitive", "High Value", "Oversized"].map((handling) => (
                      <div key={handling} className="flex items-center space-x-2">
                        <Checkbox
                          id={handling}
                          checked={editFormData.specialHandling.includes(handling)}
                          onCheckedChange={(checked) => handleSpecialHandlingChange(handling, checked as boolean)}
                        />
                        <Label htmlFor={handling} className="text-sm">{handling}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Merchant Contact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Merchant Phone</Label>
                    <Input
                      placeholder="Enter phone number"
                      value={editFormData.merchantPhone}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, merchantPhone: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Merchant Email</Label>
                    <Input
                      placeholder="Enter email address"
                      type="email"
                      value={editFormData.merchantEmail}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, merchantEmail: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Merchant Address */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Merchant Address</Label>
                  <Textarea
                    placeholder="Enter full merchant address"
                    value={editFormData.merchantAddress}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, merchantAddress: e.target.value }))}
                    rows={2}
                  />
                </div>

                {/* Special Instructions */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Special Instructions</Label>
                  <Textarea
                    placeholder="Enter any special instructions or notes..."
                    value={editFormData.specialInstructions}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, specialInstructions: e.target.value }))}
                    rows={2}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button
              onClick={handleConfirmEditOrder}
              disabled={!editFormData.priority}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Priority Dialog */}
      <Dialog open={isPriorityDialogOpen} onOpenChange={setIsPriorityDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Edit Order Priority
            </DialogTitle>
            <DialogDescription>
              Change priority level for order {orderForAction?.id}
            </DialogDescription>
          </DialogHeader>

          {orderForAction && (
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {/* Current Priority Section */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-muted-foreground mb-2">Current Priority</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{orderForAction.id}</p>
                    <p className="text-sm text-muted-foreground">{orderForAction.merchantName}</p>
                  </div>
                  <Badge className={`${orderForAction.priority === 'high' ? 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300' :
                                     orderForAction.priority === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300' :
                                     'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300'}`}>
                    {orderForAction.priority.toUpperCase()}
                  </Badge>
                </div>
              </div>

              {/* Select New Priority Level */}
              <div className="space-y-3">
                <p className="text-sm font-medium">Select New Priority Level</p>
                {[
                  { value: 'high' as const, label: 'High', description: 'Immediate attention required- Process within 1 hour- Process within 4 hours', color: 'bg-red-500' },
                  { value: 'medium' as const, label: 'Medium', description: 'Standard processing time', color: 'bg-yellow-500' },
                  { value: 'low' as const, label: 'Low', description: 'Can be deferred if needed', color: 'bg-green-500' }
                ].map((priority) => (
                  <div
                    key={priority.value}
                    className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedPriority === priority.value
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                        : 'border-border hover:bg-muted'
                    }`}
                    onClick={() => setSelectedPriority(priority.value)}
                  >
                    <div className={`w-3 h-3 rounded-full mt-1 ${priority.color}`} />
                    <div className="flex-1">
                      <span className="font-medium">{priority.label}</span>
                      <span className="text-sm text-muted-foreground ml-2">- {priority.description}</span>
                    </div>
                    {selectedPriority === priority.value && (
                      <Check className="w-4 h-4 text-blue-500 mt-1" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button
              onClick={() => {
                if (orderForAction && selectedPriority) {
                  setOrders(prev =>
                    prev.map(order =>
                      order.id === orderForAction.id
                        ? { ...order, priority: selectedPriority, lastUpdated: new Date().toISOString() }
                        : order
                    )
                  );
                  toast.success("Priority Updated", {
                    description: `${orderForAction.id} priority changed to ${selectedPriority}`
                  });
                  setIsPriorityDialogOpen(false);
                  setOrderForAction(null);
                }
              }}
              disabled={!selectedPriority}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              Update Priority
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Assign Order Dialog */}
      <Dialog open={isAssignOrderDialogOpen} onOpenChange={setIsAssignOrderDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-primary" />
              Assign Order to Staff
            </DialogTitle>
            <DialogDescription>
              Assign order {orderForAction?.id} to a staff member
            </DialogDescription>
          </DialogHeader>

          {orderForAction && (
            <div className="overflow-y-auto flex-1 p-6 space-y-6">
              {/* Select Staff Member */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Select Staff Member</Label>
                <Select value={selectedTaskId || ""} onValueChange={setSelectedTaskId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a staff member to assign" />
                  </SelectTrigger>
                  <SelectContent>
                    {workers.filter(w => w.status === 'available' || w.status === 'busy').map((worker) => (
                      <SelectItem key={worker.id} value={worker.id}>
                        <div className="flex items-center gap-2">
                          <span>{worker.name}</span>
                          <span className="text-xs text-muted-foreground">
                            - ({worker.status})
                            {/* {worker.role} */}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Assignment Notes */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Assignment Notes (Optional)</Label>
                <Textarea
                  placeholder="Add any special instructions or notes for the assigned staff member..."
                  value={assignmentNotes}
                  onChange={(e) => setAssignmentNotes(e.target.value)}
                  rows={3}
                />
              </div>

              {/* Notification Settings */}
              <div className="space-y-4">
                <Label className="text-sm font-medium">Notification Settings</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Send push notification</span>
                    </div>
                    <Switch
                      checked={sendPushNotification}
                      onCheckedChange={setSendPushNotification}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Send email notification</span>
                    </div>
                    <Switch
                      checked={sendEmailNotification}
                      onCheckedChange={setSendEmailNotification}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button
              onClick={() => {
                if (orderForAction && selectedTaskId) {
                  const selectedWorker = workers.find(w => w.id === selectedTaskId);
                  if (selectedWorker) {
                    setOrders(prev =>
                      prev.map(order =>
                        order.id === orderForAction.id
                          ? {
                              ...order,
                              assignedStaff: selectedWorker.name,
                              assignedTo: selectedWorker.name,
                              status: order.status === 'pending' ? 'in-progress' as const : order.status,
                              lastUpdated: new Date().toISOString()
                            }
                          : order
                      )
                    );
                    toast.success("Order Assigned", {
                      description: `${orderForAction.id} assigned to ${selectedWorker.name}`
                    });
                    setIsAssignOrderDialogOpen(false);
                    setOrderForAction(null);
                    setSelectedTaskId("");
                    setAssignmentNotes("");
                  }
                }
              }}
              disabled={!selectedTaskId}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90 gap-2"
            >
              <UserCheck className="w-4 h-4" />
              Assign Order
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cancel Order Dialog */}
      <Dialog open={isCancelOrderOpen} onOpenChange={setIsCancelOrderOpen}>
        <DialogContent className="max-w-md max-h-[90vh] p-0">
          <DialogHeader className="border-b">
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <XCircle className="w-5 h-5" />
              Cancel Order
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel order {orderForAction?.id}?
            </DialogDescription>
          </DialogHeader>

          {orderForAction && (
            <div className="overflow-y-auto flex-1 p-6 space-y-4">
              {/* Order Info */}
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="font-medium">{orderForAction.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Merchant:</span>
                    <span className="font-medium">{orderForAction.merchantName}</span>
                  </div>
                </div>
              </div>

              {/* Cancellation Reason */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Reason for Cancellation *</Label>
                <Select value={cancelReason} onValueChange={setCancelReason}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="merchant-request">Merchant Request</SelectItem>
                    <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                    <SelectItem value="duplicate-order">Duplicate Order</SelectItem>
                    <SelectItem value="pricing-error">Pricing Error</SelectItem>
                    <SelectItem value="shipping-issue">Shipping Issue</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Warning */}
              <div className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-red-700 dark:text-red-400">
                  <p className="font-medium">Warning</p>
                  <p className="mt-1">This action cannot be undone. The order will be moved to cancelled status.</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t">
            <Button
              onClick={handleConfirmCancelOrder}
              disabled={!cancelReason}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Cancel Order
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
    </AsyncDataContainer>
  );
}
