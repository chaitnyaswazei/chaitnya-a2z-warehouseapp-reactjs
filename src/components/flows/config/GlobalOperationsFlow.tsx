import React, { useState, useCallback, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  X, 
  Monitor, 
  Globe, 
  MapPin, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Package, 
  Activity, 
  Clock, 
  Target, 
  BarChart3, 
  RefreshCw, 
  Download, 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  Settings, 
  Search, 
  Filter, 
  ArrowRight,
  Zap,
  Database,
  Wifi,
  Server,
  Shield,
  Truck,
  DollarSign,
  Calendar,
  Layers,
  Network,
  LineChart,
  PieChart,
  Bell,
  MessageSquare,
  Phone,
  Mail,
  ExternalLink,
  Copy,
  Share2,
  FileText,
  Upload,
  Loader2,
  ChevronDown,
  ChevronUp,
  MoreHorizontal,
  Navigation,
  Gauge,
  Crosshair,
  Radio,
  Satellite,
  Building,
  Factory,
  Map as MapIcon,
  Workflow,
  GitBranch,
  Plus
} from "lucide-react";
import { UserRole } from "../../../App";

interface GlobalOperationsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface LocationData {
  id: string;
  name: string;
  region: string;
  country: string;
  coordinates: { lat: number; lng: number };
  status: "operational" | "maintenance" | "offline" | "critical";
  type: "primary" | "secondary" | "distribution" | "fulfillment";
  capacity: {
    total: number;
    current: number;
    utilization: number;
  };
  metrics: {
    dailyOrders: number;
    efficiency: number;
    staffCount: number;
    activeStaff: number;
    avgProcessingTime: number;
    slaCompliance: number;
    merchantSatisfaction: number;
    costPerOrder: number;
    uptime: number;
    errorRate: number;
  };
  performance: {
    ordersTarget: number;
    ordersActual: number;
    efficiencyTarget: number;
    efficiencyActual: number;
    slaTarget: number;
    slaActual: number;
  };
  alerts: Array<{
    id: string;
    type: "critical" | "warning" | "info";
    title: string;
    description: string;
    timestamp: string;
  }>;
  trends: {
    orders: { period: string; value: number; change: number }[];
    efficiency: { period: string; value: number; change: number }[];
    sla: { period: string; value: number; change: number }[];
  };
  systemHealth: {
    database: number;
    network: number;
    servers: number;
    security: number;
  };
  lastUpdated: string;
  manager: {
    name: string;
    email: string;
    phone: string;
    timezone: string;
  };
}

