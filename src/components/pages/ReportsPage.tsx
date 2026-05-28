import { useState, useEffect, useMemo } from "react";
import {
  BarChart3,
  Search,
  Filter,
  Plus,
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  Activity,
  LineChart,
  FileText,
  Eye,
  Share2,
  RefreshCw,
  Target,
  Clock,
  Users,
  Package,
  Truck,
  Monitor,
  DollarSign,
  Percent,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  Settings,
  ChevronDown,
  ChevronRight,
  Info,
  Zap,
  Building,
  Layers,
  PieChart,
  ArrowUp,
  ArrowDown,
  Minus,
  MoreVertical,
  ExternalLink,
  Database,
  Timer,
  UserCheck,
  ShoppingCart,
  Shield,
  Archive,
  XCircle,
  Star,
  Gauge,
  Briefcase,
  MapPin,
  Award,
  RotateCcw,
  Warehouse,
  TrendingUp as TrendingUpIcon,
  BarChart
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { Separator } from "../ui/separator";
import { UserRole } from "../../App";
import { toast } from "sonner";

// Import chart components
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  Legend,
  Tooltip as RechartsTooltip,
  Pie
} from 'recharts';

// Import flow components
import { AsyncDataContainer } from "../ui/async-data-container";

// Import API hooks for reports data
import {
  useStaffProductivity,
  useSLAPerformance,
  useScheduledReports
} from "../../hooks/useDashboard";

interface ReportsPageProps {
  currentRole: UserRole;
}

interface MetricCard {
  id: string;
  title: string;
  value: string | number;
  change: string;
  trend: string;
  period: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  priority: string;
}

interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: number | string, row: Record<string, unknown>) => React.ReactNode;
}

interface WorkforceRow {
  name: string;
  hoursWorked: number;
  scheduledHours: number;
  overtime: number;
  leaveStatus: number;
}

interface DataSet {
  [key: string]: unknown;
  '1d'?: unknown;
  '7d'?: unknown;
  '30d'?: unknown;
  '90d'?: unknown;
}

// ==========================================
// MANAGER LEVEL DATA - OPERATIONAL REPORTS
// ==========================================

// Manager Order Processing Data by Time Range
const managerOrderProcessingData = {
  '1d': [
    { name: '00:00', cancelled: 2, shipped: 18, toDo: 5, inProgress: 8, blocked: 1 },
    { name: '03:00', cancelled: 1, shipped: 14, toDo: 4, inProgress: 6, blocked: 0 },
    { name: '06:00', cancelled: 2, shipped: 24, toDo: 7, inProgress: 10, blocked: 1 },
    { name: '09:00', cancelled: 3, shipped: 35, toDo: 10, inProgress: 15, blocked: 2 },
    { name: '12:00', cancelled: 2, shipped: 42, toDo: 12, inProgress: 18, blocked: 1 },
    { name: '15:00', cancelled: 2, shipped: 30, toDo: 8, inProgress: 12, blocked: 1 },
    { name: '18:00', cancelled: 1, shipped: 23, toDo: 6, inProgress: 9, blocked: 1 },
    { name: '21:00', cancelled: 1, shipped: 12, toDo: 3, inProgress: 5, blocked: 0 }
  ],
  '7d': [
    { name: 'Mon', cancelled: 12, shipped: 145, toDo: 35, inProgress: 58, blocked: 7 },
    { name: 'Tue', cancelled: 10, shipped: 156, toDo: 38, inProgress: 62, blocked: 5 },
    { name: 'Wed', cancelled: 8, shipped: 142, toDo: 32, inProgress: 54, blocked: 6 },
    { name: 'Thu', cancelled: 11, shipped: 163, toDo: 40, inProgress: 65, blocked: 6 },
    { name: 'Fri', cancelled: 9, shipped: 178, toDo: 45, inProgress: 70, blocked: 5 },
    { name: 'Sat', cancelled: 7, shipped: 152, toDo: 36, inProgress: 60, blocked: 4 },
    { name: 'Sun', cancelled: 3, shipped: 63, toDo: 15, inProgress: 25, blocked: 2 }
  ],
  '30d': [
    { name: 'Week 1', cancelled: 85, shipped: 1120, toDo: 268, inProgress: 445, blocked: 38 },
    { name: 'Week 2', cancelled: 76, shipped: 1285, toDo: 312, inProgress: 520, blocked: 30 },
    { name: 'Week 3', cancelled: 92, shipped: 1398, toDo: 335, inProgress: 558, blocked: 42 },
    { name: 'Week 4', cancelled: 70, shipped: 1215, toDo: 290, inProgress: 485, blocked: 34 }
  ],
  '90d': [
    { name: 'Month 1', cancelled: 254, shipped: 3568, toDo: 845, inProgress: 1410, blocked: 123 },
    { name: 'Month 2', cancelled: 238, shipped: 3825, toDo: 912, inProgress: 1520, blocked: 115 },
    { name: 'Month 3', cancelled: 221, shipped: 4012, toDo: 958, inProgress: 1595, blocked: 108 }
  ]
};

const managerInventoryMetrics = {
  '1d': [
    {
      id: "total_inventory_cost",
      title: "Total Inventory Cost",
      value: "$847.2K",
      change: "+0.2%",
      trend: "up",
      period: "vs yesterday",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-950/30",
      priority: "High"
    },
    {
      id: "inventory_received",
      title: "Inventory Received",
      value: "234",
      change: "+12",
      trend: "up",
      period: "today",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-950/30",
      priority: "High"
    },
    {
      id: "shipped",
      title: "Shipped",
      value: "186",
      change: "+8",
      trend: "up",
      period: "today",
      icon: Truck,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-950/30",
      priority: "High"
    },
    {
      id: "damaged_inventory",
      title: "Damaged Inventory",
      value: "12",
      change: "+3",
      trend: "up",
      period: "vs yesterday",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-950/30",
      priority: "High"
    },
    {
      id: "reorder_alerts",
      title: "Items Below Reorder Level",
      value: "18",
      change: "-2",
      trend: "down",
      period: "vs yesterday",
      icon: AlertTriangle,
      color: "text-amber-600",
      bgColor: "bg-amber-100 dark:bg-amber-950/30",
      priority: "Medium"
    }
  ],
  '7d': [
    {
      id: "total_inventory_cost",
      title: "Total Inventory Cost",
      value: "$847.2K",
      change: "+5.2%",
      trend: "up",
      period: "vs last week",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-950/30",
      priority: "High"
    },
    {
      id: "inventory_received",
      title: "Inventory Received",
      value: "1,645",
      change: "+87",
      trend: "up",
      period: "this week",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-950/30",
      priority: "High"
    },
    {
      id: "shipped",
      title: "Shipped",
      value: "1,312",
      change: "+52",
      trend: "up",
      period: "this week",
      icon: Truck,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-950/30",
      priority: "High"
    },
    {
      id: "damaged_inventory",
      title: "Damaged Inventory",
      value: "45",
      change: "+8",
      trend: "up",
      period: "vs last week",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-950/30",
      priority: "High"
    },
    {
      id: "reorder_alerts",
      title: "Items Below Reorder Level",
      value: "18",
      change: "-7",
      trend: "down",
      period: "vs last week",
      icon: AlertTriangle,
      color: "text-amber-600",
      bgColor: "bg-amber-100 dark:bg-amber-950/30",
      priority: "Medium"
    }
  ],
  '30d': [
    {
      id: "total_inventory_cost",
      title: "Total Inventory Cost",
      value: "$847.2K",
      change: "+12.8%",
      trend: "up",
      period: "vs last month",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-950/30",
      priority: "High"
    },
    {
      id: "inventory_received",
      title: "Inventory Received",
      value: "7,124",
      change: "+385",
      trend: "up",
      period: "this month",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-950/30",
      priority: "High"
    },
    {
      id: "shipped",
      title: "Shipped",
      value: "5,698",
      change: "+212",
      trend: "up",
      period: "this month",
      icon: Truck,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-950/30",
      priority: "High"
    },
    {
      id: "damaged_inventory",
      title: "Damaged Inventory",
      value: "178",
      change: "+23",
      trend: "up",
      period: "vs last month",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-950/30",
      priority: "High"
    },
    {
      id: "reorder_alerts",
      title: "Items Below Reorder Level",
      value: "18",
      change: "-12",
      trend: "down",
      period: "vs last month",
      icon: AlertTriangle,
      color: "text-amber-600",
      bgColor: "bg-amber-100 dark:bg-amber-950/30",
      priority: "Medium"
    }
  ],
  '90d': [
    {
      id: "total_inventory_cost",
      title: "Total Inventory Cost",
      value: "$847.2K",
      change: "+18.5%",
      trend: "up",
      period: "vs 3 months ago",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-950/30",
      priority: "High"
    },
    {
      id: "inventory_received",
      title: "Inventory Received",
      value: "21,485",
      change: "+1,245",
      trend: "up",
      period: "this quarter",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-950/30",
      priority: "High"
    },
    {
      id: "shipped",
      title: "Shipped",
      value: "17,245",
      change: "+892",
      trend: "up",
      period: "this quarter",
      icon: Truck,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-950/30",
      priority: "High"
    },
    {
      id: "damaged_inventory",
      title: "Damaged Inventory",
      value: "512",
      change: "+67",
      trend: "up",
      period: "vs last quarter",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-950/30",
      priority: "High"
    },
    {
      id: "reorder_alerts",
      title: "Items Below Reorder Level",
      value: "18",
      change: "-25",
      trend: "down",
      period: "vs last quarter",
      icon: AlertTriangle,
      color: "text-amber-600",
      bgColor: "bg-amber-100 dark:bg-amber-950/30",
      priority: "Medium"
    }
  ]
};

