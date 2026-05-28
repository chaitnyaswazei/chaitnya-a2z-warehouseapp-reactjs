/**
 * API Utility Functions
 * Shared helpers for API service layer
 */

import type { BackendPaginatedResponse, PaginatedResponse } from '../../types/api';

/**
 * Convert backend pagination format to frontend format
 * Backend returns: { data, pagination: { page, page_size, total_items, total_pages } }
 * Frontend expects: { data, meta: { current_page, last_page, per_page, total, from, to } }
 */
export function convertPagination<T>(response: BackendPaginatedResponse<T>): PaginatedResponse<T> {
  const { data, pagination } = response;
  return {
    data,
    meta: {
      current_page: pagination.page,
      last_page: pagination.total_pages,
      per_page: pagination.page_size,
      total: pagination.total_items,
      from: (pagination.page - 1) * pagination.page_size + 1,
      to: Math.min(pagination.page * pagination.page_size, pagination.total_items),
    },
  };
}
