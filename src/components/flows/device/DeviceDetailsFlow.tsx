import { useState, useEffect } from "react";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Smartphone, 
  Wifi, 
  Battery, 
  Calendar, 
  MapPin, 
  User, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Package,
  Truck,
  Edit,
  RotateCcw,
  Download,
  Share,
  History,
  ExternalLink,
  Info,
  Zap,
  Shield
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

interface DeviceDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  deviceId?: string;
  open: boolean;
}

interface DeviceData {
  id: string;
  type: string;
  model: string;
  manufacturer: string;
  serialNumber: string;
  status: "active" | "inactive" | "maintenance" | "deployed" | "testing" | "offline";
  condition: "new" | "refurbished" | "used" | "damaged";
  batteryLevel: number;
  signalStrength: number;
  firmwareVersion: string;
  lastSeen: string;
  location: string;
  assignedMerchant?: string;
  deploymentDate?: string;
  warrantyExpiry: string;
  purchaseDate: string;
  purchasePrice: number;
  supplier: string;
  notes: string;
  healthScore: number;
  uptime: string;
  totalTransactions: number;
  lastMaintenance?: string;
  nextMaintenance?: string;
}

const mockDevice: DeviceData = {
  id: "DEV-2024-001",
  type: "POS Terminal",
  model: "Verifone VX520",
  manufacturer: "Verifone",
  serialNumber: "VF520240815001",
  status: "deployed",
  condition: "new",
  batteryLevel: 85,
  signalStrength: 92,
  firmwareVersion: "2.1.4",
  lastSeen: "2024-01-15T14:30:00Z",
  location: "Brooklyn, NY - Store #442",
  assignedMerchant: "Corner Deli & Market",
  deploymentDate: "2024-01-10T09:00:00Z",
  warrantyExpiry: "2026-01-10",
  purchaseDate: "2023-12-15",
  purchasePrice: 299.99,
  supplier: "Payment Systems Inc.",
  notes: "Device configured with EMV and contactless payment support. Merchant reported excellent performance.",
  healthScore: 95,
  uptime: "99.8%",
  totalTransactions: 1247,
  lastMaintenance: "2024-01-01T10:00:00Z",
  nextMaintenance: "2024-04-01T10:00:00Z"
};

const mockActivityHistory = [
  {
    id: "1",
    action: "Status Update",
    description: "Device status changed to Active",
    timestamp: "2024-01-15T14:30:00Z",
    user: "System Auto-Monitor",
    type: "system"
  },
  {
    id: "2",
    action: "Transaction Processed",
    description: "Payment of $45.67 processed successfully",
    timestamp: "2024-01-15T13:45:00Z",
    user: "Merchant Transaction",
    type: "transaction"
  },
  {
    id: "3",
    action: "Health Check",
    description: "Automated health check completed - All systems normal",
    timestamp: "2024-01-15T12:00:00Z",
    user: "Health Monitor",
    type: "maintenance"
  },
  {
    id: "4",
    action: "Configuration Update",
    description: "Updated payment processing settings",
    timestamp: "2024-01-14T16:20:00Z",
    user: "John Smith (Tech)",
    type: "configuration"
  },
  {
    id: "5",
    action: "Device Deployed",
    description: "Device deployed to Corner Deli & Market",
    timestamp: "2024-01-10T09:00:00Z",
    user: "Sarah Johnson (Manager)",
    type: "deployment"
  }
];

