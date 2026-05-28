import { Device, DeviceAlert } from '../constants/deviceMonitorData';

// Status utility functions
export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'online': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
    case 'offline': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
    case 'low-battery': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
    case 'warning': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const getStatusIcon = (status: string) => {
  const iconClass = "w-4 h-4";
  switch (status) {
    case 'online': return { icon: 'CheckCircle', className: `${iconClass} text-green-600` };
    case 'offline': return { icon: 'AlertTriangle', className: `${iconClass} text-red-600` };
    case 'low-battery': return { icon: 'Battery', className: `${iconClass} text-yellow-600` };
    case 'warning': return { icon: 'AlertTriangle', className: `${iconClass} text-orange-600` };
    default: return { icon: 'Clock', className: `${iconClass} text-gray-600` };
  }
};

// Severity utility functions
export const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'critical': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
    case 'high': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800';
    case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
    case 'low': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const getSeverityIcon = (severity: string) => {
  const iconClass = "w-4 h-4";
  switch (severity) {
    case 'critical': return { icon: 'ShieldAlert', className: `${iconClass} text-red-600` };
    case 'high': return { icon: 'AlertTriangle', className: `${iconClass} text-orange-600` };
    case 'medium': return { icon: 'AlertTriangle', className: `${iconClass} text-yellow-600` };
    case 'low': return { icon: 'Info', className: `${iconClass} text-blue-600` };
    default: return { icon: 'Info', className: `${iconClass} text-gray-600` };
  }
};

// Device type utility functions
export const getDeviceTypeIcon = (type: string) => {
  const iconClass = "w-6 h-6";
  switch (type) {
    case 'Barcode Scanner': return { icon: 'Activity', className: `${iconClass} text-blue-600` };
    case 'Handheld Terminal': return { icon: 'Smartphone', className: `${iconClass} text-green-600` };
    case 'Mobile Computer': return { icon: 'Monitor', className: `${iconClass} text-purple-600` };
    case 'Ring Scanner': return { icon: 'Target', className: `${iconClass} text-orange-600` };
    default: return { icon: 'Monitor', className: `${iconClass} text-gray-600` };
  }
};

// Battery utility functions
export const getBatteryColor = (level: number): string => {
  if (level > 50) return 'bg-transparent dark:bg-green-950/200';
  if (level > 20) return 'bg-transparent dark:bg-yellow-950/200';
  return 'bg-transparent dark:bg-red-950/200';
};

export const getBatteryIcon = (level: number) => {
  if (level > 75) return 'Battery';
  if (level > 50) return 'Battery';
  if (level > 25) return 'Battery';
  if (level > 0) return 'Battery';
  return 'Battery';
};

// Signal strength utility functions
export const getSignalStrengthColor = (strength: number): string => {
  if (strength > 80) return 'text-green-600';
  if (strength > 60) return 'text-yellow-600';
  if (strength > 40) return 'text-orange-600';
  return 'text-red-600';
};

export const getSignalIcon = (strength: number) => {
  if (strength > 80) return 'Wifi';
  if (strength > 60) return 'Wifi';
  if (strength > 40) return 'Wifi';
  if (strength > 0) return 'Wifi';
  return 'WifiOff';
};

// Performance utility functions
export const getPerformanceColor = (value: number, type: 'cpu' | 'memory' | 'temperature'): string => {
  switch (type) {
    case 'cpu':
    case 'memory':
      if (value > 90) return 'text-red-600';
      if (value > 75) return 'text-orange-600';
      if (value > 50) return 'text-yellow-600';
      return 'text-green-600';
    case 'temperature':
      if (value > 60) return 'text-red-600';
      if (value > 50) return 'text-orange-600';
      if (value > 40) return 'text-yellow-600';
      return 'text-green-600';
    default:
      return 'text-gray-600';
  }
};

// Time utility functions
export const formatRelativeTime = (timestamp: string): string => {
  const now = new Date();
  const time = new Date(timestamp);
  const diff = now.getTime() - time.getTime();
  
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  return `${seconds} second${seconds > 1 ? 's' : ''} ago`;
};

export const formatUptime = (uptime: string): string => {
  // Format uptime for better readability
  return uptime.replace('h', ' hours').replace('m', ' minutes');
};

// Data validation functions
export const validateDevice = (device: Partial<Device>): string[] => {
  const errors: string[] = [];
  
  if (!device.id) errors.push('Device ID is required');
  if (!device.name) errors.push('Device name is required');
  if (!device.type) errors.push('Device type is required');
  if (!device.assignedTo) errors.push('Assigned user is required');
  
  if (device.batteryLevel !== undefined) {
    if (device.batteryLevel < 0 || device.batteryLevel > 100) {
      errors.push('Battery level must be between 0 and 100');
    }
  }
  
  if (device.signalStrength !== undefined) {
    if (device.signalStrength < 0 || device.signalStrength > 100) {
      errors.push('Signal strength must be between 0 and 100');
    }
  }
  
  return errors;
};

