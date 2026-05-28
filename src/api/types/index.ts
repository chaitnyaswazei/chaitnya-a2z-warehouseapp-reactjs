// Re-export all API types

export * from './auth.types';
export * from './orders.types';
export * from './inventory.types';
export * from './dashboard.types';
export * from './hrms.types';
export * from './users.types';
export * from './settings.types';
export * from './warehouses.types';

// Common API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

// Common error response
export interface ApiError {
  success: false;
  message: string;
  error?: {
    code?: string;
    details?: unknown;
  };
}

// Health check response
export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
}

// API info response
export interface ApiInfoResponse {
  name: string;
  version: string;
  documentation: string;
}
