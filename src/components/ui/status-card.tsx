import React from "react";
import { Card, CardContent } from "./card";
import { Badge } from "./badge";
import { LucideIcon } from "lucide-react";

interface StatusCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  status?: "healthy" | "warning" | "critical" | "info";
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  className?: string;
}

export function StatusCard({
  title,
  value,
  subtitle,
  icon: Icon,
  status = "info",
  trend,
  trendValue,
  className = ""
}: StatusCardProps) {
  const getStatusColors = () => {
    switch (status) {
      case "healthy":
        return {
          bg: "bg-transparent dark:bg-green-950/20",
          icon: "text-green-600",
          badge: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400"
        };
      case "warning":
        return {
          bg: "bg-transparent dark:bg-yellow-950/20",
          icon: "text-yellow-600",
          badge: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400"
        };
      case "critical":
        return {
          bg: "bg-transparent dark:bg-red-950/20",
          icon: "text-red-600",
          badge: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
        };
      case "info":
      default:
        return {
          bg: "bg-transparent dark:bg-blue-950/20",
          icon: "text-blue-600",
          badge: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400"
        };
    }
  };

  const colors = getStatusColors();

  return (
    <Card className={`border border-gray-200 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
              <Icon className={`h-5 w-5 ${colors.icon}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p className="text-2xl font-semibold text-foreground">{value}</p>
              {subtitle && (
                <p className="text-xs text-muted-foreground">{subtitle}</p>
              )}
            </div>
          </div>
          
          {status === "healthy" && (
            <Badge className={colors.badge}>
              Healthy
            </Badge>
          )}
        </div>
        
        {trend && trendValue && (
          <div className="mt-2 flex items-center gap-1">
            <span className={`text-xs ${
              trend === "up" ? "text-green-600" : 
              trend === "down" ? "text-red-600" : 
              "text-muted-foreground"
            }`}>
              {trend === "up" ? "↗" : trend === "down" ? "↘" : "→"} {trendValue}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
