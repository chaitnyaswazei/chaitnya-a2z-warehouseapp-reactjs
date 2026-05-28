/**
 * useUnsavedChanges Hook
 * Provides protection against accidental navigation with unsaved changes
 */

import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * Options for unsaved changes hook
 */
interface UseUnsavedChangesOptions {
  /** Whether to enable the beforeunload browser warning */
  enableBrowserWarning?: boolean;
  /** Custom message for browser warning (note: most browsers ignore custom messages) */
  warningMessage?: string;
  /** Callback when user tries to leave with unsaved changes */
  onAttemptLeave?: () => void;
}

/**
 * Return type for useUnsavedChanges hook
 */
interface UseUnsavedChangesReturn {
  /** Whether there are unsaved changes */
  hasUnsavedChanges: boolean;
  /** Set the unsaved changes state */
  setHasUnsavedChanges: (value: boolean) => void;
  /** Mark changes as saved */
  markAsSaved: () => void;
  /** Mark changes as unsaved */
  markAsUnsaved: () => void;
  /** Toggle unsaved state */
  toggleUnsaved: () => void;
  /** Confirm navigation (shows dialog if needed, returns true if safe to navigate) */
  confirmNavigation: () => boolean;
  /** Check if navigation is blocked */
  isNavigationBlocked: boolean;
}

/**
 * Hook for managing unsaved changes state
 */
