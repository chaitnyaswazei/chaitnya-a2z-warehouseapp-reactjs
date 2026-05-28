import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  RefreshCw, 
  Upload, 
  Download,
  CheckCircle, 
  AlertTriangle,
  Info,
  X,
  Check,
  Search,
  Filter,
  Edit,
  Save,
  FileText,
  Users,
  Settings,
  Monitor,
  Smartphone,
  Printer,
  Scan,
  CreditCard,
  MapPin,
  Calendar,
  Tag,
  Zap,
  Shield,
  Eye,
  Plus,
  Trash2,
  Copy,
  MoreHorizontal
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Switch } from "../../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Checkbox } from "../../ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { UserRole } from "../../../App";

interface BulkUpdateFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function BulkUpdateFlow({ onBack, onClose, currentRole }: BulkUpdateFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [updateType, setUpdateType] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [updateResults, setUpdateResults] = useState<any[]>([]);

  const devices = [
    {
      id: "DEV-001",
      name: "POS Terminal Alpha",
      type: "terminal",
      model: "Ingenico iSMP4",
      serial: "ISM4-2024-001",
      merchant: "TechCorp Solutions",
      location: "Store #001 - Main Counter",
      status: "online",
      health: "healthy",
      assignedTech: "John Smith",
      firmware: "v2.4.1",
      lastUpdate: "2024-01-15"
    },
    {
      id: "DEV-002",
      name: "Receipt Printer B",
      type: "printer",
      model: "Epson TM-T88VI",
      serial: "TM88-2024-002",
      merchant: "Quick Mart",
      location: "Store #003 - Checkout 2",
      status: "online",
      health: "warning",
      assignedTech: "Sarah Johnson",
      firmware: "v1.2.3",
      lastUpdate: "2024-01-10"
    },
    {
      id: "DEV-003",
      name: "Barcode Scanner C",
      type: "scanner",
      model: "Zebra DS2208",
      serial: "DS22-2024-003",
      merchant: "Retail Express",
      location: "Store #002 - Mobile Unit",
      status: "offline",
      health: "error",
      assignedTech: "Mike Chen",
      firmware: "v3.1.0",
      lastUpdate: "2024-01-08"
    },
    {
      id: "DEV-004",
      name: "Payment Terminal D",
      type: "payment",
      model: "Verifone P400",
      serial: "P400-2024-004",
      merchant: "Food Haven",
      location: "Store #004 - Drive Thru",
      status: "maintenance",
      health: "warning",
      assignedTech: "Lisa Wang",
      firmware: "v4.0.2",
      lastUpdate: "2024-01-12"
    },
    {
      id: "DEV-005",
      name: "Mobile Scanner E",
      type: "scanner",
      model: "Honeywell CT30 XP",
      serial: "CT30-2024-005",
      merchant: "Warehouse Central",
      location: "Zone A - Picking Station",
      status: "online",
      health: "healthy",
      assignedTech: "John Smith",
      firmware: "v2.8.4",
      lastUpdate: "2024-01-14"
    }
  ];

  const updateTypes = [
    {
      id: "firmware",
      title: "Firmware Update",
      description: "Update device firmware to latest version",
      icon: Zap,
      fields: [
        { id: "version", label: "Target Version", type: "select", options: ["v2.5.0", "v2.4.2", "v2.4.1"] },
        { id: "force", label: "Force Update", type: "switch" },
        { id: "schedule", label: "Schedule Update", type: "datetime" }
      ]
    },
    {
      id: "assignment",
      title: "Assignment Update",
      description: "Change device assignments and ownership",
      icon: Users,
      fields: [
        { id: "tech", label: "Assigned Technician", type: "select", options: ["John Smith", "Sarah Johnson", "Mike Chen", "Lisa Wang"] },
        { id: "location", label: "New Location", type: "text" },
        { id: "merchant", label: "Merchant", type: "text" }
      ]
    },
    {
      id: "configuration",
      title: "Configuration Update",
      description: "Modify device settings and parameters",
      icon: Settings,
      fields: [
        { id: "config_profile", label: "Configuration Profile", type: "select", options: ["Standard", "High Security", "Performance", "Power Saving"] },
        { id: "timezone", label: "Timezone", type: "select", options: ["UTC-8", "UTC-5", "UTC+0"] },
        { id: "language", label: "Language", type: "select", options: ["English", "Spanish", "French"] }
      ]
    },
    {
      id: "maintenance",
      title: "Maintenance Status",
      description: "Update maintenance schedules and status",
      icon: Calendar,
      fields: [
        { id: "maintenance_status", label: "Maintenance Status", type: "select", options: ["Scheduled", "In Progress", "Completed", "Overdue"] },
        { id: "next_maintenance", label: "Next Maintenance Date", type: "date" },
        { id: "maintenance_notes", label: "Notes", type: "textarea" }
      ]
    },
    {
      id: "security",
      title: "Security Update",
      description: "Apply security patches and updates",
      icon: Shield,
      fields: [
        { id: "security_level", label: "Security Level", type: "select", options: ["Standard", "Enhanced", "Maximum"] },
        { id: "cert_update", label: "Update Certificates", type: "switch" },
        { id: "access_control", label: "Access Control", type: "select", options: ["Basic", "Advanced", "Enterprise"] }
      ]
    },
    {
      id: "tags",
      title: "Tags & Labels",
      description: "Add or modify device tags and labels",
      icon: Tag,
      fields: [
        { id: "tags", label: "Device Tags", type: "multi-select", options: ["Critical", "New", "Testing", "Production", "Backup"] },
        { id: "department", label: "Department", type: "select", options: ["Sales", "Support", "Warehouse", "Admin"] },
        { id: "priority", label: "Priority Level", type: "select", options: ["Low", "Medium", "High", "Critical"] }
      ]
    }
  ];

  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.serial.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.merchant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || device.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSelectAll = () => {
    if (selectedDevices.length === filteredDevices.length) {
      setSelectedDevices([]);
    } else {
      setSelectedDevices(filteredDevices.map(d => d.id));
    }
  };

  const handleDeviceSelect = (deviceId: string) => {
    if (selectedDevices.includes(deviceId)) {
      setSelectedDevices(selectedDevices.filter(id => id !== deviceId));
    } else {
      setSelectedDevices([...selectedDevices, deviceId]);
    }
  };

  const handleBulkUpdate = () => {
    setIsProcessing(true);
    setProcessingProgress(0);

    // Simulate bulk update process
    const results = selectedDevices.map(deviceId => ({
      deviceId,
      device: devices.find(d => d.id === deviceId),
      status: Math.random() > 0.1 ? "success" : "failed",
      message: Math.random() > 0.1 ? "Update completed successfully" : "Update failed - device offline"
    }));

    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setUpdateResults(results);
          setCurrentStep(4);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "terminal": return Monitor;
      case "printer": return Printer;
      case "scanner": return Scan;
      case "payment": return CreditCard;
      default: return Monitor;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "offline": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "maintenance": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case "healthy": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "error": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Select Devices</h2>
          <p className="text-sm text-muted-foreground">Choose devices for bulk update operation</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">
            {selectedDevices.length} device{selectedDevices.length !== 1 ? 's' : ''} selected
          </Badge>
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import List
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="border border-border/60">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search devices by name, serial, or merchant..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={handleSelectAll}>
                {selectedDevices.length === filteredDevices.length ? "Deselect All" : "Select All"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Device List */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">
            Available Devices ({filteredDevices.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedDevices.length === filteredDevices.length && filteredDevices.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Health</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Last Update</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDevices.map((device) => {
                  const DeviceIcon = getDeviceIcon(device.type);
                  const isSelected = selectedDevices.includes(device.id);
                  
                  return (
                    <TableRow 
                      key={device.id}
                      className={`cursor-pointer ${isSelected ? "bg-transparent dark:bg-indigo-950/20" : ""}`}
                      onClick={() => handleDeviceSelect(device.id)}
                    >
                      <TableCell>
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => handleDeviceSelect(device.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                            <DeviceIcon className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{device.name}</div>
                            <div className="text-xs text-muted-foreground">{device.serial}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs capitalize">
                          {device.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-xs ${getStatusColor(device.status)}`}>
                          {device.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-xs ${getHealthColor(device.health)}`}>
                          {device.health}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{device.location}</div>
                          <div className="text-xs text-muted-foreground">{device.merchant}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{device.assignedTech}</TableCell>
                      <TableCell className="text-sm">{device.lastUpdate}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Selection Summary */}
      {selectedDevices.length > 0 && (
        <Card className="border border-indigo-200 dark:border-indigo-800 bg-transparent dark:bg-indigo-950/20/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-indigo-600" />
                <div>
                  <div className="font-medium text-indigo-900">
                    {selectedDevices.length} device{selectedDevices.length !== 1 ? 's' : ''} selected
                  </div>
                  <div className="text-sm text-indigo-700">
                    Ready for bulk update operation
                  </div>
                </div>
              </div>
              <Button variant="outline" onClick={() => setSelectedDevices([])}>
                Clear Selection
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Select Update Type</h2>
          <p className="text-sm text-muted-foreground">Choose what you want to update across selected devices</p>
        </div>
        <Badge variant="outline" className="text-indigo-700 bg-transparent dark:bg-indigo-950/20">
          {selectedDevices.length} device{selectedDevices.length !== 1 ? 's' : ''} selected
        </Badge>
      </div>

      {/* Update Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {updateTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = updateType === type.id;
          
          return (
            <Card
              key={type.id}
              className={`cursor-pointer transition-all border ${
                isSelected 
                  ? "border-indigo-300 bg-transparent dark:bg-indigo-950/20/50 shadow-md" 
                  : "border-border/60 hover:border-indigo-200 dark:border-indigo-800"
              }`}
              onClick={() => setUpdateType(type.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected 
                        ? "bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] shadow-lg shadow-indigo-500/25" 
                        : "bg-muted"
                    }`}>
                      <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <CardTitle className="text-base">{type.title}</CardTitle>
                      <CardDescription className="text-sm">{type.description}</CardDescription>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle className="w-5 h-5 text-indigo-600" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground mb-2">Configuration fields:</p>
                  <div className="space-y-1">
                    {type.fields.map((field, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-green-600" />
                        <span className="text-xs text-muted-foreground">{field.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Compatibility Check */}
      {updateType && (
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Device Compatibility</CardTitle>
            <CardDescription>Checking selected devices for update compatibility</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedDevices.map(deviceId => {
                const device = devices.find(d => d.id === deviceId);
                if (!device) return null;
                
                const isCompatible = Math.random() > 0.1; // Simulate compatibility check
                
                return (
                  <div key={deviceId} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-muted rounded-md flex items-center justify-center">
                        {React.createElement(getDeviceIcon(device.type), { className: "w-3 h-3 text-muted-foreground" })}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{device.name}</div>
                        <div className="text-xs text-muted-foreground">{device.model}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isCompatible ? (
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Compatible
                        </Badge>
                      ) : (
                        <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 text-xs">
                          <X className="w-3 h-3 mr-1" />
                          Incompatible
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderStep3 = () => {
    const selectedUpdateType = updateTypes.find(t => t.id === updateType);
    if (!selectedUpdateType) return null;

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Configure Update</h2>
            <p className="text-sm text-muted-foreground">Set parameters for {selectedUpdateType.title.toLowerCase()}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{selectedUpdateType.title}</Badge>
            <Badge variant="outline" className="text-indigo-700 bg-transparent dark:bg-indigo-950/20">
              {selectedDevices.length} device{selectedDevices.length !== 1 ? 's' : ''}
            </Badge>
          </div>
        </div>

        {/* Update Configuration */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {React.createElement(selectedUpdateType.icon, { className: "w-4 h-4" })}
              {selectedUpdateType.title} Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedUpdateType.fields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id} className="text-sm font-medium">
                    {field.label}
                  </Label>
                  
                  {field.type === "text" && (
                    <Input id={field.id} placeholder={`Enter ${field.label.toLowerCase()}`} />
                  )}
                  
                  {field.type === "select" && (
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((option) => (
                          <SelectItem key={option} value={option.toLowerCase().replace(/\s+/g, '-')}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                  
                  {field.type === "switch" && (
                    <div className="flex items-center space-x-2">
                      <Switch id={field.id} />
                      <span className="text-sm text-muted-foreground">Enable {field.label.toLowerCase()}</span>
                    </div>
                  )}
                  
                  {field.type === "date" && (
                    <Input id={field.id} type="date" />
                  )}
                  
                  {field.type === "datetime" && (
                    <Input id={field.id} type="datetime-local" />
                  )}
                  
                  {field.type === "textarea" && (
                    <Textarea id={field.id} placeholder={`Enter ${field.label.toLowerCase()}`} />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preview & Summary */}
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Update Preview</CardTitle>
            <CardDescription>Review the changes that will be applied</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <div className="font-semibold text-lg text-foreground">{selectedDevices.length}</div>
                  <div className="text-muted-foreground">Devices to Update</div>
                </div>
                <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                  <div className="font-semibold text-lg text-blue-600">~5 min</div>
                  <div className="text-muted-foreground">Estimated Time</div>
                </div>
                <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                  <div className="font-semibold text-lg text-green-600">95%</div>
                  <div className="text-muted-foreground">Success Rate</div>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h4 className="font-medium text-sm mb-2">Affected Devices:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedDevices.slice(0, 6).map(deviceId => {
                    const device = devices.find(d => d.id === deviceId);
                    if (!device) return null;
                    
                    return (
                      <div key={deviceId} className="flex items-center gap-2 text-sm">
                        <div className="w-4 h-4 bg-muted rounded flex items-center justify-center">
                          {React.createElement(getDeviceIcon(device.type), { className: "w-2 h-2 text-muted-foreground" })}
                        </div>
                        <span className="text-muted-foreground">{device.name}</span>
                      </div>
                    );
                  })}
                  {selectedDevices.length > 6 && (
                    <div className="text-sm text-muted-foreground">
                      +{selectedDevices.length - 6} more devices
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Processing Progress */}
        {isProcessing && (
          <Card className="border border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Processing Bulk Update
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Progress value={processingProgress} className="h-3" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {processingProgress < 30 ? "Preparing devices..." :
                     processingProgress < 60 ? "Applying updates..." :
                     processingProgress < 90 ? "Verifying changes..." : "Finalizing..."}
                  </span>
                  <span className="font-medium">{processingProgress}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Important Notes */}
        <Card className="border border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900 mb-2">Important Notes</h4>
                <ul className="text-sm text-yellow-800 dark:text-yellow-400 space-y-1">
                  <li>• Updates will be applied to all selected devices simultaneously</li>
                  <li>• Devices may be temporarily unavailable during the update process</li>
                  <li>• Failed updates can be retried individually from the results screen</li>
                  <li>• All changes will be logged in the audit trail</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderStep4 = () => (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Bulk Update Complete!</h2>
          <p className="text-sm text-muted-foreground">Update operation has finished processing</p>
        </div>
      </div>

      {/* Results Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{updateResults.length}</div>
            <div className="text-sm text-muted-foreground">Total Processed</div>
          </CardContent>
        </Card>
        <Card className="border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {updateResults.filter(r => r.status === "success").length}
            </div>
            <div className="text-sm text-muted-foreground">Successful</div>
          </CardContent>
        </Card>
        <Card className="border border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {updateResults.filter(r => r.status === "failed").length}
            </div>
            <div className="text-sm text-muted-foreground">Failed</div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Results */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Update Results</CardTitle>
          <CardDescription>Detailed status for each device</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Device</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {updateResults.map((result) => {
                  const device = result.device;
                  if (!device) return null;
                  
                  const DeviceIcon = getDeviceIcon(device.type);
                  
                  return (
                    <TableRow key={result.deviceId}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                            <DeviceIcon className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{device.name}</div>
                            <div className="text-xs text-muted-foreground">{device.serial}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-xs ${
                          result.status === "success" 
                            ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" 
                            : "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"
                        }`}>
                          {result.status === "success" ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <X className="w-3 h-3 mr-1" />
                          )}
                          {result.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{result.message}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {result.status === "failed" && (
                            <Button variant="outline" size="sm">
                              <RefreshCw className="w-3 h-3 mr-1" />
                              Retry
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            <Eye className="w-3 h-3 mr-1" />
                            Details
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Export Results */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Export Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Export to CSV
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <RefreshCw className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Bulk Update Devices</h1>
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 ? "Select Devices" : 
               currentStep === 2 ? "Choose Update Type" :
               currentStep === 3 ? "Configure & Apply" : "Update Results"}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`w-2 h-2 rounded-full ${
                    step === currentStep
                      ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF]"
                      : step < currentStep
                      ? "bg-transparent dark:bg-green-950/200"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of 4
            </span>
          </div>
          <div className="flex items-center gap-2">
            {currentStep > 1 && currentStep < 4 && (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={isProcessing}
              >
                Previous
              </Button>
            )}
            {currentStep === 1 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={() => setCurrentStep(2)}
                disabled={selectedDevices.length === 0}
              >
                Next
              </Button>
            )}
            {currentStep === 2 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={() => setCurrentStep(3)}
                disabled={!updateType}
              >
                Configure
              </Button>
            )}
            {currentStep === 3 && !isProcessing && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={handleBulkUpdate}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Apply Updates
              </Button>
            )}
            {currentStep === 4 && (
              <Button
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={onClose}
              >
                Done
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
