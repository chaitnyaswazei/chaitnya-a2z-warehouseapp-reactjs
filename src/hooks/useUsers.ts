/**
 * Users API Hook
 * Provides user management functionality with data fetching and mutations
 */

import { useState, useEffect, useCallback } from 'react';
import { usersService } from '../api/services';
import {
  User,
  UserListParams,
  UpdateUserRequest,
  AssignWarehouseRequest,
  CreateEmployeeProfileRequest,
  EmployeeProfile,
} from '../api/types/users.types';

interface UseUsersState {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error: string | null;
}

interface UseUsersReturn extends UseUsersState {
  refetch: () => Promise<void>;
  setParams: (params: UserListParams) => void;
}

/**
 * Hook for fetching users list with pagination and filtering
 */
export function useUsers(initialParams: UserListParams = {}): UseUsersReturn {
  const [params, setParams] = useState<UserListParams>(initialParams);
  const [state, setState] = useState<UseUsersState>({
    users: [],
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    isLoading: true,
    error: null,
  });

  const fetchUsers = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await usersService.list(params);
      setState({
        users: response.data,
        pagination: response.pagination,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch users';
      setState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
    }
  }, [params]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    ...state,
    refetch: fetchUsers,
    setParams,
  };
}

interface UseUserReturn {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching a single user by ID
 */
export function useUser(userId: string | null): UseUserReturn {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(async () => {
    if (!userId) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await usersService.getById(userId);
      setUser(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch user';
      setError(errorMessage);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return { user, isLoading, error, refetch: fetchUser };
}

interface UseUserMutationsReturn {
  updateUser: (userId: string, data: UpdateUserRequest) => Promise<User | null>;
  assignWarehouse: (userId: string, data: AssignWarehouseRequest) => Promise<User | null>;
  deactivateUser: (userId: string) => Promise<boolean>;
  reactivateUser: (userId: string) => Promise<boolean>;
  createEmployeeProfile: (userId: string, data: CreateEmployeeProfileRequest) => Promise<EmployeeProfile | null>;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook for user mutations (update, assign warehouse, deactivate, etc.)
 */
export function useUserMutations(): UseUserMutationsReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateUser = useCallback(async (userId: string, data: UpdateUserRequest): Promise<User | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await usersService.update(userId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update user';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const assignWarehouse = useCallback(async (userId: string, data: AssignWarehouseRequest): Promise<User | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await usersService.assignWarehouse(userId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to assign warehouse';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deactivateUser = useCallback(async (userId: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await usersService.deactivate(userId);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to deactivate user';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reactivateUser = useCallback(async (userId: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await usersService.reactivate(userId);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to reactivate user';
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createEmployeeProfile = useCallback(async (userId: string, data: CreateEmployeeProfileRequest): Promise<EmployeeProfile | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await usersService.createEmployeeProfile(userId, data);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create employee profile';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    updateUser,
    assignWarehouse,
    deactivateUser,
    reactivateUser,
    createEmployeeProfile,
    isLoading,
    error,
  };
}

interface UseEmployeeProfileReturn {
  profile: EmployeeProfile | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook for fetching user's employee profile
 */
export function useEmployeeProfile(userId: string | null): UseEmployeeProfileReturn {
  const [profile, setProfile] = useState<EmployeeProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!userId) {
      setProfile(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await usersService.getEmployeeProfile(userId);
      setProfile(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch employee profile';
      setError(errorMessage);
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return { profile, isLoading, error, refetch: fetchProfile };
}