export function useUnsavedChanges(
  options: UseUnsavedChangesOptions = {}
): UseUnsavedChangesReturn {
  const {
    enableBrowserWarning = true,
    warningMessage = 'You have unsaved changes. Are you sure you want to leave?',
    onAttemptLeave,
  } = options;

  const [hasUnsavedChanges, setHasUnsavedChangesState] = useState(false);

  // Handle beforeunload event
  useEffect(() => {
    if (!enableBrowserWarning || !hasUnsavedChanges) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      // Note: Most modern browsers ignore custom messages for security reasons
      event.returnValue = warningMessage;
      onAttemptLeave?.();
      return warningMessage;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [enableBrowserWarning, hasUnsavedChanges, warningMessage, onAttemptLeave]);

  const setHasUnsavedChanges = useCallback((value: boolean) => {
    setHasUnsavedChangesState(value);
  }, []);

  const markAsSaved = useCallback(() => {
    setHasUnsavedChangesState(false);
  }, []);

  const markAsUnsaved = useCallback(() => {
    setHasUnsavedChangesState(true);
  }, []);

  const toggleUnsaved = useCallback(() => {
    setHasUnsavedChangesState((prev) => !prev);
  }, []);

  const confirmNavigation = useCallback((): boolean => {
    if (!hasUnsavedChanges) {
      return true;
    }

    onAttemptLeave?.();
    return window.confirm(warningMessage);
  }, [hasUnsavedChanges, warningMessage, onAttemptLeave]);

  return {
    hasUnsavedChanges,
    setHasUnsavedChanges,
    markAsSaved,
    markAsUnsaved,
    toggleUnsaved,
    confirmNavigation,
    isNavigationBlocked: hasUnsavedChanges,
  };
}

/**
 * Hook for tracking form changes
 */
interface UseFormChangesOptions<T> {
  /** Initial form values */
  initialValues: T;
  /** Current form values */
  currentValues: T;
  /** Custom comparison function */
  compareFunction?: (initial: T, current: T) => boolean;
}

export function useFormChanges<T extends Record<string, unknown>>({
  initialValues,
  currentValues,
  compareFunction,
}: UseFormChangesOptions<T>): boolean {
  const initialRef = useRef(initialValues);

  // Default comparison: deep equality check
  const defaultCompare = (initial: T, current: T): boolean => {
    return JSON.stringify(initial) !== JSON.stringify(current);
  };

  const compare = compareFunction || defaultCompare;

  return compare(initialRef.current, currentValues);
}

/**
 * Hook for protecting multi-step forms/wizards
 */
interface UseWizardProtectionOptions {
  /** Total number of steps */
  totalSteps: number;
  /** Current step (0-indexed) */
  currentStep: number;
  /** Whether current step has unsaved changes */
  hasStepChanges?: boolean;
  /** Callback when trying to navigate away from wizard */
  onAttemptLeave?: () => void;
}

interface UseWizardProtectionReturn {
  /** Whether navigation is safe */
  canNavigate: boolean;
  /** Whether user is in the middle of the wizard */
  isInProgress: boolean;
  /** Confirm leaving the wizard */
  confirmLeaveWizard: () => boolean;
  /** Progress percentage */
  progress: number;
}

export function useWizardProtection({
  totalSteps,
  currentStep,
  hasStepChanges = false,
  onAttemptLeave,
}: UseWizardProtectionOptions): UseWizardProtectionReturn {
  const isInProgress = currentStep > 0 && currentStep < totalSteps - 1;
  const canNavigate = !isInProgress && !hasStepChanges;
  const progress = (currentStep / (totalSteps - 1)) * 100;

  // Enable browser warning when in progress
  useEffect(() => {
    if (!isInProgress && !hasStepChanges) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
      onAttemptLeave?.();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isInProgress, hasStepChanges, onAttemptLeave]);

  const confirmLeaveWizard = useCallback((): boolean => {
    if (canNavigate) {
      return true;
    }

    onAttemptLeave?.();
    return window.confirm(
      'You have an incomplete form. Your progress will be lost if you leave. Are you sure?'
    );
  }, [canNavigate, onAttemptLeave]);

  return {
    canNavigate,
    isInProgress,
    confirmLeaveWizard,
    progress,
  };
}

/**
 * Hook for auto-save functionality
 */
interface UseAutoSaveOptions<T> {
  /** Data to auto-save */
  data: T;
  /** Save function */
  onSave: (data: T) => Promise<void>;
  /** Delay before auto-save (ms) */
  delay?: number;
  /** Whether auto-save is enabled */
  enabled?: boolean;
  /** Callback on save success */
  onSaveSuccess?: () => void;
  /** Callback on save error */
  onSaveError?: (error: Error) => void;
}

interface UseAutoSaveReturn {
  /** Whether currently saving */
  isSaving: boolean;
  /** Last save timestamp */
  lastSaved: Date | null;
  /** Time since last save in seconds */
  timeSinceLastSave: number | null;
  /** Manually trigger save */
  saveNow: () => Promise<void>;
  /** Cancel pending auto-save */
  cancelPendingSave: () => void;
}

export function useAutoSave<T>({
  data,
  onSave,
  delay = 2000,
  enabled = true,
  onSaveSuccess,
  onSaveError,
}: UseAutoSaveOptions<T>): UseAutoSaveReturn {
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [timeSinceLastSave, setTimeSinceLastSave] = useState<number | null>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dataRef = useRef(data);

  // Update data ref
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // Cancel pending save
  const cancelPendingSave = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Save function
  const saveNow = useCallback(async () => {
    cancelPendingSave();
    setIsSaving(true);

    try {
      await onSave(dataRef.current);
      setLastSaved(new Date());
      onSaveSuccess?.();
    } catch (error) {
      onSaveError?.(error as Error);
    } finally {
      setIsSaving(false);
    }
  }, [cancelPendingSave, onSave, onSaveSuccess, onSaveError]);

  // Auto-save effect
  useEffect(() => {
    if (!enabled) {
      return;
    }

    cancelPendingSave();

    timeoutRef.current = setTimeout(() => {
      saveNow();
    }, delay);

    return () => {
      cancelPendingSave();
    };
  }, [data, delay, enabled, cancelPendingSave, saveNow]);

  // Update time since last save
  useEffect(() => {
    if (!lastSaved) {
      return;
    }

    const interval = setInterval(() => {
      setTimeSinceLastSave(Math.floor((Date.now() - lastSaved.getTime()) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [lastSaved]);

  return {
    isSaving,
    lastSaved,
    timeSinceLastSave,
    saveNow,
    cancelPendingSave,
  };
}

export default useUnsavedChanges;
