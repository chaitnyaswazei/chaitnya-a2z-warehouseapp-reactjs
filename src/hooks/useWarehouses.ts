/**
 * Warehouses API Hook
 * Provides warehouse management functionality with data fetching and mutations
 */

import { useState, useEffect, useCallback } from 'react';
import { warehousesService } from '../api/services';
import {
  Warehouse,
  WarehouseListParams,
  CreateWarehouseRequest,
  UpdateWarehouseRequest,
} from '../api/types/warehouses.types';

interface UseWarehousesState {
  warehouses: Warehouse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
}

interface UseWarehousesReturn extends UseWarehousesState {
  refetch: () => Promise<void>;
  setParams: (params: WarehouseListParams) => void;
}

/**
 * Hook for fetching warehouses list with pagination and filtering
 */
export function useWarehouses(initialParams: WarehouseListParams = {}): UseWarehousesReturn {
  const [params, setParams] = useState<WarehouseListParams>(initialParams);
  const [state, setState] = useState<UseWarehousesState>({
    warehouses: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    isLoading: true,
    error: null,
  });

  const fetchWarehouses = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await warehousesService.list(params);
      setState({
        warehouses: response.data,
        pagination: response.pagination,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch warehouses';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
    }
  }, [params]);

  useEffect(() => {
    fetchWarehouses();
  }, [fetchWarehouses]);

  return {
    ...state,
    refetch: fetchWarehouses,
    setParams,
  };
}

interface UseWarehouseReturn {
  warehouse: Warehouse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching a single warehouse by ID
 */
export function useWarehouse(warehouseId: string | null): UseWarehouseReturn {
  const [warehouse, setWarehouse] = useState<Warehouse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWarehouse = useCallback(async () => {
    if (!warehouseId) {
      setWarehouse(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await warehousesService.getById(warehouseId);
      setWarehouse(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch warehouse';
      setError(errorMessage);
      setWarehouse(null);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId]);

  useEffect(() => {
    fetchWarehouse();
  }, [fetchWarehouse]);

  return { warehouse, isLoading, error, refetch: fetchWarehouse };
}

interface UseWarehouseMutationsReturn {
  createWarehouse: (data: CreateWarehouseRequest) => Promise<Warehouse | null>;
  updateWarehouse: (warehouseId: string, data: UpdateWarehouseRequest) => Promise<Warehouse | null>;
  deleteWarehouse: (warehouseId: string) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for warehouse mutations (create, update, delete)
 */
export function useWarehouseMutations(): UseWarehouseMutationsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createWarehouse = useCallback(async (data: CreateWarehouseRequest): Promise<Warehouse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await warehousesService.create(data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create warehouse';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateWarehouse = useCallback(async (warehouseId: string, data: UpdateWarehouseRequest): Promise<Warehouse | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await warehousesService.update(warehouseId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update warehouse';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteWarehouse = useCallback(async (warehouseId: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await warehousesService.delete(warehouseId);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete warehouse';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    createWarehouse,
    updateWarehouse,
    deleteWarehouse,
    isLoading,
    error,
  };
}

interface UseWarehouseZonesReturn {
  zones: { id: string; name: string; type: string }[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching warehouse zones
 */
export function useWarehouseZones(warehouseId: string | null): UseWarehouseZonesReturn {
  const [zones, setZones] = useState<{ id: string; name: string; type: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchZones = useCallback(async () => {
    if (!warehouseId) {
      setZones([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await warehousesService.getZones(warehouseId);
      setZones(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch warehouse zones';
      setError(errorMessage);
      setZones([]);
    } finally {
      setIsLoading(false);
    }
  }, [warehouseId]);

  useEffect(() => {
    fetchZones();
  }, [fetchZones]);

  return { zones, isLoading, error, refetch: fetchZones };
}
