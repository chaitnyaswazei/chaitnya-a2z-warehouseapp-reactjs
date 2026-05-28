import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { ScrollArea } from "../../ui/scroll-area";
import { Progress } from "../../ui/progress";
import { 
  ArrowLeft,
  Wrench,
  Calendar,
  User,
  Timer,
  DollarSign,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  Camera,
  Package,
  Settings,
  Edit,
  Download,
  Share,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Star,
  ThumbsUp,
  ThumbsDown,
  Flag,
  PlayCircle,
  PauseCircle,
  StopCircle,
  RefreshCw,
  TrendingUp,
  BarChart3,
  Activity,
  Truck
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";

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

interface MaintenanceRecordDetailsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  maintenanceRecord: MaintenanceRecord;
}

interface WorkItem {
  id: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  technician: string;
  timeSpent: number;
  notes?: string;
}

interface Part {
  id: string;
  name: string;
  partNumber: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
  supplier: string;
  warrantyPeriod?: string;
}

interface StatusUpdate {
  id: string;
  timestamp: string;
  status: string;
  updatedBy: string;
  notes?: string;
  attachments?: string[];
}

const mockWorkItems: WorkItem[] = [
  {
    id: "work-1",
    description: "Drain old engine oil",
    status: "completed",
    technician: "John Smith",
    timeSpent: 0.5,
    notes: "Oil was dirty but within normal parameters"
  },
  {
    id: "work-2", 
    description: "Replace oil filter",
    status: "completed",
    technician: "John Smith",
    timeSpent: 0.3,
    notes: "Old filter was clogged with debris"
  },
  {
    id: "work-3",
    description: "Add new engine oil",
    status: "completed",
    technician: "John Smith", 
    timeSpent: 0.4,
    notes: "Used 5W-30 synthetic oil as specified"
  },
  {
    id: "work-4",
    description: "Check for leaks and test",
    status: "completed",
    technician: "John Smith",
    timeSpent: 0.3,
    notes: "No leaks detected, engine running smoothly"
  }
];

const mockParts: Part[] = [
  {
    id: "part-1",
    name: "Engine Oil Filter",
    partNumber: "OF-2847",
    quantity: 1,
    unitCost: 12.99,
    totalCost: 12.99,
    supplier: "AutoParts Plus",
    warrantyPeriod: "12 months"
  },
  {
    id: "part-2",
    name: "5W-30 Synthetic Engine Oil",
    partNumber: "EO-5W30-5L",
    quantity: 5,
    unitCost: 8.99,
    totalCost: 44.95,
    supplier: "Mobil1 Direct",
    warrantyPeriod: "N/A"
  },
  {
    id: "part-3",
    name: "Drain Plug Gasket",
    partNumber: "DPG-001",
    quantity: 1,
    unitCost: 2.49,
    totalCost: 2.49,
    supplier: "AutoParts Plus",
    warrantyPeriod: "6 months"
  }
];

const mockStatusUpdates: StatusUpdate[] = [
  {
    id: "update-1",
    timestamp: "2024-01-10T09:00:00Z",
    status: "scheduled",
    updatedBy: "System",
    notes: "Maintenance scheduled and technician assigned"
  },
  {
    id: "update-2",
    timestamp: "2024-01-10T09:15:00Z", 
    status: "in-progress",
    updatedBy: "John Smith",
    notes: "Started maintenance work - vehicle inspected and ready"
  },
  {
    id: "update-3",
    timestamp: "2024-01-10T10:00:00Z",
    status: "in-progress", 
    updatedBy: "John Smith",
    notes: "Oil change in progress - old oil drained"
  },
  {
    id: "update-4",
    timestamp: "2024-01-10T10:30:00Z",
    status: "completed",
    updatedBy: "John Smith",
    notes: "Maintenance completed successfully - vehicle ready for service"
  }
];

