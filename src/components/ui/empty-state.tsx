/**
 * EmptyState Component
 * Consistent empty state display across the application
 */

import { LucideIcon, Inbox, Search, FileX, AlertCircle, FolderOpen } from 'lucide-react';
import { cn } from './utils';
import { Button } from './button';
import { Card, CardContent } from './card';

/**
 * Props for EmptyState component
 */
export interface EmptyStateProps {
  /** Icon to display */
  icon?: LucideIcon;
  /** Main title text */
  title: string;
  /** Description text */
  description?: string;
  /** Primary action button */
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'secondary';
  };
  /** Secondary action button */
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  /** Visual variant */
  variant?: 'default' | 'card' | 'inline' | 'minimal';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Additional CSS classes */
  className?: string;
  /** Children to render below the actions */
  children?: React.ReactNode;
}

/**
 * Preset configurations for common empty states
 */
export const emptyStatePresets = {
  noData: {
    icon: Inbox,
    title: 'No data available',
    description: 'There is no data to display at the moment.',
  },
  noResults: {
    icon: Search,
    title: 'No results found',
    description: 'Try adjusting your search or filter criteria.',
  },
  noItems: {
    icon: FolderOpen,
    title: 'No items yet',
    description: 'Get started by adding your first item.',
  },
  error: {
    icon: AlertCircle,
    title: 'Something went wrong',
    description: 'An error occurred while loading the data.',
  },
  noFile: {
    icon: FileX,
    title: 'No file selected',
    description: 'Select a file to view its contents.',
  },
} as const;

/**
 * Size configurations
 */
const sizeConfig = {
  sm: {
    iconSize: 'w-10 h-10',
    titleSize: 'text-base',
    descriptionSize: 'text-sm',
    spacing: 'py-6 px-4',
    gap: 'gap-2',
  },
  md: {
    iconSize: 'w-12 h-12',
    titleSize: 'text-lg',
    descriptionSize: 'text-sm',
    spacing: 'py-10 px-6',
    gap: 'gap-3',
  },
  lg: {
    iconSize: 'w-16 h-16',
    titleSize: 'text-xl',
    descriptionSize: 'text-base',
    spacing: 'py-16 px-8',
    gap: 'gap-4',
  },
};

/**
 * EmptyState Component
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  secondaryAction,
  variant = 'default',
  size = 'md',
  className,
  children,
}: EmptyStateProps) {
  const config = sizeConfig[size];

  const content = (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center',
        config.spacing,
        config.gap,
        className
      )}
    >
      <div
        className={cn(
          'rounded-full bg-muted p-4 text-muted-foreground',
          variant === 'minimal' && 'bg-transparent p-0'
        )}
      >
        <Icon className={cn(config.iconSize, 'text-muted-foreground/70')} />
      </div>

      <div className={cn('space-y-1', config.gap)}>
        <h3 className={cn('font-semibold text-foreground', config.titleSize)}>
          {title}
        </h3>
        {description && (
          <p className={cn('text-muted-foreground max-w-sm', config.descriptionSize)}>
            {description}
          </p>
        )}
      </div>

      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
          {action && (
            <Button
              onClick={action.onClick}
              variant={action.variant || 'default'}
              size={size === 'sm' ? 'sm' : 'default'}
            >
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              onClick={secondaryAction.onClick}
              variant="ghost"
              size={size === 'sm' ? 'sm' : 'default'}
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}

      {children}
    </div>
  );

  if (variant === 'card') {
    return (
      <Card className={cn('border-dashed', className)}>
        <CardContent className="p-0">{content}</CardContent>
      </Card>
    );
  }

  if (variant === 'inline') {
    return (
      <div
        className={cn(
          'flex items-center gap-3 text-left rounded-lg bg-muted/50 p-4',
          className
        )}
      >
        <div className="rounded-full bg-muted p-2">
          <Icon className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <p className="font-medium text-foreground">{title}</p>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {action && (
          <Button
            onClick={action.onClick}
            variant={action.variant || 'outline'}
            size="sm"
          >
            {action.label}
          </Button>
        )}
      </div>
    );
  }

  return content;
}

/**
 * Preset EmptyState components for common use cases
 */
export function EmptyStateNoData(props: Partial<EmptyStateProps>) {
  return <EmptyState {...emptyStatePresets.noData} {...props} />;
}

export function EmptyStateNoResults(props: Partial<EmptyStateProps>) {
  return <EmptyState {...emptyStatePresets.noResults} {...props} />;
}

export function EmptyStateNoItems(props: Partial<EmptyStateProps>) {
  return <EmptyState {...emptyStatePresets.noItems} {...props} />;
}

export function EmptyStateError(props: Partial<EmptyStateProps>) {
  return <EmptyState {...emptyStatePresets.error} {...props} />;
}

export default EmptyState;