// Additional inventory analytics data
const managerInventoryCategoryData = [
  { category: "POS Terminals", units: 234, value: "$187.2K", turnover: "5.2x", performance: "excellent" },
  { category: "Printers", units: 189, value: "$28.4K", turnover: "6.8x", performance: "excellent" },
  { category: "Scanners", units: 456, value: "$40.6K", turnover: "4.1x", performance: "good" },
  { category: "Cash Drawers", units: 78, value: "$5.9K", turnover: "3.2x", performance: "fair" },
  { category: "Payment Processors", units: 145, value: "$289.7K", turnover: "7.1x", performance: "excellent" },
  { category: "Accessories", units: 892, value: "$15.8K", turnover: "8.9x", performance: "excellent" }
];

const managerInventoryLocationData = [
  { zone: "Zone A", utilization: 87, capacity: 450, available: 58, efficiency: "high" },
  { zone: "Zone B", utilization: 94, capacity: 380, available: 23, efficiency: "optimal" },
  { zone: "Zone C", utilization: 76, capacity: 290, available: 70, efficiency: "good" },
  { zone: "Zone D", utilization: 82, capacity: 220, available: 40, efficiency: "good" }
];

const managerWorkforceData = {
  '1d': [
    { 
      id: 'W001', 
      name: 'Sarah Chen', 
      orders: 32, 
      accuracy: 99.2, 
      avgTime: 1.8, 
      hoursWorked: 8.0, 
      scheduledHours: 8,
      overtime: 0.5,
      attendance: 100,
      leaveStatus: 0,
      nextLeave: 'Oct 5-7, 2025'
    },
    { 
      id: 'W002', 
      name: 'John Smith', 
      orders: 28, 
      accuracy: 98.8, 
      avgTime: 2.1, 
      hoursWorked: 8.0, 
      scheduledHours: 8,
      overtime: 0,
      attendance: 100,
      leaveStatus: 0,
      nextLeave: 'None'
    },
    { 
      id: 'W003', 
      name: 'Maria Garcia', 
      orders: 35, 
      accuracy: 99.0, 
      avgTime: 1.9, 
      hoursWorked: 7.5, 
      scheduledHours: 8,
      overtime: 0,
      attendance: 94,
      leaveStatus: 0,
      nextLeave: 'Sep 25, 2025'
    },
    { 
      id: 'W004', 
      name: 'David Kim', 
      orders: 18, 
      accuracy: 97.5, 
      avgTime: 3.2, 
      hoursWorked: 8.0, 
      scheduledHours: 8,
      overtime: 0,
      attendance: 100,
      leaveStatus: 0,
      nextLeave: 'Oct 12, 2025'
    },
    { 
      id: 'W005', 
      name: 'Lisa Wong', 
      orders: 26, 
      accuracy: 98.9, 
      avgTime: 2.0, 
      hoursWorked: 8.5, 
      scheduledHours: 8,
      overtime: 0.5,
      attendance: 100,
      leaveStatus: 0,
      nextLeave: 'None'
    }
  ],
  '7d': [
    { 
      id: 'W001', 
      name: 'Sarah Chen', 
      orders: 156, 
      accuracy: 99.2, 
      avgTime: 1.8, 
      hoursWorked: 38.5, 
      scheduledHours: 40,
      overtime: 2.5,
      attendance: 95.2,
      leaveStatus: 1,
      nextLeave: 'Oct 5-7, 2025'
    },
    { 
      id: 'W002', 
      name: 'John Smith', 
      orders: 142, 
      accuracy: 98.8, 
      avgTime: 2.1, 
      hoursWorked: 40.0, 
      scheduledHours: 40,
      overtime: 0,
      attendance: 100,
      leaveStatus: 0,
      nextLeave: 'None'
    },
    { 
      id: 'W003', 
      name: 'Maria Garcia', 
      orders: 168, 
      accuracy: 99.0, 
      avgTime: 1.9, 
      hoursWorked: 36.0, 
      scheduledHours: 40,
      overtime: 0,
      attendance: 90.0,
      leaveStatus: 2,
      nextLeave: 'Sep 25, 2025'
    },
    { 
      id: 'W004', 
      name: 'David Kim', 
      orders: 89, 
      accuracy: 97.5, 
      avgTime: 3.2, 
      hoursWorked: 35.0, 
      scheduledHours: 40,
      overtime: 0,
      attendance: 87.5,
      leaveStatus: 3,
      nextLeave: 'Oct 12, 2025'
    },
    { 
      id: 'W005', 
      name: 'Lisa Wong', 
      orders: 134, 
      accuracy: 98.9, 
      avgTime: 2.0, 
      hoursWorked: 42.0, 
      scheduledHours: 40,
      overtime: 2.0,
      attendance: 97.5,
      leaveStatus: 0,
      nextLeave: 'None'
    }
  ],
  '30d': [
    { 
      id: 'W001', 
      name: 'Sarah Chen', 
      orders: 687, 
      accuracy: 99.1, 
      avgTime: 1.8, 
      hoursWorked: 164, 
      scheduledHours: 160,
      overtime: 12,
      attendance: 96.5,
      leaveStatus: 3,
      nextLeave: 'Oct 5-7, 2025'
    },
    { 
      id: 'W002', 
      name: 'John Smith', 
      orders: 623, 
      accuracy: 98.9, 
      avgTime: 2.1, 
      hoursWorked: 160, 
      scheduledHours: 160,
      overtime: 4,
      attendance: 98.8,
      leaveStatus: 0,
      nextLeave: 'None'
    },
    { 
      id: 'W003', 
      name: 'Maria Garcia', 
      orders: 734, 
      accuracy: 99.0, 
      avgTime: 1.9, 
      hoursWorked: 152, 
      scheduledHours: 160,
      overtime: 2,
      attendance: 92.3,
      leaveStatus: 5,
      nextLeave: 'Sep 25, 2025'
    },
    { 
      id: 'W004', 
      name: 'David Kim', 
      orders: 423, 
      accuracy: 97.8, 
      avgTime: 3.1, 
      hoursWorked: 148, 
      scheduledHours: 160,
      overtime: 0,
      attendance: 89.2,
      leaveStatus: 8,
      nextLeave: 'Oct 12, 2025'
    },
    { 
      id: 'W005', 
      name: 'Lisa Wong', 
      orders: 598, 
      accuracy: 98.7, 
      avgTime: 2.0, 
      hoursWorked: 168, 
      scheduledHours: 160,
      overtime: 8,
      attendance: 96.8,
      leaveStatus: 1,
      nextLeave: 'None'
    }
  ],
  '90d': [
    { 
      id: 'W001', 
      name: 'Sarah Chen', 
      orders: 2156, 
      accuracy: 99.0, 
      avgTime: 1.8, 
      hoursWorked: 492, 
      scheduledHours: 480,
      overtime: 35,
      attendance: 95.8,
      leaveStatus: 9,
      nextLeave: 'Oct 5-7, 2025'
    },
    { 
      id: 'W002', 
      name: 'John Smith', 
      orders: 1987, 
      accuracy: 98.8, 
      avgTime: 2.1, 
      hoursWorked: 480, 
      scheduledHours: 480,
      overtime: 12,
      attendance: 98.2,
      leaveStatus: 2,
      nextLeave: 'None'
    },
    { 
      id: 'W003', 
      name: 'Maria Garcia', 
      orders: 2234, 
      accuracy: 98.9, 
      avgTime: 1.9, 
      hoursWorked: 468, 
      scheduledHours: 480,
      overtime: 8,
      attendance: 93.1,
      leaveStatus: 12,
      nextLeave: 'Sep 25, 2025'
    },
    { 
      id: 'W004', 
      name: 'David Kim', 
      orders: 1456, 
      accuracy: 97.6, 
      avgTime: 3.2, 
      hoursWorked: 456, 
      scheduledHours: 480,
      overtime: 2,
      attendance: 88.7,
      leaveStatus: 18,
      nextLeave: 'Oct 12, 2025'
    },
    { 
      id: 'W005', 
      name: 'Lisa Wong', 
      orders: 1823, 
      accuracy: 98.6, 
      avgTime: 2.0, 
      hoursWorked: 498, 
      scheduledHours: 480,
      overtime: 18,
      attendance: 96.2,
      leaveStatus: 4,
      nextLeave: 'None'
    }
  ]
};

const managerOrderMetrics = {
  '1d': [
    { name: 'Orders Processed Today', value: '251', change: '+3.2%', trend: 'up', icon: 'package' },
    { name: 'Order Completion Rate', value: '96.0%', change: '+1.8%', trend: 'up', icon: 'check-circle' },
    { name: 'Average Processing Time', value: '19.7 min', change: '-2.1%', trend: 'down', icon: 'clock' },
    { name: 'Order Accuracy Rate', value: '98.8%', change: '+0.2%', trend: 'up', icon: 'target' }
  ],
  '7d': [
    { name: 'Orders Processed This Week', value: '1,247', change: '+8.2%', trend: 'up', icon: 'package' },
    { name: 'Order Completion Rate', value: '96.8%', change: '+2.1%', trend: 'up', icon: 'check-circle' },
    { name: 'Average Processing Time', value: '18.3 min', change: '-4.5%', trend: 'down', icon: 'clock' },
    { name: 'Order Accuracy Rate', value: '99.1%', change: '+0.3%', trend: 'up', icon: 'target' }
  ],
  '30d': [
    { name: 'Orders Processed This Month', value: '6,402', change: '+12.4%', trend: 'up', icon: 'package' },
    { name: 'Order Completion Rate', value: '97.2%', change: '+3.1%', trend: 'up', icon: 'check-circle' },
    { name: 'Average Processing Time', value: '17.8 min', change: '-8.2%', trend: 'down', icon: 'clock' },
    { name: 'Order Accuracy Rate', value: '99.3%', change: '+0.7%', trend: 'up', icon: 'target' }
  ],
  '90d': [
    { name: 'Orders Processed (3 Months)', value: '14,220', change: '+18.7%', trend: 'up', icon: 'package' },
    { name: 'Order Completion Rate', value: '97.5%', change: '+4.2%', trend: 'up', icon: 'check-circle' },
    { name: 'Average Processing Time', value: '17.2 min', change: '-12.3%', trend: 'down', icon: 'clock' },
    { name: 'Order Accuracy Rate', value: '99.4%', change: '+1.1%', trend: 'up', icon: 'target' }
  ]
};

