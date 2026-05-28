/**
 * API Services Barrel Export
 * Central export point for all API services
 */

// HTTP Client and utilities
export { default as httpClient, getErrorMessage, isNetworkError, isAuthError, isPermissionError } from './httpClient';

// Token Service
export { tokenService } from './tokenService';

// API Services
export { authService } from './authService';
export { ordersService } from './ordersService';
export { inventoryService } from './inventoryService';
export { hrmsService } from './hrmsService';
export { dashboardService } from './dashboardService';
export { adminService } from './adminService';

// Re-export config
export {
  API_URL,
  API_BASE_URL,
  API_ENDPOINTS,
  API_CONFIG,
  USE_MOCK_DATA,
  KEYCLOAK_CONFIG,
} from '../../config/api';
