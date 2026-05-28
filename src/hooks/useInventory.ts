/**
 * Inventory API Hook
 * Provides inventory management functionality with data fetching and mutations
 */

import { useState, useEffect, useCallback } from 'react';
import { inventoryService } from '../api/services';
import {
  InventoryItem,
  InventoryListParams,
  InventoryListResponse,
  StockAdjustmentRequest,
  TransferStockRequest,
  MovementHistoryParams,
  MovementHistory,
} from '../api/types/inventory.types';

interface UseInventoryState {
  items: InventoryItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
}

interface UseInventoryReturn extends UseInventoryState {
  refetch: () => Promise<void>;
  setParams: (params: InventoryListParams) => void;
}

/**
 * Hook for fetching inventory list with pagination and filtering
 */
export function useInventory(initialParams: InventoryListParams = {}): UseInventoryReturn {
  const [params, setParams] = useState<InventoryListParams>(initialParams);
  const [state, setState] = useState<UseInventoryState>({
    items: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    isLoading: true,
    error: null,
  });

  const fetchInventory = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await inventoryService.list(params);
      setState({
        items: response.data,
        pagination: response.pagination,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch inventory';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
    }
  }, [params]);

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  return {
    ...state,
    refetch: fetchInventory,
    setParams,
  };
}

interface UseInventoryItemReturn {
  item: InventoryItem | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching a single inventory item by ID
 */
export function useInventoryItem(itemId: string | null): UseInventoryItemReturn {
  const [item, setItem] = useState<InventoryItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItem = useCallback(async () => {
    if (!itemId) {
      setItem(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await inventoryService.getById(itemId);
      setItem(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch inventory item';
      setError(errorMessage);
      setItem(null);
    } finally {
      setIsLoading(false);
    }
  }, [itemId]);

  useEffect(() => {
    fetchItem();
  }, [fetchItem]);

  return { item, isLoading, error, refetch: fetchItem };
}

interface UseInventoryMutationsReturn {
  adjustStock: (itemId: string, data: StockAdjustmentRequest) => Promise<InventoryItem | null>;
  transferStock: (data: TransferStockRequest) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for inventory mutations (adjust stock, transfer)
 */
export function useInventoryMutations(): UseInventoryMutationsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const adjustStock = useCallback(async (itemId: string, data: StockAdjustmentRequest): Promise<InventoryItem | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await inventoryService.adjustStock(itemId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to adjust stock';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const transferStock = useCallback(async (data: TransferStockRequest): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await inventoryService.transferStock(data);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to transfer stock';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    adjustStock,
    transferStock,
    isLoading,
    error,
  };
}

interface UseMovementHistoryReturn {
  movements: MovementHistory[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  setParams: (params: MovementHistoryParams) => void;
}

/**
 * Hook for fetching inventory movement history
 */
export function useMovementHistory(
  itemId: string | null,
  initialParams: MovementHistoryParams = {}
): UseMovementHistoryReturn {
  const [params, setParams] = useState<MovementHistoryParams>(initialParams);
  const [movements, setMovements] = useState<MovementHistory[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovements = useCallback(async () => {
    if (!itemId) {
      setMovements([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await inventoryService.getMovementHistory(itemId, params);
      setMovements(response.data);
      setPagination(response.pagination);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch movement history';
      setError(errorMessage);
      setMovements([]);
    } finally {
      setIsLoading(false);
    }
  }, [itemId, params]);

  useEffect(() => {
    fetchMovements();
  }, [fetchMovements]);

  return {
    movements,
    pagination,
    isLoading,
    error,
    refetch: fetchMovements,
    setParams,
  };
}
