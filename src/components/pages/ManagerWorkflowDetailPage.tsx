import { useState, useEffect } from "react";
import {
  Package,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Eye,
  Settings,
  RefreshCw,
  ArrowLeft,
  User,
  MapPin,
  Timer,
  Activity,
  Target,
  TrendingUp,
  AlertCircle,
  CheckSquare,
  Truck,
  Scan,
  FileText,
  Phone,
  MessageCircle,
  PlayCircle,
  PauseCircle,
  RotateCcw,
  UserCheck,
  PackageCheck,
  Zap,
  Shield,
  Bell,
  ArrowRight,
  Hash,
  Calendar,
  BarChart3,
  Route,
  ExternalLink,
  Camera,
  QrCode
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Alert, AlertDescription } from "../ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { AsyncDataContainer } from "../ui/async-data-container";

interface ManagerOrder {
  id: string;
  merchantName: string;
  priority: "low" | "medium" | "high";
  status: "received" | "validated" | "assigned" | "picking" | "packing" | "packed" | "dispatched" | "out-for-delivery";
  assignedPicker: string | null;
  assignedPacker: string | null;
  receivedAt: string;
  validatedAt?: string;
  assignedAt?: string;
  pickingStarted?: string;
  packingStarted?: string;
  packedAt?: string;
  dispatchedAt?: string;
  items: ManagerOrderItem[];
  paymentStatus: "pending" | "approved" | "failed";
  stockStatus: "available" | "partial" | "unavailable";
  slaBreaches: SLABreach[];
  substitutions: SubstitutionRequest[];
  deliveryPartner: string | null;
  trackingNumber: string | null;
  dispatchSLA: {
    allocated: number;
    elapsed: number;
    status: "on-time" | "warning" | "breach";
  };
  merchantInfo: {
    name: string;
    address: string;
    phone: string;
    email: string;
    notes?: string;
  };
  totalValue: number;
  specialInstructions?: string;
}

interface ManagerOrderItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  location: string;
  assignedTo: string | null;
  status: "pending" | "assigned" | "picking" | "picked" | "packing" | "packed" | "dispatched";
  stockAvailable: number;
  substitutionRequested?: boolean;
  substitutionApproved?: boolean;
  pickingTime?: number; // minutes
  packingTime?: number; // minutes
  issues?: OrderIssue[];
}

interface SLABreach {
  id: string;
  type: "picking" | "packing" | "dispatch";
  breachLevel: 20 | 60; // percentage
  reportedAt: string;
  escalatedTo: "manager" | "admin";
  resolved: boolean;
  assignedOrder: string;
}

interface SubstitutionRequest {
  id: string;
  itemId: string;
  originalSku: string;
  suggestedSku: string;
  reason: string;
  requestedBy: string;
  requestedAt: string;
  status: "pending" | "approved" | "rejected";
  managerNotes?: string;
}

interface OrderIssue {
  id: string;
  type: "missing" | "damaged" | "expired" | "quality";
  description: string;
  reportedBy: string;
  reportedAt: string;
  resolved: boolean;
  resolution?: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: "picker" | "packer";
  status: "available" | "busy" | "break";
  currentTasks: number;
  efficiency: number; // percentage
  location: string;
}

interface ManagerWorkflowDetailPageProps {
  currentRole: UserRole;
  orderId?: string;
  onBack?: () => void;
}

