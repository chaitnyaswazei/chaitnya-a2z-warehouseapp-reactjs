import * as React from "react";
import { cn } from "./utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

/* ========================================
   WIZARD DIALOG - Phase 1 UI/UX Enhancement
   Multi-step wizard with progress indicator
   ======================================== */

export interface WizardStep {
  id: string;
  title: string;
  description?: string;
  component: React.ReactNode;
  validate?: () => boolean | Promise<boolean>;
}

export interface WizardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  steps: WizardStep[];
  currentStep: number;
  onStepChange: (step: number) => void;
  onComplete: () => void;
  title?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  showStepIndicator?: boolean;
  allowStepNavigation?: boolean;
  nextButtonText?: string;
  previousButtonText?: string;
  completeButtonText?: string;
  cancelButtonText?: string;
  isLoading?: boolean;
  className?: string;
}

export function WizardDialog({
  open,
  onOpenChange,
  steps,
  currentStep,
  onStepChange,
  onComplete,
  title = "Setup Wizard",
  size = "lg",
  showStepIndicator = true,
  allowStepNavigation = false,
  nextButtonText = "Next",
  previousButtonText = "Previous",
  completeButtonText = "Complete",
  cancelButtonText = "Cancel",
  isLoading = false,
  className,
}: WizardDialogProps) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const currentStepData = steps[currentStep];

  const handleNext = async () => {
    if (currentStepData.validate) {
      const isValid = await currentStepData.validate();
      if (!isValid) return;
    }

    if (isLastStep) {
      onComplete();
    } else {
      onStepChange(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      onStepChange(currentStep - 1);
    }
  };

  const handleStepClick = (stepIndex: number) => {
    if (allowStepNavigation && stepIndex !== currentStep) {
      onStepChange(stepIndex);
    }
  };

  // Size classes mapping to CSS variables
  const sizeClasses = {
    xs: "sm:max-w-[var(--dialog-size-xs)]",
    sm: "sm:max-w-[var(--dialog-size-sm)]",
    md: "sm:max-w-[var(--dialog-size-md)]",
    lg: "sm:max-w-[var(--dialog-size-lg)]",
    xl: "sm:max-w-[var(--dialog-size-xl)]",
    "2xl": "sm:max-w-[var(--dialog-size-2xl)]",
    full: "sm:max-w-[var(--dialog-size-full)]",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(sizeClasses[size], "flex flex-col h-[85vh]", className)}
      >
        {/* Header with Title */}
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-xl font-semibold">{title}</DialogTitle>
          {currentStepData.description && (
            <DialogDescription className="text-sm text-muted-foreground mt-1">
              {currentStepData.description}
            </DialogDescription>
          )}
        </DialogHeader>

        {/* Step Indicator */}
        {showStepIndicator && (
          <div className="flex items-center justify-between px-6 py-4 bg-muted/30 rounded-lg">
            {steps.map((step, index) => {
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              const isClickable = allowStepNavigation;

              return (
                <React.Fragment key={step.id}>
                  {/* Step Circle */}
                  <button
                    type="button"
                    onClick={() => handleStepClick(index)}
                    disabled={!isClickable}
                    className={cn(
                      "flex flex-col items-center gap-2 transition-all duration-200",
                      isClickable && "cursor-pointer hover:scale-105",
                      !isClickable && "cursor-default"
                    )}
                  >
                    <div
                      className={cn(
                        "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200",
                        isActive &&
                          "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white scale-110",
                        isCompleted &&
                          "border-green-500 bg-transparent dark:bg-green-950/200 text-white",
                        !isActive &&
                          !isCompleted &&
                          "border-muted-foreground/30 bg-background text-muted-foreground"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-medium">{index + 1}</span>
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium transition-colors duration-200",
                        isActive && "text-[var(--brand-primary)]",
                        isCompleted && "text-green-600",
                        !isActive && !isCompleted && "text-muted-foreground"
                      )}
                    >
                      {step.title}
                    </span>
                  </button>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "flex-1 h-0.5 mx-2 transition-all duration-300",
                        index < currentStep ? "bg-transparent dark:bg-green-950/200" : "bg-muted"
                      )}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {currentStepData.component}
        </div>

        {/* Footer with Navigation */}
        <DialogFooter className="border-t pt-4 flex flex-row items-center justify-between sm:justify-between gap-2">
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              {cancelButtonText}
            </Button>
          </div>

          <div className="flex gap-2">
            {!isFirstStep && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={isLoading}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                {previousButtonText}
              </Button>
            )}

            <Button
              type="button"
              onClick={handleNext}
              disabled={isLoading}
              className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] hover:from-[var(--brand-primary-hover)] hover:to-[var(--brand-secondary-hover)] text-white"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : isLastStep ? (
                completeButtonText
              ) : (
                <>
                  {nextButtonText}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ========================================
   WIZARD STEP CONTAINER
   Helper component for step content
   ======================================== */

export interface WizardStepContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function WizardStepContainer({
  children,
  className,
}: WizardStepContainerProps) {
  return (
    <div className={cn("space-y-6 animate-in fade-in duration-300", className)}>
      {children}
    </div>
  );
}

/* ========================================
   WIZARD FORM SECTION
   Grouped form fields within a step
   ======================================== */

export interface WizardFormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function WizardFormSection({
  title,
  description,
  children,
  className,
}: WizardFormSectionProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {title && (
        <div className="space-y-1">
          <h3 className="text-sm font-medium leading-none">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      )}
      <div className="space-y-4">{children}</div>
    </div>
  );
}
