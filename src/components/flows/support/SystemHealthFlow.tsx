import React, { useState, useEffect } from "react";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { StatusCard } from "../../ui/status-card";
import { MetricCard } from "../../ui/metric-card";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  CheckCircle,
  Activity,
  Users,
  Clock,
  Cpu,
  HardDrive,
  Database,
  Wifi,
  Monitor,
  Shield,
  AlertTriangle,
  Globe,
  Server,
  BarChart3,
  TrendingUp,
  Gauge
} from "lucide-react";
import { UserRole } from "../../../App";

interface SystemHealthFlowProps {
  onClose: () => void;
  currentRole: UserRole;
}

interface SystemMetrics {
  overallStatus: "healthy" | "warning" | "critical";
  uptime: number;
  activeUsers: number;
  responseTime: number;
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
  networkLatency: number;
  database: {
    status: "online" | "slow" | "offline";
    connections: number;
    responseTime: number;
    queriesPerMinute: number;
    activeQueries: number;
  };
  performance: {
    systemLoad: "light" | "moderate" | "heavy";
    requestRate: number;
    errorRate: number;
  };
}

const mockSystemMetrics: SystemMetrics = {
  overallStatus: "healthy",
  uptime: 99.9,
  activeUsers: 156,
  responseTime: 12,
  cpuUsage: 45,
  memoryUsage: 74,
  storageUsage: 38,
  networkLatency: 23,
  database: {
    status: "online",
    connections: 45,
    responseTime: 12,
    queriesPerMinute: 1450,
    activeQueries: 8
  },
  performance: {
    systemLoad: "light",
    requestRate: 450,
    errorRate: 0.1
  }
};

