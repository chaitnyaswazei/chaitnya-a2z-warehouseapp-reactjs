import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import { Input } from "../../ui/input";
import { Separator } from "../../ui/separator";
import { 
  X,
  ArrowLeft,
  Package,
  Clock,
  User,
  MapPin,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Play,
  Pause,
  Eye,
  Scan,
  QrCode,
  Navigation,
  Target,
  TrendingUp,
  Star,
  Award,
  Timer,
  Calendar,
  FileText,
  Truck,
  CheckSquare,
  AlertTriangle,
  Activity,
  BarChart3,
  Zap,
  RefreshCw,
  Camera,
  Route,
  Building,
  Phone,
  Mail,
  Hash,
  Weight,
  Ruler,
  Box,
  ShoppingBag,
  ClipboardList,
  ListChecks,
  ArrowRight,
  ChevronRight,
  Download,
  Share2,
  Settings,
  Info,
  CheckCheck,
  XCircle,
  PlusCircle,
  MinusCircle
} from "lucide-react";
import { UserRole } from "../../../App";

interface MyPicklistFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface PicklistItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  pickedQuantity: number;
  location: string;
  zone: string;
  shelf: string;
  status: 'pending' | 'picked' | 'verified' | 'issue';
  priority: 'low' | 'low' | 'medium' | 'high';
  weight?: number;
  dimensions?: string;
  barcode: string;
  category: string;
  notes?: string;
  imageUrl?: string;
  merchantNotes?: string;
}

interface MyPicklist {
  id: string;
  orderNumber: string;
  merchant: {
    name: string;
    type: 'standard' | 'premium' | 'enterprise';
    contact: string;
    location: string;
  };
  priority: 'low' | 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'paused' | 'completed' | 'ready-for-review';
  assignedAt: string;
  dueTime: string;
  estimatedTime: number;
  actualTime?: number;
  totalItems: number;
  completedItems: number;
  progress: number;
  zone: string;
  items: PicklistItem[];
  notes?: string;
  specialInstructions?: string;
  urgentReason?: string;
}

const mockPicklists: MyPicklist[] = [
  {
    id: "PL-001",
    orderNumber: "ORD-2024-001",
    merchant: {
      name: "TechCorp Solutions",
      type: "enterprise",
      contact: "Sarah Johnson",
      location: "New York, NY"
    },
    priority: "high",
    status: "in-progress",
    assignedAt: "2024-01-15T09:00:00Z",
    dueTime: "16:30",
    estimatedTime: 45,
    actualTime: 28,
    totalItems: 12,
    completedItems: 7,
    progress: 58,
    zone: "Zone A",
    specialInstructions: "Handle with care - fragile electronics",
    items: [
      {
        id: "item-1",
        name: "Wireless POS Terminal",
        sku: "WPT-001",
        quantity: 2,
        pickedQuantity: 2,
        location: "A1-B2-C3",
        zone: "Zone A",
        shelf: "B2",
        status: "picked",
        priority: "high",
        weight: 2.5,
        dimensions: "8x6x2 inches",
        barcode: "1234567890123",
        category: "Hardware",
        notes: "Check for damage before picking"
      },
      {
        id: "item-2",
        name: "Card Reader",
        sku: "CR-002",
        quantity: 3,
        pickedQuantity: 0,
        location: "A1-B3-C1",
        zone: "Zone A",
        shelf: "B3",
        status: "pending",
        priority: "medium",
        weight: 0.7,
        dimensions: "4x3x1 inches",
        barcode: "1234567890124",
        category: "Hardware"
      }
    ]
  },
  {
    id: "PL-002",
    orderNumber: "ORD-2024-002",
    merchant: {
      name: "Quick Mart",
      type: "standard",
      contact: "Mike Chen",
      location: "Los Angeles, CA"
    },
    priority: "medium",
    status: "pending",
    assignedAt: "2024-01-15T10:30:00Z",
    dueTime: "17:00",
    estimatedTime: 30,
    totalItems: 8,
    completedItems: 0,
    progress: 0,
    zone: "Zone B",
    items: [
      {
        id: "item-3",
        name: "Receipt Printer",
        sku: "RP-003",
        quantity: 1,
        pickedQuantity: 0,
        location: "B2-C1-D2",
        zone: "Zone B",
        shelf: "C1",
        status: "pending",
        priority: "medium",
        weight: 4.5,
        dimensions: "12x8x6 inches",
        barcode: "1234567890125",
        category: "Hardware"
      }
    ]
  },
  {
    id: "PL-003",
    orderNumber: "ORD-2024-003",
    merchant: {
      name: "Retail Express",
      type: "premium",
      contact: "Lisa Wang",
      location: "Chicago, IL"
    },
    priority: "high",
    status: "ready-for-review",
    assignedAt: "2024-01-15T08:00:00Z",
    dueTime: "15:30",
    estimatedTime: 60,
    actualTime: 52,
    totalItems: 15,
    completedItems: 15,
    progress: 100,
    zone: "Zone C",
    urgentReason: "Merchant requested expedited delivery",
    items: []
  }
];

