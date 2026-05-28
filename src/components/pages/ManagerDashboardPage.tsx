import { useState, useEffect } from "react";
import {
  Package,
  Users,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle,
  Pause,
  Play,
  RotateCcw,
  UserCheck,
  Truck,
  Filter,
  Search,
  Download,
  MoreHorizontal,
  Eye,
  Edit3,
  Zap,
  Target,
  Activity,
  MapPin,
  Calendar,
  BarChart3,
  PieChart,
  Settings,
  RefreshCw,
  Bell,
  ArrowUpDown,
  ArrowRight,
  Timer,
  AlertCircle,
  CheckSquare,
  XCircle,
  User,
  Building,
  Phone,
  Mail,
  Star,
  Gauge,
  ChevronLeft,
  ChevronRight,
  AlertOctagon,
  X,
  Plus,
  ArrowLeft
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Alert, AlertDescription } from "../ui/alert";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Checkbox } from "../ui/checkbox";
import { UserRole } from "../../App";
import { toast } from "sonner";
import { AutoAssignAllFlow } from "../flows/task/AutoAssignAllFlow";
import { ScrollArea } from "../ui/scroll-area";
import { Textarea } from "../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { AsyncDataContainer } from "../ui/async-data-container";
import { ordersService, adminService } from "../../services/api";
import { USE_MOCK_DATA } from "../../config/api";

interface OrderItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  location: string;
  status: "pending" | "picked" | "packed";
  pickTime?: string;
  notes?: string;
}

interface Order {
  id: string;
  merchantName: string;
  status: "pending" | "in-progress" | "shipped" | "cancelled";
  priority: "low" | "medium" | "high" | "urgent" | "critical";
  assignedTo?: string;
  assignedStaff?: string;
  itemCount: number;
  estimatedCompletion: string;
  slaStatus: "on-time" | "at-risk" | "overdue" | "violated";
  timeRemaining: string;
  location: string;
  deliveryPartner?: string;
  specialHandling?: string[];
  progress: number;
  createdAt: string;
  lastUpdated: string;
  exceptions?: string[];
  cancellationReason?: string;
  returnReason?: string;
  // Enhanced order details
  merchantAddress?: string;
  merchantPhone?: string;
  merchantEmail?: string;
  totalAmount?: number;
  shippingMethod?: string;
  trackingNumber?: string;
  items?: OrderItem[];
  specialInstructions?: string;
  workflowSteps?: Array<{
    id: string;
    name: string;
    status: "completed" | "in-progress" | "pending" | "skipped";
    completedAt?: string;
    completedBy?: string;
  }>;
}

interface Worker {
  id: string;
  name: string;
  role: "picker" | "packer" | "handler";
  status: "active" | "idle" | "break" | "offline";
  currentOrder?: string;
  ordersCompleted: number;
  efficiency: number;
  workload: number;
  skills: string[];
  shiftStart: string;
  shiftEnd: string;
  lastActivity: string;
  location: string;
}

interface DeliveryPartner {
  id: string;
  name: string;
  efficiency: number;
  onTimeRate: number;
  averageDeliveryTime: string;
  status: "active" | "busy" | "maintenance";
  vehiclesAvailable: number;
}

interface Assignment {
  orderId: string;
  workerName: string;
  workerId: string;
  priority: number;
  estimatedTime: string;
}

interface ReturnOrder {
  id: string;
  merchantSource: string;
  itemsReturned: string;
  returnStatus: string;
  receivedDate: string;
  assignedTo: string;
  priority: string;
}

interface CancellationOrder {
  id: string;
  merchantName: string;
  itemsCancelled: string;
  cancellationStatus: string;
  cancellationDate: string;
  assignedTo: string;
  priority: string;
}

interface SupplierReturn {
  id: string;
  supplierName: string;
  itemsReturned: string;
  returnStatus: string;
  initiatedDate: string;
  assignedTo: string;
  priority: string;
}

interface ReplacementOrder {
  id: string;
  merchantName: string;
  itemsToReplace: string;
  replacementStatus: string;
  requestedDate: string;
  assignedTo: string;
  priority: string;
}

type AllOrderTypes = Order | ReturnOrder | CancellationOrder | SupplierReturn | ReplacementOrder;

interface ManagerDashboardPageProps {
  currentRole: UserRole;
  onNavigateToManagerWorkflow?: (orderId: string) => void;
  onNavigateToMerchantReturn?: () => void;
  onNavigateToOrderDetails?: (orderId: string) => void;
  onNavigateToCreateOrder?: () => void;
}

// Mock data with enhanced details
const mockOrders: Order[] = [
  {
    id: "ORD-2024-001",
    merchantName: "Sarah Johnson",
    status: "in-progress",
    priority: "high",
    assignedTo: "John Smith",
    assignedStaff: "John Smith",
    itemCount: 5,
    estimatedCompletion: "01/15/2024 4:30 PM",
    slaStatus: "on-time",
    timeRemaining: "2h 30m",
    location: "Zone A",
    progress: 40,
    createdAt: "01/15/2024 2:00 PM",
    lastUpdated: "01/15/2024 2:45 PM",
    specialHandling: ["Fragile"],
    deliveryPartner: "FedEx",
    merchantAddress: "123 Business St, Downtown, NY 10001",
    merchantPhone: "(555) 123-4567",
    merchantEmail: "sarah.johnson@techcorner.com",
    totalAmount: 2847.99,
    shippingMethod: "Express Shipping",
    trackingNumber: "1Z999AA1012345675",
    specialInstructions: "Handle electronics carefully. Merchant requested expedited shipping.",
    items: [
      {
        id: "ITM-001",
        sku: "POS-TERM-001",
        name: "POS Terminal - Clover Station Pro",
        quantity: 2,
        location: "A1-B3",
        status: "picked",
        pickTime: "01/15/2024 2:30 PM",
        notes: "Handle with care - electronics"
      },
      {
        id: "ITM-002",
        sku: "CARD-READ-001",
        name: "Card Reader - Square Terminal",
        quantity: 1,
        location: "B2-C1",
        status: "picked",
        pickTime: "01/15/2024 2:45 PM"
      },
      {
        id: "ITM-003",
        sku: "PRINT-001",
        name: "Receipt Printer - Star TSP143",
        quantity: 1,
        location: "C1-A2",
        status: "pending"
      },
      {
        id: "ITM-004",
        sku: "CASH-DRAW-001",
        name: "Cash Drawer - APG Series 4000",
        quantity: 1,
        location: "A3-D1",
        status: "pending"
      }
    ],
    workflowSteps: [
      {
        id: "step-1",
        name: "Order Validation",
        status: "completed",
        completedAt: "01/15/2024 2:05 PM",
        completedBy: "System"
      },
      {
        id: "step-2",
        name: "Pick Items",
        status: "in-progress",
        completedBy: "John Smith"
      },
      {
        id: "step-3",
        name: "Pack Items",
        status: "pending"
      },
      {
        id: "step-4",
        name: "Generate Shipping Label",
        status: "pending"
      },
      {
        id: "step-5",
        name: "Handover to Delivery",
        status: "pending"
      }
    ]
  },
  {
    id: "ORD-2024-002",
    merchantName: "Mike Chen",
    status: "in-progress",
    priority: "medium",
    assignedTo: "Emma Davis",
    assignedStaff: "Emma Davis",
    itemCount: 3,
    estimatedCompletion: "01/15/2024 5:00 PM",
    slaStatus: "at-risk",
    timeRemaining: "1h 15m",
    location: "Zone B",
    progress: 75,
    createdAt: "01/15/2024 1:30 PM",
    lastUpdated: "01/15/2024 3:00 PM",
    deliveryPartner: "UPS",
    merchantAddress: "456 Commerce Ave, Business District, NY 10002",
    merchantPhone: "(555) 234-5678",
    merchantEmail: "mike.chen@retailhub.com",
    totalAmount: 1650.50,
    shippingMethod: "Standard Shipping",
    trackingNumber: "1Z888BB2023456786",
    specialInstructions: "Standard packaging required.",
    items: [
      {
        id: "ITM-005",
        sku: "POS-TAB-001",
        name: "POS Tablet - iPad Pro 12.9",
        quantity: 1,
        location: "B1-A2",
        status: "picked",
        pickTime: "01/15/2024 2:00 PM"
      },
      {
        id: "ITM-006",
        sku: "STAND-001",
        name: "Tablet Stand - Adjustable",
        quantity: 1,
        location: "B2-C4",
        status: "picked",
        pickTime: "01/15/2024 2:15 PM"
      },
      {
        id: "ITM-007",
        sku: "CASE-001",
        name: "Protective Case - Heavy Duty",
        quantity: 1,
        location: "B3-D1",
        status: "packed"
      }
    ],
    workflowSteps: [
      {
        id: "step-6",
        name: "Order Validation",
        status: "completed",
        completedAt: "01/15/2024 1:35 PM",
        completedBy: "System"
      },
      {
        id: "step-7",
        name: "Pick Items",
        status: "completed",
        completedAt: "01/15/2024 2:20 PM",
        completedBy: "Emma Davis"
      },
      {
        id: "step-8",
        name: "Pack Items",
        status: "in-progress",
        completedBy: "Emma Davis"
      },
      {
        id: "step-9",
        name: "Generate Shipping Label",
        status: "pending"
      },
      {
        id: "step-10",
        name: "Handover to Delivery",
        status: "pending"
      }
    ]
  },
  {
    id: "ORD-2024-003",
    merchantName: "Lisa Rodriguez",
    status: "pending",
    priority: "high",
    assignedTo: "David Wilson",
    assignedStaff: "David Wilson",
    itemCount: 7,
    estimatedCompletion: "01/15/2024 3:00 PM",
    slaStatus: "overdue",
    timeRemaining: "Overdue by 30m",
    location: "Zone C",
    progress: 60,
    createdAt: "01/15/2024 12:00 PM",
    lastUpdated: "01/15/2024 3:30 PM",
    exceptions: ["Item damaged during picking", "Replacement required"],
    specialHandling: ["Express", "Signature Required"],
    merchantAddress: "789 Enterprise Blvd, Corporate Center, NY 10003",
    merchantPhone: "(555) 345-6789",
    merchantEmail: "lisa.rodriguez@quickpay.com",
    totalAmount: 4250.75,
    shippingMethod: "Express Overnight",
    specialInstructions: "Critical business equipment - expedite processing.",
    items: [
      {
        id: "ITM-008",
        sku: "POS-SYS-001",
        name: "Complete POS System - Enterprise",
        quantity: 1,
        location: "C1-A1",
        status: "pending",
        notes: "Damaged item found - replacement needed"
      }
    ]
  },
  {
    id: "ORD-2024-004",
    merchantName: "James Parker",
    status: "pending",
    priority: "medium",
    itemCount: 2,
    estimatedCompletion: "01/15/2024 6:00 PM",
    slaStatus: "on-time",
    timeRemaining: "3h 30m",
    location: "Unassigned",
    progress: 0,
    createdAt: "01/15/2024 2:30 PM",
    lastUpdated: "01/15/2024 2:30 PM",
    merchantAddress: "321 Startup Lane, Tech District, NY 10004",
    merchantPhone: "(555) 456-7890",
    merchantEmail: "james.parker@smartbiztools.com",
    totalAmount: 890.25,
    shippingMethod: "Standard Shipping",
    specialInstructions: "New merchant - ensure quality packaging.",
    items: [
      {
        id: "ITM-009",
        sku: "SCAN-001",
        name: "Barcode Scanner - Wireless",
        quantity: 1,
        location: "D1-B2",
        status: "pending"
      },
      {
        id: "ITM-010",
        sku: "LABEL-PRINT-001",
        name: "Label Printer - Thermal",
        quantity: 1,
        location: "D2-C3",
        status: "pending"
      }
    ]
  },
  {
    id: "ORD-2024-005",
    merchantName: "Amanda Foster",
    status: "shipped",
    priority: "high",
    assignedTo: "Ryan Mitchell",
    assignedStaff: "Ryan Mitchell",
    itemCount: 4,
    estimatedCompletion: "01/15/2024 4:00 PM",
    slaStatus: "on-time",
    timeRemaining: "30m",
    location: "Dispatch",
    progress: 90,
    createdAt: "01/15/2024 1:00 PM",
    lastUpdated: "01/15/2024 3:30 PM",
    deliveryPartner: "DHL",
    merchantAddress: "654 Commerce St, Retail Plaza, NY 10005",
    merchantPhone: "(555) 567-8901",
    merchantEmail: "amanda.foster@commerceconnect.com",
    totalAmount: 3150.00,
    shippingMethod: "Express Shipping",
    trackingNumber: "DHL777CC3034567897",
    specialInstructions: "Handle with care - contains sensitive electronics."
  }
];

