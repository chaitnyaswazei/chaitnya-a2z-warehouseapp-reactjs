import * as React from "react";
import { cn } from "./utils";

/* ========================================
   LOADING SKELETON - Phase 1 UI/UX Enhancement
   Skeleton loading states with shimmer effect
   ======================================== */

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
  animation?: "pulse" | "wave" | "none";
}

export function Skeleton({
  variant = "default",
  width,
  height,
  animation = "wave",
  className,
  style,
  ...props
}: SkeletonProps) {
  const variantClasses = {
    default: "rounded-md",
    text: "rounded h-4",
    circular: "rounded-full",
    rectangular: "rounded-none",
  };

  const animationClasses = {
    pulse: "animate-pulse",
    wave: "relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[skeleton-shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent",
    none: "",
  };

  return (
    <div
      className={cn(
        "bg-[var(--skeleton-base-color)]",
        variantClasses[variant],
        animationClasses[animation],
        className
      )}
      style={{
        width: width ? (typeof width === "number" ? `${width}px` : width) : undefined,
        height: height ? (typeof height === "number" ? `${height}px` : height) : undefined,
        ...style,
      }}
      {...props}
    />
  );
}

/* ========================================
   SKELETON PRESETS
   Common loading patterns
   ======================================== */

export function SkeletonCard() {
  return (
    <div className="space-y-4 p-4 border rounded-lg">
      <Skeleton variant="rectangular" height={200} />
      <div className="space-y-2">
        <Skeleton variant="text" width="75%" />
        <Skeleton variant="text" width="50%" />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonTable({
  rows = 5,
  columns = 4,
}: {
  rows?: number;
  columns?: number;
}) {
  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex gap-4 pb-2 border-b">
        {Array.from({ length: columns }).map((_, index) => (
          <Skeleton key={index} variant="text" height={20} className="flex-1" />
        ))}
      </div>

      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex gap-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={colIndex} variant="text" height={16} className="flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkeletonForm() {
  return (
    <div className="space-y-6">
      {/* Form Field 1 */}
      <div className="space-y-2">
        <Skeleton variant="text" width={100} height={16} />
        <Skeleton variant="rectangular" height={40} />
      </div>

      {/* Form Field 2 */}
      <div className="space-y-2">
        <Skeleton variant="text" width={120} height={16} />
        <Skeleton variant="rectangular" height={40} />
      </div>

      {/* Form Field 3 */}
      <div className="space-y-2">
        <Skeleton variant="text" width={80} height={16} />
        <Skeleton variant="rectangular" height={100} />
      </div>

      {/* Button */}
      <div className="flex gap-2 justify-end">
        <Skeleton variant="rectangular" width={100} height={40} />
        <Skeleton variant="rectangular" width={100} height={40} />
      </div>
    </div>
  );
}

export function SkeletonDialog() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="space-y-2 pb-4 border-b">
        <Skeleton variant="text" width="60%" height={24} />
        <Skeleton variant="text" width="40%" height={16} />
      </div>

      {/* Content */}
      <div className="space-y-4">
        <Skeleton variant="rectangular" height={200} />
        <Skeleton variant="text" width="90%" />
        <Skeleton variant="text" width="75%" />
        <Skeleton variant="text" width="60%" />
      </div>

      {/* Footer */}
      <div className="flex gap-2 justify-end pt-4 border-t">
        <Skeleton variant="rectangular" width={100} height={40} />
        <Skeleton variant="rectangular" width={100} height={40} />
      </div>
    </div>
  );
}

/* ========================================
   SKELETON DATA GRID
   Advanced grid skeleton for complex layouts
   ======================================== */

export function SkeletonDataGrid({
  rows = 10,
  showHeader = true,
  showActions = true,
}: {
  rows?: number;
  showHeader?: boolean;
  showActions?: boolean;
}) {
  return (
    <div className="space-y-4">
      {/* Filters/Search Bar */}
      <div className="flex gap-4 items-center">
        <Skeleton variant="rectangular" height={40} className="flex-1" />
        <Skeleton variant="rectangular" width={120} height={40} />
        <Skeleton variant="rectangular" width={120} height={40} />
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        {showHeader && (
          <div className="flex gap-4 p-4 bg-muted/30 border-b">
            <Skeleton variant="text" width={40} height={20} />
            <Skeleton variant="text" height={20} className="flex-1" />
            <Skeleton variant="text" height={20} className="flex-1" />
            <Skeleton variant="text" height={20} className="flex-1" />
            {showActions && <Skeleton variant="text" width={100} height={20} />}
          </div>
        )}

        <div className="divide-y">
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="flex gap-4 p-4 items-center">
              <Skeleton variant="text" width={40} height={16} />
              <Skeleton variant="text" height={16} className="flex-1" />
              <Skeleton variant="text" height={16} className="flex-1" />
              <Skeleton variant="text" height={16} className="flex-1" />
              {showActions && (
                <div className="flex gap-2">
                  <Skeleton variant="circular" width={32} height={32} />
                  <Skeleton variant="circular" width={32} height={32} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <Skeleton variant="text" width={150} height={16} />
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} variant="rectangular" width={40} height={40} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ========================================
   SKELETON WIZARD
   Multi-step wizard skeleton
   ======================================== */

export function SkeletonWizard({ steps = 4 }: { steps?: number }) {
  return (
    <div className="space-y-6">
      {/* Step Indicator */}
      <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
        {Array.from({ length: steps }).map((_, index) => (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center gap-2">
              <Skeleton variant="circular" width={40} height={40} />
              <Skeleton variant="text" width={60} height={12} />
            </div>
            {index < steps - 1 && (
              <Skeleton variant="rectangular" height={2} className="flex-1 mx-2" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Content */}
      <div className="space-y-4">
        <Skeleton variant="text" width="70%" height={24} />
        <Skeleton variant="text" width="50%" height={16} />
        <div className="pt-4 space-y-3">
          <Skeleton variant="rectangular" height={120} />
          <Skeleton variant="rectangular" height={80} />
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between pt-4 border-t">
        <Skeleton variant="rectangular" width={100} height={40} />
        <div className="flex gap-2">
          <Skeleton variant="rectangular" width={100} height={40} />
          <Skeleton variant="rectangular" width={100} height={40} />
        </div>
      </div>
    </div>
  );
}
