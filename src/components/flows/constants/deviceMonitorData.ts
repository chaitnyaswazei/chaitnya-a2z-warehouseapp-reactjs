// Device monitoring data constants and types
export interface Device {
  id: string;
  name: string;
  type: 'Barcode Scanner' | 'Handheld Terminal' | 'Mobile Computer' | 'Ring Scanner';
  model: string;
  serialNumber: string;
  assignedTo: string;
  status: 'online' | 'offline' | 'low-battery' | 'warning';
  batteryLevel: number;
  signalStrength: number;
  wifiNetwork: string | null;
  lastSeen: string;
  lastSync: string;
  location: string;
  uptime: string;
  tasksCompleted: number;
  avgResponseTime: number;
  temperature: number;
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
  firmwareVersion: string;
  osVersion: string;
  appVersion: string;
  networkLatency: number;
  packetsLost: number;
  dataUsage: string;
  errors24h: number;
  scanAccuracy: number;
  bootTime: string;
}

export interface DeviceAlert {
  id: string;
  deviceId: string;
  deviceName: string;
  type: 'battery' | 'connectivity' | 'performance' | 'software' | 'maintenance';
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'active' | 'resolved' | 'acknowledged';
  title: string;
  description: string;
  timestamp: string;
  location: string;
  assignedTo: string;
  actions: string[];
  acknowledged: boolean;
  resolvedBy: string | null;
  estimatedImpact: string;
  autoResolvable?: boolean;
}

export interface DeviceFilters {
  status: string;
  type: string;
  location: string;
  battery: string;
  assignedUser: string;
}

export interface AlertFilters {
  severity: string;
  type: string;
  status: string;
  timeRange: string;
}

// Mock device data with realistic information
export const MOCK_DEVICES: Device[] = [
  {
    id: "DEV-001",
    name: "Scanner Alpha",
    type: "Barcode Scanner",
    model: "Zebra TC75x",
    serialNumber: "ZBR001234567",
    assignedTo: "John Smith",
    status: "online",
    batteryLevel: 85,
    signalStrength: 92,
    wifiNetwork: "Warehouse-5G",
    lastSeen: "2 minutes ago",
    lastSync: "1 minute ago",
    location: "Zone A - Aisle 12",
    uptime: "47h 32m",
    tasksCompleted: 156,
    avgResponseTime: 1.2,
    temperature: 38,
    cpuUsage: 45,
    memoryUsage: 68,
    storageUsage: 72,
    firmwareVersion: "v2.4.1",
    osVersion: "Android 11",
    appVersion: "v3.2.0",
    networkLatency: 12,
    packetsLost: 0.1,
    dataUsage: "2.4 GB",
    errors24h: 0,
    scanAccuracy: 99.8,
    bootTime: "2024-01-15 06:30:00"
  },
  {
    id: "DEV-002",
    name: "Tablet Beta",
    type: "Handheld Terminal",
    model: "Honeywell CT60",
    serialNumber: "HON987654321",
    assignedTo: "Sarah Johnson",
    status: "low-battery",
    batteryLevel: 15,
    signalStrength: 78,
    wifiNetwork: "Warehouse-5G",
    lastSeen: "1 minute ago",
    lastSync: "3 minutes ago",
    location: "Zone B - Picking Station",
    uptime: "23h 15m",
    tasksCompleted: 89,
    avgResponseTime: 2.1,
    temperature: 42,
    cpuUsage: 62,
    memoryUsage: 81,
    storageUsage: 58,
    firmwareVersion: "v2.3.8",
    osVersion: "Android 10",
    appVersion: "v3.1.9",
    networkLatency: 18,
    packetsLost: 0.3,
    dataUsage: "1.8 GB",
    errors24h: 2,
    scanAccuracy: 98.9,
    bootTime: "2024-01-14 22:45:00"
  },
  {
    id: "DEV-003",
    name: "Scanner Gamma",
    type: "Barcode Scanner",
    model: "Zebra TC75x",
    serialNumber: "ZBR567890123",
    assignedTo: "Mike Chen",
    status: "offline",
    batteryLevel: 0,
    signalStrength: 0,
    wifiNetwork: null,
    lastSeen: "15 minutes ago",
    lastSync: "16 minutes ago",
    location: "Zone A - Charging Station",
    uptime: "0h 0m",
    tasksCompleted: 203,
    avgResponseTime: 0.9,
    temperature: 25,
    cpuUsage: 0,
    memoryUsage: 0,
    storageUsage: 67,
    firmwareVersion: "v2.4.1",
    osVersion: "Android 11",
    appVersion: "v3.2.0",
    networkLatency: 0,
    packetsLost: 100,
    dataUsage: "3.2 GB",
    errors24h: 1,
    scanAccuracy: 99.5,
    bootTime: "2024-01-15 05:15:00"
  },
  {
    id: "DEV-004",
    name: "Mobile Delta",
    type: "Mobile Computer",
    model: "Honeywell CT40",
    serialNumber: "HON456789012",
    assignedTo: "Lisa Wang",
    status: "warning",
    batteryLevel: 45,
    signalStrength: 45,
    wifiNetwork: "Warehouse-2.4G",
    lastSeen: "30 seconds ago",
    lastSync: "2 minutes ago",
    location: "Zone C - Loading Dock",
    uptime: "15h 28m",
    tasksCompleted: 67,
    avgResponseTime: 3.2,
    temperature: 51,
    cpuUsage: 85,
    memoryUsage: 92,
    storageUsage: 89,
    firmwareVersion: "v2.2.5",
    osVersion: "Android 9",
    appVersion: "v3.0.8",
    networkLatency: 45,
    packetsLost: 2.8,
    dataUsage: "1.2 GB",
    errors24h: 5,
    scanAccuracy: 97.2,
    bootTime: "2024-01-15 00:32:00"
  },
  {
    id: "DEV-005",
    name: "Scanner Echo",
    type: "Ring Scanner",
    model: "ProGlove Mark 3",
    serialNumber: "PG123456789",
    assignedTo: "David Brown",
    status: "online",
    batteryLevel: 72,
    signalStrength: 88,
    wifiNetwork: "Warehouse-5G",
    lastSeen: "10 seconds ago",
    lastSync: "30 seconds ago",
    location: "Zone D - Packing Area",
    uptime: "31h 45m",
    tasksCompleted: 298,
    avgResponseTime: 0.8,
    temperature: 36,
    cpuUsage: 32,
    memoryUsage: 55,
    storageUsage: 43,
    firmwareVersion: "v3.1.2",
    osVersion: "Custom OS",
    appVersion: "v2.8.4",
    networkLatency: 8,
    packetsLost: 0.05,
    dataUsage: "0.9 GB",
    errors24h: 0,
    scanAccuracy: 99.9,
    bootTime: "2024-01-14 16:20:00"
  }
];

