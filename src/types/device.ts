export type DeviceStatus = 'online' | 'offline' | 'maintenance' | 'error';
export type DeviceType = 'scanner' | 'printer' | 'tablet' | 'forklift' | 'conveyor' | 'scale';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  location: string;
  assignedTo?: string;
  lastSeen: string;
  batteryLevel?: number;
  firmwareVersion?: string;
  serialNumber?: string;
}

export interface MaintenanceRecord {
  id: string;
  deviceId: string;
  type: 'scheduled' | 'emergency' | 'repair';
  description: string;
  scheduledDate: string;
  completedDate?: string;
  technician?: string;
  status: 'pending' | 'in-progress' | 'completed';
}
