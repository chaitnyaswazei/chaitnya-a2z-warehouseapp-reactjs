/**
 * Orders Service
 * Handles all order-related API calls
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`. To re-enable the backend, restore
 * the commented blocks and remove the mock returns.
 */

// import httpClient, { getErrorMessage } from './httpClient';
// import { API_ENDPOINTS } from '../../config/api';
// import { convertPagination } from './utils';
import type { Order, OrderItem } from '../../types/order';
import type {
  PaginatedResponse,
  OrderListParams,
  OrderStatusUpdateRequest,
  OrderAssignRequest,
  BulkAssignRequest,
  OrderTimelineEvent,
  OrderIssue,
  OrderNote,
  CreateOrderIssueRequest,
  ResolveOrderIssueRequest,
  CreateOrderNoteRequest,
} from '../../types/api';
import {
  getMockOrders,
  getMockOrderById,
  getMockOrderTimeline,
  getMockOrderIssues,
} from '../../constants/mockApiData';

class OrdersService {
  /**
   * Get list of orders with optional filters
   */
  async getOrders(params?: OrderListParams): Promise<PaginatedResponse<Order>> {
    // const response = await httpClient.get<BackendPaginatedResponse<Order>>(
    //   API_ENDPOINTS.orders.list,
    //   { params },
    // );
    // return convertPagination(response.data);

    const result = getMockOrders(params as Parameters<typeof getMockOrders>[0]);
    return {
      data: result.data as unknown as Order[],
      meta: {
        current_page: result.page,
        last_page: result.totalPages,
        per_page: result.limit,
        total: result.total,
        from: (result.page - 1) * result.limit + 1,
        to: Math.min(result.page * result.limit, result.total),
      },
    };
  }

  /**
   * Get single order by ID
   */
  async getOrder(id: string): Promise<Order> {
    // const response = await httpClient.get<ApiResponse<Order>>(
    //   API_ENDPOINTS.orders.detail(id),
    // );
    // return response.data.data;
    return getMockOrderById(id) as unknown as Order;
  }

