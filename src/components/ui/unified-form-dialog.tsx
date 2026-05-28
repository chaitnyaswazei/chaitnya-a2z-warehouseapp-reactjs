import { ReactNode, useState, useEffect, useCallback } from "react";
import { UnifiedDialog, UnifiedDialogProps } from "./unified-dialog";
import { Button } from "./button";
import { Input } from "./input";
import { Textarea } from "./textarea";
import { Label } from "./label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { Checkbox } from "./checkbox";
import { Switch } from "./switch";
import { Alert, AlertDescription } from "./alert";
import { RadioGroup, RadioGroupItem } from "./radio-group";
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Upload,
  X
} from "lucide-react";

export type FormFieldValue = string | number | boolean | File | FileList | null | undefined;

export interface FormField {
  id: string;
  label: string;
  type: "text" | "email" | "number" | "textarea" | "select" | "checkbox" | "switch" | "date" | "password" | "radio" | "file";
  placeholder?: string;
  required?: boolean;
  validation?: (value: FormFieldValue) => string | null;
  options?: Array<{ value: string; label: string; disabled?: boolean }>;
  defaultValue?: FormFieldValue;
  disabled?: boolean;
  description?: string;
  width?: "full" | "half" | "third";
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: FormFieldValue) => void;
  accept?: string;
  multiple?: boolean;
}

export interface FormSection {
  id: string;
  title?: string;
  description?: string;
  fields: FormField[];
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

interface UnifiedFormDialogProps extends Omit<UnifiedDialogProps, "children"> {
  sections: FormSection[];
  onSubmit: (data: Record<string, FormFieldValue>) => Promise<void> | void;
  onCancel?: () => void;

  // Form-specific props
  submitLabel?: string;
  cancelLabel?: string;
  validateOnChange?: boolean;
  showRequiredIndicator?: boolean;
  hideFooter?: boolean;
  hideCancelButton?: boolean;

  // Custom validation
  merchantValidation?: (data: Record<string, FormFieldValue>) => Record<string, string> | null;

  // Pre-fill data
  initialData?: Record<string, FormFieldValue>;

  // Form state management
  onDataChange?: (data: Record<string, FormFieldValue>) => void;

  // Responsive sizing
  formSize?: "sm" | "md" | "lg" | "xl" | "2xl";

  // Action buttons configuration
  primaryAction?: {
    label: string;
    onClick: () => Promise<void> | void;
    disabled?: boolean;
    loading?: boolean;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  };

  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  };

  footerActions?: ReactNode;
}

