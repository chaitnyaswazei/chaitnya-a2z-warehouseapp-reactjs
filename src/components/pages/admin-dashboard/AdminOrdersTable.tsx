import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { MoreHorizontal, Eye, Edit3, UserCheck, X, Search, ChevronLeft, ChevronRight, Package } from "lucide-react";
import { Order } from "./types";
import { getStatusColor, getPriorityColor, getSLAColor } from "./utils";


interface AdminOrdersTableProps {
  filteredOrders: Order[];
  onViewDetails: (order: Order) => void;
  onEditOrder: (order: Order) => void;
  onAssignOrder: (order: Order) => void;
  onEditPriority: (order: Order) => void;
  onCancelOrder: (order: Order) => void;
  // Filter props
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  priorityFilter: string;
  setPriorityFilter: (value: string) => void;
  slaFilter: string;
  setSlaFilter: (value: string) => void;
}

export function AdminOrdersTable({
  filteredOrders,
  onViewDetails,
  onEditOrder,
  onAssignOrder,
  onEditPriority,
  onCancelOrder,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  slaFilter,
  setSlaFilter,
}: AdminOrdersTableProps) {

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Pagination calculations
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  // Reset to page 1 when filtered orders change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredOrders]);

  return (
      <Card className="border border-border/60 shadow-sm">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search orders, merchants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">To-Do</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={slaFilter} onValueChange={setSlaFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="SLA Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All SLA</SelectItem>
              <SelectItem value="on-time">On Time</SelectItem>
              <SelectItem value="at-risk">At Risk</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="border rounded-lg overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted hover:bg-muted">
                <TableHead className="text-left w-[11%] text-base">Order</TableHead>
                <TableHead className="text-left w-[15%] hidden sm:table-cell text-base">Merchants</TableHead>
                <TableHead className="text-left w-[8%] hidden md:table-cell text-base">Items</TableHead>
                <TableHead className="text-left w-[11%] text-base">Status</TableHead>
                <TableHead className="text-left w-[10%] hidden lg:table-cell text-base">Priority</TableHead>
                <TableHead className="text-left w-[11%] hidden lg:table-cell text-base">SLA Status</TableHead>
                <TableHead className="text-left w-[12%] hidden lg:table-cell text-base">Assigned To</TableHead>
                <TableHead className="text-left w-[11%] hidden xl:table-cell text-base">Value</TableHead>
                <TableHead className="text-left w-[11%] pl-8 text-base">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium w-[11%]">
                      <span>{order.id}</span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell w-[15%]">
                      <div className="truncate">{order.merchantName}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell w-[8%]">
                      <div className="truncate">4</div>
                    </TableCell>
                    <TableCell className="w-[11%]">
                      <Badge className={`text-xs ${getStatusColor(order.status)} w-20`}>
                        <span className="capitalize">{order.status === 'pending' ? 'To-Do' : order.status}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[10%]">
                      <Badge className={`text-xs ${getPriorityColor(order.priority)} w-16`}>
                        {order.priority.charAt(0).toUpperCase() + order.priority.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[11%]">
                      {order.slaStatus && (
                        <Badge className={`text-xs ${getSLAColor(order.slaStatus)} w-16`}>
                          <span className="capitalize">{order.slaStatus === 'on-time' ? 'On-Time' : order.slaStatus === 'at-risk' ? 'At-Risk' : 'Overdue'}</span>
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[12%]">
                      <div className="text-sm text-foreground truncate">
                        {order.assignedStaff || order.assignedManager || 'Unassigned'}
                      </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell w-[11%]">
                      <div className="text-sm text-foreground">
                        ${order.value?.toLocaleString() || "N/A"}
                      </div>
                    </TableCell>
                    <TableCell className="text-left pl-8 w-[11%]">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onViewDetails(order)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {((!order.assignedTo || order.assignedTo === "Unassigned") &&
                            (!order.assignedStaff || order.assignedStaff === "Unassigned") &&
                            (!order.assignedManager || order.assignedManager === "Unassigned")) && (
                            <DropdownMenuItem onClick={() => onEditOrder(order)}>
                              <Edit3 className="w-4 h-4 mr-2" />
                              Edit Order
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => onAssignOrder(order)}>
                            <UserCheck className="w-4 h-4 mr-2" />
                            Assign Order
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onEditPriority(order)}>
                            <Edit3 className="w-4 h-4 mr-2" />
                            Edit Priority
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onCancelOrder(order)}
                            className="text-red-600"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12">
                    <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Orders Found</h3>
                    <p className="text-muted-foreground mb-4">No orders match your filter criteria.</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchTerm("");
                        setStatusFilter("all");
                        setPriorityFilter("all");
                        setSlaFilter("all");
                      }}
                    >
                      Clear Filters
                    </Button>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {filteredOrders.length > 0 && (
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredOrders.length)} of {filteredOrders.length} orders
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              <div className="text-sm text-muted-foreground px-2">
                Page {currentPage} of {totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="gap-1"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>
  );
}