const mockWorkers: Worker[] = [
  {
    id: "W001",
    name: "John Smith",
    role: "picker",
    status: "active",
    currentOrder: "ORD-2024-001",
    ordersCompleted: 8,
    efficiency: 94,
    workload: 75,
    skills: ["Electronics", "Fragile Items"],
    shiftStart: "08:00",
    shiftEnd: "16:00",
    lastActivity: "2 minutes ago",
    location: "Zone A"
  },
  {
    id: "W002",
    name: "Emma Davis",
    role: "packer",
    status: "active",
    currentOrder: "ORD-2024-002",
    ordersCompleted: 12,
    efficiency: 96,
    workload: 80,
    skills: ["Standard Packing", "Express Orders"],
    shiftStart: "08:00",
    shiftEnd: "16:00",
    lastActivity: "1 minute ago",
    location: "Zone B"
  },
  {
    id: "W003",
    name: "David Wilson",
    role: "picker",
    status: "active",
    currentOrder: "ORD-2024-003",
    ordersCompleted: 6,
    efficiency: 88,
    workload: 60,
    skills: ["Heavy Items", "Special Handling"],
    shiftStart: "08:00",
    shiftEnd: "16:00",
    lastActivity: "5 minutes ago",
    location: "Zone C"
  },
  {
    id: "W004",
    name: "Sarah Lee",
    role: "handler",
    status: "idle",
    ordersCompleted: 15,
    efficiency: 92,
    workload: 0,
    skills: ["Quality Control", "Exception Handling"],
    shiftStart: "08:00",
    shiftEnd: "16:00",
    lastActivity: "10 minutes ago",
    location: "Central Hub"
  },
  {
    id: "W005",
    name: "Ryan Mitchell",
    role: "handler",
    status: "active",
    currentOrder: "ORD-2024-005",
    ordersCompleted: 10,
    efficiency: 90,
    workload: 40,
    skills: ["Dispatch", "Handover"],
    shiftStart: "08:00",
    shiftEnd: "16:00",
    lastActivity: "3 minutes ago",
    location: "Dispatch"
  },
  {
    id: "W006",
    name: "Alex Thompson",
    role: "picker",
    status: "idle",
    ordersCompleted: 7,
    efficiency: 89,
    workload: 0,
    skills: ["Electronics", "Standard Items"],
    shiftStart: "08:00",
    shiftEnd: "16:00",
    lastActivity: "5 minutes ago",
    location: "Zone A"
  },
  {
    id: "W007",
    name: "Maria Garcia",
    role: "packer",
    status: "break",
    ordersCompleted: 9,
    efficiency: 93,
    workload: 50,
    skills: ["Express Orders", "Fragile Items"],
    shiftStart: "08:00",
    shiftEnd: "16:00",
    lastActivity: "15 minutes ago",
    location: "Zone B"
  }
];

const mockDeliveryPartners: DeliveryPartner[] = [
  { id: "FedEx", name: "FedEx", efficiency: 95, onTimeRate: 92, averageDeliveryTime: "1-2 days", status: "active", vehiclesAvailable: 5 },
  { id: "UPS", name: "UPS", efficiency: 93, onTimeRate: 89, averageDeliveryTime: "2-3 days", status: "active", vehiclesAvailable: 8 },
  { id: "DHL", name: "DHL", efficiency: 91, onTimeRate: 87, averageDeliveryTime: "1-3 days", status: "active", vehiclesAvailable: 3 },
  { id: "USPS", name: "USPS", efficiency: 88, onTimeRate: 85, averageDeliveryTime: "3-5 days", status: "active", vehiclesAvailable: 12 },
  { id: "Local", name: "Local Delivery", efficiency: 90, onTimeRate: 88, averageDeliveryTime: "Same day", status: "active", vehiclesAvailable: 4 }
];

// Mock data for return orders
const mockReturnOrders = [
  {
    id: "RET-2025-001",
    merchantSource: "TechCorp Solutions",
    sourceType: "Merchant",
    itemsReturned: "2x POS Terminal, 1x Card Reader",
    returnStatus: "in-progress",
    receivedDate: "01/15/2024 9:30 AM",
    location: "Return Zone A",
    assignedTo: "Emma Wilson",
    priority: "high",
    createdAt: "01/15/2024 9:30 AM"
  },
  {
    id: "RET-2025-005",
    merchantSource: "SmartMart Inc",
    sourceType: "Merchant",
    itemsReturned: "1x Barcode Scanner, 2x Receipt Printer",
    returnStatus: "in-progress",
    receivedDate: "01/15/2024 10:15 AM",
    location: "Return Zone A",
    assignedTo: "Emma Wilson",
    priority: "medium",
    createdAt: "01/15/2024 10:15 AM"
  },
  {
    id: "RET-2025-002",
    merchantSource: "Digital Store",
    sourceType: "Delivery Partner",
    itemsReturned: "3x Receipt Printer",
    returnStatus: "in-progress",
    receivedDate: "01/14/2024 4:45 PM",
    location: "QC Area",
    assignedTo: "Alex Johnson",
    priority: "medium",
    createdAt: "01/14/2024 4:45 PM"
  },
  {
    id: "RET-2025-003",
    merchantSource: "Retail Express",
    sourceType: "Merchant",
    itemsReturned: "1x Cash Drawer",
    returnStatus: "pending",
    receivedDate: "01/14/2024 11:20 AM",
    location: "QC Area",
    assignedTo: "Maya Patel",
    priority: "low",
    createdAt: "01/14/2024 11:20 AM"
  },
  {
    id: "RET-2025-004",
    merchantSource: "Best Buy Downtown",
    sourceType: "Merchant",
    itemsReturned: "2x Scanner, 1x Receipt Printer, 1x Card Reader, 1x Cash Drawer",
    returnStatus: "pending",
    receivedDate: "01/15/2024 1:15 PM",
    location: "Return Zone A",
    assignedTo: "Sarah Chen",
    priority: "high",
    returnType: "mixed",
    notes: "Mixed return: 2 items for refund, 3 items for replacement",
    createdAt: "01/15/2024 1:15 PM"
  }
];

