import {
  Monitor,
  Printer,
  Scan,
  CreditCard,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock
} from "lucide-react";

interface HandoverStep {
  id: string;
  name: string;
  completed: boolean;
  estimatedTime: number;
}

interface Technician {
  id: string;
  name: string;
  availability: string;
  currentDevices: number;
  maxDevices: number;
  location: string;
  skills: string[];
  workload: number;
  performance: {
    rating: number;
  };
}

export const getAvailabilityColor = (availability: string) => {
  switch (availability) {
    case "available": return "green";
    case "busy": return "yellow";
    case "offline": return "red";
    default: return "gray";
  }
};

export const getAvailabilityIcon = (availability: string) => {
  switch (availability) {
    case "available": return CheckCircle;
    case "busy": return Clock;
    case "offline": return XCircle;
    default: return AlertTriangle;
  }
};

export const getDeviceIcon = (type: string) => {
  switch (type) {
    case "terminal": return Monitor;
    case "printer": return Printer;
    case "scanner": return Scan;
    case "payment": return CreditCard;
    default: return Monitor;
  }
};

export const getWorkloadColor = (workload: number) => {
  if (workload >= 90) return "red";
  if (workload >= 75) return "orange";
  if (workload >= 50) return "yellow";
  return "green";
};

export const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case "urgent": return "red";
    case "high": return "orange";
    case "normal": return "blue";
    case "low": return "green";
    default: return "gray";
  }
};

export const validateReassignment = (fromTech: string, toTech: string, reason: string) => {
  const errors = [];
  
  if (!fromTech) {
    errors.push("Current technician must be selected");
  }
  
  if (!toTech) {
    errors.push("New technician must be selected");
  }
  
  if (fromTech === toTech) {
    errors.push("Cannot reassign to the same technician");
  }
  
  if (!reason) {
    errors.push("Reassignment reason is required");
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const calculateHandoverProgress = (steps: HandoverStep[]) => {
  const completedSteps = steps.filter(step => step.completed).length;
  const totalSteps = steps.length;
  return Math.round((completedSteps / totalSteps) * 100);
};

export const estimateHandoverTime = (steps: HandoverStep[]) => {
  const incompleteSteps = steps.filter(step => !step.completed);
  return incompleteSteps.reduce((total, step) => total + step.estimatedTime, 0);
};

export const getRecommendedTechnician = (technicians: Technician[], deviceType: string, location: string) => {
  // Simple recommendation algorithm
  return technicians
    .filter(tech => tech.availability === "available")
    .filter(tech => tech.currentDevices < tech.maxDevices)
    .filter(tech => tech.location === location || tech.skills.some(skill => 
      skill.toLowerCase().includes(deviceType.toLowerCase())
    ))
    .sort((a, b) => {
      // Sort by workload (ascending) and rating (descending)
      if (a.workload !== b.workload) {
        return a.workload - b.workload;
      }
      return b.performance.rating - a.performance.rating;
    })[0];
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
};

export const getReassignmentPriority = (reason: string, urgency: string) => {
  if (urgency === "urgent" || reason.includes("emergency")) {
    return "urgent";
  }
  if (urgency === "high" || reason.includes("performance")) {
    return "high";
  }
  return "normal";
};
