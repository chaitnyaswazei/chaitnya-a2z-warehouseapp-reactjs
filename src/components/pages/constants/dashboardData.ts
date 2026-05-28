import { 
  CheckCircle, 
  Target, 
  Clock, 
  TrendingUp, 
  Users, 
  Package, 
  AlertTriangle, 
  Activity, 
  Monitor, 
  BarChart3, 
  Zap,
  Wrench,
  ShoppingCart,
  UserMinus,
  PackageX,
  PackageCheck,
  Truck
} from "lucide-react";
import { UserRole } from "../../../App";

// Time period multipliers
const TIME_PERIOD_MULTIPLIERS = {
  daily: 1,
  weekly: 7,
  monthly: 30,
  yearly: 365,
};

// Helper function to get time period description
export const getTimePeriodLabel = (timePeriod: string) => {
  const labels: Record<string, string> = {
    daily: "today",
    weekly: "this week",
    monthly: "this month",
    yearly: "this year",
  };
  return labels[timePeriod] || "today";
};

export const getRoleBasedMetrics = (role: UserRole, timePeriod: string = "daily") => {
  const multiplier = TIME_PERIOD_MULTIPLIERS[timePeriod as keyof typeof TIME_PERIOD_MULTIPLIERS] || 1;
  
  const baseMetrics = {
    "fulfillment-staff": {
      totalOrders: 42,      // Individual task count
      pendingTasks: 8,      // Personal pending items
      teamPerformance: 89,  // Personal performance score
      alertsCount: 2,       // Personal alerts
    },
    "warehouse-manager": {
      totalOrders: 347,     // Team orders being processed
      pendingTasks: 23,     // Team pending tasks
      teamPerformance: 91,  // Overall team performance
      alertsCount: 7,       // Team-wide alerts
    },
    "super-admin": {
      totalOrders: 1284,    // Global daily operations
      pendingTasks: 89,     // System-wide pending items
      teamPerformance: 94,  // Global efficiency score
      alertsCount: 15,      // System-wide alerts
    },
  };
  
  const metrics = baseMetrics[role];
  
  // Apply multiplier to count-based metrics, keep percentages as is
  return {
    totalOrders: Math.round(metrics.totalOrders * multiplier),
    pendingTasks: Math.round(metrics.pendingTasks * multiplier),
    teamPerformance: metrics.teamPerformance, // Percentage - no multiplier
    alertsCount: Math.round(metrics.alertsCount * multiplier),
  };
};

interface DashboardData {
  welcomeData: {
    todaysPerformance: {
      tasksCompleted: number;
      accuracyRate: number;
      slaCompliance: number;
    };
    shiftDetails: {
      productivity: number;
    };
  };
  realTimeData: {
    processingRate: number;
  };
}