export const validateAlert = (alert: Partial<DeviceAlert>): string[] => {
  const errors: string[] = [];
  
  if (!alert.id) errors.push('Alert ID is required');
  if (!alert.deviceId) errors.push('Device ID is required');
  if (!alert.title) errors.push('Alert title is required');
  if (!alert.description) errors.push('Alert description is required');
  if (!alert.severity) errors.push('Alert severity is required');
  if (!alert.type) errors.push('Alert type is required');
  
  return errors;
};

// Search utility functions
export const highlightSearchText = (text: string, searchTerm: string): string => {
  if (!searchTerm) return text;
  
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>');
};

export const searchDevices = (devices: Device[], searchTerm: string): Device[] => {
  if (!searchTerm) return devices;
  
  const term = searchTerm.toLowerCase();
  return devices.filter(device => 
    device.name.toLowerCase().includes(term) ||
    device.type.toLowerCase().includes(term) ||
    device.assignedTo.toLowerCase().includes(term) ||
    device.location.toLowerCase().includes(term) ||
    device.serialNumber.toLowerCase().includes(term) ||
    device.model.toLowerCase().includes(term)
  );
};

// Export utility functions
export const exportDeviceData = (devices: Device[], format: 'csv' | 'json' = 'csv'): string => {
  if (format === 'json') {
    return JSON.stringify(devices, null, 2);
  }
  
  // CSV format
  const headers = [
    'ID', 'Name', 'Type', 'Model', 'Serial Number', 'Assigned To', 'Status',
    'Battery Level', 'Signal Strength', 'Location', 'Last Seen', 'Uptime'
  ];
  
  const rows = devices.map(device => [
    device.id,
    device.name,
    device.type,
    device.model,
    device.serialNumber,
    device.assignedTo,
    device.status,
    device.batteryLevel,
    device.signalStrength,
    device.location,
    device.lastSeen,
    device.uptime
  ]);
  
  return [headers, ...rows].map(row => row.join(',')).join('\n');
};

export const exportAlertData = (alerts: DeviceAlert[], format: 'csv' | 'json' = 'csv'): string => {
  if (format === 'json') {
    return JSON.stringify(alerts, null, 2);
  }
  
  // CSV format
  const headers = [
    'ID', 'Device ID', 'Device Name', 'Type', 'Severity', 'Status',
    'Title', 'Description', 'Timestamp', 'Location', 'Assigned To'
  ];
  
  const rows = alerts.map(alert => [
    alert.id,
    alert.deviceId,
    alert.deviceName,
    alert.type,
    alert.severity,
    alert.status,
    alert.title,
    alert.description,
    alert.timestamp,
    alert.location,
    alert.assignedTo
  ]);
  
  return [headers, ...rows].map(row => row.join(',')).join('\n');
};

// Role-based access functions
export const canUserManageDevice = (userRole: string, device: Device, currentUser?: string): boolean => {
  if (userRole === 'super-admin') return true;
  if (userRole === 'warehouse-manager') return true;
  if (userRole === 'fulfillment-staff' && currentUser === device.assignedTo) return true;
  return false;
};

export const canUserViewDevice = (userRole: string, device: Device, currentUser?: string): boolean => {
  if (userRole === 'super-admin' || userRole === 'warehouse-manager') return true;
  if (userRole === 'fulfillment-staff' && currentUser === device.assignedTo) return true;
  return false;
};

export const canUserManageAlert = (userRole: string, alert: DeviceAlert, currentUser?: string): boolean => {
  if (userRole === 'super-admin') return true;
  if (userRole === 'warehouse-manager') return true;
  if (userRole === 'fulfillment-staff' && currentUser === alert.assignedTo) return alert.severity !== 'critical';
  return false;
};

// Device action utilities
export const getAvailableDeviceActions = (device: Device, userRole: string): string[] => {
  const baseActions = ['view-details', 'view-logs'];
  
  if (userRole === 'fulfillment-staff') {
    if (device.status === 'online') {
      return [...baseActions, 'locate', 'report-issue'];
    }
    return baseActions;
  }
  
  if (userRole === 'warehouse-manager' || userRole === 'super-admin') {
    const managerActions = [...baseActions, 'restart', 'locate', 'reassign', 'configure', 'maintenance'];
    
    if (device.status === 'offline') {
      managerActions.push('diagnose', 'reset');
    }
    
    if (userRole === 'super-admin') {
      managerActions.push('factory-reset', 'firmware-update', 'delete');
    }
    
    return managerActions;
  }
  
  return baseActions;
};

export const getAvailableAlertActions = (alert: DeviceAlert, userRole: string): string[] => {
  const baseActions = ['view-details'];
  
  if (alert.status === 'active') {
    baseActions.push('acknowledge');
    
    if (userRole !== 'fulfillment-staff' || alert.severity !== 'critical') {
      baseActions.push('resolve');
    }
    
    if (alert.autoResolvable && (userRole === 'warehouse-manager' || userRole === 'super-admin')) {
      baseActions.push('auto-resolve');
    }
  }
  
  if (userRole === 'warehouse-manager' || userRole === 'super-admin') {
    baseActions.push('escalate', 'assign');
  }
  
  return baseActions;
};
