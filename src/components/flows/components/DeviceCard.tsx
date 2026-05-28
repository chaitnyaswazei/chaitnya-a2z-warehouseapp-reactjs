import { useState, useEffect } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";

import { 
  Activity, 
  Smartphone, 
  Monitor, 
  Target, 
  CheckCircle,
  AlertTriangle,
  Battery,
  Wifi,
  WifiOff,
  MapPin,
  User,
  Clock,
  Eye,
  Settings,
  RotateCcw,
  MapPinned,
  AlertCircle
} from "lucide-react";
import { Device } from "../constants/deviceMonitorData";
import { 
  getStatusColor, 
  getBatteryColor, 
  getSignalStrengthColor,
  formatRelativeTime 
} from "../utils/deviceMonitorUtils";
import { AsyncDataContainer } from "../../ui/async-data-container";

export interface DeviceCardProps {
  device: Device;
  isSelected: boolean;
  onSelect: (deviceId: string) => void;
  onAction: (deviceId: string, action: string) => void;
  availableActions: string[];
  showCheckbox?: boolean;
  isLoading?: boolean;
  className?: string;
}

export function DeviceCard({
  device,
  isSelected,
  onSelect,
  onAction,
  availableActions,
  showCheckbox = true,
  isLoading = false,
  className = ""
}: DeviceCardProps) {
  const [pageIsLoading, setPageIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setPageIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [isExpanded, setIsExpanded] = useState(false);

  const getDeviceTypeIcon = (type: string) => {
    switch (type) {
      case 'Barcode Scanner': 
        return <Activity className="w-6 h-6 text-blue-600" />;
      case 'Handheld Terminal': 
        return <Smartphone className="w-6 h-6 text-green-600" />;
      case 'Mobile Computer': 
        return <Monitor className="w-6 h-6 text-purple-600" />;
      case 'Ring Scanner': 
        return <Target className="w-6 h-6 text-orange-600" />;
      default: 
        return <Monitor className="w-6 h-6 text-muted-foreground" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': 
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'offline': 
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'low-battery': 
        return <Battery className="w-4 h-4 text-yellow-600" />;
      case 'warning': 
        return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      default: 
        return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'view-details': return <Eye className="w-4 h-4" />;
      case 'restart': return <RotateCcw className="w-4 h-4" />;
      case 'locate': return <MapPinned className="w-4 h-4" />;
      case 'configure': return <Settings className="w-4 h-4" />;
      case 'report-issue': return <AlertCircle className="w-4 h-4" />;
      default: return <Settings className="w-4 h-4" />;
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'view-details': return 'View Details';
      case 'restart': return 'Restart Device';
      case 'locate': return 'Locate Device';
      case 'configure': return 'Configure';
      case 'report-issue': return 'Report Issue';
      case 'reassign': return 'Reassign';
      case 'maintenance': return 'Schedule Maintenance';
      case 'view-logs': return 'View Logs';
      case 'diagnose': return 'Run Diagnostics';
      case 'reset': return 'Factory Reset';
      default: return action.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
  };

  return (
    <AsyncDataContainer isLoading={pageIsLoading}>
    <Card className={`hover:shadow-lg transition-all duration-200 border border-border ${isSelected ? 'ring-2 ring-blue-500' : ''} ${className}`}>
      <CardContent className="p-4 lg:p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {showCheckbox && (
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => onSelect(device.id)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  disabled={isLoading}
                />
              )}
              
              <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center flex-shrink-0">
                {getDeviceTypeIcon(device.type)}
              </div>
              
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-foreground truncate">{device.name}</h3>
                  <Badge className={`${getStatusColor(device.status)} border text-xs`}>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(device.status)}
                      {device.status.replace('-', ' ')}
                    </div>
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">{device.type} • {device.model}</p>
                <p className="text-xs text-muted-foreground">SN: {device.serialNumber}</p>
              </div>
            </div>


          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {/* Battery */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Battery</span>
                <span className="text-xs font-medium">{device.batteryLevel}%</span>
              </div>
              <Progress 
                value={device.batteryLevel} 
                className="h-2"
                style={{
                  '--progress-background': getBatteryColor(device.batteryLevel)
                } as any}
              />
            </div>

            {/* Signal */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Signal</span>
                <div className="flex items-center gap-1">
                  {device.signalStrength > 0 ? (
                    <Wifi className={`w-3 h-3 ${getSignalStrengthColor(device.signalStrength)}`} />
                  ) : (
                    <WifiOff className="w-3 h-3 text-red-600" />
                  )}
                  <span className="text-xs font-medium">{device.signalStrength}%</span>
                </div>
              </div>
              <Progress value={device.signalStrength} className="h-2" />
            </div>

            {/* Tasks */}
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground">Tasks Today</span>
              <p className="text-sm font-semibold text-foreground">{device.tasksCompleted}</p>
            </div>

            {/* Response Time */}
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground">Avg Response</span>
              <p className="text-sm font-semibold text-foreground">{device.avgResponseTime}s</p>
            </div>
          </div>

          {/* Location and User */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1 flex-1">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="truncate">{device.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="truncate">{device.assignedTo}</span>
            </div>
          </div>

          {/* Last Seen */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Last seen: {device.lastSeen}</span>
            <span>Uptime: {device.uptime}</span>
          </div>

          {/* Expandable Details */}
          {isExpanded && (
            <div className="pt-4 border-t space-y-3">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-muted-foreground">Firmware:</span>
                  <p className="font-medium">{device.firmwareVersion}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">OS:</span>
                  <p className="font-medium">{device.osVersion}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">App:</span>
                  <p className="font-medium">{device.appVersion}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Temperature:</span>
                  <p className="font-medium">{device.temperature}°C</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Memory:</span>
                  <p className="font-medium">{device.memoryUsage}%</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Storage:</span>
                  <p className="font-medium">{device.storageUsage}%</p>
                </div>
              </div>
            </div>
          )}

          {/* Expand/Collapse Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full text-xs"
          >
            {isExpanded ? 'Show Less' : 'Show More'}
          </Button>
        </div>
      </CardContent>
    </Card>
    </AsyncDataContainer>
  );
}
