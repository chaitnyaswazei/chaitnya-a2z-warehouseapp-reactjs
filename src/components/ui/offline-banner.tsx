/**
 * Network Status Toast Component
 * Shows a compact toast notification when the device is offline or has poor connectivity
 * Similar to Toastify-style notifications
 */

import React, { useEffect, useState } from 'react';
import { WifiOff, Wifi, AlertTriangle, RefreshCw, X } from 'lucide-react';
import { cn } from './utils';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';

/**
 * Props for OfflineBanner (Toast style)
 */
interface OfflineBannerProps {
  /** Whether the toast can be dismissed */
  dismissible?: boolean;
  /** Whether to show reconnection notice */
  showReconnectionNotice?: boolean;
  /** Position of the toast */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top' | 'bottom';
  /** Additional CSS classes */
  className?: string;
  /** Callback when retry is clicked */
  onRetry?: () => void;
  /** Whether to show below header (adds top offset) - kept for backwards compatibility */
  belowHeader?: boolean;
  /** Custom messages - kept for backwards compatibility */
  offlineMessage?: string;
  slowConnectionMessage?: string;
  reconnectionMessage?: string;
}

/**
 * Toast variant type
 */
type ToastVariant = 'offline' | 'slow' | 'reconnected' | null;

/**
 * OfflineBanner Component - Toast Style
 */
