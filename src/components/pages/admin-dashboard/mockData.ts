/**
 * Admin-dashboard mock data.
 *
 * API-shaped collections (`mockOrders`, `mockWorkers`, `mockProcessSteps`,
 * `mockDeliveryPartners`) come from the central `mockApiData.json` via the
 * typed bridge. UI presentation data (chart series, distribution data) stays
 * local because it never came from a backend.
 */

import type {
  Order,
  Worker,
  ProcessStepConfig,
  DeliveryPartner,
  PerformanceMetric,
  EfficiencyData,
} from "./types";
import {
  getMockAdminOrders,
  getMockManagerWorkers,
  getMockProcessSteps,
  getMockDeliveryPartners,
} from "../../../constants/mockApiData";

export const mockOrders: Order[] = getMockAdminOrders() as unknown as Order[];

export const mockWorkers: Worker[] = getMockManagerWorkers() as unknown as Worker[];

export const mockProcessSteps: ProcessStepConfig[] =
  getMockProcessSteps() as unknown as ProcessStepConfig[];

export const mockDeliveryPartners: DeliveryPartner[] =
  getMockDeliveryPartners() as unknown as DeliveryPartner[];

export const efficiencyData: EfficiencyData[] = [
  { name: "Optimal Performance", value: 45, color: "#10b981" },
  { name: "Above Target", value: 28, color: "#568EF5" },
  { name: "Meeting Standards", value: 18, color: "#747ED1" },
  { name: "Needs Improvement", value: 7, color: "#f59e0b" },
  { name: "Under Review", value: 2, color: "#ef4444" },
];

export const performanceMetricsData: PerformanceMetric[] = [
  { category: "Picking", efficiency: 94, target: 90, completed: 156 },
  { category: "Packing", efficiency: 92, target: 85, completed: 142 },
  { category: "Supplier Returns", efficiency: 98, target: 95, completed: 138 },
  { category: "Shipping", efficiency: 89, target: 88, completed: 134 },
  { category: "Returns", efficiency: 96, target: 90, completed: 23 },
  { category: "Compliance", efficiency: 91, target: 95, completed: 45 },
];

export const productivityTrendData = [
  { week: "Week 1", productivity: 85, target: 90 },
  { week: "Week 2", productivity: 88, target: 90 },
  { week: "Week 3", productivity: 91, target: 90 },
  { week: "Week 4", productivity: 94, target: 90 },
];

export const shiftPerformanceData = [
  { shift: "7 AM", workers: 8, efficiency: 82, orders: 15 },
  { shift: "8 AM", workers: 15, efficiency: 88, orders: 32 },
  { shift: "9 AM", workers: 18, efficiency: 92, orders: 45 },
  { shift: "10 AM", workers: 20, efficiency: 94, orders: 58 },
  { shift: "11 AM", workers: 22, efficiency: 96, orders: 67 },
  { shift: "12 PM", workers: 25, efficiency: 93, orders: 72 },
  { shift: "1 PM", workers: 23, efficiency: 89, orders: 68 },
  { shift: "2 PM", workers: 21, efficiency: 91, orders: 64 },
  { shift: "3 PM", workers: 19, efficiency: 94, orders: 61 },
  { shift: "4 PM", workers: 17, efficiency: 92, orders: 56 },
  { shift: "5 PM", workers: 14, efficiency: 88, orders: 42 },
  { shift: "6 PM", workers: 10, efficiency: 85, orders: 28 },
];

export const skillsDistributionData = [
  { skill: "Picking", workers: 12, level: "Expert" },
  { skill: "Packing", workers: 8, level: "Advanced" },
  { skill: "Quality Control", workers: 6, level: "Intermediate" },
  { skill: "Hazmat Handling", workers: 4, level: "Certified" },
  { skill: "Returns Processing", workers: 3, level: "Specialist" },
];

export const zonePerformanceData = [
  { zone: "Zone A-1", workers: 8, efficiency: 96, orders: 156, capacity: 85 },
  { zone: "Zone A-2", workers: 6, efficiency: 92, orders: 134, capacity: 78 },
  { zone: "Zone B-1", workers: 7, efficiency: 89, orders: 142, capacity: 82 },
  { zone: "Zone B-2", workers: 5, efficiency: 94, orders: 98, capacity: 76 },
];

export const trainingStatusData = [
  { status: "Up to Date", count: 28, color: "#10b981" },
  { status: "Due Soon", count: 8, color: "#f59e0b" },
  { status: "Overdue", count: 3, color: "#ef4444" },
  { status: "In Progress", count: 6, color: "#3b82f6" },
];