export function SystemHealthFlow({ onClose, currentRole }: SystemHealthFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [metrics, setMetrics] = useState<SystemMetrics>(mockSystemMetrics);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Simulate potential error in a real scenario
      // setError(new Error("Failed to fetch system health data"));
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        activeUsers: Math.floor(Math.random() * 50) + 140,
        responseTime: Math.floor(Math.random() * 10) + 8,
        cpuUsage: Math.floor(Math.random() * 20) + 35,
        memoryUsage: Math.floor(Math.random() * 20) + 65,
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (isLoading || error) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Monitor className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">System Health Monitor</h2>
              <p className="text-sm text-muted-foreground">Real-time system performance and health monitoring</p>
            </div>
          </div>
        </div>
        <div className="flex-1 p-8">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={false}
            error={error ? toAppError(error) : null}
            skeletonType="grid"
            skeletonCount={8}
            emptyState={{
              icon: Monitor,
              title: "No System Data",
              description: "Unable to retrieve system health metrics",
              variant: "default" as const,
            }}
          >
            <div />
          </AsyncDataContainer>
        </div>
      </div>
    );
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatusCard
          title="Overall Status"
          value="Healthy"
          icon={CheckCircle}
          status="healthy"
        />
        <StatusCard
          title="Uptime"
          value={`${metrics.uptime}%`}
          icon={Activity}
          status="healthy"
        />
        <StatusCard
          title="Active Users"
          value={metrics.activeUsers}
          icon={Users}
          status="info"
        />
        <StatusCard
          title="Response Time"
          value={`${metrics.responseTime}ms`}
          icon={Clock}
          status="healthy"
        />
      </div>

      {/* System Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="CPU Usage"
          value={metrics.cpuUsage}
          icon={Cpu}
          status={metrics.cpuUsage > 80 ? "critical" : metrics.cpuUsage > 60 ? "warning" : "healthy"}
          subtitle="65°C"
        />
        <MetricCard
          title="Memory"
          value={metrics.memoryUsage}
          icon={HardDrive}
          status={metrics.memoryUsage > 85 ? "critical" : metrics.memoryUsage > 70 ? "warning" : "healthy"}
          subtitle="32GB"
        />
        <MetricCard
          title="Storage"
          value={metrics.storageUsage}
          icon={Database}
          status={metrics.storageUsage > 90 ? "critical" : metrics.storageUsage > 75 ? "warning" : "healthy"}
          subtitle="2.4TB free"
        />
        <MetricCard
          title="Network"
          value={metrics.networkLatency}
          unit="ms"
          maxValue={100}
          icon={Wifi}
          status={metrics.networkLatency > 50 ? "warning" : "healthy"}
          subtitle="12ms"
        />
      </div>
    </div>
  );

  const renderServices = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { name: "API Gateway", status: "healthy", uptime: "99.9%", responseTime: "12ms" },
          { name: "Database", status: "healthy", uptime: "99.8%", responseTime: "8ms" },
          { name: "Cache", status: "healthy", uptime: "100%", responseTime: "2ms" },
          { name: "File Storage", status: "warning", uptime: "98.5%", responseTime: "45ms" },
          { name: "Authentication", status: "healthy", uptime: "99.9%", responseTime: "15ms" },
          { name: "Notification", status: "healthy", uptime: "99.7%", responseTime: "18ms" }
        ].map((service) => (
          <Card key={service.name} className="border border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-foreground">{service.name}</h4>
                <Badge className={
                  service.status === "healthy" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                  service.status === "warning" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                  "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
                }>
                  {service.status}
                </Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Uptime:</span>
                  <span className="font-medium">{service.uptime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response:</span>
                  <span className="font-medium">{service.responseTime}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              Security Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { item: "SSL Certificates", status: "Valid", expires: "Dec 2024" },
              { item: "Firewall", status: "Active", rules: "247 rules" },
              { item: "Access Control", status: "Enabled", users: "156 users" },
              { item: "Data Encryption", status: "Active", type: "AES-256" }
            ].map((security) => (
              <div key={security.item} className="flex items-center justify-between">
                <div>
                  <span className="font-medium text-foreground">{security.item}</span>
                  <p className="text-sm text-muted-foreground">
                    {security.expires && `Expires: ${security.expires}`}
                    {security.rules && security.rules}
                    {security.users && security.users}
                    {security.type && `Type: ${security.type}`}
                  </p>
                </div>
                <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                  {security.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Recent Security Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { event: "Failed login attempt blocked", time: "2 min ago", severity: "low" },
              { event: "SSL certificate renewed", time: "1 hour ago", severity: "info" },
              { event: "Firewall rule updated", time: "3 hours ago", severity: "info" },
              { event: "User permissions modified", time: "1 day ago", severity: "low" }
            ].map((event, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  event.severity === "high" ? "bg-transparent dark:bg-red-950/200" :
                  event.severity === "medium" ? "bg-transparent dark:bg-yellow-950/200" :
                  "bg-transparent dark:bg-green-950/200"
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{event.event}</p>
                  <p className="text-xs text-muted-foreground">{event.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAlerts = () => (
    <div className="space-y-6">
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-600" />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          {[
            {
              id: 1,
              title: "High Memory Usage on Server 2",
              description: "Memory usage has exceeded 85% threshold",
              severity: "warning",
              time: "5 minutes ago",
              status: "active"
            },
            {
              id: 2,
              title: "Disk Space Low on Storage Node 3",
              description: "Available disk space is below 10%",
              severity: "critical",
              time: "15 minutes ago",
              status: "investigating"
            },
            {
              id: 3,
              title: "Network Latency Spike",
              description: "Average response time increased by 25%",
              severity: "warning",
              time: "1 hour ago",
              status: "resolved"
            }
          ].map((alert) => (
            <div key={alert.id} className="flex items-start gap-4 p-4 border border-border rounded-lg mb-3">
              <div className={`w-3 h-3 rounded-full mt-1 ${
                alert.severity === "critical" ? "bg-transparent dark:bg-red-950/200" :
                alert.severity === "warning" ? "bg-transparent dark:bg-yellow-950/200" :
                "bg-transparent dark:bg-green-950/200"
              }`} />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-foreground">{alert.title}</h4>
                  <Badge variant="outline" className={
                    alert.status === "active" ? "border-red-200 dark:border-red-800 text-red-800 dark:text-red-400" :
                    alert.status === "investigating" ? "border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400" :
                    "border-green-200 dark:border-green-800 text-green-800 dark:text-green-400"
                  }>
                    {alert.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{alert.description}</p>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Main Header */}
      <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Monitor className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">System Health Monitor</h2>
            <p className="text-sm text-muted-foreground">Real-time system performance and health monitoring</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-transparent dark:bg-green-950/200 rounded-full animate-pulse" />
              <span className="text-muted-foreground">Live monitoring active</span>
            </div>
            <span className="text-muted-foreground">Last updated: 08:45:16</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-6 pt-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">System Overview</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  {renderOverview()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="services" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  {renderServices()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="security" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  {renderSecurity()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="alerts" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  {renderAlerts()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Database Performance and Performance Metrics Sections */}
      <div className="flex-shrink-0 border-t">
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Database Performance */}
            <Card className="border border-border">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-600" />
                  Database Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">Online</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Connections</span>
                  <span className="font-medium text-foreground">{metrics.database.connections}/100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Query Response Time</span>
                  <span className="font-medium text-foreground">{metrics.database.responseTime}ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Queries Today</span>
                  <span className="font-medium text-foreground">{metrics.database.queriesPerMinute.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Queries</span>
                  <span className="font-medium text-foreground">{metrics.database.activeQueries}</span>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card className="border border-border">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">System Load</span>
                  <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 capitalize">
                    {metrics.performance.systemLoad}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Request Rate</span>
                  <span className="font-medium text-foreground">{metrics.performance.requestRate}/min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Error Rate</span>
                  <span className="font-medium text-foreground">{metrics.performance.errorRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-transparent dark:bg-green-950/200 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${100 - metrics.performance.errorRate * 10}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
