import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { Alert, AlertDescription } from "../../ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import { Progress } from "../../ui/progress";
import { 
  Wrench, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar,
  User,
  MapPin,
  ArrowLeft,
  Settings,
  Activity,
  Zap,
  Fuel,
  Battery,
  Thermometer,
  Gauge,
  Truck,
  FileText,
  Camera,
  Upload,
  Download,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Star,
  ThumbsUp,
  ThumbsDown,
  Flag,
  Bell,
  Phone,
  Mail,
  MessageSquare,
  Navigation,
  Route,
  Timer,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Info,
  PlayCircle,
  PauseCircle,
  StopCircle,
  RefreshCw,
  Eye,
  Copy,
  Share,
  Package
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";
import { MaintenanceRecordDetailsFlow } from "./MaintenanceRecordDetailsFlow";

interface VehicleMaintenanceFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  vehicleId?: string;
  vehicleData?: {
    id: string;
    type: string;
    driver: string;
    status: string;
    location: string;
    fuelLevel: number;
    batteryLevel: number;
    mileage: number;
    lastMaintenance: string;
    nextMaintenance: string;
    temperature: number;
  };
}

interface MaintenanceRecord {
  id: string;
  type: 'scheduled' | 'emergency' | 'preventive';
  category: 'engine' | 'brakes' | 'tires' | 'electrical' | 'body' | 'general';
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'low' | 'medium' | 'high';
  scheduledDate: string;
  completedDate?: string;
  technician?: string;
  cost?: number;
  notes?: string;
  attachments?: string[];
  estimatedTime: number;
  actualTime?: number;
}

interface MaintenanceIssue {
  id: string;
  title: string;
  description: string;
  severity: 'minor' | 'moderate' | 'major' | 'critical';
  category: 'engine' | 'brakes' | 'tires' | 'electrical' | 'body' | 'general';
  reportedBy: string;
  reportedDate: string;
  status: 'open' | 'assigned' | 'in-progress' | 'resolved' | 'closed';
  assignedTo?: string;
  estimatedCost?: number;
  images?: string[];
}

interface MaintenanceSchedule {
  id: string;
  itemName: string;
  description: string;
  frequency: number; // in days
  lastPerformed: string;
  nextDue: string;
  status: 'due' | 'overdue' | 'upcoming' | 'completed';
  category: string;
  estimatedCost: number;
  estimatedTime: number; // in hours
}

const mockMaintenanceRecords: MaintenanceRecord[] = [
  {
    id: "maint-1",
    type: "scheduled",
    category: "engine",
    description: "Engine oil change and filter replacement",
    status: "completed",
    priority: "medium",
    scheduledDate: "2024-01-10T09:00:00Z",
    completedDate: "2024-01-10T10:30:00Z",
    technician: "John Smith",
    cost: 120,
    notes: "Oil quality was good. No leaks detected.",
    estimatedTime: 2,
    actualTime: 1.5
  },
  {
    id: "maint-2",
    type: "emergency",
    category: "brakes",
    description: "Brake pad replacement - front wheels",
    status: "in-progress",
    priority: "high",
    scheduledDate: "2024-01-15T14:00:00Z",
    technician: "Mike Johnson",
    cost: 280,
    estimatedTime: 3,
    notes: "Brake pads worn down to 20%. Immediate replacement required."
  },
  {
    id: "maint-3",
    type: "preventive",
    category: "electrical",
    description: "Battery health inspection and cleaning",
    status: "pending",
    priority: "low",
    scheduledDate: "2024-01-20T08:00:00Z",
    estimatedTime: 1
  }
];

const mockMaintenanceIssues: MaintenanceIssue[] = [
  {
    id: "issue-1",
    title: "Strange noise from engine",
    description: "Unusual grinding noise when accelerating, especially noticeable during startup.",
    severity: "moderate",
    category: "engine",
    reportedBy: "Mike Johnson (Driver)",
    reportedDate: "2024-01-14T08:30:00Z",
    status: "assigned",
    assignedTo: "Sarah Wilson",
    estimatedCost: 350
  },
  {
    id: "issue-2",
    title: "Dashboard warning light",
    description: "Engine check light intermittently appears on dashboard.",
    severity: "major",
    category: "electrical",
    reportedBy: "System Alert",
    reportedDate: "2024-01-13T15:45:00Z",
    status: "in-progress",
    assignedTo: "Tom Davis",
    estimatedCost: 200
  }
];

