import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Activity, 
  TrendingUp, 
  Target, 
  CheckCircle,
  Clock,
  Star,
  Zap,
  BarChart3,
  Package
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart,
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid,
  Tooltip
} from "recharts";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";

interface FulfillmentPerformanceCardProps {
  currentRole: string;
  timePeriod: string;
}

export function FulfillmentPerformanceCard({ currentRole, timePeriod }: FulfillmentPerformanceCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Generate chart data based on time period
  const getChartData = () => {
    switch (timePeriod) {
      case 'daily':
        return [
          { day: 'Mon', completed: 52, assigned: 55 },
          { day: 'Tue', completed: 48, assigned: 50 },
          { day: 'Wed', completed: 51, assigned: 53 },
          { day: 'Thu', completed: 44, assigned: 48 },
          { day: 'Fri', completed: 47, assigned: 52 }
        ];
      case 'weekly':
        return [
          { day: 'Week 1', completed: 245, assigned: 260 },
          { day: 'Week 2', completed: 238, assigned: 250 },
          { day: 'Week 3', completed: 252, assigned: 265 },
          { day: 'Week 4', completed: 241, assigned: 255 }
        ];
      case 'monthly':
        return [
          { day: 'Jan', completed: 1020, assigned: 1080 },
          { day: 'Feb', completed: 985, assigned: 1050 },
          { day: 'Mar', completed: 1045, assigned: 1100 },
          { day: 'Apr', completed: 998, assigned: 1065 },
          { day: 'May', completed: 1032, assigned: 1095 },
          { day: 'Jun', completed: 1015, assigned: 1075 }
        ];
      case 'yearly':
        return [
          { day: '2020', completed: 11250, assigned: 12000 },
          { day: '2021', completed: 12100, assigned: 12800 },
          { day: '2022', completed: 12850, assigned: 13500 },
          { day: '2023', completed: 13420, assigned: 14100 },
          { day: '2024', completed: 14050, assigned: 14800 }
        ];
      default:
        return [
          { day: 'Mon', completed: 52, assigned: 55 },
          { day: 'Tue', completed: 48, assigned: 50 },
          { day: 'Wed', completed: 51, assigned: 53 },
          { day: 'Thu', completed: 44, assigned: 48 },
          { day: 'Fri', completed: 47, assigned: 52 }
        ];
    }
  };
  
  const chartData = getChartData();
  return (
    <AsyncDataContainer isLoading={isLoading} minHeight="auto">
    <Card className="border shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg shadow-sm">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xl font-medium text-foreground">My Performance Summary</div>
            </div>
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          {/* Individual Performance Cards */}


          {/* Personal Analytics */}
          {/* Daily Task Performance - Full Width Line Graph */}
          <div className="p-4 rounded-lg border border-border/50 shadow-sm">
            <div className="h-64 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart 
                  data={chartData}
                  margin={{ top: 35, right: 30, left: 0, bottom: 20 }}
                >
                  <CartesianGrid 
                    strokeDasharray="2 4" 
                    stroke="rgba(71, 85, 209, 0.08)" 
                    horizontal={true}
                    vertical={false}
                  />
                  <XAxis 
                    dataKey="day" 
                    stroke="#e2e8f0" 
                    fontSize={12}
                    fontWeight={500}
                    axisLine={{ stroke: '#e2e8f0', strokeWidth: 1 }}
                    tickLine={false}
                    interval={0}
                    tick={{ 
                      fontSize: 12, 
                      fontWeight: 500,
                      fill: '#475569'
                    }}
                    dy={8}
                  />
                  <YAxis 
                    stroke="#e2e8f0" 
                    fontSize={11}
                    axisLine={{ stroke: '#e2e8f0', strokeWidth: 1 }}
                    tickLine={false}
                    domain={[0, 60]}
                    tick={{
                      fontSize: 11,
                      fill: '#64748b'
                    }}
                    tickFormatter={(value) => `${value}`}
                  />
                  {/* Assigned Line - Dashed Gray */}
                  <Line
                    type="monotone"
                    dataKey="assigned"
                    stroke="#9ca3af"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    isAnimationActive={false}
                    label={({ x, y, value }: { x: number; y: number; value: number }) => (
                      <text
                        x={x}
                        y={y - 10}
                        fill="#64748b"
                        textAnchor="middle"
                        fontSize={10}
                        fontWeight={500}
                      >
                        {value}
                      </text>
                    )}
                  />
                  {/* Completed Line - Blue */}
                  <Line
                    type="monotone"
                    dataKey="completed"
                    stroke="#568EF5"
                    strokeWidth={3}
                    dot={{ fill: '#568EF5', strokeWidth: 2, r: 5, stroke: '#fff' }}
                    isAnimationActive={false}
                    label={({ x, y, value }: { x: number; y: number; value: number }) => (
                      <text
                        x={x}
                        y={y + 18}
                        fill="#568EF5"
                        textAnchor="middle"
                        fontSize={11}
                        fontWeight={600}
                      >
                        {value}
                      </text>
                    )}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 text-xs text-muted-foreground flex items-center gap-4 justify-end">
              <div className="flex items-center gap-2">
                <div className="w-6 h-0.5 bg-[#568EF5]"></div>
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-0.5 bg-gray-400 border-dashed" style={{ borderTop: '2px dashed #9ca3af', height: 0 }}></div>
                <span>Assigned</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
    </AsyncDataContainer>
  );
}
