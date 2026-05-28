import { 
  CheckCircle, 
  AlertTriangle, 
  Edit, 
  RefreshCw, 
  User, 
  Settings, 
  Database, 
  Shield, 
  Download, 
  Plus, 
  Minus, 
  Activity 
} from "lucide-react";

export const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "info": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case "info": return CheckCircle;
    case "warning": return AlertTriangle;
    case "high": return AlertTriangle;
    case "critical": return AlertTriangle;
    default: return CheckCircle;
  }
};

export const getActionIcon = (action: string) => {
  switch (action) {
    case "order_updated": return Edit;
    case "inventory_adjustment": return RefreshCw;
    case "user_role_changed": return User;
    case "device_configuration": return Settings;
    case "automated_backup": return Database;
    case "failed_login": return Shield;
    case "data_export": return Download;
    case "user_created": return Plus;
    case "user_deleted": return Minus;
    default: return Activity;
  }
};

export const getRoleColor = (role: string) => {
  switch (role) {
    case "super-admin": return "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400";
    case "warehouse-manager": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "fulfillment-staff": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "system": return "bg-gray-100 text-gray-800";
    default: return "bg-gray-100 text-gray-800";
  }
};
