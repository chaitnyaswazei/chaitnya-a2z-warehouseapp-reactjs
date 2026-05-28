import React from "react";
import { Card, CardContent } from "./card";
import { Badge } from "./badge";
import { Progress } from "./progress";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number;
  unit?: string;
  maxValue?: number;
  icon: LucideIcon;
  status?: "healthy" | "warning" | "critical";
  subtitle?: string;
  showProgress?: boolean;
  className?: string;
}

export function MetricCard({
  title,
  value,
  unit = "%",
  maxValue = 100,
  icon: Icon,
  status = "healthy",
  subtitle,
  showProgress = true,
  className = ""
}: MetricCardProps) {
  const getStatusColors = () => {
    switch (status) {
      case "healthy":
        return {
          bg: "bg-transparent dark:bg-green-950/20",
          icon: "text-green-600",
          badge: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400",
          progress: "bg-transparent dark:bg-green-950/200"
        };
      case "warning":
        return {
          bg: "bg-transparent dark:bg-yellow-950/20",
          icon: "text-yellow-600",
          badge: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400",
          progress: "bg-transparent dark:bg-yellow-950/200"
        };
      case "critical":
        return {
          bg: "bg-transparent dark:bg-red-950/20",
          icon: "text-red-600",
          badge: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400",
          progress: "bg-transparent dark:bg-red-950/200"
        };
      default:
        return {
          bg: "bg-transparent dark:bg-blue-950/20",
          icon: "text-blue-600",
          badge: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400",
          progress: "bg-transparent dark:bg-blue-950/200"
        };
    }
  };

  const colors = getStatusColors();
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <Card className={`border border-gray-200 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded ${colors.bg} flex items-center justify-center`}>
              <Icon className={`h-4 w-4 ${colors.icon}`} />
            </div>
            <span className="text-sm font-medium text-foreground">{title}</span>
          </div>
          <Badge className={colors.badge}>
            Healthy
          </Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-semibold text-foreground">
              {value}{unit}
            </span>
            {subtitle && (
              <span className="text-sm text-muted-foreground">{subtitle}</span>
            )}
          </div>
          
          {showProgress && (
            <div className="w-full">
              <Progress 
                value={percentage} 
                className="h-2"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
