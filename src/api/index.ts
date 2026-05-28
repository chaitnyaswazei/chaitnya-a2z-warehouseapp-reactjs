// API Module - Central export point
// Re-export API client and configuration
export { default as apiClient, apiClient as client } from './client';
export { API_CONFIG, API_ENDPOINTS, PUBLIC_ENDPOINTS } from './client/config';
export { tokenManager, setRefreshTokenFunction } from './client/interceptors';

// Re-export all services
export {
  authService,
  ordersService,
  inventoryService,
  dashboardService,
  attendanceService,
  leaveService,
  schedulesService,
  usersService,
  settingsService,
  warehousesService,
} from './services';

// Re-export commonly used types
export type {
  LoginRequest,
  LoginResponse,
  AuthUser,
  AuthConfig,
} from './types/auth.types';