export function UnifiedFormDialog({
  sections,
  onSubmit,
  onCancel,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  validateOnChange = true,
  showRequiredIndicator = true,
  hideFooter = false,
  hideCancelButton = false,
  merchantValidation,
  initialData = {},
  onDataChange,
  formSize = "lg",
  primaryAction,
  secondaryAction,
  footerActions,
  ...dialogProps
}: UnifiedFormDialogProps) {
  const [formData, setFormData] = useState<Record<string, FormFieldValue>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});

  // Initialize form data and expanded sections when dialog opens or when initialData changes
  useEffect(() => {
    if (dialogProps.open) {
      // Initialize form data with default values
      const defaultData = { ...initialData };
      sections.forEach(section => {
        section.fields.forEach(field => {
          if (field.defaultValue !== undefined && !(field.id in defaultData)) {
            defaultData[field.id] = field.defaultValue;
          }
        });
      });

      setFormData(defaultData);

      // Initialize expanded sections
      const expanded: Record<string, boolean> = {};
      sections.forEach(section => {
        expanded[section.id] = section.defaultExpanded !== false;
      });
      setExpandedSections(expanded);

      // Reset form state
      setErrors({});
      setTouched({});
      setShowPasswords({});
      setIsSubmitting(false);
    } else {
      // Also reset when dialog closes to ensure clean state
      setFormData({});
      setErrors({});
      setTouched({});
      setShowPasswords({});
      setIsSubmitting(false);
    }
  }, [dialogProps.open]); // Only depend on open state to prevent infinite loops

  // Notify parent of data changes
  useEffect(() => {
    if (onDataChange && Object.keys(formData).length > 0) {
      onDataChange(formData);
    }
  }, [formData]); // Removed onDataChange from dependencies to prevent infinite loops

  const validateField = useCallback((field: FormField, value: FormFieldValue): string | null => {
    // Required validation
    if (field.required && (value === undefined || value === null || value === "")) {
      return `${field.label} is required`;
    }

    // Type-specific validation
    if (value && value !== "") {
      switch (field.type) {
        case "email":
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
            return "Please enter a valid email address";
          }
          break;
        case "number":
          if (isNaN(Number(value))) {
            return "Please enter a valid number";
          }
          if (field.min !== undefined && Number(value) < field.min) {
            return `Value must be at least ${field.min}`;
          }
          if (field.max !== undefined && Number(value) > field.max) {
            return `Value must be at most ${field.max}`;
          }
          break;
      }
    }

    // Custom validation
    if (field.validation) {
      return field.validation(value);
    }

    return null;
  }, []);

  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

    sections.forEach(section => {
      section.fields.forEach(field => {
        const error = validateField(field, formData[field.id]);
        if (error) {
          newErrors[field.id] = error;
        }
      });
    });

    // Custom validation
    if (merchantValidation) {
      try {
        const merchantErrors = merchantValidation(formData);
        if (merchantErrors) {
          Object.assign(newErrors, merchantErrors);
        }
      } catch (error) {
        console.error('Custom validation error:', error);
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [sections, formData, validateField, merchantValidation]);

  const handleFieldChange = (fieldId: string, value: FormFieldValue) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
    setTouched(prev => ({ ...prev, [fieldId]: true }));

    if (validateOnChange) {
      const field = sections.flatMap(s => s.fields).find(f => f.id === fieldId);
      if (field) {
        const error = validateField(field, value);
        setErrors(prev => ({
          ...prev,
          [fieldId]: error || ""
        }));

        // Call onChange callback if provided
        if (field.onChange) {
          field.onChange(value);
        }
      }
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id];
    const error = errors[field.id];
    const hasError = error && touched[field.id];

    const commonProps = {
      id: field.id,
      disabled: field.disabled,
      className: hasError ? "border-red-300 focus:border-red-500" : ""
    };

    const fieldElement = (() => {
      switch (field.type) {
        case "textarea":
          return (
            <Textarea
              {...commonProps}
              placeholder={field.placeholder}
              value={String(value ?? "")}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              rows={4}
            />
          );

        case "select":
          return (
            <Select
              value={String(value ?? "")}
              onValueChange={(newValue) => handleFieldChange(field.id, newValue)}
              disabled={field.disabled}
            >
              <SelectTrigger className={hasError ? "border-red-300 focus:border-red-500" : ""}>
                <SelectValue placeholder={field.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map(option => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          );

        case "checkbox":
          return (
            <div className="flex items-start sm:items-center space-x-2 sm:space-x-3">
              <Checkbox
                id={field.id}
                checked={Boolean(value) || false}
                onCheckedChange={(checked) => handleFieldChange(field.id, checked)}
                disabled={field.disabled}
                className="mt-1 sm:mt-0"
              />
              <Label htmlFor={field.id} className="text-sm font-normal cursor-pointer leading-tight">
                {field.label}
                {field.required && showRequiredIndicator && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </Label>
            </div>
          );

        case "switch":
          return (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
              <Label htmlFor={field.id} className="text-sm font-medium">
                {field.label}
                {field.required && showRequiredIndicator && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </Label>
              <Switch
                id={field.id}
                checked={Boolean(value) || false}
                onCheckedChange={(checked) => handleFieldChange(field.id, checked)}
                disabled={field.disabled}
                className="self-start sm:self-center"
              />
            </div>
          );

        case "radio":
          return (
            <RadioGroup
              value={String(value ?? "")}
              onValueChange={(newValue) => handleFieldChange(field.id, newValue)}
              disabled={field.disabled}
              className="space-y-2 sm:space-y-3"
            >
              {field.options?.map(option => (
                <div key={option.value} className="flex items-start sm:items-center space-x-2 sm:space-x-3">
                  <RadioGroupItem value={option.value} id={`${field.id}-${option.value}`} className="mt-1 sm:mt-0" />
                  <Label htmlFor={`${field.id}-${option.value}`} className="text-sm font-normal cursor-pointer leading-tight">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          );

        case "password":
          const showPassword = showPasswords[field.id];
          return (
            <div className="relative">
              <Input
                {...commonProps}
                type={showPassword ? "text" : "password"}
                placeholder={field.placeholder}
                value={String(value ?? "")}
                onChange={(e) => handleFieldChange(field.id, e.target.value)}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2"
                onClick={() => setShowPasswords(prev => ({ ...prev, [field.id]: !prev[field.id] }))}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          );

        case "file":
          const selectedFiles = value as FileList | File[] | null;
          const fileNames = selectedFiles
            ? Array.from(selectedFiles).map(f => (f as File).name).join(", ")
            : "";

          return (
            <div className="space-y-3">
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer relative"
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.add('border-primary', 'bg-blue-50', 'dark:bg-blue-950/20');
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.remove('border-primary', 'bg-blue-50', 'dark:bg-blue-950/20');
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.remove('border-primary', 'bg-blue-50', 'dark:bg-blue-950/20');
                  const files = e.dataTransfer.files;
                  if (files.length > 0) {
                    handleFieldChange(field.id, field.multiple ? files : files[0]);
                  }
                }}
                onClick={() => {
                  const fileInput = document.createElement('input');
                  fileInput.type = 'file';
                  if (field.accept) fileInput.accept = field.accept;
                  if (field.multiple) fileInput.multiple = true;
                  fileInput.onchange = (e) => {
                    const files = (e.target as HTMLInputElement).files;
                    if (files && files.length > 0) {
                      handleFieldChange(field.id, field.multiple ? files : files[0]);
                    }
                  };
                  fileInput.click();
                }}
              >
                <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Choose files to upload</p>
                  <p className="text-xs text-muted-foreground">or drag and drop here</p>
                </div>
              </div>
              {fileNames && (
                <div className="flex items-center justify-between p-2 bg-muted rounded-lg">
                  <span className="text-sm text-muted-foreground truncate">{fileNames}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFieldChange(field.id, null);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          );

        default:
          return (
            <Input
              {...commonProps}
              type={field.type}
              placeholder={field.placeholder}
              value={value !== null && value !== undefined ? String(value) : ""}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              min={field.min}
              max={field.max}
              step={field.step}
            />
          );
      }
    })();

    const widthClass = {
      full: "col-span-12",
      half: "col-span-12 md:col-span-6",
      third: "col-span-12 md:col-span-6 lg:col-span-4"
    }[field.width || "full"];

    if (field.type === "checkbox" || field.type === "switch") {
      return (
        <div key={field.id} className={`${widthClass} space-y-1.5 sm:space-y-2 min-w-0`}>
          <div className="min-w-0">
            {fieldElement}
          </div>
          {field.description && (
            <p className="text-xs sm:text-sm text-muted-foreground leading-tight break-words">{field.description}</p>
          )}
          {hasError && (
            <p className="text-xs sm:text-sm text-red-600 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 flex-shrink-0" />
              <span className="break-words min-w-0 flex-1">{error}</span>
            </p>
          )}
        </div>
      );
    }

    return (
      <div key={field.id} className={`${widthClass} space-y-1.5 sm:space-y-2 min-w-0`}>
        <Label htmlFor={field.id} className="text-sm font-medium block">
          {field.label}
          {field.required && showRequiredIndicator && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </Label>
        <div className="min-w-0">
          {fieldElement}
        </div>
        {field.description && (
          <p className="text-xs sm:text-sm text-muted-foreground leading-tight break-words">{field.description}</p>
        )}
        {hasError && (
          <p className="text-xs sm:text-sm text-red-600 flex items-start gap-1">
            <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5" />
            <span className="break-words min-w-0 flex-1">{error}</span>
          </p>
        )}
      </div>
    );
  };

  const renderSection = (section: FormSection) => {
    const isExpanded = expandedSections[section.id];

    return (
      <div key={section.id} className="space-y-4 sm:space-y-6">
        {(section.title || section.description || section.collapsible) && (
          <div className="border-b pb-2 sm:pb-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
              <div>
                {section.title && (
                  <h3 className="text-base sm:text-lg font-medium text-foreground">{section.title}</h3>
                )}
                {section.description && (
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2">{section.description}</p>
                )}
              </div>
              {section.collapsible && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedSections(prev => ({
                    ...prev,
                    [section.id]: !prev[section.id]
                  }))}
                  type="button"
                  className="self-start sm:self-center"
                >
                  {isExpanded ? "Hide" : "Show"}
                </Button>
              )}
            </div>
          </div>
        )}
        {(!section.collapsible || isExpanded) && (
          <div className="grid grid-cols-12 gap-3 sm:gap-4 w-full min-w-0">
            {section.fields.map(renderField)}
          </div>
        )}
      </div>
    );
  };

  const hasErrors = Object.values(errors).some(error => error);
  const errorCount = Object.values(errors).filter(error => error).length;

  // Get responsive form size
  const getFormSize = () => {
    switch (formSize) {
      case "sm": return "sm";
      case "md": return "md";
      case "lg": return "lg";
      case "xl": return "xl";
      case "2xl": return "2xl";
      default: return "lg";
    }
  };

  const errorAlert = hasErrors && errorCount > 0 ? (
    <Alert className="flex-1 mr-2 sm:mr-4">
      <AlertTriangle className="w-4 h-4" />
      <AlertDescription className="text-xs sm:text-sm">
        Please fix {errorCount} error{errorCount !== 1 ? 's' : ''} before submitting.
      </AlertDescription>
    </Alert>
  ) : undefined;

  return (
    <UnifiedDialog
      {...dialogProps}
      size={getFormSize()}
      hideFooter={true}
    >
      {/* Content Area with Enhanced Scrolling */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="p-6 h-full">
          <div className="space-y-6 sm:space-y-8 max-w-none">
            {sections.map(renderSection)}
          </div>
          {/* Scroll indicator spacer */}
          <div className="h-4 sm:h-6" aria-hidden="true" />
        </div>
      </div>

      {/* Custom Footer */}
      {!hideFooter && (
      <div className="flex-shrink-0 border-t px-3 sm:px-6 py-3 sm:py-4 shadow-[0_-2px_8px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Error Alert */}
          <div className="flex-1 min-w-0">
            {errorAlert || footerActions}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 min-w-0 sm:min-w-fit">
            {!hideCancelButton && (
              <Button
                type="button"
                variant={secondaryAction?.variant || "outline"}
                onClick={secondaryAction?.onClick || onCancel || (() => dialogProps.onOpenChange(false))}
                className="w-full sm:w-auto order-2 sm:order-1"
                disabled={isSubmitting}
              >
                {secondaryAction?.label || cancelLabel}
              </Button>
            )}
            <Button
              type="button"
              variant={primaryAction?.variant || "default"}
              onClick={primaryAction?.onClick || handleSubmit}
              disabled={primaryAction?.disabled || hasErrors || isSubmitting}
              className={`w-full sm:w-auto ${hideCancelButton ? "" : "order-1 sm:order-2"}`}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Saving...</span>
                </div>
              ) : (
                primaryAction?.label || submitLabel
              )}
            </Button>
          </div>
        </div>
      </div>
      )}
    </UnifiedDialog>
  );
}