export const getRoleMetrics = (role: UserRole, dashboardData: DashboardData, timePeriod: string = "daily") => {
  const multiplier = TIME_PERIOD_MULTIPLIERS[timePeriod as keyof typeof TIME_PERIOD_MULTIPLIERS] || 1;
  const periodLabel = getTimePeriodLabel(timePeriod);
  
  const roleMetrics = {
    "fulfillment-staff": [
      {
        title: timePeriod === "daily" ? "Today's Tasks" : "Tasks Completed",
        value: Math.round(dashboardData.welcomeData.todaysPerformance.tasksCompleted * multiplier),
        target: Math.round(30 * multiplier),
        icon: CheckCircle,
        trend: { value: 12, isPositive: true },
        color: "blue",
        description: `Tasks completed ${periodLabel}`,
      },
      {
        title: "Quality Score",
        value: dashboardData.welcomeData.todaysPerformance.accuracyRate,
        target: 95,
        icon: Target,
        trend: { value: 2.3, isPositive: true },
        color: "green",
        isPercentage: true,
        description: `Accuracy rate ${periodLabel}`,
      },
      {
        title: "SLA Performance",
        value: dashboardData.welcomeData.todaysPerformance.slaCompliance,
        target: 95,
        icon: Clock,
        trend: { value: 1.8, isPositive: false },
        color: "orange",
        isPercentage: true,
        description: "On-time completion rate",
      },
      {
        title: "Productivity",
        value: dashboardData.welcomeData.shiftDetails.productivity,
        target: 85,
        icon: TrendingUp,
        trend: { value: 5.2, isPositive: true },
        color: "purple",
        isPercentage: true,
        description: "Overall efficiency score",
      },
    ],
    "warehouse-manager": [
      {
        title: "Total Orders",
        value: Math.round(225 * multiplier),
        target: Math.round(500 * multiplier),
        icon: Package,
        trend: { value: 15, isPositive: true },
        color: "green",
        description: `All orders ${periodLabel}`,
      },
      {
        title: "Orders Processed",
        value: Math.round(142 * multiplier),
        target: Math.round(200 * multiplier),
        icon: PackageCheck,
        trend: { value: 8, isPositive: true },
        color: "green",
        description: `Orders successfully completed ${periodLabel}`,
      },
      {
        title: "Orders Shipped",
        value: Math.round(87 * multiplier),
        target: Math.round(100 * multiplier),
        icon: Truck,
        trend: { value: 12, isPositive: true },
        color: "blue",
        description: `Orders successfully shipped ${periodLabel}`,
      },
      {
        title: "Compliance Rate",
        value: dashboardData.realTimeData.processingRate,
        target: 95,
        icon: Activity,
        trend: { value: 1.2, isPositive: true },
        color: "purple",
        isPercentage: true,
        description: "SLA compliance and adherence rate",
      },
    ],
    "super-admin": [
      {
        title: "Total Orders",
        value: Math.round(225 * multiplier),
        target: Math.round(500 * multiplier),
        icon: Package,
        trend: { value: 15, isPositive: true },
        color: "green",
        description: `All orders ${periodLabel}`,
      },
      {
        title: "Orders Processed",
        value: Math.round(142 * multiplier),
        target: Math.round(200 * multiplier),
        icon: PackageCheck,
        trend: { value: 8, isPositive: true },
        color: "green",
        description: `Orders successfully completed ${periodLabel}`,
      },
      {
        title: "Orders Shipped",
        value: Math.round(87 * multiplier),
        target: Math.round(100 * multiplier),
        icon: Truck,
        trend: { value: 12, isPositive: true },
        color: "blue",
        description: `Orders successfully shipped ${periodLabel}`,
      },
      {
        title: "Compliance Rate",
        value: dashboardData.realTimeData.processingRate,
        target: 95,
        icon: Activity,
        trend: { value: 1.2, isPositive: true },
        color: "purple",
        isPercentage: true,
        description: "SLA compliance and adherence rate",
      },
    ],
  };

  return roleMetrics[role];
};

export const getRoleActions = (role: UserRole, setActiveFlow: (flow: string) => void) => {
  const actions = {
    "fulfillment-staff": [
      { 
        title: "Hardware Receiving", 
        icon: Package, 
        description: "Scan & log incoming POS hardware",
        count: 8,
        urgent: false,
        action: () => setActiveFlow('hardware-receiving')
      },
      { 
        title: "Equipment Maintenance", 
        icon: Wrench, 
        description: "Track and schedule equipment maintenance",
        count: 3,
        urgent: true,
        shortcut: "Ctrl+M",
        action: () => setActiveFlow('equipment-maintenance')
      },
    ],
    "warehouse-manager": [
      { 
        title: "Team Performance", 
        icon: Users, 
        description: "Monitor staff productivity & SLA",
        count: 15,
        action: () => setActiveFlow('team-performance')
      },
      { 
        title: "Exception Resolution", 
        icon: AlertTriangle, 
        description: "Resolve escalated issues",
        urgent: true,
        count: 4,
        action: () => setActiveFlow('exception-resolution')
      },
    ],
    "super-admin": [
      { 
        title: "Global Operations", 
        icon: Monitor, 
        description: "Multi-location performance overview",
        locations: 8,
        action: () => setActiveFlow('global-operations')
      },
      { 
        title: "SLA Compliance", 
        icon: Target, 
        description: "Merchant onboarding metrics",
        percentage: 98.9,
        action: () => setActiveFlow('sla-compliance')
      },
      { 
        title: "System Configuration", 
        icon: Zap, 
        description: "Manage system-wide settings",
        pending: 3,
        action: () => setActiveFlow('system-configuration')
      },
    ],
  };

  return actions[role];
};