  /**
   * Update order status
   */
  async updateStatus(id: string, request: OrderStatusUpdateRequest): Promise<Order> {
    // const response = await httpClient.patch<ApiResponse<Order>>(
    //   API_ENDPOINTS.orders.status(id),
    //   request,
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, status: request.status } as Order;
  }

  /**
   * Mark item as picked
   */
  async pickItem(_orderId: string, itemId: string, quantity?: number): Promise<OrderItem> {
    // const response = await httpClient.post<ApiResponse<OrderItem>>(
    //   API_ENDPOINTS.orders.pickItem(orderId, itemId),
    //   { quantity },
    // );
    // return response.data.data;
    return { id: itemId, status: 'picked', quantity: quantity ?? 1 } as unknown as OrderItem;
  }

  /**
   * Mark order as packed
   */
  async markPacked(id: string): Promise<Order> {
    // const response = await httpClient.post<ApiResponse<Order>>(
    //   API_ENDPOINTS.orders.pack(id),
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, status: 'packing' } as unknown as Order;
  }

  /**
   * Assign order to user
   */
  async assignOrder(id: string, _request: OrderAssignRequest): Promise<Order> {
    // const response = await httpClient.post<ApiResponse<Order>>(
    //   API_ENDPOINTS.orders.assign(id),
    //   request,
    // );
    // return response.data.data;
    return getMockOrderById(id) as unknown as Order;
  }

  /**
   * Bulk assign orders to user
   */
  async bulkAssign(_request: BulkAssignRequest): Promise<{ success: number; failed: number }> {
    // const response = await httpClient.post<ApiResponse<{ success: number; failed: number }>>(
    //   API_ENDPOINTS.orders.bulkAssign,
    //   request,
    // );
    // return response.data.data;
    return { success: 1, failed: 0 };
  }

  /**
   * Cancel order
   */
  async cancelOrder(id: string, _reason: string): Promise<Order> {
    // const response = await httpClient.post<ApiResponse<Order>>(
    //   API_ENDPOINTS.orders.cancel(id),
    //   { reason },
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, status: 'cancelled' } as Order;
  }

  /**
   * Get order timeline/history
   */
  async getTimeline(_id: string): Promise<OrderTimelineEvent[]> {
    // const response = await httpClient.get<ApiResponse<OrderTimelineEvent[]>>(
    //   API_ENDPOINTS.orders.timeline(id),
    // );
    // return response.data.data;
    return getMockOrderTimeline() as unknown as OrderTimelineEvent[];
  }

  /**
   * Start picking for an order
   */
  async startPicking(id: string): Promise<Order> {
    return this.updateStatus(id, { status: 'picking' });
  }

  /**
   * Start packing for an order
   */
  async startPacking(id: string): Promise<Order> {
    return this.updateStatus(id, { status: 'packing' });
  }

  /**
   * Mark order as shipped
   */
  async markShipped(id: string, _trackingNumber?: string, _carrier?: string): Promise<Order> {
    // const response = await httpClient.post<ApiResponse<Order>>(
    //   `${API_ENDPOINTS.orders.detail(id)}/ship`,
    //   { tracking_number: trackingNumber, carrier },
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, status: 'shipped' } as Order;
  }

  /**
   * Update order priority
   */
  async updatePriority(id: string, priority: string): Promise<Order> {
    // const response = await httpClient.patch<ApiResponse<Order>>(
    //   API_ENDPOINTS.orders.priority(id),
    //   { priority },
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, priority } as unknown as Order;
  }

  /**
   * Escalate order to manager
   */
  async escalateOrder(id: string, _reason: string): Promise<Order> {
    // const response = await httpClient.post<ApiResponse<Order>>(
    //   API_ENDPOINTS.orders.escalate(id),
    //   { reason },
    // );
    // return response.data.data;
    return getMockOrderById(id) as unknown as Order;
  }

  /**
   * Split order into multiple orders
   */
  async splitOrder(id: string, _splitItems: { item_id: string; quantity: number }[]): Promise<Order[]> {
    // const response = await httpClient.post<ApiResponse<Order[]>>(
    //   API_ENDPOINTS.orders.split(id),
    //   { items: splitItems },
    // );
    // return response.data.data;
    return [getMockOrderById(id) as unknown as Order];
  }

  /**
   * Add note to order
   */
  async addNote(_id: string, note: CreateOrderNoteRequest): Promise<OrderNote> {
    // const response = await httpClient.post<ApiResponse<OrderNote>>(
    //   API_ENDPOINTS.orders.notes(id),
    //   note,
    // );
    // return response.data.data;
    return {
      id: `NOTE-${Date.now()}`,
      content: note.content,
      is_internal: note.is_internal ?? false,
      created_at: new Date().toISOString(),
    } as unknown as OrderNote;
  }

  /**
   * Get order issues
   */
  async getIssues(_id: string): Promise<OrderIssue[]> {
    // const response = await httpClient.get<ApiResponse<OrderIssue[]>>(
    //   API_ENDPOINTS.orders.issues(id),
    // );
    // return response.data.data;
    return getMockOrderIssues() as unknown as OrderIssue[];
  }

  /**
   * Report issue on order
   */
  async reportIssue(_id: string, issue: CreateOrderIssueRequest): Promise<OrderIssue> {
    // const response = await httpClient.post<ApiResponse<OrderIssue>>(
    //   API_ENDPOINTS.orders.issues(id),
    //   issue,
    // );
    // return response.data.data;
    return {
      id: `ISS-${Date.now()}`,
      ...issue,
      status: 'open',
      created_at: new Date().toISOString(),
    } as unknown as OrderIssue;
  }

  /**
   * Resolve order issue
   */
  async resolveIssue(
    _orderId: string,
    issueId: string,
    resolution: ResolveOrderIssueRequest,
  ): Promise<OrderIssue> {
    // const response = await httpClient.post<ApiResponse<OrderIssue>>(
    //   API_ENDPOINTS.orders.resolveIssue(orderId, issueId),
    //   resolution,
    // );
    // return response.data.data;
    return {
      id: issueId,
      ...resolution,
      status: 'resolved',
      resolved_at: new Date().toISOString(),
    } as unknown as OrderIssue;
  }
}

export const ordersService = new OrdersService();
