/**
 * Inventory Service
 * Handles all inventory-related API calls
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`. To re-enable the backend, restore
 * the commented blocks and remove the mock returns.
 */

// import httpClient, { getErrorMessage } from './httpClient';
// import { API_ENDPOINTS } from '../../config/api';
// import { convertPagination } from './utils';
import type { InventoryItem, StockAdjustment } from '../../types/inventory';
import type {
  PaginatedResponse,
  InventoryListParams,
  StockAdjustmentRequest,
  StockTransferRequest,
  InventoryMovement,
} from '../../types/api';
import {
  getMockInventory,
  getMockInventoryItemById,
  getMockMovementHistory,
} from '../../constants/mockApiData';

class InventoryService {
  /**
   * Get list of inventory items with optional filters
   */
  async getInventory(params?: InventoryListParams): Promise<PaginatedResponse<InventoryItem>> {
    // const response = await httpClient.get<BackendPaginatedResponse<InventoryItem>>(
    //   API_ENDPOINTS.inventory.list,
    //   { params },
    // );
    // return convertPagination(response.data);

    const result = getMockInventory(params as Parameters<typeof getMockInventory>[0]);
    return {
      data: result.data as unknown as InventoryItem[],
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
   * Get single inventory item by ID
   */
  async getItem(id: string): Promise<InventoryItem> {
    // const response = await httpClient.get<ApiResponse<InventoryItem>>(
    //   API_ENDPOINTS.inventory.detail(id),
    // );
    // return response.data.data;
    return getMockInventoryItemById(id) as unknown as InventoryItem;
  }

  /**
   * Adjust stock for an item
   */
  async adjustStock(id: string, request: StockAdjustmentRequest): Promise<StockAdjustment> {
    // const response = await httpClient.post<ApiResponse<StockAdjustment>>(
    //   API_ENDPOINTS.inventory.adjust(id),
    //   request,
    // );
    // return response.data.data;
    return {
      id: `ADJ-${Date.now()}`,
      item_id: id,
      quantity: request.quantity,
      type: request.type,
      reason: request.reason,
      performed_at: new Date().toISOString(),
    } as unknown as StockAdjustment;
  }

  /**
   * Transfer stock between locations
   */
  async transferStock(_request: StockTransferRequest): Promise<{ success: boolean; transfer_id: string }> {
    // const response = await httpClient.post<ApiResponse<{ success: boolean; transfer_id: string }>>(
    //   API_ENDPOINTS.inventory.transfer,
    //   request,
    // );
    // return response.data.data;
    return { success: true, transfer_id: `TRF-${Date.now()}` };
  }

  /**
   * Get movement history for an item
   */
  async getMovementHistory(_id: string): Promise<InventoryMovement[]> {
    // const response = await httpClient.get<ApiResponse<InventoryMovement[]>>(
    //   API_ENDPOINTS.inventory.history(id),
    // );
    // return response.data.data;
    return getMockMovementHistory() as unknown as InventoryMovement[];
  }

  /**
   * Add stock to an item
   */
  async addStock(id: string, quantity: number, reason: string): Promise<StockAdjustment> {
    return this.adjustStock(id, { quantity, type: 'add', reason });
  }

  /**
   * Remove stock from an item
   */
  async removeStock(id: string, quantity: number, reason: string): Promise<StockAdjustment> {
    return this.adjustStock(id, { quantity, type: 'remove', reason });
  }

  /**
   * Get low stock items
   */
  async getLowStockItems(): Promise<InventoryItem[]> {
    const response = await this.getInventory({ status: 'low-stock' });
    return response.data;
  }

  /**
   * Get out of stock items
   */
  async getOutOfStockItems(): Promise<InventoryItem[]> {
    const response = await this.getInventory({ status: 'out-of-stock' });
    return response.data;
  }

  /**
   * Search inventory by SKU or name
   */
  async searchInventory(query: string): Promise<InventoryItem[]> {
    const response = await this.getInventory({ search: query });
    return response.data;
  }
}

export const inventoryService = new InventoryService();