// ==========================================
// ADMIN LEVEL DATA - STRATEGIC REPORTS
// ==========================================

// Admin Warehouse Performance Data
const adminWarehouseMetrics = [
  {
    id: "total_processed",
    title: "Total Orders Processed",
    value: "47,892",
    change: "+18.5%",
    trend: "up",
    period: "vs last quarter",
    icon: Package,
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-950/30",
    target: 45000,
    current: 47892
  },
  {
    id: "cancellation_rate",
    title: "Cancellation Rate",
    value: "2.8%",
    change: "-0.3%",
    trend: "down",
    period: "vs last month",
    icon: XCircle,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-950/30",
    target: 3.0,
    current: 2.8
  },
  {
    id: "returns_damages",
    title: "Returns & Damages",
    value: "4.1%",
    change: "+0.2%",
    trend: "up",
    period: "vs last month",
    icon: RotateCcw,
    color: "text-amber-600",
    bgColor: "bg-amber-100",
    target: 4.0,
    current: 4.1
  },
  {
    id: "sla_compliance",
    title: "Overall SLA Compliance",
    value: "96.7%",
    change: "+1.2%",
    trend: "up",
    period: "vs last quarter",
    icon: Target,
    color: "text-purple-600",
    bgColor: "bg-purple-100 dark:bg-purple-950/30",
    target: 95.0,
    current: 96.7
  }
];

const adminInventoryCostData = [
  {
    id: "inventory_valuation",
    title: "Total Inventory Value",
    value: "$2.89M",
    change: "+12.4%",
    trend: "up",
    period: "vs last quarter",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-950/30"
  },
  {
    id: "total_revenue",
    title: "Total Revenue",
    value: "$5.47M",
    change: "+18.7%",
    trend: "up",
    period: "vs last quarter",
    icon: TrendingUpIcon,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-950/30"
  },
  {
    id: "damaged_costs",
    title: "Damaged/Lost Costs",
    value: "$47.2K",
    change: "+$3.2K",
    trend: "up",
    period: "this month",
    icon: AlertTriangle,
    color: "text-amber-600",
    bgColor: "bg-amber-100"
  },
  {
    id: "supplier_sla",
    title: "Supplier SLA Compliance",
    value: "94.1%",
    change: "+2.3%",
    trend: "up",
    period: "vs last quarter",
    icon: Truck,
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-950/30"
  }
];

const adminUserRoleData = [
  { role: 'Fulfillment Staff', count: 45, productivity: 94.2, orders_per_day: 156, accuracy: 98.7 },
  { role: 'Warehouse Manager', count: 8, productivity: 96.8, orders_per_day: 89, accuracy: 99.1 },
  { role: 'Admin', count: 3, productivity: 98.1, orders_per_day: 42, accuracy: 99.5 }
];

const adminTrendData = {
  '1d': [
    { period: '00:00', processed: 234, cancellation: 2.8, returns: 4.1, sla: 96.7 },
    { period: '03:00', processed: 189, cancellation: 2.5, returns: 3.8, sla: 97.2 },
    { period: '06:00', processed: 312, cancellation: 2.9, returns: 4.0, sla: 96.5 },
    { period: '09:00', processed: 567, cancellation: 3.1, returns: 4.2, sla: 96.1 },
    { period: '12:00', processed: 634, cancellation: 2.7, returns: 3.9, sla: 97.0 },
    { period: '15:00', processed: 498, cancellation: 2.8, returns: 4.0, sla: 96.8 },
    { period: '18:00', processed: 356, cancellation: 2.6, returns: 3.7, sla: 97.3 },
    { period: '21:00', processed: 223, cancellation: 2.4, returns: 3.5, sla: 97.5 }
  ],
  '7d': [
    { period: 'Mon', processed: 2890, cancellation: 2.8, returns: 4.1, sla: 96.7 },
    { period: 'Tue', processed: 3123, cancellation: 2.6, returns: 3.9, sla: 97.1 },
    { period: 'Wed', processed: 2967, cancellation: 2.9, returns: 4.0, sla: 96.5 },
    { period: 'Thu', processed: 3245, cancellation: 2.7, returns: 3.8, sla: 97.2 },
    { period: 'Fri', processed: 3456, cancellation: 2.5, returns: 3.7, sla: 97.4 },
    { period: 'Sat', processed: 2789, cancellation: 2.4, returns: 3.6, sla: 97.6 },
    { period: 'Sun', processed: 1654, cancellation: 2.2, returns: 3.4, sla: 97.8 }
  ],
  '30d': [
    { period: 'Week 1', processed: 14250, cancellation: 3.2, returns: 4.5, sla: 95.1 },
    { period: 'Week 2', processed: 15890, cancellation: 2.9, returns: 4.2, sla: 95.8 },
    { period: 'Week 3', processed: 17642, cancellation: 2.8, returns: 4.1, sla: 96.7 },
    { period: 'Week 4', processed: 16234, cancellation: 3.1, returns: 4.3, sla: 96.2 }
  ],
  '90d': [
    { period: 'Month 1', processed: 47892, cancellation: 3.1, returns: 4.4, sla: 95.5 },
    { period: 'Month 2', processed: 52134, cancellation: 2.8, returns: 4.1, sla: 96.7 },
    { period: 'Month 3', processed: 48967, cancellation: 2.9, returns: 4.2, sla: 96.4 }
  ]
};