const mockLocationData: LocationData[] = [
  {
    id: "WH001",
    name: "San Francisco Main",
    region: "West Coast",
    country: "United States",
    coordinates: { lat: 37.7749, lng: -122.4194 },
    status: "operational",
    type: "primary",
    capacity: { total: 50000, current: 42000, utilization: 84 },
    metrics: {
      dailyOrders: 1284,
      efficiency: 94.2,
      staffCount: 45,
      activeStaff: 38,
      avgProcessingTime: 3.2,
      slaCompliance: 98.1,
      merchantSatisfaction: 4.7,
      costPerOrder: 12.50,
      uptime: 99.2,
      errorRate: 0.8
    },
    performance: {
      ordersTarget: 1200,
      ordersActual: 1284,
      efficiencyTarget: 92,
      efficiencyActual: 94.2,
      slaTarget: 95,
      slaActual: 98.1
    },
    alerts: [
      {
        id: "AL001",
        type: "warning",
        title: "High Capacity Utilization",
        description: "Warehouse capacity at 84%, approaching threshold",
        timestamp: "2024-01-15T14:30:00Z"
      },
      {
        id: "AL002",
        type: "info",
        title: "Maintenance Scheduled",
        description: "Routine maintenance scheduled for Sunday 2AM-6AM",
        timestamp: "2024-01-15T10:00:00Z"
      }
    ],
    trends: {
      orders: [
        { period: "Mon", value: 1150, change: 5.2 },
        { period: "Tue", value: 1230, change: 7.0 },
        { period: "Wed", value: 1284, change: 4.4 }
      ],
      efficiency: [
        { period: "Mon", value: 92.1, change: 1.2 },
        { period: "Tue", value: 93.5, change: 1.5 },
        { period: "Wed", value: 94.2, change: 0.7 }
      ],
      sla: [
        { period: "Mon", value: 96.8, change: -1.1 },
        { period: "Tue", value: 97.5, change: 0.7 },
        { period: "Wed", value: 98.1, change: 0.6 }
      ]
    },
    systemHealth: {
      database: 98,
      network: 99,
      servers: 97,
      security: 100
    },
    lastUpdated: "2024-01-15T14:30:00Z",
    manager: {
      name: "Sarah Chen",
      email: "sarah.chen@warehouse.com",
      phone: "+1-555-0123",
      timezone: "PST"
    }
  },
  {
    id: "WH002",
    name: "New York Central",
    region: "East Coast",
    country: "United States",
    coordinates: { lat: 40.7128, lng: -74.0060 },
    status: "operational",
    type: "primary",
    capacity: { total: 55000, current: 48000, utilization: 87 },
    metrics: {
      dailyOrders: 1456,
      efficiency: 91.8,
      staffCount: 52,
      activeStaff: 47,
      avgProcessingTime: 3.8,
      slaCompliance: 96.4,
      merchantSatisfaction: 4.5,
      costPerOrder: 13.20,
      uptime: 98.7,
      errorRate: 1.2
    },
    performance: {
      ordersTarget: 1400,
      ordersActual: 1456,
      efficiencyTarget: 90,
      efficiencyActual: 91.8,
      slaTarget: 95,
      slaActual: 96.4
    },
    alerts: [
      {
        id: "AL003",
        type: "critical",
        title: "Database Performance Issue",
        description: "Query response times elevated, performance impact detected",
        timestamp: "2024-01-15T13:45:00Z"
      },
      {
        id: "AL004",
        type: "warning",
        title: "Staff Shortage Alert",
        description: "Current staffing below optimal levels for peak hours",
        timestamp: "2024-01-15T12:30:00Z"
      }
    ],
    trends: {
      orders: [
        { period: "Mon", value: 1380, change: 3.2 },
        { period: "Tue", value: 1420, change: 2.9 },
        { period: "Wed", value: 1456, change: 2.5 }
      ],
      efficiency: [
        { period: "Mon", value: 89.5, change: -1.2 },
        { period: "Tue", value: 90.8, change: 1.5 },
        { period: "Wed", value: 91.8, change: 1.1 }
      ],
      sla: [
        { period: "Mon", value: 94.2, change: -2.1 },
        { period: "Tue", value: 95.8, change: 1.7 },
        { period: "Wed", value: 96.4, change: 0.6 }
      ]
    },
    systemHealth: {
      database: 85,
      network: 97,
      servers: 94,
      security: 99
    },
    lastUpdated: "2024-01-15T14:28:00Z",
    manager: {
      name: "Michael Rodriguez",
      email: "michael.rodriguez@warehouse.com",
      phone: "+1-555-0456",
      timezone: "EST"
    }
  },
  {
    id: "WH003", 
    name: "Chicago Midwest",
    region: "Central",
    country: "United States",
    coordinates: { lat: 41.8781, lng: -87.6298 },
    status: "maintenance",
    type: "secondary",
    capacity: { total: 40000, current: 25000, utilization: 63 },
    metrics: {
      dailyOrders: 892,
      efficiency: 87.3,
      staffCount: 38,
      activeStaff: 28,
      avgProcessingTime: 4.1,
      slaCompliance: 94.7,
      merchantSatisfaction: 4.3,
      costPerOrder: 14.80,
      uptime: 95.2,
      errorRate: 2.1
    },
    performance: {
      ordersTarget: 1000,
      ordersActual: 892,
      efficiencyTarget: 90,
      efficiencyActual: 87.3,
      slaTarget: 95,
      slaActual: 94.7
    },
    alerts: [
      {
        id: "AL005",
        type: "warning",
        title: "Scheduled Maintenance in Progress",
        description: "Equipment maintenance affecting operations, reduced capacity",
        timestamp: "2024-01-15T08:00:00Z"
      }
    ],
    trends: {
      orders: [
        { period: "Mon", value: 950, change: -2.1 },
        { period: "Tue", value: 920, change: -3.2 },
        { period: "Wed", value: 892, change: -3.0 }
      ],
      efficiency: [
        { period: "Mon", value: 89.1, change: -0.8 },
        { period: "Tue", value: 88.2, change: -1.0 },
        { period: "Wed", value: 87.3, change: -1.0 }
      ],
      sla: [
        { period: "Mon", value: 96.1, change: -1.5 },
        { period: "Tue", value: 95.4, change: -0.7 },
        { period: "Wed", value: 94.7, change: -0.7 }
      ]
    },
    systemHealth: {
      database: 92,
      network: 95,
      servers: 88,
      security: 98
    },
    lastUpdated: "2024-01-15T14:25:00Z",
    manager: {
      name: "Jennifer Kim",
      email: "jennifer.kim@warehouse.com",
      phone: "+1-555-0789",
      timezone: "CST"
    }
  },
  {
    id: "WH004",
    name: "Dallas South",
    region: "South",
    country: "United States", 
    coordinates: { lat: 32.7767, lng: -96.7970 },
    status: "operational",
    type: "fulfillment",
    capacity: { total: 35000, current: 31000, utilization: 89 },
    metrics: {
      dailyOrders: 967,
      efficiency: 92.6,
      staffCount: 41,
      activeStaff: 39,
      avgProcessingTime: 3.5,
      slaCompliance: 97.2,
      merchantSatisfaction: 4.6,
      costPerOrder: 11.90,
      uptime: 99.5,
      errorRate: 0.5
    },
    performance: {
      ordersTarget: 900,
      ordersActual: 967,
      efficiencyTarget: 91,
      efficiencyActual: 92.6,
      slaTarget: 95,
      slaActual: 97.2
    },
    alerts: [
      {
        id: "AL006",
        type: "info",
        title: "Capacity Optimization Available",
        description: "AI suggests layout optimization for 5% efficiency gain",
        timestamp: "2024-01-15T11:15:00Z"
      }
    ],
    trends: {
      orders: [
        { period: "Mon", value: 920, change: 2.8 },
        { period: "Tue", value: 945, change: 2.7 },
        { period: "Wed", value: 967, change: 2.3 }
      ],
      efficiency: [
        { period: "Mon", value: 91.2, change: 1.5 },
        { period: "Tue", value: 91.9, change: 0.8 },
        { period: "Wed", value: 92.6, change: 0.8 }
      ],
      sla: [
        { period: "Mon", value: 96.1, change: 0.9 },
        { period: "Tue", value: 96.7, change: 0.6 },
        { period: "Wed", value: 97.2, change: 0.5 }
      ]
    },
    systemHealth: {
      database: 99,
      network: 98,
      servers: 99,
      security: 100
    },
    lastUpdated: "2024-01-15T14:32:00Z",
    manager: {
      name: "David Thompson",
      email: "david.thompson@warehouse.com",
      phone: "+1-555-0321",
      timezone: "CST"
    }
  },
  {
    id: "WH005",
    name: "Seattle Northwest",
    region: "West Coast",
    country: "United States",
    coordinates: { lat: 47.6062, lng: -122.3321 },
    status: "operational",
    type: "distribution",
    capacity: { total: 30000, current: 22000, utilization: 73 },
    metrics: {
      dailyOrders: 743,
      efficiency: 96.1,
      staffCount: 35,
      activeStaff: 32,
      avgProcessingTime: 2.9,
      slaCompliance: 99.3,
      merchantSatisfaction: 4.8,
      costPerOrder: 10.20,
      uptime: 99.8,
      errorRate: 0.2
    },
    performance: {
      ordersTarget: 700,
      ordersActual: 743,
      efficiencyTarget: 93,
      efficiencyActual: 96.1,
      slaTarget: 95,
      slaActual: 99.3
    },
    alerts: [],
    trends: {
      orders: [
        { period: "Mon", value: 710, change: 1.4 },
        { period: "Tue", value: 728, change: 2.5 },
        { period: "Wed", value: 743, change: 2.1 }
      ],
      efficiency: [
        { period: "Mon", value: 95.2, change: 0.8 },
        { period: "Tue", value: 95.7, change: 0.5 },
        { period: "Wed", value: 96.1, change: 0.4 }
      ],
      sla: [
        { period: "Mon", value: 98.9, change: 0.3 },
        { period: "Tue", value: 99.1, change: 0.2 },
        { period: "Wed", value: 99.3, change: 0.2 }
      ]
    },
    systemHealth: {
      database: 100,
      network: 100,
      servers: 100,
      security: 100
    },
    lastUpdated: "2024-01-15T14:29:00Z",
    manager: {
      name: "Lisa Wang",
      email: "lisa.wang@warehouse.com", 
      phone: "+1-555-0654",
      timezone: "PST"
    }
  },
  {
    id: "WH006",
    name: "London European Hub",
    region: "Europe",
    country: "United Kingdom",
    coordinates: { lat: 51.5074, lng: -0.1278 },
    status: "operational",
    type: "primary",
    capacity: { total: 45000, current: 38000, utilization: 84 },
    metrics: {
      dailyOrders: 1156,
      efficiency: 93.4,
      staffCount: 48,
      activeStaff: 44,
      avgProcessingTime: 3.4,
      slaCompliance: 97.8,
      merchantSatisfaction: 4.6,
      costPerOrder: 14.60,
      uptime: 98.9,
      errorRate: 0.9
    },
    performance: {
      ordersTarget: 1100,
      ordersActual: 1156,
      efficiencyTarget: 92,
      efficiencyActual: 93.4,
      slaTarget: 95,
      slaActual: 97.8
    },
    alerts: [
      {
        id: "AL007",
        type: "info",
        title: "Brexit Compliance Update",
        description: "New customs requirements implemented successfully",
        timestamp: "2024-01-15T09:00:00Z"
      }
    ],
    trends: {
      orders: [
        { period: "Mon", value: 1100, change: 2.8 },
        { period: "Tue", value: 1128, change: 2.5 },
        { period: "Wed", value: 1156, change: 2.5 }
      ],
      efficiency: [
        { period: "Mon", value: 92.1, change: 1.2 },
        { period: "Tue", value: 92.8, change: 0.8 },
        { period: "Wed", value: 93.4, change: 0.6 }
      ],
      sla: [
        { period: "Mon", value: 96.8, change: 0.5 },
        { period: "Tue", value: 97.3, change: 0.5 },
        { period: "Wed", value: 97.8, change: 0.5 }
      ]
    },
    systemHealth: {
      database: 96,
      network: 99,
      servers: 98,
      security: 100
    },
    lastUpdated: "2024-01-15T14:31:00Z",
    manager: {
      name: "James Mitchell",
      email: "james.mitchell@warehouse.com",
      phone: "+44-20-7946-0958",
      timezone: "GMT"
    }
  }
];

