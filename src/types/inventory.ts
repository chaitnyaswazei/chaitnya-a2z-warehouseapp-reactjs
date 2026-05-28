export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock' | 'discontinued';

export interface InventoryItem {
  id: string;
  uuid?: string; // Backend UUID
  sku: string;
  name: string;
  product_name?: string; // Backend field name
  description?: string;
  category: string;
  category_id?: string;
  location: string;
  zone: string;
  zone_id?: string;
  aisle?: string;
  shelf?: string;
  bin?: string;
  bin_location?: string; // Backend combined location
  quantity: number;
  available_quantity?: number;
  reserved_quantity?: number;
  minQuantity: number;
  min_quantity?: number; // Backend field name
  maxQuantity: number;
  max_quantity?: number; // Backend field name
  reorder_point?: number;
  status: StockStatus;
  stock_status?: StockStatus; // Backend field name
  lastUpdated: string;
  last_updated?: string; // Backend field name
  updated_at?: string; // Backend timestamp
  created_at?: string;
  barcode?: string;
  upc?: string;
  weight?: number;
  weight_unit?: string;
  dimensions?: {
    length?: number;
    width?: number;
    height?: number;
    unit?: string;
  };
  warehouse_id?: string;
  supplier_id?: string;
  cost_price?: number;
  selling_price?: number;
  is_active?: boolean;
}

export interface StockAdjustment {
  id: string;
  uuid?: string;
  itemId: string;
  item_id?: string; // Backend field name
  inventory_item_id?: string;
  type: 'add' | 'remove' | 'transfer' | 'adjustment';
  adjustment_type?: string; // Backend field name
  quantity: number;
  previous_quantity?: number;
  new_quantity?: number;
  reason: string;
  notes?: string;
  performedBy: string;
  performed_by?: string; // Backend field name
  user_id?: string;
  timestamp: string;
  created_at?: string; // Backend timestamp
  reference_type?: string;
  reference_id?: string;
}
