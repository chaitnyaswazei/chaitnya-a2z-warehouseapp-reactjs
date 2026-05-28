/**
 * Network Context Provider
 * Provides network status detection and management across the application
 */

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

import { USE_MOCK_DATA } from '../config/api';

/**
 * Connection type enumeration
 */
export type ConnectionType = 'wifi' | 'cellular' | 'ethernet' | 'bluetooth' | 'unknown' | 'none';

/**
 * Connection quality enumeration
 */
export type ConnectionQuality = 'excellent' | 'good' | 'fair' | 'poor' | 'offline';

/**
 * Network context value interface
 */
interface NetworkContextValue {
  /** Whether the device is currently online */
  isOnline: boolean;
  /** Whether the device was offline and just came back online */
  wasOffline: boolean;
  /** Type of connection */
  connectionType: ConnectionType;
  /** Quality of connection */
  connectionQuality: ConnectionQuality;
  /** Effective connection type (from Network Information API) */
  effectiveType: string | null;
  /** Estimated downlink speed in Mbps */
  downlink: number | null;
  /** Round-trip time in milliseconds */
  rtt: number | null;
  /** Last time the device was online */
  lastOnline: Date | null;
  /** Time when device went offline */
  offlineSince: Date | null;
  /** Duration offline in milliseconds */
  offlineDuration: number;
  /** Force a network check */
  checkConnection: () => Promise<boolean>;
  /** Reset the wasOffline flag */
  acknowledgeReconnection: () => void;
}

/**
 * Network provider props
 */
interface NetworkProviderProps {
  children: ReactNode;
  /** URL to ping for connectivity check */
  pingUrl?: string;
  /** Interval for automatic connectivity checks (ms) */
  checkInterval?: number;
  /** Callback when going offline */
  onOffline?: () => void;
  /** Callback when coming back online */
  onOnline?: () => void;
}

// Create the context
const NetworkContext = createContext<NetworkContextValue | undefined>(undefined);

// Extended Navigator interface for Network Information API
interface NetworkInformation {
  type?: ConnectionType;
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
  saveData?: boolean;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformation;
  mozConnection?: NetworkInformation;
  webkitConnection?: NetworkInformation;
}

/**
 * Get connection info from Network Information API
 */
function getConnectionInfo(): NetworkInformation | null {
  const nav = navigator as NavigatorWithConnection;
  return nav.connection || nav.mozConnection || nav.webkitConnection || null;
}

/**
 * Determine connection quality from effective type and RTT
 */
function determineConnectionQuality(
  effectiveType: string | undefined,
  rtt: number | undefined,
  isOnline: boolean
): ConnectionQuality {
  if (!isOnline) return 'offline';

  if (effectiveType) {
    switch (effectiveType) {
      case '4g':
        return rtt && rtt < 100 ? 'excellent' : 'good';
      case '3g':
        return 'fair';
      case '2g':
      case 'slow-2g':
        return 'poor';
    }
  }

  // Fallback based on RTT
  if (rtt !== undefined) {
    if (rtt < 50) return 'excellent';
    if (rtt < 100) return 'good';
    if (rtt < 300) return 'fair';
    return 'poor';
  }

  return isOnline ? 'good' : 'offline';
}

/**
 * Network Provider Component
 */
