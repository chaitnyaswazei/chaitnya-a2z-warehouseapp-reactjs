import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Progress } from "../../ui/progress";
import { TrendingUp, TrendingDown } from "lucide-react";
import { UserRole } from "../../../App";
import { formatNumber } from "../utils/dashboardUtils";
import { getRoleMetrics } from "../constants/dashboardData";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface DashboardData {
  totalOrders: number;
  completedOrders: number;
  pendingOrders: number;
  activeUsers: number;
  slaCompliance: number;
  productivityScore: number;
  [key: string]: string | number | boolean | undefined;
}

interface QuickMetricsProps {
  currentRole: UserRole;
  dashboardData: DashboardData;
  onNavigate?: (page: string) => void;
  timePeriod: string;
}

export function QuickMetrics({ currentRole, dashboardData, onNavigate, timePeriod }: QuickMetricsProps) {
  const metrics = getRoleMetrics(currentRole, dashboardData as any, timePeriod);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <Card key={index} className="relative overflow-hidden bg-card border border-border hover:shadow-md transition-all duration-200">
          <CardContent 
            className="hover:bg-muted transition-colors duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-lg bg-${metric.color}-50`}>
                <div className={`text-${metric.color}-600`}>
                  <metric.icon className="h-5 w-5" />
                </div>
              </div>

            </div>
            
            <div className="space-y-3">
              {/* Check if this is a leave request metric OR quality score metric for warehouse users */}
              {(metric.title.toLowerCase().includes('pending') && metric.title.toLowerCase().includes('leave')) || 
               (metric.title.toLowerCase().includes('quality') && currentRole === 'fulfillment-staff') ? (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-bold text-foreground">
                        4
                      </span>
                      <span className="text-sm text-muted-foreground">
                        requests
                      </span>
                    </div>
                    <h4 className="font-medium text-foreground mb-1">Pending Leave Requests</h4>
                    <p className="text-xs text-muted-foreground">Awaiting manager approval</p>
                  </div>
                </div>
              ) : metric.title.toLowerCase().includes('employee') && metric.title.toLowerCase().includes('leave') ? (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-bold text-foreground">
                        7
                      </span>
                      <span className="text-sm text-muted-foreground">
                        employees
                      </span>
                    </div>
                    <h4 className="font-medium text-foreground mb-1">Employees on Leave</h4>
                    <p className="text-xs text-muted-foreground">Currently absent from active duty</p>
                  </div>
                </div>
              ) : metric.title.toLowerCase().includes('productivity') && currentRole === 'fulfillment-staff' ? (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-bold text-foreground">
                        6.5
                      </span>
                      <span className="text-sm text-muted-foreground">
                        / 8 hrs
                      </span>
                    </div>
                    <h4 className="font-medium text-foreground mb-1">Shift Progress</h4>
                    <p className="text-xs text-muted-foreground">1.5 hours remaining in current shift</p>
                  </div>

                </div>
              ) : (metric.title.toLowerCase().includes('orders') && metric.title.toLowerCase().includes('shipped')) && currentRole === 'warehouse-manager' ? (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-2xl font-bold text-foreground">
                        {formatNumber(metric.value, false)}
                      </span>
                    </div>
                    <h4 className="font-medium text-foreground mb-1">{metric.title}</h4>
                    <p className="text-xs text-muted-foreground">{metric.description}</p>
                  </div>

                </div>
              ) : (
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl font-bold text-foreground">
                      {formatNumber(metric.value, metric.isPercentage)}{metric.isPercentage ? "%" : ""}
                    </span>
                  </div>
                  <h4 className="font-medium text-foreground mb-1">{metric.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {currentRole === 'fulfillment-staff' && 
                     (metric.title.toLowerCase().includes('task') && metric.title.toLowerCase().includes('complete')) ||
                     (metric.title.toLowerCase().includes('today') && metric.title.toLowerCase().includes('task'))
                      ? metric.description.replace(/vs daily goals?/gi, 'vs assigned').replace(/daily goals?/gi, 'assigned tasks')
                      : metric.description
                    }
                  </p>
                </div>
              )}
              

            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
