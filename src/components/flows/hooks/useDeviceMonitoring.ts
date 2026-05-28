import { useState, useMemo, useCallback } from 'react';
import { 
  Device, 
  DeviceAlert, 
  DeviceFilters, 
  AlertFilters,
  MOCK_DEVICES, 
  MOCK_ALERTS, 
  MOCK_PERFORMANCE_METRICS,
  DEFAULT_DEVICE_FILTERS,
  DEFAULT_ALERT_FILTERS
} from '../constants/deviceMonitorData';
import { UserRole } from '../../../App';

export interface DeviceMonitoringState {
  devices: Device[];
  alerts: DeviceAlert[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

export interface DeviceStats {
  total: number;
  online: number;
  offline: number;
  warnings: number;
  avgBattery: number;
  criticalAlerts: number;
  totalAlerts: number;
}

export function useDeviceMonitoring(currentRole: UserRole, currentUser?: string) {
  // Main state
  const [state, setState] = useState<DeviceMonitoringState>({
    devices: MOCK_DEVICES,
    alerts: MOCK_ALERTS,
    isLoading: false,
    error: null,
    lastUpdated: new Date()
  });

  // Filter states
  const [deviceFilters, setDeviceFilters] = useState<DeviceFilters>(DEFAULT_DEVICE_FILTERS);
  const [alertFilters, setAlertFilters] = useState<AlertFilters>(DEFAULT_ALERT_FILTERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);

  // Role-based data filtering
  const roleFilteredDevices = useMemo(() => {
    if (currentRole === 'fulfillment-staff' && currentUser) {
      // Fulfillment staff only see their assigned devices
      return state.devices.filter(device => device.assignedTo === currentUser);
    }
    return state.devices;
  }, [state.devices, currentRole, currentUser]);

  const roleFilteredAlerts = useMemo(() => {
    if (currentRole === 'fulfillment-staff' && currentUser) {
      // Fulfillment staff only see alerts for their devices
      return state.alerts.filter(alert => alert.assignedTo === currentUser);
    }
    return state.alerts;
  }, [state.alerts, currentRole, currentUser]);

  // Filtered devices with search and filters
  const filteredDevices = useMemo(() => {
    return roleFilteredDevices.filter(device => {
      // Search filter
      const matchesSearch = !searchTerm || (
        device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );

      // Status filter
      const matchesStatus = deviceFilters.status === 'all' || device.status === deviceFilters.status;
      
      // Type filter
      const matchesType = deviceFilters.type === 'all' || device.type === deviceFilters.type;
      
      // Location filter
      const matchesLocation = deviceFilters.location === 'all' || 
        device.location.toLowerCase().includes(deviceFilters.location.toLowerCase());
      
      // Battery filter
      const matchesBattery = deviceFilters.battery === 'all' || 
        (deviceFilters.battery === 'low' && device.batteryLevel < 20) ||
        (deviceFilters.battery === 'medium' && device.batteryLevel >= 20 && device.batteryLevel < 80) ||
        (deviceFilters.battery === 'high' && device.batteryLevel >= 80);

      // Assigned user filter
      const matchesAssignedUser = deviceFilters.assignedUser === 'all' || 
        device.assignedTo.toLowerCase().includes(deviceFilters.assignedUser.toLowerCase());

      return matchesSearch && matchesStatus && matchesType && matchesLocation && matchesBattery && matchesAssignedUser;
    });
  }, [roleFilteredDevices, searchTerm, deviceFilters]);

  // Filtered alerts
  const filteredAlerts = useMemo(() => {
    return roleFilteredAlerts.filter(alert => {
      const matchesSeverity = alertFilters.severity === 'all' || alert.severity === alertFilters.severity;
      const matchesType = alertFilters.type === 'all' || alert.type === alertFilters.type;
      const matchesStatus = alertFilters.status === 'all' || alert.status === alertFilters.status;
      
      // Time range filter
      const alertTime = new Date(alert.timestamp);
      const now = new Date();
      const hoursDiff = (now.getTime() - alertTime.getTime()) / (1000 * 60 * 60);
      
      const matchesTimeRange = alertFilters.timeRange === 'all' ||
        (alertFilters.timeRange === '1h' && hoursDiff <= 1) ||
        (alertFilters.timeRange === '24h' && hoursDiff <= 24) ||
        (alertFilters.timeRange === '7d' && hoursDiff <= 168);
      
      return matchesSeverity && matchesType && matchesStatus && matchesTimeRange;
    });
  }, [roleFilteredAlerts, alertFilters]);

  // Device statistics
  const deviceStats = useMemo((): DeviceStats => {
    const devices = filteredDevices;
    return {
      total: devices.length,
      online: devices.filter(d => d.status === 'online').length,
      offline: devices.filter(d => d.status === 'offline').length,
      warnings: devices.filter(d => d.status === 'low-battery' || d.status === 'warning').length,
      avgBattery: devices.length > 0 ? Math.round(devices.reduce((sum, d) => sum + d.batteryLevel, 0) / devices.length) : 0,
      criticalAlerts: filteredAlerts.filter(a => a.severity === 'critical' && a.status === 'active').length,
      totalAlerts: filteredAlerts.filter(a => a.status === 'active').length
    };
  }, [filteredDevices, filteredAlerts]);

  // Performance metrics
  const performanceMetrics = useMemo(() => {
    const devices = filteredDevices;
    if (devices.length === 0) return MOCK_PERFORMANCE_METRICS;

    return {
      overall: {
        totalDevices: devices.length,
        activeDevices: devices.filter(d => d.status === 'online').length,
        avgUptime: "32h 15m", // This would be calculated from real data
        avgBatteryLevel: Math.round(devices.reduce((sum, d) => sum + d.batteryLevel, 0) / devices.length),
        avgSignalStrength: Math.round(devices.reduce((sum, d) => sum + d.signalStrength, 0) / devices.length),
        totalTasksCompleted: devices.reduce((sum, d) => sum + d.tasksCompleted, 0),
        avgResponseTime: (devices.reduce((sum, d) => sum + d.avgResponseTime, 0) / devices.length).toFixed(1),
        avgScanAccuracy: (devices.reduce((sum, d) => sum + d.scanAccuracy, 0) / devices.length).toFixed(1)
      },
      trends: MOCK_PERFORMANCE_METRICS.trends
    };
  }, [filteredDevices]);

  // Actions
  const refreshData = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In real implementation, this would fetch from API
      setState(prev => ({
        ...prev,
        devices: MOCK_DEVICES,
        alerts: MOCK_ALERTS,
        isLoading: false,
        lastUpdated: new Date()
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to refresh data'
      }));
    }
  }, []);

  const updateDeviceFilters = useCallback((filters: Partial<DeviceFilters>) => {
    setDeviceFilters(prev => ({ ...prev, ...filters }));
  }, []);

  const updateAlertFilters = useCallback((filters: Partial<AlertFilters>) => {
    setAlertFilters(prev => ({ ...prev, ...filters }));
  }, []);

  const clearFilters = useCallback(() => {
    setDeviceFilters(DEFAULT_DEVICE_FILTERS);
    setAlertFilters(DEFAULT_ALERT_FILTERS);
    setSearchTerm('');
  }, []);

  const selectDevice = useCallback((deviceId: string) => {
    setSelectedDevices(prev => 
      prev.includes(deviceId) 
        ? prev.filter(id => id !== deviceId)
        : [...prev, deviceId]
    );
  }, []);

  const selectAllDevices = useCallback(() => {
    setSelectedDevices(filteredDevices.map(d => d.id));
  }, [filteredDevices]);

  const clearSelection = useCallback(() => {
    setSelectedDevices([]);
  }, []);

  // Device actions (mock implementations)
  const performDeviceAction = useCallback(async (deviceId: string, action: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock action implementation - would interact with real API
      console.log(`Performing ${action} on device ${deviceId}`);
      
      setState(prev => ({ ...prev, isLoading: false }));
      return { success: true, message: `${action} completed successfully` };
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false }));
      return { success: false, message: 'Action failed' };
    }
  }, []);

  const performBulkAction = useCallback(async (deviceIds: string[], action: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock bulk action implementation
      console.log(`Performing ${action} on devices:`, deviceIds);
      
      setState(prev => ({ ...prev, isLoading: false }));
      setSelectedDevices([]);
      return { success: true, message: `Bulk ${action} completed successfully` };
    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false }));
      return { success: false, message: 'Bulk action failed' };
    }
  }, []);

  const acknowledgeAlert = useCallback(async (alertId: string) => {
    try {
      // Mock alert acknowledgment
      setState(prev => ({
        ...prev,
        alerts: prev.alerts.map(alert => 
          alert.id === alertId 
            ? { ...alert, acknowledged: true, status: 'acknowledged' as const }
            : alert
        )
      }));
      return { success: true, message: 'Alert acknowledged' };
    } catch (error) {
      return { success: false, message: 'Failed to acknowledge alert' };
    }
  }, []);

  const resolveAlert = useCallback(async (alertId: string, resolution: string) => {
    try {
      // Mock alert resolution
      setState(prev => ({
        ...prev,
        alerts: prev.alerts.map(alert => 
          alert.id === alertId 
            ? { ...alert, status: 'resolved' as const, resolvedBy: currentUser || 'User' }
            : alert
        )
      }));
      return { success: true, message: 'Alert resolved successfully' };
    } catch (error) {
      return { success: false, message: 'Failed to resolve alert' };
    }
  }, [currentUser]);

  return {
    // Data
    devices: filteredDevices,
    alerts: filteredAlerts,
    deviceStats,
    performanceMetrics,
    selectedDevices,
    
    // State
    isLoading: state.isLoading,
    error: state.error,
    lastUpdated: state.lastUpdated,
    
    // Filters
    deviceFilters,
    alertFilters,
    searchTerm,
    
    // Actions
    refreshData,
    updateDeviceFilters,
    updateAlertFilters,
    clearFilters,
    setSearchTerm,
    selectDevice,
    selectAllDevices,
    clearSelection,
    performDeviceAction,
    performBulkAction,
    acknowledgeAlert,
    resolveAlert,
    
    // Role-based permissions
    canEditDevices: currentRole !== 'fulfillment-staff',
    canViewAllDevices: currentRole !== 'fulfillment-staff',
    canPerformBulkActions: currentRole === 'warehouse-manager' || currentRole === 'super-admin',
    canManageAlerts: currentRole !== 'fulfillment-staff'
  };
}
