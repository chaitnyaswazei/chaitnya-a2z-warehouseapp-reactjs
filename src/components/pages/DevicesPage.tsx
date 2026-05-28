import { useState, useEffect } from 'react';
import { 
  Monitor, 
  Search, 
  Filter, 
  Plus, 
  Smartphone,
  Printer,
  Scan,
  CreditCard,
  Wifi,
  WifiOff,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Settings,
  Eye,
  Wrench,
  Activity,
  Battery,
  Signal,
  MapPin,
  Calendar,
  TrendingUp,
  BarChart3,
  Download,
  RefreshCw,
  UserCheck,
  Users
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { UserRole } from "../../App";
import { FlowDialogs } from "./components/FlowDialogs";
import { AddDeviceFlow } from "../flows/device/AddDeviceFlow";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface DeviceData {
  id: string;
  name: string;
  type: string;
  model: string;
  serial: string;
  merchant: string;
  location: string;
  status: "online" | "offline" | "maintenance" | "error";
  health: "healthy" | "warning" | "error";
  lastSeen: string;
  battery: number | null;
  signalStrength: number;
  uptime: string;
  version: string;
  temperature: number | null;
  transactions: number;
  assignedTech: string;
}

interface DevicesPageProps {
  currentRole: UserRole;
}

export function DevicesPage({ currentRole }: DevicesPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Device data - moved to top before useState
  const initialDevices = [
    {
      id: "DEV-001",
      name: "POS Terminal Alpha",
      type: "terminal",
      model: "Ingenico iSMP4",
      serial: "ISM4-2024-001",
      merchant: "TechCorp Solutions",
      location: "Store #001 - Main Counter",
      status: "online",
      health: "healthy",
      lastSeen: "2 minutes ago",
      battery: 85,
      signalStrength: 92,
      uptime: "15 days",
      version: "v2.4.1",
      temperature: 42,
      transactions: 145,
      assignedTech: "John Smith"
    },
    {
      id: "DEV-002", 
      name: "Receipt Printer B",
      type: "printer",
      model: "Epson TM-T88VI",
      serial: "TM88-2024-002",
      merchant: "Quick Mart",
      location: "Store #003 - Checkout 2",
      status: "online",
      health: "warning",
      lastSeen: "5 minutes ago",
      battery: null,
      signalStrength: 78,
      uptime: "8 days",
      version: "v1.2.3",
      temperature: 48,
      transactions: 89,
      assignedTech: "Sarah Johnson"
    },
    {
      id: "DEV-003",
      name: "Barcode Scanner C",
      type: "scanner",
      model: "Zebra DS2208",
      serial: "DS22-2024-003",
      merchant: "Retail Express",
      location: "Store #002 - Mobile Unit",
      status: "offline",
      health: "error",
      lastSeen: "2 hours ago",
      battery: 12,
      signalStrength: 0,
      uptime: "0 days",
      version: "v3.1.0",
      temperature: null,
      transactions: 0,
      assignedTech: "Mike Chen"
    },
    {
      id: "DEV-004",
      name: "Payment Terminal D",
      type: "payment",
      model: "Verifone P400",
      serial: "P400-2024-004",
      merchant: "Food Haven",
      location: "Store #004 - Drive Thru",
      status: "maintenance",
      health: "warning",
      lastSeen: "1 hour ago",
      battery: null,
      signalStrength: 88,
      uptime: "3 days",
      version: "v4.0.2",
      temperature: 39,
      transactions: 67,
      assignedTech: "Lisa Wang"
    },
    {
      id: "DEV-005",
      name: "Mobile Scanner E",
      type: "scanner",
      model: "Honeywell CT30 XP",
      serial: "CT30-2024-005",
      merchant: "Warehouse Central",
      location: "Zone A - Picking Station",
      status: "online",
      health: "healthy",
      lastSeen: "30 seconds ago",
      battery: 68,
      signalStrength: 95,
      uptime: "22 days",
      version: "v2.8.4",
      temperature: 44,
      transactions: 234,
      assignedTech: "John Smith"
    }
  ];

  // Component state
  const [activeTab, setActiveTab] = useState("all");
  const [activeFlow, setActiveFlow] = useState<string | null>(null);
  const [selectedDevice, setSelectedDevice] = useState<DeviceData | null>(null);
  const [devicesList, setDevicesList] = useState<DeviceData[]>(initialDevices as DeviceData[]);

  // Handle successful device addition
  const handleAddDeviceSuccess = (newDeviceData: Record<string, string | number | boolean>) => {
    // Generate a new device object from the form data
    const serial = String(newDeviceData.serialNumber || '');
    const newDevice: DeviceData = {
      id: `DEV-${String(devicesList.length + 1).padStart(3, '0')}`,
      name: `${newDeviceData.model} ${serial.slice(-3)}`,
      type: String(newDeviceData.deviceType),
      model: String(newDeviceData.model),
      serial: serial,
      merchant: String(newDeviceData.merchantId || "Unassigned"),
      location: String(newDeviceData.locationShelf),
      status: "online" as const,
      health: newDeviceData.condition === "new" ? "healthy" : "warning",
      lastSeen: "Just added",
      battery: newDeviceData.deviceType === "scanner" ? 100 : null,
      signalStrength: 95,
      uptime: "0 days",
      version: "v1.0.0",
      temperature: 35,
      transactions: 0,
      assignedTech: currentRole === "fulfillment-staff" ? "John Smith" : "Unassigned"
    };

    // Add the new device to the list
    setDevicesList(prevDevices => [...prevDevices, newDevice]);
    
    // Show success toast
    toast.success(`Device ${newDevice.name} added successfully!`, {
      description: `${newDevice.model} has been added to inventory and is ready for deployment.`
    });
    
    // Close the flow
    setActiveFlow(null);
  };

  const getPageTitle = () => {
    switch (currentRole) {
      case "fulfillment-staff": return "My Devices";
      case "warehouse-manager": return "Device Fleet Management";
      case "super-admin": return "System Device Control";
      default: return "Devices";
    }
  };

  const getPageDescription = () => {
    switch (currentRole) {
      case "fulfillment-staff": return "Monitor devices assigned to you and report issues";
      case "warehouse-manager": return "Oversee team device assignments and performance";
      case "super-admin": return "Comprehensive device monitoring and system configuration";
      default: return "Track and manage POS hardware devices";
    }
  };

  const getStatsForRole = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return [
          { title: "My Devices", value: 3, color: "blue" },
          { title: "Working Fine", value: 2, color: "green" },
          { title: "Need Attention", value: 1, color: "yellow" },
          { title: "My Efficiency", value: "94%", color: "purple" }
        ];
      case "warehouse-manager":
        return [
          { title: "Team Devices", value: 47, color: "blue" },
          { title: "Operational", value: 42, color: "green" },
          { title: "Issues", value: 5, color: "red" },
          { title: "Team Uptime", value: "96%", color: "purple" }
        ];
      case "super-admin":
        return [
          { title: "Total Fleet", value: 847, color: "blue" },
          { title: "Online", value: 734, color: "green" },
          { title: "Critical Issues", value: 24, color: "red" },
          { title: "System Health", value: "92%", color: "purple" }
        ];
      default:
        return [
          { title: "Total Devices", value: 847, color: "blue" },
          { title: "Online", value: 734, color: "green" },
          { title: "Offline/Issues", value: 89, color: "red" },
          { title: "Maintenance", value: 24, color: "yellow" }
        ];
    }
  };

  const getActionButtons = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return (
          <Button variant="outline" size="sm" onClick={() => setActiveFlow('monitor-devices')}>
            <Eye className="w-4 h-4 mr-2" />
            View My Devices
          </Button>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">

            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={() => setActiveFlow('add-device')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Device
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setActiveFlow('device-system-config')}>
              <Settings className="w-4 h-4 mr-2" />
              System Config
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={() => setActiveFlow('add-device')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Device
            </Button>
          </div>
        );
      default:
        return (
          <Button 
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={() => setActiveFlow('add-device')}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Device
          </Button>
        );
    }
  };

  const shouldShowDevice = (device: DeviceData) => {
    if (currentRole === "fulfillment-staff") {
      return device.assignedTech === "John Smith";
    }
    return true;
  };

  const getDeviceActions = (device: DeviceData) => {
    switch (currentRole) {
      case "fulfillment-staff":
        if (device.assignedTech !== "John Smith") {
          return (
            <Button variant="outline" size="sm" disabled>
              Not Assigned
            </Button>
          );
        }
        if (device.status === "offline" || device.health === "error") {
          return (
            <Button 
              variant="outline" 
              size="sm" 
              className="text-red-600"
              onClick={() => {
                setSelectedDevice(device);
                setActiveFlow('report-issue');
              }}
            >
              <AlertTriangle className="w-4 h-4 mr-1" />
              Report Issue
            </Button>
          );
        }
        return (
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              setSelectedDevice(device);
              setActiveFlow('monitor-devices');
            }}
          >
            <Eye className="w-4 h-4 mr-1" />
            Monitor
          </Button>
        );
      case "warehouse-manager":
        return (
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setSelectedDevice(device);
                setActiveFlow('reassign-device-flow');
              }}
            >
              <UserCheck className="w-4 h-4 mr-1" />
              Reassign
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setSelectedDevice(device);
                setActiveFlow('monitor-devices');
              }}
            >
              <Eye className="w-4 h-4 mr-1" />
              Monitor
            </Button>
          </div>
        );
      case "super-admin":
        return (
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setSelectedDevice(device);
                setActiveFlow('configure-device');
              }}
            >
              <Settings className="w-4 h-4 mr-1" />
              Configure
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setSelectedDevice(device);
                setActiveFlow('device-details');
              }}
            >
              <Eye className="w-4 h-4 mr-1" />
              Details
            </Button>
          </div>
        );
      default:
        return (
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              setSelectedDevice(device);
              setActiveFlow('device-details');
            }}
          >
            <Eye className="w-4 h-4 mr-1" />
            Details
          </Button>
        );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "offline": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "maintenance": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "error": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return <Wifi className="w-3 h-3" />;
      case "offline": return <WifiOff className="w-3 h-3" />;
      case "maintenance": return <Wrench className="w-3 h-3" />;
      case "error": return <XCircle className="w-3 h-3" />;
      default: return <Monitor className="w-3 h-3" />;
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case "healthy": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "error": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case "healthy": return <CheckCircle className="w-3 h-3" />;
      case "warning": return <AlertTriangle className="w-3 h-3" />;
      case "error": return <XCircle className="w-3 h-3" />;
      default: return <Monitor className="w-3 h-3" />;
    }
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "terminal": return Monitor;
      case "printer": return Printer;
      case "scanner": return Scan;
      case "payment": return CreditCard;
      default: return Monitor;
    }
  };

  const getBatteryColor = (battery: number | null) => {
    if (battery === null) return "text-muted-foreground";
    if (battery > 60) return "text-green-600";
    if (battery > 30) return "text-yellow-600";
    return "text-red-600";
  };

  const getSignalColor = (signal: number) => {
    if (signal > 80) return "text-green-600";
    if (signal > 50) return "text-yellow-600";
    return "text-red-600";
  };

  const filteredDevices = devicesList.filter(shouldShowDevice);
  const onlineDevices = filteredDevices.filter(d => d.status === "online");
  const offlineDevices = filteredDevices.filter(d => d.status === "offline" || d.status === "error");
  const maintenanceDevices = filteredDevices.filter(d => d.status === "maintenance");
  const stats = getStatsForRole();

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="flex-1 bg-muted/30 min-h-full w-full">
      <div className="px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 3xl:px-16 py-4 sm:py-6 lg:py-8">
        <div className="mx-auto space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10 max-w-none xl:max-w-[1400px] 2xl:max-w-[1600px] 3xl:max-w-[1800px]">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Monitor className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">{getPageTitle()}</h1>
              <p className="text-sm text-muted-foreground font-medium leading-tight">{getPageDescription()}</p>
            </div>
          </div>
          {getActionButtons()}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border border-border/60 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Monitor className={`w-5 h-5 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Device Health Overview - Only for managers and admins */}
        {currentRole !== "fulfillment-staff" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2 border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Fleet Health Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Overall Health Score</span>
                    <span className="font-medium">
                      {currentRole === "warehouse-manager" ? "96% Healthy" : "92% Healthy"}
                    </span>
                  </div>
                  <Progress 
                    value={currentRole === "warehouse-manager" ? 96 : 92} 
                    className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                  />
                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-600">
                        {currentRole === "warehouse-manager" ? "42" : "780"}
                      </div>
                      <div className="text-xs text-muted-foreground">Healthy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-yellow-600">
                        {currentRole === "warehouse-manager" ? "3" : "43"}
                      </div>
                      <div className="text-xs text-muted-foreground">Warning</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-red-600">
                        {currentRole === "warehouse-manager" ? "2" : "24"}
                      </div>
                      <div className="text-xs text-muted-foreground">Critical</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentRole === "warehouse-manager" ? (
                  <>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveFlow('assign-devices-flow')}
                    >
                      <UserCheck className="w-4 h-4 mr-2" />
                      Assign Devices
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveFlow('team-support')}
                    >
                      <Users className="w-4 h-4 mr-2" />
                      Team Support
                    </Button>

                  </>
                ) : (
                  <>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveFlow('device-system-config')}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      System Config
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveFlow('export-device-report')}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveFlow('bulk-update-devices')}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Bulk Update
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filters and Search */}
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder={
                      currentRole === "fulfillment-staff" 
                        ? "Search my assigned devices..." 
                        : "Search by device name, serial number, or merchant..."
                    } 
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setActiveFlow('device-filter')}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setActiveFlow('device-status')}
                >
                  Status
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setActiveFlow('device-type')}
                >
                  Type
                </Button>
                {currentRole !== "fulfillment-staff" && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setActiveFlow('device-health')}
                  >
                    Health
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Devices Tabs */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">
                  {currentRole === "fulfillment-staff" ? "My Devices" : "All Devices"} ({filteredDevices.length})
                </TabsTrigger>
                <TabsTrigger value="online">Online ({onlineDevices.length})</TabsTrigger>
                <TabsTrigger value="offline">Issues ({offlineDevices.length})</TabsTrigger>
                <TabsTrigger value="maintenance">Maintenance ({maintenanceDevices.length})</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="all" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {filteredDevices.map((device) => {
                    const DeviceIcon = getDeviceIcon(device.type);
                    return (
                      <div key={device.id} className="p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                              <DeviceIcon className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{device.name}</span>
                                <Badge className={`text-xs ${getStatusColor(device.status)}`}>
                                  {getStatusIcon(device.status)}
                                  <span className="ml-1 capitalize">{device.status}</span>
                                </Badge>
                                <Badge className={`text-xs ${getHealthColor(device.health)}`}>
                                  {getHealthIcon(device.health)}
                                  <span className="ml-1 capitalize">{device.health}</span>
                                </Badge>
                              </div>
                              <span className="text-sm text-muted-foreground">{device.model} • {device.serial}</span>
                              <span className="text-xs text-muted-foreground">
                                {device.merchant} • {device.location}
                                {currentRole !== "fulfillment-staff" && ` • Assigned to: ${device.assignedTech}`}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-center min-w-16">
                              <div className="text-xs text-muted-foreground mb-1">Last Seen</div>
                              <div className="text-sm font-medium text-foreground">{device.lastSeen}</div>
                            </div>
                            {device.battery !== null && (
                              <div className="text-center min-w-16">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <Battery className={`w-3 h-3 ${getBatteryColor(device.battery)}`} />
                                  <span className="text-xs text-muted-foreground">Battery</span>
                                </div>
                                <div className={`text-sm font-medium ${getBatteryColor(device.battery)}`}>
                                  {device.battery}%
                                </div>
                              </div>
                            )}
                            {currentRole !== "fulfillment-staff" && (
                              <div className="text-center min-w-16">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <Signal className={`w-3 h-3 ${getSignalColor(device.signalStrength)}`} />
                                  <span className="text-xs text-muted-foreground">Signal</span>
                                </div>
                                <div className={`text-sm font-medium ${getSignalColor(device.signalStrength)}`}>
                                  {device.signalStrength}%
                                </div>
                              </div>
                            )}
                            <div className="text-center min-w-16">
                              <div className="text-xs text-muted-foreground mb-1">Uptime</div>
                              <div className="text-sm font-medium text-foreground">{device.uptime}</div>
                            </div>
                            {getDeviceActions(device)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
              {/* Additional tab content would follow the same pattern */}
              <TabsContent value="online" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {onlineDevices.map((device) => {
                    const DeviceIcon = getDeviceIcon(device.type);
                    return (
                      <div key={device.id} className="p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                              <DeviceIcon className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground">{device.name}</span>
                              <span className="text-sm text-muted-foreground">{device.model}</span>
                              <span className="text-xs text-muted-foreground">{device.location}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-sm text-muted-foreground">
                              <span className="font-medium text-green-600">●</span> Online for {device.uptime}
                            </div>
                            {getDeviceActions(device)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
              <TabsContent value="offline" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {offlineDevices.map((device) => {
                    const DeviceIcon = getDeviceIcon(device.type);
                    return (
                      <div key={device.id} className="p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                              <DeviceIcon className="w-5 h-5 text-red-600" />
                            </div>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{device.name}</span>
                                <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 text-xs">
                                  <AlertTriangle className="w-3 h-3 mr-1" />
                                  Needs Attention
                                </Badge>
                              </div>
                              <span className="text-sm text-muted-foreground">{device.model}</span>
                              <span className="text-xs text-muted-foreground">Last seen: {device.lastSeen}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-sm text-red-600 font-medium">
                              {device.status === "offline" ? "Offline" : "Error State"}
                            </div>
                            {getDeviceActions(device)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
              <TabsContent value="maintenance" className="mt-0">
                <div className="divide-y divide-gray-200">
                  {maintenanceDevices.map((device) => {
                    const DeviceIcon = getDeviceIcon(device.type);
                    return (
                      <div key={device.id} className="p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                              <DeviceIcon className="w-5 h-5 text-yellow-600" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground">{device.name}</span>
                              <span className="text-sm text-muted-foreground">{device.model}</span>
                              <span className="text-xs text-muted-foreground">Scheduled maintenance in progress</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-sm text-yellow-600 font-medium">
                              In Maintenance
                            </div>
                            {getDeviceActions(device)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      
      {/* Flow Dialogs */}
      <FlowDialogs 
        activeFlow={activeFlow}
        setActiveFlow={setActiveFlow}
        currentRole={currentRole}
        selectedDevice={selectedDevice as any}
      />

      {/* Add Device Flow - Direct Integration */}
      <AddDeviceFlow
        open={activeFlow === 'add-device'}
        onClose={() => setActiveFlow(null)}
        onBack={() => setActiveFlow(null)}
        currentRole={currentRole}
        onSuccess={handleAddDeviceSuccess}
      />
      </div>
    </div>
    </AsyncDataContainer>
  );
}
