import { useState, useEffect } from "react";
import { Card } from "../../ui/card";
import { 
  Monitor, 
  CheckCircle, 
  AlertTriangle, 
  Battery, 
  ShieldAlert, 
  Bell,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";

export interface DeviceStatsOverviewProps {
  stats: {
    total: number;
    online: number;
    offline: number;
    warnings: number;
    avgBattery: number;
    criticalAlerts: number;
    totalAlerts: number;
  };
  trends?: {
    onlineChange?: number;
    batteryChange?: number;
    alertsChange?: number;
  };
  className?: string;
}

export function DeviceStatsOverview({ stats, trends, className = "" }: DeviceStatsOverviewProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getTrendIcon = (change?: number) => {
    if (!change) return null;
    return change > 0 ? (
      <TrendingUp className="w-3 h-3 text-green-600" />
    ) : (
      <TrendingDown className="w-3 h-3 text-red-600" />
    );
  };

  const getTrendColor = (change?: number) => {
    if (!change) return 'text-muted-foreground';
    return change > 0 ? 'text-green-600' : 'text-red-600';
  };

  const statCards = [
    {
      title: "Total Devices",
      value: stats.total,
      icon: Monitor,
      color: "text-blue-600",
      bgColor: "bg-transparent dark:bg-blue-950/20",
      change: undefined
    },
    {
      title: "Online",
      value: stats.online,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-transparent dark:bg-green-950/20",
      change: trends?.onlineChange
    },
    {
      title: "Offline",
      value: stats.offline,
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-transparent dark:bg-red-950/20",
      change: undefined
    },
    {
      title: "Warnings",
      value: stats.warnings,
      icon: AlertTriangle,
      color: "text-yellow-600",
      bgColor: "bg-transparent dark:bg-yellow-950/20",
      change: undefined
    },
    {
      title: "Avg Battery",
      value: `${stats.avgBattery}%`,
      icon: Battery,
      color: "text-blue-600",
      bgColor: "bg-transparent dark:bg-blue-950/20",
      change: trends?.batteryChange
    },
    {
      title: "Critical Alerts",
      value: stats.criticalAlerts,
      icon: ShieldAlert,
      color: "text-red-600",
      bgColor: "bg-transparent dark:bg-red-950/20",
      change: undefined
    },
    {
      title: "Total Alerts",
      value: stats.totalAlerts,
      icon: Bell,
      color: "text-orange-600",
      bgColor: "bg-transparent dark:bg-orange-950/20",
      change: trends?.alertsChange
    }
  ];

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 lg:gap-4 ${className}`}>
      {statCards.map((stat, index) => (
        <Card key={index} className="p-3 lg:p-4 bg-card shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-xs lg:text-sm text-muted-foreground truncate">{stat.title}</p>
              <div className="flex items-center gap-1 mt-1">
                <p className={`text-lg lg:text-2xl font-bold ${stat.color}`}>
                  {stat.value}
                </p>
                {stat.change !== undefined && (
                  <div className="flex items-center gap-0.5">
                    {getTrendIcon(stat.change)}
                    <span className={`text-xs ${getTrendColor(stat.change)}`}>
                      {Math.abs(stat.change)}%
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className={`w-8 h-8 lg:w-10 lg:h-10 ${stat.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <stat.icon className={`w-4 h-4 lg:w-5 lg:h-5 ${stat.color}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
    </AsyncDataContainer>
  );
}