export function GlobalOperationsFlow({ onBack, onClose, currentRole }: GlobalOperationsFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "map" | "list">("grid");
  const [statusFilter, setStatusFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showAlerts, setShowAlerts] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(["overview"]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Calculate global statistics
  const globalStats = {
    totalLocations: mockLocationData.length,
    operationalLocations: mockLocationData.filter(l => l.status === "operational").length,
    maintenanceLocations: mockLocationData.filter(l => l.status === "maintenance").length,
    criticalLocations: mockLocationData.filter(l => l.status === "critical").length,
    totalOrders: mockLocationData.reduce((sum, l) => sum + l.metrics.dailyOrders, 0),
    totalCapacity: mockLocationData.reduce((sum, l) => sum + l.capacity.total, 0),
    currentCapacity: mockLocationData.reduce((sum, l) => sum + l.capacity.current, 0),
    totalStaff: mockLocationData.reduce((sum, l) => sum + l.metrics.staffCount, 0),
    activeStaff: mockLocationData.reduce((sum, l) => sum + l.metrics.activeStaff, 0),
    avgEfficiency: Math.round(mockLocationData.reduce((sum, l) => sum + l.metrics.efficiency, 0) / mockLocationData.length * 10) / 10,
    avgSlaCompliance: Math.round(mockLocationData.reduce((sum, l) => sum + l.metrics.slaCompliance, 0) / mockLocationData.length * 10) / 10,
    avgUptime: Math.round(mockLocationData.reduce((sum, l) => sum + l.metrics.uptime, 0) / mockLocationData.length * 10) / 10,
    totalAlerts: mockLocationData.reduce((sum, l) => sum + l.alerts.length, 0),
    criticalAlerts: mockLocationData.reduce((sum, l) => sum + l.alerts.filter(a => a.type === "critical").length, 0),
    avgMerchantSatisfaction: Math.round(mockLocationData.reduce((sum, l) => sum + l.metrics.merchantSatisfaction, 0) / mockLocationData.length * 10) / 10,
    totalRevenue: mockLocationData.reduce((sum, l) => sum + (l.metrics.dailyOrders * l.metrics.costPerOrder), 0)
  };

  const handleLocationClick = useCallback((location: LocationData) => {
    setSelectedLocation(location);
  }, []);

  const handleRefreshData = useCallback(async () => {
    const refreshing = true;
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      case "maintenance": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "offline": return "bg-muted text-foreground border-border";
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational": return <CheckCircle className="w-3 h-3" />;
      case "maintenance": return <Clock className="w-3 h-3" />;
      case "offline": return <AlertTriangle className="w-3 h-3" />;
      case "critical": return <X className="w-3 h-3" />;
      default: return <Activity className="w-3 h-3" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "primary": return <Building className="w-4 h-4" />;
      case "secondary": return <Factory className="w-4 h-4" />;
      case "distribution": return <Truck className="w-4 h-4" />;
      case "fulfillment": return <Package className="w-4 h-4" />;
      default: return <Building className="w-4 h-4" />;
    }
  };

  const filteredLocations = mockLocationData.filter(location => {
    const matchesSearch = searchTerm === "" || 
      location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || location.status === statusFilter;
    const matchesRegion = regionFilter === "all" || location.region === regionFilter;
    
    return matchesSearch && matchesStatus && matchesRegion;
  });

  // Global Overview Tab
  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Global KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Global Locations</p>
                <p className="text-2xl text-foreground">{globalStats.operationalLocations}/{globalStats.totalLocations}</p>
                <p className="text-xs text-green-600">Operational</p>
              </div>
              <div className="w-12 h-12 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Daily Orders</p>
                <p className="text-2xl text-foreground">{globalStats.totalOrders.toLocaleString()}</p>
                <p className="text-xs text-green-600">+8.2% vs yesterday</p>
              </div>
              <div className="w-12 h-12 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Global Efficiency</p>
                <p className="text-2xl text-foreground">{globalStats.avgEfficiency}%</p>
                <p className="text-xs text-green-600">Target: 90%</p>
              </div>
              <div className="w-12 h-12 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">System Health</p>
                <p className="text-2xl text-foreground">{globalStats.avgUptime}%</p>
                <p className="text-xs text-green-600">All systems operational</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Monitor className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Network Performance Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Network Efficiency</span>
                  <span>{globalStats.avgEfficiency}%</span>
                </div>
                <Progress value={globalStats.avgEfficiency} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>SLA Compliance</span>
                  <span>{globalStats.avgSlaCompliance}%</span>
                </div>
                <Progress value={globalStats.avgSlaCompliance} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Capacity Utilization</span>
                  <span>{Math.round((globalStats.currentCapacity / globalStats.totalCapacity) * 100)}%</span>
                </div>
                <Progress value={(globalStats.currentCapacity / globalStats.totalCapacity) * 100} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Team Utilization</span>
                  <span>{Math.round((globalStats.activeStaff / globalStats.totalStaff) * 100)}%</span>
                </div>
                <Progress value={(globalStats.activeStaff / globalStats.totalStaff) * 100} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              Regional Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { region: "West Coast", locations: 2, orders: 2027, color: "bg-transparent dark:bg-blue-950/200" },
                { region: "East Coast", locations: 1, orders: 1456, color: "bg-transparent dark:bg-green-950/200" },
                { region: "Central", locations: 1, orders: 892, color: "bg-transparent dark:bg-purple-950/200" },
                { region: "South", locations: 1, orders: 967, color: "bg-transparent dark:bg-orange-950/200" },
                { region: "Europe", locations: 1, orders: 1156, color: "bg-transparent dark:bg-pink-950/200" }
              ].map((region) => (
                <div key={region.region} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${region.color}`}></div>
                    <div>
                      <p className="text-sm">{region.region}</p>
                      <p className="text-xs text-muted-foreground">{region.locations} locations</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{region.orders}</p>
                    <p className="text-xs text-muted-foreground">orders</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Critical Alerts */}
      {globalStats.criticalAlerts > 0 && (
        <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800 dark:text-red-400">
            <div className="flex items-center justify-between">
              <span>
                <strong>{globalStats.criticalAlerts} critical alerts</strong> require immediate attention across {globalStats.totalAlerts} total alerts.
              </span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowAlerts(true)}
                className="text-red-600 border-red-300 hover:bg-red-100 dark:hover:bg-red-950/30 dark:bg-red-950/30"
              >
                View Alerts
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Location Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg text-foreground">Location Overview</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="operational">Operational</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefreshData}
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Refresh
            </Button>
          </div>
        </div>

        <AsyncDataContainer
          isLoading={isLoading}
          isEmpty={filteredLocations.length === 0}
          error={null}
          skeletonType="list"
          skeletonCount={3}
          emptyState={{
            icon: Globe,
            title: "No Locations Found",
            description: "No warehouse locations match your current filters",
            variant: "default" as const,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredLocations.map((location) => (
              <Card 
              key={location.id} 
              className="cursor-pointer hover:shadow-md transition-shadow border border-border/60"
              onClick={() => handleLocationClick(location)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      {getTypeIcon(location.type)}
                    </div>
                    <div>
                      <CardTitle className="text-base">{location.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{location.region}</p>
                    </div>
                  </div>
                  <Badge className={`${getStatusColor(location.status)} flex items-center gap-1`}>
                    {getStatusIcon(location.status)}
                    {location.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Daily Orders</p>
                    <p className="text-lg">{location.metrics.dailyOrders.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Efficiency</p>
                    <p className="text-lg">{location.metrics.efficiency}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">SLA Compliance</p>
                    <p className="text-lg">{location.metrics.slaCompliance}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Capacity</p>
                    <p className="text-lg">{location.capacity.utilization}%</p>
                  </div>
                </div>
                
                {location.alerts.length > 0 && (
                  <div className="pt-3 border-t">
                    <p className="text-xs text-muted-foreground mb-2">Active Alerts ({location.alerts.length})</p>
                    <div className="space-y-1">
                      {location.alerts.slice(0, 2).map((alert) => (
                        <div key={alert.id} className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            alert.type === 'critical' ? 'bg-transparent dark:bg-red-950/200' : 
                            alert.type === 'warning' ? 'bg-transparent dark:bg-yellow-950/200' : 'bg-transparent dark:bg-blue-950/200'
                          }`}></div>
                          <p className="text-xs text-muted-foreground truncate">{alert.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          </div>
        </AsyncDataContainer>
      </div>
    </div>
  );

  // Location Details Tab
  const renderLocationDetailsTab = () => {
    if (!selectedLocation) {
      return (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg text-foreground mb-2">No Location Selected</h3>
            <p className="text-muted-foreground">Select a location from the overview to view detailed information</p>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        {/* Location Header */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-card rounded-xl shadow-sm">
                {getTypeIcon(selectedLocation.type)}
              </div>
              <div>
                <h2 className="text-xl text-foreground">{selectedLocation.name}</h2>
                <p className="text-muted-foreground">{selectedLocation.region}, {selectedLocation.country}</p>
                <p className="text-sm text-muted-foreground">Manager: {selectedLocation.manager.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className={`${getStatusColor(selectedLocation.status)} flex items-center gap-1`}>
                {getStatusIcon(selectedLocation.status)}
                {selectedLocation.status}
              </Badge>
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Contact
              </Button>
            </div>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            { label: "Daily Orders", value: selectedLocation.metrics.dailyOrders.toLocaleString(), target: selectedLocation.performance.ordersTarget.toLocaleString(), icon: Package, color: "blue" },
            { label: "Efficiency", value: `${selectedLocation.metrics.efficiency}%`, target: `${selectedLocation.performance.efficiencyTarget}%`, icon: TrendingUp, color: "green" },
            { label: "SLA Compliance", value: `${selectedLocation.metrics.slaCompliance}%`, target: `${selectedLocation.performance.slaTarget}%`, icon: Target, color: "purple" },
            { label: "Merchant Satisfaction", value: `${selectedLocation.metrics.merchantSatisfaction}/5`, target: "4.5/5", icon: CheckCircle, color: "emerald" }
          ].map((metric) => (
            <Card key={metric.label} className="border border-border/60 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 bg-${metric.color}-100 rounded-lg flex items-center justify-center`}>
                    <metric.icon className={`w-5 h-5 text-${metric.color}-600`} />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Target: {metric.target}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl text-foreground">{metric.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* System Health & Alerts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(selectedLocation.systemHealth).map(([system, health]) => (
                  <div key={system}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="capitalize">{system}</span>
                      <span>{health}%</span>
                    </div>
                    <Progress value={health} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Active Alerts ({selectedLocation.alerts.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedLocation.alerts.length > 0 ? (
                <div className="space-y-3">
                  {selectedLocation.alerts.map((alert) => (
                    <div key={alert.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            alert.type === 'critical' ? 'bg-transparent dark:bg-red-950/200' : 
                            alert.type === 'warning' ? 'bg-transparent dark:bg-yellow-950/200' : 'bg-transparent dark:bg-blue-950/200'
                          }`}></div>
                          <div>
                            <p className="text-sm">{alert.title}</p>
                            <p className="text-xs text-muted-foreground">{alert.description}</p>
                          </div>
                        </div>
                        <Badge 
                          className={`${
                            alert.type === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' : 
                            alert.type === 'warning' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' : 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
                          }`}
                        >
                          {alert.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                  <p>No active alerts</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="overview">Global Overview</TabsTrigger>
          <TabsTrigger value="location-details">Location Details</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6">
          {renderOverviewTab()}
        </TabsContent>
        
        <TabsContent value="location-details" className="mt-6">
          {renderLocationDetailsTab()}
        </TabsContent>
      </Tabs>
    </div>
  );
}
