export interface HandoverStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  required: boolean;
  estimatedTime: number;
  assignedTo: "current" | "new" | "both";
}

export interface ReassignmentReason {
  id: string;
  label: string;
  requiresApproval: boolean;
  category: "workload" | "expertise" | "location" | "emergency" | "other";
}

export interface Technician {
  id: string;
  name: string;
  email: string;
  role: string;
  skills: string[];
  availability: "available" | "busy" | "offline";
  location: string;
  currentDevices: number;
  maxDevices: number;
  performance: {
    rating: number;
    completionRate: number;
    responseTime: number;
  };
  shift: string;
  workload: number;
  lastActive: string;
}

export const mockTechnicians: Technician[] = [
  {
    id: "tech-001",
    name: "John Smith",
    email: "john.smith@company.com",
    role: "Senior Technician",
    skills: ["POS Terminals", "Scanners", "Network Setup"],
    availability: "available",
    location: "Zone A",
    currentDevices: 3,
    maxDevices: 8,
    performance: {
      rating: 4.8,
      completionRate: 96,
      responseTime: 15
    },
    shift: "Day Shift (8AM-4PM)",
    workload: 65,
    lastActive: "5 minutes ago"
  },
  {
    id: "tech-002",
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    role: "Hardware Specialist",
    skills: ["Printers", "Payment Devices", "Troubleshooting"],
    availability: "busy",
    location: "Zone B",
    currentDevices: 6,
    maxDevices: 8,
    performance: {
      rating: 4.6,
      completionRate: 94,
      responseTime: 18
    },
    shift: "Day Shift (8AM-4PM)",
    workload: 85,
    lastActive: "2 minutes ago"
  },
  {
    id: "tech-003",
    name: "Mike Chen",
    email: "mike.chen@company.com",
    role: "Field Technician",
    skills: ["Mobile Devices", "Installation", "Maintenance"],
    availability: "available",
    location: "Zone C",
    currentDevices: 2,
    maxDevices: 6,
    performance: {
      rating: 4.4,
      completionRate: 89,
      responseTime: 22
    },
    shift: "Evening Shift (4PM-12AM)",
    workload: 45,
    lastActive: "1 hour ago"
  },
  {
    id: "tech-004",
    name: "Lisa Wang",
    email: "lisa.wang@company.com",
    role: "Support Specialist",
    skills: ["Software", "Training", "Documentation"],
    availability: "available",
    location: "Zone D",
    currentDevices: 4,
    maxDevices: 10,
    performance: {
      rating: 4.7,
      completionRate: 97,
      responseTime: 12
    },
    shift: "Day Shift (8AM-4PM)",
    workload: 55,
    lastActive: "10 minutes ago"
  }
];

export const reassignmentReasons: ReassignmentReason[] = [
  {
    id: "workload-balance",
    label: "Workload Balancing",
    requiresApproval: false,
    category: "workload"
  },
  {
    id: "skill-match",
    label: "Better Skill Match",
    requiresApproval: false,
    category: "expertise"
  },
  {
    id: "location-proximity",
    label: "Location Proximity",
    requiresApproval: false,
    category: "location"
  },
  {
    id: "urgent-repair",
    label: "Urgent Repair Needed",
    requiresApproval: true,
    category: "emergency"
  },
  {
    id: "technician-unavailable",
    label: "Current Technician Unavailable",
    requiresApproval: false,
    category: "other"
  },
  {
    id: "performance-issue",
    label: "Performance Issues",
    requiresApproval: true,
    category: "other"
  }
];

export const defaultHandoverSteps: HandoverStep[] = [
  {
    id: "device-status",
    title: "Document Current Device Status",
    description: "Record current issues, recent maintenance, and operational status",
    completed: false,
    required: true,
    estimatedTime: 10,
    assignedTo: "current"
  },
  {
    id: "access-credentials",
    title: "Transfer Access Credentials",
    description: "Share device passwords, admin access, and configuration details",
    completed: false,
    required: true,
    estimatedTime: 5,
    assignedTo: "current"
  },
  {
    id: "pending-tasks",
    title: "Review Pending Tasks",
    description: "Discuss any ongoing maintenance tasks or scheduled work",
    completed: false,
    required: true,
    estimatedTime: 15,
    assignedTo: "both"
  },
  {
    id: "location-briefing",
    title: "Location and Setup Briefing",
    description: "Explain device location, merchant contact, and site-specific requirements",
    completed: false,
    required: true,
    estimatedTime: 10,
    assignedTo: "current"
  },
  {
    id: "knowledge-transfer",
    title: "Knowledge Transfer Session",
    description: "Share device history, common issues, and troubleshooting tips",
    completed: false,
    required: false,
    estimatedTime: 20,
    assignedTo: "both"
  },
  {
    id: "confirmation",
    title: "Handover Confirmation",
    description: "Both technicians confirm successful knowledge transfer",
    completed: false,
    required: true,
    estimatedTime: 5,
    assignedTo: "both"
  }
];

export const mockReassignmentHistory = [
  {
    id: "REA-001",
    deviceId: "DEV-002",
    deviceName: "Receipt Printer B",
    fromTech: "Mike Chen",
    toTech: "Sarah Johnson",
    reason: "Better Skill Match",
    requestedBy: "Manager",
    requestedAt: "2 hours ago",
    completedAt: "1 hour ago",
    status: "completed"
  },
  {
    id: "REA-002",
    deviceId: "DEV-005",
    deviceName: "Mobile Scanner E",
    fromTech: "David Brown",
    toTech: "John Smith",
    reason: "Workload Balancing",
    requestedBy: "Auto-System",
    requestedAt: "1 day ago",
    completedAt: "1 day ago",
    status: "completed"
  },
  {
    id: "REA-003",
    deviceId: "DEV-001",
    deviceName: "POS Terminal Alpha",
    fromTech: "Lisa Wang",
    toTech: "John Smith",
    reason: "Location Proximity",
    requestedBy: "Manager",
    requestedAt: "3 days ago",
    completedAt: "3 days ago",
    status: "completed"
  }
];
