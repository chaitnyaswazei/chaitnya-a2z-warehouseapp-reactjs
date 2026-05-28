/**
 * Orders API Hook
 * Provides order management functionality with data fetching and mutations
 */

import { useState, useEffect, useCallback } from 'react';
import { ordersService } from '../api/services';
import {
  Order,
  OrderListParams,
  OrderListResponse,
  UpdateStatusRequest,
  PickItemRequest,
  AssignOrderRequest,
  OrderIssue,
  ReportIssueRequest,
  OrderTimeline,
} from '../api/types/orders.types';

interface UseOrdersState {
  orders: Order[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
}

interface UseOrdersReturn extends UseOrdersState {
  refetch: () => Promise<void>;
  setParams: (params: OrderListParams) => void;
}

/**
 * Hook for fetching orders list with pagination and filtering
 */
export function useOrders(initialParams: OrderListParams = {}): UseOrdersReturn {
  const [params, setParams] = useState<OrderListParams>(initialParams);
  const [state, setState] = useState<UseOrdersState>({
    orders: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    isLoading: true,
    error: null,
  });

  const fetchOrders = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await ordersService.list(params);
      setState({
        orders: response.data,
        pagination: response.pagination,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch orders';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
    }
  }, [params]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    ...state,
    refetch: fetchOrders,
    setParams,
  };
}

interface UseOrderReturn {
  order: Order | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching a single order by ID
 */
export function useOrder(orderId: string | null): UseOrderReturn {
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = useCallback(async () => {
    if (!orderId) {
      setOrder(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await ordersService.getById(orderId);
      setOrder(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch order';
      setError(errorMessage);
      setOrder(null);
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  return { order, isLoading, error, refetch: fetchOrder };
}

interface UseOrderMutationsReturn {
  updateStatus: (orderId: string, data: UpdateStatusRequest) => Promise<Order | null>;
  pickItem: (orderId: string, itemId: string, data: PickItemRequest) => Promise<boolean>;
  packOrder: (orderId: string) => Promise<boolean>;
  assign: (orderId: string, data: AssignOrderRequest) => Promise<Order | null>;
  cancel: (orderId: string, reason: string) => Promise<boolean>;
  escalate: (orderId: string, reason: string) => Promise<boolean>;
  split: (orderId: string, itemIds: string[], reason: string) => Promise<Order | null>;
  addNote: (orderId: string, content: string, isInternal?: boolean) => Promise<boolean>;
  reportIssue: (orderId: string, data: ReportIssueRequest) => Promise<OrderIssue | null>;
  resolveIssue: (orderId: string, issueId: string, resolution: string) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for order mutations (update, pick, pack, assign, etc.)
 */
export function useOrderMutations(): UseOrderMutationsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateStatus = useCallback(async (orderId: string, data: UpdateStatusRequest): Promise<Order | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await ordersService.updateStatus(orderId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update order status';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const pickItem = useCallback(async (orderId: string, itemId: string, data: PickItemRequest): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await ordersService.pickItem(orderId, itemId, data);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to pick item';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const packOrder = useCallback(async (orderId: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await ordersService.packOrder(orderId);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to pack order';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const assign = useCallback(async (orderId: string, data: AssignOrderRequest): Promise<Order | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await ordersService.assign(orderId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to assign order';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const cancel = useCallback(async (orderId: string, reason: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await ordersService.cancel(orderId, reason);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to cancel order';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const escalate = useCallback(async (orderId: string, reason: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await ordersService.escalate(orderId, reason);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to escalate order';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const split = useCallback(async (orderId: string, itemIds: string[], reason: string): Promise<Order | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await ordersService.split(orderId, itemIds, reason);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to split order';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addNote = useCallback(async (orderId: string, content: string, isInternal: boolean = false): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await ordersService.addNote(orderId, { content, is_internal: isInternal });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add note';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reportIssue = useCallback(async (orderId: string, data: ReportIssueRequest): Promise<OrderIssue | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await ordersService.reportIssue(orderId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to report issue';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resolveIssue = useCallback(async (orderId: string, issueId: string, resolution: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await ordersService.resolveIssue(orderId, issueId, { resolution });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to resolve issue';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    updateStatus,
    pickItem,
    packOrder,
    assign,
    cancel,
    escalate,
    split,
    addNote,
    reportIssue,
    resolveIssue,
    isLoading,
    error,
  };
}

interface UseOrderTimelineReturn {
  timeline: OrderTimeline[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching order timeline
 */
export function useOrderTimeline(orderId: string | null): UseOrderTimelineReturn {
  const [timeline, setTimeline] = useState<OrderTimeline[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTimeline = useCallback(async () => {
    if (!orderId) {
      setTimeline([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await ordersService.getTimeline(orderId);
      setTimeline(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch timeline';
      setError(errorMessage);
      setTimeline([]);
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchTimeline();
  }, [fetchTimeline]);

  return { timeline, isLoading, error, refetch: fetchTimeline };
}

interface UseOrderIssuesReturn {
  issues: OrderIssue[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching order issues
 */
export function useOrderIssues(orderId: string | null): UseOrderIssuesReturn {
  const [issues, setIssues] = useState<OrderIssue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIssues = useCallback(async () => {
    if (!orderId) {
      setIssues([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await ordersService.getIssues(orderId);
      setIssues(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch issues';
      setError(errorMessage);
      setIssues([]);
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  return { issues, isLoading, error, refetch: fetchIssues };
}
