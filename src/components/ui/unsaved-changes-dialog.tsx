/**
 * Unsaved Changes Dialog Component
 * Modal confirmation dialog for unsaved changes
 */

import { AlertTriangle, Save, Trash2 } from 'lucide-react';
import { cn } from './utils';
import { Button } from './button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './alert-dialog';

/**
 * Props for UnsavedChangesDialog
 */
interface UnsavedChangesDialogProps {
  /** Whether the dialog is open */
  open: boolean;
  /** Callback when dialog open state changes */
  onOpenChange: (open: boolean) => void;
  /** Title of the dialog */
  title?: string;
  /** Description/message */
  description?: string;
  /** Label for save button */
  saveLabel?: string;
  /** Label for discard button */
  discardLabel?: string;
  /** Label for cancel button */
  cancelLabel?: string;
  /** Callback when save is clicked */
  onSave?: () => void | Promise<void>;
  /** Callback when discard is clicked */
  onDiscard?: () => void;
  /** Callback when cancel is clicked */
  onCancel?: () => void;
  /** Whether save operation is in progress */
  isSaving?: boolean;
  /** Whether to show the save button */
  showSaveButton?: boolean;
  /** Variant for different use cases */
  variant?: 'default' | 'destructive';
}

/**
 * UnsavedChangesDialog Component
 */
export function UnsavedChangesDialog({
  open,
  onOpenChange,
  title = 'Unsaved Changes',
  description = 'You have unsaved changes. Would you like to save them before leaving?',
  saveLabel = 'Save',
  discardLabel = 'Discard',
  cancelLabel = 'Cancel',
  onSave,
  onDiscard,
  onCancel,
  isSaving = false,
  showSaveButton = true,
  variant = 'default',
}: UnsavedChangesDialogProps) {
  const handleSave = async () => {
    if (onSave) {
      await onSave();
    }
    onOpenChange(false);
  };

  const handleDiscard = () => {
    onDiscard?.();
    onOpenChange(false);
  };

  const handleCancel = () => {
    onCancel?.();
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'rounded-full p-2',
                variant === 'destructive'
                  ? 'bg-destructive/10 text-destructive'
                  : 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-500'
              )}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <AlertDialogTitle>{title}</AlertDialogTitle>
          </div>
          <AlertDialogDescription className="pt-2">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex-col sm:flex-row gap-2">
          <AlertDialogCancel onClick={handleCancel} disabled={isSaving}>
            {cancelLabel}
          </AlertDialogCancel>

          <Button
            variant="outline"
            onClick={handleDiscard}
            disabled={isSaving}
            className="gap-2"
          >
            <Trash2 className="w-4 h-4" />
            {discardLabel}
          </Button>

          {showSaveButton && onSave && (
            <AlertDialogAction
              onClick={handleSave}
              disabled={isSaving}
              className="gap-2"
            >
              <Save className={cn('w-4 h-4', isSaving && 'animate-pulse')} />
              {isSaving ? 'Saving...' : saveLabel}
            </AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/**
 * Simplified confirmation dialog for navigation
 */
interface NavigationConfirmDialogProps {
  /** Whether the dialog is open */
  open: boolean;
  /** Callback when dialog open state changes */
  onOpenChange: (open: boolean) => void;
  /** Callback when user confirms leaving */
  onConfirm: () => void;
  /** Custom title */
  title?: string;
  /** Custom description */
  description?: string;
}

export function NavigationConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  title = 'Leave Page?',
  description = 'You have unsaved changes that will be lost if you leave this page.',
}: NavigationConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Stay on Page</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Leave Page
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/**
 * Auto-save status indicator
 */
interface AutoSaveIndicatorProps {
  /** Whether currently saving */
  isSaving: boolean;
  /** Last saved timestamp */
  lastSaved: Date | null;
  /** Whether there are unsaved changes */
  hasUnsavedChanges: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function AutoSaveIndicator({
  isSaving,
  lastSaved,
  hasUnsavedChanges,
  className,
}: AutoSaveIndicatorProps) {
  const getStatusText = (): string => {
    if (isSaving) return 'Saving...';
    if (hasUnsavedChanges) return 'Unsaved changes';
    if (lastSaved) {
      const seconds = Math.floor((Date.now() - lastSaved.getTime()) / 1000);
      if (seconds < 5) return 'Saved';
      if (seconds < 60) return `Saved ${seconds}s ago`;
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return `Saved ${minutes}m ago`;
      return `Saved ${Math.floor(minutes / 60)}h ago`;
    }
    return '';
  };

  const status = getStatusText();
  if (!status) return null;

  return (
    <div className={cn('flex items-center gap-2 text-sm', className)}>
      {isSaving && (
        <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
      )}
      {!isSaving && hasUnsavedChanges && (
        <div className="w-2 h-2 rounded-full bg-orange-500" />
      )}
      {!isSaving && !hasUnsavedChanges && lastSaved && (
        <div className="w-2 h-2 rounded-full bg-green-500" />
      )}
      <span className="text-muted-foreground">{status}</span>
    </div>
  );
}

/**
 * Progress preservation notice for wizards
 */
interface WizardProgressNoticeProps {
  /** Current step number (1-indexed for display) */
  currentStep: number;
  /** Total number of steps */
  totalSteps: number;
  /** Additional CSS classes */
  className?: string;
}

export function WizardProgressNotice({
  currentStep,
  totalSteps,
  className,
}: WizardProgressNoticeProps) {
  if (currentStep <= 1) return null;

  return (
    <div
      className={cn(
        'flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-2 rounded-md',
        className
      )}
    >
      <AlertTriangle className="w-4 h-4 text-yellow-500" />
      <span>
        Step {currentStep} of {totalSteps} - Your progress will be lost if you
        leave this page.
      </span>
    </div>
  );
}

export default UnsavedChangesDialog;
