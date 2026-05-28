import { useState, useEffect } from 'react';
import { toast } from "sonner";
import {
  X,
  PackageX,
  Search,
  Filter,
  Plus,
  Clock,
  CheckCircle,
  AlertTriangle,
  Package,
  Calendar,
  ArrowRight,
  MoreVertical,
  Eye,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { UserRole } from "../../App";

interface CancelOrderManagementPageProps {
  currentRole: UserRole;
  onNavigateToCancellationWorkflow?: (orderId: string, stage: "before-pick" | "after-pick" | "after-ship") => void;
  onNavigateToCreateCancelOrder?: () => void;
  onBack?: () => void;
}

export function CancelOrderManagementPage({
  currentRole,
  onNavigateToCancellationWorkflow,
  onNavigateToCreateCancelOrder,
  onBack
}: CancelOrderManagementPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [stageFilter, setStageFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data for cancellation orders
  const [cancellationOrders] = useState([
    {
      id: "CNL-2025-001",
      originalOrderId: "ORD-2025-001",
      merchantName: "TechCorp Solutions",
      items: 2,
      stage: "pre-shipping",
      status: "pending",
      priority: "high",
      date: "01/15/2025",
      reason: "Merchant requested cancellation"
    },
    {
      id: "CNL-2025-002",
      originalOrderId: "ORD-2025-012",
      merchantName: "Retail Express",
      items: 1,
      stage: "post-picking",
      status: "in-progress",
      priority: "medium",
      date: "01/14/2025",
      reason: "Merchant changed mind"
    },
    {
      id: "CNL-2025-003",
      originalOrderId: "ORD-2025-008",
      merchantName: "Digital Store",
      items: 3,
      stage: "post-shipping",
      status: "pending",
      priority: "low",
      date: "01/13/2025",
      reason: "Wrong items ordered"
    },
    {
      id: "CNL-2025-004",
      originalOrderId: "ORD-2025-015",
      merchantName: "SmartMart Inc",
      items: 2,
      stage: "pre-shipping",
      status: "completed",
      priority: "medium",
      date: "01/12/2025",
      reason: "Duplicate order"
    }
  ]);

  // Filter orders
  const filteredOrders = cancellationOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.originalOrderId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesStage = stageFilter === "all" || order.stage === stageFilter;
    const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesStage && matchesPriority;
  });

  // Pagination
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  // Calculate metrics
  const pendingCount = cancellationOrders.filter(o => o.status === "pending").length;
  const preShippingCount = cancellationOrders.filter(o => o.stage === "pre-shipping").length;
  const postPickingCount = cancellationOrders.filter(o => o.stage === "post-picking").length;
  const postShippingCount = cancellationOrders.filter(o => o.stage === "post-shipping").length;

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "pre-shipping": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "post-picking": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "post-shipping": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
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

  const getStageLabel = (stage: string) => {
    switch (stage) {
      case "pre-shipping": return "Pre-Shipping";
      case "post-picking": return "Post-Picking";
      case "post-shipping": return "Post-Shipping";
      default: return stage;
    }
  };

  interface CancellationOrderItem {
    id: string;
    originalOrderId: string;
    merchantName: string;
    items: number;
    stage: string;
    status: string;
    priority: string;
    date: string;
    reason: string;
  }

  const handleProcessCancellation = (order: CancellationOrderItem) => {
    if (onNavigateToCancellationWorkflow) {
      // Map order stage to workflow stage
      let workflowStage: "before-pick" | "after-pick" | "after-ship" = "before-pick";
      if (order.stage === "pre-shipping") {
        workflowStage = "before-pick";
      } else if (order.stage === "post-picking") {
        workflowStage = "after-pick";
      } else if (order.stage === "post-shipping") {
        workflowStage = "after-ship";
      }
      onNavigateToCancellationWorkflow(order.id, workflowStage);
    }
  };

  const handleCreateCancellation = () => {
    if (onNavigateToCreateCancelOrder) {
      onNavigateToCreateCancelOrder();
    } else {
      toast.info("Create New Cancellation", {
        description: "Opening cancellation workflow..."
      });
    }
  };

  const hasManagerAccess = currentRole === "warehouse-manager" || currentRole === "super-admin";

  return (
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onBack && (
            <Button variant="outline" onClick={onBack} className="shrink-0">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
              <PackageX className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Cancel Order Management</h1>
              <p className="text-sm text-muted-foreground">Process and track order cancellations</p>
            </div>
          </div>
        </div>
        {hasManagerAccess && (
          <Button
            onClick={handleCreateCancellation}
            className="bg-gradient-to-r from-red-500 to-red-600 hover:opacity-90 text-white"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel Order
          </Button>
        )}
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Cancellations</p>
                <p className="text-2xl font-bold text-foreground mt-1">{pendingCount}</p>
              </div>
              <div className="w-12 h-12 bg-transparent dark:bg-yellow-950/30 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pre-Shipping</p>
                <p className="text-2xl font-bold text-foreground mt-1">{preShippingCount}</p>
              </div>
              <div className="w-12 h-12 bg-transparent dark:bg-blue-950/30 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Post-Picking</p>
                <p className="text-2xl font-bold text-foreground mt-1">{postPickingCount}</p>
              </div>
              <div className="w-12 h-12 bg-transparent dark:bg-orange-950/30 rounded-xl flex items-center justify-center">
                <PackageX className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Post-Shipping</p>
                <p className="text-2xl font-bold text-foreground mt-1">{postShippingCount}</p>
              </div>
              <div className="w-12 h-12 bg-transparent dark:bg-purple-950/30 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="border border-border/60 shadow-sm">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by order ID, merchant..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Stages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="pre-shipping">Pre-Shipping</SelectItem>
                <SelectItem value="post-picking">Post-Picking</SelectItem>
                <SelectItem value="post-shipping">Post-Shipping</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle>Cancellation Orders</CardTitle>
          <CardDescription>
            Showing {startIndex + 1}-{Math.min(endIndex, filteredOrders.length)} of {filteredOrders.length} cancellation orders
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cancel Order ID</TableHead>
                <TableHead>Original Order</TableHead>
                <TableHead>Merchant</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                    No cancellation orders found
                  </TableCell>
                </TableRow>
              ) : (
                currentOrders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.originalOrderId}</TableCell>
                    <TableCell>{order.merchantName}</TableCell>
                    <TableCell>{order.items}</TableCell>
                    <TableCell>
                      <Badge className={getStageColor(order.stage)}>
                        {getStageLabel(order.stage)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPriorityColor(order.priority)}>
                        {order.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {order.status !== "completed" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleProcessCancellation(order)}
                            className="w-16 px-2 py-1 h-7 text-xs"
                          >
                            Process
                          </Button>
                        )}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <p className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