export function ReportsPage({ currentRole }: ReportsPageProps) {
  const [activeTab, setActiveTab] = useState(currentRole === "warehouse-manager" ? "order-processing" : "warehouse-performance");
  const [dateRange, setDateRange] = useState("7d");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // API hooks for reports data
  const {
    productivity: staffProductivity,
    isLoading: isLoadingProductivity,
    error: productivityError
  } = useStaffProductivity();

  const {
    performance: slaPerformance,
    isLoading: isLoadingSLA,
    error: slaError
  } = useSLAPerformance();

  const {
    reports: scheduledReports,
    isLoading: isLoadingScheduled,
    createReport,
    deleteReport
  } = useScheduledReports();

  // Combined loading state
  const isLoading = isLoadingProductivity || isLoadingSLA || isLoadingScheduled;
  const error = productivityError || slaError ? new Error(productivityError || slaError || '') : null;

  // Reset state when role changes
  useEffect(() => {
    const newDefaultTab = currentRole === "warehouse-manager" ? "order-processing" : "warehouse-performance";
    setActiveTab(newDefaultTab);
    setDateRange("7d");
  }, [currentRole]);

  // Dynamic data generation functions based on dateRange
  const getCostInsightsData = (range: string) => {
    const multipliers = {
      '1d': { cost: 0.033, total: 487000 / 30, period: "vs yesterday" },
      '7d': { cost: 0.23, total: 487000 * 0.23, period: "vs last week" },
      '30d': { cost: 1, total: 487000, period: "vs last month" },
      '90d': { cost: 3, total: 487000 * 3, period: "vs last quarter" }
    };
    
    const mult = multipliers[range as keyof typeof multipliers] || multipliers['7d'];
    
    return [
      {
        id: "total_operating_cost",
        title: "Total Operating Cost",
        value: `${Math.round(mult.total / 1000)}K`,
        change: "+2.3%",
        trend: "up",
        period: mult.period,
        icon: DollarSign,
        color: "text-red-600",
        bgColor: "bg-red-100 dark:bg-red-950/30"
      },
      {
        id: "cost_per_order",
        title: "Average cost per order",
        value: `${(mult.total / (range === '1d' ? 251 : range === '7d' ? 1252 : range === '30d' ? 6402 : 14216)).toFixed(2)}`,
        change: "-1.8%",
        trend: "down",
        period: mult.period,
        icon: Package,
        color: "text-green-600",
        bgColor: "bg-green-100 dark:bg-green-950/30"
      },
      {
        id: "labor_efficiency",
        title: "Labor Efficiency",
        value: range === '1d' ? "94.2%" : range === '7d' ? "93.8%" : range === '30d' ? "94.5%" : "95.1%",
        change: "+0.7%",
        trend: "up",
        period: mult.period,
        icon: Users,
        color: "text-blue-600",
        bgColor: "bg-blue-100 dark:bg-blue-950/30"
      },
      {
        id: "storage_utilization",
        title: "Storage Utilization",
        value: range === '1d' ? "82.3%" : range === '7d' ? "83.1%" : range === '30d' ? "84.7%" : "86.2%",
        change: "+1.4%",
        trend: "up",
        period: mult.period,
        icon: Warehouse,
        color: "text-purple-600",
        bgColor: "bg-purple-100 dark:bg-purple-950/30"
      }
    ];
  };

  const getWarehouseMetricsData = (range: string) => {
    const metrics = {
      '1d': {
        totalOrders: 251,
        orderGrowth: "+3.2%",
        avgProcessing: "2.3h",
        processingChange: "-8.5%",
        slaCompliance: "96.8%",
        slaChange: "+0.4%",
        qualityScore: "98.2%",
        qualityChange: "+0.3%"
      },
      '7d': {
        totalOrders: 1252,
        orderGrowth: "+8.4%",
        avgProcessing: "2.1h",
        processingChange: "-12.3%",
        slaCompliance: "97.2%",
        slaChange: "+1.1%",
        qualityScore: "98.7%",
        qualityChange: "+0.6%"
      },
      '30d': {
        totalOrders: 6402,
        orderGrowth: "+12.8%",
        avgProcessing: "1.9h",
        processingChange: "-15.7%",
        slaCompliance: "96.7%",
        slaChange: "+2.3%",
        qualityScore: "98.4%",
        qualityChange: "+1.2%"
      },
      '90d': {
        totalOrders: 14216,
        orderGrowth: "+18.3%",
        avgProcessing: "2.0h",
        processingChange: "-10.8%",
        slaCompliance: "96.4%",
        slaChange: "+3.1%",
        qualityScore: "98.9%",
        qualityChange: "+1.8%"
      }
    };

    const data = metrics[range as keyof typeof metrics] || metrics['7d'];
    const period = range === '1d' ? "vs yesterday" : range === '7d' ? "vs last week" : range === '30d' ? "vs last month" : "vs last quarter";

    return [
      {
        id: "total_orders_processed",
        title: "Total Orders Processed",
        value: data.totalOrders.toLocaleString(),
        change: data.orderGrowth,
        trend: "up",
        period: period,
        icon: Package,
        color: "text-blue-600",
        bgColor: "bg-blue-100 dark:bg-blue-950/30"
      },
      {
        id: "avg_processing_time",
        title: "Avg Processing Time",
        value: data.avgProcessing,
        change: data.processingChange,
        trend: "down",
        period: period,
        icon: Clock,
        color: "text-green-600",
        bgColor: "bg-green-100 dark:bg-green-950/30"
      },
      {
        id: "sla_compliance",
        title: "SLA Compliance Rate",
        value: data.slaCompliance,
        change: data.slaChange,
        trend: "up",
        period: period,
        icon: Target,
        color: "text-purple-600",
        bgColor: "bg-purple-100 dark:bg-purple-950/30"
      },
      {
        id: "quality_score",
        title: "Quality Score",
        value: data.qualityScore,
        change: data.qualityChange,
        trend: "up",
        period: period,
        icon: Star,
        color: "text-amber-600",
        bgColor: "bg-amber-100"
      }
    ];
  };

  const getCostTrendsData = (range: string) => {
    if (range === '1d') {
      return [
        { period: '12 AM', operatingCost: 12, revenue: 38, profit: 26, margin: 68.4 },
        { period: '3 AM', operatingCost: 9, revenue: 31, profit: 22, margin: 71.0 },
        { period: '6 AM', operatingCost: 15, revenue: 49, profit: 34, margin: 69.4 },
        { period: '9 AM', operatingCost: 22, revenue: 72, profit: 50, margin: 69.4 },
        { period: '12 PM', operatingCost: 26, revenue: 86, profit: 60, margin: 69.8 },
        { period: '3 PM', operatingCost: 19, revenue: 64, profit: 45, margin: 70.3 },
        { period: '6 PM', operatingCost: 14, revenue: 48, profit: 34, margin: 70.8 },
        { period: '9 PM', operatingCost: 8, revenue: 27, profit: 19, margin: 70.4 }
      ];
    } else if (range === '7d') {
      return [
        { period: 'Mon', operatingCost: 68, revenue: 221, profit: 153, margin: 69.2 },
        { period: 'Tue', operatingCost: 71, revenue: 234, profit: 163, margin: 69.7 },
        { period: 'Wed', operatingCost: 73, revenue: 245, profit: 172, margin: 70.2 },
        { period: 'Thu', operatingCost: 76, revenue: 256, profit: 180, margin: 70.3 },
        { period: 'Fri', operatingCost: 82, revenue: 278, profit: 196, margin: 70.5 },
        { period: 'Sat', operatingCost: 79, revenue: 267, profit: 188, margin: 70.4 },
        { period: 'Sun', operatingCost: 38, revenue: 132, profit: 94, margin: 71.2 }
      ];
    } else if (range === '30d') {
      return [
        { period: 'Week 1', operatingCost: 385, revenue: 1247, profit: 862, margin: 69.1 },
        { period: 'Week 2', operatingCost: 398, revenue: 1342, profit: 944, margin: 70.3 },
        { period: 'Week 3', operatingCost: 428, revenue: 1456, profit: 1028, margin: 70.6 },
        { period: 'Week 4', operatingCost: 445, revenue: 1512, profit: 1067, margin: 70.6 }
      ];
    } else {
      return [
        { period: 'Month 1', operatingCost: 1256, revenue: 4123, profit: 2867, margin: 69.5 },
        { period: 'Month 2', operatingCost: 1342, revenue: 4456, profit: 3114, margin: 69.9 },
        { period: 'Month 3', operatingCost: 1487, revenue: 4823, profit: 3336, margin: 69.2 }
      ];
    }
  };

  const getCostBreakdownData = (range: string) => {
    const multipliers = {
      '1d': { hardware: 8.2, shipping: 3.3, labor: 2.9, returns: 1.1, storage: 0.6, quality: 0.23 },
      '7d': { hardware: 56, shipping: 22, labor: 19, returns: 7.2, storage: 4.1, quality: 1.6 },
      '30d': { hardware: 245, shipping: 98, labor: 87, returns: 32, storage: 18, quality: 7 },
      '90d': { hardware: 735, shipping: 294, labor: 261, returns: 96, storage: 54, quality: 21 }
    };

    const mult = multipliers[range as keyof typeof multipliers] || multipliers['7d'];
    const total = Object.values(mult).reduce((a, b) => a + b, 0);

    return [
      {
        category: 'Hardware Procurement',
        cost: `${mult.hardware}K`,
        percentage: ((mult.hardware / total) * 100).toFixed(1),
        ytd: range === '90d' ? `${mult.hardware}K` : `${(mult.hardware * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
        budget: range === '90d' ? `${(mult.hardware * 0.96).toFixed(0)}K` : `${(mult.hardware * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30)) * 0.96).toFixed(0)}K`,
        variance: '+4.2%',
        varianceType: 'over' as const,
        avgPerUnit: '$312',
        trend: 'up' as const,
        change: '+5.2%'
      },
      {
        category: 'Shipping & Logistics',
        cost: `${mult.shipping}K`,
        percentage: ((mult.shipping / total) * 100).toFixed(1),
        ytd: range === '90d' ? `${mult.shipping}K` : `${(mult.shipping * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
        budget: range === '90d' ? `${(mult.shipping * 1.09).toFixed(0)}K` : `${(mult.shipping * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30)) * 1.09).toFixed(0)}K`,
        variance: '-8.3%',
        varianceType: 'under' as const,
        avgPerUnit: '$42',
        trend: 'down' as const,
        change: '-2.1%'
      },
      {
        category: 'Labor Costs',
        cost: `${mult.labor}K`,
        percentage: ((mult.labor / total) * 100).toFixed(1),
        ytd: range === '90d' ? `${mult.labor}K` : `${(mult.labor * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
        budget: range === '90d' ? `${(mult.labor * 0.98).toFixed(0)}K` : `${(mult.labor * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30)) * 0.98).toFixed(0)}K`,
        variance: '+2.3%',
        varianceType: 'over' as const,
        avgPerUnit: 'N/A',
        trend: 'up' as const,
        change: '+1.8%'
      },
      {
        category: 'Returns & RMA',
        cost: `${mult.returns}K`,
        percentage: ((mult.returns / total) * 100).toFixed(1),
        ytd: range === '90d' ? `${mult.returns}K` : `${(mult.returns * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
        budget: range === '90d' ? `${(mult.returns * 1.08).toFixed(0)}K` : `${(mult.returns * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30)) * 1.08).toFixed(0)}K`,
        variance: '-7.3%',
        varianceType: 'under' as const,
        avgPerUnit: '$89',
        trend: 'down' as const,
        change: '-0.5%'
      },
      {
        category: 'Storage & Facilities',
        cost: `${mult.storage}K`,
        percentage: ((mult.storage / total) * 100).toFixed(1),
        ytd: range === '90d' ? `${mult.storage}K` : `${(mult.storage * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
        budget: range === '90d' ? `${mult.storage}K` : `${(mult.storage * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
        variance: '0%',
        varianceType: 'on-budget' as const,
        avgPerUnit: 'N/A',
        trend: 'stable' as const,
        change: '+0.1%'
      },
      {
        category: 'Quality Control',
        cost: `${mult.quality}K`,
        percentage: ((mult.quality / total) * 100).toFixed(1),
        ytd: range === '90d' ? `${mult.quality}K` : `${(mult.quality * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
        budget: range === '90d' ? `${(mult.quality * 1.02).toFixed(1)}K` : `${(mult.quality * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30)) * 1.02).toFixed(0)}K`,
        variance: '-2.4%',
        varianceType: 'under' as const,
        avgPerUnit: 'N/A',
        trend: 'stable' as const,
        change: '0%'
      }
    ];
  };

  // Inventory Analytics Data Functions
  const getInventoryAnalyticsData = (range: string) => {
    const multipliers = {
      '1d': { value: 1842, received: 145, lowStock: 23, damaged: 8 },
      '7d': { value: 1856, received: 987, lowStock: 18, damaged: 12 },
      '30d': { value: 1923, received: 4234, lowStock: 15, damaged: 45 },
      '90d': { value: 2087, received: 12876, lowStock: 12, damaged: 134 }
    };
    
    const mult = multipliers[range as keyof typeof multipliers] || multipliers['7d'];
    
    return [
      {
        id: "total_inventory_value",
        title: "Total Inventory Value",
        value: `${mult.value}K`,
        change: "+4.2%",
        trend: "up",
        period: range === '1d' ? "vs yesterday" : range === '7d' ? "vs last week" : range === '30d' ? "vs last month" : "vs last quarter",
        icon: DollarSign,
        color: "text-blue-600",
        bgColor: "bg-blue-100 dark:bg-blue-950/30"
      },
      {
        id: "received_inventory",
        title: "Received Inventory",
        value: `${mult.received}`,
        change: "+12.4%",
        trend: "up",
        period: range === '1d' ? "vs yesterday" : range === '7d' ? "vs last week" : range === '30d' ? "vs last month" : "vs last quarter",
        icon: Package,
        color: "text-green-600",
        bgColor: "bg-green-100 dark:bg-green-950/30"
      },
      {
        id: "low_stock_items",
        title: "Low Stock Items",
        value: `${mult.lowStock}`,
        change: "-21.7%",
        trend: "down",
        period: range === '1d' ? "vs yesterday" : range === '7d' ? "vs last week" : range === '30d' ? "vs last month" : "vs last quarter",
        icon: AlertTriangle,
        color: "text-amber-600",
        bgColor: "bg-amber-100"
      },
      {
        id: "damaged_inventory",
        title: "Damaged Inventory",
        value: `${mult.damaged}`,
        change: "-15.8%",
        trend: "down",
        period: range === '1d' ? "vs yesterday" : range === '7d' ? "vs last week" : range === '30d' ? "vs last month" : "vs last quarter",
        icon: XCircle,
        color: "text-red-600",
        bgColor: "bg-red-100 dark:bg-red-950/30"
      }
    ];
  };

  const getInventoryTrendsData = (range: string) => {
    if (range === '1d') {
      return [
        { period: '12 AM', stockValue: 1835, stockLevel: 2456, turnover: 12.2, lowStock: 24 },
        { period: '3 AM', stockValue: 1838, stockLevel: 2461, turnover: 12.3, lowStock: 24 },
        { period: '6 AM', stockValue: 1831, stockLevel: 2448, turnover: 12.4, lowStock: 25 },
        { period: '9 AM', stockValue: 1827, stockLevel: 2439, turnover: 12.5, lowStock: 23 },
        { period: '12 PM', stockValue: 1822, stockLevel: 2431, turnover: 12.6, lowStock: 22 },
        { period: '3 PM', stockValue: 1834, stockLevel: 2447, turnover: 12.5, lowStock: 23 },
        { period: '6 PM', stockValue: 1840, stockLevel: 2455, turnover: 12.4, lowStock: 23 },
        { period: '9 PM', stockValue: 1842, stockLevel: 2458, turnover: 12.4, lowStock: 23 }
      ];
    } else if (range === '7d') {
      return [
        { period: 'Mon', stockValue: 1823, stockLevel: 2434, turnover: 12.6, lowStock: 21 },
        { period: 'Tue', stockValue: 1831, stockLevel: 2445, turnover: 12.7, lowStock: 20 },
        { period: 'Wed', stockValue: 1842, stockLevel: 2458, turnover: 12.8, lowStock: 19 },
        { period: 'Thu', stockValue: 1838, stockLevel: 2452, turnover: 12.9, lowStock: 18 },
        { period: 'Fri', stockValue: 1849, stockLevel: 2467, turnover: 12.9, lowStock: 18 },
        { period: 'Sat', stockValue: 1854, stockLevel: 2474, turnover: 12.8, lowStock: 18 },
        { period: 'Sun', stockValue: 1856, stockLevel: 2477, turnover: 12.8, lowStock: 18 }
      ];
    } else if (range === '30d') {
      return [
        { period: 'Week 1', stockValue: 1834, stockLevel: 2448, turnover: 12.9, lowStock: 19 },
        { period: 'Week 2', stockValue: 1872, stockLevel: 2499, turnover: 13.1, lowStock: 17 },
        { period: 'Week 3', stockValue: 1903, stockLevel: 2541, turnover: 13.3, lowStock: 16 },
        { period: 'Week 4', stockValue: 1923, stockLevel: 2568, turnover: 13.2, lowStock: 15 }
      ];
    } else {
      return [
        { period: 'Month 1', stockValue: 1867, stockLevel: 2493, turnover: 13.4, lowStock: 17 },
        { period: 'Month 2', stockValue: 1978, stockLevel: 2641, turnover: 13.9, lowStock: 14 },
        { period: 'Month 3', stockValue: 2087, stockLevel: 2786, turnover: 14.1, lowStock: 12 }
      ];
    }
  };

  const getInventoryBreakdownData = (range: string) => {
    const multipliers = {
      '1d': { terminals: 823, peripherals: 456, accessories: 312, cables: 178, misc: 73 },
      '7d': { terminals: 831, peripherals: 461, accessories: 315, cables: 176, misc: 73 },
      '30d': { terminals: 867, peripherals: 478, accessories: 329, cables: 172, misc: 77 },
      '90d': { terminals: 942, peripherals: 521, accessories: 357, cables: 187, misc: 80 }
    };

    const mult = multipliers[range as keyof typeof multipliers] || multipliers['7d'];
    const total = Object.values(mult).reduce((a, b) => a + b, 0);

    return [
      {
        category: 'POS Terminals',
        value: `${mult.terminals}K`,
        percentage: ((mult.terminals / total) * 100).toFixed(1),
        units: range === '1d' ? '187' : range === '7d' ? '189' : range === '30d' ? '198' : '215',
        avgValue: '$4,399',
        trend: 'up' as const,
        change: '+2.8%',
        daysOnHand: range === '1d' ? '14' : range === '7d' ? '13' : range === '30d' ? '12' : '11'
      },
      {
        category: 'Card Readers & Peripherals',
        value: `${mult.peripherals}K`,
        percentage: ((mult.peripherals / total) * 100).toFixed(1),
        units: range === '1d' ? '412' : range === '7d' ? '417' : range === '30d' ? '432' : '471',
        avgValue: '$1,107',
        trend: 'stable' as const,
        change: '+0.2%',
        daysOnHand: range === '1d' ? '18' : range === '7d' ? '17' : range === '30d' ? '16' : '15'
      },
      {
        category: 'Accessories & Stands',
        value: `${mult.accessories}K`,
        percentage: ((mult.accessories / total) * 100).toFixed(1),
        units: range === '1d' ? '892' : range === '7d' ? '901' : range === '30d' ? '941' : '1,021',
        avgValue: '$350',
        trend: 'up' as const,
        change: '+1.5%',
        daysOnHand: range === '1d' ? '22' : range === '7d' ? '21' : range === '30d' ? '20' : '19'
      },
      {
        category: 'Cables & Connectors',
        value: `${mult.cables}K`,
        percentage: ((mult.cables / total) * 100).toFixed(1),
        units: range === '1d' ? '1,634' : range === '7d' ? '1,617' : range === '30d' ? '1,581' : '1,719',
        avgValue: '$109',
        trend: 'down' as const,
        change: '-1.2%',
        daysOnHand: range === '1d' ? '25' : range === '7d' ? '24' : range === '30d' ? '23' : '21'
      },
      {
        category: 'Miscellaneous Hardware',
        value: `${mult.misc}K`,
        percentage: ((mult.misc / total) * 100).toFixed(1),
        units: range === '1d' ? '234' : range === '7d' ? '234' : range === '30d' ? '247' : '256',
        avgValue: '$312',
        trend: 'stable' as const,
        change: '+0.1%',
        daysOnHand: range === '1d' ? '31' : range === '7d' ? '30' : range === '30d' ? '28' : '26'
      }
    ];
  };

  const getBudgetSummaryData = (range: string) => {
    const multipliers = {
      '1d': { total: 16.3, budget: 16.5, over: 5.5, under: 5.9 },
      '7d': { total: 109.9, budget: 111, over: 37, under: 39 },
      '30d': { total: 487, budget: 524, over: 166, under: 176 },
      '90d': { total: 1461, budget: 1572, over: 498, under: 528 }
    };

    const data = multipliers[range as keyof typeof multipliers] || multipliers['7d'];

    return {
      totalSpend: `${data.total}K`,
      ytd: range === '90d' ? `${data.total}K` : `${(data.total * (90 / (range === '1d' ? 1 : range === '7d' ? 7 : 30))).toFixed(0)}K`,
      totalBudget: `${data.budget}K`,
      remaining: `${(data.budget - data.total).toFixed(0)}K`,
      overBudget: `${data.over}K`,
      underBudget: `${data.under}K`
    };
  };

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Refreshing analytics data...');
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Notify user when date range changes
  useEffect(() => {
    const rangeLabels = {
      '1d': 'Last 24 hours',
      '7d': 'Last 7 days',
      '30d': 'Last 30 days',
      '90d': 'Last 3 months'
    };
    
    if (dateRange) {
      toast.success('Date range updated', {
        description: `Now showing data for: ${rangeLabels[dateRange as keyof typeof rangeLabels]}`
      });
    }
  }, [dateRange]);

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Data refreshed successfully");
    }, 1000);
  };

  const handleExportData = (format: string) => {
    toast.success(`Exporting data as ${format}`, {
      description: "Your export will be ready shortly"
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "exceeded": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "met": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "below": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-muted text-foreground";
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  // Helper function to get data based on date range
  const getDataByDateRange = (dataSet: DataSet) => {
    return dataSet[dateRange as keyof typeof dataSet] || dataSet['7d'];
  };

  // Dynamic HRMS summary data based on date range
  const getHRMSSummaryData = () => {
    const baseData = {
      totalStaff: 5,
      attendanceRate: {
        '1d': { value: '100%', change: '+0%', period: 'today' },
        '7d': { value: '94.0%', change: '+2.1%', period: 'this week' },
        '30d': { value: '94.8%', change: '+1.5%', period: 'this month' },
        '90d': { value: '95.2%', change: '+2.8%', period: 'this quarter' }
      },
      pendingLeaves: {
        '1d': { value: '0', change: 'No new requests', period: 'today' },
        '7d': { value: '3', change: 'Awaiting approval', period: 'this week' },
        '30d': { value: '8', change: 'Monthly total', period: 'this month' },
        '90d': { value: '15', change: 'Quarterly total', period: 'this quarter' }
      },
      overtimeHours: {
        '1d': { value: '1.0h', change: 'Today only', period: 'current shift' },
        '7d': { value: '4.5h', change: 'This week', period: 'weekly total' },
        '30d': { value: '22h', change: 'Monthly total', period: 'this month' },
        '90d': { value: '57h', change: 'Quarterly total', period: 'this quarter' }
      }
    };

    return {
      attendanceRate: baseData.attendanceRate[dateRange as keyof typeof baseData.attendanceRate],
      pendingLeaves: baseData.pendingLeaves[dateRange as keyof typeof baseData.pendingLeaves],
      overtimeHours: baseData.overtimeHours[dateRange as keyof typeof baseData.overtimeHours]
    };
  };

  // Enhanced Metric Card Component
  const EnhancedMetricCard = ({ metric, onClick }: { metric: MetricCard, onClick?: () => void }) => (
    <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group" onClick={onClick}>
      <div className="flex items-center justify-between">
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
          <p className="text-2xl font-bold text-foreground">{metric.value}</p>
        </div>

        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${metric.bgColor} group-hover:scale-105 transition-transform`}>
          <metric.icon className={`w-6 h-6 ${metric.color}`} />
        </div>
      </div>
    </Card>
  );

  // Data Table Component
  const DataTable = ({
    data,
    columns,
    title,
    searchable = true,
    exportable = true
  }: {
    data: Record<string, unknown>[],
    columns: TableColumn[],
    title: string,
    searchable?: boolean,
    exportable?: boolean
  }) => {
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [filterTerm, setFilterTerm] = useState('');

    const filteredData = data.filter(row => {
      if (!filterTerm) return true;
      return Object.values(row).some(value => 
        String(value).toLowerCase().includes(filterTerm.toLowerCase())
      );
    });

    const sortedData = [...filteredData].sort((a, b) => {
      if (!sortColumn) return 0;
      const aVal = a[sortColumn] as string | number;
      const bVal = b[sortColumn] as string | number;
      
      if (sortDirection === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });

    const handleSort = (column: string) => {
      if (sortColumn === column) {
        setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
      } else {
        setSortColumn(column);
        setSortDirection('asc');
      }
    };

    return (
      <Card className="border border-border/60 shadow-sm">
        <CardHeader className="gap-0">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              {title}
            </CardTitle>
            <div className="flex items-center gap-2">
              {searchable && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search..." 
                    className="pl-10 w-48 h-8"
                    value={filterTerm}
                    onChange={(e) => setFilterTerm(e.target.value)}
                  />
                </div>
              )}
              {exportable && (
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleExportData('CSV')}
                >
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="border rounded-lg overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted hover:bg-muted">
                  {columns.map((column, index) => (
                    <TableHead 
                      key={index}
                      className={`${column.sortable ? 'cursor-pointer hover:bg-muted' : ''} ${column.key === 'name' ? 'pl-6' : ''}`}
                      onClick={() => column.sortable && handleSort(column.key)}
                    >
                      <div className="flex items-center gap-2">
                        {column.label}
                        {column.sortable && sortColumn === column.key && (
                          sortDirection === 'asc' ? 
                            <ArrowUp className="w-3 h-3" /> : 
                            <ArrowDown className="w-3 h-3" />
                        )}
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedData.map((row, index) => (
                  <TableRow key={index} className="hover:bg-muted/50">
                    {columns.map((column, colIndex) => (
                      <TableCell key={colIndex} className={`${column.key === 'name' ? 'pl-6' : ''}`}>
                        {column.render ? column.render(row[column.key] as string | number, row) : String(row[column.key])}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {sortedData.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Database className="w-12 h-12 mx-auto mb-2 opacity-40" />
              <p>No data found</p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  // Role-based content rendering
  const renderManagerReports = () => (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <TabsList className="grid w-full grid-cols-3 h-12">
            <TabsTrigger value="order-processing" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Order Processing
            </TabsTrigger>
            <TabsTrigger value="inventory" className="flex items-center gap-2">
              <Warehouse className="w-4 h-4" />
              Inventory
            </TabsTrigger>
            <TabsTrigger value="workforce" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Workforce
            </TabsTrigger>
          </TabsList>
        </CardHeader>
      </Card>

      {/* Order Processing Tab */}
      <TabsContent value="order-processing" className="space-y-6">
        {/* SLA Compliance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(getDataByDateRange(managerOrderMetrics) as any[]).map((metric: any, index: number) => (
            <Card key={index} className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{metric.name}</p>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  metric.icon === 'package' ? 'bg-blue-100 dark:bg-blue-950/30' :
                  metric.icon === 'check-circle' ? 'bg-green-100 dark:bg-green-950/30' :
                  metric.icon === 'clock' ? 'bg-amber-100 dark:bg-amber-950/30' :
                  'bg-purple-100 dark:bg-purple-950/30'
                }`}>
                  {metric.icon === 'package' && <Package className="h-6 w-6 text-blue-600" />}
                  {metric.icon === 'check-circle' && <CheckCircle className="h-6 w-6 text-green-600" />}
                  {metric.icon === 'clock' && <Clock className="h-6 w-6 text-amber-600" />}
                  {metric.icon === 'target' && <Target className="h-6 w-6 text-purple-600" />}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Processing Chart */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="w-4 h-4" />
              {dateRange === '1d' ? 'Hourly Order Processing Metrics' : 
               dateRange === '7d' ? 'Daily Order Processing Metrics' :
               dateRange === '30d' ? 'Weekly Order Processing Metrics' : 
               'Monthly Order Processing Metrics'}
            </CardTitle>
            <CardDescription>
              {dateRange === '1d' ? 'Track hourly order processing performance' :
               dateRange === '7d' ? 'Track daily order processing performance' :
               dateRange === '30d' ? 'Track weekly order processing trends' :
               'Track monthly order processing trends'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={getDataByDateRange(managerOrderProcessingData) as any[]}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis 
                    dataKey="name" 
                    tickFormatter={(value) => {
                      // Convert 24-hour format to 12-hour format
                      if (value && value.includes(':')) {
                        const [hours] = value.split(':');
                        const hour = parseInt(hours);
                        if (hour === 0) return '12 AM';
                        if (hour < 12) return `${hour} AM`;
                        if (hour === 12) return '12 PM';
                        return `${hour - 12} PM`;
                      }
                      return value;
                    }}
                  />
                  <YAxis />
                  <RechartsTooltip 
                    labelFormatter={(value) => {
                      // Convert 24-hour format to 12-hour format in tooltip
                      if (value && value.includes(':')) {
                        const [hours] = value.split(':');
                        const hour = parseInt(hours);
                        if (hour === 0) return '12:00 AM';
                        if (hour < 12) return `${hour}:00 AM`;
                        if (hour === 12) return '12:00 PM';
                        return `${hour - 12}:00 PM`;
                      }
                      return value;
                    }}
                  />
                  <Legend />
                  <Bar dataKey="shipped" fill="#4B36BF" name="Shipped" />
                  <Bar dataKey="inProgress" fill="#568EF5" name="In Progress" />
                  <Bar dataKey="toDo" fill="#6B7280" name="To-Do" />
                  <Line type="monotone" dataKey="cancelled" stroke="#ef4444" name="Cancelled" strokeWidth={2} />
                  <Line type="monotone" dataKey="blocked" stroke="#f59e0b" name="Blocked" strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Inventory Tab */}
      <TabsContent value="inventory" className="space-y-6">
        {/* Inventory Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {(getDataByDateRange(managerInventoryMetrics) as any[]).map((metric: any, index: number) => (
            <EnhancedMetricCard key={index} metric={metric} />
          ))}
        </div>

        {/* Inventory Analysis */}
        <div className="grid grid-cols-1 gap-4">
          <Card className="border border-border/60 shadow-sm">
            <CardHeader className="gap-0">
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Inventory by Category
              </CardTitle>
              <CardDescription>
                Performance analysis across product categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted hover:bg-muted">
                      <TableHead className="w-48">Category</TableHead>
                      <TableHead className="w-24">Units</TableHead>
                      <TableHead className="w-32">Cost</TableHead>
                      <TableHead className="w-32">Stock Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {managerInventoryCategoryData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium w-48">{item.category}</TableCell>
                        <TableCell className="w-24">{item.units}</TableCell>
                        <TableCell className="w-32">{item.value}</TableCell>
                        <TableCell className="w-32">
                          <Badge className={
                            item.performance === 'excellent' ? 'bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-400' :
                            item.performance === 'good' ? 'bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-400' :
                            item.performance === 'fair' ? 'bg-amber-100 dark:bg-amber-950/30 text-amber-800 dark:text-amber-400' :
                            'bg-red-100 dark:bg-red-950/30 text-red-800 dark:text-red-400'
                          }>
                            {item.performance === 'excellent' ? 'In Stock' :
                            item.performance === 'good' ? 'Low Stock' :
                            item.performance === 'fair' ? 'Reorder Soon' :
                            'Critical'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Top Performing Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { item: "POS Terminal Pro", movements: 847, trend: "+23%" },
                    { item: "Thermal Receipt Printer", movements: 623, trend: "+18%" },
                    { item: "Barcode Scanner 2D", movements: 589, trend: "+15%" },
                    { item: "Payment Processor", movements: 445, trend: "+12%" },
                    { item: "Cash Drawer Deluxe", movements: 378, trend: "+8%" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted">
                      <span className="text-sm font-medium text-foreground">{item.item}</span>
                      <span className="text-xs text-muted-foreground">{item.movements} movements</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {[
                    { activity: "Stock adjusted", item: "POS Terminal Pro", quantity: "+15 units", time: "2 min ago", type: "increase" },
                    { activity: "Item received", item: "Barcode Scanner", quantity: "50 units", time: "1 hr ago", type: "received" },
                    { activity: "Quality check", item: "Thermal Printers", quantity: "25 units", time: "2 hrs ago", type: "quality" },
                    { activity: "Stock transfer", item: "Cash Drawers", quantity: "8 units", time: "3 hrs ago", type: "transfer" },
                    { activity: "Low stock alert", item: "Receipt Paper", quantity: "< 10 units", time: "4 hrs ago", type: "alert" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 p-2 rounded-lg bg-muted">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === 'increase' ? 'bg-transparent dark:bg-green-950/200' :
                        activity.type === 'received' ? 'bg-transparent dark:bg-blue-950/200' :
                        activity.type === 'quality' ? 'bg-transparent dark:bg-purple-950/200' :
                        activity.type === 'transfer' ? 'bg-transparent dark:bg-indigo-950/200' :
                        'bg-amber-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground">
                          <span className="font-medium">{activity.activity}</span> - {activity.item}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{activity.quantity}</span>
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Inventory Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        </div>
      </TabsContent>

      {/* Workforce Tab */}
      <TabsContent value="workforce" className="space-y-6">
        {/* HRMS Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Total Staff</p>
                <p className="text-2xl font-bold text-foreground">5</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/30 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Attendance Rate</p>
                <p className="text-2xl font-bold text-foreground">{getHRMSSummaryData().attendanceRate.value}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-950/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Pending Leaves</p>
                <p className="text-2xl font-bold text-foreground">{getHRMSSummaryData().pendingLeaves.value}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/30 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Overtime Hours</p>
                <p className="text-2xl font-bold text-foreground">{getHRMSSummaryData().overtimeHours.value}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/30 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Workforce HRMS Analytics Table */}
        <DataTable
          title="Workforce HRMS Analytics"
          data={getDataByDateRange(managerWorkforceData) as Record<string, unknown>[]}
          exportable={false}
          columns={[
            { key: 'name', label: 'Staff Member', sortable: true },
            { 
              key: 'hoursWorked', 
              label: 'Hours Worked', 
              sortable: true,
              render: (value: string | number, row: Record<string, unknown>) => (
                <div className="flex items-center gap-2">
                  <span className="font-medium">{value}h</span>
                  <span className="text-xs text-muted-foreground">/ {row.scheduledHours as number}h</span>
                </div>
              )
            },
            { 
              key: 'overtime', 
              label: 'Overtime', 
              sortable: true,
              render: (value: string | number) => (
                <div className="flex items-center gap-2">
                  {Number(value) > 0 ? (
                    <>
                      <Clock className="w-3 h-3 text-purple-600" />
                      <span className="font-medium text-purple-600">{value}h</span>
                    </>
                  ) : (
                    <Badge variant="outline" className="text-xs">None</Badge>
                  )}
                </div>
              )
            },
            { 
              key: 'leaveStatus', 
              label: 'Leaves', 
              sortable: true,
              render: (value: string | number) => (
                <span className="text-sm">
                  {value}
                </span>
              )
            }
          ]}
        />

        {/* Leave Management Chart */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {dateRange === '1d' ? 'Hourly Leave Request Metrics' : 
               dateRange === '7d' ? 'Daily Leave Request Metrics' :
               dateRange === '30d' ? 'Weekly Leave Request Metrics' : 
               'Monthly Leave Request Metrics'}
            </CardTitle>
            <CardDescription>
              {dateRange === '1d' ? 'Track hourly leave request submissions and decisions' :
               dateRange === '7d' ? 'Track daily leave request patterns' :
               dateRange === '30d' ? 'Track weekly leave request trends' :
               'Track monthly leave request trends'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={(() => {
                  const leaveData = {
                    '1d': [
                      { name: '12 AM', applied: 0, approved: 0, rejected: 0 },
                      { name: '3 AM', applied: 0, approved: 0, rejected: 0 },
                      { name: '6 AM', applied: 0, approved: 0, rejected: 0 },
                      { name: '9 AM', applied: 1, approved: 1, rejected: 0 },
                      { name: '12 PM', applied: 2, approved: 1, rejected: 1 },
                      { name: '3 PM', applied: 0, approved: 0, rejected: 0 },
                      { name: '6 PM', applied: 0, approved: 0, rejected: 0 },
                      { name: '9 PM', applied: 0, approved: 0, rejected: 0 }
                    ],
                    '7d': [
                      { name: 'Mon', applied: 3, approved: 2, rejected: 1 },
                      { name: 'Tue', applied: 2, approved: 1, rejected: 1 },
                      { name: 'Wed', applied: 4, approved: 3, rejected: 1 },
                      { name: 'Thu', applied: 1, approved: 1, rejected: 0 },
                      { name: 'Fri', applied: 5, approved: 3, rejected: 2 },
                      { name: 'Sat', applied: 0, approved: 0, rejected: 0 },
                      { name: 'Sun', applied: 0, approved: 0, rejected: 0 }
                    ],
                    '30d': [
                      { name: 'Week 1', applied: 12, approved: 8, rejected: 4 },
                      { name: 'Week 2', applied: 15, approved: 11, rejected: 4 },
                      { name: 'Week 3', applied: 18, approved: 14, rejected: 4 },
                      { name: 'Week 4', applied: 14, approved: 10, rejected: 4 }
                    ],
                    '90d': [
                      { name: 'Month 1', applied: 48, approved: 36, rejected: 12 },
                      { name: 'Month 2', applied: 52, approved: 40, rejected: 12 },
                      { name: 'Month 3', applied: 59, approved: 43, rejected: 16 }
                    ]
                  };
                  return leaveData[dateRange as keyof typeof leaveData] || leaveData['7d'];
                })()}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="applied" fill="#3b82f6" name="Applied" />
                  <Bar dataKey="approved" fill="#10b981" name="Approved" />
                  <Bar dataKey="rejected" fill="#ef4444" name="Rejected" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );

  const renderAdminReports = () => (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <TabsList className="grid w-full grid-cols-3 h-12">
            <TabsTrigger value="warehouse-performance" className="flex items-center gap-2">
              <Warehouse className="w-4 h-4" />
              Warehouse Performance
            </TabsTrigger>
            <TabsTrigger value="inventory-analytics" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Inventory Analytics
            </TabsTrigger>
            <TabsTrigger value="workforce" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Workforce
            </TabsTrigger>
          </TabsList>
        </CardHeader>
      </Card>

      {/* Warehouse Performance Tab */}
      <TabsContent value="warehouse-performance" className="space-y-6">
        {/* SLA Compliance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(getDataByDateRange(managerOrderMetrics) as any[]).map((metric: any, index: number) => (
            <Card key={index} className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{metric.name}</p>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  metric.icon === 'package' ? 'bg-blue-100 dark:bg-blue-950/30' :
                  metric.icon === 'check-circle' ? 'bg-green-100 dark:bg-green-950/30' :
                  metric.icon === 'clock' ? 'bg-amber-100 dark:bg-amber-950/30' :
                  'bg-purple-100 dark:bg-purple-950/30'
                }`}>
                  {metric.icon === 'package' && <Package className="h-6 w-6 text-blue-600" />}
                  {metric.icon === 'check-circle' && <CheckCircle className="h-6 w-6 text-green-600" />}
                  {metric.icon === 'clock' && <Clock className="h-6 w-6 text-amber-600" />}
                  {metric.icon === 'target' && <Target className="h-6 w-6 text-purple-600" />}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Processing Chart */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="w-4 h-4" />
              {dateRange === '1d' ? 'Hourly Order Processing Metrics' : 
               dateRange === '7d' ? 'Daily Order Processing Metrics' :
               dateRange === '30d' ? 'Weekly Order Processing Metrics' : 
               'Monthly Order Processing Metrics'}
            </CardTitle>
            <CardDescription>
              {dateRange === '1d' ? 'Track hourly order processing performance' :
               dateRange === '7d' ? 'Track daily order processing performance' :
               dateRange === '30d' ? 'Track weekly order processing trends' :
               'Track monthly order processing trends'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={getDataByDateRange(managerOrderProcessingData) as any[]}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis 
                    dataKey="name" 
                    tickFormatter={(value) => {
                      // Convert 24-hour format to 12-hour format
                      if (value && value.includes(':')) {
                        const [hours] = value.split(':');
                        const hour = parseInt(hours);
                        if (hour === 0) return '12 AM';
                        if (hour < 12) return `${hour} AM`;
                        if (hour === 12) return '12 PM';
                        return `${hour - 12} PM`;
                      }
                      return value;
                    }}
                  />
                  <YAxis />
                  <RechartsTooltip 
                    labelFormatter={(value) => {
                      // Convert 24-hour format to 12-hour format in tooltip
                      if (value && value.includes(':')) {
                        const [hours] = value.split(':');
                        const hour = parseInt(hours);
                        if (hour === 0) return '12:00 AM';
                        if (hour < 12) return `${hour}:00 AM`;
                        if (hour === 12) return '12:00 PM';
                        return `${hour - 12}:00 PM`;
                      }
                      return value;
                    }}
                  />
                  <Legend />
                  <Bar dataKey="shipped" fill="#4B36BF" name="Shipped" />
                  <Bar dataKey="inProgress" fill="#568EF5" name="In Progress" />
                  <Bar dataKey="toDo" fill="#6B7280" name="To-Do" />
                  <Line type="monotone" dataKey="cancelled" stroke="#ef4444" name="Cancelled" strokeWidth={2} />
                  <Line type="monotone" dataKey="blocked" stroke="#f59e0b" name="Blocked" strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Inventory Analytics Tab */}
      <TabsContent value="inventory-analytics" className="space-y-6">
        {/* Inventory Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(getInventoryAnalyticsData(dateRange) as any[]).map((metric: any, index: number) => (
            <EnhancedMetricCard key={index} metric={{...metric, priority: metric.priority || "medium"}} />
          ))}
        </div>

        {/* Inventory Trends Chart */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUpIcon className="w-4 h-4" />
              Inventory Trends & Stock Levels
            </CardTitle>
            <CardDescription>
              {dateRange === '1d' ? 'Hourly inventory patterns for the last 24 hours' :
               dateRange === '7d' ? 'Daily inventory patterns for the last 7 days' :
               dateRange === '30d' ? 'Weekly inventory patterns for the last 30 days' :
               'Monthly inventory patterns for the last 3 months'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={getInventoryTrendsData(dateRange)}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="period" />
                  <YAxis yAxisId="left" label={{ value: 'Value ($K)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" label={{ value: 'Units', angle: 90, position: 'insideRight' }} />
                  <RechartsTooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="stockValue" fill="url(#inventoryGradient)" name="Stock Value ($K)" />
                  <Line yAxisId="right" type="monotone" dataKey="lowStock" stroke="#f59e0b" strokeWidth={2} name="Low Stock Items" />
                  <defs>
                    <linearGradient id="inventoryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#568EF5" stopOpacity={1}/>
                      <stop offset="100%" stopColor="#4B36BF" stopOpacity={0.8}/>
                    </linearGradient>
                  </defs>
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Breakdown by Category */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Inventory Breakdown by Category
            </CardTitle>
            <CardDescription>
              {dateRange === '1d' ? 'Current stock value and units by category' :
               dateRange === '7d' ? 'Weekly average stock value and units by category' :
               dateRange === '30d' ? 'Monthly average stock value and units by category' :
               'Quarterly average stock value and units by category'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted hover:bg-muted">
                    <TableHead>Category</TableHead>
                    <TableHead>
                      <div className="flex items-center justify-start gap-1.5">
                        <span>Stock Value</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-xs">
                              <p className="text-xs">
                                Total dollar value of inventory on hand for this category
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center justify-start gap-1.5">
                        <span>Units on Hand</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-xs">
                              <p className="text-xs">
                                Total number of units currently in stock
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center justify-start gap-1.5">
                        <span>Days on Hand</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-xs">
                              <p className="text-xs">
                                Average number of days current inventory will last at current sales rate
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getInventoryBreakdownData(dateRange).map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.category}</TableCell>
                      <TableCell className="font-medium">{item.value}</TableCell>
                      <TableCell className="text-muted-foreground">{item.units}</TableCell>
                      <TableCell className="text-muted-foreground">{item.daysOnHand}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Workforce Tab */}
      <TabsContent value="workforce" className="space-y-6">
        {/* HRMS Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Total Staff</p>
                <p className="text-2xl font-bold text-foreground">5</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-950/30 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Attendance Rate</p>
                <p className="text-2xl font-bold text-foreground">{getHRMSSummaryData().attendanceRate.value}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-950/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Pending Leaves</p>
                <p className="text-2xl font-bold text-foreground">{getHRMSSummaryData().pendingLeaves.value}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/30 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 border border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Overtime Hours</p>
                <p className="text-2xl font-bold text-foreground">{getHRMSSummaryData().overtimeHours.value}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-950/30 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Workforce HRMS Analytics Table */}
        <DataTable
          title="Workforce HRMS Analytics"
          data={getDataByDateRange(managerWorkforceData) as Record<string, unknown>[]}
          exportable={false}
          columns={[
            { key: 'name', label: 'Staff Member', sortable: true },
            { 
              key: 'hoursWorked', 
              label: 'Hours Worked', 
              sortable: true,
              render: (value: string | number, row: Record<string, unknown>) => (
                <div className="flex items-center gap-2">
                  <span className="font-medium">{value}h</span>
                  <span className="text-xs text-muted-foreground">/ {row.scheduledHours as number}h</span>
                </div>
              )
            },
            { 
              key: 'overtime', 
              label: 'Overtime', 
              sortable: true,
              render: (value: string | number) => (
                <div className="flex items-center gap-2">
                  {Number(value) > 0 ? (
                    <>
                      <Clock className="w-3 h-3 text-purple-600" />
                      <span className="font-medium text-purple-600">{value}h</span>
                    </>
                  ) : (
                    <Badge variant="outline" className="text-xs">None</Badge>
                  )}
                </div>
              )
            },
            { 
              key: 'leaveStatus', 
              label: 'Leaves', 
              sortable: true,
              render: (value: string | number) => (
                <span className="text-sm">
                  {value}
                </span>
              )
            }
          ]}
        />

        {/* Leave Management Chart */}
        <Card className="border border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {dateRange === '1d' ? 'Hourly Leave Request Metrics' : 
               dateRange === '7d' ? 'Daily Leave Request Metrics' :
               dateRange === '30d' ? 'Weekly Leave Request Metrics' : 
               'Monthly Leave Request Metrics'}
            </CardTitle>
            <CardDescription>
              {dateRange === '1d' ? 'Track hourly leave request submissions and decisions' :
               dateRange === '7d' ? 'Track daily leave request patterns' :
               dateRange === '30d' ? 'Track weekly leave request trends' :
               'Track monthly leave request trends'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={(() => {
                  const leaveData = {
                    '1d': [
                      { name: '12 AM', applied: 0, approved: 0, rejected: 0 },
                      { name: '3 AM', applied: 0, approved: 0, rejected: 0 },
                      { name: '6 AM', applied: 0, approved: 0, rejected: 0 },
                      { name: '9 AM', applied: 1, approved: 1, rejected: 0 },
                      { name: '12 PM', applied: 2, approved: 1, rejected: 1 },
                      { name: '3 PM', applied: 0, approved: 0, rejected: 0 },
                      { name: '6 PM', applied: 0, approved: 0, rejected: 0 },
                      { name: '9 PM', applied: 0, approved: 0, rejected: 0 }
                    ],
                    '7d': [
                      { name: 'Mon', applied: 3, approved: 2, rejected: 1 },
                      { name: 'Tue', applied: 2, approved: 1, rejected: 1 },
                      { name: 'Wed', applied: 4, approved: 3, rejected: 1 },
                      { name: 'Thu', applied: 1, approved: 1, rejected: 0 },
                      { name: 'Fri', applied: 5, approved: 3, rejected: 2 },
                      { name: 'Sat', applied: 0, approved: 0, rejected: 0 },
                      { name: 'Sun', applied: 0, approved: 0, rejected: 0 }
                    ],
                    '30d': [
                      { name: 'Week 1', applied: 12, approved: 8, rejected: 4 },
                      { name: 'Week 2', applied: 15, approved: 11, rejected: 4 },
                      { name: 'Week 3', applied: 18, approved: 14, rejected: 4 },
                      { name: 'Week 4', applied: 14, approved: 10, rejected: 4 }
                    ],
                    '90d': [
                      { name: 'Month 1', applied: 48, approved: 36, rejected: 12 },
                      { name: 'Month 2', applied: 52, approved: 40, rejected: 12 },
                      { name: 'Month 3', applied: 59, approved: 43, rejected: 16 }
                    ]
                  };
                  return leaveData[dateRange as keyof typeof leaveData] || leaveData['7d'];
                })()}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="applied" fill="#3b82f6" name="Applied" />
                  <Bar dataKey="approved" fill="#10b981" name="Approved" />
                  <Bar dataKey="rejected" fill="#ef4444" name="Rejected" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );

  return (
    <AsyncDataContainer isLoading={isLoading}>
      <TooltipProvider>
        <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">

          {/* Enhanced Page Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <div className="space-y-1">
                <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
                  Reports & Analytics
                </h1>
                <p className="text-sm text-muted-foreground font-medium leading-tight">
                  {currentRole === "warehouse-manager" ? "Operational insights and performance metrics" : "Strategic warehouse analytics and business intelligence"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-40 bg-card border border-border hover:border-primary/50">
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent className="bg-card border border-border shadow-lg">
                  <SelectItem value="1d">Last 24h</SelectItem>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 3 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Role-based Content */}
          {currentRole === "warehouse-manager" ? renderManagerReports() : renderAdminReports()}
        </div>
      </TooltipProvider>
    </AsyncDataContainer>
  );
}
