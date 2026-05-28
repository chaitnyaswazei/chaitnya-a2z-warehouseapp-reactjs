/**
 * Suppliers API service.
 *
 * NOTE: Real HTTP calls are commented out and the service returns mock data
 * from `src/constants/mockApiData.json`.
 */

// import apiClient from '../client';
// import { API_ENDPOINTS } from '../client/config';
import {
  Supplier,
  SupplierListParams,
  SupplierListResponse,
  CreateSupplierRequest,
  UpdateSupplierRequest,
} from '../types/suppliers.types';
import {
  getMockSuppliers,
  getMockSupplierById,
} from '../../constants/mockApiData';

const buildSupplierList = (params: SupplierListParams): SupplierListResponse => {
  const result = getMockSuppliers({
    page: params.page,
    page_size: params.page_size,
    search: params.search,
  });
  return {
    data: result.data as unknown as Supplier[],
    pagination: {
      page: result.page,
      page_size: result.limit,
      total_items: result.total,
      total_pages: result.totalPages,
    },
  };
};

const buildSupplierFromRequest = (data: CreateSupplierRequest | UpdateSupplierRequest): Supplier => ({
  id: `SUP-${Date.now()}`,
  code: (data as CreateSupplierRequest).code ?? 'SUP-NEW',
  company_name: (data as CreateSupplierRequest).company_name ?? 'New Supplier',
  contact_name: data.contact_name ?? null,
  email: data.email ?? null,
  phone: data.phone ?? null,
  website: data.website ?? null,
  address: {
    street: data.address_street ?? null,
    city: data.address_city ?? null,
    state: data.address_state ?? null,
    postal_code: data.address_postal_code ?? null,
    country: data.address_country ?? null,
  },
  payment_terms: data.payment_terms ?? null,
  lead_time_days: data.lead_time_days ?? null,
  notes: data.notes ?? null,
  is_active: data.is_active ?? true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
});

export const suppliersService = {
  async list(params: SupplierListParams = {}): Promise<SupplierListResponse> {
    // const response = await apiClient.get<SupplierListResponse>(
    //   API_ENDPOINTS.suppliers,
    //   { params },
    // );
    // return response.data;
    return buildSupplierList(params);
  },

  async getById(id: string): Promise<Supplier> {
    // const response = await apiClient.get<{ success: boolean; data: Supplier }>(
    //   `${API_ENDPOINTS.suppliers}/${id}`,
    // );
    // return response.data.data;
    return getMockSupplierById(id) as unknown as Supplier;
  },

  async create(data: CreateSupplierRequest): Promise<Supplier> {
    // const response = await apiClient.post<{ success: boolean; data: Supplier }>(
    //   API_ENDPOINTS.suppliers,
    //   data,
    // );
    // return response.data.data;
    return buildSupplierFromRequest(data);
  },

  async update(id: string, data: UpdateSupplierRequest): Promise<Supplier> {
    // const response = await apiClient.put<{ success: boolean; data: Supplier }>(
    //   `${API_ENDPOINTS.suppliers}/${id}`,
    //   data,
    // );
    // return response.data.data;
    const existing = getMockSupplierById(id) as unknown as Supplier;
    return { ...existing, ...buildSupplierFromRequest(data), id };
  },

  async delete(_id: string): Promise<void> {
    // await apiClient.delete(`${API_ENDPOINTS.suppliers}/${id}`);
  },
};
