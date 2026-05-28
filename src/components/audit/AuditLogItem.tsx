import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Eye, MapPin, Monitor, Calendar, User } from "lucide-react";
import { getSeverityColor, getSeverityIcon, getActionIcon, getRoleColor } from "./auditUtils";

interface AuditLogItemProps {
  log: {
    id: string;
    timestamp: string;
    user: string;
    userRole: string;
    action: string;
    resource: string;
    resourceId: string;
    description: string;
    ipAddress: string;
    userAgent: string;
    severity: string;
    location: string;
    changes: {
      field: string;
      oldValue: string;
      newValue: string;
    } | null;
  };
}

export function AuditLogItem({ log }: AuditLogItemProps) {
  const SeverityIcon = getSeverityIcon(log.severity);
  const ActionIcon = getActionIcon(log.action);

  return (
    <div className="p-4 hover:bg-muted/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
            <ActionIcon className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-foreground">{log.action.replace('_', ' ')}</span>
              <Badge className={`text-xs ${getSeverityColor(log.severity)}`}>
                <SeverityIcon className="w-3 h-3 mr-1" />
                {log.severity}
              </Badge>
              <Badge className={`text-xs ${getRoleColor(log.userRole)}`}>
                {log.userRole}
              </Badge>
            </div>
            <span className="text-sm text-muted-foreground mt-1">{log.description}</span>
            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2 flex-wrap">
              <span className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {log.user}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {log.timestamp}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {log.location}
              </span>
              <span className="flex items-center gap-1">
                <Monitor className="w-3 h-3" />
                {log.ipAddress}
              </span>
            </div>
            {log.changes && (
              <div className="mt-2 text-xs bg-muted p-2 rounded border">
                <span className="font-medium">Changes:</span> {log.changes.field}: 
                <span className="text-red-600 mx-1">"{log.changes.oldValue}"</span> 
                → 
                <span className="text-green-600 mx-1">"{log.changes.newValue}"</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button variant="outline" size="sm">
            <Eye className="w-4 h-4 mr-1" />
            Details
          </Button>
        </div>
      </div>
    </div>
  );
}