// Mock alerts data with realistic information
export const MOCK_ALERTS: DeviceAlert[] = [
  {
    id: "ALT-001",
    deviceId: "DEV-002",
    deviceName: "Tablet Beta",
    type: "battery",
    severity: "high",
    status: "active",
    title: "Critical Battery Level",
    description: "Device battery at 15%, requires immediate charging",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 mins ago
    location: "Zone B - Picking Station",
    assignedTo: "Sarah Johnson",
    actions: ["notify-user", "auto-charge-reminder"],
    acknowledged: false,
    resolvedBy: null,
    estimatedImpact: "High - May cause work interruption",
    autoResolvable: false
  },
  {
    id: "ALT-002",
    deviceId: "DEV-003",
    deviceName: "Scanner Gamma",
    type: "connectivity",
    severity: "critical",
    status: "active",
    title: "Device Offline",
    description: "Device has been offline for 15 minutes, last known location: Charging Station",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 mins ago
    location: "Zone A - Charging Station",
    assignedTo: "Mike Chen",
    actions: ["locate-device", "contact-user", "hardware-check"],
    acknowledged: false,
    resolvedBy: null,
    estimatedImpact: "Critical - Complete loss of productivity",
    autoResolvable: false
  },
  {
    id: "ALT-003",
    deviceId: "DEV-004",
    deviceName: "Mobile Delta",
    type: "performance",
    severity: "medium",
    status: "active",
    title: "High Temperature Warning",
    description: "Device temperature at 51°C, performance may be affected",
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 mins ago
    location: "Zone C - Loading Dock",
    assignedTo: "Lisa Wang",
    actions: ["cooling-break", "environment-check"],
    acknowledged: true,
    resolvedBy: null,
    estimatedImpact: "Medium - Potential performance degradation",
    autoResolvable: true
  },
  {
    id: "ALT-004",
    deviceId: "DEV-004",
    deviceName: "Mobile Delta",
    type: "software",
    severity: "low",
    status: "active",
    title: "High Memory Usage",
    description: "Memory usage at 92%, may cause application slowdowns",
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // 10 mins ago
    location: "Zone C - Loading Dock",
    assignedTo: "Lisa Wang",
    actions: ["restart-app", "clear-cache", "memory-optimization"],
    acknowledged: true,
    resolvedBy: null,
    estimatedImpact: "Low - Minor performance impact",
    autoResolvable: true
  },
  {
    id: "ALT-005",
    deviceId: "DEV-001",
    deviceName: "Scanner Alpha",
    type: "maintenance",
    severity: "low",
    status: "resolved",
    title: "Scheduled Maintenance Due",
    description: "Device scheduled for routine maintenance check",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    location: "Zone A - Aisle 12",
    assignedTo: "John Smith",
    actions: ["schedule-maintenance"],
    acknowledged: true,
    resolvedBy: "System Admin",
    estimatedImpact: "None - Preventive maintenance",
    autoResolvable: false
  }
];