export function DeviceDetailsFlow({ onBack, onClose, currentRole, deviceId, open }: DeviceDetailsFlowProps) {
  const [device, setDevice] = useState<DeviceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (open) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setDevice(mockDevice);
        setIsLoading(false);
      }, 1200);
    }
  }, [open, deviceId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
      case "deployed":
        return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      case "testing":
        return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800";
      case "maintenance":
        return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "inactive":
      case "offline":
        return "bg-muted text-foreground border-border";
      default:
        return "bg-muted text-foreground border-border";
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "new":
        return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "refurbished":
        return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "used":
        return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "damaged":
        return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default:
        return "bg-muted text-foreground";
    }
  };

  const getHealthScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getActionTypeIcon = (type: string) => {
    switch (type) {
      case "system": return <Settings className="w-4 h-4 text-blue-600" />;
      case "transaction": return <Zap className="w-4 h-4 text-green-600" />;
      case "maintenance": return <Shield className="w-4 h-4 text-purple-600" />;
      case "configuration": return <Settings className="w-4 h-4 text-orange-600" />;
      case "deployment": return <Truck className="w-4 h-4 text-indigo-600" />;
      default: return <Info className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Health & Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <Badge className={getStatusColor(device?.status || "")}>
                  {device?.status?.toUpperCase()}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <Battery className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Battery</p>
                <div className="flex items-center gap-2">
                  <Progress value={device?.batteryLevel || 0} className="flex-1 h-2" />
                  <span className="text-sm font-semibold">{device?.batteryLevel}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <Wifi className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Signal</p>
                <div className="flex items-center gap-2">
                  <Progress value={device?.signalStrength || 0} className="flex-1 h-2" />
                  <span className="text-sm font-semibold">{device?.signalStrength}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Health Score</p>
                <p className={`text-lg font-bold ${getHealthScoreColor(device?.healthScore || 0)}`}>
                  {device?.healthScore}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Device Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Device Type</label>
                <p className="text-foreground">{device?.type}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Model</label>
                <p className="text-foreground">{device?.model}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Manufacturer</label>
                <p className="text-foreground">{device?.manufacturer}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Serial Number</label>
                <p className="text-foreground font-mono text-sm">{device?.serialNumber}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Condition</label>
                <Badge className={getConditionColor(device?.condition || "")}>
                  {device?.condition?.toUpperCase()}
                </Badge>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Firmware Version</label>
                <p className="text-foreground">{device?.firmwareVersion}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Last Seen</label>
                <p className="text-foreground">{device?.lastSeen ? new Date(device.lastSeen).toLocaleString() : "Never"}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Uptime</label>
                <p className="text-foreground">{device?.uptime}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Total Transactions</label>
                <p className="text-foreground">{device?.totalTransactions?.toLocaleString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Current Location</label>
                <p className="text-foreground flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {device?.location}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Deployment Information */}
      {device?.assignedMerchant && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Deployment Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Assigned Merchant</label>
                <p className="text-foreground">{device.assignedMerchant}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Deployment Date</label>
                <p className="text-foreground">
                  {device.deploymentDate ? new Date(device.deploymentDate).toLocaleDateString() : "Not deployed"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Maintenance & Warranty */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Maintenance & Warranty
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Warranty Expiry</label>
              <p className="text-foreground">{device?.warrantyExpiry ? new Date(device.warrantyExpiry).toLocaleDateString() : "N/A"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Purchase Date</label>
              <p className="text-foreground">{device?.purchaseDate ? new Date(device.purchaseDate).toLocaleDateString() : "N/A"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Last Maintenance</label>
              <p className="text-foreground">{device?.lastMaintenance ? new Date(device.lastMaintenance).toLocaleDateString() : "None recorded"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Next Maintenance</label>
              <p className="text-foreground">{device?.nextMaintenance ? new Date(device.nextMaintenance).toLocaleDateString() : "Not scheduled"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Information */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Purchase Price</label>
              <p className="text-foreground">${device?.purchasePrice?.toFixed(2) || "0.00"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Supplier</label>
              <p className="text-foreground">{device?.supplier || "N/A"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      {device?.notes && (
        <Card>
          <CardHeader>
            <CardTitle>Notes & Observations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{device.notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderActivity = () => (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
          >
            <div className="space-y-4">
              {mockActivityHistory.map((activity: { id: string; type: string; action: string; timestamp: string; description: string; user: string }) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted transition-colors">
                  <div className="flex-shrink-0">
                    {getActionTypeIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-foreground">{activity.action}</h4>
                      <time className="text-sm text-muted-foreground">
                        {new Date(activity.timestamp).toLocaleString()}
                      </time>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">by {activity.user}</p>
                  </div>
                </div>
              ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const getDialogState = () => {
    if (isLoading) return "loading";
    return "idle";
  };

  return (
    <UnifiedDialog
      open={open}
      onOpenChange={onClose}
      title={device ? `Device Details - ${device.id}` : "Device Details"}
      description={device ? `${device.type} • ${device.manufacturer} ${device.model}` : "Loading device information..."}
      size="2xl"
      badge={device ? {
        text: device.status.replace("-", " ").toUpperCase(),
        variant: device.status === "deployed" ? "default" : "secondary"
      } : undefined}
      headerActions={
        device && currentRole !== "fulfillment-staff" ? (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share className="w-4 h-4 mr-1" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
        ) : undefined
      }
      hideFooter={true}
      contentPadding={false}
    >
      <div className="h-full">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-6 pt-4 border-b">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity History</TabsTrigger>
            </TabsList>
          </div>
          
          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full mt-0 p-6">
              {renderOverview()}
            </TabsContent>
            
            <TabsContent value="activity" className="h-full mt-0 p-6">
              {renderActivity()}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </UnifiedDialog>
  );
}