export function NetworkProvider({
  children,
  pingUrl = '/api/health', // Default health check endpoint
  checkInterval = 30000, // Check every 30 seconds
  onOffline,
  onOnline,
}: NetworkProviderProps) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [wasOffline, setWasOffline] = useState(false);
  const [connectionType, setConnectionType] = useState<ConnectionType>('unknown');
  const [effectiveType, setEffectiveType] = useState<string | null>(null);
  const [downlink, setDownlink] = useState<number | null>(null);
  const [rtt, setRtt] = useState<number | null>(null);
  const [lastOnline, setLastOnline] = useState<Date | null>(isOnline ? new Date() : null);
  const [offlineSince, setOfflineSince] = useState<Date | null>(null);
  const [offlineDuration, setOfflineDuration] = useState(0);

  // Update connection info from Network Information API
  const updateConnectionInfo = useCallback(() => {
    const connection = getConnectionInfo();
    if (connection) {
      setConnectionType(connection.type || 'unknown');
      setEffectiveType(connection.effectiveType || null);
      setDownlink(connection.downlink ?? null);
      setRtt(connection.rtt ?? null);
    }
  }, []);

  // Check actual connectivity by making a request
  const checkConnection = useCallback(async (): Promise<boolean> => {
    // In mock mode there is no backend to ping; trust the browser's
    // online flag and skip the proxied /api/health request to avoid
    // ECONNREFUSED noise in the dev server logs.
    if (USE_MOCK_DATA) {
      return navigator.onLine;
    }

    try {
      // Try to fetch a small resource
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(pingUrl, {
        method: 'HEAD',
        cache: 'no-store',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return response.ok;
    } catch {
      // Try a fallback - fetch a known public resource
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        await fetch('https://www.google.com/favicon.ico', {
          method: 'HEAD',
          mode: 'no-cors',
          cache: 'no-store',
          signal: controller.signal,
        });

        clearTimeout(timeoutId);
        return true;
      } catch {
        return false;
      }
    }
  }, [pingUrl]);

  // Handle going offline
  const handleOffline = useCallback(() => {
    setIsOnline(false);
    setOfflineSince(new Date());
    onOffline?.();
  }, [onOffline]);

  // Handle coming online
  const handleOnline = useCallback(() => {
    const wasActuallyOffline = !isOnline;
    setIsOnline(true);
    setLastOnline(new Date());

    if (wasActuallyOffline) {
      setWasOffline(true);

      // Calculate offline duration
      if (offlineSince) {
        setOfflineDuration(Date.now() - offlineSince.getTime());
      }

      setOfflineSince(null);
      onOnline?.();
    }
  }, [isOnline, offlineSince, onOnline]);

  // Acknowledge reconnection (reset wasOffline flag)
  const acknowledgeReconnection = useCallback(() => {
    setWasOffline(false);
    setOfflineDuration(0);
  }, []);

  // Calculate connection quality
  const connectionQuality = determineConnectionQuality(
    effectiveType || undefined,
    rtt || undefined,
    isOnline
  );

  // Set up event listeners
  useEffect(() => {
    // Browser online/offline events
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Network Information API events
    const connection = getConnectionInfo();
    if (connection?.addEventListener) {
      connection.addEventListener('change', updateConnectionInfo);
    }

    // Initial update
    updateConnectionInfo();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);

      if (connection?.removeEventListener) {
        connection.removeEventListener('change', updateConnectionInfo);
      }
    };
  }, [handleOffline, handleOnline, updateConnectionInfo]);

  // Periodic connectivity check
  useEffect(() => {
    if (checkInterval <= 0) return;

    const intervalId = setInterval(async () => {
      const actuallyOnline = await checkConnection();
      if (actuallyOnline !== isOnline) {
        if (actuallyOnline) {
          handleOnline();
        } else {
          handleOffline();
        }
      }
    }, checkInterval);

    return () => clearInterval(intervalId);
  }, [checkConnection, checkInterval, handleOffline, handleOnline, isOnline]);

  const value: NetworkContextValue = {
    isOnline,
    wasOffline,
    connectionType,
    connectionQuality,
    effectiveType,
    downlink,
    rtt,
    lastOnline,
    offlineSince,
    offlineDuration,
    checkConnection,
    acknowledgeReconnection,
  };

  return (
    <NetworkContext.Provider value={value}>
      {children}
    </NetworkContext.Provider>
  );
}

/**
 * Hook to access network context
 */
export function useNetworkContext(): NetworkContextValue {
  const context = useContext(NetworkContext);
  if (context === undefined) {
    throw new Error('useNetworkContext must be used within a NetworkProvider');
  }
  return context;
}

export default NetworkContext;