// Performance metrics data
export const MOCK_PERFORMANCE_METRICS = {
  overall: {
    totalDevices: MOCK_DEVICES.length,
    activeDevices: MOCK_DEVICES.filter(d => d.status === 'online').length,
    avgUptime: "32h 15m",
    avgBatteryLevel: Math.round(MOCK_DEVICES.reduce((sum, d) => sum + d.batteryLevel, 0) / MOCK_DEVICES.length),
    avgSignalStrength: Math.round(MOCK_DEVICES.reduce((sum, d) => sum + d.signalStrength, 0) / MOCK_DEVICES.length),
    totalTasksCompleted: MOCK_DEVICES.reduce((sum, d) => sum + d.tasksCompleted, 0),
    avgResponseTime: (MOCK_DEVICES.reduce((sum, d) => sum + d.avgResponseTime, 0) / MOCK_DEVICES.length).toFixed(1),
    avgScanAccuracy: (MOCK_DEVICES.reduce((sum, d) => sum + d.scanAccuracy, 0) / MOCK_DEVICES.length).toFixed(1)
  },
  trends: {
    uptimeChange: +2.3,
    batteryChange: -5.2,
    signalChange: +1.8,
    tasksChange: +12.5,
    responseTimeChange: -0.3,
    accuracyChange: +0.2
  }
};

// Default filter values
export const DEFAULT_DEVICE_FILTERS: DeviceFilters = {
  status: "all",
  type: "all",
  location: "all",
  battery: "all",
  assignedUser: "all"
};

export const DEFAULT_ALERT_FILTERS: AlertFilters = {
  severity: "all",
  type: "all",
  status: "all",
  timeRange: "24h"
};

// Filter options
export const DEVICE_FILTER_OPTIONS = {
  status: [
    { value: "all", label: "All Status" },
    { value: "online", label: "Online" },
    { value: "offline", label: "Offline" },
    { value: "low-battery", label: "Low Battery" },
    { value: "warning", label: "Warning" }
  ],
  type: [
    { value: "all", label: "All Types" },
    { value: "Barcode Scanner", label: "Barcode Scanner" },
    { value: "Handheld Terminal", label: "Handheld Terminal" },
    { value: "Mobile Computer", label: "Mobile Computer" },
    { value: "Ring Scanner", label: "Ring Scanner" }
  ],
  battery: [
    { value: "all", label: "All Battery" },
    { value: "high", label: "High (80%+)" },
    { value: "medium", label: "Medium (20-80%)" },
    { value: "low", label: "Low (below 20%)" }
  ]
};

export const ALERT_FILTER_OPTIONS = {
  severity: [
    { value: "all", label: "All Severities" },
    { value: "critical", label: "Critical" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" }
  ],
  type: [
    { value: "all", label: "All Types" },
    { value: "battery", label: "Battery" },
    { value: "connectivity", label: "Connectivity" },
    { value: "performance", label: "Performance" },
    { value: "software", label: "Software" },
    { value: "maintenance", label: "Maintenance" }
  ],
  status: [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "acknowledged", label: "Acknowledged" },
    { value: "resolved", label: "Resolved" }
  ]
};
