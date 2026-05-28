/**
 * Error Types & Utilities for A2Z POS Warehouse Management Application
 * Provides standardized error handling across the application
 */

// Error categories for classification
export type ErrorCategory = 'network' | 'validation' | 'server' | 'client' | 'timeout' | 'unknown';

// Severity levels for error prioritization
export type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';

/**
 * Standard application error interface
 */
export interface AppError {
  id: string;
  category: ErrorCategory;
  severity: ErrorSeverity;
  message: string;
  userMessage: string; // User-friendly message
  code?: string;
  details?: unknown;
  timestamp: Date;
  recoverable: boolean;
  retryable: boolean;
  stack?: string;
}

/**
 * Options for creating an AppError
 */
export interface CreateErrorOptions {
  code?: string;
  details?: unknown;
  severity?: ErrorSeverity;
  recoverable?: boolean;
  retryable?: boolean;
  userMessage?: string;
}

/**
 * Generate a unique error ID
 */
function generateErrorId(): string {
  return `err_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Map error category to default severity
 */
function getDefaultSeverity(category: ErrorCategory): ErrorSeverity {
  const severityMap: Record<ErrorCategory, ErrorSeverity> = {
    network: 'medium',
    validation: 'low',
    server: 'high',
    client: 'medium',
    timeout: 'medium',
    unknown: 'medium',
  };
  return severityMap[category];
}

/**
 * Map error category to default user message
 */
function getDefaultUserMessage(category: ErrorCategory): string {
  const messageMap: Record<ErrorCategory, string> = {
    network: 'Unable to connect to the server. Please check your internet connection.',
    validation: 'Please check the information you entered and try again.',
    server: 'Something went wrong on our end. Please try again later.',
    client: 'An unexpected error occurred. Please refresh the page.',
    timeout: 'The request took too long. Please try again.',
    unknown: 'An unexpected error occurred. Please try again.',
  };
  return messageMap[category];
}

/**
 * Create a standardized AppError
 */
export function createAppError(
  category: ErrorCategory,
  message: string,
  options: CreateErrorOptions = {}
): AppError {
  const {
    code,
    details,
    severity = getDefaultSeverity(category),
    recoverable = category !== 'server',
    retryable = category === 'network' || category === 'timeout',
    userMessage = getDefaultUserMessage(category),
  } = options;

  return {
    id: generateErrorId(),
    category,
    severity,
    message,
    userMessage,
    code,
    details,
    timestamp: new Date(),
    recoverable,
    retryable,
  };
}

/**
 * Check if an error is a network-related error
 */
export function isNetworkError(error: unknown): boolean {
  if (error instanceof TypeError && error.message === 'Failed to fetch') {
    return true;
  }
  if (error instanceof Error) {
    const networkErrorMessages = [
      'network',
      'net::',
      'ECONNREFUSED',
      'ENOTFOUND',
      'ETIMEDOUT',
      'offline',
    ];
    return networkErrorMessages.some((msg) =>
      error.message.toLowerCase().includes(msg.toLowerCase())
    );
  }
  return false;
}

/**
 * Check if an error is a timeout error
 */
export function isTimeoutError(error: unknown): boolean {
  if (error instanceof Error) {
    return (
      error.name === 'AbortError' ||
      error.message.toLowerCase().includes('timeout') ||
      error.message.toLowerCase().includes('timed out')
    );
  }
  return false;
}

/**
 * Check if an error is a validation error
 */
export function isValidationError(error: unknown): boolean {
  if (error instanceof Error) {
    return (
      error.name === 'ValidationError' ||
      error.message.toLowerCase().includes('validation') ||
      error.message.toLowerCase().includes('invalid')
    );
  }
  return false;
}

/**
 * Determine the error category from an unknown error
 */
export function categorizeError(error: unknown): ErrorCategory {
  if (isNetworkError(error)) return 'network';
  if (isTimeoutError(error)) return 'timeout';
  if (isValidationError(error)) return 'validation';

  if (error instanceof Error) {
    // Check for HTTP status codes in error messages
    if (error.message.includes('500') || error.message.includes('502') || error.message.includes('503')) {
      return 'server';
    }
    if (error.message.includes('400') || error.message.includes('401') || error.message.includes('403')) {
      return 'client';
    }
  }

  return 'unknown';
}

/**
 * Convert any error to an AppError
 */
export function toAppError(error: unknown, overrides: Partial<AppError> = {}): AppError {
  const category = categorizeError(error);
  let message = 'An unknown error occurred';
  let stack: string | undefined;

  if (error instanceof Error) {
    message = error.message;
    stack = error.stack;
  } else if (typeof error === 'string') {
    message = error;
  } else if (error && typeof error === 'object' && 'message' in error) {
    message = String((error as { message: unknown }).message);
  }

  const appError = createAppError(category, message, {
    details: error,
  });

  return {
    ...appError,
    stack,
    ...overrides,
  };
}

/**
 * Format error for display to user
 */
export function formatErrorMessage(error: AppError): string {
  return error.userMessage;
}

/**
 * Format error for logging
 */
export function formatErrorForLog(error: AppError): string {
  return JSON.stringify({
    id: error.id,
    category: error.category,
    severity: error.severity,
    message: error.message,
    code: error.code,
    timestamp: error.timestamp.toISOString(),
    stack: error.stack,
  }, null, 2);
}

/**
 * Check if error should trigger a retry
 */
export function shouldRetry(error: AppError, attemptCount: number, maxRetries: number = 3): boolean {
  if (attemptCount >= maxRetries) return false;
  if (!error.retryable) return false;
  if (error.category === 'validation' || error.category === 'client') return false;
  return true;
}

/**
 * Calculate retry delay with exponential backoff
 */
export function getRetryDelay(attemptCount: number, baseDelay: number = 1000): number {
  // Exponential backoff: 1s, 2s, 4s, 8s, etc.
  const delay = baseDelay * Math.pow(2, attemptCount);
  // Add jitter (random 0-500ms) to prevent thundering herd
  const jitter = Math.random() * 500;
  return Math.min(delay + jitter, 30000); // Cap at 30 seconds
}