export function OfflineBanner({
  dismissible = true,
  showReconnectionNotice = true,
  position = 'bottom-right',
  className,
  onRetry,
}: OfflineBannerProps) {
  const {
    isOnline,
    wasOffline,
    isSlowConnection,
    acknowledgeReconnection,
    checkConnection,
  } = useNetworkStatus();

  const [isDismissed, setIsDismissed] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [showReconnected, setShowReconnected] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Determine which variant to show
  const getVariant = (): ToastVariant => {
    if (!isOnline) return 'offline';
    if (showReconnected && wasOffline) return 'reconnected';
    if (isSlowConnection) return 'slow';
    return null;
  };

  const variant = getVariant();

  // Handle visibility animation
  useEffect(() => {
    if (variant && !isDismissed) {
      // Small delay for enter animation
      const timer = setTimeout(() => setIsVisible(true), 50);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [variant, isDismissed]);

  // Handle reconnection animation
  useEffect(() => {
    if (wasOffline && isOnline && showReconnectionNotice) {
      setShowReconnected(true);
      setIsDismissed(false);

      // Auto-dismiss after 3 seconds
      const timer = setTimeout(() => {
        setShowReconnected(false);
        acknowledgeReconnection();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [wasOffline, isOnline, showReconnectionNotice, acknowledgeReconnection]);

  // Reset dismissed state when going offline
  useEffect(() => {
    if (!isOnline) {
      setIsDismissed(false);
    }
  }, [isOnline]);

  // Handle retry click
  const handleRetry = async () => {
    setIsChecking(true);
    await checkConnection();
    setIsChecking(false);
    onRetry?.();
  };

  // Handle dismiss
  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => {
      setIsDismissed(true);
      if (variant === 'reconnected') {
        setShowReconnected(false);
        acknowledgeReconnection();
      }
    }, 200);
  };

  // Don't render if dismissed or no variant
  if (isDismissed || !variant) {
    return null;
  }

  // Variant-specific styling and content
  const variantConfig = {
    offline: {
      icon: WifiOff,
      label: 'Offline',
      bgColor: 'bg-destructive',
      textColor: 'text-destructive-foreground',
      showRetry: true,
    },
    slow: {
      icon: AlertTriangle,
      label: 'Slow connection',
      bgColor: 'bg-yellow-500',
      textColor: 'text-yellow-950',
      showRetry: false,
    },
    reconnected: {
      icon: Wifi,
      label: 'Back online',
      bgColor: 'bg-green-500',
      textColor: 'text-white',
      showRetry: false,
    },
  };

  const config = variantConfig[variant];
  const Icon = config.icon;

  // Position classes
  const getPositionClasses = () => {
    switch (position) {
      case 'top-right':
        return 'top-4 right-4';
      case 'top-left':
        return 'top-4 left-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'top':
        return 'top-4 left-1/2 -translate-x-1/2';
      case 'bottom':
        return 'bottom-4 left-1/2 -translate-x-1/2';
      case 'bottom-right':
      default:
        return 'bottom-4 right-4';
    }
  };

  // Animation classes based on position
  const getAnimationClasses = () => {
    if (!isVisible) {
      if (position.includes('right')) return 'translate-x-full opacity-0';
      if (position.includes('left')) return '-translate-x-full opacity-0';
      if (position === 'top') return '-translate-y-full opacity-0';
      if (position === 'bottom') return 'translate-y-full opacity-0';
      return 'translate-x-full opacity-0';
    }
    return 'translate-x-0 translate-y-0 opacity-100';
  };

  return (
    <div
      className={cn(
        'fixed z-50 transition-all duration-300 ease-in-out',
        getPositionClasses(),
        getAnimationClasses(),
        className
      )}
      role="alert"
      aria-live="polite"
    >
      <div
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg shadow-lg',
          config.bgColor,
          config.textColor
        )}
      >
        <Icon className="w-4 h-4 flex-shrink-0" />
        <span className="text-sm font-medium whitespace-nowrap">{config.label}</span>

        {config.showRetry && (
          <button
            onClick={handleRetry}
            disabled={isChecking}
            className={cn(
              'ml-1 p-1 rounded hover:bg-white/20 transition-colors',
              config.textColor
            )}
            aria-label="Retry connection"
          >
            <RefreshCw
              className={cn('w-3.5 h-3.5', isChecking && 'animate-spin')}
            />
          </button>
        )}

        {dismissible && (
          <button
            onClick={handleDismiss}
            className={cn(
              'ml-1 p-1 rounded hover:bg-white/20 transition-colors',
              config.textColor
            )}
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Compact network status indicator
 */
interface NetworkStatusIndicatorProps {
  /** Whether to show text */
  showText?: boolean;
  /** Size of the indicator */
  size?: 'sm' | 'md' | 'lg';
  /** Additional CSS classes */
  className?: string;
}

export function NetworkStatusIndicator({
  showText = false,
  size = 'md',
  className,
}: NetworkStatusIndicatorProps) {
  const { isOnline, statusText, statusClass } = useNetworkStatus();

  const sizeConfig = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span
        className={cn(
          'rounded-full',
          sizeConfig[size],
          statusClass,
          isOnline && 'animate-pulse'
        )}
        aria-label={statusText}
      />
      {showText && (
        <span className="text-sm text-muted-foreground">{statusText}</span>
      )}
    </div>
  );
}

/**
 * Connection quality bars (like mobile signal bars)
 */
interface ConnectionBarsProps {
  /** Number of bars to show (1-4) */
  bars?: number;
  /** Additional CSS classes */
  className?: string;
}

export function ConnectionBars({ bars = 4, className }: ConnectionBarsProps) {
  const { connectionQuality, isOnline } = useNetworkStatus();

  // Determine how many bars to fill
  const getFilledBars = (): number => {
    if (!isOnline) return 0;

    switch (connectionQuality) {
      case 'excellent':
        return bars;
      case 'good':
        return Math.ceil(bars * 0.75);
      case 'fair':
        return Math.ceil(bars * 0.5);
      case 'poor':
        return 1;
      default:
        return 0;
    }
  };

  const filledBars = getFilledBars();

  return (
    <div className={cn('flex items-end gap-0.5 h-4', className)}>
      {Array.from({ length: bars }).map((_, index) => {
        const height = ((index + 1) / bars) * 100;
        const isFilled = index < filledBars;

        return (
          <div
            key={index}
            className={cn(
              'w-1 rounded-sm transition-colors',
              isFilled ? 'bg-green-500' : 'bg-muted'
            )}
            style={{ height: `${height}%` }}
          />
        );
      })}
    </div>
  );
}

export default OfflineBanner;