// Mock data for cancellation orders
const mockCancellationOrders = [
  {
    id: "CNL-2025-001",
    merchantName: "TechCorp Solutions",
    itemsCancelled: "1x POS Terminal, 2x Card Reader",
    cancellationStatus: "in-progress",
    cancellationDate: "01/15/2024 2:20 PM",
    location: "Return Zone B",
    assignedTo: "Alex Johnson",
    priority: "high",
    createdAt: "01/15/2024 2:20 PM"
  },
  {
    id: "CNL-2025-002",
    merchantName: "Retail Express",
    itemsCancelled: "3x Receipt Printer",
    cancellationStatus: "in-progress",
    cancellationDate: "01/14/2024 10:15 AM",
    location: "QC Area",
    assignedTo: "Maya Patel",
    priority: "medium",
    createdAt: "01/14/2024 10:15 AM"
  },
  {
    id: "CNL-2025-003",
    merchantName: "Quick Mart",
    itemsCancelled: "1x Cash Drawer",
    cancellationStatus: "shipped",
    cancellationDate: "01/13/2024 4:30 PM",
    location: "Storage Area",
    assignedTo: "Emma Wilson",
    priority: "low",
    createdAt: "01/13/2024 4:30 PM"
  },
  {
    id: "CNL-2025-004",
    merchantName: "Digital Store",
    itemsCancelled: "2x POS Terminal, 1x Receipt Printer",
    cancellationStatus: "pending",
    cancellationDate: "01/15/2024 3:45 PM",
    location: "Return Zone A",
    assignedTo: "Alex Johnson",
    priority: "high",
    createdAt: "01/15/2024 3:45 PM"
  }
];

// Mock data for supplier returns
const mockSupplierReturns = [
  {
    id: "SUP-RET-2025-001",
    supplierName: "TechHardware Inc.",
    itemsReturned: "5x Defective POS Terminal",
    returnStatus: "in-progress",
    initiatedDate: "01/15/2024 8:00 AM",
    location: "Return Zone B",
    assignedTo: "Emma Wilson",
    priority: "high",
    reason: "Manufacturing Defect",
    createdAt: "01/15/2024 8:00 AM"
  },
  {
    id: "SUP-RET-2025-002",
    supplierName: "PayTech Solutions",
    itemsReturned: "3x Card Reader - Wrong Model",
    returnStatus: "pending",
    initiatedDate: "01/14/2024 2:30 PM",
    location: "QC Area",
    assignedTo: "Alex Johnson",
    priority: "medium",
    reason: "Incorrect Product",
    createdAt: "01/14/2024 2:30 PM"
  }
];

// Mock data for replacement orders
const mockReplacementOrders = [
  {
    id: "REP-2025-001",
    merchantName: "Downtown Coffee Shop",
    itemsToReplace: "2x Clover Mini - Defective Screen",
    replacementStatus: "in-progress",
    requestedDate: "01/15/2024 10:00 AM",
    location: "Replacement Zone A",
    assignedTo: "Sarah Chen",
    priority: "high",
    reason: "Hardware Defect",
    createdAt: "01/15/2024 10:00 AM"
  },
  {
    id: "REP-2025-002",
    merchantName: "Urban Bistro",
    itemsToReplace: "1x Receipt Printer - Paper Jam Issue",
    replacementStatus: "pending",
    requestedDate: "01/14/2024 3:15 PM",
    location: "QC Area",
    assignedTo: "Mike Davis",
    priority: "medium",
    reason: "Mechanical Failure",
    createdAt: "01/14/2024 3:15 PM"
  },
  {
    id: "REP-2025-003",
    merchantName: "Tech Store Plus",
    itemsToReplace: "3x Card Reader - Wrong Model Shipped",
    replacementStatus: "in-progress",
    requestedDate: "01/13/2024 1:45 PM",
    location: "Replacement Zone B",
    assignedTo: "Sarah Chen",
    priority: "high",
    reason: "Wrong Product",
    createdAt: "01/13/2024 1:45 PM"
  }
];

