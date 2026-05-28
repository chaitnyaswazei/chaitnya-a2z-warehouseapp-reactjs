import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  UserCheck,
  ArrowLeft,
  Users,
  Monitor,
  Printer,
  Scan,
  CreditCard,
  Search,
  Filter,
  Plus,
  Minus,
  Send,
  Clock,
  MapPin,
  Building2,
  Target,
  BarChart3,
  Activity,
  CheckCircle,
  AlertTriangle,
  XCircle,
  User,
  Settings,
  Eye,
  Edit,
  Trash2,
  Calendar,
  Bell,
  FileText,
  Download,
  RefreshCw,
  ArrowRight,
  Zap,
  TrendingUp,
  PieChart,
  Shuffle,
  Save,
  History,
  Star,
  Award,
  Shield
} from "lucide-react";
import { UserRole } from "../../../App";

interface AssignDevicesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface Technician {
  id: string;
  name: string;
  email: string;
  role: string;
  skills: string[];
  availability: "available" | "busy" | "offline";
  location: string;
  currentDevices: number;
  maxDevices: number;
  performance: {
    rating: number;
    completionRate: number;
    responseTime: number;
  };
  certifications: string[];
  shift: string;
  workload: number;
  lastActive: string;
}

interface DeviceAssignment {
  deviceId: string;
  deviceName: string;
  deviceType: string;
  currentTech?: string;
  newTech?: string;
  location: string;
  priority: "low" | "medium" | "high";
  estimatedTime: number;
  assignedAt?: string;
  status: "pending" | "assigned" | "in-progress" | "completed";
}