const mockOrder: ManagerOrder = {
  id: "ORD-2024-001",
  merchantName: "TechCorner Electronics",
  priority: "high",
  status: "picking",
  assignedPicker: "John Smith",
  assignedPacker: null,
  receivedAt: "2024-01-15 08:00",
  validatedAt: "2024-01-15 08:15",
  assignedAt: "2024-01-15 08:30",
  pickingStarted: "2024-01-15 09:00",
  items: [
    {
      id: "ITM-001",
      sku: "POS-TERM-001",
      name: "POS Terminal - Clover Station Pro",
      quantity: 2,
      location: "A1-B3",
      assignedTo: "John Smith",
      status: "picking",
      stockAvailable: 5,
      pickingTime: 15
    },
    {
      id: "ITM-002",
      sku: "CARD-READ-001",
      name: "Card Reader - Square Terminal",
      quantity: 1,
      location: "B2-C1",
      assignedTo: "John Smith",
      status: "pending",
      stockAvailable: 3
    },
    {
      id: "ITM-003",
      sku: "PRINT-001",
      name: "Receipt Printer - Star TSP143",
      quantity: 1,
      location: "C1-A2",
      assignedTo: null,
      status: "pending",
      stockAvailable: 0,
      substitutionRequested: true
    }
  ],
  paymentStatus: "approved",
  stockStatus: "partial",
  slaBreaches: [
    {
      id: "SLA-001",
      type: "picking",
      breachLevel: 20,
      reportedAt: "2024-01-15 09:25",
      escalatedTo: "manager",
      resolved: false,
      assignedOrder: "ORD-2024-001"
    }
  ],
  substitutions: [
    {
      id: "SUB-001",
      itemId: "ITM-003",
      originalSku: "PRINT-001",
      suggestedSku: "PRINT-002",
      reason: "Original item out of stock",
      requestedBy: "System",
      requestedAt: "2024-01-15 08:45",
      status: "pending"
    }
  ],
  deliveryPartner: "FastTrack Logistics",
  trackingNumber: null,
  dispatchSLA: {
    allocated: 60,
    elapsed: 15,
    status: "on-time"
  },
  merchantInfo: {
    name: "Sarah Johnson",
    address: "123 Business St, Downtown, NY 10001",
    phone: "(555) 123-4567",
    email: "sarah@business.com",
    notes: "Preferred delivery time: 2-4 PM"
  },
  totalValue: 2340,
  specialInstructions: "Handle electronics carefully. Merchant requested expedited delivery."
};

const mockTeamMembers: TeamMember[] = [
  {
    id: "TM-001",
    name: "John Smith",
    role: "picker",
    status: "busy",
    currentTasks: 2,
    efficiency: 94,
    location: "Zone A"
  },
  {
    id: "TM-002",
    name: "Sarah Chen",
    role: "packer",
    status: "available",
    currentTasks: 0,
    efficiency: 87,
    location: "Packing Area"
  },
  {
    id: "TM-003",
    name: "Mike Davis",
    role: "picker",
    status: "break",
    currentTasks: 1,
    efficiency: 91,
    location: "Break Room"
  }
];