export function ManagerDashboardPage({ currentRole, onNavigateToManagerWorkflow, onNavigateToMerchantReturn, onNavigateToOrderDetails, onNavigateToCreateOrder }: ManagerDashboardPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [returnOrders] = useState(mockReturnOrders);
  const [cancellationOrders] = useState(mockCancellationOrders);
  const [supplierReturns] = useState(mockSupplierReturns);
  const [replacementOrders] = useState(mockReplacementOrders);
  const [workers, setWorkers] = useState<Worker[]>(mockWorkers);
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [slaFilter, setSlaFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("overview");
  const [sortField, setSortField] = useState<keyof Order>("createdAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [showAutoAssignFlow, setShowAutoAssignFlow] = useState(false);

  // Order type filter state
  const [orderTypeFilter, setOrderTypeFilter] = useState("total");

  // Dialog states
  const [showOrderDetailsDialog, setShowOrderDetailsDialog] = useState(false);
  const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<Order | null>(null);
  const [showReassignDialog, setShowReassignDialog] = useState(false);
  const [selectedOrderForReassign, setSelectedOrderForReassign] = useState<Order | null>(null);
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>("");
  const [reassignReason, setReassignReason] = useState<string>("");
  const [reassignNotes, setReassignNotes] = useState<string>("");

  // Bulk User Assignment Dialog states
  const [showBulkAssignDialog, setShowBulkAssignDialog] = useState(false);
  const [bulkAssignUserId, setBulkAssignUserId] = useState<string>("");
  const [bulkAssignNotes, setBulkAssignNotes] = useState<string>("");

  // Edit Order Dialog states
  const [showEditOrderDialog, setShowEditOrderDialog] = useState(false);
  const [selectedOrderForEdit, setSelectedOrderForEdit] = useState<Order | null>(null);
  const [editFormData, setEditFormData] = useState({
    priority: "",
    shippingMethod: "",
    deliveryPartner: "",
    specialHandling: [] as string[],
    specialInstructions: "",
    merchantPhone: "",
    merchantEmail: "",
    merchantAddress: ""
  });

  // Cancel Order Dialog states
  const [showCancelOrderDialog, setShowCancelOrderDialog] = useState(false);
  const [selectedOrderForCancel, setSelectedOrderForCancel] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState<string>("");

  // Fetch orders and workers from API
  useEffect(() => {
    if (USE_MOCK_DATA) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [ordersResponse, usersResponse] = await Promise.all([
          ordersService.getOrders({ page: 1, page_size: 50 }),
          adminService.getUsers({ page: 1, page_size: 50 }),
        ]);

        const apiOrders: Order[] = ordersResponse.data.map((o: any) => ({
          id: o.order_id || o.order_number || o.id,
          merchantName: o.customer?.name || o.merchant_name || "Unknown",
          status: o.status || "pending",
          priority: o.priority || "medium",
          assignedTo: o.assigned_to?.name || o.assigned_to_name || "",
          assignedStaff: o.assigned_to?.name || o.assigned_to_name || "",
          itemCount: o.item_count || o.items?.length || 0,
          estimatedCompletion: o.estimated_completion || o.due_date || "",
          slaStatus: o.sla_status || "on-time",
          timeRemaining: "",
          location: o.warehouse?.code || o.location || "",
          progress: o.progress || 0,
          createdAt: o.created_at || new Date().toISOString(),
          lastUpdated: o.updated_at || new Date().toISOString(),
          deliveryPartner: o.delivery_partner || "",
          specialHandling: o.special_handling || [],
          totalAmount: o.total_value || 0,
          shippingMethod: o.shipping_method || "",
        }));

        if (apiOrders.length > 0) setOrders(apiOrders);

        const apiWorkers: Worker[] = usersResponse.data.map((u: any) => ({
          id: u.id,
          name: u.full_name || `${u.first_name} ${u.last_name}`,
          role: (u.roles?.[0] || "picker") as Worker["role"],
          status: u.is_active ? "active" as const : "offline" as const,
          ordersCompleted: 0,
          efficiency: 85,
          workload: 0,
          skills: [],
          shiftStart: "8:00 AM",
          shiftEnd: "5:00 PM",
          lastActivity: u.last_login_at || "",
          location: u.warehouse_name || "",
        }));

        if (apiWorkers.length > 0) setWorkers(apiWorkers);
      } catch (error) {
        console.error("[ManagerDashboard] API error:", error);
        setError(error instanceof Error ? error : new Error("Failed to load data"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Reset to first page when order type filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [orderTypeFilter]);

  // Helper functions to filter data for AutoAssignAllFlow
  const pendingOrders = orders.filter(order => order.status === "pending");
  const availableWorkers = workers.filter(worker =>
    worker.status === "active" || worker.status === "idle"
  );

  // Get available workers for reassignment (excluding current assignee)
  const getAvailableWorkersForReassign = (currentOrderId: string) => {
    const currentOrder = orders.find(o => o.id === currentOrderId);
    return workers.filter(worker =>
      (worker.status === "active" || worker.status === "idle") &&
      worker.name !== currentOrder?.assignedTo
    );
  };

  // Handle auto-assignment completion
  const handleAutoAssignmentComplete = (assignments: Assignment[]) => {
    // Update orders with assignments
    assignments.forEach(assignment => {
      setOrders(prev =>
        prev.map(order =>
          order.id === assignment.orderId
            ? {
                ...order,
                assignedTo: assignment.workerName,
                assignedStaff: assignment.workerName,
                status: "in-progress" as const,
                lastUpdated: new Date().toISOString()
              }
            : order
        ) as any
      );
    });

    // Update worker workloads
    assignments.forEach(assignment => {
      setWorkers(prev =>
        prev.map(worker =>
          worker.id === assignment.workerId
            ? {
                ...worker,
                workload: Math.min(100, worker.workload + 25), // Increase workload
                currentOrder: assignment.orderId,
                lastActivity: "Just now"
              }
            : worker
        )
      );
    });

    // Close the flow and show success message
    setShowAutoAssignFlow(false);
    toast.success("Auto-Assignment Complete!", {
      description: `Successfully assigned ${assignments.length} orders to available workers.`
    });
  };

  // Handle view details
  const handleViewDetails = (order: Order) => {
    setSelectedOrderForDetails(order);
    setShowOrderDetailsDialog(true);
  };

  // Handle reassign order
  const handleReassignOrder = (order: Order) => {
    setSelectedOrderForReassign(order);
    setSelectedWorkerId("");
    setReassignReason("");
    setReassignNotes("");
    setShowReassignDialog(true);
  };

  // Handle cancel order
  const handleCancelOrder = (order: Order) => {
    setSelectedOrderForCancel(order);
    setCancelReason("");
    setShowCancelOrderDialog(true);
  };

  // Confirm cancel order
  const handleConfirmCancelOrder = async () => {
    if (!selectedOrderForCancel) return;

    if (!cancelReason) {
      toast.error("Please select a reason for cancellation");
      return;
    }

    if (!USE_MOCK_DATA) {
      try {
        await ordersService.cancelOrder(selectedOrderForCancel.id, cancelReason);
      } catch (error) {
        toast.error("Failed to cancel order", {
          description: error instanceof Error ? error.message : "Please try again"
        });
        return;
      }
    }

    setOrders(prev => prev.map(o =>
      o.id === selectedOrderForCancel.id ? { ...o, status: "cancelled" as const } : o
    ));

    toast.success("Order Cancelled Successfully!", {
      description: `${selectedOrderForCancel.id} has been cancelled`
    });

    setShowCancelOrderDialog(false);
    setSelectedOrderForCancel(null);
    setCancelReason("");
  };

  // Handle bulk user assignment confirmation
  const handleConfirmBulkAssignment = () => {
    if (!bulkAssignUserId) {
      toast.error("Please select a user to assign orders to");
      return;
    }

    const selectedWorker = workers.find(w => w.id === bulkAssignUserId);
    if (!selectedWorker) {
      toast.error("Selected user not found");
      return;
    }

    // Filter out orders that can't be assigned
    const assignableOrderIds = selectedOrders.filter(orderId => {
      const order = orders.find(o => o.id === orderId);
      return order && order.status !== "shipped";
    });

    if (assignableOrderIds.length === 0) {
      toast.error("No assignable orders selected");
      return;
    }

    // Assign all selected orders to the chosen user
    setOrders(prev =>
      prev.map(order =>
        assignableOrderIds.includes(order.id)
          ? {
              ...order,
              assignedTo: selectedWorker.name,
              assignedStaff: selectedWorker.name,
              status: "in-progress" as const,
              lastUpdated: new Date().toISOString()
            }
          : order
      )
    );

    // Update worker workload
    setWorkers(prev =>
      prev.map(worker =>
        worker.id === bulkAssignUserId
          ? {
              ...worker,
              workload: Math.min(100, worker.workload + (assignableOrderIds.length * 15)), // Increase workload based on number of orders
              lastActivity: "Just now"
            }
          : worker
      )
    );

    // Close dialog and show success message
    setShowBulkAssignDialog(false);
    const skippedCount = selectedOrders.length - assignableOrderIds.length;
    toast.success(`Bulk assigned ${assignableOrderIds.length} orders to ${selectedWorker.name}`, {
      description: skippedCount > 0
        ? `${skippedCount} orders skipped (shipped orders cannot be reassigned)`
        : bulkAssignNotes ? `Note: ${bulkAssignNotes}` : "Orders successfully assigned"
    });

    // Clear selections
    setSelectedOrders([]);
    setBulkAssignUserId("");
    setBulkAssignNotes("");
  };

  // Handle edit order
  const handleEditOrder = (order: Order) => {
    setSelectedOrderForEdit(order);
    setEditFormData({
      priority: order.priority || "",
      shippingMethod: order.shippingMethod || "",
      deliveryPartner: order.deliveryPartner || "",
      specialHandling: order.specialHandling || [],
      specialInstructions: order.specialInstructions || "",
      merchantPhone: order.merchantPhone || "",
      merchantEmail: order.merchantEmail || "",
      merchantAddress: order.merchantAddress || ""
    });
    setShowEditOrderDialog(true);
  };

  // Handle reassignment confirmation
  const handleConfirmReassignment = async () => {
    if (!selectedOrderForReassign || !selectedWorkerId) {
      toast.error("Please select a worker");
      return;
    }

    if (!reassignReason) {
      toast.error("Please provide a reason for reassignment");
      return;
    }

    const selectedWorker = workers.find(w => w.id === selectedWorkerId);
    if (!selectedWorker) {
      toast.error("Selected worker not found");
      return;
    }

    if (!USE_MOCK_DATA) {
      try {
        await ordersService.assignOrder(selectedOrderForReassign.id, {
          assignee_id: selectedWorkerId,
          notes: `${reassignReason}${reassignNotes ? ` - ${reassignNotes}` : ''}`,
        });
      } catch (error) {
        toast.error("Failed to reassign order", {
          description: error instanceof Error ? error.message : "Please try again"
        });
        return;
      }
    }

    // Update the order assignment
    setOrders(prev =>
      prev.map(order =>
        order.id === selectedOrderForReassign.id
          ? {
              ...order,
              assignedTo: selectedWorker.name,
              assignedStaff: selectedWorker.name,
              lastUpdated: new Date().toISOString()
            }
          : order
      )
    );

    // Update worker workloads
    setWorkers(prev =>
      prev.map(worker => {
        if (worker.id === selectedWorkerId) {
          // Increase workload for new assignee
          return {
            ...worker,
            workload: Math.min(100, worker.workload + 25),
            currentOrder: selectedOrderForReassign.id,
            lastActivity: "Just now"
          };
        } else if (worker.name === selectedOrderForReassign.assignedTo) {
          // Decrease workload for previous assignee
          return {
            ...worker,
            workload: Math.max(0, worker.workload - 25),
            currentOrder: worker.currentOrder === selectedOrderForReassign.id ? undefined : worker.currentOrder
          };
        }
        return worker;
      })
    );

    // Close dialog and show success message
    setShowReassignDialog(false);
    toast.success("Order Reassigned Successfully!", {
      description: `${selectedOrderForReassign.id} has been reassigned to ${selectedWorker.name}`
    });
  };

  // Handle edit order confirmation
  const handleConfirmEditOrder = () => {
    if (!selectedOrderForEdit) {
      toast.error("No order selected for editing");
      return;
    }

    // Validate required fields
    if (!editFormData.priority) {
      toast.error("Please select a priority level");
      return;
    }

    // Update the order with new details
    setOrders(prev =>
      prev.map(order =>
        order.id === selectedOrderForEdit.id
          ? {
              ...order,
              priority: editFormData.priority as Order["priority"],
              shippingMethod: editFormData.shippingMethod || order.shippingMethod,
              deliveryPartner: editFormData.deliveryPartner || order.deliveryPartner,
              specialHandling: editFormData.specialHandling.length > 0 ? editFormData.specialHandling : order.specialHandling,
              specialInstructions: editFormData.specialInstructions || order.specialInstructions,
              merchantPhone: editFormData.merchantPhone || order.merchantPhone,
              merchantEmail: editFormData.merchantEmail || order.merchantEmail,
              merchantAddress: editFormData.merchantAddress || order.merchantAddress,
              lastUpdated: new Date().toISOString()
            }
          : order
      )
    );

    // Close dialog and show success message
    setShowEditOrderDialog(false);
    toast.success("Order Updated Successfully!", {
      description: `${selectedOrderForEdit.id} has been updated with new details`
    });
  };

  // Handle special handling changes
  const handleSpecialHandlingChange = (handling: string, checked: boolean) => {
    setEditFormData(prev => ({
      ...prev,
      specialHandling: checked
        ? [...prev.specialHandling, handling]
        : prev.specialHandling.filter(h => h !== handling)
    }));
  };

  // Auto-refresh data
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate live updates
      setOrders(prevOrders =>
        prevOrders.map(order => ({
          ...order,
          lastUpdated: new Date().toISOString(),
          progress: Math.min(100, Math.round(order.progress + Math.random() * 5))
        }))
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Filter regular orders
  const filteredRegularOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.merchantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.merchantName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Filter return orders
  const filteredReturnOrders = returnOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.merchantSource?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.returnStatus === statusFilter;
    const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Filter cancellation orders
  const filteredCancellationOrders = cancellationOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.merchantName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.cancellationStatus === statusFilter;
    const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Filter supplier returns
  const filteredSupplierReturns = supplierReturns.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.supplierName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.returnStatus === statusFilter;
    const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Filter replacement orders
  const filteredReplacementOrders = replacementOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.merchantName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.replacementStatus === statusFilter;
    const matchesPriority = priorityFilter === "all" || order.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Combine all filtered orders
  const allFilteredOrders = [
    ...filteredRegularOrders,
    ...filteredReturnOrders,
    ...filteredCancellationOrders,
    ...filteredSupplierReturns,
    ...filteredReplacementOrders
  ];

  // Pagination calculations
  const totalPages = Math.ceil(allFilteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = allFilteredOrders.slice(startIndex, endIndex);

  // Separate current items back into their types for rendering
  const paginatedOrders = currentItems.filter((item: AllOrderTypes): item is Order => 'merchantName' in item && !('returnStatus' in item) && !('cancellationStatus' in item) && !('replacementStatus' in item));
  const paginatedReturnOrders = currentItems.filter((item: AllOrderTypes): item is ReturnOrder => 'returnStatus' in item && 'merchantSource' in item);
  const paginatedCancellationOrders = currentItems.filter((item: AllOrderTypes): item is CancellationOrder => 'cancellationStatus' in item && !('returnStatus' in item));
  const paginatedSupplierReturns = currentItems.filter((item: AllOrderTypes): item is SupplierReturn => 'supplierName' in item);
  const paginatedReplacementOrders = currentItems.filter((item: AllOrderTypes): item is ReplacementOrder => 'replacementStatus' in item);

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Statistics
  const stats = {
    totalOrders: orders.length + returnOrders.length + cancellationOrders.length + supplierReturns.length + replacementOrders.length,
    pendingOrders: orders.filter(o => o.status === "pending").length,
    activeOrders: orders.filter(o => ["picking", "packing", "handover", "in-progress"].includes(o.status as string)).length,
    completedToday: orders.filter(o => (o.status as string) === "delivered").length,
    exceptionsActive: orders.filter(o => (o.status as string) === "exception").length,
    cancelledOrders: cancellationOrders.length,
    returnedOrders: orders.filter(o => (o.status as string) === "returned").length,
    newOrders: orders.length + replacementOrders.length,
    returnOrders: returnOrders.length,
    supplierReturns: supplierReturns.length,
    replacementOrders: replacementOrders.length,
    slaViolations: orders.filter(o => o.slaStatus === "overdue").length,
    avgEfficiency: workers.reduce((acc, w) => acc + w.efficiency, 0) / workers.length,
    activeWorkers: workers.filter(w => w.status === "active").length,
    idleWorkers: workers.filter(w => w.status === "idle").length,
    assignedOrders: orders.filter(o => o.assignedTo && ["picking", "packing", "handover", "in-progress"].includes(o.status as string)).length,
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
      case "shipped": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      case "cancelled": return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
      default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    }
  };

  const getPriorityColor = (priority: Order["priority"]) => {
    switch (priority) {
      case "high": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      case "urgent": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      case "critical": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      case "medium": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "low": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    }
  };

  const getSLAColor = (slaStatus: Order["slaStatus"]) => {
    switch (slaStatus) {
      case "on-time": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      case "at-risk": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "overdue": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      case "violated": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
      default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    }
  };

  const getWorkerStatusColor = (status: Worker["status"]) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "idle": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "break": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "offline": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const getWorkflowStepColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "pending": return "bg-muted text-foreground";
      case "skipped": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getItemStatusColor = (status: string) => {
    switch (status) {
      case "picked": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "packed": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getReturnStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
      case "shipped": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      case "cancelled": return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
      default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    }
  };

  const getCancellationStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
      case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
      case "shipped": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
      case "cancelled": return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
      default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    }
  };

  const handleOrderAction = (action: string, orderId?: string) => {
    switch (action) {
      case "bulk-assign":
        if (selectedOrders.length > 0) {
          // Filter out orders that can't be assigned (cancelled, returned, delivered)
          const assignableOrderIds = selectedOrders.filter(orderId => {
            const order = orders.find(o => o.id === orderId);
            return order && order.status !== "shipped";
          });

          if (assignableOrderIds.length === 0) {
            toast.error("No assignable orders selected", {
              description: "Shipped orders cannot be reassigned"
            });
            return;
          }

          const availableWorkers = workers.filter(w => w.workload < 60);
          if (availableWorkers.length === 0) {
            toast.error("No available workers for bulk assignment");
            return;
          }

          assignableOrderIds.forEach((orderId, index) => {
            const worker = availableWorkers[index % availableWorkers.length];
            setOrders(prev =>
              prev.map(o =>
                o.id === orderId
                  ? { ...o, assignedTo: worker.name, assignedStaff: worker.name, status: "in-progress" as const }
                  : o
              )
            );
          });

          const skippedCount = selectedOrders.length - assignableOrderIds.length;
          toast.success(`Bulk assigned ${assignableOrderIds.length} orders`, {
            description: skippedCount > 0
              ? `${skippedCount} orders skipped (cancelled/returned/delivered)`
              : "Orders distributed among available workers"
          });
          setSelectedOrders([]);
        }
        break;
      case "bulk-assign-user":
        if (selectedOrders.length > 0) {
          // Filter out orders that can't be assigned (shipped orders)
          const assignableOrderIds = selectedOrders.filter(orderId => {
            const order = orders.find(o => o.id === orderId);
            return order && order.status !== "shipped";
          });

          if (assignableOrderIds.length === 0) {
            toast.error("No assignable orders selected", {
              description: "Shipped orders cannot be reassigned"
            });
            return;
          }

          // Open the bulk assignment dialog
          setBulkAssignUserId("");
          setBulkAssignNotes("");
          setShowBulkAssignDialog(true);
        }
        break;
      default:
        toast.info(`${action} action triggered`);
    }
  };

  // View Details Page (full page, not dialog)
  if (showOrderDetailsDialog && selectedOrderForDetails) {
    // Mock order items for display
    const orderItems = selectedOrderForDetails.items || [
      { id: "ITM-001", name: "POS Terminal", sku: "POS-001", quantity: 2, location: "A-1-B5", status: "picked" as const },
      { id: "ITM-002", name: "Receipt Printer", sku: "PRT-002", quantity: 2, location: "A-1-C3", status: "pending" as const },
      { id: "ITM-003", name: "Barcode Scanner", sku: "SCN-003", quantity: 1, location: "A-1-D2", status: "pending" as const },
    ];
    const subtotal = selectedOrderForDetails.totalAmount || 989.95;
    const tax = subtotal * 0.08;
    const shipping = 15.00;
    const total = subtotal + tax + shipping;

    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto space-y-6">
          {/* Header with Order Info and Buttons */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-foreground">{selectedOrderForDetails.id}</h1>
                {/* <Badge className={getStatusColor(selectedOrderForDetails.status)}>
                  {selectedOrderForDetails.status === 'pending' ? 'To-Do' : selectedOrderForDetails.status}
                </Badge>
                <Badge className={getPriorityColor(selectedOrderForDetails.priority)}>
                  {selectedOrderForDetails.priority.charAt(0).toUpperCase() + selectedOrderForDetails.priority.slice(1)} Priority
                </Badge>
                <Badge className={getSLAColor(selectedOrderForDetails.slaStatus)}>
                  {selectedOrderForDetails.slaStatus === 'on-time' ? 'On-Time' : selectedOrderForDetails.slaStatus === 'at-risk' ? 'At-Risk' : 'Overdue'}
                </Badge> */}
              </div>
              {/* Date info with icons */}
              <div className="flex items-center gap-6 mt-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Ordered on {selectedOrderForDetails.createdAt}</span>
                </div>
                <div className="flex items-center gap-2 text-orange-600">
                  <Clock className="w-4 h-4" />
                  <span>Due by {selectedOrderForDetails.estimatedCompletion}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="text-red-600 border-red-200 hover:bg-red-50"
                onClick={() => {
                  handleCancelOrder(selectedOrderForDetails);
                }}
              >
                Cancel Order
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowOrderDetailsDialog(false);
                  setSelectedOrderForDetails(null);
                }}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Orders
              </Button>
            </div>
          </div>

          {/* Order Details Content - Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - 2/3 width */}
            <div className="lg:col-span-2 space-y-6">
              {/* Merchant Information */}
              <Card>
                <CardHeader className="gap-0">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <User className="w-5 h-5 text-blue-600" />
                    Merchant Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Merchant Name</p>
                    <p className="font-semibold text-lg">{selectedOrderForDetails.merchantName}</p>
                  </div>
                  {selectedOrderForDetails.merchantEmail && (
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span className="text-blue-600">{selectedOrderForDetails.merchantEmail}</span>
                      </div>
                    </div>
                  )}
                  {selectedOrderForDetails.merchantPhone && (
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span className="text-blue-600">{selectedOrderForDetails.merchantPhone}</span>
                      </div>
                    </div>
                  )}
                  {selectedOrderForDetails.merchantAddress && (
                    <div>
                      <p className="text-sm text-muted-foreground">Address</p>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedOrderForDetails.merchantAddress}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Package className="w-5 h-5 text-blue-600" />
                    Order Items
                  </CardTitle>
                  <CardDescription>{orderItems.length} item(s) total</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted hover:bg-muted">
                          <TableHead className="w-[13%] text-base">Product Name</TableHead>
                          <TableHead className="w-[18%] text-base">SKU</TableHead>
                          <TableHead className="w-[13%] text-base">Qty</TableHead>
                          <TableHead className="w-[11%] text-base">Location</TableHead>
                          {/* <TableHead className="w-[11%] text-base">Status</TableHead> */}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orderItems.map((item, index) => (
                          <TableRow key={index} className="hover:bg-muted/50">
                            <TableCell className="font-medium w-[13%]">{item.name}</TableCell>
                            <TableCell className="w-[18%]">{item.sku}</TableCell>
                            <TableCell className="w-[10%]">{item.quantity}</TableCell>
                            <TableCell className="w-[11%]">{item.location}</TableCell>
                            {/* <TableCell className="w-[13%]">
                              <Badge className={getItemStatusColor(item.status)} variant="secondary">
                                {item.status}
                              </Badge>
                            </TableCell> */}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - 1/3 width */}
            <div className="space-y-6">
              {/* Order Summary */}
              <Card>
                <CardHeader className="gap-0">
                  <CardTitle className="text-base">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t">
                    <span className="font-medium">Total</span>
                    <span className="font-bold text-xl">${total.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Order Information */}
              <Card>
                <CardHeader className="gap-0">
                  <CardTitle className="text-base">Order Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Order Type</p>
                    <p className="font-medium">Hardware</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Order Status</p>
                    <Badge className={`mt-1 ${getStatusColor(selectedOrderForDetails.status)}`}>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {selectedOrderForDetails.status === 'pending' ? 'To-Do' : selectedOrderForDetails.status === 'in-progress' ? 'In Progress' : selectedOrderForDetails.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Priority Level</p>
                    <Badge className={`mt-1 ${getPriorityColor(selectedOrderForDetails.priority)}`}>
                      {selectedOrderForDetails.priority === 'high' || selectedOrderForDetails.priority === 'urgent' || selectedOrderForDetails.priority === 'critical' ? 'High Priority' :
                       selectedOrderForDetails.priority === 'medium' ? 'Medium Priority' : 'Low Priority'}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">SLA Status</p>
                    <Badge className={getSLAColor(selectedOrderForDetails.slaStatus)}>
                      {selectedOrderForDetails.slaStatus === 'on-time' ? 'On-Time' : selectedOrderForDetails.slaStatus === 'at-risk' ? 'At-Risk' : 'Overdue'}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Warehouse Location</p>
                    <p className="font-medium">{selectedOrderForDetails.location || 'Zone A'}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Order Timeline */}
              <Card>
                <CardHeader className="gap-0">
                  <CardTitle className="text-base">Order Timeline</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Order Placed</p>
                      <p className="text-sm text-muted-foreground">{selectedOrderForDetails.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium">Processing Started</p>
                      <p className="text-sm text-muted-foreground">Assigned to {selectedOrderForDetails.assignedTo || selectedOrderForDetails.assignedStaff || 'John Smith'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Assignment History */}
              <Card>
                <CardHeader className="gap-0">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Clock className="w-5 h-5" />
                    Assignment History
                  </CardTitle>
                  <CardDescription>Track all assignment changes for this order</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm">
                        Assigned to <span className="text-blue-600 font-medium">{selectedOrderForDetails.assignedTo || selectedOrderForDetails.assignedStaff || 'John Smith'}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">by System</p>
                      <p className="text-xs text-muted-foreground">Auto-assigned based on skills and workload</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {selectedOrderForDetails.createdAt}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Cancel Order Dialog */}
        <Dialog open={showCancelOrderDialog} onOpenChange={setShowCancelOrderDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-600">
                <X className="w-5 h-5" />
                Cancel Order
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to cancel order {selectedOrderForCancel?.id}?
              </DialogDescription>
            </DialogHeader>

            {selectedOrderForCancel && (
              <div className="space-y-4 p-4">
                {/* Order Info */}
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Order ID:</span>
                      <span className="font-medium">{selectedOrderForCancel.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Merchant:</span>
                      <span className="font-medium">{selectedOrderForCancel.merchantName}</span>
                    </div>
                  </div>
                </div>

                {/* Cancellation Reason */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Reason for Cancellation *</Label>
                  <Select value={cancelReason} onValueChange={setCancelReason}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="merchant-request">Merchant Request</SelectItem>
                      <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                      <SelectItem value="duplicate-order">Duplicate Order</SelectItem>
                      <SelectItem value="pricing-error">Pricing Error</SelectItem>
                      <SelectItem value="shipping-issue">Shipping Issue</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Warning */}
                <div className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-red-700 dark:text-red-400">
                    <p className="font-medium">Warning</p>
                    <p className="mt-1">This action cannot be undone. The order will be moved to cancelled status.</p>
                  </div>
                </div>
              </div>
            )}

            <DialogFooter>
              <Button
                onClick={handleConfirmCancelOrder}
                disabled={!cancelReason}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel Order
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <AsyncDataContainer isLoading={isLoading} minHeight="auto">
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Package className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">
              Order Management
            </h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">
              Comprehensive oversight and control center for warehouse operations
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            onClick={() => onNavigateToCreateOrder?.()}
            variant="outline"
          >
            Create Order
          </Button>
          <Button
            onClick={() => onNavigateToMerchantReturn?.()}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 text-white font-medium"
          >
            Return Order
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <Tabs value={orderTypeFilter} onValueChange={setOrderTypeFilter} className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto gap-2 bg-transparent p-0">
          <TabsTrigger
            value="total"
            className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
          >
            <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
              Total Orders
            </span>
            <span className="text-lg text-foreground leading-tight">
              {stats.totalOrders}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="new"
            className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
          >
            <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
              New Orders
            </span>
            <span className="text-lg text-foreground leading-tight">
              {stats.newOrders}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="return"
            className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
          >
            <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
              Return Orders
            </span>
            <span className="text-lg text-foreground leading-tight">
              {stats.returnOrders}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="supplier"
            className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
          >
            <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
              Supplier Returns
            </span>
            <span className="text-lg text-foreground leading-tight">
              {stats.supplierReturns}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="cancelled"
            className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
          >
            <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
              Cancelled Orders
            </span>
            <span className="text-lg text-foreground leading-tight">
              {stats.cancelledOrders}
            </span>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Main Content */}
      <div className="space-y-4 sm:space-y-6">
        {/* Orders Overview Table */}
        <Card className="border border-border/60 shadow-sm">
          {/* Search and Filters */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search orders by ID or merchant name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">To-Do</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="blocked">Blocked</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Orders Table */}
          <div className="border rounded-lg overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted hover:bg-muted">
                  <TableHead className="text-left w-[13%] text-base">Order</TableHead>
                  <TableHead className="text-left w-[18%] hidden sm:table-cell text-base">Merchants</TableHead>
                  <TableHead className="text-left w-[10%] hidden md:table-cell text-base">Items</TableHead>
                  <TableHead className="text-left w-[13%] text-base">Status</TableHead>
                  <TableHead className="text-left w-[11%] hidden lg:table-cell text-base">Priority</TableHead>
                  <TableHead className="text-left w-[13%] hidden lg:table-cell text-base">Assigned To</TableHead>
                  <TableHead className="text-left w-[11%] hidden xl:table-cell text-base">SLA Status</TableHead>
                  <TableHead className="text-left w-[11%] pl-8 text-base">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Regular Orders */}
                {(orderTypeFilter === "total" || orderTypeFilter === "new") && paginatedOrders.map((order: Order) => (
                  <TableRow key={order.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium w-[13%]">
                      <span>{order.id}</span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell w-[18%]">
                      <div className="truncate">{order.merchantName}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell w-[10%]">
                      <div className="truncate">4</div>
                    </TableCell>
                    <TableCell className="w-[13%]">
                      <Badge className={`text-xs ${getStatusColor(order.status)} w-20`}>
                        <span className="capitalize">{order.status === 'pending' ? 'To-Do' : order.status}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[11%]">
                      <Badge className={`text-xs ${getPriorityColor(order.priority)} w-16`}>
                        {order.priority.charAt(0).toUpperCase() + order.priority.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[13%]">
                      <div className="text-sm text-foreground truncate">
                        {order.assignedTo || 'Unassigned'}
                      </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell w-[11%]">
                      {order.slaStatus && (
                        <Badge className={`text-xs ${getSLAColor(order.slaStatus)} w-16`}>
                          <span className="capitalize">{order.slaStatus === 'on-time' ? 'On-Time' : order.slaStatus === 'at-risk' ? 'At-Risk' : 'Overdue'}</span>
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-left pl-8 w-[11%]">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleViewDetails(order)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {(!order.assignedTo || order.assignedTo === "Unassigned") && (
                            <DropdownMenuItem onClick={() => handleEditOrder(order)}>
                              <Edit3 className="w-4 h-4 mr-2" />
                              Edit Order
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleReassignOrder(order)}>
                            <UserCheck className="w-4 h-4 mr-2" />
                            Reassign
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleCancelOrder(order)} className="text-red-600">
                            <X className="w-4 h-4 mr-2" />
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}

                {/* Return Orders */}
                {(orderTypeFilter === "total" || orderTypeFilter === "return") && (paginatedReturnOrders as ReturnOrder[]).map((returnOrder: ReturnOrder) => (
                  <TableRow key={returnOrder.id} className="hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20/70 bg-transparent dark:bg-orange-950/20/50">
                    <TableCell className="font-medium w-[13%]">
                      <span>{returnOrder.id}</span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell w-[18%]">
                      <div className="truncate">{returnOrder.merchantSource}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell w-[10%]">
                      <div className="text-sm text-foreground truncate">
                        {Array.isArray(returnOrder.itemsReturned) ? returnOrder.itemsReturned.length : (typeof returnOrder.itemsReturned === 'string' ? returnOrder.itemsReturned.split(',').length : returnOrder.itemsReturned)}
                      </div>
                    </TableCell>
                    <TableCell className="w-[13%]">
                      <Badge className={`text-xs ${getReturnStatusColor(returnOrder.returnStatus)} w-20`}>
                        <span className="capitalize">{returnOrder.returnStatus === 'pending' ? 'To-Do' : returnOrder.returnStatus}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[11%]">
                      <Badge className={`text-xs ${getPriorityColor(returnOrder.priority as "low" | "medium" | "high")} w-16`}>
                        {returnOrder.priority.charAt(0).toUpperCase() + returnOrder.priority.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[13%]">
                      <div className="text-sm text-foreground truncate">
                        {returnOrder.assignedTo || 'Unassigned'}
                      </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell w-[11%]">
                      <Badge className="text-xs bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 w-16">
                        N/A
                      </Badge>
                    </TableCell>
                    <TableCell className="text-left pl-8 w-[11%]">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleViewDetails(returnOrder as any)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {(!returnOrder.assignedTo || returnOrder.assignedTo === "Unassigned") && (
                            <DropdownMenuItem onClick={() => handleEditOrder(returnOrder as any)}>
                              <Edit3 className="w-4 h-4 mr-2" />
                              Edit Order
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleReassignOrder(returnOrder as any)}>
                            <UserCheck className="w-4 h-4 mr-2" />
                            Reassign
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleCancelOrder(returnOrder as any)} className="text-red-600">
                            <X className="w-4 h-4 mr-2" />
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}

                {/* Cancellation Orders */}
                {(orderTypeFilter === "total" || orderTypeFilter === "cancelled") && (paginatedCancellationOrders as CancellationOrder[]).map((cancellationOrder: CancellationOrder) => (
                  <TableRow key={cancellationOrder.id} className="hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20/70 bg-transparent dark:bg-red-950/20/50">
                    <TableCell className="font-medium w-[13%]">
                      <span>{cancellationOrder.id}</span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell w-[18%]">
                      <div className="truncate">{cancellationOrder.merchantName}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell w-[10%]">
                      <div className="text-sm text-foreground truncate">
                        {typeof cancellationOrder.itemsCancelled === 'string' ? cancellationOrder.itemsCancelled.split(',').length : cancellationOrder.itemsCancelled}
                      </div>
                    </TableCell>
                    <TableCell className="w-[13%]">
                      <Badge className={`text-xs ${getCancellationStatusColor(cancellationOrder.cancellationStatus)} w-20`}>
                        <span className="capitalize">{cancellationOrder.cancellationStatus === 'pending' ? 'To-Do' : cancellationOrder.cancellationStatus}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[11%]">
                      <Badge className={`text-xs ${getPriorityColor(cancellationOrder.priority as "low" | "medium" | "high")} w-16`}>
                        {cancellationOrder.priority.charAt(0).toUpperCase() + cancellationOrder.priority.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[13%]">
                      <div className="text-sm text-foreground truncate">
                        {cancellationOrder.assignedTo || 'Unassigned'}
                      </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell w-[11%]">
                      <Badge className="text-xs bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 w-16">
                        N/A
                      </Badge>
                    </TableCell>
                    <TableCell className="text-left pl-8 w-[11%]">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleViewDetails(cancellationOrder as any)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {(!cancellationOrder.assignedTo || cancellationOrder.assignedTo === "Unassigned") && (
                            <DropdownMenuItem onClick={() => handleEditOrder(cancellationOrder as any)}>
                              <Edit3 className="w-4 h-4 mr-2" />
                              Edit Order
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleReassignOrder(cancellationOrder as any)}>
                            <UserCheck className="w-4 h-4 mr-2" />
                            Reassign
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleCancelOrder(cancellationOrder as any)} className="text-red-600">
                            <X className="w-4 h-4 mr-2" />
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}

                {/* Supplier Returns */}
                {(orderTypeFilter === "total" || orderTypeFilter === "supplier") && (paginatedSupplierReturns as SupplierReturn[]).map((supplierReturn: SupplierReturn) => (
                  <TableRow key={supplierReturn.id} className="hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20/70 bg-transparent dark:bg-purple-950/20/50">
                    <TableCell className="font-medium w-[13%]">
                      <span>{supplierReturn.id}</span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell w-[18%]">
                      <div className="truncate">{supplierReturn.supplierName}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell w-[10%]">
                      <div className="text-sm text-foreground truncate">
                        {typeof supplierReturn.itemsReturned === 'string' ? supplierReturn.itemsReturned.split(',').length : supplierReturn.itemsReturned}
                      </div>
                    </TableCell>
                    <TableCell className="w-[13%]">
                      <Badge className={`text-xs ${getReturnStatusColor(supplierReturn.returnStatus)} w-20`}>
                        <span className="capitalize">{supplierReturn.returnStatus === 'pending' ? 'To-Do' : supplierReturn.returnStatus}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[11%]">
                      <Badge className={`text-xs ${getPriorityColor(supplierReturn.priority as "low" | "medium" | "high")} w-16`}>
                        {supplierReturn.priority.charAt(0).toUpperCase() + supplierReturn.priority.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[13%]">
                      <div className="text-sm text-foreground truncate">
                        {supplierReturn.assignedTo || 'Unassigned'}
                      </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell w-[11%]">
                      <Badge className="text-xs bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 w-16">
                        N/A
                      </Badge>
                    </TableCell>
                    <TableCell className="text-left pl-8 w-[11%]">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleViewDetails(supplierReturn as any)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {(!supplierReturn.assignedTo || supplierReturn.assignedTo === "Unassigned") && (
                            <DropdownMenuItem onClick={() => handleEditOrder(supplierReturn as any)}>
                              <Edit3 className="w-4 h-4 mr-2" />
                              Edit Order
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleReassignOrder(supplierReturn as any)}>
                            <UserCheck className="w-4 h-4 mr-2" />
                            Reassign
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleCancelOrder(supplierReturn as any)} className="text-red-600">
                            <X className="w-4 h-4 mr-2" />
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}

                {/* Replacement Orders */}
                {(orderTypeFilter === "total" || orderTypeFilter === "new") && (paginatedReplacementOrders as ReplacementOrder[]).map((replacementOrder: ReplacementOrder) => (
                  <TableRow key={replacementOrder.id} className="hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20/70 bg-transparent dark:bg-blue-950/20/50">
                    <TableCell className="font-medium w-[13%]">
                      <span>{replacementOrder.id}</span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell w-[18%]">
                      <div className="truncate">{replacementOrder.merchantName}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell w-[10%]">
                      <div className="text-sm text-foreground truncate">
                        {typeof replacementOrder.itemsToReplace === 'string' ? replacementOrder.itemsToReplace.split(',').length : replacementOrder.itemsToReplace}
                      </div>
                    </TableCell>
                    <TableCell className="w-[13%]">
                      <Badge className={`text-xs ${getReturnStatusColor(replacementOrder.replacementStatus)} w-20`}>
                        <span className="capitalize">{replacementOrder.replacementStatus === 'pending' ? 'To-Do' : replacementOrder.replacementStatus}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[11%]">
                      <Badge className={`text-xs ${getPriorityColor(replacementOrder.priority as "low" | "medium" | "high")} w-16`}>
                        {replacementOrder.priority.charAt(0).toUpperCase() + replacementOrder.priority.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell w-[13%]">
                      <div className="text-sm text-foreground truncate">
                        {replacementOrder.assignedTo || 'Unassigned'}
                      </div>
                    </TableCell>
                    <TableCell className="hidden xl:table-cell w-[11%]">
                      <Badge className="text-xs bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 w-16">
                        N/A
                      </Badge>
                    </TableCell>
                    <TableCell className="text-left pl-8 w-[11%]">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleViewDetails(replacementOrder as any)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          {(!replacementOrder.assignedTo || replacementOrder.assignedTo === "Unassigned") && (
                            <DropdownMenuItem onClick={() => handleEditOrder(replacementOrder as any)}>
                              <Edit3 className="w-4 h-4 mr-2" />
                              Edit Order
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleReassignOrder(replacementOrder as any)}>
                            <UserCheck className="w-4 h-4 mr-2" />
                            Reassign
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleCancelOrder(replacementOrder as any)} className="text-red-600">
                            <X className="w-4 h-4 mr-2" />
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {allFilteredOrders.length > 0 && (
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, allFilteredOrders.length)} of {allFilteredOrders.length} orders
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className="gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                <div className="text-sm text-muted-foreground px-2">
                  Page {currentPage} of {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="gap-1"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>

      {/* Auto-Assign All Flow Dialog */}
      <AutoAssignAllFlow
        open={showAutoAssignFlow}
        onOpenChange={setShowAutoAssignFlow}
        pendingOrders={pendingOrders as any}
        availableWorkers={availableWorkers}
        onAssignmentComplete={handleAutoAssignmentComplete}
      />

      {/* Reassign Order Dialog */}
      <Dialog open={showReassignDialog} onOpenChange={setShowReassignDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5" />
              Reassign Order - {selectedOrderForReassign?.id}
            </DialogTitle>
            <DialogDescription>
              Select a new worker to reassign this order and provide a reason for the change
            </DialogDescription>
          </DialogHeader>

          {selectedOrderForReassign && (
            <div className="space-y-6 p-6">
              {/* Worker Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Select New Worker</Label>
                <Select value={selectedWorkerId} onValueChange={setSelectedWorkerId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a worker to reassign this order to..." />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableWorkersForReassign(selectedOrderForReassign.id).map((worker) => (
                      <SelectItem key={worker.id} value={worker.id}>
                        {worker.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Reassignment Reason */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Reason for Reassignment</Label>
                <Select value={reassignReason} onValueChange={setReassignReason}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="workload-balance">Workload Balancing</SelectItem>
                    <SelectItem value="skill-match">Better Skill Match</SelectItem>
                    <SelectItem value="availability">Worker Availability</SelectItem>
                    <SelectItem value="priority-change">Priority Change</SelectItem>
                    <SelectItem value="worker-request">Worker Request</SelectItem>
                    <SelectItem value="exception-handling">Exception Handling</SelectItem>
                    <SelectItem value="efficiency-optimization">Efficiency Optimization</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end">
                <Button
                  onClick={handleConfirmReassignment}
                  disabled={!selectedWorkerId}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                >
                  Confirm Reassignment
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Order Dialog */}
      <Dialog open={showEditOrderDialog} onOpenChange={setShowEditOrderDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit3 className="w-5 h-5" />
              Edit Order - {selectedOrderForEdit?.id}
            </DialogTitle>
            <DialogDescription>
              Modify order details and settings. Changes will update the order workflow.
            </DialogDescription>
          </DialogHeader>

          {selectedOrderForEdit && (
            <ScrollArea className="flex-1 pr-4">
              <ScrollArea className="h-[calc(100vh-200px)] pr-4">
                <div className="space-y-6">
                  {/* Order Priority & Basic Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        Order Priority & Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Priority Level *</Label>
                        <Select value={editFormData.priority} onValueChange={(value) => setEditFormData(prev => ({ ...prev, priority: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                                Low Priority
                              </div>
                            </SelectItem>
                            <SelectItem value="medium">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                                Medium Priority
                              </div>
                            </SelectItem>
                            <SelectItem value="high">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                High Priority
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Special Instructions</Label>
                        <Textarea
                          placeholder="Enter any special instructions or notes for this order..."
                          value={editFormData.specialInstructions}
                          onChange={(e) => setEditFormData(prev => ({ ...prev, specialInstructions: e.target.value }))}
                          rows={3}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Special Handling Requirements */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        Special Handling Requirements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-3">
                        {["Fragile", "Express", "Signature Required", "Temperature Sensitive", "High Value", "Oversized"].map((handling) => (
                          <div key={handling} className="flex items-center space-x-2">
                            <Checkbox
                              id={handling}
                              checked={editFormData.specialHandling.includes(handling)}
                              onCheckedChange={(checked) => handleSpecialHandlingChange(handling, checked as boolean)}
                            />
                            <Label htmlFor={handling} className="text-sm">{handling}</Label>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Shipping & Delivery Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Truck className="w-5 h-5" />
                        Shipping & Delivery
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Shipping Method</Label>
                          <Select value={editFormData.shippingMethod} onValueChange={(value) => setEditFormData(prev => ({ ...prev, shippingMethod: value }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select shipping method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Standard Shipping">Standard Shipping (3-5 days)</SelectItem>
                              <SelectItem value="Express Shipping">Express Shipping (1-2 days)</SelectItem>
                              <SelectItem value="Express Overnight">Express Overnight</SelectItem>
                              <SelectItem value="Same Day Delivery">Same Day Delivery</SelectItem>
                              <SelectItem value="Local Pickup">Local Pickup</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Delivery Partner</Label>
                          <Select value={editFormData.deliveryPartner} onValueChange={(value) => setEditFormData(prev => ({ ...prev, deliveryPartner: value }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select delivery partner" />
                            </SelectTrigger>
                            <SelectContent>
                              {mockDeliveryPartners.map((partner) => (
                                <SelectItem key={partner.id} value={partner.name}>
                                  <div className="flex items-center justify-between w-full">
                                    <span>{partner.name}</span>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                      <span>{partner.efficiency}% efficiency</span>
                                      <span>•</span>
                                      <span>{partner.averageDeliveryTime}</span>
                                    </div>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Current Tracking Info (if exists) */}
                      {selectedOrderForEdit.trackingNumber && (
                        <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
                          <CardContent className="p-4">
                            <div className="space-y-2">
                              <Label className="text-sm font-medium text-blue-900">Current Tracking</Label>
                              <div className="flex items-center gap-2">
                                <Truck className="w-4 h-4 text-blue-600" />
                                <span className="font-medium text-blue-900">{selectedOrderForEdit.trackingNumber}</span>
                                <Badge variant="outline" className="border-blue-300 text-blue-700">
                                  {selectedOrderForEdit.deliveryPartner}
                                </Badge>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </CardContent>
                  </Card>

                  {/* Merchant Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5" />
                        Merchant Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Merchant Phone</Label>
                          <Input
                            placeholder="Enter merchant phone number"
                            value={editFormData.merchantPhone}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, merchantPhone: e.target.value }))}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Merchant Email</Label>
                          <Input
                            placeholder="Enter merchant email address"
                            type="email"
                            value={editFormData.merchantEmail}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, merchantEmail: e.target.value }))}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Merchant Address</Label>
                        <Textarea
                          placeholder="Enter full merchant address"
                          value={editFormData.merchantAddress}
                          onChange={(e) => setEditFormData(prev => ({ ...prev, merchantAddress: e.target.value }))}
                          rows={3}
                        />
                      </div>

                      {/* Current Order Value */}
                      {selectedOrderForEdit.totalAmount && (
                        <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
                          <CardContent className="p-4">
                            <div className="space-y-2">
                              <Label className="text-sm font-medium text-green-900">Order Value</Label>
                              <p className="text-lg font-semibold text-green-800 dark:text-green-400">
                                ${selectedOrderForEdit.totalAmount.toLocaleString()}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </ScrollArea>
          )}

          <DialogFooter className="flex-shrink-0">
            <Button
              onClick={handleConfirmEditOrder}
              disabled={!editFormData.priority}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Bulk User Assignment Dialog */}
      <Dialog open={showBulkAssignDialog} onOpenChange={setShowBulkAssignDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5" />
              Bulk Assign Orders to User
            </DialogTitle>
            <DialogDescription>
              Assign {selectedOrders.length} selected orders to a specific user
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* User Selection */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Select User</Label>
              <Select value={bulkAssignUserId} onValueChange={setBulkAssignUserId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a user to assign orders to..." />
                </SelectTrigger>
                <SelectContent>
                  {workers
                    .filter(worker => worker.status === "active" || worker.status === "idle")
                    .map((worker) => (
                      <SelectItem key={worker.id} value={worker.id}>
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="text-xs">
                                {worker.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <span className="font-medium">{worker.name}</span>
                              <span className="text-xs text-muted-foreground ml-2">
                                ({worker.role})
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Badge
                              variant="outline"
                              className={getWorkerStatusColor(worker.status)}
                            >
                              {worker.status}
                            </Badge>
                            <span>{worker.workload}% load</span>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            {/* Assignment Summary */}
            {selectedOrders.length > 0 && (
              <div className="bg-transparent dark:bg-blue-950/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-blue-900">Orders to Assign:</span>
                    <span className="font-semibold text-blue-900">{selectedOrders.length}</span>
                  </div>
                  <div className="text-xs text-blue-700">
                    Selected orders will be assigned to the chosen user
                  </div>
                </div>
              </div>
            )}

            {/* Optional Notes */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Assignment Notes (Optional)</Label>
              <Textarea
                placeholder="Add any notes or special instructions for this bulk assignment..."
                value={bulkAssignNotes}
                onChange={(e) => setBulkAssignNotes(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowBulkAssignDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmBulkAssignment}
              disabled={!bulkAssignUserId}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Assign Orders
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Order Dialog */}
      <Dialog open={showCancelOrderDialog} onOpenChange={setShowCancelOrderDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <X className="w-5 h-5" />
              Cancel Order
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel order {selectedOrderForCancel?.id}?
            </DialogDescription>
          </DialogHeader>

          {selectedOrderForCancel && (
            <div className="space-y-4 p-4">
              {/* Order Info */}
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="font-medium">{selectedOrderForCancel.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Merchant:</span>
                    <span className="font-medium">{selectedOrderForCancel.merchantName}</span>
                  </div>
                </div>
              </div>

              {/* Cancellation Reason */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Reason for Cancellation *</Label>
                <Select value={cancelReason} onValueChange={setCancelReason}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="merchant-request">Merchant Request</SelectItem>
                    <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                    <SelectItem value="duplicate-order">Duplicate Order</SelectItem>
                    <SelectItem value="pricing-error">Pricing Error</SelectItem>
                    <SelectItem value="shipping-issue">Shipping Issue</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Warning */}
              <div className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-red-700 dark:text-red-400">
                  <p className="font-medium">Warning</p>
                  <p className="mt-1">This action cannot be undone. The order will be moved to cancelled status.</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              onClick={handleConfirmCancelOrder}
              disabled={!cancelReason}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      </div>
    </div>
    </AsyncDataContainer>
  );
}