const mockMaintenanceSchedule: MaintenanceSchedule[] = [
  {
    id: "sched-1",
    itemName: "Oil Change",
    description: "Engine oil and filter replacement",
    frequency: 90,
    lastPerformed: "2024-01-10",
    nextDue: "2024-04-10",
    status: "upcoming",
    category: "Engine",
    estimatedCost: 120,
    estimatedTime: 2
  },
  {
    id: "sched-2",
    itemName: "Tire Rotation",
    description: "Rotate tires and check pressure",
    frequency: 180,
    lastPerformed: "2023-12-15",
    nextDue: "2024-01-25",
    status: "due",
    category: "Tires",
    estimatedCost: 80,
    estimatedTime: 1
  },
  {
    id: "sched-3",
    itemName: "Brake Inspection",
    description: "Comprehensive brake system check",
    frequency: 180,
    lastPerformed: "2023-11-20",
    nextDue: "2024-01-18",
    status: "overdue",
    category: "Brakes",
    estimatedCost: 150,
    estimatedTime: 2
  }
];

export function VehicleMaintenanceFlow({ onBack, onClose, currentRole, vehicleId, vehicleData }: VehicleMaintenanceFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [maintenanceRecords] = useState<MaintenanceRecord[]>(mockMaintenanceRecords);
  const [maintenanceIssues] = useState<MaintenanceIssue[]>(mockMaintenanceIssues);
  const [maintenanceSchedule] = useState<MaintenanceSchedule[]>(mockMaintenanceSchedule);
  const [showNewMaintenanceDialog, setShowNewMaintenanceDialog] = useState(false);
  const [showIssueDialog, setShowIssueDialog] = useState(false);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<MaintenanceRecord | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<MaintenanceIssue | null>(null);
  const [showMaintenanceDetailsDialog, setShowMaintenanceDetailsDialog] = useState(false);
  const [selectedMaintenanceForDetails, setSelectedMaintenanceForDetails] = useState<MaintenanceRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // New maintenance form state
  const [newMaintenance, setNewMaintenance] = useState({
    type: 'scheduled',
    category: 'general',
    description: '',
    priority: 'medium',
    scheduledDate: '',
    technician: '',
    estimatedTime: 1,
    notes: ''
  });

  // New issue form state
  const [newIssue, setNewIssue] = useState({
    title: '',
    description: '',
    severity: 'moderate',
    category: 'general'
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': case 'resolved': case 'closed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'in-progress': case 'assigned': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'pending': case 'open': case 'upcoming': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'cancelled': return 'bg-muted text-foreground';
      case 'due': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'overdue': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      case 'high': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      default: return 'bg-muted text-foreground border-border';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'major': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'moderate': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'minor': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const handleCreateMaintenance = () => {
    // Implementation for creating new maintenance record
    console.log('Creating maintenance:', newMaintenance);
    setShowNewMaintenanceDialog(false);
    // Reset form
    setNewMaintenance({
      type: 'scheduled',
      category: 'general',
      description: '',
      priority: 'medium',
      scheduledDate: '',
      technician: '',
      estimatedTime: 1,
      notes: ''
    });
  };

  const handleReportIssue = () => {
    // Implementation for reporting new issue
    console.log('Reporting issue:', newIssue);
    setShowIssueDialog(false);
    // Reset form
    setNewIssue({
      title: '',
      description: '',
      severity: 'moderate',
      category: 'general'
    });
  };

  const renderOverview = () => (
    <div className="space-y-4">
      {/* Vehicle Health Summary */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            Vehicle Health Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <div className="font-semibold text-green-600">Good</div>
              <div className="text-xs text-muted-foreground">Overall Health</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-yellow-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="font-semibold text-yellow-600">{maintenanceIssues.filter(i => i.status === 'open').length}</div>
              <div className="text-xs text-muted-foreground">Open Issues</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <div className="font-semibold text-orange-600">{maintenanceSchedule.filter(s => s.status === 'due' || s.status === 'overdue').length}</div>
              <div className="text-xs text-muted-foreground">Due Maintenance</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Wrench className="w-8 h-8 text-blue-600" />
              </div>
              <div className="font-semibold text-blue-600">{maintenanceRecords.filter(r => r.status === 'in-progress').length}</div>
              <div className="text-xs text-muted-foreground">In Progress</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}


      {/* Recent Maintenance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Recent Maintenance Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
          >
            <div className="space-y-3">
              {maintenanceRecords.slice(0, 3).map((record: any) => (
                <div key={record.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                      <Wrench className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{record.description}</h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{new Date(record.scheduledDate).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{record.technician || 'Unassigned'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(record.status)}>
                      {record.status.replace('-', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderMaintenanceRecords = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Maintenance Records</h3>
        <Button onClick={() => setShowNewMaintenanceDialog(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Maintenance
        </Button>
      </div>

      {maintenanceRecords.map((record) => (
        <Card key={record.id} className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{record.description}</h4>
                    <Badge className={getPriorityColor(record.priority)}>
                      {record.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Scheduled: {new Date(record.scheduledDate).toLocaleDateString()}
                      </span>
                      {record.completedDate && (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Completed: {new Date(record.completedDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {record.technician || 'Unassigned'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Timer className="w-3 h-3" />
                        {record.estimatedTime}h estimated
                      </span>
                      {record.cost && (
                        <span className="flex items-center gap-1">
                          <span>$</span>
                          ${record.cost}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <Badge className={getStatusColor(record.status)}>
                  {record.status.replace('-', ' ').toUpperCase()}
                </Badge>

              </div>
            </div>
            {record.notes && (
              <div className="mt-3 p-2 bg-muted rounded text-sm text-muted-foreground">
                <strong>Notes:</strong> {record.notes}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderIssuesTracking = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Maintenance Issues</h3>
        <Button onClick={() => setShowIssueDialog(true)}>
          <Flag className="w-4 h-4 mr-2" />
          Report Issue
        </Button>
      </div>

      {maintenanceIssues.map((issue) => (
        <Card key={issue.id} className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{issue.title}</h4>
                    <Badge className={getSeverityColor(issue.severity)}>
                      {issue.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div className="flex items-center gap-4">
                      <span>Reported by: {issue.reportedBy}</span>
                      <span>Date: {new Date(issue.reportedDate).toLocaleDateString()}</span>
                    </div>
                    {issue.assignedTo && (
                      <div>Assigned to: {issue.assignedTo}</div>
                    )}
                    {issue.estimatedCost && (
                      <div>Estimated cost: ${issue.estimatedCost}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <Badge className={getStatusColor(issue.status)}>
                  {issue.status.replace('-', ' ').toUpperCase()}
                </Badge>

              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderMaintenanceSchedule = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Maintenance Schedule</h3>
        <Button onClick={() => setShowScheduleDialog(true)}>
          <Calendar className="w-4 h-4 mr-2" />
          Add Schedule
        </Button>
      </div>

      {maintenanceSchedule.map((item) => (
        <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{item.itemName}</h4>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div className="flex items-center gap-4">
                      <span>Last: {new Date(item.lastPerformed).toLocaleDateString()}</span>
                      <span>Next: {new Date(item.nextDue).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span>Frequency: Every {item.frequency} days</span>
                      <span>Est. Cost: ${item.estimatedCost}</span>
                      <span>Est. Time: {item.estimatedTime}h</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex gap-1">
                  <Button variant="outline" size="sm">
                    <Eye className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="font-semibold text-foreground">Vehicle Maintenance</h2>
              <p className="text-sm text-muted-foreground">
                Maintenance management for {vehicleData?.id || vehicleId}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-1" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
          </div>
        </div>
        
        {vehicleData && (
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Truck className="w-3 h-3" />
              <span>{vehicleData.type}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="w-3 h-3" />
              <span>{vehicleData.driver}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Gauge className="w-3 h-3" />
              <span>{vehicleData.mileage.toLocaleString()} miles</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="records">Records</TabsTrigger>
              <TabsTrigger value="issues">Issues</TabsTrigger>
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="overview" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderOverview()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="records" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderMaintenanceRecords()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="issues" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderIssuesTracking()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="schedule" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderMaintenanceSchedule()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* New Maintenance Dialog */}
      <Dialog open={showNewMaintenanceDialog} onOpenChange={setShowNewMaintenanceDialog}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Schedule New Maintenance</DialogTitle>
            <DialogDescription>
              Create a new maintenance record for the vehicle
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Type</Label>
              <Select value={newMaintenance.type} onValueChange={(value) => setNewMaintenance(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="preventive">Preventive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Category</Label>
              <Select value={newMaintenance.category} onValueChange={(value) => setNewMaintenance(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engine">Engine</SelectItem>
                  <SelectItem value="brakes">Brakes</SelectItem>
                  <SelectItem value="tires">Tires</SelectItem>
                  <SelectItem value="electrical">Electrical</SelectItem>
                  <SelectItem value="body">Body</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea 
                value={newMaintenance.description}
                onChange={(e) => setNewMaintenance(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the maintenance work needed..."
              />
            </div>

            <div>
              <Label>Priority</Label>
              <Select value={newMaintenance.priority} onValueChange={(value) => setNewMaintenance(prev => ({ ...prev, priority: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Scheduled Date</Label>
              <Input 
                type="datetime-local"
                value={newMaintenance.scheduledDate}
                onChange={(e) => setNewMaintenance(prev => ({ ...prev, scheduledDate: e.target.value }))}
              />
            </div>

            <div>
              <Label>Technician</Label>
              <Input 
                value={newMaintenance.technician}
                onChange={(e) => setNewMaintenance(prev => ({ ...prev, technician: e.target.value }))}
                placeholder="Assign technician..."
              />
            </div>

            <div>
              <Label>Estimated Time (hours)</Label>
              <Input 
                type="number"
                value={newMaintenance.estimatedTime}
                onChange={(e) => setNewMaintenance(prev => ({ ...prev, estimatedTime: parseInt(e.target.value) }))}
                min="1"
              />
            </div>

            <div>
              <Label>Notes</Label>
              <Textarea 
                value={newMaintenance.notes}
                onChange={(e) => setNewMaintenance(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional notes..."
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleCreateMaintenance} className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Schedule Maintenance
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowNewMaintenanceDialog(false)}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Report Issue Dialog */}
      <Dialog open={showIssueDialog} onOpenChange={setShowIssueDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Report Maintenance Issue</DialogTitle>
            <DialogDescription>
              Report a new maintenance issue for the vehicle
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Issue Title</Label>
              <Input 
                value={newIssue.title}
                onChange={(e) => setNewIssue(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Brief description of the issue..."
              />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea 
                value={newIssue.description}
                onChange={(e) => setNewIssue(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Detailed description of the issue..."
              />
            </div>

            <div>
              <Label>Severity</Label>
              <Select value={newIssue.severity} onValueChange={(value) => setNewIssue(prev => ({ ...prev, severity: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="minor">Minor</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="major">Major</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Category</Label>
              <Select value={newIssue.category} onValueChange={(value) => setNewIssue(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engine">Engine</SelectItem>
                  <SelectItem value="brakes">Brakes</SelectItem>
                  <SelectItem value="tires">Tires</SelectItem>
                  <SelectItem value="electrical">Electrical</SelectItem>
                  <SelectItem value="body">Body</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleReportIssue} className="flex-1">
                <Flag className="w-4 h-4 mr-2" />
                Report Issue
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowIssueDialog(false)}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Maintenance Record Details Dialog */}
      <Dialog open={showMaintenanceDetailsDialog} onOpenChange={setShowMaintenanceDetailsDialog}>
        <DialogContent className="max-w-[95vw] w-[95vw] h-[90vh] max-h-[900px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">
            Maintenance Record Details
          </DialogTitle>
          <DialogDescription className="sr-only">
            View detailed information about the selected maintenance record including work performed, parts used, timeline, and documentation.
          </DialogDescription>
          {selectedMaintenanceForDetails && (
            <MaintenanceRecordDetailsFlow
              onBack={() => setShowMaintenanceDetailsDialog(false)}
              onClose={() => setShowMaintenanceDetailsDialog(false)}
              currentRole={currentRole}
              maintenanceRecord={selectedMaintenanceForDetails}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
