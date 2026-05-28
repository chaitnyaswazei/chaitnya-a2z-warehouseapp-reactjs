import { ReactNode, useState, useCallback } from "react";
import { UnifiedDialog, UnifiedDialogProps } from "./unified-dialog";
import { UnifiedFormDialog, FormSection, FormFieldValue } from "./unified-form-dialog";
import { AlertTriangle, CheckCircle, Info, HelpCircle } from "lucide-react";

export type DialogType = "confirm" | "alert" | "form" | "custom";

export type DialogResult = boolean | Record<string, unknown> | undefined;

export interface DialogOptions {
  type: DialogType;
  title: string;
  description?: string;
  content?: ReactNode;

  // Confirmation dialog specific
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";

  // Alert dialog specific
  alertType?: "info" | "warning" | "error" | "success";

  // Form dialog specific
  sections?: FormSection[];
  onSubmit?: (data: Record<string, FormFieldValue>) => Promise<void> | void;
  initialData?: Record<string, FormFieldValue>;
  
  // Custom dialog specific  
  size?: UnifiedDialogProps['size'];
  headerActions?: ReactNode;
  hideFooter?: boolean;
}

interface DialogState extends DialogOptions {
  id: string;
  open: boolean;
  resolve?: (value: DialogResult) => void;
  reject?: (reason?: Error) => void;
}

export class DialogManager {
  private static instance: DialogManager;
  private dialogs: DialogState[] = [];
  private listeners: ((dialogs: DialogState[]) => void)[] = [];

  static getInstance(): DialogManager {
    if (!DialogManager.instance) {
      DialogManager.instance = new DialogManager();
    }
    return DialogManager.instance;
  }

