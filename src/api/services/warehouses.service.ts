/**
 * Warehouses API service.
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  Warehouse,
  WarehouseListParams,
  WarehouseListResponse,
  CreateWarehouseRequest,
  UpdateWarehouseRequest,
} from '../types/warehouses.types';
import {
  getMockWarehouses,
  getMockWarehouseZones,
} from '../../constants/mockApiData';

const toWarehouse = (raw: Record<string, unknown>): Warehouse => ({
  id: String(raw.id ?? ''),
  name: String(raw.name ?? ''),
  code: String(raw.code ?? ''),
  address: String(raw.address ?? ''),
  city: '',
  state: '',
  postal_code: '',
  country: 'USA',
  timezone: 'America/Los_Angeles',
  operating_hours: {},
  zones: [],
  is_active: raw.status === 'active',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  capacity: typeof raw.capacity === 'number' ? raw.capacity : undefined,
});

export const warehousesService = {
  async list(params: WarehouseListParams = {}): Promise<WarehouseListResponse> {
    // const response = await apiClient.get<WarehouseListResponse>(
    //   API_ENDPOINTS.warehouses,
    //   { params },
    // );
    // return response.data;
    const all = (getMockWarehouses() as Record<string, unknown>[]).map(toWarehouse);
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

  async getById(id: string): Promise<Warehouse> {
    // const response = await apiClient.get<{ success: boolean; data: Warehouse }>(
    //   `${API_ENDPOINTS.warehouses}/${id}`,
    // );
    // return response.data.data;
    const all = (getMockWarehouses() as Record<string, unknown>[]).map(toWarehouse);
    return all.find((w) => w.id === id) ?? all[0];
  },

  async create(data: CreateWarehouseRequest): Promise<Warehouse> {
    // const response = await apiClient.post<{ success: boolean; data: Warehouse }>(
    //   API_ENDPOINTS.warehouses,
    //   data,
    // );
    // return response.data.data;
    return {
      id: `WH-${Date.now()}`,
      ...data,
      operating_hours: data.operating_hours ?? {},
      zones: data.zones ?? [],
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Warehouse;
  },

  async update(id: string, data: UpdateWarehouseRequest): Promise<Warehouse> {
    // const response = await apiClient.put<{ success: boolean; data: Warehouse }>(
    //   `${API_ENDPOINTS.warehouses}/${id}`,
    //   data,
    // );
    // return response.data.data;
    const existing = await this.getById(id);
    return { ...existing, ...data, updated_at: new Date().toISOString() } as Warehouse;
  },

  async delete(_id: string): Promise<void> {
    // await apiClient.delete(`${API_ENDPOINTS.warehouses}/${id}`);
  },

  async getZones(warehouseId: string): Promise<{ id: string; name: string; type: string }[]> {
    // const response = await apiClient.get<{ success: boolean; data: ... }>(
    //   `${API_ENDPOINTS.warehouses}/${warehouseId}/zones`,
    // );
    // return response.data.data;
    const zones = getMockWarehouseZones() as Record<string, unknown>[];
    return zones
      .filter((z) => z.warehouse_id === warehouseId)
      .map((z) => ({
        id: String(z.id ?? ''),
        name: String(z.name ?? ''),
        type: String(z.type ?? ''),
      }));
  },
};