export function MyPicklistFlow({ onBack, onClose, currentRole }: MyPicklistFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedPicklist, setSelectedPicklist] = useState<MyPicklist | null>(null);
  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [pickingMode, setPickingMode] = useState<'manual' | 'scan'>('manual');
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [pickedItems, setPickedItems] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const steps = [
    "Overview",
    "Select Picklist", 
    "Picking Interface",
    "Completion"
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'in-progress': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'paused': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'pending': return 'bg-muted text-foreground';
      case 'ready-for-review': return 'bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'high': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getItemStatusColor = (status: string) => {
    switch (status) {
      case 'picked': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'verified': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'pending': return 'bg-muted text-foreground';
      case 'issue': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const filteredPicklists = mockPicklists.filter(picklist => {
    const matchesSearch = picklist.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         picklist.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         picklist.merchant.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || picklist.status === filterStatus;
    const matchesPriority = filterPriority === "all" || picklist.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getTabPicklists = (tab: string) => {
    switch (tab) {
      case "active":
        return filteredPicklists.filter(p => p.status === "in-progress" || p.status === "pending");
      case "completed":
        return filteredPicklists.filter(p => p.status === "completed" || p.status === "ready-for-review");
      case "paused":
        return filteredPicklists.filter(p => p.status === "paused");
      default:
        return filteredPicklists;
    }
  };

  const renderOverview = () => {
    const activePicklists = mockPicklists.filter(p => p.status === "in-progress" || p.status === "pending");
    const completedToday = mockPicklists.filter(p => p.status === "completed").length;
    const totalItems = activePicklists.reduce((sum, p) => sum + p.totalItems, 0);
    const completedItems = activePicklists.reduce((sum, p) => sum + p.completedItems, 0);
    const avgProgress = activePicklists.length > 0 ? 
      activePicklists.reduce((sum, p) => sum + p.progress, 0) / activePicklists.length : 0;

    return (
      <div className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-lg">
                  <ClipboardList className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{activePicklists.length}</div>
                  <div className="text-sm text-muted-foreground">Active Picklists</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-green-950/30 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{completedToday}</div>
                  <div className="text-sm text-muted-foreground">Completed Today</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-orange-950/30 rounded-lg">
                  <Package className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{completedItems}/{totalItems}</div>
                  <div className="text-sm text-muted-foreground">Items Progress</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-purple-950/30 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{Math.round(avgProgress)}%</div>
                  <div className="text-sm text-muted-foreground">Avg Progress</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              Today's Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Efficiency Score</span>
                  <span className="text-sm font-bold">94%</span>
                </div>
                <Progress value={94} className="h-2" />
                <div className="text-xs text-muted-foreground">Above target (85%)</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Accuracy Rate</span>
                  <span className="text-sm font-bold">98.5%</span>
                </div>
                <Progress value={98.5} className="h-2" />
                <div className="text-xs text-muted-foreground">Excellent performance</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Time Efficiency</span>
                  <span className="text-sm font-bold">91%</span>
                </div>
                <Progress value={91} className="h-2" />
                <div className="text-xs text-muted-foreground">Meeting SLA targets</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Urgent Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Urgent Items Requiring Attention
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activePicklists.filter(p => p.priority === 'high').map((picklist) => (
                <div key={picklist.id} className="flex items-center justify-between p-3 bg-transparent dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-transparent dark:bg-red-950/30 rounded-lg">
                      <Clock className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <div className="font-medium">{picklist.orderNumber}</div>
                      <div className="text-sm text-muted-foreground">{picklist.merchant.name} • Due: {picklist.dueTime}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="destructive">Urgent</Badge>
                    <Button size="sm" onClick={() => {
                      setSelectedPicklist(picklist);
                      setCurrentStep(2);
                    }}>
                      Start Picking
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderPicklistSelection = () => (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search picklists..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-1" />
          Filter
        </Button>
      </div>

      {/* Picklist Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="active">Active ({getTabPicklists("active").length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({getTabPicklists("completed").length})</TabsTrigger>
          <TabsTrigger value="paused">Paused ({getTabPicklists("paused").length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          <AsyncDataContainer
            isLoading={isLoading}
            error={null}
          >
            {getTabPicklists("active").map((picklist) => (
            <Card key={picklist.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
              setSelectedPicklist(picklist);
              setCurrentStep(2);
            }}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-semibold">{picklist.id}</div>
                      <div className="text-sm text-muted-foreground">{picklist.orderNumber}</div>
                    </div>
                    <Badge className={getStatusColor(picklist.status)}>
                      {picklist.status.replace("-", " ").toUpperCase()}
                    </Badge>
                    <Badge className={getPriorityColor(picklist.priority)}>
                      {picklist.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600">
                      <Play className="w-4 h-4 mr-1" />
                      Start
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">{picklist.merchant.name}</div>
                      <div className="text-xs text-muted-foreground">{picklist.merchant.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">{picklist.zone}</div>
                      <div className="text-xs text-muted-foreground">Zone</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">{picklist.dueTime}</div>
                      <div className="text-xs text-muted-foreground">Due Time</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Timer className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">{picklist.estimatedTime}m</div>
                      <div className="text-xs text-muted-foreground">Est. Time</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress ({picklist.completedItems} of {picklist.totalItems} items)</span>
                    <span className="font-medium">{picklist.progress}%</span>
                  </div>
                  <Progress value={picklist.progress} className="h-2" />
                </div>

                {picklist.specialInstructions && (
                  <div className="mt-3 p-2 bg-transparent dark:bg-yellow-950/20 rounded-md">
                    <div className="text-xs font-medium text-yellow-800 dark:text-yellow-400 mb-1">Special Instructions:</div>
                    <div className="text-xs text-yellow-700">{picklist.specialInstructions}</div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          </AsyncDataContainer>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {getTabPicklists("completed").map((picklist) => (
            <Card key={picklist.id} className="opacity-75">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-semibold">{picklist.id}</div>
                      <div className="text-sm text-muted-foreground">{picklist.orderNumber}</div>
                    </div>
                    <Badge className={getStatusColor(picklist.status)}>
                      {picklist.status.replace("-", " ").toUpperCase()}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{picklist.totalItems} items</div>
                    <div className="text-xs text-muted-foreground">Completed in {picklist.actualTime}m</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="paused" className="space-y-4">
          <div className="text-center py-8">
            <Pause className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Paused Picklists</h3>
            <p className="text-muted-foreground">All your picklists are either active or completed.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );

  const renderPickingInterface = () => {
    if (!selectedPicklist) return null;

    const currentItem = selectedPicklist.items[currentItemIndex];
    const isLastItem = currentItemIndex === selectedPicklist.items.length - 1;

    return (
      <div className="space-y-6">
        {/* Picklist Header */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold">{selectedPicklist.id}</h3>
                  <Badge className={getPriorityColor(selectedPicklist.priority)}>
                    {selectedPicklist.priority.toUpperCase()}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  {selectedPicklist.merchant.name} • {selectedPicklist.orderNumber}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">
                  Item {currentItemIndex + 1} of {selectedPicklist.items.length}
                </div>
                <div className="text-xs text-muted-foreground">
                  {pickedItems.length} picked • {selectedPicklist.items.length - pickedItems.length} remaining
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Picking Mode Toggle */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Picking Mode:</span>
                <div className="flex items-center gap-2">
                  <Button 
                    variant={pickingMode === 'manual' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setPickingMode('manual')}
                  >
                    Manual
                  </Button>
                  <Button 
                    variant={pickingMode === 'scan' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setPickingMode('scan')}
                  >
                    <Scan className="w-4 h-4 mr-1" />
                    Scan
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Navigation className="w-4 h-4 mr-1" />
                  Navigate
                </Button>
                <Button variant="outline" size="sm">
                  <Route className="w-4 h-4 mr-1" />
                  Optimize Route
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Current Item Details */}
        {currentItem && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Current Item
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Item Info */}
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-lg">{currentItem.name}</h4>
                      <Badge className={getItemStatusColor(currentItem.status)}>
                        {currentItem.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mb-3">{currentItem.category}</div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">SKU:</span> {currentItem.sku}
                      </div>
                      <div>
                        <span className="font-medium">Quantity:</span> {currentItem.quantity}
                      </div>
                      <div>
                        <span className="font-medium">Location:</span> {currentItem.location}
                      </div>
                      <div>
                        <span className="font-medium">Zone:</span> {currentItem.zone}
                      </div>
                      <div>
                        <span className="font-medium">Weight:</span> {currentItem.weight} lb
                      </div>
                      <div>
                        <span className="font-medium">Dimensions:</span> {currentItem.dimensions}
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-muted rounded-lg">
                      <div className="font-medium mb-2">Barcode</div>
                      <div className="font-mono text-sm">{currentItem.barcode}</div>
                    </div>
                  </div>

                  {currentItem.notes && (
                    <div className="p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                      <div className="font-medium text-yellow-800 dark:text-yellow-400 mb-1">Notes:</div>
                      <div className="text-sm text-yellow-700">{currentItem.notes}</div>
                    </div>
                  )}
                </div>

                {/* Picking Interface */}
                <div className="space-y-4">
                  <div className="p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                    <div className="font-medium mb-3">Pick Item</div>
                    
                    {pickingMode === 'scan' ? (
                      <div className="space-y-3">
                        <Button className="w-full" size="lg">
                          <QrCode className="w-5 h-5 mr-2" />
                          Scan Barcode
                        </Button>
                        <div className="text-xs text-muted-foreground text-center">
                          Scan the barcode on the item
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const newQuantity = Math.max(0, currentItem.pickedQuantity - 1);
                              // Update picked quantity logic would go here
                            }}
                          >
                            <MinusCircle className="w-4 h-4" />
                          </Button>
                          <div className="flex-1 text-center">
                            <div className="text-2xl font-bold">{currentItem.pickedQuantity}</div>
                            <div className="text-xs text-muted-foreground">of {currentItem.quantity}</div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const newQuantity = Math.min(currentItem.quantity, currentItem.pickedQuantity + 1);
                              // Update picked quantity logic would go here
                            }}
                          >
                            <PlusCircle className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button 
                          className="w-full"
                          disabled={currentItem.pickedQuantity !== currentItem.quantity}
                          onClick={() => {
                            setPickedItems([...pickedItems, currentItem.id]);
                            if (isLastItem) {
                              setCurrentStep(3);
                            } else {
                              setCurrentItemIndex(currentItemIndex + 1);
                            }
                          }}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Confirm Pick
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Button variant="outline" className="w-full" size="sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </Button>
                    <Button variant="outline" className="w-full" size="sm">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Report Issue
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm font-medium">
                {Math.round((pickedItems.length / selectedPicklist.items.length) * 100)}%
              </span>
            </div>
            <Progress value={(pickedItems.length / selectedPicklist.items.length) * 100} className="h-2" />
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderCompletion = () => {
    if (!selectedPicklist) return null;

    return (
      <div className="space-y-6">
        {/* Success Message */}
        <Card>
          <CardContent className="p-6 text-center">
            <div className="mb-4">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-green-800 dark:text-green-400 mb-2">
                Picklist Completed Successfully!
              </h3>
              <p className="text-muted-foreground">
                All items have been picked and verified for {selectedPicklist.orderNumber}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                <div className="text-2xl font-bold text-green-800 dark:text-green-400">{selectedPicklist.totalItems}</div>
                <div className="text-sm text-green-600">Items Picked</div>
              </div>
              <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-800 dark:text-blue-400">{selectedPicklist.estimatedTime}m</div>
                <div className="text-sm text-blue-600">Time Taken</div>
              </div>
              <div className="p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-800 dark:text-purple-400">100%</div>
                <div className="text-sm text-purple-600">Accuracy</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <CheckSquare className="w-5 h-5 text-green-600" />
                <div>
                  <div className="font-medium">Quality Check</div>
                  <div className="text-sm text-muted-foreground">Items will be verified by quality control</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Box className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium">Packaging</div>
                  <div className="text-sm text-muted-foreground">Items will be packaged for shipment</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Truck className="w-5 h-5 text-purple-600" />
                <div>
                  <div className="font-medium">Dispatch</div>
                  <div className="text-sm text-muted-foreground">Order will be dispatched to merchant</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Feedback */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Performance Feedback
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Efficiency Score</span>
                <div className="flex items-center gap-2">
                  <Progress value={96} className="w-20 h-2" />
                  <span className="text-sm font-bold">96%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Time Performance</span>
                <div className="flex items-center gap-2">
                  <Progress value={88} className="w-20 h-2" />
                  <span className="text-sm font-bold">88%</span>
                </div>
              </div>
              <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                <div className="text-sm text-green-800 dark:text-green-400">
                  Great job! You completed this picklist {12}% faster than the average time.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return renderOverview();
      case 1:
        return renderPicklistSelection();
      case 2:
        return renderPickingInterface();
      case 3:
        return renderCompletion();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h2 className="text-xl font-semibold text-foreground">My Picklists</h2>
              <p className="text-sm text-muted-foreground">View and manage your assigned merchant orders</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-1" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Step Navigation */}
      <div className="flex-shrink-0 p-4 border-b bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
                  ${index <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-muted-foreground'
                  }`}>
                  {index + 1}
                </div>
                <div className="ml-2">
                  <div className={`text-sm font-medium ${index <= currentStep ? 'text-blue-600' : 'text-muted-foreground'}`}>
                    {step}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className="w-5 h-5 text-muted-foreground mx-4" />
                )}
              </div>
            ))}
          </div>
          
          {currentStep > 0 && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 p-4 border-t">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {currentStep === 0 && "Welcome to your personal picklist dashboard"}
            {currentStep === 1 && "Select a picklist to start picking"}
            {currentStep === 2 && selectedPicklist && `Picking: ${selectedPicklist.orderNumber}`}
            {currentStep === 3 && "Picklist completed successfully"}
          </div>
          
          <div className="flex items-center gap-2">
            {currentStep === 0 && (
              <Button onClick={() => setCurrentStep(1)} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                View My Picklists
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            )}
            {currentStep === 3 && (
              <Button onClick={() => {
                setCurrentStep(0);
                setSelectedPicklist(null);
                setPickedItems([]);
                setCurrentItemIndex(0);
              }} className="bg-gradient-to-r from-green-600 to-emerald-600">
                Start Next Picklist
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
