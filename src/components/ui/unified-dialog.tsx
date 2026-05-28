import React from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import { Button } from "./button";
import { Badge } from "./badge";
import { ScrollArea } from "./scroll-area";
import { ArrowLeft, RefreshCw } from "lucide-react";

export interface UnifiedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  description?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "full" | "6xl";
  maxWidth?: string;
  children: React.ReactNode;
  hideFooter?: boolean;
  contentPadding?: boolean;
  badge?: {
    text: string;
    variant?: "default" | "secondary" | "outline" | "destructive";
  };
  headerActions?: React.ReactNode;
  lastUpdated?: string;
  onRefresh?: () => void;
  onBack?: () => void;
  showBackButton?: boolean;
  primaryAction?: {
    label: string;
    onClick: () => void;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    disabled?: boolean;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  };
}

export function UnifiedDialog({
  open,
  onOpenChange,
  title,
  subtitle,
  description,
  size = "lg",
  maxWidth,
  children,
  hideFooter = true,
  contentPadding = false,
  badge,
  headerActions,
  lastUpdated,
  onRefresh,
  onBack,
  showBackButton = false,
  primaryAction,
  secondaryAction
}: UnifiedDialogProps) {
  const getSizeClasses = () => {
    if (maxWidth) {
      return `${maxWidth} w-[95vw] sm:w-[90vw] md:w-[85vw] lg:w-[80vw] h-[90vh] sm:h-[85vh] md:h-[80vh] max-h-[800px]`;
    }

    switch (size) {
      case "xs":
        return "max-w-sm w-[90vw] sm:w-[70vw] h-auto max-h-[300px]";
      case "sm":
        return "max-w-md w-[90vw] sm:w-[80vw] h-[60vh] sm:h-[55vh] max-h-[500px]";
      case "md":
        return "max-w-2xl w-[95vw] sm:w-[90vw] md:w-[85vw] h-[85vh] sm:h-[75vh] md:h-[70vh] max-h-[650px]";
      case "lg":
        return "max-w-4xl w-[95vw] sm:w-[90vw] md:w-[85vw] lg:w-[80vw] h-[85vh] sm:h-[80vh] max-h-[750px]";
      case "xl":
        return "max-w-5xl w-[98vw] sm:w-[95vw] md:w-[90vw] lg:w-[85vw] h-[85vh] sm:h-[80vh] max-h-[800px]";
      case "2xl":
        return "max-w-6xl w-[98vw] sm:w-[95vw] md:w-[90vw] lg:w-[85vw] h-[90vh] sm:h-[85vh] max-h-[900px]";
      case "full":
        return "max-w-[1600px] w-[98vw] sm:w-[95vw] md:w-[90vw] h-[95vh] sm:h-[90vh] max-h-[1000px]";
      case "6xl":
        return "max-w-[2400px] w-[99vw] sm:w-[98vw] md:w-[95vw] h-[98vh] sm:h-[95vh] max-h-[1400px]";
      default:
        return "max-w-4xl w-[95vw] sm:w-[90vw] md:w-[85vw] lg:w-[80vw] h-[80vh] sm:h-[75vh] max-h-[700px]";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`shadow-xl border-0 transition-all duration-300 ease-in-out flex flex-col p-0 ${getSizeClasses()}`}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>

        {/* Modern Header */}
        <div className="flex-shrink-0 border-b bg-card">
          {/* Top Header Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {showBackButton && onBack && (
                <Button variant="ghost" size="sm" onClick={onBack} className="p-2 flex-shrink-0">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <h2 className="text-lg font-semibold text-foreground truncate">{title}</h2>
                  {subtitle && (
                    <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded whitespace-nowrap">
                      {subtitle}
                    </span>
                  )}
                </div>
                {description && (
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {badge && (
                <Badge variant={badge.variant || "secondary"} className="text-xs">
                  {badge.text}
                </Badge>
              )}
              {lastUpdated && onRefresh && (
                <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Last updated: {lastUpdated}</span>
                  <Button variant="ghost" size="sm" onClick={onRefresh} className="h-6 w-6 p-0">
                    <RefreshCw className="h-3 w-3" />
                  </Button>
                </div>
              )}
              {headerActions}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {contentPadding ? (
            <ScrollArea className="h-full">
              <div className="p-6">
                {children}
              </div>
            </ScrollArea>
          ) : (
            children
          )}
        </div>

        {/* Footer (if not hidden and has actions) */}
        {!hideFooter && (primaryAction || secondaryAction) && (
          <div className="flex-shrink-0 border-t px-4 sm:px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
              {secondaryAction && (
                <Button
                  variant={secondaryAction.variant || "outline"}
                  onClick={secondaryAction.onClick}
                  className="w-full sm:w-auto order-2 sm:order-1"
                >
                  {secondaryAction.label}
                </Button>
              )}
              {primaryAction && (
                <Button 
                  variant={primaryAction.variant || "default"}
                  onClick={primaryAction.onClick}
                  disabled={primaryAction.disabled}
                  className="w-full sm:w-auto order-1 sm:order-2"
                >
                  {primaryAction.label}
                </Button>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
