import { Order, ProcessStep } from "./types";

export const getStatusColor = (status: Order["status"]) => {
  switch (status) {
    case "pending": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "in-progress": return "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300";
    case "shipped": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    case "cancelled": return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getPriorityColor = (priority: Order["priority"]) => {
  switch (priority) {
    case "high": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    case "urgent": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    case "critical": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    case "medium": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "low": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getSLAColor = (slaStatus: Order["slaStatus"]) => {
  switch (slaStatus) {
    case "on-time": return "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300";
    case "at-risk": return "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300";
    case "overdue": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    case "violated": return "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300";
    default: return "bg-gray-100 dark:bg-gray-800/40 text-gray-800 dark:text-gray-300";
  }
};

export const getProcessStepColor = (status: ProcessStep["status"]) => {
  switch (status) {
    case "completed": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "in-progress": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "pending": return "bg-muted text-foreground";
    case "skipped": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "failed": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    default: return "bg-muted text-foreground";
  }
};
