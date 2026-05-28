/**
 * Contexts Index
 * Re-exports all React context providers and hooks
 */

// Error context
export {
  ErrorProvider,
  useErrorContext,
  useError,
  type ErrorContextValue,
} from './ErrorContext';

// Network context
export {
  NetworkProvider,
  useNetworkContext,
  type ConnectionType,
  type ConnectionQuality,
} from './NetworkContext';

// Auth context
export {
  AuthProvider,
  useAuth,
  AuthContext,
  type AppUserRole,
} from './AuthContext';
