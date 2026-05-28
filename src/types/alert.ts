export type AlertSeverity = 'info' | 'warning' | 'error' | 'critical';
export type AlertCategory = 'system' | 'inventory' | 'order' | 'device' | 'sla' | 'compliance';

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  category: AlertCategory;
  timestamp: string;
  acknowledged: boolean;
  acknowledgedBy?: string;
  resolvedAt?: string;
  affectedCount?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: string;
  actionUrl?: string;
}
