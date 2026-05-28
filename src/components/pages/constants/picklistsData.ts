export const pickListsData = [
  {
    id: "PL-001",
    orderNumber: "ORD-001",
    merchant: "TechCorp Solutions",
    assignedTo: "John Smith",
    items: 15,
    completed: 12,
    priority: "high",
    status: "in-progress",
    created: "2 hours ago",
    estimatedTime: "45 min",
    timeElapsed: "32 min",
    zone: "Zone A",
    dueTime: "4:30 PM",
    pickingType: "Standard",
    itemsList: [
      { sku: "POS-001", name: "POS Terminal", quantity: 5, picked: 5, location: "A-12-3", status: "picked" },
      { sku: "CR-002", name: "Card Reader", quantity: 5, picked: 5, location: "A-13-1", status: "picked" },
      { sku: "RP-003", name: "Receipt Printer", quantity: 5, picked: 2, location: "A-14-2", status: "in-progress" }
    ],
    route: [
      { location: "A-12-3", item: "POS Terminal", status: "completed" },
      { location: "A-13-1", item: "Card Reader", status: "completed" },
      { location: "A-14-2", item: "Receipt Printer", status: "active" }
    ]
  },
  {
    id: "PL-002", 
    orderNumber: "ORD-003",
    merchant: "Quick Mart",
    assignedTo: "Sarah Johnson",
    items: 23,
    completed: 0,
    priority: "medium",
    status: "pending",
    created: "1 hour ago",
    estimatedTime: "60 min",
    timeElapsed: "0 min",
    zone: "Zone B",
    dueTime: "5:15 PM",
    pickingType: "Bulk",
    itemsList: [
      { sku: "POS-004", name: "Mobile POS", quantity: 10, picked: 0, location: "B-8-1", status: "pending" },
      { sku: "CD-005", name: "Cash Drawer", quantity: 10, picked: 0, location: "B-9-2", status: "pending" },
      { sku: "BS-006", name: "Barcode Scanner", quantity: 3, picked: 0, location: "B-10-1", status: "pending" }
    ],
    route: [
      { location: "B-8-1", item: "Mobile POS", status: "pending" },
      { location: "B-9-2", item: "Cash Drawer", status: "pending" },
      { location: "B-10-1", item: "Barcode Scanner", status: "pending" }
    ]
  },
  {
    id: "PL-003",
    orderNumber: "ORD-005",
    merchant: "Retail Express", 
    assignedTo: "Mike Chen",
    items: 8,
    completed: 8,
    priority: "low",
    status: "completed",
    created: "4 hours ago",
    estimatedTime: "30 min",
    timeElapsed: "28 min",
    zone: "Zone A",
    dueTime: "Completed",
    pickingType: "Express",
    completedAt: "2024-01-15T16:30:00Z",
    accuracy: 100,
    qualityScore: 98,
    efficiency: 107,
    itemsList: [
      { 
        sku: "TAB-007", 
        name: "Tablet POS", 
        quantity: 4, 
        picked: 4, 
        location: "A-15-1", 
        status: "picked",
        pickedAt: "2024-01-15T16:15:00Z",
        verifiedBy: "Mike Chen",
        qualityCheck: "passed"
      },
      { 
        sku: "STD-008", 
        name: "Stand", 
        quantity: 4, 
        picked: 4, 
        location: "A-16-2", 
        status: "picked",
        pickedAt: "2024-01-15T16:28:00Z", 
        verifiedBy: "Mike Chen",
        qualityCheck: "passed"
      }
    ],
    route: [
      { location: "A-15-1", item: "Tablet POS", status: "completed", timeSpent: "12 min", distance: "0.2km" },
      { location: "A-16-2", item: "Stand", status: "completed", timeSpent: "14 min", distance: "0.15km" }
    ],
    performanceMetrics: {
      totalPickTime: "26 min",
      averagePickTime: "3.25 min/item",
      travelTime: "2 min",
      qualityChecks: 8,
      errorsFound: 0,
      slaCompliance: true,
      bonusEarned: 15
    },
    qualityMetrics: {
      visualInspection: 100,
      barcodeAccuracy: 100,
      locationAccuracy: 96,
      overallRating: 98,
      issuesReported: []
    }
  },
  {
    id: "PL-004",
    orderNumber: "ORD-007",
    merchant: "Food Haven",
    assignedTo: "Lisa Wang",
    items: 19,
    completed: 5,
    priority: "high",
    status: "in-progress", 
    created: "30 min ago",
    estimatedTime: "50 min",
    timeElapsed: "15 min",
    zone: "Zone C",
    dueTime: "3:45 PM",
    pickingType: "Standard",
    itemsList: [
      { sku: "KDS-009", name: "Kitchen Display", quantity: 6, picked: 3, location: "C-20-1", status: "in-progress" },
      { sku: "OT-010", name: "Order Tablet", quantity: 6, picked: 2, location: "C-21-2", status: "in-progress" },
      { sku: "KP-011", name: "Kitchen Printer", quantity: 7, picked: 0, location: "C-22-1", status: "pending" }
    ],
    route: [
      { location: "C-20-1", item: "Kitchen Display", status: "active" },
      { location: "C-21-2", item: "Order Tablet", status: "pending" },
      { location: "C-22-1", item: "Kitchen Printer", status: "pending" }
    ]
  },
  {
    id: "PL-005",
    orderNumber: "ORD-008",
    merchant: "Coffee Corner",
    assignedTo: "David Park",
    items: 12,
    completed: 12,
    priority: "medium",
    status: "completed",
    created: "6 hours ago",
    estimatedTime: "35 min",
    timeElapsed: "33 min",
    zone: "Zone B",
    dueTime: "Completed",
    pickingType: "Standard",
    completedAt: "2024-01-15T14:45:00Z",
    accuracy: 98,
    qualityScore: 95,
    efficiency: 94,
    itemsList: [
      { 
        sku: "ESP-012", 
        name: "Espresso Machine", 
        quantity: 2, 
        picked: 2, 
        location: "B-5-1", 
        status: "picked",
        pickedAt: "2024-01-15T14:20:00Z",
        verifiedBy: "David Park",
        qualityCheck: "passed"
      },
      { 
        sku: "GRD-013", 
        name: "Coffee Grinder", 
        quantity: 2, 
        picked: 2, 
        location: "B-6-2", 
        status: "picked",
        pickedAt: "2024-01-15T14:35:00Z", 
        verifiedBy: "David Park",
        qualityCheck: "passed"
      },
      { 
        sku: "CUP-014", 
        name: "Paper Cups", 
        quantity: 8, 
        picked: 8, 
        location: "B-7-1", 
        status: "picked",
        pickedAt: "2024-01-15T14:42:00Z", 
        verifiedBy: "David Park",
        qualityCheck: "passed"
      }
    ],
    route: [
      { location: "B-5-1", item: "Espresso Machine", status: "completed", timeSpent: "15 min", distance: "0.3km" },
      { location: "B-6-2", item: "Coffee Grinder", status: "completed", timeSpent: "12 min", distance: "0.1km" },
      { location: "B-7-1", item: "Paper Cups", status: "completed", timeSpent: "6 min", distance: "0.05km" }
    ],
    performanceMetrics: {
      totalPickTime: "30 min",
      averagePickTime: "2.5 min/item",
      travelTime: "3 min",
      qualityChecks: 12,
      errorsFound: 1,
      slaCompliance: true,
      bonusEarned: 10
    },
    qualityMetrics: {
      visualInspection: 95,
      barcodeAccuracy: 98,
      locationAccuracy: 100,
      overallRating: 95,
      issuesReported: [
        {
          item: "Paper Cups",
          issue: "Minor packaging damage",
          resolution: "Replaced with new item",
          reportedAt: "2024-01-15T14:40:00Z"
        }
      ]
    }
  }
];

export const generateDataInitial = {
  orderNumber: "",
  priority: "medium",
  zone: "Zone A",
  estimatedTime: "30",
  items: []
};
