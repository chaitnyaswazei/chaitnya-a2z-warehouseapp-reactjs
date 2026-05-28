/**
 * Error Context Provider for A2Z POS Warehouse Management Application
 * Provides centralized error state management and notification
 */

import React, { createContext, useContext, useCallback, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';
import { AppError, formatErrorMessage, toAppError } from '../types/error';

/**
 * Error context value interface
 */
export interface ErrorContextValue {
  /** List of current errors */
  errors: AppError[];
  /** Add a new error to the context */
  addError: (error: AppError | Error | unknown) => AppError;
  /** Remove a specific error by ID */
  clearError: (id: string) => void;
  /** Clear all errors */
  clearAllErrors: () => void;
  /** Get error by ID */
  getError: (id: string) => AppError | undefined;
  /** Check if there are any errors */
  hasErrors: boolean;
  /** Check if there are any critical errors */
  hasCriticalErrors: boolean;
  /** Last error that occurred */
  lastError: AppError | null;
}

/**
 * Error provider props
 */
interface ErrorProviderProps {
  children: ReactNode;
  /** Maximum number of errors to keep in state */
  maxErrors?: number;
  /** Whether to show toast notifications for errors */
  showToasts?: boolean;
  /** Custom error handler */
  onError?: (error: AppError) => void;
}

// Create the context
const ErrorContext = createContext<ErrorContextValue | undefined>(undefined);

/**
 * Error Provider Component
 */
export function ErrorProvider({
  children,
  maxErrors = 50,
  showToasts = true,
  onError,
}: ErrorProviderProps) {
  const [errors, setErrors] = useState<AppError[]>([]);
  const [lastError, setLastError] = useState<AppError | null>(null);

  // Add error to state
  const addError = useCallback((error: AppError | Error | unknown): AppError => {
    const appError = error && typeof error === 'object' && 'id' in error && 'category' in error
      ? (error as AppError)
      : toAppError(error);

    setErrors((prev) => {
      // Prevent duplicate errors (same message within 5 seconds)
      const isDuplicate = prev.some(
        (e) =>
          e.message === appError.message &&
          Date.now() - e.timestamp.getTime() < 5000
      );

      if (isDuplicate) {
        return prev;
      }

      const newErrors = [appError, ...prev].slice(0, maxErrors);
      return newErrors;
    });

    setLastError(appError);

    // Show toast notification
    if (showToasts) {
      const toastOptions = {
        description: appError.code ? `Error code: ${appError.code}` : undefined,
        duration: appError.severity === 'critical' ? 10000 : 5000,
      };

      switch (appError.severity) {
        case 'critical':
          toast.error(formatErrorMessage(appError), toastOptions);
          break;
        case 'high':
          toast.error(formatErrorMessage(appError), toastOptions);
          break;
        case 'medium':
          toast.warning(formatErrorMessage(appError), toastOptions);
          break;
        case 'low':
          toast.info(formatErrorMessage(appError), toastOptions);
          break;
      }
    }

    // Call custom error handler
    if (onError) {
      onError(appError);
    }

    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('[ErrorContext]', appError);
    }

    return appError;
  }, [maxErrors, showToasts, onError]);

  // Clear specific error
  const clearError = useCallback((id: string) => {
    setErrors((prev) => prev.filter((e) => e.id !== id));
    setLastError((prev) => (prev?.id === id ? null : prev));
  }, []);

  // Clear all errors
  const clearAllErrors = useCallback(() => {
    setErrors([]);
    setLastError(null);
  }, []);

  // Get error by ID
  const getError = useCallback((id: string): AppError | undefined => {
    return errors.find((e) => e.id === id);
  }, [errors]);

  // Computed values
  const hasErrors = errors.length > 0;
  const hasCriticalErrors = errors.some((e) => e.severity === 'critical');

  // Set up global error handler
  useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      event.preventDefault();
      addError(event.reason);
    };

    const handleError = (event: ErrorEvent) => {
      event.preventDefault();
      addError(event.error || event.message);
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    window.addEventListener('error', handleError);

    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      window.removeEventListener('error', handleError);
    };
  }, [addError]);

  const value: ErrorContextValue = {
    errors,
    addError,
    clearError,
    clearAllErrors,
    getError,
    hasErrors,
    hasCriticalErrors,
    lastError,
  };

  return (
    <ErrorContext.Provider value={value}>
      {children}
    </ErrorContext.Provider>
  );
}

/**
 * Hook to access error context
 */
export function useErrorContext(): ErrorContextValue {
  const context = useContext(ErrorContext);
  if (context === undefined) {
    throw new Error('useErrorContext must be used within an ErrorProvider');
  }
  return context;
}

/**
 * Hook for error handling in components
 * Provides a simplified interface for common error operations
 */
export function useError() {
  const { addError, clearError, lastError, hasErrors } = useErrorContext();

  const handleError = useCallback((error: unknown, customMessage?: string) => {
    const appError = toAppError(error);
    if (customMessage) {
      appError.userMessage = customMessage;
    }
    return addError(appError);
  }, [addError]);

  return {
    handleError,
    clearError,
    lastError,
    hasErrors,
  };
}

export default ErrorContext;
