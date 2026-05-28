import { useState, useEffect } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import {
  ShieldAlert,
  AlertTriangle,
  Info,
  Battery,
  Wifi,
  Activity,
  Wrench,
  CheckCircle,
  Clock,
  MapPin,
  User,
  Calendar
} from "lucide-react";
import { DeviceAlert } from "../constants/deviceMonitorData";
import { getSeverityColor, formatRelativeTime } from "../utils/deviceMonitorUtils";
import { AsyncDataContainer } from "../../ui/async-data-container";

export interface AlertCardProps {
  alert: DeviceAlert;
  onAction: (alertId: string, action: string) => void;
  availableActions: string[];
  isLoading?: boolean;
  className?: string;
}

export function AlertCard({
  alert,
  onAction,
  availableActions,
  isLoading = false,
  className = ""
}: AlertCardProps) {
  const [pageIsLoading, setPageIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setPageIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': 
        return <ShieldAlert className="w-5 h-5 text-red-600" />;
      case 'high': 
        return <AlertTriangle className="w-5 h-5 text-orange-600" />;
      case 'medium': 
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'low': 
        return <Info className="w-5 h-5 text-blue-600" />;
      default: 
        return <Info className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'battery': 
        return <Battery className="w-4 h-4 text-yellow-600" />;
      case 'connectivity': 
        return <Wifi className="w-4 h-4 text-blue-600" />;
      case 'performance': 
        return <Activity className="w-4 h-4 text-orange-600" />;
      case 'software': 
        return <Activity className="w-4 h-4 text-purple-600" />;
      case 'maintenance': 
        return <Wrench className="w-4 h-4 text-muted-foreground" />;
      default: 
        return <Info className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': 
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'acknowledged': 
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'resolved': 
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: 
        return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'view-details': return 'View Details';
      case 'acknowledge': return 'Acknowledge';
      case 'resolve': return 'Resolve';
      case 'auto-resolve': return 'Auto Resolve';
      case 'escalate': return 'Escalate';
      case 'assign': return 'Reassign';
      default: return action.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
  };

  const getActionVariant = (action: string) => {
    switch (action) {
      case 'acknowledge': return 'outline';
      case 'resolve': return 'default';
      case 'auto-resolve': return 'default';
      case 'escalate': return 'destructive';
      default: return 'ghost';
    }
  };

  return (
    <AsyncDataContainer isLoading={pageIsLoading}>
    <Card className={`hover:shadow-md transition-shadow border-l-4 ${
      alert.severity === 'critical' ? 'border-l-red-500' :
      alert.severity === 'high' ? 'border-l-orange-500' :
      alert.severity === 'medium' ? 'border-l-yellow-500' :
      'border-l-blue-500'
    } ${className}`}>
      <CardContent className="p-4 lg:p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="flex-shrink-0 mt-1">
                {getSeverityIcon(alert.severity)}
              </div>
              
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-foreground">{alert.title}</h3>
                  <Badge className={`${getSeverityColor(alert.severity)} border text-xs`}>
                    {alert.severity}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    <div className="flex items-center gap-1">
                      {getTypeIcon(alert.type)}
                      {alert.type}
                    </div>
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                
                {/* Device and Location Info */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Activity className="w-4 h-4 text-muted-foreground" />
                    <span>{alert.deviceName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="truncate">{alert.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span>{alert.assignedTo}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex items-center gap-1 ml-2">
              {getStatusIcon(alert.status)}
              <Badge 
                variant={alert.status === 'active' ? 'destructive' : alert.status === 'resolved' ? 'secondary' : 'outline'}
                className="text-xs"
              >
                {alert.status}
              </Badge>
            </div>
          </div>

          {/* Impact Assessment */}
          {alert.estimatedImpact && (
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Info className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-foreground">Impact Assessment</span>
              </div>
              <p className="text-sm text-muted-foreground">{alert.estimatedImpact}</p>
            </div>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{formatRelativeTime(alert.timestamp)}</span>
            </div>
            {alert.acknowledged && (
              <div className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-600" />
                <span>Acknowledged</span>
              </div>
            )}
            {alert.resolvedBy && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>Resolved by {alert.resolvedBy}</span>
              </div>
            )}
            {alert.autoResolvable && (
              <div className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-blue-600" />
                <span>Auto-resolvable</span>
              </div>
            )}
          </div>

          {/* Actions */}
          {availableActions.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t">
              {availableActions.map(action => (
                <Button
                  key={action}
                  variant={getActionVariant(action) as any}
                  size="sm"
                  onClick={() => onAction(alert.id, action)}
                  disabled={isLoading}
                  className="text-xs"
                >
                  {getActionLabel(action)}
                </Button>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
    </AsyncDataContainer>
  );
}
