import { 
  Clock, 
  Package, 
  Truck, 
  CheckCircle, 
  AlertTriangle,
  Route,
  Timer,
  Target,
  Activity,
  Plus,
  UserCheck,
  Settings,
  Eye
} from "lucide-react";
import { UserRole } from "../../App";

export const getStatusColor = (status: string) => {
  switch (status) {
    case "scheduled": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "loading": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "in-transit": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
    case "delivered": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "delayed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getStatusIcon = (status: string) => {
  switch (status) {
    case "scheduled": return Clock;
    case "loading": return Package;
    case "in-transit": return Truck;
    case "delivered": return CheckCircle;
    case "delayed": return AlertTriangle;
    default: return Clock;
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "medium": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400"; 
    case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getPageTitle = (currentRole: UserRole) => {
  switch (currentRole) {
    case "fulfillment-staff": return "Delivery Tracking";
    case "warehouse-manager": return "Dispatch Operations";
    case "super-admin": return "Fleet Management System";
    default: return "Dispatch";
  }
};

export const getPageDescription = (currentRole: UserRole) => {
  switch (currentRole) {
    case "fulfillment-staff": return "Track packages you prepared for delivery";
    case "warehouse-manager": return "Manage team deliveries and optimize routes";
    case "super-admin": return "Comprehensive fleet and logistics oversight";
    default: return "Manage shipping and delivery operations";
  }
};

export const getStatsForRole = (currentRole: UserRole) => {
  switch (currentRole) {
    case "fulfillment-staff":
      return [
        { title: "My Packages", value: 18, icon: Package, color: "blue" },
        { title: "Delivered Today", value: 12, icon: CheckCircle, color: "green" },
        { title: "In Transit", value: 6, icon: Truck, color: "purple" },
        { title: "Delivery Rate", value: "94%", icon: Target, color: "orange" }
      ];
    case "warehouse-manager":
      return [
        { title: "Team Routes", value: 18, icon: Route, color: "blue" },
        { title: "Team Delivered", value: 47, icon: CheckCircle, color: "green" },
        { title: "On-Time Rate", value: "92%", icon: Timer, color: "purple" },
        { title: "Fleet Efficiency", value: "88%", icon: Target, color: "orange" }
      ];
    case "super-admin":
      return [
        { title: "Fleet Routes", value: 78, icon: Route, color: "blue" },
        { title: "Daily Delivered", value: 234, icon: CheckCircle, color: "green" },
        { title: "System Uptime", value: "99.8%", icon: Activity, color: "purple" },
        { title: "Cost Per Mile", value: "$2.45", icon: Target, color: "orange" }
      ];
    default:
      return [
        { title: "Active Routes", value: 18, icon: Route, color: "blue" },
        { title: "Delivered Today", value: 47, icon: CheckCircle, color: "green" },
        { title: "Avg Delivery Time", value: "2.3h", icon: Timer, color: "purple" },
        { title: "On-Time Rate", value: "94.2%", icon: Target, color: "orange" }
      ];
  }
};

export const getActionButtons = (currentRole: UserRole) => {
  switch (currentRole) {
    case "fulfillment-staff":
      return [
        { icon: Eye, label: "Track My Packages", variant: "outline" as const }
      ];
    case "warehouse-manager":
      return [
        { icon: UserCheck, label: "Assign Routes", variant: "outline" as const },
        { icon: Plus, label: "Schedule Delivery", variant: "primary" as const }
      ];
    case "super-admin":
      return [
        { icon: Settings, label: "Fleet Config", variant: "outline" as const },
        { icon: Plus, label: "Schedule Delivery", variant: "primary" as const }
      ];
    default:
      return [
        { icon: Plus, label: "Schedule Delivery", variant: "primary" as const }
      ];
  }
};

interface Shipment {
  orderNumber: string;
  status: string;
  priority: string;
  [key: string]: unknown;
}

export const shouldShowShipment = (shipment: Shipment, currentRole: UserRole) => {
  if (currentRole === "fulfillment-staff") {
    return shipment.orderNumber === "ORD-001" || shipment.orderNumber === "ORD-003";
  }
  return true;
};