  private generateId(): string {
    return `dialog_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener([...this.dialogs]));
  }

  subscribe(listener: (dialogs: DialogState[]) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private openDialog(options: DialogOptions): Promise<DialogResult> {
    return new Promise((resolve, reject) => {
      const dialog: DialogState = {
        ...options,
        id: this.generateId(),
        open: true,
        resolve,
        reject
      };

      this.dialogs.push(dialog);
      this.notifyListeners();
    });
  }

  closeDialog(id: string, result?: DialogResult): void {
    const dialogIndex = this.dialogs.findIndex(d => d.id === id);
    if (dialogIndex > -1) {
      const dialog = this.dialogs[dialogIndex];
      if (dialog.resolve) {
        dialog.resolve(result);
      }
      this.dialogs.splice(dialogIndex, 1);
      this.notifyListeners();
    }
  }

  closeAllDialogs(): void {
    this.dialogs.forEach(dialog => {
      if (dialog.reject) {
        dialog.reject(new Error('Dialog closed'));
      }
    });
    this.dialogs = [];
    this.notifyListeners();
  }

  // Convenience methods for common dialog types
  
  async confirm(
    title: string,
    description?: string,
    options?: Partial<Pick<DialogOptions, 'confirmLabel' | 'cancelLabel' | 'variant'>>
  ): Promise<boolean> {
    try {
      await this.openDialog({
        type: "confirm",
        title,
        description,
        confirmLabel: options?.confirmLabel || "Confirm",
        cancelLabel: options?.cancelLabel || "Cancel",
        variant: options?.variant || "default"
      });
      return true;
    } catch {
      return false;
    }
  }

  async alert(
    title: string,
    description?: string,
    type: "info" | "warning" | "error" | "success" = "info"
  ): Promise<void> {
    await this.openDialog({
      type: "alert",
      title,
      description,
      alertType: type
    });
  }

  async form<T = Record<string, FormFieldValue>>(
    title: string,
    sections: FormSection[],
    options?: Partial<Pick<DialogOptions, 'description' | 'initialData'>>
  ): Promise<T> {
    return this.openDialog({
      type: "form",
      title,
      description: options?.description,
      sections,
      initialData: options?.initialData
    }) as Promise<T>;
  }

  async custom(options: Omit<DialogOptions, 'type'>): Promise<DialogResult> {
    return this.openDialog({
      ...options,
      type: "custom"
    });
  }
}

// React hook for using the dialog manager
export function useDialogManager() {
  const manager = DialogManager.getInstance();

  return {
    confirm: manager.confirm.bind(manager),
    alert: manager.alert.bind(manager),
    form: manager.form.bind(manager),
    custom: manager.custom.bind(manager),
    closeAll: manager.closeAllDialogs.bind(manager)
  };
}

// Provider component that renders all active dialogs
export function DialogProvider({ children }: { children: ReactNode }) {
  const [dialogs, setDialogs] = useState<DialogState[]>([]);
  const manager = DialogManager.getInstance();

  useState(() => {
    const unsubscribe = manager.subscribe(setDialogs);
    return unsubscribe;
  });

  const handleDialogClose = useCallback((id: string, result?: DialogResult) => {
    manager.closeDialog(id, result);
  }, [manager]);

  const handleDialogCancel = useCallback((id: string) => {
    const dialog = dialogs.find(d => d.id === id);
    if (dialog?.reject) {
      dialog.reject(new Error('Dialog cancelled'));
    }
    manager.closeDialog(id);
  }, [dialogs, manager]);

  const renderDialog = (dialog: DialogState) => {
    const commonProps = {
      key: dialog.id,
      open: dialog.open,
      onOpenChange: (open: boolean) => {
        if (!open) {
          handleDialogCancel(dialog.id);
        }
      }
    };

    switch (dialog.type) {
      case "confirm":
        return (
          <UnifiedDialog
            {...commonProps}
            title={dialog.title}
            description={dialog.description}
            size="sm"
            primaryAction={{
              label: dialog.confirmLabel || "Confirm",
              onClick: () => handleDialogClose(dialog.id, true),
              variant: dialog.variant
            }}
            secondaryAction={{
              label: dialog.cancelLabel || "Cancel",
              onClick: () => handleDialogCancel(dialog.id),
              variant: "outline"
            }}
          >
            {dialog.content}
          </UnifiedDialog>
        );

      case "alert":
        const alertIcons = {
          info: <Info className="w-5 h-5 text-blue-600" />,
          warning: <AlertTriangle className="w-5 h-5 text-yellow-600" />,
          error: <AlertTriangle className="w-5 h-5 text-red-600" />,
          success: <CheckCircle className="w-5 h-5 text-green-600" />
        };

        const alertColors = {
          info: "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800",
          warning: "bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800", 
          error: "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800",
          success: "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800"
        };

        return (
          <UnifiedDialog
            {...commonProps}
            title={dialog.title}
            description={dialog.description}
            size="sm"
            primaryAction={{
              label: "OK",
              onClick: () => handleDialogClose(dialog.id),
              variant: "default"
            }}
          >
            {dialog.content || (
              <div className={`flex items-center gap-3 p-4 rounded-lg border ${alertColors[dialog.alertType || 'info']}`}>
                {alertIcons[dialog.alertType || 'info']}
                <div>
                  <h4 className="font-medium">{dialog.title}</h4>
                  {dialog.description && (
                    <p className="text-sm mt-1">{dialog.description}</p>
                  )}
                </div>
              </div>
            )}
          </UnifiedDialog>
        );

      case "form":
        if (!dialog.sections) {
          console.error('Form dialog requires sections');
          return null;
        }

        return (
          <UnifiedFormDialog
            {...commonProps}
            title={dialog.title}
            description={dialog.description}
            sections={dialog.sections}
            initialData={dialog.initialData}
            onSubmit={async (data) => {
              if (dialog.onSubmit) {
                await dialog.onSubmit(data);
              }
              handleDialogClose(dialog.id, data);
            }}
            onCancel={() => handleDialogCancel(dialog.id)}
          />
        );

      case "custom":
        return (
          <UnifiedDialog
            {...commonProps}
            title={dialog.title}
            description={dialog.description}
            size={dialog.size || "lg"}
            headerActions={dialog.headerActions}
            hideFooter={dialog.hideFooter}
          >
            {dialog.content}
          </UnifiedDialog>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {children}
      {dialogs.map(renderDialog)}
    </>
  );
}

// Example usage in components:

/*
import { useDialogManager } from '../ui/dialog-manager';

function MyComponent() {
  const dialog = useDialogManager();

  const handleDelete = async () => {
    const confirmed = await dialog.confirm(
      "Delete Item",
      "Are you sure you want to delete this item? This action cannot be undone.",
      { variant: "destructive" }
    );
    
    if (confirmed) {
      // Delete the item
      await dialog.alert("Success", "Item deleted successfully", "success");
    }
  };

  const handleEditForm = async () => {
    try {
      const formData = await dialog.form("Edit Device", deviceFormSections, {
        initialData: currentDevice
      });
      
      // Handle form submission
      console.log("Form data:", formData);
    } catch (error) {
      // User cancelled
    }
  };

  return (
    <div>
      <Button onClick={handleDelete}>Delete</Button>
      <Button onClick={handleEditForm}>Edit</Button>
    </div>
  );
}
*/
