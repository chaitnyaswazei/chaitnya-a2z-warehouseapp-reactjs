export const pendingOrders = [
  {
    id: "ORD-2024-001",
    merchant: "TechCorp Solutions",
    items: 12,
    priority: "high",
    estimatedTime: "45min",
    complexity: "medium",
    location: "Zone A, B",
    value: 2340,
    dueDate: "2024-01-15 14:00"
  },
  {
    id: "ORD-2024-002",
    merchant: "Retail Express", 
    items: 8,
    priority: "medium",
    estimatedTime: "30min",
    complexity: "low",
    location: "Zone B",
    value: 1890,
    dueDate: "2024-01-15 16:00"
  },
  {
    id: "ORD-2024-003",
    merchant: "Quick Mart",
    items: 15,
    priority: "high",
    estimatedTime: "60min",
    complexity: "high",
    location: "Zone A, C, D",
    value: 3200,
    dueDate: "2024-01-15 12:00"
  },
  {
    id: "ORD-2024-004",
    merchant: "Food Haven",
    items: 6,
    priority: "low",
    estimatedTime: "20min",
    complexity: "low",
    location: "Zone C",
    value: 950,
    dueDate: "2024-01-15 18:00"
  }
];

export const staffMembers = [
  {
    id: "john-smith",
    name: "John Smith",
    role: "Senior Picker",
    status: "available",
    currentLoad: 2,
    maxLoad: 5,
    efficiency: 98,
    specialties: ["Electronics", "Fragile Items"],
    preferredZones: ["Zone A", "Zone B"],
    avgTime: "35min",
    completedToday: 8,
    rating: 4.9
  },
  {
    id: "sarah-chen",
    name: "Sarah Chen", 
    role: "Picker",
    status: "available",
    currentLoad: 1,
    maxLoad: 4,
    efficiency: 95,
    specialties: ["Small Items", "Quick Picks"],
    preferredZones: ["Zone B", "Zone C"],
    avgTime: "28min",
    completedToday: 6,
    rating: 4.7
  },
  {
    id: "mike-davis",
    name: "Mike Davis",
    role: "Picker",
    status: "busy",
    currentLoad: 4,
    maxLoad: 4,
    efficiency: 92,
    specialties: ["Heavy Items", "Bulk Orders"],
    preferredZones: ["Zone C", "Zone D"],
    avgTime: "42min",
    completedToday: 5,
    rating: 4.5
  },
  {
    id: "lisa-wang",
    name: "Lisa Wang",
    role: "Team Lead",
    status: "available",
    currentLoad: 3,
    maxLoad: 6,
    efficiency: 99,
    specialties: ["Complex Orders", "Training"],
    preferredZones: ["Zone A", "Zone B", "Zone C"],
    avgTime: "32min",
    completedToday: 7,
    rating: 5.0
  },
  {
    id: "alex-brown",
    name: "Alex Brown",
    role: "New Picker",
    status: "available",
    currentLoad: 1,
    maxLoad: 3,
    efficiency: 85,
    specialties: ["Training", "Simple Orders"],
    preferredZones: ["Zone B"],
    avgTime: "50min",
    completedToday: 3,
    rating: 4.2
  }
];

export const assignmentStrategies = [
  { value: "efficiency", label: "Maximize Efficiency" },
  { value: "speed", label: "Minimize Time" },
  { value: "balanced", label: "Balanced Workload" },
  { value: "training", label: "Include Training" }
];

export const assignmentModes = [
  { value: "manual", label: "Manual Assignment", icon: "User" },
  { value: "auto", label: "AI Recommendation", icon: "Zap" },
  { value: "balanced", label: "Load Balancing", icon: "BarChart3" }
];
