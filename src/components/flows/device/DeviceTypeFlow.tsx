import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { 
  Layers,
  ArrowLeft,
  Monitor,
  Printer,
  Scan,
  CreditCard,
  Smartphone,
  Tablet,
  Router,
  HardDrive,
  Wifi,
  Search,
  Filter,
  Eye,
  Settings,
  Plus,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  BarChart3,
  TrendingUp,
  Activity,
  CheckCircle,
  AlertTriangle,
  XCircle,
  WifiOff,
  Wrench,
  Battery,
  Signal,
  MapPin,
  Building2,
  User,
  Calendar,
  Clock,
  Zap,
  Target,
  PieChart,
  List,
  Grid3x3
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

interface DeviceTypeFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface DeviceTypeData {
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  count: number;
  online: number;
  offline: number;
  maintenance: number;
  error: number;
  avgUptime: number;
  batterySupport: boolean;
  signalRange: string;
  commonIssues: string[];
  avgAge: string;
  manufacturers: string[];
  deployment: {
    zones: { [key: string]: number };
    merchants: { [key: string]: number };
  };
}

export function DeviceTypeFlow({ onBack, onClose, currentRole }: DeviceTypeFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("count");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const deviceTypes: DeviceTypeData[] = [
    {
      value: "terminal",
      label: "POS Terminals",
      icon: Monitor,
      count: 145,
      online: 132,
      offline: 8,
      maintenance: 3,
      error: 2,
      avgUptime: 98.2,
      batterySupport: true,
      signalRange: "WiFi, 4G",
      commonIssues: ["Network connectivity", "Screen issues", "Card reader problems"],
      avgAge: "2.3 years",
      manufacturers: ["Ingenico", "Verifone", "PAX"],
      deployment: {
        zones: { "Zone A": 45, "Zone B": 38, "Zone C": 32, "Zone D": 30 },
        merchants: { "TechCorp": 67, "QuickMart": 32, "RetailExpress": 28, "FoodHaven": 18 }
      }
    },
    {
      value: "printer", 
      label: "Receipt Printers",
      icon: Printer,
      count: 89,
      online: 78,
      offline: 6,
      maintenance: 3,
      error: 2,
      avgUptime: 96.8,
      batterySupport: false,
      signalRange: "WiFi, USB",
      commonIssues: ["Paper jams", "Low ink", "Connectivity issues"],
      avgAge: "3.1 years",
      manufacturers: ["Epson", "Star", "Citizen"],
      deployment: {
        zones: { "Zone A": 28, "Zone B": 22, "Zone C": 21, "Zone D": 18 },
        merchants: { "QuickMart": 34, "TechCorp": 25, "RetailExpress": 18, "FoodHaven": 12 }
      }
    },
    {
      value: "scanner",
      label: "Barcode Scanners", 
      icon: Scan,
      count: 67,
      online: 58,
      offline: 5,
      maintenance: 2,
      error: 2,
      avgUptime: 97.5,
      batterySupport: true,
      signalRange: "WiFi, Bluetooth",
      commonIssues: ["Battery drain", "Scan quality", "Wireless issues"],
      avgAge: "1.8 years",
      manufacturers: ["Zebra", "Honeywell", "Datalogic"],
      deployment: {
        zones: { "Zone A": 23, "Zone B": 18, "Zone C": 15, "Zone D": 11 },
        merchants: { "RetailExpress": 28, "TechCorp": 22, "QuickMart": 12, "Warehouse Central": 5 }
      }
    },
    {
      value: "payment",
      label: "Payment Devices",
      icon: CreditCard,
      count: 43,
      online: 38,
      offline: 3,
      maintenance: 1,
      error: 1,
      avgUptime: 99.1,
      batterySupport: false,
      signalRange: "WiFi, Ethernet",
      commonIssues: ["EMV chip errors", "Network timeouts", "Card read failures"],
      avgAge: "1.5 years",
      manufacturers: ["Verifone", "Ingenico", "Square"],
      deployment: {
        zones: { "Zone A": 15, "Zone B": 12, "Zone C": 10, "Zone D": 6 },
        merchants: { "FoodHaven": 18, "TechCorp": 12, "QuickMart": 8, "RetailExpress": 5 }
      }
    },
    {
      value: "tablet",
      label: "Tablets",
      icon: Tablet,
      count: 28,
      online: 24,
      offline: 2,
      maintenance: 1,
      error: 1,
      avgUptime: 94.3,
      batterySupport: true,
      signalRange: "WiFi, 4G",
      commonIssues: ["Battery degradation", "Screen damage", "App crashes"],
      avgAge: "2.7 years",
      manufacturers: ["Apple", "Samsung", "Microsoft"],
      deployment: {
        zones: { "Zone A": 12, "Zone B": 8, "Zone C": 5, "Zone D": 3 },
        merchants: { "TechCorp": 15, "RetailExpress": 8, "QuickMart": 3, "FoodHaven": 2 }
      }
    },
    {
      value: "router",
      label: "Network Equipment",
      icon: Router,
      count: 15,
      online: 14,
      offline: 1,
      maintenance: 0,
      error: 0,
      avgUptime: 99.8,
      batterySupport: false,
      signalRange: "Ethernet, WiFi 6",
      commonIssues: ["Overheating", "Port failures", "Firmware issues"],
      avgAge: "4.2 years",
      manufacturers: ["Cisco", "Netgear", "Ubiquiti"],
      deployment: {
        zones: { "Zone A": 4, "Zone B": 4, "Zone C": 4, "Zone D": 3 },
        merchants: { "TechCorp": 6, "QuickMart": 4, "RetailExpress": 3, "FoodHaven": 2 }
      }
    }
  ];

  const getAllDevicesCount = () => deviceTypes.reduce((sum, type) => sum + type.count, 0);
  
  const getOverallStats = () => {
    const total = getAllDevicesCount();
    const totalOnline = deviceTypes.reduce((sum, type) => sum + type.online, 0);
    const totalOffline = deviceTypes.reduce((sum, type) => sum + type.offline, 0);
    const totalMaintenance = deviceTypes.reduce((sum, type) => sum + type.maintenance, 0);
    const totalError = deviceTypes.reduce((sum, type) => sum + type.error, 0);
    
    return {
      total,
      online: totalOnline,
      offline: totalOffline,
      maintenance: totalMaintenance,
      error: totalError,
      healthScore: Math.round(((totalOnline + totalMaintenance) / total) * 100)
    };
  };

  const toggleTypeSelection = (typeValue: string) => {
    setSelectedTypes(prev => 
      prev.includes(typeValue) 
        ? prev.filter(t => t !== typeValue)
        : [...prev, typeValue]
    );
  };

  const selectAllTypes = () => {
    setSelectedTypes(deviceTypes.map(t => t.value));
  };

  const clearSelection = () => {
    setSelectedTypes([]);
  };

  const getFilteredTypes = () => {
    let filtered = deviceTypes;
    
    if (searchQuery) {
      filtered = filtered.filter(type => 
        type.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        type.manufacturers.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "count":
          return b.count - a.count;
        case "uptime":
          return b.avgUptime - a.avgUptime;
        case "name":
          return a.label.localeCompare(b.label);
        case "issues":
          return b.error - a.error;
        default:
          return 0;
      }
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "green";
      case "offline": return "red";
      case "maintenance": return "yellow";
      case "error": return "red";
      default: return "gray";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return Wifi;
      case "offline": return WifiOff;
      case "maintenance": return Wrench;
      case "error": return XCircle;
      default: return Monitor;
    }
  };

  const overallStats = getOverallStats();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Device Types</h1>
                <p className="text-sm text-muted-foreground">
                  Manage and analyze devices by type classification
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {selectedTypes.length > 0 && (
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {selectedTypes.length} type{selectedTypes.length > 1 ? 's' : ''} selected
              </Badge>
            )}
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full max-w-md grid-cols-3 mx-0">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="types">Types</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Overall Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Devices</p>
                            <p className="text-2xl font-bold text-foreground">{overallStats.total}</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                            <Layers className="w-5 h-5 text-blue-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Online</p>
                            <p className="text-2xl font-bold text-green-600">{overallStats.online}</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                            <Wifi className="w-5 h-5 text-green-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Offline</p>
                            <p className="text-2xl font-bold text-red-600">{overallStats.offline}</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                            <WifiOff className="w-5 h-5 text-red-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Maintenance</p>
                            <p className="text-2xl font-bold text-yellow-600">{overallStats.maintenance}</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                            <Wrench className="w-5 h-5 text-yellow-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Health Score</p>
                            <p className="text-2xl font-bold text-purple-600">{overallStats.healthScore}%</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                            <Activity className="w-5 h-5 text-purple-600" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Type Distribution */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <PieChart className="w-4 h-4" />
                          Device Distribution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {deviceTypes.map((type) => {
                            const TypeIcon = type.icon;
                            const percentage = Math.round((type.count / overallStats.total) * 100);
                            
                            return (
                              <div key={type.value} className="flex items-center gap-4">
                                <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                                  <TypeIcon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-foreground">{type.label}</span>
                                    <span className="text-sm text-muted-foreground">{type.count} ({percentage}%)</span>
                                  </div>
                                  <Progress value={percentage} className="h-2" />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          Performance by Type
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {deviceTypes
                            .sort((a, b) => b.avgUptime - a.avgUptime)
                            .map((type) => {
                              const TypeIcon = type.icon;
                              
                              return (
                                <div key={type.value} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                  <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 bg-card rounded-lg flex items-center justify-center">
                                      <TypeIcon className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-medium text-foreground">{type.label}</div>
                                      <div className="text-xs text-muted-foreground">
                                        {type.online} online • {type.error} errors
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className={`text-sm font-bold ${
                                      type.avgUptime >= 98 ? 'text-green-600' :
                                      type.avgUptime >= 95 ? 'text-yellow-600' : 'text-red-600'
                                    }`}>
                                      {type.avgUptime}%
                                    </div>
                                    <div className="text-xs text-muted-foreground">uptime</div>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Type Categories Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {deviceTypes.map((type) => {
                      const TypeIcon = type.icon;
                      
                      return (
                        <Card key={type.value} className="border border-border/60 shadow-sm hover:shadow-md transition-shadow">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                                  <TypeIcon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <CardTitle className="text-sm">{type.label}</CardTitle>
                              </div>
                              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs">
                                {type.count}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="space-y-3">
                              <div className="grid grid-cols-4 gap-2 text-xs">
                                <div className="text-center">
                                  <div className="text-green-600 font-semibold">{type.online}</div>
                                  <div className="text-muted-foreground">Online</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-red-600 font-semibold">{type.offline}</div>
                                  <div className="text-muted-foreground">Offline</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-yellow-600 font-semibold">{type.maintenance}</div>
                                  <div className="text-muted-foreground">Maint.</div>
                                </div>
                                <div className="text-center">
                                  <div className="text-red-600 font-semibold">{type.error}</div>
                                  <div className="text-muted-foreground">Error</div>
                                </div>
                              </div>
                              
                              <div className="pt-2 border-t border-border">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                  <span>Avg uptime:</span>
                                  <span className="font-medium">{type.avgUptime}%</span>
                                </div>
                                <div className="flex justify-between text-xs text-muted-foreground">
                                  <span>Avg age:</span>
                                  <span className="font-medium">{type.avgAge}</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="types" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search device types..."
                          className="pl-10 w-64"
                        />
                      </div>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="count">Sort by Count</SelectItem>
                          <SelectItem value="uptime">Sort by Uptime</SelectItem>
                          <SelectItem value="name">Sort by Name</SelectItem>
                          <SelectItem value="issues">Sort by Issues</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={viewMode === "grid" ? () => setViewMode("list") : () => setViewMode("grid")}
                      >
                        {viewMode === "grid" ? <List className="w-4 h-4" /> : <Grid3x3 className="w-4 h-4" />}
                      </Button>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                  </div>
                  
                  {selectedTypes.length > 0 && (
                    <div className="flex items-center justify-between mt-4 p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={selectedTypes.length === deviceTypes.length}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              selectAllTypes();
                            } else {
                              clearSelection();
                            }
                          }}
                        />
                        <span className="text-sm font-medium text-blue-900">
                          {selectedTypes.length} of {deviceTypes.length} types selected
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={clearSelection}>
                          Clear Selection
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                          Manage Selected
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Device Types List/Grid */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <AsyncDataContainer
                      isLoading={isLoading}
                    >
                      <div className={viewMode === "grid" ? "p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" : "divide-y divide-gray-200"}>
                        {getFilteredTypes().map((type: any) => {
                        const TypeIcon = type.icon;
                        const isSelected = selectedTypes.includes(type.value);
                        
                        if (viewMode === "grid") {
                          return (
                            <Card 
                              key={type.value} 
                              className={`cursor-pointer transition-all border-2 ${
                                isSelected 
                                  ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                                  : 'border-border hover:border-border'
                              }`}
                              onClick={() => toggleTypeSelection(type.value)}
                            >
                              <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                                      <TypeIcon className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <CardTitle className="text-sm">{type.label}</CardTitle>
                                      <p className="text-xs text-muted-foreground">{type.count} devices</p>
                                    </div>
                                  </div>
                                  {isSelected && (
                                    <CheckCircle className="w-5 h-5 text-blue-600" />
                                  )}
                                </div>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  <div className="flex items-center gap-2">
                                    <Progress value={type.avgUptime} className="flex-1 h-2" />
                                    <span className="text-xs font-medium text-muted-foreground">{type.avgUptime}%</span>
                                  </div>
                                  
                                  <div className="grid grid-cols-4 gap-1 text-xs">
                                    <div className="text-center p-1 bg-transparent dark:bg-green-950/30 rounded">
                                      <div className="font-semibold text-green-700">{type.online}</div>
                                      <div className="text-green-600">Online</div>
                                    </div>
                                    <div className="text-center p-1 bg-transparent dark:bg-red-950/30 rounded">
                                      <div className="font-semibold text-red-700">{type.offline}</div>
                                      <div className="text-red-600">Offline</div>
                                    </div>
                                    <div className="text-center p-1 bg-transparent dark:bg-yellow-950/30 rounded">
                                      <div className="font-semibold text-yellow-700">{type.maintenance}</div>
                                      <div className="text-yellow-600">Maint</div>
                                    </div>
                                    <div className="text-center p-1 bg-transparent dark:bg-red-950/30 rounded">
                                      <div className="font-semibold text-red-700">{type.error}</div>
                                      <div className="text-red-600">Error</div>
                                    </div>
                                  </div>

                                  <div className="pt-2 border-t border-border">
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                      <span>Connectivity:</span>
                                      <span className="font-medium">{type.signalRange}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                      <span>Battery support:</span>
                                      <span className="font-medium">{type.batterySupport ? 'Yes' : 'No'}</span>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        } else {
                          return (
                            <div key={type.value} className="p-4 hover:bg-muted/50 transition-colors">
                              <div className="flex items-center gap-4">
                                <Checkbox
                                  checked={isSelected}
                                  onCheckedChange={() => toggleTypeSelection(type.value)}
                                />
                                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                                  <TypeIcon className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <div className="font-medium text-foreground">{type.label}</div>
                                      <div className="text-sm text-muted-foreground">{type.count} total devices</div>
                                      <div className="text-xs text-muted-foreground mt-1">
                                        {type.manufacturers.join(', ')} • Avg age: {type.avgAge}
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-sm font-medium text-foreground">
                                        {type.avgUptime}% uptime
                                      </div>
                                      <div className="text-xs text-muted-foreground">
                                        {type.online} online • {type.error} errors
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4 mr-1" />
                                  Details
                                </Button>
                              </div>
                            </div>
                          );
                        }
                        })}
                      </div>
                    </AsyncDataContainer>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Deployment Analytics */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Zone Distribution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {Object.entries(deviceTypes[0].deployment.zones).map(([zone, count]) => (
                            <div key={zone} className="flex items-center gap-4">
                              <div className="w-6 h-6 bg-transparent dark:bg-blue-950/30 rounded flex items-center justify-center">
                                <MapPin className="w-3 h-3 text-blue-600" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm font-medium text-foreground">{zone}</span>
                                  <span className="text-sm text-muted-foreground">{count} devices</span>
                                </div>
                                <Progress value={(count / overallStats.total) * 100} className="h-2" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          Merchant Distribution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {Object.entries(deviceTypes[0].deployment.merchants).map(([merchant, count]) => (
                            <div key={merchant} className="flex items-center gap-4">
                              <div className="w-6 h-6 bg-transparent dark:bg-green-950/30 rounded flex items-center justify-center">
                                <Building2 className="w-3 h-3 text-green-600" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm font-medium text-foreground">{merchant}</span>
                                  <span className="text-sm text-muted-foreground">{count} devices</span>
                                </div>
                                <Progress value={(count / overallStats.total) * 100} className="h-2" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Common Issues Analysis */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        Common Issues by Type
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {deviceTypes.map((type) => {
                          const TypeIcon = type.icon;
                          return (
                            <div key={type.value} className="space-y-3">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-muted rounded flex items-center justify-center">
                                  <TypeIcon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <span className="font-medium text-foreground">{type.label}</span>
                              </div>
                              <div className="space-y-2">
                                {type.commonIssues.map((issue, index) => (
                                  <div key={index} className="flex items-center gap-2 text-sm">
                                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                                    <span className="text-muted-foreground">{issue}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Comparison */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" />
                        Performance Comparison
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left py-3 px-2">Type</th>
                              <th className="text-center py-3 px-2">Count</th>
                              <th className="text-center py-3 px-2">Uptime</th>
                              <th className="text-center py-3 px-2">Online</th>
                              <th className="text-center py-3 px-2">Issues</th>
                              <th className="text-center py-3 px-2">Avg Age</th>
                              <th className="text-center py-3 px-2">Battery</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {deviceTypes.map((type) => {
                              const TypeIcon = type.icon;
                              return (
                                <tr key={type.value} className="hover:bg-muted">
                                  <td className="py-3 px-2">
                                    <div className="flex items-center gap-2">
                                      <TypeIcon className="w-4 h-4 text-muted-foreground" />
                                      <span className="font-medium">{type.label}</span>
                                    </div>
                                  </td>
                                  <td className="text-center py-3 px-2 font-medium">{type.count}</td>
                                  <td className="text-center py-3 px-2">
                                    <span className={`font-medium ${
                                      type.avgUptime >= 98 ? 'text-green-600' :
                                      type.avgUptime >= 95 ? 'text-yellow-600' : 'text-red-600'
                                    }`}>
                                      {type.avgUptime}%
                                    </span>
                                  </td>
                                  <td className="text-center py-3 px-2">
                                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
                                      {type.online}
                                    </Badge>
                                  </td>
                                  <td className="text-center py-3 px-2">
                                    <Badge className={`text-xs ${
                                      type.error > 0 ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' : 'bg-muted text-foreground'
                                    }`}>
                                      {type.error}
                                    </Badge>
                                  </td>
                                  <td className="text-center py-3 px-2 text-muted-foreground">{type.avgAge}</td>
                                  <td className="text-center py-3 px-2">
                                    {type.batterySupport ? (
                                      <Battery className="w-4 h-4 text-green-600 mx-auto" />
                                    ) : (
                                      <span className="text-muted-foreground">-</span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button 
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
