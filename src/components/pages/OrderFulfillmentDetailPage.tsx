import React, { useState, useEffect } from "react";
import { ArrowLeft, ShoppingCart, Package, CheckCircle, XCircle, Clock, TrendingUp, AlertTriangle, MapPin, Calendar, Users, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { UserRole } from "../../App";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { AsyncDataContainer } from "../ui/async-data-container";

interface OrderFulfillmentDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

export function OrderFulfillmentDetailPage({ currentRole, onBack }: OrderFulfillmentDetailPageProps) {
  // Fulfillment rate trend data
  const fulfillmentTrendData = [
    { date: 'Sep 24', rate: 94.2, target: 98 },
    { date: 'Sep 25', rate: 95.1, target: 98 },
    { date: 'Sep 26', rate: 96.3, target: 98 },
    { date: 'Sep 27', rate: 95.8, target: 98 },
    { date: 'Sep 28', rate: 96.5, target: 98 },
    { date: 'Sep 29', rate: 97.2, target: 98 },
    { date: 'Sep 30', rate: 96.8, target: 98 },
  ];

  // Order status breakdown
  const orderStatusData = [
    { status: 'Fulfilled', count: 1243, percentage: 96.8 },
    { status: 'In Progress', count: 28, percentage: 2.2 },
    { status: 'Failed', count: 13, percentage: 1.0 },
  ];

  // Recent failed orders
  const failedOrders = [
    { id: 'ORD-5621', merchant: 'Quick Mart Express', reason: 'Stock unavailable', time: '2 hrs ago', location: 'Zone A' },
    { id: 'ORD-5598', merchant: 'Tech Solutions Inc', reason: 'Payment verification failed', time: '4 hrs ago', location: 'Zone B' },
    { id: 'ORD-5547', merchant: 'Retail Hub Co', reason: 'Address incomplete', time: '5 hrs ago', location: 'Zone C' },
    { id: 'ORD-5523', merchant: 'Digital Store', reason: 'Delivery slot unavailable', time: '6 hrs ago', location: 'Zone A' },
  ];

  // Fulfillment by warehouse zone
  const zonePerformance = [
    { zone: 'Zone A', fulfilled: 342, failed: 4, rate: 98.8 },
    { zone: 'Zone B', fulfilled: 298, failed: 3, rate: 99.0 },
    { zone: 'Zone C', fulfilled: 256, failed: 2, rate: 99.2 },
    { zone: 'Zone D', fulfilled: 347, failed: 4, rate: 98.9 },
  ];

  // Time-based performance
  const timeSlotData = [
    { slot: '12 AM - 6 AM', orders: 45, fulfilled: 44, rate: 97.8 },
    { slot: '6 AM - 12 PM', orders: 387, fulfilled: 375, rate: 96.9 },
    { slot: '12 PM - 6 PM', orders: 512, fulfilled: 498, rate: 97.3 },
    { slot: '6 PM - 12 AM', orders: 340, fulfilled: 326, rate: 95.9 },
  ];

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="h-full bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border/60">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="hover:bg-muted"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <h1 className="flex items-center gap-2 text-foreground">
                  <ShoppingCart className="w-5 h-5 text-green-600" />
                  Order Fulfillment Performance
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Detailed analytics for order fulfillment across all warehouses
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 overflow-auto" style={{ height: 'calc(100vh - 89px)' }}>
        <div className="max-w-[1600px] mx-auto space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold text-foreground mt-1">1,284</p>
                  </div>
                  <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Successfully Fulfilled</p>
                    <p className="text-2xl font-bold text-foreground mt-1">1,243</p>
                  </div>
                  <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">In Progress</p>
                    <p className="text-2xl font-bold text-foreground mt-1">28</p>
                  </div>
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Failed Orders</p>
                    <p className="text-2xl font-bold text-foreground mt-1">13</p>
                  </div>
                  <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fulfillment Trend Chart */}
          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Fulfillment Rate Trend (Last 7 Days)
              </CardTitle>
              <CardDescription>
                Daily order fulfillment performance vs target
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={fulfillmentTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                    domain={[90, 100]}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    stroke="#10b981"
                    fill="#d1fae5"
                    strokeWidth={2}
                    name="Fulfillment Rate (%)"
                  />
                  <Area
                    type="monotone"
                    dataKey="target"
                    stroke="#747ED1"
                    fill="transparent"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Target (%)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Time Slot Performance */}
          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Performance by Time Slot
              </CardTitle>
              <CardDescription>
                Order fulfillment rates across different times of day
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={timeSlotData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="slot" 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="orders" fill="#747ED1" name="Total Orders" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="fulfilled" fill="#10b981" name="Fulfilled" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent Failed Orders */}
          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                Recent Failed Orders
              </CardTitle>
              <CardDescription>
                Orders that failed to fulfill in the last 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Merchant</TableHead>
                    <TableHead>Failure Reason</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {failedOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <span className="font-medium text-foreground">{order.id}</span>
                      </TableCell>
                      <TableCell>{order.merchant}</TableCell>
                      <TableCell>
                        <span className="text-red-600">{order.reason}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-muted">
                          {order.location}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{order.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
