import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Textarea } from "../../ui/textarea";
import { Progress } from "../../ui/progress";
import { 
  FileText, 
  BarChart3,
  Download,
  Calendar,
  Filter,
  X,
  CheckCircle,
  TrendingUp,
  Package,
  Users,
  DollarSign,
  Clock,
  Target,
  AlertTriangle,
  Eye,
  Settings,
  Send,
  Plus,
  Zap,
  ClipboardCheck,
  Building,
  MapPin,
  Phone,
  Mail,
  Briefcase,
  Star,
  Activity,
  Hash,
  UserCheck,
  Scan,
  Timer,
  Lightbulb,
  Award,
  TrendingDown,
  Calendar as CalendarIcon,
  Bell,
  Info
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface OrderReportingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
}

export function OrderReportingFlow({ open, onOpenChange, currentRole }: OrderReportingFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [activeTab, setActiveTab] = useState(() => {
    // Set default tab based on role
    switch (currentRole) {
      case "super-admin": return "generate";
      case "warehouse-manager": return "create-order";  
      case "fulfillment-staff": return "new-task";
      default: return "generate";
    }
  });
  
  const [reportType, setReportType] = useState("");
  const [dateRange, setDateRange] = useState("last-week");
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
  const [customFilters, setCustomFilters] = useState({
    priority: "all",
    status: "all",
    merchant: "",
    orderValue: { min: "", max: "" }
  });
  const [reportFormat, setReportFormat] = useState("pdf");
  const [emailRecipients, setEmailRecipients] = useState("");
  const [scheduleEnabled, setScheduleEnabled] = useState(false);

  // New Order Creation State
  const [orderData, setOrderData] = useState({
    merchantName: "",
    merchantEmail: "",
    merchantPhone: "",
    priority: "medium",
    expectedDelivery: "",
    specialInstructions: "",
    items: [] as any[]
  });

  // New Task Creation State  
  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
    estimatedTime: "",
    category: "picking",
    assignedTo: "self"
  });

  if (!open) return null;

  // Role-based access control
  const hasFullAccess = currentRole === "super-admin";
  const hasManagerAccess = currentRole === "warehouse-manager" || hasFullAccess;
  const hasUserAccess = currentRole === "fulfillment-staff" || hasManagerAccess;

  // Get dialog title and description based on role
  const getDialogConfig = () => {
    switch (currentRole) {
      case "super-admin":
        return {
          title: "Generate Report",
          description: "Create comprehensive reports and analytics for system-wide insights",
          icon: BarChart3
        };
      case "warehouse-manager":
        return {
          title: "Create Order",
          description: "Create new orders and manage order pipeline",
          icon: Plus
        };
      case "fulfillment-staff":
        return {
          title: "New Task",
          description: "Create personal tasks and track your work progress",
          icon: ClipboardCheck
        };
      default:
        return {
          title: "Order Management",
          description: "Manage orders and tasks",
          icon: Package
        };
    }
  };

  const dialogConfig = getDialogConfig();

  // Task categories for fulfillment staff
  const taskCategories = [
    { id: "picking", name: "Order Picking", icon: Scan, description: "Pick items from warehouse locations" },
    { id: "packing", name: "Order Packing", icon: Package, description: "Pack items for shipment" },
    { id: "inventory", name: "Inventory Count", icon: ClipboardCheck, description: "Count and verify stock levels" },
    { id: "quality", name: "Quality Check", icon: Eye, description: "Verify item condition and accuracy" },
    { id: "maintenance", name: "Equipment Check", icon: Settings, description: "Inspect and maintain equipment" },
    { id: "training", name: "Training Task", icon: Award, description: "Complete training modules" }
  ];

  // Order types for managers
  const orderTypes = [
    { 
      id: "standard", 
      name: "Standard Order", 
      icon: Package, 
      description: "Regular merchant order with standard processing",
      estimatedTime: "2-4 hours"
    },
    { 
      id: "priority", 
      name: "Priority Order", 
      icon: Zap, 
      description: "High-priority order requiring immediate attention",
      estimatedTime: "1-2 hours"
    },
    { 
      id: "bulk", 
      name: "Bulk Order", 
      icon: Building, 
      description: "Large volume order for enterprise merchants",
      estimatedTime: "4-8 hours"
    },
    { 
      id: "custom", 
      name: "Custom Order", 
      icon: Star, 
      description: "Special requirements or custom configuration",
      estimatedTime: "3-6 hours"
    }
  ];

  const reportTypes = [
    {
      id: "performance",
      name: "Performance Report",
      description: "SLA compliance, fulfillment times, and efficiency metrics",
      icon: Target,
      metrics: ["sla-compliance", "avg-fulfillment", "efficiency", "throughput"]
    },
    {
      id: "operational",
      name: "Operational Report", 
      description: "Order volumes, processing stages, and workflow analysis",
      icon: BarChart3,
      metrics: ["order-volume", "stage-analysis", "workflow-efficiency", "bottlenecks"]
    },
    {
      id: "quality",
      name: "Quality Report",
      description: "Error rates, damage reports, and quality metrics",
      icon: CheckCircle,
      metrics: ["error-rate", "damage-reports", "merchant-satisfaction", "returns"]
    },
    {
      id: "financial",
      name: "Financial Report",
      description: "Order values, costs, and financial performance",
      icon: DollarSign,
      metrics: ["order-value", "processing-costs", "profit-margins", "efficiency-savings"]
    },
    {
      id: "team",
      name: "Team Performance",
      description: "Individual and team productivity metrics",
      icon: Users,
      metrics: ["individual-performance", "team-efficiency", "training-needs", "workload-balance"]
    }
  ];

  const availableMetrics = [
    { id: "sla-compliance", name: "SLA Compliance", category: "performance" },
    { id: "avg-fulfillment", name: "Average Fulfillment Time", category: "performance" },
    { id: "efficiency", name: "Overall Efficiency", category: "performance" },
    { id: "throughput", name: "Order Throughput", category: "performance" },
    { id: "order-volume", name: "Order Volume", category: "operational" },
    { id: "stage-analysis", name: "Stage Analysis", category: "operational" },
    { id: "workflow-efficiency", name: "Workflow Efficiency", category: "operational" },
    { id: "bottlenecks", name: "Process Bottlenecks", category: "operational" },
    { id: "error-rate", name: "Error Rate", category: "quality" },
    { id: "damage-reports", name: "Damage Reports", category: "quality" },
    { id: "merchant-satisfaction", name: "Merchant Satisfaction", category: "quality" },
    { id: "returns", name: "Return Rate", category: "quality" },
    { id: "order-value", name: "Order Value Analysis", category: "financial" },
    { id: "processing-costs", name: "Processing Costs", category: "financial" },
    { id: "profit-margins", name: "Profit Margins", category: "financial" },
    { id: "efficiency-savings", name: "Efficiency Savings", category: "financial" },
    { id: "individual-performance", name: "Individual Performance", category: "team" },
    { id: "team-efficiency", name: "Team Efficiency", category: "team" },
    { id: "training-needs", name: "Training Needs", category: "team" },
    { id: "workload-balance", name: "Workload Balance", category: "team" }
  ];

  const savedReports = [
    {
      id: "RPT-001",
      name: "Weekly Performance Summary",
      type: "performance",
      schedule: "Weekly",
      lastGenerated: "2024-01-14",
      recipients: ["manager@company.com"]
    },
    {
      id: "RPT-002",
      name: "Monthly Operational Review",
      type: "operational",
      schedule: "Monthly",
      lastGenerated: "2024-01-01",
      recipients: ["ops@company.com", "admin@company.com"]
    },
    {
      id: "RPT-003",
      name: "Quality Metrics Daily",
      type: "quality",
      schedule: "Daily",
      lastGenerated: "2024-01-15",
      recipients: ["quality@company.com"]
    }
  ];

  const handleMetricToggle = (metricId: string) => {
    setSelectedMetrics(prev => 
      prev.includes(metricId)
        ? prev.filter(id => id !== metricId)
        : [...prev, metricId]
    );
  };

  const getMetricsByCategory = (category: string) => {
    return availableMetrics.filter(metric => metric.category === category);
  };

  // Render Order Creation Interface (for managers)
  const renderOrderCreation = () => (
    <div className="space-y-6">
      {/* Quick Actions */}
      <Card className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Quick Start</h4>
              <p className="text-sm text-blue-700">Choose a template to get started quickly</p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700">
              <Clock className="w-4 h-4 mr-1" />
              Urgent Order
            </Button>
            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700">
              <Building className="w-4 h-4 mr-1" />
              Bulk Order
            </Button>
            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700">
              <Star className="w-4 h-4 mr-1" />
              Custom Order
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Order Type Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Select Order Type
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {orderTypes.map((type) => (
              <div 
                key={type.id}
                className="p-4 border rounded-lg cursor-pointer hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 transition-colors"
                onClick={() => toast.success(`${type.name} selected`, { description: "Starting order creation..." })}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <type.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{type.name}</div>
                    <div className="text-sm text-muted-foreground mb-2">{type.description}</div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        <Timer className="w-3 h-3 mr-1" />
                        {type.estimatedTime}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Merchant Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            Merchant Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="merchantName">Merchant Name *</Label>
              <Input
                id="merchantName"
                placeholder="Enter merchant name"
                value={orderData.merchantName}
                onChange={(e) => setOrderData(prev => ({ ...prev, merchantName: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="merchantEmail">Email Address</Label>
              <Input
                id="merchantEmail"
                type="email"
                placeholder="merchant@company.com"
                value={orderData.merchantEmail}
                onChange={(e) => setOrderData(prev => ({ ...prev, merchantEmail: e.target.value }))}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="merchantPhone">Phone Number</Label>
              <Input
                id="merchantPhone"
                placeholder="+1 (555) 123-4567"
                value={orderData.merchantPhone}
                onChange={(e) => setOrderData(prev => ({ ...prev, merchantPhone: e.target.value }))}
              />
            </div>
            <div>
              <Label>Priority Level</Label>
              <Select value={orderData.priority} onValueChange={(value) => 
                setOrderData(prev => ({ ...prev, priority: value }))
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">🟢 Low Priority</SelectItem>
                  <SelectItem value="medium">🟡 Medium Priority</SelectItem>
                  <SelectItem value="high">🟠 High Priority</SelectItem>
                  <SelectItem value="urgent">🔴 Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5" />
            Order Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="expectedDelivery">Expected Delivery</Label>
              <Input
                id="expectedDelivery"
                type="datetime-local"
                value={orderData.expectedDelivery}
                onChange={(e) => setOrderData(prev => ({ ...prev, expectedDelivery: e.target.value }))}
              />
            </div>
            <div>
              <Label>Order Status</Label>
              <Select defaultValue="validation">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="validation">🔍 Validation</SelectItem>
                  <SelectItem value="picking">📦 Ready for Picking</SelectItem>
                  <SelectItem value="priority">⚡ Priority Queue</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="specialInstructions">Special Instructions</Label>
            <Textarea
              id="specialInstructions"
              placeholder="Any special handling instructions, delivery notes, or merchant requirements..."
              rows={3}
              value={orderData.specialInstructions}
              onChange={(e) => setOrderData(prev => ({ ...prev, specialInstructions: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Recent Orders for Reference */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={false}
            error={error ? toAppError(error) : null}
            skeletonType="list"
            skeletonCount={3}
            emptyState={{
              icon: Activity,
              title: "No Recent Orders",
              description: "No recent orders to display",
              variant: "default" as const,
            }}
          >
            <div className="space-y-3">
              {[
                { id: "ORD-2024-156", merchant: "TechCorp Solutions", items: 12, status: "completed", time: "2 hours ago" },
                { id: "ORD-2024-155", merchant: "Retail Express", items: 8, status: "processing", time: "4 hours ago" },
                { id: "ORD-2024-154", merchant: "Quick Mart", items: 15, status: "completed", time: "1 day ago" }
              ].map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                    <Hash className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium">{order.id}</div>
                    <div className="text-sm text-muted-foreground">{order.merchant} • {order.items} items</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`text-xs ${
                    order.status === "completed" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400"
                  }`}>
                    {order.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{order.time}</span>
                </div>
              </div>
              ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  // Render Task Creation Interface (for fulfillment staff)
  const renderTaskCreation = () => (
    <div className="space-y-6">
      {/* Personal Dashboard */}
      <Card className="border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>  
              <div>
                <h4 className="font-medium text-green-900">John Smith</h4>
                <p className="text-sm text-green-700">Fulfillment Specialist • Zone A</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-900">8</div>
              <div className="text-xs text-green-700">Active Tasks</div>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-transparent dark:bg-green-950/200 rounded-full"></div>
              <span className="text-green-700">5 Completed Today</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-transparent dark:bg-blue-950/200 rounded-full"></div>
              <span className="text-green-700">3 In Progress</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Task Templates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Quick Create
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {taskCategories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="h-auto p-4 flex flex-col gap-2"
                onClick={() => {
                  setTaskData(prev => ({ ...prev, category: category.id, title: category.name }));
                  toast.success(`${category.name} template selected`);
                }}
              >
                <category.icon className="w-6 h-6 text-muted-foreground" />
                <span className="text-sm font-medium">{category.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Task Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5" />
            Task Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="taskTitle">Task Title *</Label>
            <Input
              id="taskTitle"
              placeholder="Enter task title"
              value={taskData.title}
              onChange={(e) => setTaskData(prev => ({ ...prev, title: e.target.value }))}
            />
          </div>
          <div>
            <Label htmlFor="taskDescription">Description</Label>
            <Textarea
              id="taskDescription"
              placeholder="Describe what needs to be done..."
              rows={3}
              value={taskData.description}
              onChange={(e) => setTaskData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Priority</Label>
              <Select value={taskData.priority} onValueChange={(value) => 
                setTaskData(prev => ({ ...prev, priority: value }))
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">🟢 Low</SelectItem>
                  <SelectItem value="medium">🟡 Medium</SelectItem>
                  <SelectItem value="high">🟠 High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={taskData.dueDate}
                onChange={(e) => setTaskData(prev => ({ ...prev, dueDate: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="estimatedTime">Est. Time (min)</Label>
              <Input
                id="estimatedTime"
                type="number"
                placeholder="30"
                value={taskData.estimatedTime}
                onChange={(e) => setTaskData(prev => ({ ...prev, estimatedTime: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* My Recent Tasks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            My Recent Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: "TASK-001", title: "Pick Order ORD-2024-156", category: "picking", status: "completed", time: "30 min", completedAt: "1 hour ago" },
              { id: "TASK-002", title: "Quality Check - Zone A", category: "quality", status: "in-progress", time: "15 min", completedAt: null },
              { id: "TASK-003", title: "Inventory Count - Aisle B", category: "inventory", status: "completed", time: "45 min", completedAt: "3 hours ago" }
            ].map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    task.status === "completed" ? "bg-transparent dark:bg-green-950/30" : "bg-transparent dark:bg-blue-950/30"
                  }`}>
                    {task.category === "picking" && <Scan className="w-4 h-4 text-muted-foreground" />}
                    {task.category === "quality" && <Eye className="w-4 h-4 text-muted-foreground" />}
                    {task.category === "inventory" && <ClipboardCheck className="w-4 h-4 text-muted-foreground" />}
                  </div>
                  <div>
                    <div className="font-medium">{task.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {task.time} • {task.completedAt || "In progress"}
                    </div>
                  </div>
                </div>
                <Badge className={`text-xs ${
                  task.status === "completed" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400"
                }`}>
                  {task.status === "completed" ? "✓ Done" : "In Progress"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Productivity Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Today's Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-xl font-bold text-green-600">5</div>
              <div className="text-xs text-green-700">Completed</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="text-xl font-bold text-blue-600">3</div>
              <div className="text-xs text-blue-700">Active</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
              <div className="text-xl font-bold text-purple-600">2.5h</div>
              <div className="text-xs text-purple-700">Time Saved</div>
            </div>
            <div className="text-center p-3 bg-transparent dark:bg-orange-950/20 rounded-lg">
              <div className="text-xl font-bold text-orange-600">94%</div>
              <div className="text-xs text-orange-700">Efficiency</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderReportGeneration = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Select Report Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {reportTypes.map((type) => (
            <div 
              key={type.id}
              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                reportType === type.id
                  ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                  : 'border-border hover:border-border'
              }`}
              onClick={() => {
                setReportType(type.id);
                setSelectedMetrics(type.metrics);
              }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <type.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground">{type.name}</div>
                  <div className="text-sm text-muted-foreground">{type.description}</div>
                </div>
                {reportType === type.id && (
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {reportType && (
        <Card>
          <CardHeader>
            <CardTitle>Report Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Date Range</Label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="yesterday">Yesterday</SelectItem>
                    <SelectItem value="last-week">Last 7 Days</SelectItem>
                    <SelectItem value="last-month">Last 30 Days</SelectItem>
                    <SelectItem value="last-quarter">Last Quarter</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Format</Label>
                <Select value={reportFormat} onValueChange={setReportFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Report</SelectItem>
                    <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem value="csv">CSV Data</SelectItem>
                    <SelectItem value="json">JSON Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Filters</Label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Priority</Label>
                  <Select value={customFilters.priority} onValueChange={(value) => 
                    setCustomFilters(prev => ({ ...prev, priority: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={customFilters.status} onValueChange={(value) => 
                    setCustomFilters(prev => ({ ...prev, status: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="validation">Validation</SelectItem>
                      <SelectItem value="picking">Picking</SelectItem>
                      <SelectItem value="packing">Packing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {reportType && (
        <Card>
          <CardHeader>
            <CardTitle>Metrics Selection</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {getMetricsByCategory(reportTypes.find(t => t.id === reportType)?.metrics[0].split('-')[0] || '').length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {getMetricsByCategory(
                    availableMetrics.find(m => selectedMetrics.includes(m.id))?.category || 'performance'
                  ).map((metric) => (
                    <div key={metric.id} className="flex items-center gap-2">
                      <Checkbox
                        checked={selectedMetrics.includes(metric.id)}
                        onCheckedChange={() => handleMetricToggle(metric.id)}
                      />
                      <span className="text-sm">{metric.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {reportType && (
        <Card>
          <CardHeader>
            <CardTitle>Delivery Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="emailRecipients">Email Recipients</Label>
              <Input
                id="emailRecipients"
                placeholder="Enter email addresses separated by commas"
                value={emailRecipients}
                onChange={(e) => setEmailRecipients(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Schedule Report</Label>
                <p className="text-sm text-muted-foreground">Automatically generate and send this report</p>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={scheduleEnabled}
                  onCheckedChange={setScheduleEnabled}
                />
                {scheduleEnabled && (
                  <Select defaultValue="weekly">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderSavedReports = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Saved Reports</h3>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4 mr-2" />
          Manage Templates
        </Button>
      </div>

      <div className="space-y-3">
        {savedReports.map((report) => (
          <Card key={report.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{report.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {reportTypes.find(t => t.id === report.type)?.name}
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {report.schedule}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                <div>
                  <span className="text-muted-foreground">Last Generated:</span>
                  <div className="font-medium">{report.lastGenerated}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Recipients:</span>
                  <div className="font-medium">{report.recipients.length} recipients</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button size="sm" variant="outline">
                  <Eye className="w-4 h-4 mr-1" />
                  Preview
                </Button>
                <Button size="sm" variant="outline">
                  <Send className="w-4 h-4 mr-1" />
                  Send Now
                </Button>
                <Button size="sm" variant="outline">
                  <Settings className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-foreground">1,247</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs font-medium text-green-600">+12.5%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-blue-950/30 flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Fulfillment</p>
                <p className="text-2xl font-bold text-foreground">98 min</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs font-medium text-green-600">-5.2%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-green-950/30 flex items-center justify-center">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">SLA Compliance</p>
                <p className="text-2xl font-bold text-foreground">94.2%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-xs font-medium text-green-600">+2.1%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-purple-950/30 flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Error Rate</p>
                <p className="text-2xl font-bold text-foreground">0.8%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-red-600 rotate-180" />
                  <span className="text-xs font-medium text-red-600">-0.3%</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-transparent dark:bg-red-950/30 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Order Volume Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-muted rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Order volume chart would be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance by Stage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Picking</span>
                <span className="text-sm text-muted-foreground">28.5 min avg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Packing</span>
                <span className="text-sm text-muted-foreground">12.3 min avg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Shipping</span>
                <span className="text-sm text-muted-foreground">45.2 min avg</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-4xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[90vw] max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <dialogConfig.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{dialogConfig.title}</h2>
              <p className="text-sm text-muted-foreground">{dialogConfig.description}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                {/* Role-specific tabs */}
                {hasFullAccess && (
                  <TabsList className="grid grid-cols-4 w-full mb-6">
                    <TabsTrigger value="generate" className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Generate Report
                    </TabsTrigger>
                    <TabsTrigger value="saved" className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Saved Reports
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      Analytics
                    </TabsTrigger>
                    <TabsTrigger value="system" className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      System
                    </TabsTrigger>
                  </TabsList>
                )}

                {hasManagerAccess && !hasFullAccess && (
                  <TabsList className="grid grid-cols-3 w-full mb-6">
                    <TabsTrigger value="create-order" className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Create Order
                    </TabsTrigger>
                    <TabsTrigger value="manage-orders" className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      Manage Orders
                    </TabsTrigger>
                    <TabsTrigger value="team-reports" className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Team Reports
                    </TabsTrigger>
                  </TabsList>
                )}

                {!hasManagerAccess && (
                  <TabsList className="grid grid-cols-3 w-full mb-6">
                    <TabsTrigger value="new-task" className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      New Task
                    </TabsTrigger>
                    <TabsTrigger value="my-tasks" className="flex items-center gap-2">
                      <ClipboardCheck className="w-4 h-4" />
                      My Tasks
                    </TabsTrigger>
                    <TabsTrigger value="performance" className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      Performance
                    </TabsTrigger>
                  </TabsList>
                )}

                {/* Admin Content */}
                {hasFullAccess && (
                  <>
                    <TabsContent value="generate">{renderReportGeneration()}</TabsContent>
                    <TabsContent value="saved">{renderSavedReports()}</TabsContent>
                    <TabsContent value="analytics">{renderAnalytics()}</TabsContent>
                    <TabsContent value="system">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Settings className="w-5 h-5" />
                            System Configuration
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button variant="outline" className="h-auto p-4 justify-start">
                              <div className="flex items-center gap-3">
                                <Bell className="w-5 h-5 text-muted-foreground" />
                                <div className="text-left">
                                  <div className="font-medium">Alert Settings</div>
                                  <div className="text-sm text-muted-foreground">Configure system alerts</div>
                                </div>
                              </div>
                            </Button>
                            <Button variant="outline" className="h-auto p-4 justify-start">
                              <div className="flex items-center gap-3">
                                <Users className="w-5 h-5 text-muted-foreground" />
                                <div className="text-left">
                                  <div className="font-medium">User Management</div>
                                  <div className="text-sm text-muted-foreground">Manage user roles</div>
                                </div>
                              </div>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </>
                )}

                {/* Manager Content */}
                {hasManagerAccess && !hasFullAccess && (
                  <>
                    <TabsContent value="create-order">{renderOrderCreation()}</TabsContent>
                    <TabsContent value="manage-orders">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Package className="w-5 h-5" />
                            Order Management
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-center py-8">
                            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-foreground mb-2">Order Management Tools</h3>
                            <p className="text-muted-foreground mb-4">Manage active orders, assign tasks, and monitor progress</p>
                            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                              View All Orders
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="team-reports">{renderAnalytics()}</TabsContent>
                  </>
                )}

                {/* Staff Content */}
                {!hasManagerAccess && (
                  <>
                    <TabsContent value="new-task">{renderTaskCreation()}</TabsContent>
                    <TabsContent value="my-tasks">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <ClipboardCheck className="w-5 h-5" />
                            My Active Tasks
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-center py-8">
                            <ClipboardCheck className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-foreground mb-2">Task Management</h3>
                            <p className="text-muted-foreground mb-4">View and manage your assigned tasks</p>
                            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                              View My Tasks
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="performance">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5" />
                            My Performance
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
                              <div className="text-2xl font-bold text-green-600">24</div>
                              <div className="text-sm text-green-700">Tasks This Week</div>
                            </div>
                            <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                              <div className="text-2xl font-bold text-blue-600">94%</div>
                              <div className="text-sm text-blue-700">Efficiency Rate</div>
                            </div>
                            <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg">
                              <div className="text-2xl font-bold text-purple-600">18m</div>
                              <div className="text-sm text-purple-700">Avg Task Time</div>
                            </div>
                            <div className="text-center p-4 bg-transparent dark:bg-orange-950/20 rounded-lg">
                              <div className="text-2xl font-bold text-orange-600">⭐</div>
                              <div className="text-sm text-orange-700">Top Performer</div>
                            </div>
                          </div>
                          <Progress value={94} className="h-3 mb-2" />
                          <p className="text-sm text-muted-foreground text-center">Weekly Performance Goal: 94%</p>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </>
                )}
              </Tabs>
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        <div className="border-t p-6">
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            
            {/* Role-specific action buttons */}
            <div className="flex gap-2">
              {/* Admin Report Generation */}
              {hasFullAccess && activeTab === "generate" && reportType && (
                <>
                  <Button variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                    onClick={() => toast.success("Report generated!", { description: "Report has been created and sent to recipients" })}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </>
              )}

              {/* Manager Order Creation */}  
              {hasManagerAccess && !hasFullAccess && activeTab === "create-order" && (
                <>
                  <Button variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview Order
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                    onClick={() => toast.success("Order created!", { description: "Order has been created and added to the queue" })}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Order
                  </Button>
                </>
              )}

              {/* Staff Task Creation */}
              {!hasManagerAccess && activeTab === "new-task" && (
                <>
                  <Button variant="outline">
                    <Timer className="w-4 h-4 mr-2" />
                    Set Reminder
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                    onClick={() => toast.success("Task created!", { description: "Task has been added to your personal task list" })}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Task
                  </Button>
                </>
              )}

              {/* General Help Button */}
              <Button variant="outline">
                <Info className="w-4 h-4 mr-2" />
                Help
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