export function AssignDevicesFlow({ onBack, onClose, currentRole }: AssignDevicesFlowProps) {
  const [activeTab, setActiveTab] = useState("assign");
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [selectedTechnicians, setSelectedTechnicians] = useState<string[]>([]);
  const [assignmentMode, setAssignmentMode] = useState<"manual" | "auto">("manual");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCriteria, setFilterCriteria] = useState({
    availability: "all",
    location: "all",
    skills: "all"
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const technicians: Technician[] = [
    {
      id: "tech-001",
      name: "John Smith",
      email: "john.smith@company.com",
      role: "Senior Technician",
      skills: ["POS Terminals", "Scanners", "Network Setup"],
      availability: "available",
      location: "Zone A",
      currentDevices: 3,
      maxDevices: 8,
      performance: {
        rating: 4.8,
        completionRate: 96,
        responseTime: 15
      },
      certifications: ["POS Certified", "Network+"],
      shift: "Day Shift (8AM-4PM)",
      workload: 65,
      lastActive: "5 minutes ago"
    },
    {
      id: "tech-002",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      role: "Hardware Specialist",
      skills: ["Printers", "Payment Devices", "Troubleshooting"],
      availability: "busy",
      location: "Zone B",
      currentDevices: 6,
      maxDevices: 8,
      performance: {
        rating: 4.6,
        completionRate: 94,
        responseTime: 18
      },
      certifications: ["Hardware Expert", "Payment Systems"],
      shift: "Day Shift (8AM-4PM)",
      workload: 85,
      lastActive: "2 minutes ago"
    },
    {
      id: "tech-003",
      name: "Mike Chen",
      email: "mike.chen@company.com",
      role: "Field Technician",
      skills: ["Mobile Devices", "Installation", "Maintenance"],
      availability: "available",
      location: "Zone C",
      currentDevices: 2,
      maxDevices: 6,
      performance: {
        rating: 4.4,
        completionRate: 89,
        responseTime: 22
      },
      certifications: ["Mobile Tech", "Installation Certified"],
      shift: "Evening Shift (4PM-12AM)",
      workload: 45,
      lastActive: "1 hour ago"
    },
    {
      id: "tech-004",
      name: "Lisa Wang",
      email: "lisa.wang@company.com",
      role: "Support Specialist",
      skills: ["Software", "Training", "Documentation"],
      availability: "available",
      location: "Zone D",
      currentDevices: 4,
      maxDevices: 10,
      performance: {
        rating: 4.7,
        completionRate: 97,
        responseTime: 12
      },
      certifications: ["Software Specialist", "Training Certified"],
      shift: "Day Shift (8AM-4PM)",
      workload: 55,
      lastActive: "10 minutes ago"
    },
    {
      id: "tech-005",
      name: "David Brown",
      email: "david.brown@company.com",
      role: "Junior Technician",
      skills: ["Basic Maintenance", "Data Entry", "Setup"],
      availability: "offline",
      location: "Zone A",
      currentDevices: 1,
      maxDevices: 5,
      performance: {
        rating: 4.2,
        completionRate: 87,
        responseTime: 28
      },
      certifications: ["Basic Hardware"],
      shift: "Night Shift (12AM-8AM)",
      workload: 25,
      lastActive: "3 hours ago"
    }
  ];

  const mockDevices = [
    {
      id: "DEV-001",
      name: "POS Terminal Alpha",
      type: "terminal",
      location: "Zone A",
      currentTech: "John Smith",
      status: "assigned",
      priority: "medium" as const,
      estimatedTime: 45,
      description: "Regular maintenance check required"
    },
    {
      id: "DEV-002",
      name: "Receipt Printer B",
      type: "printer",
      location: "Zone B",
      currentTech: undefined,
      status: "pending" as const,
      priority: "high" as const,
      estimatedTime: 30,
      description: "Paper jam issue reported"
    },
    {
      id: "DEV-003",
      name: "Barcode Scanner C",
      type: "scanner",
      location: "Zone C",
      currentTech: undefined,
      status: "pending" as const,
      priority: "high" as const,
      estimatedTime: 60,
      description: "Battery replacement needed urgently"
    },
    {
      id: "DEV-004",
      name: "Payment Terminal D",
      type: "payment",
      location: "Zone D",
      currentTech: "Lisa Wang",
      status: "in-progress" as const,
      priority: "medium" as const,
      estimatedTime: 90,
      description: "Software update and configuration"
    },
    {
      id: "DEV-005",
      name: "Mobile Scanner E",
      type: "scanner",
      location: "Zone A",
      currentTech: undefined,
      status: "pending" as const,
      priority: "low" as const,
      estimatedTime: 20,
      description: "Routine calibration check"
    }
  ];

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available": return "green";
      case "busy": return "yellow";
      case "offline": return "red";
      default: return "gray";
    }
  };

  const getAvailabilityIcon = (availability: string) => {
    switch (availability) {
      case "available": return CheckCircle;
      case "busy": return Clock;
      case "offline": return XCircle;
      default: return User;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "red";
      case "high": return "orange";
      case "medium": return "yellow";
      case "low": return "blue";
      default: return "gray";
    }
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

  const getWorkloadColor = (workload: number) => {
    if (workload >= 90) return "red";
    if (workload >= 75) return "orange";
    if (workload >= 50) return "yellow";
    return "green";
  };

  const toggleDeviceSelection = (deviceId: string) => {
    setSelectedDevices(prev =>
      prev.includes(deviceId)
        ? prev.filter(id => id !== deviceId)
        : [...prev, deviceId]
    );
  };

  const toggleTechnicianSelection = (techId: string) => {
    setSelectedTechnicians(prev =>
      prev.includes(techId)
        ? prev.filter(id => id !== techId)
        : [...prev, techId]
    );
  };

  const autoAssignDevices = () => {
    // Smart assignment algorithm would go here
    console.log("Auto-assigning devices based on workload, skills, and location");
  };

  const bulkAssign = () => {
    if (selectedDevices.length === 0 || selectedTechnicians.length === 0) return;

    // Bulk assignment logic would go here
    console.log("Assigning devices:", selectedDevices, "to technicians:", selectedTechnicians);
  };

  const filteredTechnicians = technicians.filter(tech => {
    const matchesSearch = tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tech.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesAvailability = filterCriteria.availability === "all" ||
                               tech.availability === filterCriteria.availability;

    const matchesLocation = filterCriteria.location === "all" ||
                           tech.location === filterCriteria.location;

    return matchesSearch && matchesAvailability && matchesLocation;
  });

  const unassignedDevices = mockDevices.filter(device => !device.currentTech);
  const assignedDevices = mockDevices.filter(device => device.currentTech);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Device Assignment Center</h1>
                <p className="text-sm text-muted-foreground">
                  Assign and manage device responsibilities across your team
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
              {unassignedDevices.length} unassigned
            </Badge>
            <Select value={assignmentMode} onValueChange={(value: "manual" | "auto") => setAssignmentMode(value)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manual">Manual</SelectItem>
                <SelectItem value="auto">Auto</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full max-w-lg grid-cols-4 mx-0">
              <TabsTrigger value="assign">Assign</TabsTrigger>
              <TabsTrigger value="technicians">Team</TabsTrigger>
              <TabsTrigger value="workload">Workload</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="assign" className="h-full m-0">
              <div className="h-full grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                {/* Available Devices */}
                <Card className="border border-border/60 shadow-sm h-full flex flex-col">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Monitor className="w-4 h-4" />
                        Devices Needing Assignment
                      </CardTitle>
                      <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                        {unassignedDevices.length} pending
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 overflow-hidden">
                    <ScrollArea className="h-full">
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={unassignedDevices.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="list"
                        skeletonCount={3}
                        emptyState={{
                          icon: CheckCircle,
                          title: "All Devices Assigned",
                          description: "No devices currently need assignment",
                          variant: "default" as const,
                        }}
                      >
                        <div className="space-y-3">
                          {unassignedDevices.map((device) => {
                            const DeviceIcon = getDeviceIcon(device.type);
                            const priorityColor = getPriorityColor(device.priority);
                            const isSelected = selectedDevices.includes(device.id);

                            return (
                              <Card
                                key={device.id}
                                className={`cursor-pointer transition-all border-2 ${
                                  isSelected
                                    ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                                    : 'border-border hover:border-border'
                                }`}
                                onClick={() => toggleDeviceSelection(device.id)}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                                        <DeviceIcon className="w-4 h-4 text-muted-foreground" />
                                      </div>
                                      <div>
                                        <div className="font-medium text-foreground">{device.name}</div>
                                        <div className="text-sm text-muted-foreground">{device.location}</div>
                                        <div className="text-xs text-muted-foreground">{device.description}</div>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <Badge className={`bg-${priorityColor}-100 text-${priorityColor}-800 text-xs mb-1`}>
                                        {device.priority}
                                      </Badge>
                                      <div className="text-xs text-muted-foreground">
                                        ~{device.estimatedTime}min
                                      </div>
                                    </div>
                                  </div>
                                  {isSelected && (
                                    <div className="mt-2 pt-2 border-t border-blue-200 dark:border-blue-800">
                                      <CheckCircle className="w-4 h-4 text-blue-600" />
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      </AsyncDataContainer>
                    </ScrollArea>
                  </CardContent>
                </Card>

                {/* Available Technicians */}
                <Card className="border border-border/60 shadow-sm h-full flex flex-col">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Available Technicians
                      </CardTitle>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search..."
                          className="pl-10 w-48"
                        />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 overflow-hidden">
                    <ScrollArea className="h-full">
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={filteredTechnicians.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="list"
                        skeletonCount={3}
                        emptyState={{
                          icon: User,
                          title: "No Technicians Found",
                          description: searchQuery ? "No technicians match your search" : "No technicians available",
                          variant: "default" as const,
                        }}
                      >
                        <div className="space-y-3">
                          {filteredTechnicians.map((tech) => {
                            const AvailabilityIcon = getAvailabilityIcon(tech.availability);
                            const availabilityColor = getAvailabilityColor(tech.availability);
                            const workloadColor = getWorkloadColor(tech.workload);
                            const isSelected = selectedTechnicians.includes(tech.id);

                            return (
                              <Card
                                key={tech.id}
                                className={`cursor-pointer transition-all border-2 ${
                                  isSelected
                                    ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                                    : 'border-border hover:border-border'
                                }`}
                                onClick={() => toggleTechnicianSelection(tech.id)}
                              >
                                <CardContent className="p-4">
                                  <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                                          <User className="w-5 h-5 text-muted-foreground" />
                                        </div>
                                        <div>
                                          <div className="font-medium text-foreground">{tech.name}</div>
                                          <div className="text-sm text-muted-foreground">{tech.role}</div>
                                          <div className="text-xs text-muted-foreground">{tech.location}</div>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <Badge className={`bg-${availabilityColor}-100 text-${availabilityColor}-800 text-xs mb-1`}>
                                          <AvailabilityIcon className="w-3 h-3 mr-1" />
                                          {tech.availability}
                                        </Badge>
                                        <div className="text-xs text-muted-foreground">
                                          {tech.currentDevices}/{tech.maxDevices} devices
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <Star className="w-3 h-3 text-yellow-500" />
                                        <span className="text-xs text-muted-foreground">{tech.performance.rating}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <span className="text-xs text-muted-foreground">Workload</span>
                                        <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                          <div
                                            className={`h-1.5 rounded-full bg-${workloadColor}-500`}
                                            style={{ width: `${tech.workload}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-xs text-muted-foreground">{tech.workload}%</span>
                                      </div>
                                    </div>

                                    <div className="flex flex-wrap gap-1">
                                      {tech.skills.slice(0, 2).map((skill, index) => (
                                        <Badge key={index} variant="outline" className="text-xs">
                                          {skill}
                                        </Badge>
                                      ))}
                                      {tech.skills.length > 2 && (
                                        <Badge variant="outline" className="text-xs">
                                          +{tech.skills.length - 2}
                                        </Badge>
                                      )}
                                    </div>

                                    {isSelected && (
                                      <div className="pt-2 border-t border-blue-200 dark:border-blue-800">
                                        <CheckCircle className="w-4 h-4 text-blue-600" />
                                      </div>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      </AsyncDataContainer>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>

              {/* Assignment Actions */}
              {(selectedDevices.length > 0 || selectedTechnicians.length > 0) && (
                <div className="border-t bg-card p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-sm text-muted-foreground">
                        {selectedDevices.length} device{selectedDevices.length > 1 ? 's' : ''} selected •{' '}
                        {selectedTechnicians.length} technician{selectedTechnicians.length > 1 ? 's' : ''} selected
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedDevices([]);
                          setSelectedTechnicians([]);
                        }}
                      >
                        Clear Selection
                      </Button>
                      {assignmentMode === "auto" ? (
                        <Button
                          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                          onClick={autoAssignDevices}
                        >
                          <Shuffle className="w-4 h-4 mr-2" />
                          Auto Assign
                        </Button>
                      ) : (
                        <Button
                          className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                          onClick={bulkAssign}
                          disabled={selectedDevices.length === 0 || selectedTechnicians.length === 0}
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Assign Selected
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="technicians" className="h-full m-0">
              <div className="h-full flex flex-col">
                {/* Team Controls */}
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search technicians..."
                          className="pl-10 w-64"
                        />
                      </div>
                      <Select
                        value={filterCriteria.availability}
                        onValueChange={(value) => setFilterCriteria(prev => ({...prev, availability: value}))}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="available">Available</SelectItem>
                          <SelectItem value="busy">Busy</SelectItem>
                          <SelectItem value="offline">Offline</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>

                {/* Team List */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-6">
                      <AsyncDataContainer
                        isLoading={isLoading}
                        isEmpty={filteredTechnicians.length === 0}
                        error={error ? toAppError(error) : null}
                        skeletonType="grid"
                        skeletonCount={6}
                        emptyState={{
                          icon: User,
                          title: "No Technicians Found",
                          description: searchQuery ? "No technicians match your search" : "No technicians available",
                          variant: "default" as const,
                        }}
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                          {filteredTechnicians.map((tech) => {
                            const AvailabilityIcon = getAvailabilityIcon(tech.availability);
                            const availabilityColor = getAvailabilityColor(tech.availability);
                            const workloadColor = getWorkloadColor(tech.workload);

                            return (
                              <Card key={tech.id} className="border border-border/60 shadow-sm">
                                <CardHeader className="pb-2">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                      <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                                        <User className="w-6 h-6 text-muted-foreground" />
                                      </div>
                                      <div>
                                        <div className="font-medium text-foreground">{tech.name}</div>
                                        <div className="text-sm text-muted-foreground">{tech.role}</div>
                                      </div>
                                    </div>
                                    <Badge className={`bg-${availabilityColor}-100 text-${availabilityColor}-800 text-xs`}>
                                      <AvailabilityIcon className="w-3 h-3 mr-1" />
                                      {tech.availability}
                                    </Badge>
                                  </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <div className="text-muted-foreground">Location</div>
                                      <div className="font-medium">{tech.location}</div>
                                    </div>
                                    <div>
                                      <div className="text-muted-foreground">Shift</div>
                                      <div className="font-medium text-xs">{tech.shift}</div>
                                    </div>
                                  </div>

                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                      <span className="text-muted-foreground">Devices</span>
                                      <span className="font-medium">{tech.currentDevices}/{tech.maxDevices}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                      <span className="text-muted-foreground">Workload</span>
                                      <span className="font-medium">{tech.workload}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                      <div
                                        className={`h-2 rounded-full bg-${workloadColor}-500`}
                                        style={{ width: `${tech.workload}%` }}
                                      ></div>
                                    </div>
                                  </div>

                                  <div className="space-y-2">
                                    <div className="text-sm text-muted-foreground">Performance</div>
                                    <div className="grid grid-cols-3 gap-2 text-xs">
                                      <div className="text-center">
                                        <div className="font-medium">{tech.performance.rating}</div>
                                        <div className="text-muted-foreground">Rating</div>
                                      </div>
                                      <div className="text-center">
                                        <div className="font-medium">{tech.performance.completionRate}%</div>
                                        <div className="text-muted-foreground">Complete</div>
                                      </div>
                                      <div className="text-center">
                                        <div className="font-medium">{tech.performance.responseTime}m</div>
                                        <div className="text-muted-foreground">Response</div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-2">
                                    <div className="text-sm text-muted-foreground">Skills</div>
                                    <div className="flex flex-wrap gap-1">
                                      {tech.skills.map((skill, index) => (
                                        <Badge key={index} variant="outline" className="text-xs">
                                          {skill}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2 pt-2">
                                    <Button variant="outline" size="sm" className="flex-1">
                                      <Eye className="w-4 h-4 mr-1" />
                                      View
                                    </Button>
                                    <Button size="sm" className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                                      <UserCheck className="w-4 h-4 mr-1" />
                                      Assign
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      </AsyncDataContainer>
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="workload" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Workload Overview */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card className="lg:col-span-2 border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4" />
                          Team Workload Distribution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {technicians.map((tech) => {
                            const workloadColor = getWorkloadColor(tech.workload);

                            return (
                              <div key={tech.id} className="flex items-center gap-4">
                                <div className="w-24 text-sm font-medium text-foreground">
                                  {tech.name.split(' ')[0]}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm text-muted-foreground">{tech.currentDevices} devices</span>
                                    <span className="text-sm font-medium text-foreground">{tech.workload}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                      className={`h-2 rounded-full bg-${workloadColor}-500`}
                                      style={{ width: `${tech.workload}%` }}
                                    ></div>
                                  </div>
                                </div>
                                <Badge className={`bg-${workloadColor}-100 text-${workloadColor}-800 text-xs`}>
                                  {tech.workload >= 90 ? 'Overloaded' :
                                   tech.workload >= 75 ? 'Busy' :
                                   tech.workload >= 50 ? 'Moderate' : 'Light'}
                                </Badge>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          Workload Metrics
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-foreground">
                            {Math.round(technicians.reduce((sum, tech) => sum + tech.workload, 0) / technicians.length)}%
                          </div>
                          <div className="text-sm text-muted-foreground">Average Workload</div>
                        </div>

                        <Separator />

                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Light Load</span>
                            <span className="text-sm font-medium">
                              {technicians.filter(t => t.workload < 50).length}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Moderate Load</span>
                            <span className="text-sm font-medium">
                              {technicians.filter(t => t.workload >= 50 && t.workload < 75).length}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Heavy Load</span>
                            <span className="text-sm font-medium">
                              {technicians.filter(t => t.workload >= 75).length}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Workload Balancing */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Workload Balancing Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Alert>
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription>
                          Sarah Johnson is currently at 85% capacity. Consider redistributing 2-3 devices to Mike Chen (45% capacity) for better balance.
                        </AlertDescription>
                      </Alert>

                      <div className="mt-4 space-y-3">
                        <Button variant="outline" className="w-full justify-start">
                          <Shuffle className="w-4 h-4 mr-2" />
                          Auto-balance Workload
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="w-4 h-4 mr-2" />
                          Export Workload Report
                        </Button>
                        <Button variant="outline" className="w-full justify-start">
                          <Bell className="w-4 h-4 mr-2" />
                          Set Workload Alerts
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="history" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Assignment History */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <History className="w-4 h-4" />
                        Recent Assignment History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          {
                            time: "2 hours ago",
                            action: "Device Assignment",
                            details: "Assigned POS Terminal Alpha to John Smith",
                            user: "Manager",
                            status: "completed"
                          },
                          {
                            time: "4 hours ago",
                            action: "Bulk Assignment",
                            details: "Auto-assigned 3 devices based on workload balancing",
                            user: "System",
                            status: "completed"
                          },
                          {
                            time: "1 day ago",
                            action: "Reassignment",
                            details: "Moved Scanner C from Mike Chen to Lisa Wang",
                            user: "Manager",
                            status: "completed"
                          },
                          {
                            time: "2 days ago",
                            action: "Device Assignment",
                            details: "Assigned Payment Terminal D to Sarah Johnson",
                            user: "Manager",
                            status: "completed"
                          }
                        ].map((entry, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-transparent dark:bg-green-950/200 rounded-full"></div>
                              <div>
                                <div className="font-medium text-foreground">{entry.action}</div>
                                <div className="text-sm text-muted-foreground">{entry.details}</div>
                                <div className="text-xs text-muted-foreground">{entry.time} • by {entry.user}</div>
                              </div>
                            </div>
                            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
                              {entry.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Assignment Analytics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-2">24</div>
                        <div className="text-sm text-muted-foreground">Assignments This Week</div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-2xl font-bold text-green-600 mb-2">96%</div>
                        <div className="text-sm text-muted-foreground">Assignment Success Rate</div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border/60 shadow-sm">
                      <CardContent className="p-6 text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-2">18m</div>
                        <div className="text-sm text-muted-foreground">Avg Assignment Time</div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={onClose}
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
