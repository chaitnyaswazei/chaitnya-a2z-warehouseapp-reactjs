import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Package,
  Activity,
  Clock,
  Target,
  MapPin,
  Zap,
  DollarSign,
  Calendar,
  Eye,
  AlertCircle,
  ArrowUp,
  Minus,
  RotateCcw,
  FileText,
  Warehouse,
  Archive,
  Gauge
} from "lucide-react";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface MonitorInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface InventoryZone {
  id: string;
  name: string;
  totalItems: number;
  utilized: number;
  capacity: number;
  efficiency: number;
  criticalItems: number;
}

interface StockAlert {
  id: string;
  item: string;
  sku: string;
  type: 'low-stock' | 'out-of-stock' | 'overstock' | 'expiry' | 'location-mismatch' | 'quality-issue';
  severity: 'critical' | 'high' | 'medium' | 'low';
  location: string;
  currentStock: number;
  threshold: number;
  lastUpdated: string;
  estimatedDaysLeft?: number;
  expiryDate?: string;
  reason?: string;
}

export function MonitorInventoryFlow({ onBack, onClose, currentRole }: MonitorInventoryFlowProps) {
  const [selectedMetric, setSelectedMetric] = useState("overview");
  const [isLoading, setIsLoading] = useState(false);

  const overallMetrics = {
    totalItems: 15847,
    totalValue: 2847593,
    stockAccuracy: 96.8,
    turnoverRate: 4.2,
    fillRate: 98.5,
    avgDaysOnHand: 45,
    activeAlerts: 23,
    criticalAlerts: 5,
    zonesOnline: 12,
    lastSyncTime: "2 minutes ago",
    dailyMovements: 1247,
    weeklyAccuracy: 97.2,
    monthlyTurnover: 4.1,
    seasonalTrend: "increasing"
  };

  const zones: InventoryZone[] = [
    {
      id: 'zone-a',
      name: 'Zone A - Electronics',
      totalItems: 4250,
      utilized: 3890,
      capacity: 4500,
      efficiency: 94.2,
      criticalItems: 12
    },
    {
      id: 'zone-b', 
      name: 'Zone B - Peripherals',
      totalItems: 3680,
      utilized: 3420,
      capacity: 4000,
      efficiency: 91.8,
      criticalItems: 8
    },
    {
      id: 'zone-c',
      name: 'Zone C - Accessories',
      totalItems: 2890,
      utilized: 2650,
      capacity: 3200,
      efficiency: 90.3,
      criticalItems: 3
    },
    {
      id: 'zone-d',
      name: 'Zone D - Cables & Parts',
      totalItems: 5027,
      utilized: 4687,
      capacity: 5500,
      efficiency: 91.5,
      criticalItems: 0
    }
  ];

  const stockAlerts: StockAlert[] = [
    {
      id: '1',
      item: 'POS Terminal Pro Max',
      sku: 'PT-PRO-MAX-001',
      type: 'out-of-stock',
      severity: 'critical',
      location: 'Zone A, Shelf B-15',
      currentStock: 0,
      threshold: 10,
      lastUpdated: '5 minutes ago',
      estimatedDaysLeft: 0,
      reason: 'Higher than expected demand from merchant onboarding'
    },
    {
      id: '2',
      item: 'Thermal Receipt Printer',
      sku: 'TRP-80MM-BT',
      type: 'low-stock',
      severity: 'high',
      location: 'Zone A, Shelf C-08',
      currentStock: 3,
      threshold: 15,
      lastUpdated: '12 minutes ago',
      estimatedDaysLeft: 2,
      reason: 'Weekly replenishment delayed due to supplier issues'
    },
    {
      id: '3',
      item: 'Cash Drawer Standard',
      sku: 'CD-STD-16',
      type: 'low-stock',
      severity: 'high',
      location: 'Zone B, Shelf A-22',
      currentStock: 8,
      threshold: 20,
      lastUpdated: '18 minutes ago',
      estimatedDaysLeft: 4
    },
    {
      id: '4',
      item: 'Barcode Scanner Wireless',
      sku: 'BS-WL-2D-001',
      type: 'expiry',
      severity: 'medium',
      location: 'Zone C, Shelf D-05',
      currentStock: 45,
      threshold: 25,
      lastUpdated: '1 hour ago',
      expiryDate: '2025-02-15',
      estimatedDaysLeft: 14,
      reason: 'Product approaching end-of-life, manufacturer discontinuing'
    },
    {
      id: '5',
      item: 'Payment Terminal Compact',
      sku: 'PT-COMP-V2',
      type: 'location-mismatch',
      severity: 'medium',
      location: 'Zone A, Shelf E-12',
      currentStock: 28,
      threshold: 30,
      lastUpdated: '45 minutes ago',
      reason: 'Items found in wrong location during cycle count'
    },
    {
      id: '6',
      item: 'Ethernet Cable Cat6',
      sku: 'ETH-CAT6-5M',
      type: 'overstock',
      severity: 'low',
      location: 'Zone D, Shelf F-18',
      currentStock: 280,
      threshold: 150,
      lastUpdated: '2 hours ago',
      reason: 'Bulk purchase discount resulted in excess inventory'
    }
  ];

  const topMovingItems = [
    { name: 'POS Terminal Standard', movement: 156, trend: 'up', change: '+23%' },
    { name: 'Receipt Printer 58mm', movement: 134, trend: 'up', change: '+18%' },
    { name: 'Payment Terminal', movement: 98, trend: 'down', change: '-12%' },
    { name: 'Barcode Scanner 1D', movement: 87, trend: 'up', change: '+7%' },
    { name: 'Cash Drawer Large', movement: 76, trend: 'stable', change: '0%' }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500 text-red-700 bg-transparent dark:bg-red-950/20';
      case 'high': return 'border-orange-500 text-orange-700 bg-transparent dark:bg-orange-950/20';
      case 'medium': return 'border-yellow-500 text-yellow-700 bg-transparent dark:bg-yellow-950/20';
      case 'low': return 'border-blue-500 text-blue-700 bg-transparent dark:bg-blue-950/20';
      default: return 'border-gray-500 text-muted-foreground bg-muted';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'out-of-stock': return <AlertCircle className="w-4 h-4" />;
      case 'low-stock': return <AlertTriangle className="w-4 h-4" />;
      case 'overstock': return <Archive className="w-4 h-4" />;
      case 'expiry': return <Calendar className="w-4 h-4" />;
      case 'location-mismatch': return <MapPin className="w-4 h-4" />;
      case 'quality-issue': return <Eye className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-green-600" />;
      case 'down': return <TrendingDown className="w-3 h-3 text-red-600" />;
      case 'stable': return <Minus className="w-3 h-3 text-muted-foreground" />;
      default: return <Minus className="w-3 h-3 text-muted-foreground" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={selectedMetric} onValueChange={setSelectedMetric} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-6 pt-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="alerts">
                Alerts
                {overallMetrics.activeAlerts > 0 && (
                  <Badge className="ml-2 bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 text-xs">
                    {overallMetrics.activeAlerts}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <ScrollArea className="h-[600px]">
                <div className="p-6">
                  <TabsContent value="overview" className="mt-0 space-y-6">
                  {/* Key Performance Indicators */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Items</p>
                            <p className="text-2xl font-bold text-foreground">
                              {overallMetrics.totalItems.toLocaleString()}
                            </p>
                            <p className="text-xs text-green-600 flex items-center mt-1">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              +247 this week
                            </p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-blue-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                            <p className="text-2xl font-bold text-foreground">
                              ${(overallMetrics.totalValue / 1000000).toFixed(1)}M
                            </p>
                            <p className="text-xs text-green-600 flex items-center mt-1">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              +5.2% vs last month
                            </p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-green-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Stock Accuracy</p>
                            <p className="text-2xl font-bold text-foreground">
                              {overallMetrics.stockAccuracy}%
                            </p>
                            <p className="text-xs text-green-600 flex items-center mt-1">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              +0.4% this week
                            </p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                            <Target className="w-5 h-5 text-purple-600" />
                          </div>
                        </div>
                        <Progress value={overallMetrics.stockAccuracy} className="mt-2 h-2" />
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Daily Movements</p>
                            <p className="text-2xl font-bold text-foreground">
                              {overallMetrics.dailyMovements.toLocaleString()}
                            </p>
                            <p className="text-xs text-blue-600 flex items-center mt-1">
                              <Activity className="w-3 h-3 mr-1" />
                              156 in last hour
                            </p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                            <RotateCcw className="w-5 h-5 text-orange-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Zone Distribution */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Warehouse className="w-5 h-5" />
                        Zone Distribution & Efficiency
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {zones.map((zone) => (
                          <div key={zone.id} className="p-4 bg-muted rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <h4 className="font-medium text-foreground">{zone.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {zone.totalItems.toLocaleString()} items
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium text-foreground">
                                  {zone.efficiency}% Efficient
                                </p>
                                {zone.criticalItems > 0 && (
                                  <Badge className="text-xs mt-1 bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                                    {zone.criticalItems} Critical
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Utilization</span>
                                <span>{Math.round((zone.utilized / zone.capacity) * 100)}%</span>
                              </div>
                              <Progress 
                                value={(zone.utilized / zone.capacity) * 100} 
                                className="h-2"
                              />
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{zone.utilized.toLocaleString()} used</span>
                                <span>{zone.capacity.toLocaleString()} capacity</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>



                  {/* Top Moving Items */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="w-5 h-5" />
                        Top Moving Items (Last 7 Days)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {topMovingItems.map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                                <span className="text-sm font-medium text-blue-600">
                                  #{index + 1}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-foreground">{item.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {item.movement} movements
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {getTrendIcon(item.trend)}
                              <span className={`text-sm font-medium ${
                                item.trend === 'up' ? 'text-green-600' :
                                item.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'
                              }`}>
                                {item.change}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="alerts" className="mt-0 space-y-6">
                  {/* Alert Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="border border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-red-700">Critical</p>
                            <p className="text-2xl font-bold text-red-900">
                              {stockAlerts.filter(a => a.severity === 'critical').length}
                            </p>
                          </div>
                          <AlertCircle className="w-8 h-8 text-red-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-orange-700">High Priority</p>
                            <p className="text-2xl font-bold text-orange-900">
                              {stockAlerts.filter(a => a.severity === 'high').length}
                            </p>
                          </div>
                          <AlertTriangle className="w-8 h-8 text-orange-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-yellow-700">Medium</p>
                            <p className="text-2xl font-bold text-yellow-900">
                              {stockAlerts.filter(a => a.severity === 'medium').length}
                            </p>
                          </div>
                          <Eye className="w-8 h-8 text-yellow-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-blue-700">Low Priority</p>
                            <p className="text-2xl font-bold text-blue-900">
                              {stockAlerts.filter(a => a.severity === 'low').length}
                            </p>
                          </div>
                          <FileText className="w-8 h-8 text-blue-600" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Detailed Alerts */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        Active Inventory Alerts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={stockAlerts.length === 0}
                        error={null}
                        skeletonType="list"
                        skeletonCount={3}
                        emptyState={{
                          icon: CheckCircle,
                          title: 'No Active Alerts',
                          description: 'All inventory items are within normal stock levels.',
                          variant: 'default' as const,
                        }}
                      >
                        <div className="space-y-4">
                          {stockAlerts.map((alert) => (
                            <div
                              key={alert.id}
                              className={`p-4 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start gap-3">
                                  <div className="mt-1">
                                    {getAlertIcon(alert.type)}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                      <h4 className="font-medium text-foreground">{alert.item}</h4>
                                      <Badge variant="outline" className="text-xs">
                                        {alert.sku}
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-2">
                                      {alert.type.split('-').map(word =>
                                        word.charAt(0).toUpperCase() + word.slice(1)
                                      ).join(' ')} at {alert.location}
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                      <div>
                                        <span className="font-medium">Current Stock:</span>
                                        <p className={`${alert.currentStock <= alert.threshold ? 'text-red-600' : 'text-muted-foreground'}`}>
                                          {alert.currentStock} units
                                        </p>
                                      </div>
                                      {alert.threshold && (
                                        <div>
                                          <span className="font-medium">Threshold:</span>
                                          <p className="text-muted-foreground">{alert.threshold} units</p>
                                        </div>
                                      )}
                                      {alert.estimatedDaysLeft !== undefined && (
                                        <div>
                                          <span className="font-medium">Est. Days Left:</span>
                                          <p className={`${alert.estimatedDaysLeft <= 3 ? 'text-red-600' : 'text-muted-foreground'}`}>
                                            {alert.estimatedDaysLeft} days
                                          </p>
                                        </div>
                                      )}
                                    </div>

                                    {alert.expiryDate && (
                                      <div className="mt-2 text-sm">
                                        <span className="font-medium">Expiry Date:</span>
                                        <span className="ml-2 text-red-600">{alert.expiryDate}</span>
                                      </div>
                                    )}

                                    {alert.reason && (
                                      <div className="mt-2 p-2 bg-white/50 rounded text-sm">
                                        <span className="font-medium">Reason:</span>
                                        <p className="text-muted-foreground mt-1">{alert.reason}</p>
                                      </div>
                                    )}

                                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                                      <span>Last updated: {alert.lastUpdated}</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                  <Badge className={getSeverityColor(alert.severity)}>
                                    {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </AsyncDataContainer>
                    </CardContent>
                  </Card>
                </TabsContent>
                </div>
              </ScrollArea>
            </ScrollArea>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
