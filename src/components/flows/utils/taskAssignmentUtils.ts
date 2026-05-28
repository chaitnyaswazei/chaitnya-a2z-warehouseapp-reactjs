import { staffMembers } from "../constants/taskAssignmentData";

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "urgent": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
    case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
    case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "available": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
    case "busy": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
    case "break": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    case "offline": return "bg-gray-100 text-gray-800";
    default: return "bg-gray-100 text-gray-800";
  }
};

export const getLoadPercentage = (current: number, max: number) => {
  return Math.round((current / max) * 100);
};

export const getAutoAssignments = () => {
  // Mock auto-assignment logic
  const assignments = [
    {
      orderId: "ORD-2024-003",
      staffId: "lisa-wang",
      reason: "High priority + complex order + team lead experience",
      confidence: 95
    },
    {
      orderId: "ORD-2024-001", 
      staffId: "john-smith",
      reason: "Electronics specialty + Zone A experience + high efficiency",
      confidence: 92
    },
    {
      orderId: "ORD-2024-002",
      staffId: "sarah-chen",
      reason: "Low complexity + Zone B preference + available capacity",
      confidence: 88
    },
    {
      orderId: "ORD-2024-004",
      staffId: "alex-brown",
      reason: "Simple order + training opportunity + low priority",
      confidence: 85
    }
  ];
  return assignments;
};

export const getStaffById = (staffId: string) => {
  return staffMembers.find(staff => staff.id === staffId);
};

export const getAvailableStaff = () => {
  return staffMembers.filter(staff => staff.status === 'available');
};

export const calculateWorkloadBalance = () => {
  const totalCapacity = staffMembers.reduce((sum, staff) => sum + staff.maxLoad, 0);
  const currentLoad = staffMembers.reduce((sum, staff) => sum + staff.currentLoad, 0);
  return Math.round((currentLoad / totalCapacity) * 100);
};
