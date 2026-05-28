import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  Activity, 
  TrendingUp,
  Shield, 
  Target,
  AlertTriangle,
  Building,
  Award,
  BarChart3,
  Users,
  Zap,
  Clock,
  Package,
  PackageCheck,
  Truck,
  RotateCcw,
  XCircle,
  OctagonX
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip
} from "recharts";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";

interface AdminPerformanceCardProps {
  currentRole: string;
  timePeriod: string;
}

export function AdminPerformanceCard({ currentRole, timePeriod }: AdminPerformanceCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Generate chart data based on time period
  const getSystemPerformanceData = () => {
    switch (timePeriod) {
      case 'daily':
        return [
          { time: '9 AM', uptime: 99.9, orders: 245, users: 28 },
          { time: '11 AM', uptime: 99.8, orders: 278, users: 32 },
          { time: '1 PM', uptime: 99.9, orders: 252, users: 29 },
          { time: '3 PM', uptime: 99.7, orders: 265, users: 31 },
          { time: '5 PM', uptime: 99.8, orders: 241, users: 27 }
        ];
      case 'weekly':
        return [
          { time: 'Mon', uptime: 99.8, orders: 1245, users: 145 },
          { time: 'Tue', uptime: 99.9, orders: 1278, users: 152 },
          { time: 'Wed', uptime: 99.7, orders: 1215, users: 138 },
          { time: 'Thu', uptime: 99.9, orders: 1298, users: 158 },
          { time: 'Fri', uptime: 99.8, orders: 1265, users: 148 }
        ];
      case 'monthly':
        return [
          { time: 'Week 1', uptime: 99.8, orders: 5845, users: 720 },
          { time: 'Week 2', uptime: 99.9, orders: 6120, users: 765 },
          { time: 'Week 3', uptime: 99.7, orders: 5950, users: 698 },
          { time: 'Week 4', uptime: 99.9, orders: 6250, users: 785 }
        ];
      case 'yearly':
        return [
          { time: 'Q1', uptime: 99.7, orders: 72500, users: 8500 },
          { time: 'Q2', uptime: 99.8, orders: 78200, users: 9200 },
          { time: 'Q3', uptime: 99.9, orders: 81500, users: 9600 },
          { time: 'Q4', uptime: 99.9, orders: 85000, users: 10100 }
        ];
      default:
        return [
          { time: '9 AM', uptime: 99.9, orders: 245, users: 28 },
          { time: '11 AM', uptime: 99.8, orders: 278, users: 32 },
          { time: '1 PM', uptime: 99.9, orders: 252, users: 29 },
          { time: '3 PM', uptime: 99.7, orders: 265, users: 31 },
          { time: '5 PM', uptime: 99.8, orders: 241, users: 27 }
        ];
    }
  };
  
  const systemPerformanceData = getSystemPerformanceData();

  return (
    <AsyncDataContainer isLoading={isLoading} minHeight="auto">
    <Card className="border shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg shadow-sm">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xl font-medium text-foreground">Order Status Overview</div>
            </div>
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          {/* Order Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Order Processing Trends */}
            <div className="p-6 bg-card border border-border rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-4 mt-6">
                <h3 className="font-medium text-foreground flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#568EF5]" />
                  Order Status Distribution
                </h3>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart 
                    data={(() => {
                      switch (timePeriod) {
                        case 'daily':
                          return [
                            { time: '9 AM', toDo: 8, blocked: 2, inProgress: 12, shipped: 15, cancelled: 3, returned: 4 },
                            { time: '11 AM', toDo: 12, blocked: 3, inProgress: 18, shipped: 22, cancelled: 3, returned: 3 },
                            { time: '1 PM', toDo: 10, blocked: 2, inProgress: 22, shipped: 28, cancelled: 4, returned: 3 },
                            { time: '3 PM', toDo: 8, blocked: 1, inProgress: 25, shipped: 32, cancelled: 4, returned: 4 },
                            { time: '5 PM', toDo: 6, blocked: 2, inProgress: 28, shipped: 40, cancelled: 5, returned: 6 }
                          ];
                        case 'weekly':
                          return [
                            { time: 'Mon', toDo: 14, blocked: 3, inProgress: 20, shipped: 28, cancelled: 3, returned: 3 },
                            { time: 'Tue', toDo: 15, blocked: 4, inProgress: 22, shipped: 30, cancelled: 3, returned: 2 },
                            { time: 'Wed', toDo: 12, blocked: 3, inProgress: 21, shipped: 26, cancelled: 4, returned: 2 },
                            { time: 'Thu', toDo: 13, blocked: 2, inProgress: 23, shipped: 28, cancelled: 4, returned: 2 },
                            { time: 'Fri', toDo: 14, blocked: 3, inProgress: 25, shipped: 30, cancelled: 3, returned: 3 }
                          ];
                        case 'monthly':
                          return [
                            { time: 'Week 1', toDo: 52, blocked: 8, inProgress: 88, shipped: 125, cancelled: 12, returned: 8 },
                            { time: 'Week 2', toDo: 58, blocked: 9, inProgress: 95, shipped: 138, cancelled: 12, returned: 9 },
                            { time: 'Week 3', toDo: 55, blocked: 8, inProgress: 92, shipped: 128, cancelled: 14, returned: 9 },
                            { time: 'Week 4', toDo: 60, blocked: 10, inProgress: 98, shipped: 145, cancelled: 13, returned: 9 }
                          ];
                        case 'yearly':
                          return [
                            { time: 'Q1', toDo: 720, blocked: 95, inProgress: 1250, shipped: 1650, cancelled: 145, returned: 85 },
                            { time: 'Q2', toDo: 785, blocked: 105, inProgress: 1320, shipped: 1780, cancelled: 150, returned: 85 },
                            { time: 'Q3', toDo: 750, blocked: 98, inProgress: 1280, shipped: 1705, cancelled: 155, returned: 85 },
                            { time: 'Q4', toDo: 820, blocked: 108, inProgress: 1360, shipped: 1850, cancelled: 160, returned: 90 }
                          ];
                        default:
                          return [
                            { time: '9 AM', toDo: 8, blocked: 2, inProgress: 12, shipped: 15, cancelled: 3, returned: 4 },
                            { time: '11 AM', toDo: 12, blocked: 3, inProgress: 18, shipped: 22, cancelled: 3, returned: 3 },
                            { time: '1 PM', toDo: 10, blocked: 2, inProgress: 22, shipped: 28, cancelled: 4, returned: 3 },
                            { time: '3 PM', toDo: 8, blocked: 1, inProgress: 25, shipped: 32, cancelled: 4, returned: 4 },
                            { time: '5 PM', toDo: 6, blocked: 2, inProgress: 28, shipped: 40, cancelled: 5, returned: 6 }
                          ];
                      }
                    })()}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#64748b" 
                      fontSize={11}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="#64748b" 
                      fontSize={11}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          const total = data.toDo + data.blocked + data.inProgress + data.shipped + data.cancelled + data.returned;
                          return (
                            <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                              <div className="font-medium text-foreground mb-2 pb-2 border-b border-border">
                                {label}
                              </div>
                              <div className="space-y-1.5 text-xs">
                                <div className="flex justify-between gap-6">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                                    <span className="text-muted-foreground">To-Do:</span>
                                  </div>
                                  <span className="font-medium text-amber-600">{data.toDo}</span>
                                </div>
                                <div className="flex justify-between gap-6">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
                                    <span className="text-muted-foreground">Blocked:</span>
                                  </div>
                                  <span className="font-medium text-orange-600">{data.blocked}</span>
                                </div>
                                <div className="flex justify-between gap-6">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                                    <span className="text-muted-foreground">In Progress:</span>
                                  </div>
                                  <span className="font-medium text-blue-600">{data.inProgress}</span>
                                </div>
                                <div className="flex justify-between gap-6">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                                    <span className="text-muted-foreground">Shipped:</span>
                                  </div>
                                  <span className="font-medium text-green-600">{data.shipped}</span>
                                </div>
                                <div className="flex justify-between gap-6">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                                    <span className="text-muted-foreground">Cancelled:</span>
                                  </div>
                                  <span className="font-medium text-red-600">{data.cancelled}</span>
                                </div>
                                <div className="flex justify-between gap-6">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-purple-500"></div>
                                    <span className="text-muted-foreground">Returned:</span>
                                  </div>
                                  <span className="font-medium text-purple-600">{data.returned}</span>
                                </div>
                                <div className="pt-1.5 mt-1.5 border-t border-border flex justify-between gap-6">
                                  <span className="text-muted-foreground font-medium">Total:</span>
                                  <span className="font-semibold text-foreground">{total}</span>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="shipped" 
                      stackId="1"
                      stroke="#10b981" 
                      fill="url(#colorShipped)" 
                      strokeWidth={1.5}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="inProgress" 
                      stackId="1"
                      stroke="#3b82f6" 
                      fill="url(#colorInProgress)" 
                      strokeWidth={1.5}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="blocked" 
                      stackId="1"
                      stroke="#f97316" 
                      fill="url(#colorBlocked)" 
                      strokeWidth={1.5}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="toDo" 
                      stackId="1"
                      stroke="#f59e0b" 
                      fill="url(#colorToDo)" 
                      strokeWidth={1.5}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="returned" 
                      stackId="1"
                      stroke="#a855f7" 
                      fill="url(#colorReturned)" 
                      strokeWidth={1.5}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="cancelled" 
                      stackId="1"
                      stroke="#ef4444" 
                      fill="url(#colorCancelled)" 
                      strokeWidth={1.5}
                    />
                    <defs>
                      <linearGradient id="colorToDo" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05}/>
                      </linearGradient>
                      <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0.05}/>
                      </linearGradient>
                      <linearGradient id="colorInProgress" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                      </linearGradient>
                      <linearGradient id="colorShipped" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.05}/>
                      </linearGradient>
                      <linearGradient id="colorCancelled" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05}/>
                      </linearGradient>
                      <linearGradient id="colorReturned" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0.05}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 mb-2 text-xs text-muted-foreground">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-amber-500 rounded"></div>
                    <span>To-Do</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-orange-500 rounded"></div>
                    <span>Blocked</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span>In Progress</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span>Shipped</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Cancelled</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span>Returned</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Status Breakdown */}
            <div className="p-6 bg-card border border-border rounded-lg shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-foreground flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#568EF5]" />
                  Order Status Breakdown
                </h3>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {/* Order Status Cards */}
                <div className="flex items-center gap-2 p-3 bg-card/50 rounded-md border border-border">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-muted shadow-sm">
                    <Clock className="w-3 h-3 text-yellow-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">To-Do Orders</div>
                    <p className="text-xs text-muted-foreground">35 orders awaiting processing</p>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-amber-500 dark:bg-amber-600 text-white">
                    35
                  </Badge>
                </div>

                <div className="flex items-center gap-2 p-3 bg-card/50 rounded-md border border-border">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-muted shadow-sm">
                    <OctagonX className="w-3 h-3 text-orange-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">Blocked Orders</div>
                    <p className="text-xs text-muted-foreground">5 orders requiring attention</p>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-orange-500 dark:bg-orange-600 text-white">
                    5
                  </Badge>
                </div>

                <div className="flex items-center gap-2 p-3 bg-card/50 rounded-md border border-border">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-muted shadow-sm">
                    <PackageCheck className="w-3 h-3 text-blue-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">In Progress</div>
                    <p className="text-xs text-muted-foreground">28 orders being processed</p>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-blue-500 dark:bg-blue-600 text-white">
                    28
                  </Badge>
                </div>

                <div className="flex items-center gap-2 p-3 bg-card/50 rounded-md border border-border">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-muted shadow-sm">
                    <Truck className="w-3 h-3 text-green-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">Shipped</div>
                    <p className="text-xs text-muted-foreground">142 orders in transit</p>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-green-500 dark:bg-green-600 text-white">
                    142
                  </Badge>
                </div>

                <div className="flex items-center gap-2 p-3 bg-card/50 rounded-md border border-border">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-muted shadow-sm">
                    <XCircle className="w-3 h-3 text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">Cancelled</div>
                    <p className="text-xs text-muted-foreground">12 orders cancelled</p>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-red-500 dark:bg-red-600 text-white">
                    12
                  </Badge>
                </div>

                <div className="flex items-center gap-2 p-3 bg-card/50 rounded-md border border-border">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-muted shadow-sm">
                    <RotateCcw className="w-3 h-3 text-purple-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">Returns</div>
                    <p className="text-xs text-muted-foreground">8 pending return inspections</p>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-purple-500 dark:bg-purple-600 text-white">
                    8
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
    </AsyncDataContainer>
  );
}
