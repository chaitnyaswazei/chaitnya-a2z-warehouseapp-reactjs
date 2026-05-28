/**
 * AsyncDataContainer Component
 * Unified container for handling loading, empty, and error states
 */

import { ReactNode } from 'react';
import { LucideIcon, RefreshCw, AlertTriangle } from 'lucide-react';
import { cn } from './utils';
import { Button } from './button';
import { EmptyState, EmptyStateProps } from './empty-state';
import {
  SkeletonList,
  SkeletonTable,
  SkeletonCard,
  SkeletonForm,
  SkeletonDataGrid
} from './loading-skeleton';
import { AppError, formatErrorMessage } from '../../types/error';

/**
 * Skeleton type options
 */
export type SkeletonType = 'list' | 'table' | 'grid' | 'card' | 'form' | 'custom';

/**
 * Props for AsyncDataContainer
 */
export interface AsyncDataContainerProps {
  /** Loading state */
  isLoading: boolean;
  /** Empty state (no data) */
  isEmpty?: boolean;
  /** Error state */
  error?: AppError | Error | null;
  /** Type of skeleton to show while loading */
  skeletonType?: SkeletonType;
  /** Number of skeleton items to show */
  skeletonCount?: number;
  /** Custom skeleton component */
  customSkeleton?: ReactNode;
  /** Empty state configuration */
  emptyState?: Partial<EmptyStateProps>;
  /** Callback when retry is clicked */
  onRetry?: () => void;
  /** Whether data is being retried */
  isRetrying?: boolean;
  /** Retry count for display */
  retryCount?: number;
  /** Main content to display when loaded */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Minimum height for the container */
  minHeight?: string | number;
  /** Whether to show loading overlay instead of replacing content */
  overlayLoading?: boolean;
}

/**
 * Error display component
 */
interface ErrorDisplayProps {
  error: AppError | Error;
  onRetry?: () => void;
  isRetrying?: boolean;
  retryCount?: number;
  className?: string;
}

function ErrorDisplay({ error, onRetry, isRetrying, retryCount, className }: ErrorDisplayProps) {
  const errorMessage = 'userMessage' in error
    ? formatErrorMessage(error as AppError)
    : error.message;

  const isRetryable = 'retryable' in error ? (error as AppError).retryable : true;

  return (
    <div className={cn('flex flex-col items-center justify-center py-10 px-6 text-center', className)}>
      <div className="rounded-full bg-destructive/10 p-4 mb-4">
        <AlertTriangle className="w-12 h-12 text-destructive" />
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-2">
        Something went wrong
      </h3>

      <p className="text-sm text-muted-foreground max-w-md mb-4">
        {errorMessage}
      </p>

      {'code' in error && (error as AppError).code && (
        <p className="text-xs text-muted-foreground/70 mb-4">
          Error code: {(error as AppError).code}
        </p>
      )}

      {retryCount !== undefined && retryCount > 0 && (
        <p className="text-xs text-muted-foreground mb-4">
          Retry attempt: {retryCount}
        </p>
      )}

      {onRetry && isRetryable && (
        <Button
          onClick={onRetry}
          variant="outline"
          disabled={isRetrying}
          className="gap-2"
        >
          <RefreshCw className={cn('w-4 h-4', isRetrying && 'animate-spin')} />
          {isRetrying ? 'Retrying...' : 'Try Again'}
        </Button>
      )}
    </div>
  );
}

/**
 * Get skeleton component based on type
 */
function getSkeletonComponent(
  type: SkeletonType,
  count: number,
  customSkeleton?: ReactNode
): ReactNode {
  switch (type) {
    case 'list':
      return <SkeletonList count={count} />;
    case 'table':
      return <SkeletonTable rows={count} />;
    case 'grid':
      return <SkeletonDataGrid rows={Math.ceil(count / 3)} />;
    case 'card':
      return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: count }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      );
    case 'form':
      return <SkeletonForm />;
    case 'custom':
      return customSkeleton || <SkeletonList count={count} />;
    default:
      return <SkeletonList count={count} />;
  }
}

/**
 * Loading overlay component
 */
function LoadingOverlay() {
  return (
    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-10">
      <div className="flex flex-col items-center gap-2">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" />
        <span className="text-sm text-muted-foreground">Loading...</span>
      </div>
    </div>
  );
}

/**
 * AsyncDataContainer Component
 */
export function AsyncDataContainer({
  isLoading,
  isEmpty = false,
  error = null,
  skeletonType = 'list',
  skeletonCount = 5,
  customSkeleton,
  emptyState = {},
  onRetry,
  isRetrying = false,
  retryCount,
  children,
  className,
  minHeight = 'auto',
  overlayLoading = false,
}: AsyncDataContainerProps) {
  const containerStyle = {
    minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
  };

  // Error state takes priority
  if (error) {
    return (
      <div className={cn('relative', className)} style={containerStyle}>
        <ErrorDisplay
          error={error}
          onRetry={onRetry}
          isRetrying={isRetrying}
          retryCount={retryCount}
        />
      </div>
    );
  }

  // Loading state (full replacement)
  if (isLoading && !overlayLoading) {
    return (
      <div className={cn('relative', className)} style={containerStyle}>
        {getSkeletonComponent(skeletonType, skeletonCount, customSkeleton)}
      </div>
    );
  }

  // Empty state
  if (isEmpty && !isLoading) {
    const mergedEmptyState: EmptyStateProps = {
      title: emptyState?.title ?? 'No data available',
      description: emptyState?.description ?? 'There is no data to display at the moment.',
      icon: emptyState?.icon,
      action: emptyState?.action,
    };

    return (
      <div className={cn('relative', className)} style={containerStyle}>
        <EmptyState {...mergedEmptyState} />
      </div>
    );
  }

  // Content with optional loading overlay
  return (
    <div className={cn('relative', className)} style={containerStyle}>
      {overlayLoading && isLoading && <LoadingOverlay />}
      {children}
    </div>
  );
}

/**
 * Simplified async wrapper for common use cases
 */
interface SimpleAsyncWrapperProps {
  isLoading: boolean;
  data: unknown;
  error?: AppError | Error | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: LucideIcon;
  emptyAction?: EmptyStateProps['action'];
  children: ReactNode;
  className?: string;
}

export function SimpleAsyncWrapper({
  isLoading,
  data,
  error,
  onRetry,
  emptyTitle = 'No data',
  emptyDescription,
  emptyIcon,
  emptyAction,
  children,
  className,
}: SimpleAsyncWrapperProps) {
  const isEmpty = !data || (Array.isArray(data) && data.length === 0);

  return (
    <AsyncDataContainer
      isLoading={isLoading}
      isEmpty={isEmpty}
      error={error}
      onRetry={onRetry}
      emptyState={{
        title: emptyTitle,
        description: emptyDescription,
        icon: emptyIcon,
        action: emptyAction,
      }}
      className={className}
    >
      {children}
    </AsyncDataContainer>
  );
}

export default AsyncDataContainer;
