/**
 * Suppliers API Hook
 * Provides supplier management functionality with data fetching and mutations
 */

import { useState, useEffect, useCallback } from 'react';
import { suppliersService } from '../api/services';
import {
  Supplier,
  SupplierListParams,
  CreateSupplierRequest,
  UpdateSupplierRequest,
} from '../api/types/suppliers.types';

interface UseSuppliersState {
  suppliers: Supplier[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
  };
  isLoading: boolean;
  error: string | null;
}

interface UseSuppliersReturn extends UseSuppliersState {
  refetch: () => Promise<void>;
  setParams: (params: SupplierListParams) => void;
}

/**
 * Hook for fetching suppliers list with pagination and filtering
 */
export function useSuppliers(initialParams: SupplierListParams = {}): UseSuppliersReturn {
  const [params, setParams] = useState<SupplierListParams>(initialParams);
  const [state, setState] = useState<UseSuppliersState>({
    suppliers: [],
    pagination: { page: 1, page_size: 20, total_items: 0, total_pages: 0 },
    isLoading: true,
    error: null,
  });

  const fetchSuppliers = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await suppliersService.list(params);
      setState({
        suppliers: response.data,
        pagination: response.pagination,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch suppliers';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
    }
  }, [params]);

  useEffect(() => {
    fetchSuppliers();
  }, [fetchSuppliers]);

  return {
    ...state,
    refetch: fetchSuppliers,
    setParams,
  };
}

interface UseSupplierMutationsReturn {
  createSupplier: (data: CreateSupplierRequest) => Promise<Supplier | null>;
  updateSupplier: (id: string, data: UpdateSupplierRequest) => Promise<Supplier | null>;
  deleteSupplier: (id: string) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for supplier create/update/delete mutations
 */
export function useSupplierMutations(): UseSupplierMutationsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSupplier = useCallback(async (data: CreateSupplierRequest): Promise<Supplier | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await suppliersService.create(data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create supplier';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateSupplier = useCallback(async (id: string, data: UpdateSupplierRequest): Promise<Supplier | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await suppliersService.update(id, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update supplier';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteSupplier = useCallback(async (id: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await suppliersService.delete(id);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete supplier';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { createSupplier, updateSupplier, deleteSupplier, isLoading, error };
}
