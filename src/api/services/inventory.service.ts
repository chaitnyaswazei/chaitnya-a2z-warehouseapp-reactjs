/**
 * Inventory API service (modern apiClient layer).
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  InventoryItem,
  InventoryListParams,
  InventoryListResponse,
  StockAdjustmentRequest,
  TransferStockRequest,
  MovementHistoryParams,
  MovementHistoryResponse,
} from '../types/inventory.types';
import {
  getMockInventory,
  getMockInventoryItemById,
  getMockMovementHistory,
} from '../../constants/mockApiData';

export const inventoryService = {
  async list(params: InventoryListParams = {}): Promise<InventoryListResponse> {
    // const response = await apiClient.get<InventoryListResponse>(API_ENDPOINTS.inventory, { params });
    // return response.data;
    const result = getMockInventory({
      page: params.page,
      page_size: params.page_size,
      category: params.category,
      status: params.status,
      search: params.search,
    });
    return {
      data: result.data as unknown as InventoryItem[],
      pagination: {
        page: result.page,
        page_size: result.limit,
        total_items: result.total,
        total_pages: result.totalPages,
      },
    };
  },

  async getById(id: string): Promise<InventoryItem> {
    // const response = await apiClient.get<{ success: boolean; data: InventoryItem }>(
    //   `${API_ENDPOINTS.inventory}/${id}`,
    // );
    // return response.data.data;
    return getMockInventoryItemById(id) as unknown as InventoryItem;
  },

  async adjustStock(id: string, data: StockAdjustmentRequest): Promise<InventoryItem> {
    // const response = await apiClient.post<{ success: boolean; data: InventoryItem }>(
    //   `${API_ENDPOINTS.inventory}/${id}/adjust`,
    //   data,
    // );
    // return response.data.data;
    const item = getMockInventoryItemById(id) as unknown as InventoryItem & { quantity?: number };
    const delta = data.type === 'add' ? Math.abs(data.quantity) : -Math.abs(data.quantity);
    return { ...item, quantity: (item.quantity ?? 0) + delta } as InventoryItem;
  },

  async transferStock(_data: TransferStockRequest): Promise<void> {
    // await apiClient.post(`${API_ENDPOINTS.inventory}/transfer`, data);
  },

  async getMovementHistory(
    _id: string,
    params: MovementHistoryParams = {},
  ): Promise<MovementHistoryResponse> {
    // const response = await apiClient.get<MovementHistoryResponse>(
    //   `${API_ENDPOINTS.inventory}/${id}/history`,
    //   { params },
    // );
    // return response.data;
    const all = getMockMovementHistory() as unknown as MovementHistoryResponse['data'];
    const page = params.page ?? 1;
    const pageSize = params.page_size ?? 10;
    return {
      data: all.slice((page - 1) * pageSize, page * pageSize),
      pagination: {
        page,
        page_size: pageSize,
        total_items: all.length,
        total_pages: Math.max(1, Math.ceil(all.length / pageSize)),
      },
    };
  },
};