export function MaintenanceRecordDetailsFlow({ 
  onBack, 
  onClose, 
  currentRole, 
  maintenanceRecord 
}: MaintenanceRecordDetailsFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [workItems] = useState<WorkItem[]>(mockWorkItems);
  const [parts] = useState<Part[]>(mockParts);
  const [statusUpdates] = useState<StatusUpdate[]>(mockStatusUpdates);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'in-progress': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'pending': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'cancelled': return 'bg-muted text-foreground';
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'emergency': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'scheduled': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'preventive': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const calculateProgress = () => {
    if (maintenanceRecord.status === 'completed') return 100;
    if (maintenanceRecord.status === 'in-progress') return 65;
    if (maintenanceRecord.status === 'pending') return 0;
    return 0;
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Main Details Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-blue-600" />
            Maintenance Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              <p className="text-foreground">{maintenanceRecord.description}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Category</label>
              <p className="capitalize text-foreground">{maintenanceRecord.category}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Type</label>
              <Badge className={getTypeColor(maintenanceRecord.type)}>
                {maintenanceRecord.type.toUpperCase()}
              </Badge>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Priority</label>
              <Badge className={getPriorityColor(maintenanceRecord.priority)}>
                {maintenanceRecord.priority.toUpperCase()}
              </Badge>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Scheduled Date</label>
                <div className="flex items-center gap-2 text-foreground">
                  <Calendar className="w-4 h-4" />
                  {new Date(maintenanceRecord.scheduledDate).toLocaleDateString()}
                </div>
              </div>
              {maintenanceRecord.completedDate && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Completed Date</label>
                  <div className="flex items-center gap-2 text-foreground">
                    <CheckCircle className="w-4 h-4" />
                    {new Date(maintenanceRecord.completedDate).toLocaleDateString()}
                  </div>
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-muted-foreground">Technician</label>
                <div className="flex items-center gap-2 text-foreground">
                  <User className="w-4 h-4" />
                  {maintenanceRecord.technician || 'Unassigned'}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress & Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            Progress & Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <Badge className={getStatusColor(maintenanceRecord.status)}>
                {maintenanceRecord.status.replace('-', ' ').toUpperCase()}
              </Badge>
            </div>
            <Progress value={calculateProgress()} className="h-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <Timer className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <div className="text-sm font-medium text-muted-foreground">Estimated Time</div>
              <div className="text-lg font-semibold text-blue-600">{maintenanceRecord.estimatedTime}h</div>
            </div>
            {maintenanceRecord.actualTime && (
              <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                <Clock className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-sm font-medium text-muted-foreground">Actual Time</div>
                <div className="text-lg font-semibold text-green-600">{maintenanceRecord.actualTime}h</div>
              </div>
            )}
            {maintenanceRecord.cost && (
              <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-sm font-medium text-muted-foreground">Total Cost</div>
                <div className="text-lg font-semibold text-purple-600">${maintenanceRecord.cost}</div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      {maintenanceRecord.notes && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground bg-muted p-3 rounded">{maintenanceRecord.notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderWorkPerformed = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Work Items</h3>
        <Badge variant="outline">
          {workItems.filter(w => w.status === 'completed').length} of {workItems.length} completed
        </Badge>
      </div>

      <AsyncDataContainer
        isLoading={isLoading}
      >
        <>
          {workItems.map((item: any) => (
        <Card key={item.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  item.status === 'completed' ? 'bg-transparent dark:bg-green-950/30' : 
                  item.status === 'in-progress' ? 'bg-transparent dark:bg-blue-950/30' : 'bg-muted'
                }`}>
                  {item.status === 'completed' ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : item.status === 'in-progress' ? (
                    <Clock className="w-4 h-4 text-blue-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{item.description}</h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{item.technician}</span>
                    <span>{item.timeSpent}h</span>
                  </div>
                </div>
              </div>
              <Badge className={getStatusColor(item.status)}>
                {item.status.toUpperCase()}
              </Badge>
            </div>
            {item.notes && (
              <div className="ml-11 p-2 bg-muted rounded text-sm text-muted-foreground">
                {item.notes}
              </div>
            )}
          </CardContent>
        </Card>
          ))}
        </>
      </AsyncDataContainer>
    </div>
  );

  const renderPartsUsed = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Parts & Materials</h3>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Total Cost</div>
          <div className="font-semibold">${parts.reduce((sum, part) => sum + part.totalCost, 0).toFixed(2)}</div>
        </div>
      </div>

      {parts.map((part) => (
        <Card key={part.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{part.name}</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>Part #: {part.partNumber}</div>
                    <div>Supplier: {part.supplier}</div>
                    {part.warrantyPeriod && part.warrantyPeriod !== 'N/A' && (
                      <div>Warranty: {part.warrantyPeriod}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Qty: {part.quantity}</div>
                <div className="text-sm text-muted-foreground">${part.unitCost} each</div>
                <div className="font-semibold">${part.totalCost.toFixed(2)}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderTimeline = () => (
    <div className="space-y-4">
      <h3 className="font-semibold">Status Timeline</h3>
      
      <div className="relative">
        {statusUpdates.map((update, index) => (
          <div key={update.id} className="flex items-start gap-4 pb-6">
            {/* Timeline line */}
            {index < statusUpdates.length - 1 && (
              <div className="absolute left-4 top-8 w-0.5 h-16 bg-gray-200" />
            )}
            
            {/* Status icon */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
              update.status === 'completed' ? 'bg-transparent dark:bg-green-950/30' :
              update.status === 'in-progress' ? 'bg-transparent dark:bg-blue-950/30' :
              'bg-muted'
            }`}>
              {update.status === 'completed' ? (
                <CheckCircle className="w-4 h-4 text-green-600" />
              ) : update.status === 'in-progress' ? (
                <Clock className="w-4 h-4 text-blue-600" />
              ) : (
                <Calendar className="w-4 h-4 text-muted-foreground" />
              )}
            </div>

            {/* Update content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge className={getStatusColor(update.status)}>
                  {update.status.replace('-', ' ').toUpperCase()}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {new Date(update.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="text-sm text-muted-foreground mb-1">Updated by: {update.updatedBy}</div>
              {update.notes && (
                <p className="text-sm text-muted-foreground bg-muted p-2 rounded">{update.notes}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Documents & Photos</h3>
        <Button variant="outline" size="sm">
          <Camera className="w-4 h-4 mr-2" />
          Add Photo
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Work Order */}
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Work Order</h4>
                <p className="text-sm text-muted-foreground">Maintenance_WO_{maintenanceRecord.id}.pdf</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Before Photos */}
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Before Photos</h4>
                <p className="text-sm text-muted-foreground">3 photos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* After Photos */}
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">After Photos</h4>
                <p className="text-sm text-muted-foreground">2 photos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Receipt */}
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Parts Receipt</h4>
                <p className="text-sm text-muted-foreground">Receipt_${maintenanceRecord.cost || 0}.pdf</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="font-semibold text-foreground">Maintenance Record Details</h2>
              <p className="text-sm text-muted-foreground">
                Record ID: {maintenanceRecord.id}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share className="w-4 h-4 mr-1" />
              Share
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 pt-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="work">Work Done</TabsTrigger>
              <TabsTrigger value="parts">Parts Used</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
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

            <TabsContent value="work" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderWorkPerformed()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="parts" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderPartsUsed()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="timeline" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderTimeline()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="documents" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderDocuments()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
