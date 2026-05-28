import { useState, useEffect } from "react";
import {
  FileText,
  ArrowLeft,
  Download,
  Share,
  RefreshCw,
  Clock,
  User,
  Package,
  MapPin,
  Target,
  TrendingUp,
  BarChart3,
  Eye,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Route,
  Activity,
  Timer,
  Star,
  Zap,
  Camera,
  MessageSquare,
  Phone,
  Edit,
  Filter,
  Search,
  ExternalLink,
  Archive,
  Flag,
  Shield
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Progress } from "../../ui/progress";
import { Separator } from "../../ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "../../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Label } from "../../ui/label";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { UserRole } from "../../../App";

interface SelectedPicklist {
  id?: string;
  taskNumber?: string;
  orderNumber?: string;
  merchant?: string;
  assignedTo?: string;
  zone?: string;
  status?: string;
  priority?: string;
  completed?: number;
  items?: number;
  timeElapsed?: string;
  dueTime?: string;
}

interface PicklistDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: SelectedPicklist;
}

interface PicklistItem {
  id: string;
  sku: string;
  name: string;
  location: string;
  quantity: number;
  picked: number;
  status: 'pending' | 'picking' | 'completed' | 'error';
  pickTime: string;
  verificationRequired: boolean;
  notes?: string;
}

interface PerformanceDataPoint {
  time: string;
  pickRate: number;
  accuracy: number;
  efficiency: number;
}

interface ActivityEvent {
  id: string;
  timestamp: string;
  type: 'pick' | 'scan' | 'move' | 'pause' | 'error' | 'complete';
  description: string;
  item?: string;
  location?: string;
  duration?: string;
}