export function ManagerWorkflowDetailPage({ currentRole, orderId, onBack }: ManagerWorkflowDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [order, setOrder] = useState<ManagerOrder>(mockOrder);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(mockTeamMembers);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedSubstitution, setSelectedSubstitution] = useState<string | null>(null);
  const [reassignDialog, setReassignDialog] = useState<{
    open: boolean;
    itemId: string | null;
    currentAssignee: string | null;
  }>({ open: false, itemId: null, currentAssignee: null });
  const [dispatchScanning, setDispatchScanning] = useState(false);
  const [escalationDialog, setEscalationDialog] = useState<{
    open: boolean;
    breachId: string | null;
  }>({ open: false, breachId: null });

  // Real-time SLA monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      setOrder(prev => ({
        ...prev,
        dispatchSLA: {
          ...prev.dispatchSLA,
          elapsed: prev.dispatchSLA.elapsed + 1,
          status: prev.dispatchSLA.elapsed + 1 > prev.dispatchSLA.allocated * 0.8 ?
            (prev.dispatchSLA.elapsed + 1 > prev.dispatchSLA.allocated ? "breach" : "warning") : "on-time"
        }
      }));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "received": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "validated": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "assigned": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
      case "picking": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "packing": return "bg-transparent dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-400";
      case "packed": return "bg-transparent dark:bg-teal-950/30 text-teal-800";
      case "dispatched": return "bg-emerald-100 text-emerald-800";
      case "out-for-delivery": return "bg-transparent dark:bg-cyan-950/30 text-cyan-800";
      default: return "bg-muted text-foreground";
    }
  };

  const getSLAColor = (status: string) => {
    switch (status) {
      case "on-time": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "warning": return "text-yellow-600 bg-transparent dark:bg-yellow-950/30";
      case "breach": return "text-red-600 bg-transparent dark:bg-red-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const handleValidateOrder = () => {
    if (order.paymentStatus === "pending" || order.stockStatus === "unavailable") {
      toast.error("Cannot validate order", {
        description: "Payment or stock issues need to be resolved first"
      });
      return;
    }

    setOrder(prev => ({
      ...prev,
      status: "validated",
      validatedAt: new Date().toISOString()
    }));

    toast.success("Order validated", {
      description: "Order is ready for task assignment"
    });
  };

  const handleAssignTasks = () => {
    const availableMembers = teamMembers.filter(member =>
      member.status === "available" && member.currentTasks < 3
    );

    if (availableMembers.length === 0) {
      toast.warning("No available team members", {
        description: "All team members are currently busy"
      });
      return;
    }

    // Auto-assign based on efficiency and workload
    const picker = availableMembers.find(member => member.role === "picker");
    const packer = availableMembers.find(member => member.role === "packer");

    setOrder(prev => ({
      ...prev,
      status: "assigned",
      assignedAt: new Date().toISOString(),
      assignedPicker: picker?.name || null,
      assignedPacker: packer?.name || null,
      items: prev.items.map(item => ({
        ...item,
        assignedTo: picker?.name || null,
        status: item.stockAvailable > 0 ? "assigned" : "pending"
      }))
    }));

    toast.success("Tasks assigned", {
      description: `Assigned to ${picker?.name || "TBD"} (picker) and ${packer?.name || "TBD"} (packer)`
    });
  };

  const handleApproveSubstitution = (substitutionId: string, approved: boolean) => {
    setOrder(prev => ({
      ...prev,
      substitutions: prev.substitutions.map(sub =>
        sub.id === substitutionId
          ? { ...sub, status: approved ? "approved" : "rejected" }
          : sub
      ),
      items: prev.items.map(item => {
        const substitution = prev.substitutions.find(sub => sub.itemId === item.id);
        if (substitution?.id === substitutionId) {
          return {
            ...item,
            substitutionApproved: approved,
            status: approved ? "assigned" : "pending"
          };
        }
        return item;
      })
    }));

    toast.success(`Substitution ${approved ? "approved" : "rejected"}`, {
      description: approved ? "Item can now be picked" : "Alternative solution needed"
    });
  };

  const handleReassignTask = (itemId: string, newAssignee: string) => {
    setOrder(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === itemId
          ? { ...item, assignedTo: newAssignee, status: "assigned" }
          : item
      )
    }));

    setReassignDialog({ open: false, itemId: null, currentAssignee: null });

    toast.success("Task reassigned", {
      description: `Item reassigned to ${newAssignee}`
    });
  };

  const handleVerifyPackedOrder = () => {
    const allItemsPacked = order.items.every(item =>
      item.status === "packed" || item.substitutionRequested
    );

    if (!allItemsPacked) {
      toast.error("Cannot verify order", {
        description: "Not all items have been packed yet"
      });
      return;
    }

    setOrder(prev => ({
      ...prev,
      status: "packed",
      packedAt: new Date().toISOString()
    }));

    toast.success("Order verified and packed", {
      description: "Ready for dispatch coordination"
    });
  };

  const handleDispatchScan = () => {
    setDispatchScanning(true);

    setTimeout(() => {
      const trackingNumber = `TRK-${Date.now()}`;

      setOrder(prev => ({
        ...prev,
        status: "dispatched",
        dispatchedAt: new Date().toISOString(),
        trackingNumber
      }));

      setDispatchScanning(false);

      toast.success("Package scanned for dispatch", {
        description: `Tracking number: ${trackingNumber}`
      });
    }, 3000);
  };

  const handleMarkOutForDelivery = () => {
    if (order.status !== "dispatched") {
      toast.error("Order must be dispatched first");
      return;
    }

    setOrder(prev => ({
      ...prev,
      status: "out-for-delivery"
    }));

    toast.success("Marked as Out for Delivery", {
      description: "Merchant has been notified"
    });
  };

  const calculateProgress = () => {
    const statusWeights = {
      "received": 10,
      "validated": 20,
      "assigned": 30,
      "picking": 50,
      "packing": 70,
      "packed": 85,
      "dispatched": 95,
      "out-for-delivery": 100
    };

    return statusWeights[order.status] || 0;
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Users className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
              Manager Workflow: {order.id}
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">
              {order.merchantName} • Merchant: {order.merchantName} • Value: ${order.totalValue}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={`${getSLAColor(order.dispatchSLA.status)}`} variant="outline">
            Dispatch SLA: {order.dispatchSLA.status}
          </Badge>
          {onBack && (
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Orders
            </Button>
          )}

        </div>
      </div>

      {/* Order Progress */}
      <Card className="border border-purple-200 dark:border-purple-800 bg-transparent dark:bg-purple-950/20">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-purple-900">Order Progress</CardTitle>
              <CardDescription className="text-purple-700">
                Current Status: {order.status.replace('-', ' ').toUpperCase()}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Timer className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-purple-800 dark:text-purple-400">
                SLA: {order.dispatchSLA.elapsed}/{order.dispatchSLA.allocated}m
              </span>
            </div>
          </div>
          <Progress value={calculateProgress()} className="mt-3" />
        </CardHeader>
      </Card>

      {/* SLA Breaches Alert */}
      {order.slaBreaches.filter(breach => !breach.resolved).length > 0 && (
        <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-red-800 dark:text-red-400">
            <strong>SLA Breach Alert:</strong> {order.slaBreaches.filter(b => !b.resolved).length} active breach(es) requiring attention.
            <Button
              variant="outline"
              size="sm"
              className="ml-2"
              onClick={() => setEscalationDialog({ open: true, breachId: order.slaBreaches[0]?.id })}
            >
              Review Escalations
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Main Tabs */}
      <Card>
        <CardHeader>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 h-12">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
              <TabsTrigger value="dispatch">Dispatch</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>

        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Order Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      Order Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Current Phase:</span>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Priority:</span>
                      <Badge className={
                        order.priority === "high" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                        order.priority === "medium" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                        "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400"
                      }>
                        {order.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Items:</span>
                      <span>{order.items.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Value:</span>
                      <span className="font-semibold">${order.totalValue}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Team Assignment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4" />
                      Team Assignment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span>Picker:</span>
                      <span className="font-medium">
                        {order.assignedPicker || "Unassigned"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Packer:</span>
                      <span className="font-medium">
                        {order.assignedPacker || "Unassigned"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Assigned:</span>
                      <span>{order.assignedAt ? new Date(order.assignedAt).toLocaleString() : "Not assigned"}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Merchant Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Merchant Info
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <span className="font-medium">{order.merchantInfo.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {order.merchantInfo.address}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4 mr-1" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Message
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Items List */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {order.items.map(item => (
                      <Card key={item.id} className="border-l-4 border-l-blue-500">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-semibold text-foreground">{item.name}</h4>
                              <p className="text-sm text-muted-foreground">SKU: {item.sku} • Qty: {item.quantity}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={getStatusColor(item.status)}>
                                {item.status}
                              </Badge>
                              {item.substitutionRequested && (
                                <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400">
                                  Substitution
                                </Badge>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="font-medium text-muted-foreground">Location:</span>
                              <span className="ml-2">{item.location}</span>
                            </div>
                            <div>
                              <span className="font-medium text-muted-foreground">Assigned:</span>
                              <span className="ml-2">{item.assignedTo || "Unassigned"}</span>
                            </div>
                            <div>
                              <span className="font-medium text-muted-foreground">Stock:</span>
                              <span className={`ml-2 ${item.stockAvailable === 0 ? 'text-red-600' : 'text-green-600'}`}>
                                {item.stockAvailable}
                              </span>
                            </div>
                          </div>

                          {item.assignedTo && (
                            <div className="mt-3 pt-3 border-t">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setReassignDialog({
                                  open: true,
                                  itemId: item.id,
                                  currentAssignee: item.assignedTo
                                })}
                              >
                                <RotateCcw className="w-4 h-4 mr-1" />
                                Reassign
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Monitoring Tab */}
            <TabsContent value="monitoring" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Real-time Progress */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      Real-time Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {order.items.map(item => (
                        <div key={item.id} className="space-y-2">
                          <div className="flex justify-between">
                            <span className="font-medium">{item.name}</span>
                            <div className="flex items-center gap-2">
                              <Badge className={getStatusColor(item.status)}>
                                {item.status}
                              </Badge>
                              {item.assignedTo && (
                                <span className="text-sm text-muted-foreground">
                                  {item.assignedTo}
                                </span>
                              )}
                            </div>
                          </div>
                          <Progress
                            value={
                              item.status === "picked" || item.status === "packed" ? 100 :
                              item.status === "picking" || item.status === "packing" ? 60 :
                              item.status === "assigned" ? 30 : 0
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* SLA Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      SLA Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${
                        order.dispatchSLA.status === "on-time" ? "text-green-600" :
                        order.dispatchSLA.status === "warning" ? "text-yellow-600" :
                        "text-red-600"
                      }`}>
                        {((order.dispatchSLA.allocated - order.dispatchSLA.elapsed) / order.dispatchSLA.allocated * 100).toFixed(0)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Time Remaining</div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Picking SLA:</span>
                        <span className="text-green-600">On Time</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Packing SLA:</span>
                        <span className="text-green-600">On Time</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Dispatch SLA:</span>
                        <span className={getSLAColor(order.dispatchSLA.status).includes('red') ? "text-red-600" :
                                       getSLAColor(order.dispatchSLA.status).includes('yellow') ? "text-yellow-600" :
                                       "text-green-600"}>
                          {order.dispatchSLA.status.replace('-', ' ')}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  onClick={handleVerifyPackedOrder}
                  disabled={!order.items.every(item => item.status === "packed" || item.substitutionRequested)}
                >
                  <CheckSquare className="w-4 h-4 mr-2" />
                  Verify Packed Order
                </Button>
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  View Live Feed
                </Button>
                <Button variant="outline">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Team Chat
                </Button>
              </div>
            </TabsContent>

            {/* Dispatch Tab */}
            <TabsContent value="dispatch" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Delivery Partner */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      Delivery Partner
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="font-medium text-muted-foreground">Selected Partner:</label>
                      <p className="text-lg">{order.deliveryPartner}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-muted-foreground">ETA:</span>
                        <p>2-4 hours</p>
                      </div>
                      <div>
                        <span className="font-medium text-muted-foreground">Cost:</span>
                        <p>$15.50</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4 mr-1" />
                        Call Driver
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Message
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Package Scanning */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <QrCode className="w-4 h-4" />
                      Package Scanning
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {dispatchScanning ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Camera className="w-8 h-8 text-blue-600 animate-pulse" />
                        </div>
                        <p className="text-blue-600">Scanning packages...</p>
                      </div>
                    ) : (
                      <>
                        <div className="text-center py-4">
                          <div className="w-20 h-20 bg-muted border-2 border-dashed border-border rounded-lg flex items-center justify-center mx-auto mb-3">
                            <Scan className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground">Ready to scan packages</p>
                        </div>

                        <Button
                          onClick={handleDispatchScan}
                          disabled={order.status !== "packed"}
                          className="w-full"
                        >
                          <Scan className="w-4 h-4 mr-2" />
                          Scan for Dispatch
                        </Button>
                      </>
                    )}

                    {order.trackingNumber && (
                      <div className="p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded">
                        <p className="text-sm text-green-800 dark:text-green-400">
                          <strong>Tracking:</strong> {order.trackingNumber}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Final Actions */}
              <div className="flex gap-3">
                <Button
                  onClick={handleMarkOutForDelivery}
                  disabled={order.status !== "dispatched"}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                >
                  <Truck className="w-4 h-4 mr-2" />
                  Mark as Out for Delivery
                </Button>
                <Button variant="outline">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Track Package
                </Button>
                <Button variant="outline">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Notify Merchant
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Reassignment Dialog */}
      {reassignDialog.open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Reassign Task</CardTitle>
              <CardDescription>
                Select a new team member for this item
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="font-medium text-muted-foreground">Current Assignee:</label>
                <p>{reassignDialog.currentAssignee}</p>
              </div>

              <div>
                <label className="font-medium text-muted-foreground">New Assignee:</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    {teamMembers
                      .filter(member => member.name !== reassignDialog.currentAssignee)
                      .map(member => (
                        <SelectItem key={member.id} value={member.name}>
                          {member.name} ({member.role} - {member.status})
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => reassignDialog.itemId && handleReassignTask(reassignDialog.itemId, "Sarah Chen")}
                  className="flex-1"
                >
                  Reassign
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setReassignDialog({ open: false, itemId: null, currentAssignee: null })}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Escalation Dialog */}
      {escalationDialog.open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-600" />
                SLA Escalation Management
              </CardTitle>
              <CardDescription>
                Review and manage SLA breaches and escalations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.slaBreaches.map(breach => (
                <Alert key={breach.id} className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-red-800 dark:text-red-400">
                    <div className="space-y-2">
                      <div>
                        <strong>Breach Level:</strong> {breach.breachLevel}% SLA breach in {breach.type}
                      </div>
                      <div>
                        <strong>Escalated to:</strong> {breach.escalatedTo}
                      </div>
                      <div>
                        <strong>Reported:</strong> {new Date(breach.reportedAt).toLocaleString()}
                      </div>
                      {breach.breachLevel === 60 && (
                        <div className="text-red-900 font-semibold">
                          ⚠️ Critical: Escalated to App Admin
                        </div>
                      )}
                    </div>
                  </AlertDescription>
                </Alert>
              ))}

              <div className="flex gap-2">
                <Button className="flex-1">
                  <Bell className="w-4 h-4 mr-2" />
                  Notify Admin
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setEscalationDialog({ open: false, breachId: null })}
                  className="flex-1"
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
    </AsyncDataContainer>
  );
}
