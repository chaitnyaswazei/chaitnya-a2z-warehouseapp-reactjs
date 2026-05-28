// Warehouse Types

export interface OperatingHours {
  start: string;
  end: string;
}

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  timezone: string;
  operating_hours: Record<string, OperatingHours>;
  zones: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
  contact_email?: string;
  contact_phone?: string;
  manager_id?: number;
  manager_name?: string;
  total_staff?: number;
  capacity?: number;
}

export interface WarehouseListParams {
  page?: number;
  page_size?: number;
  is_active?: boolean;
  search?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface WarehouseListResponse {
  data: Warehouse[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
}

export interface CreateWarehouseRequest {
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  timezone: string;
  operating_hours?: Record<string, OperatingHours>;
  zones?: string[];
  contact_email?: string;
  contact_phone?: string;
}

export interface UpdateWarehouseRequest {
  name?: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
  timezone?: string;
  operating_hours?: Record<string, OperatingHours>;
  zones?: string[];
  is_active?: boolean;
  contact_email?: string;
  contact_phone?: string;
}
