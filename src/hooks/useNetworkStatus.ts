/**
 * useNetworkStatus Hook
 * Simplified hook for network status in components
 */

import { useCallback, useEffect, useState } from 'react';
import { useNetworkContext, ConnectionQuality } from '../contexts/NetworkContext';

/**
 * Return type for useNetworkStatus hook
 */
interface UseNetworkStatusReturn {
  /** Whether the device is online */
  isOnline: boolean;
  /** Whether the device was offline and reconnected */
  wasOffline: boolean;
  /** Connection quality */
  connectionQuality: ConnectionQuality;
  /** Whether connection is slow */
  isSlowConnection: boolean;
  /** Acknowledge that user has seen reconnection notice */
  acknowledgeReconnection: () => void;
  /** Force a connection check */
  checkConnection: () => Promise<boolean>;
  /** Human-readable connection status */
  statusText: string;
  /** CSS class for status indicator */
  statusClass: string;
}

/**
 * Get human-readable status text
 */
function getStatusText(isOnline: boolean, quality: ConnectionQuality): string {
  if (!isOnline) return 'Offline';

  switch (quality) {
    case 'excellent':
      return 'Excellent connection';
    case 'good':
      return 'Good connection';
    case 'fair':
      return 'Fair connection';
    case 'poor':
      return 'Poor connection';
    default:
      return 'Connected';
  }
}

/**
 * Get CSS class for status indicator
 */
function getStatusClass(isOnline: boolean, quality: ConnectionQuality): string {
  if (!isOnline) return 'bg-destructive';

  switch (quality) {
    case 'excellent':
    case 'good':
      return 'bg-green-500';
    case 'fair':
      return 'bg-yellow-500';
    case 'poor':
      return 'bg-orange-500';
    default:
      return 'bg-green-500';
  }
}

/**
 * Hook for network status in components
 */
export function useNetworkStatus(): UseNetworkStatusReturn {
  const {
    isOnline,
    wasOffline,
    connectionQuality,
    acknowledgeReconnection,
    checkConnection,
  } = useNetworkContext();

  const isSlowConnection = connectionQuality === 'poor' || connectionQuality === 'fair';
  const statusText = getStatusText(isOnline, connectionQuality);
  const statusClass = getStatusClass(isOnline, connectionQuality);

  return {
    isOnline,
    wasOffline,
    connectionQuality,
    isSlowConnection,
    acknowledgeReconnection,
    checkConnection,
    statusText,
    statusClass,
  };
}

/**
 * Hook for monitoring network changes with callbacks
 */
interface UseNetworkMonitorOptions {
  onOffline?: () => void;
  onOnline?: () => void;
  onSlowConnection?: () => void;
}

export function useNetworkMonitor(options: UseNetworkMonitorOptions = {}): void {
  const { onOffline, onOnline, onSlowConnection } = options;
  const { isOnline, wasOffline, isSlowConnection } = useNetworkStatus();

  const [prevOnline, setPrevOnline] = useState(isOnline);
  const [prevSlow, setPrevSlow] = useState(isSlowConnection);

  useEffect(() => {
    // Went offline
    if (prevOnline && !isOnline) {
      onOffline?.();
    }

    // Came online
    if (!prevOnline && isOnline) {
      onOnline?.();
    }

    setPrevOnline(isOnline);
  }, [isOnline, prevOnline, onOffline, onOnline]);

  useEffect(() => {
    // Connection became slow
    if (!prevSlow && isSlowConnection) {
      onSlowConnection?.();
    }

    setPrevSlow(isSlowConnection);
  }, [isSlowConnection, prevSlow, onSlowConnection]);
}

/**
 * Hook for actions that require network
 */
interface UseNetworkRequiredOptions {
  /** Action to perform when offline */
  offlineAction?: 'queue' | 'warn' | 'block';
  /** Custom message when offline */
  offlineMessage?: string;
}

interface UseNetworkRequiredReturn<T> {
  /** Execute action if online, handle offline case */
  executeIfOnline: (action: () => Promise<T>) => Promise<T | null>;
  /** Whether action can be executed */
  canExecute: boolean;
  /** Offline message to show */
  offlineMessage: string | null;
}

export function useNetworkRequired<T = unknown>(
  options: UseNetworkRequiredOptions = {}
): UseNetworkRequiredReturn<T> {
  const {
    offlineAction = 'warn',
    offlineMessage = 'This action requires an internet connection.',
  } = options;

  const { isOnline } = useNetworkStatus();
  const [showMessage, setShowMessage] = useState(false);

  const executeIfOnline = useCallback(
    async (action: () => Promise<T>): Promise<T | null> => {
      if (isOnline) {
        setShowMessage(false);
        return action();
      }

      switch (offlineAction) {
        case 'block':
          setShowMessage(true);
          return null;

        case 'warn':
          setShowMessage(true);
          // Still try to execute
          try {
            return await action();
          } catch {
            return null;
          }

        case 'queue':
          // In a real implementation, this would add to a queue
          setShowMessage(true);
          console.log('Action queued for when online:', action.toString());
          return null;

        default:
          return null;
      }
    },
    [isOnline, offlineAction]
  );

  return {
    executeIfOnline,
    canExecute: isOnline,
    offlineMessage: showMessage ? offlineMessage : null,
  };
}

export default useNetworkStatus;
