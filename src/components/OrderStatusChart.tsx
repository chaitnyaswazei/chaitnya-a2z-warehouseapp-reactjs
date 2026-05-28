import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Package, ArrowRight, TrendingUp } from "lucide-react";
import { UserRole } from "../App";
import { AsyncDataContainer } from "./ui/async-data-container";

interface OrderStatusChartProps {
  currentRole: UserRole;
}

interface OrderStatusData {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

export function OrderStatusChart({ currentRole }: OrderStatusChartProps) {
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - in real app this would come from an API
  const orderStatusData: OrderStatusData[] = [
    {
      name: "Orders Assigned",
      value: 195,
      color: "#747ED1", // Primary brand color
      percentage: 39.6
    },
    {
      name: "Picked & Packed", 
      value: 178,
      color: "#568EF5", // Gradient start color
      percentage: 36.2
    },
    {
      name: "Orders Shipped",
      value: 119,
      color: "#4B36BF", // Gradient end color
      percentage: 24.2
    }
  ];

  const totalOrders = orderStatusData.reduce((sum, item) => sum + item.value, 0);

  // Custom tooltip for the pie chart
  interface TooltipProps {
    active?: boolean;
    payload?: Array<{
      payload: OrderStatusData;
    }>;
  }

  const CustomTooltip = ({ active, payload }: TooltipProps) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg shadow-md p-3">
          <p className="font-semibold text-foreground text-sm">{data.name}</p>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">{data.value}</span> orders ({data.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom legend
  interface LegendProps {
    payload?: Array<{
      value: string;
      color: string;
      payload: OrderStatusData;
    }>;
  }

  const CustomLegend = ({ payload }: LegendProps) => {
    if (!payload) return null;

    return (
      <div className="flex flex-col space-y-2">
        {payload.map((entry, index: number) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-xs text-foreground font-medium">{entry.value}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-foreground">{entry.payload.value}</span>
              <Badge
                variant="secondary"
                className="text-xs px-1 py-0 h-4"
              >
                {entry.payload.percentage}%
              </Badge>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <Card className="bg-card border border-border shadow-sm w-full">
      <CardHeader className="pb-3 pt-4 px-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground leading-none">Order Status Overview</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Today's order processing pipeline</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              variant="secondary" 
              className="bg-gradient-to-r from-green-50 to-green-100 text-green-700 border-green-200 dark:border-green-800 text-xs"
            >
              <TrendingUp className="w-2.5 h-2.5 mr-1" />
              +12.5%
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 pb-4 px-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Pie Chart */}
          <div className="flex-1 relative">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={orderStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center total */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{totalOrders}</div>
                <div className="text-xs text-muted-foreground">Total Orders</div>
              </div>
            </div>
          </div>

          {/* Legend and Stats */}
          <div className="flex-1 space-y-4">
            <CustomLegend payload={orderStatusData.map((item, index) => ({
              value: item.name,
              color: item.color,
              payload: item
            }))} />
            
            {/* Quick Stats */}
            <div className="pt-3 border-t border-border">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-2 bg-muted rounded-lg">
                  <div className="text-sm font-bold text-foreground">
                    {Math.round((orderStatusData[2].value / totalOrders) * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Completion Rate</div>
                </div>
                <div className="text-center p-2 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-lg">
                  <div className="text-sm font-bold text-primary">
                    {orderStatusData[1].value}
                  </div>
                  <div className="text-xs text-muted-foreground">In Progress</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-4 pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>

          </div>
        </div>
      </CardContent>
    </Card>
    </AsyncDataContainer>
  );
}
