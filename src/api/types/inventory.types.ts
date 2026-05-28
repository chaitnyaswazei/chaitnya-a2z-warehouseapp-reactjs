// Inventory Types

export type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'discontinued';
export type AdjustmentType = 'add' | 'remove' | 'set';
export type MovementType = 'in' | 'out' | 'transfer' | 'adjustment';

export interface InventoryLocation {
  zone: string;
  aisle?: string;
  shelf?: string;
  bin?: string;
}

export interface InventoryItem {
  id: string;
  product_name: string;
  sku: string;
  category: string;
  description?: string;
  quantity: number;
  reserved_quantity: number;
  available_quantity: number;
  min_quantity: number;
  max_quantity: number;
  location: InventoryLocation;
  location_zone: string;
  status: InventoryStatus;
  warehouse_id: string;
  last_updated: string;
  cost?: number;
  value?: number;
  unit?: string;
  barcode?: string;
  image_url?: string;
}

export interface InventoryListParams {
  page?: number;
  page_size?: number;
  category?: string;
  status?: InventoryStatus;
  search?: string;
  location_zone?: string;
  warehouse_id?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface InventoryListResponse {
  data: InventoryItem[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
}

export interface StockAdjustmentRequest {
  adjustment_type: AdjustmentType;
  quantity: number;
  reason: string;
  notes?: string;
  reference?: string;
}

export interface TransferStockRequest {
  item_id: string;
  quantity: number;
  from_location: InventoryLocation;
  to_location: InventoryLocation;
  reason?: string;
  notes?: string;
}

export interface MovementHistoryParams {
  movement_type?: MovementType;
  start_date?: string;
  end_date?: string;
  page?: number;
  page_size?: number;
}

export interface MovementHistory {
  id: string;
  item_id: string;
  movement_type: MovementType;
  quantity: number;
  from_location?: InventoryLocation;
  to_location?: InventoryLocation;
  reason: string;
  performed_by: number;
  performed_by_name?: string;
  performed_at: string;
  reference?: string;
  notes?: string;
}

export interface MovementHistoryResponse {
  data: MovementHistory[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
}
