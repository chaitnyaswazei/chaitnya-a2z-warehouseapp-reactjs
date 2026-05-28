/**
 * Orders API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  Order,
  OrderListParams,
  OrderListResponse,
  UpdateStatusRequest,
  PickItemRequest,
  AssignOrderRequest,
  BulkAssignRequest,
  UpdatePriorityRequest,
  AddNoteRequest,
  OrderIssue,
  ReportIssueRequest,
  ResolveIssueRequest,
  OrderTimeline,
} from '../types/orders.types';
import {
  getMockOrders,
  getMockOrderById,
  getMockOrderTimeline,
  getMockOrderIssues,
} from '../../constants/mockApiData';

export const ordersService = {
  async list(params: OrderListParams = {}): Promise<OrderListResponse> {
    // const response = await apiClient.get<OrderListResponse>(API_ENDPOINTS.orders, { params });
    // return response.data;
    const result = getMockOrders({
      page: params.page,
      page_size: params.page_size,
      status: params.status,
      priority: params.priority,
      search: params.search,
    });
    return {
      data: result.data as unknown as Order[],
      pagination: {
        page: result.page,
        page_size: result.limit,
        total_items: result.total,
        total_pages: result.totalPages,
      },
    };
  },

  async getById(id: string): Promise<Order> {
    // const response = await apiClient.get<{ success: boolean; data: Order }>(
    //   `${API_ENDPOINTS.orders}/${id}`,
    // );
    // return response.data.data;
    return getMockOrderById(id) as unknown as Order;
  },

  async updateStatus(id: string, data: UpdateStatusRequest): Promise<Order> {
    // const response = await apiClient.patch<{ success: boolean; data: Order }>(
    //   `${API_ENDPOINTS.orders}/${id}/status`,
    //   data,
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, status: data.status } as Order;
  },

  async pickItem(_orderId: string, _itemId: string, _data: PickItemRequest): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.orders}/${orderId}/items/${itemId}/pick`, data);
  },

  async packOrder(_id: string): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.orders}/${id}/pack`);
  },

  async assign(id: string, data: AssignOrderRequest): Promise<Order> {
    // const response = await apiClient.post<{ success: boolean; data: Order }>(
    //   `${API_ENDPOINTS.orders}/${id}/assign`,
    //   data,
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, assigned_to: Number(data.assignee_id) || undefined } as Order;
  },

  async bulkAssign(_data: BulkAssignRequest): Promise<void> {
    // await apiClient.post(API_ENDPOINTS.ordersBulkAssign, data);
  },

  async updatePriority(id: string, data: UpdatePriorityRequest): Promise<Order> {
    // const response = await apiClient.patch<{ success: boolean; data: Order }>(
    //   `${API_ENDPOINTS.orders}/${id}/priority`,
    //   data,
    // );
    // return response.data.data;
    const order = getMockOrderById(id) as unknown as Order;
    return { ...order, priority: data.priority } as Order;
  },

  async cancel(_id: string, _reason: string): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.orders}/${id}/cancel`, { reason });
  },

  async escalate(_id: string, _reason: string): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.orders}/${id}/escalate`, { reason });
  },

  async split(id: string, _itemIds: string[], _reason: string): Promise<Order> {
    // const response = await apiClient.post<{ success: boolean; data: Order }>(
    //   `${API_ENDPOINTS.orders}/${id}/split`,
    //   { item_ids: itemIds, reason },
    // );
    // return response.data.data;
    return getMockOrderById(id) as unknown as Order;
  },

  async getTimeline(_id: string): Promise<OrderTimeline[]> {
    // const response = await apiClient.get<{ success: boolean; data: OrderTimeline[] }>(
    //   `${API_ENDPOINTS.orders}/${id}/timeline`,
    // );
    // return response.data.data;
    return getMockOrderTimeline() as unknown as OrderTimeline[];
  },

  async addNote(_id: string, _data: AddNoteRequest): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.orders}/${id}/notes`, data);
  },

  async getIssues(_id: string): Promise<OrderIssue[]> {
    // const response = await apiClient.get<{ success: boolean; data: OrderIssue[] }>(
    //   `${API_ENDPOINTS.orders}/${id}/issues`,
    // );
    // return response.data.data;
    return getMockOrderIssues() as unknown as OrderIssue[];
  },

  async reportIssue(_orderId: string, data: ReportIssueRequest): Promise<OrderIssue> {
    // const response = await apiClient.post<{ success: boolean; data: OrderIssue }>(
    //   `${API_ENDPOINTS.orders}/${orderId}/issues`,
    //   data,
    // );
    // return response.data.data;
    return {
      id: `ISS-${Date.now()}`,
      ...data,
      status: 'open',
      created_at: new Date().toISOString(),
    } as unknown as OrderIssue;
  },

  async resolveIssue(
    _orderId: string,
    _issueId: string,
    _data: ResolveIssueRequest,
  ): Promise<void> {
    // await apiClient.post(
    //   `${API_ENDPOINTS.orders}/${orderId}/issues/${issueId}/resolve`,
    //   data,
    // );
  },
};
