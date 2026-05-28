import { Clock, Play, CheckCircle, Pause, Target, Timer, LucideIcon } from "lucide-react";
import { UserRole } from "../../../App";

interface Picklist {
  id: string;
  orderNumber: string;
  merchant: string;
  assignedTo: string;
  status: string;
  priority: string;
  zone: string;
}

export const getStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "paused": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getStatusIcon = (status: string): LucideIcon => {
  switch (status) {
    case "pending": return Clock;
    case "in-progress": return Play;
    case "completed": return CheckCircle;
    case "paused": return Pause;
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

export const getCompletionPercentage = (completed: number, total: number) => {
  return total > 0 ? Math.round((completed / total) * 100) : 0;
};

export const getPageTitle = (currentRole: UserRole) => {
  switch (currentRole) {
    case "fulfillment-staff": return "My Picklists";
    case "warehouse-manager": return "Team Picklist Management";
    case "super-admin": return "Picklist Operations";
    default: return "Picklists";
  }
};

export const getPageDescription = (currentRole: UserRole) => {
  switch (currentRole) {
    case "fulfillment-staff": return "View and complete your assigned picking tasks";
    case "warehouse-manager": return "Monitor team picking performance and assign tasks";
    case "super-admin": return "Oversee all picking operations and system configuration";
    default: return "Manage order picking and fulfillment tasks";
  }
};

export const getStatsForRole = (currentRole: UserRole) => {
  switch (currentRole) {
    case "fulfillment-staff":
      return [
        { title: "My Active Tasks", value: 3, icon: Play, color: "blue" },
        { title: "Completed Today", value: 12, icon: CheckCircle, color: "green" },
        { title: "My Pick Rate", value: "95.2%", icon: Target, color: "purple" },
        { title: "Time Efficiency", value: "92%", icon: Timer, color: "orange" }
      ];
    case "warehouse-manager":
      return [
        { title: "Team Active", value: 8, icon: Play, color: "blue" },
        { title: "Team Completed", value: 47, icon: CheckCircle, color: "green" },
        { title: "Team Accuracy", value: "96.8%", icon: Target, color: "purple" },
        { title: "Team Efficiency", value: "89%", icon: Timer, color: "orange" }
      ];
    case "super-admin":
      return [
        { title: "System Active", value: 18, icon: Play, color: "blue" },
        { title: "Daily Completed", value: 156, icon: CheckCircle, color: "green" },
        { title: "Overall Accuracy", value: "98.1%", icon: Target, color: "purple" },
        { title: "SLA Performance", value: "94%", icon: Timer, color: "orange" }
      ];
    default:
      return [
        { title: "Active Picklists", value: 8, icon: Play, color: "blue" },
        { title: "Completed Today", value: 24, icon: CheckCircle, color: "green" },
        { title: "Avg Pick Time", value: "42m", icon: Timer, color: "purple" },
        { title: "Pick Accuracy", value: "98.5%", icon: Target, color: "orange" }
      ];
  }
};

export const shouldShowPicklist = (
  picklist: Picklist,
  currentRole: UserRole,
  searchTerm: string,
  statusFilter: string,
  priorityFilter: string,
  zoneFilter: string
) => {
  // Role-based filtering
  if (currentRole === "fulfillment-staff" && picklist.assignedTo !== "John Smith") {
    return false;
  }
  
  // Search filtering
  if (searchTerm && !picklist.id.toLowerCase().includes(searchTerm.toLowerCase()) && 
      !picklist.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) && 
      !picklist.merchant.toLowerCase().includes(searchTerm.toLowerCase())) {
    return false;
  }
  
  // Status filtering
  if (statusFilter !== "all" && picklist.status !== statusFilter) {
    return false;
  }
  
  // Priority filtering
  if (priorityFilter !== "all" && picklist.priority !== priorityFilter) {
    return false;
  }
  
  // Zone filtering
  if (zoneFilter !== "all" && !picklist.zone.toLowerCase().includes(zoneFilter.toLowerCase())) {
    return false;
  }
  
  return true;
};