export function PicklistDetailsFlow({ onBack, onClose, currentRole, selectedPicklist }: PicklistDetailsFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Mock data
  const picklistItems: PicklistItem[] = [
    {
      id: "1",
      sku: "PT-9012",
      name: "Payment Terminal - Model X1",
      location: "A3-B2-04",
      quantity: 2,
      picked: 2,
      status: "completed",
      pickTime: "1m 32s",
      verificationRequired: true
    },
    {
      id: "2",
      sku: "PT-9011",
      name: "Payment Terminal - Model X2",
      location: "A3-B2-03",
      quantity: 1,
      picked: 1,
      status: "completed",
      pickTime: "45s",
      verificationRequired: false
    },
    {
      id: "3",
      sku: "AC-5001",
      name: "Power Adapter - 12V",
      location: "B1-C3-12",
      quantity: 3,
      picked: 2,
      status: "picking",
      pickTime: "2m 15s",
      verificationRequired: false
    },
    {
      id: "4",
      sku: "CB-3002",
      name: "USB-C Cable - 2m",
      location: "B2-A1-08",
      quantity: 5,
      picked: 0,
      status: "pending",
      pickTime: "-",
      verificationRequired: false
    }
  ];

  const performanceData: PerformanceDataPoint[] = [
    { time: "13:00", pickRate: 35, accuracy: 98, efficiency: 85 },
    { time: "13:15", pickRate: 42, accuracy: 97, efficiency: 92 },
    { time: "13:30", pickRate: 45, accuracy: 98, efficiency: 95 },
    { time: "13:45", pickRate: 48, accuracy: 99, efficiency: 98 },
    { time: "14:00", pickRate: 46, accuracy: 98, efficiency: 96 }
  ];

  const activityEvents: ActivityEvent[] = [
    {
      id: "1",
      timestamp: "14:15:32",
      type: "pick",
      description: "Picked item from location",
      item: "PT-9012",
      location: "A3-B2-04",
      duration: "45s"
    },
    {
      id: "2",
      timestamp: "14:14:47",
      type: "scan",
      description: "Scanned item barcode",
      item: "PT-9012",
      duration: "3s"
    },
    {
      id: "3",
      timestamp: "14:13:20",
      type: "move",
      description: "Moved to new location",
      location: "A3-B2 → A3-B2-04",
      duration: "1m 27s"
    },
    {
      id: "4",
      timestamp: "14:11:53",
      type: "complete",
      description: "Completed previous item",
      item: "PT-9011"
    }
  ];

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'picking': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'pending': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'error': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'picking': return <Activity className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'error': return <AlertTriangle className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'pick': return <Package className="w-4 h-4 text-green-600" />;
      case 'scan': return <Camera className="w-4 h-4 text-blue-600" />;
      case 'move': return <Route className="w-4 h-4 text-purple-600" />;
      case 'pause': return <Timer className="w-4 h-4 text-yellow-600" />;
      case 'error': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'complete': return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const filteredItems = picklistItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExport = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Picklist {selectedPicklist?.id} Details</h1>
                <p className="text-sm text-muted-foreground">
                  Comprehensive view • {selectedPicklist?.orderNumber} • {selectedPicklist?.merchant}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={`${
              selectedPicklist?.status === 'completed' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' :
              selectedPicklist?.status === 'in-progress' ? 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400' :
              'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400'
            }`}>
              {getStatusIcon(selectedPicklist?.status || '')}
              <span className="ml-1 capitalize">{selectedPicklist?.status?.replace('-', ' ')}</span>
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLastUpdate(new Date())}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              disabled={isLoading}
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-white/50">
            <TabsList className="mx-6 mt-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="items">Items ({picklistItems.length})</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="activity">Activity Log</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Progress</p>
                            <p className="text-2xl font-bold text-foreground">
                              {Math.round(((selectedPicklist?.completed || 0) / (selectedPicklist?.items || 1)) * 100)}%
                            </p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                            <Target className="w-5 h-5 text-blue-600" />
                          </div>
                        </div>
                        <Progress 
                          value={((selectedPicklist?.completed || 0) / (selectedPicklist?.items || 1)) * 100} 
                          className="mt-3 h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                        />
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Time Elapsed</p>
                            <p className="text-2xl font-bold text-foreground">{selectedPicklist?.timeElapsed}</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                            <Clock className="w-5 h-5 text-orange-600" />
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">Due: {selectedPicklist?.dueTime}</p>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Efficiency</p>
                            <p className="text-2xl font-bold text-green-600">112%</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-green-600" />
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">Above target</p>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Accuracy</p>
                            <p className="text-2xl font-bold text-blue-600">98.5%</p>
                          </div>
                          <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                            <Target className="w-5 h-5 text-blue-600" />
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">Quality score</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Picker Information & Route Details */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Picker Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white font-semibold">
                              {selectedPicklist?.assignedTo?.split(' ').map((n: string) => n[0]).join('') || 'JS'}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-foreground">{selectedPicklist?.assignedTo}</p>
                            <p className="text-sm text-muted-foreground">Senior Picker • Zone {selectedPicklist?.zone}</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Experience</p>
                            <p className="font-semibold">3.2 years</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Shift</p>
                            <p className="font-semibold">8:00 - 17:00</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Tasks Today</p>
                            <p className="font-semibold">12 completed</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Rating</p>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-semibold">4.8</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Phone className="w-4 h-4 mr-2" />
                            Call
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Message
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Route className="w-4 h-4" />
                          Route Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Start Location</p>
                            <p className="font-semibold">Staging Area A</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Current Location</p>
                            <p className="font-semibold">Zone A3-B2</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total Distance</p>
                            <p className="font-semibold">285 meters</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Zones Covered</p>
                            <p className="font-semibold">A3, B1, B2</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Route Type</p>
                            <p className="font-semibold">Optimized Path</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Optimization</p>
                            <p className="font-semibold text-green-600">15% saved</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Route Progress</span>
                            <span className="font-medium">68% complete</span>
                          </div>
                          <Progress value={68} className="h-2" />
                        </div>

                        <Button variant="outline" size="sm" className="w-full">
                          <Eye className="w-4 h-4 mr-2" />
                          View Route Map
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Order Details */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        Order Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <Label className="text-sm text-muted-foreground">Order Number</Label>
                          <p className="font-semibold">{selectedPicklist?.orderNumber}</p>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm text-muted-foreground">Merchant</Label>
                          <p className="font-semibold">{selectedPicklist?.merchant}</p>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm text-muted-foreground">Priority</Label>
                          <Badge className={selectedPicklist?.priority === 'high' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' : 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'}>
                            {selectedPicklist?.priority?.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm text-muted-foreground">Created</Label>
                          <p className="font-semibold">Jan 15, 2024 12:30 PM</p>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm text-muted-foreground">Due Date</Label>
                          <p className="font-semibold text-orange-600">{selectedPicklist?.dueTime}</p>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm text-muted-foreground">SLA Status</Label>
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">On Time</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="items" className="h-full mt-0">
              <div className="flex flex-col h-full">
                {/* Search and Filters */}
                <div className="flex-shrink-0 p-6 border-b">
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search items by name or SKU..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 border border-border rounded-md text-sm"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="picking">Picking</option>
                      <option value="completed">Completed</option>
                      <option value="error">Error</option>
                    </select>
                  </div>
                </div>

                {/* Items Table */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-6">
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={filteredItems.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="table"
                        skeletonCount={5}
                        emptyState={{
                          icon: Package,
                          title: "No Items Found",
                          description: searchTerm ? "No items match your search criteria" : "No items in this picklist",
                          variant: "default" as const,
                        }}
                      >
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Item</TableHead>
                              <TableHead>Location</TableHead>
                              <TableHead>Quantity</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Pick Time</TableHead>
                              <TableHead>Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {filteredItems.map((item) => (
                              <TableRow key={item.id}>
                                <TableCell>
                                  <div className="space-y-1">
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">{item.sku}</p>
                                    {item.verificationRequired && (
                                      <Badge variant="secondary" className="text-xs">
                                        <Shield className="w-3 h-3 mr-1" />
                                        Verification
                                      </Badge>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-muted-foreground" />
                                    <span className="font-mono text-sm">{item.location}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="space-y-1">
                                    <p className="font-medium">{item.picked} / {item.quantity}</p>
                                    <div className="w-16">
                                      <Progress
                                        value={(item.picked / item.quantity) * 100}
                                        className="h-1"
                                      />
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge className={getStatusColor(item.status)}>
                                    {getStatusIcon(item.status)}
                                    <span className="ml-1 capitalize">{item.status}</span>
                                  </Badge>
                                </TableCell>
                                <TableCell>{item.pickTime}</TableCell>
                                <TableCell>
                                  <div className="flex gap-1">
                                    <Button variant="ghost" size="sm">
                                      <Eye className="w-4 h-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </AsyncDataContainer>
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" />
                        Real-time Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={performanceData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" />
                            <YAxis />
                            <Tooltip />
                            <Line 
                              type="monotone" 
                              dataKey="pickRate" 
                              stroke="#568EF5" 
                              strokeWidth={2}
                              name="Pick Rate"
                            />
                            <Line 
                              type="monotone" 
                              dataKey="efficiency" 
                              stroke="#4B36BF" 
                              strokeWidth={2}
                              name="Efficiency"
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle>Key Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Pick Rate</span>
                          <span className="font-semibold">46 items/hour</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Accuracy Rate</span>
                          <span className="font-semibold">98.5%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Travel Time</span>
                          <span className="font-semibold">2.1 min/item</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Scan Time</span>
                          <span className="font-semibold">3.2 sec/item</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle>Efficiency Breakdown</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Picking</span>
                              <span>65%</span>
                            </div>
                            <Progress value={65} className="h-2" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Travel</span>
                              <span>25%</span>
                            </div>
                            <Progress value={25} className="h-2" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Scanning</span>
                              <span>8%</span>
                            </div>
                            <Progress value={8} className="h-2" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Other</span>
                              <span>2%</span>
                            </div>
                            <Progress value={2} className="h-2" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="activity" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Activity className="w-4 h-4" />
                          Activity Log
                        </CardTitle>
                        <div className="text-sm text-muted-foreground">
                          Last update: {lastUpdate.toLocaleTimeString()}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={activityEvents.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="list"
                        skeletonCount={4}
                        emptyState={{
                          icon: Activity,
                          title: "No Activity Yet",
                          description: "Activity events will appear here as work progresses",
                          variant: "default" as const,
                        }}
                      >
                        <div className="space-y-4">
                          {activityEvents.map((event) => (
                            <div key={event.id} className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                              <div className="flex-shrink-0 mt-1">
                                {getActivityIcon(event.type)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="font-medium text-foreground">{event.description}</p>
                                  {event.duration && (
                                    <Badge variant="secondary" className="text-xs">
                                      {event.duration}
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                  <span className="font-mono">{event.timestamp}</span>
                                  {event.item && <span>Item: {event.item}</span>}
                                  {event.location && <span>Location: {event.location}</span>}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </AsyncDataContainer>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="analytics" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-6">
                  <div className="text-center py-8">
                    <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Advanced Analytics</h3>
                    <p className="text-muted-foreground">
                      Detailed analytics and insights for this picklist performance.
                    </p>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Footer Actions */}
      <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm p-4">
        <div className="flex items-center justify-between max-w-none mx-auto">
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Detailed view • Last updated: {lastUpdate.toLocaleTimeString()}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Archive className="w-4 h-4 mr-2" />
              Archive
            </Button>
            <Button variant="outline" onClick={onBack}>
              Back to Picklists
            </Button>
            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
              <ExternalLink className="w-4 h-4 mr-2" />
              Open in New Tab
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
