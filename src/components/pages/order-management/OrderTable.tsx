import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Card } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "../../ui/table";
import { UserRole } from "../../../App";
import { OrderTableRow } from "./OrderTableRow";
import { ReturnOrderRow } from "./ReturnOrderRow";
import { CancellationOrderRow } from "./CancellationOrderRow";
import { SupplierReturnRow } from "./SupplierReturnRow";
import { ReplacementOrderRow } from "./ReplacementOrderRow";
import { ExchangeOrderRow } from "./ExchangeOrderRow";
import { Order, ReturnOrder, CancellationOrder, SupplierReturn, ReplacementOrder, ExchangeOrder } from "./types";

interface OrderTableProps {
  currentRole: UserRole;
  hasManagerAccess: boolean;
  hasFullAccess: boolean;
  currentFilteredOrders: Order[];
  currentFilteredReturnOrders: ReturnOrder[];
  currentFilteredCancellationOrders: CancellationOrder[];
  currentFilteredSupplierReturns: SupplierReturn[];
  currentFilteredReplacementOrders: ReplacementOrder[];
  currentFilteredExchangeOrders: ExchangeOrder[];
  allOrders: Array<Order | ReturnOrder | CancellationOrder | SupplierReturn | ReplacementOrder | ExchangeOrder>;
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
  onStartOrder: (order: Order) => void;
  onContinueOrder: (order: Order) => void;
  onViewShipping: (order: Order) => void;
  onManageOrder: (order: Order) => void;
  onTrackOrder: (order: Order) => void;
  onCancelOrder: (order: Order) => void;
  onAdminOrder: (order: Order) => void;
  onQuickCancel: (order: Order) => void;
  onStartReturnProcess: (order: ReturnOrder) => void;
  onNavigateToReturnHandling?: (order: ReturnOrder) => void;
  onNavigateToOrderCancellation?: (order: CancellationOrder) => void;
  onStartSupplierReturnProcess: (order: SupplierReturn) => void;
  onStartReplacementProcess: (order: ReplacementOrder) => void;
  onProcessReplacement: (order: ReplacementOrder) => void;
  // Filter props
  searchTerm: string;
  statusFilter: string;
  priorityFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
}

export function OrderTable({
  currentRole,
  hasManagerAccess,
  hasFullAccess,
  currentFilteredOrders,
  currentFilteredReturnOrders,
  currentFilteredCancellationOrders,
  currentFilteredSupplierReturns,
  currentFilteredReplacementOrders,
  currentFilteredExchangeOrders,
  allOrders,
  currentPage,
  totalPages,
  startIndex,
  endIndex,
  onPreviousPage,
  onNextPage,
  onStartOrder,
  onContinueOrder,
  onViewShipping,
  onManageOrder,
  onTrackOrder,
  onCancelOrder,
  onAdminOrder,
  onQuickCancel,
  onStartReturnProcess,
  onNavigateToReturnHandling,
  onNavigateToOrderCancellation,
  onStartSupplierReturnProcess,
  onStartReplacementProcess,
  onProcessReplacement,
  searchTerm,
  statusFilter,
  priorityFilter,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
}: OrderTableProps) {
  return (
    <Card className="border border-border/60 shadow-sm">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-64">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search orders by ID or merchant name..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">To-Do</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="blocked">Blocked</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={onPriorityChange}>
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
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead className="w-[15%] text-base text-left">Order</TableHead>
              <TableHead className="w-[20%] hidden sm:table-cell text-base text-left">Merchants</TableHead>
              <TableHead className="w-[12%] hidden md:table-cell text-base text-left">Items</TableHead>
              <TableHead className="w-[15%] text-base text-left">Status</TableHead>
              <TableHead className="w-[15%] hidden lg:table-cell text-base text-left">Priority</TableHead>
              {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
                <TableHead className="w-[12%] hidden xl:table-cell text-base text-left">Assigned To</TableHead>
              )}
              <TableHead className="w-[12%] hidden lg:table-cell text-base text-left">Date</TableHead>
              <TableHead className="text-left w-[15%] text-base">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Regular Orders */}
            {currentFilteredOrders.map((order) => (
              <OrderTableRow
                key={order.id}
                order={order}
                currentRole={currentRole}
                hasManagerAccess={hasManagerAccess}
                hasFullAccess={hasFullAccess}
                onStart={onStartOrder}
                onContinue={onContinueOrder}
                onViewShipping={onViewShipping}
                onManage={onManageOrder}
                onTrack={onTrackOrder}
                onCancel={onCancelOrder}
                onAdmin={onAdminOrder}
                onQuickCancel={onQuickCancel}
              />
            ))}

            {/* Return Orders */}
            {currentFilteredReturnOrders.map((returnOrder) => (
              <ReturnOrderRow
                key={returnOrder.id}
                returnOrder={returnOrder}
                currentRole={currentRole}
                hasManagerAccess={hasManagerAccess}
                hasFullAccess={hasFullAccess}
                onStartReturnProcess={onStartReturnProcess}
                onNavigateToReturnHandling={onNavigateToReturnHandling}
              />
            ))}

            {/* Supplier Returns */}
            {currentFilteredSupplierReturns.map((supplierReturn) => (
              <SupplierReturnRow
                key={supplierReturn.id}
                supplierReturn={supplierReturn}
                currentRole={currentRole}
                hasManagerAccess={hasManagerAccess}
                hasFullAccess={hasFullAccess}
                onStartSupplierReturnProcess={onStartSupplierReturnProcess}
              />
            ))}

            {/* Replacement Orders */}
            {currentFilteredReplacementOrders.filter(order => order.replacementStatus === "pending" && order.id !== "REP-2025-002").map((replacementOrder) => (
              <ReplacementOrderRow
                key={replacementOrder.id}
                replacementOrder={replacementOrder}
                currentRole={currentRole}
                hasManagerAccess={hasManagerAccess}
                hasFullAccess={hasFullAccess}
                onStartReplacementProcess={onStartReplacementProcess}
                onProcessReplacement={onProcessReplacement}
              />
            ))}

            {/* Exchange Orders */}
            {currentFilteredExchangeOrders.map((exchangeOrder) => (
              <ExchangeOrderRow
                key={exchangeOrder.id}
                exchangeOrder={exchangeOrder}
                currentRole={currentRole}
                hasManagerAccess={hasManagerAccess}
                hasFullAccess={hasFullAccess}
              />
            ))}

            {/* Cancellation Orders */}
            {currentFilteredCancellationOrders.map((cancellationOrder) => (
              <CancellationOrderRow
                key={cancellationOrder.id}
                cancellationOrder={cancellationOrder}
                currentRole={currentRole}
                hasManagerAccess={hasManagerAccess}
                hasFullAccess={hasFullAccess}
                onNavigateToOrderCancellation={onNavigateToOrderCancellation}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {allOrders.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1}-{Math.min(endIndex, allOrders.length)} of {allOrders.length} orders
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onPreviousPage}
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
              onClick={onNextPage}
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
