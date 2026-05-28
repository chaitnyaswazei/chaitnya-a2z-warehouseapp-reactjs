import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  FileSearch, 
  Search, 
  Filter,
  Calendar,
  User,
  Activity,
  AlertTriangle,
  CheckCircle,
  Download,
  Eye
} from "lucide-react";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface AuditLogsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function AuditLogsFlow({ onBack, onClose, currentRole }: AuditLogsFlowProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("today");
  const [actionFilter, setActionFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const auditLogs = [
    {
      id: "LOG-001",
      timestamp: "2024-01-15 14:32:15",
      user: "admin@a2zpos.com",
      action: "USER_LOGIN",
      description: "User successfully logged in",
      ipAddress: "192.168.1.100",
      severity: "info",
      module: "Authentication"
    },
    {
      id: "LOG-002", 
      timestamp: "2024-01-15 14:30:42",
      user: "manager@warehouse.com",
      action: "ORDER_PRIORITY_CHANGED",
      description: "Order priority changed from Medium to High for ORD-001",
      ipAddress: "192.168.1.105",
      severity: "warning",
      module: "Order Management"
    },
    {
      id: "LOG-003",
      timestamp: "2024-01-15 14:28:18",
      user: "staff@warehouse.com",
      action: "ITEM_SCANNED",
      description: "Item POS-001 scanned successfully in Zone A",
      ipAddress: "192.168.1.110",
      severity: "info",
      module: "Inventory"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'warning': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'info': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      default: return 'bg-muted text-foreground';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-shrink-0 p-4 border-b bg-muted">
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search audit logs..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-3">
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">1,234</div>
              <div className="text-sm text-muted-foreground">Total Events</div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="text-center">
              <div className="text-lg font-semibold text-yellow-600">23</div>
              <div className="text-sm text-muted-foreground">Warnings</div>
            </div>
          </Card>
          <Card className="p-3">
            <div className="text-center">
              <div className="text-lg font-semibold text-red-600">3</div>
              <div className="text-sm text-muted-foreground">Critical</div>
            </div>
          </Card>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-3">
            {auditLogs.map((log) => (
              <Card key={log.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Activity className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground">{log.action}</span>
                          <Badge className={getSeverityColor(log.severity)}>
                            {log.severity.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{log.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>{log.timestamp}</span>
                          <span>{log.user}</span>
                          <span>{log.ipAddress}</span>
                          <span>{log.module}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
