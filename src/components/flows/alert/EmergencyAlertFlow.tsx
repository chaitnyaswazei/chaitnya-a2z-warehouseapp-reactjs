import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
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
  AlertTriangle, 
  Phone,
  MessageSquare,
  Bell,
  Clock,
  MapPin,
  User,
  Truck,
  Activity,
  Zap,
  Shield,
  AlertCircle,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Send,
  Users,
  Calendar,
  Timer,
  Route,
  Navigation,
  Eye,
  Edit,
  Copy,
  Share,
  Download,
  Upload,
  RefreshCw,
  Search,
  Filter,
  Settings,
  Flag,
  Mail,
  Headphones,
  Radio,
  Wifi,
  WifiOff,
  Battery,
  Fuel,
  Thermometer,
  Gauge,
  Star,
  ThumbsUp,
  ThumbsDown,
  Save,
  X,
  Plus,
  Minus,
  Play,
  Pause,
  StopCircle,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Video,
  VideoOff,
  FileText,
  Image,
  Camera,
  Paperclip
} from "lucide-react";
import { UserRole } from "../../../App";

interface EmergencyAlertFlowProps {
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
    coordinates?: { lat: number; lng: number };
  };
}

interface EmergencyAlert {
  id: string;
  type: 'accident' | 'breakdown' | 'medical' | 'security' | 'weather' | 'other';
  severity: 'low' | 'low' | 'medium' | 'high';
  status: 'active' | 'acknowledged' | 'in-progress' | 'resolved' | 'false-alarm';
  title: string;
  description: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  reportedBy: string;
  reportedAt: string;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  responders: string[];
  estimatedResolutionTime?: string;
  actualResolutionTime?: string;
  priority: number;
  affectedVehicles: string[];
  notes: string[];
  attachments: string[];
  escalationLevel: number;
  lastUpdate: string;
}

interface EmergencyResponse {
  id: string;
  alertId: string;
  responderType: 'police' | 'fire' | 'medical' | 'tow' | 'security' | 'maintenance';
  responderName: string;
  contactInfo: string;
  status: 'dispatched' | 'en-route' | 'on-scene' | 'completed';
  dispatchedAt: string;
  estimatedArrival?: string;
  arrivedAt?: string;
  completedAt?: string;
  notes?: string;
}

interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  type: 'internal' | 'external';
  availability: '24/7' | 'business-hours' | 'on-call';
  priority: number;
}

const mockEmergencyAlerts: EmergencyAlert[] = [
  {
    id: "alert-1",
    type: "breakdown",
    severity: "high",
    status: "in-progress",
    title: "Vehicle Engine Failure",
    description: "Engine has overheated and vehicle is stranded on highway",
    location: "I-95 Northbound, Mile Marker 42",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    reportedBy: "Mike Johnson (Driver)",
    reportedAt: "2024-01-15T10:30:00Z",
    acknowledgedBy: "Sarah Wilson (Dispatch)",
    acknowledgedAt: "2024-01-15T10:32:00Z",
    responders: ["Tow Service", "Maintenance Team"],
    estimatedResolutionTime: "2024-01-15T12:30:00Z",
    priority: 1,
    affectedVehicles: ["VAN-101"],
    notes: [
      "Driver reports engine temperature warning light",
      "Tow truck dispatched - ETA 45 minutes",
      "Replacement vehicle being prepared"
    ],
    attachments: ["engine_temp_photo.jpg"],
    escalationLevel: 2,
    lastUpdate: "2024-01-15T11:15:00Z"
  },
  {
    id: "alert-2",
    type: "accident",
    severity: "high",
    status: "resolved",
    title: "Minor Traffic Collision",
    description: "Rear-ended at traffic light, minor damage",
    location: "Main St & 5th Ave Intersection",
    coordinates: { lat: 40.7505, lng: -73.9934 },
    reportedBy: "Alex Rodriguez (Driver)",
    reportedAt: "2024-01-14T14:20:00Z",
    acknowledgedBy: "Tom Davis (Supervisor)",
    acknowledgedAt: "2024-01-14T14:22:00Z",
    resolvedBy: "Tom Davis (Supervisor)",
    resolvedAt: "2024-01-14T16:45:00Z",
    responders: ["Police", "Insurance Agent"],
    actualResolutionTime: "2024-01-14T16:45:00Z",
    priority: 1,
    affectedVehicles: ["VAN-103"],
    notes: [
      "Police report filed",
      "Insurance claim initiated",
      "Vehicle operational, minimal damage",
      "Driver uninjured"
    ],
    attachments: ["accident_photos.jpg", "police_report.pdf"],
    escalationLevel: 3,
    lastUpdate: "2024-01-14T16:45:00Z"
  }
];

const mockEmergencyResponses: EmergencyResponse[] = [
  {
    id: "resp-1",
    alertId: "alert-1",
    responderType: "tow",
    responderName: "ABC Towing Service",
    contactInfo: "+1 (555) 123-TOWS",
    status: "en-route",
    dispatchedAt: "2024-01-15T10:35:00Z",
    estimatedArrival: "2024-01-15T11:20:00Z",
    notes: "Large tow truck dispatched, ETA 45 minutes"
  },
  {
    id: "resp-2",
    alertId: "alert-1",
    responderType: "maintenance",
    responderName: "Fleet Maintenance Team",
    contactInfo: "+1 (555) 234-MAINT",
    status: "dispatched",
    dispatchedAt: "2024-01-15T10:40:00Z",
    estimatedArrival: "2024-01-15T12:00:00Z",
    notes: "Mobile diagnostic unit dispatched"
  }
];

const mockEmergencyContacts: EmergencyContact[] = [
  {
    id: "contact-1",
    name: "Emergency Dispatch",
    role: "Primary Emergency Response",
    phone: "+1 (555) 911-EMRG",
    email: "emergency@company.com",
    type: "internal",
    availability: "24/7",
    priority: 1
  },
  {
    id: "contact-2",
    name: "Fleet Supervisor",
    role: "Fleet Operations Manager",
    phone: "+1 (555) 234-FLEET",
    email: "supervisor@company.com",
    type: "internal",
    availability: "business-hours",
    priority: 2
  },
  {
    id: "contact-3",
    name: "Police Department",
    role: "Law Enforcement",
    phone: "911",
    email: "dispatch@police.gov",
    type: "external",
    availability: "24/7",
    priority: 1
  },
  {
    id: "contact-4",
    name: "Roadside Assistance",
    role: "Emergency Towing & Recovery",
    phone: "+1 (555) 123-TOWS",
    email: "dispatch@roadsidehelp.com",
    type: "external",
    availability: "24/7",
    priority: 2
  }
];

export function EmergencyAlertFlow({ onBack, onClose, currentRole, vehicleId, vehicleData }: EmergencyAlertFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [emergencyAlerts] = useState<EmergencyAlert[]>(mockEmergencyAlerts);
  const [emergencyResponses] = useState<EmergencyResponse[]>(mockEmergencyResponses);
  const [emergencyContacts] = useState<EmergencyContact[]>(mockEmergencyContacts);
  const [showNewAlertDialog, setShowNewAlertDialog] = useState(false);
  const [showEscalateDialog, setShowEscalateDialog] = useState(false);
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<EmergencyAlert | null>(null);
  const [activeEmergencyCall, setActiveEmergencyCall] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // New alert form state
  const [newAlert, setNewAlert] = useState({
    type: 'other',
    severity: 'medium',
    title: '',
    description: '',
    location: '',
    reportedBy: 'System'
  });

  // Emergency call timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeEmergencyCall) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeEmergencyCall]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'accident': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      case 'breakdown': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800';
      case 'medical': return 'bg-transparent dark:bg-pink-950/30 text-pink-800 dark:text-pink-400 border-pink-200 dark:border-pink-800';
      case 'security': return 'bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800';
      case 'weather': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      default: return 'bg-muted text-foreground border-border';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'high': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'in-progress': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'acknowledged': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'active': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'false-alarm': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'accident': return AlertTriangle;
      case 'breakdown': return Truck;
      case 'medical': return User;
      case 'security': return Shield;
      case 'weather': return Activity;
      default: return AlertCircle;
    }
  };

  const formatCallDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCreateAlert = () => {
    console.log('Creating emergency alert:', newAlert);
    setShowNewAlertDialog(false);
    setNewAlert({
      type: 'other',
      severity: 'medium',
      title: '',
      description: '',
      location: '',
      reportedBy: 'System'
    });
  };

  const handleEscalateAlert = () => {
    console.log('Escalating alert:', selectedAlert);
    setShowEscalateDialog(false);
  };

  const handleEmergencyCall = (contactId: string) => {
    setActiveEmergencyCall(true);
    setCallDuration(0);
    setShowContactDialog(true);
  };

  const handleEndEmergencyCall = () => {
    setActiveEmergencyCall(false);
    setCallDuration(0);
    setShowContactDialog(false);
  };

  const renderOverview = () => (
    <div className="space-y-4">
      {/* Emergency Status Summary */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-600" />
            Emergency Status Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-red-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <div className="font-semibold text-red-600">{emergencyAlerts.filter(a => a.status === 'active').length}</div>
              <div className="text-xs text-muted-foreground">Active Alerts</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Activity className="w-8 h-8 text-blue-600" />
              </div>
              <div className="font-semibold text-blue-600">{emergencyAlerts.filter(a => a.status === 'in-progress').length}</div>
              <div className="text-xs text-muted-foreground">In Progress</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <div className="font-semibold text-green-600">{emergencyAlerts.filter(a => a.status === 'resolved').length}</div>
              <div className="text-xs text-muted-foreground">Resolved Today</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-transparent dark:bg-yellow-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="font-semibold text-yellow-600">
                {emergencyAlerts.filter(a => a.status === 'in-progress').length > 0 
                  ? Math.round((Date.now() - new Date(emergencyAlerts.find(a => a.status === 'in-progress')?.reportedAt || 0).getTime()) / (1000 * 60))
                  : 0}
              </div>
              <div className="text-xs text-muted-foreground">Avg Response (min)</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Emergency Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-600" />
            Quick Emergency Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="w-full border-red-200 dark:border-red-800 text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20"
              onClick={() => setShowNewAlertDialog(true)}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Declare Emergency
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => handleEmergencyCall('contact-1')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Emergency Dispatch
            </Button>
            <Button variant="outline" className="w-full">
              <Users className="w-4 h-4 mr-2" />
              Contact Team
            </Button>
            <Button variant="outline" className="w-full">
              <MessageSquare className="w-4 h-4 mr-2" />
              Mass Alert
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Emergencies */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Active Emergency Situations</CardTitle>
        </CardHeader>
        <CardContent>
          {emergencyAlerts.filter(alert => alert.status === 'active' || alert.status === 'in-progress').length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <p className="text-muted-foreground">No active emergencies</p>
              <p className="text-xs text-muted-foreground">All systems operating normally</p>
            </div>
          ) : (
            <div className="space-y-3">
              {emergencyAlerts
                .filter(alert => alert.status === 'active' || alert.status === 'in-progress')
                .map((alert) => {
                  const TypeIcon = getTypeIcon(alert.type);
                  return (
                    <div key={alert.id} className="flex items-center justify-between p-3 border border-red-200 dark:border-red-800 rounded-lg bg-transparent dark:bg-red-950/20">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-full flex items-center justify-center">
                          <TypeIcon className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{alert.title}</h4>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span>{alert.location}</span>
                            <span>•</span>
                            <span>{new Date(alert.reportedAt).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  );
                })
              }
            </div>
          )}
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Emergency Contacts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {emergencyContacts.slice(0, 4).map((contact) => (
              <div key={contact.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{contact.name}</h4>
                    <p className="text-xs text-muted-foreground">{contact.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={
                    contact.availability === '24/7' ? 'border-green-200 dark:border-green-800 text-green-800 dark:text-green-400' : 'border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400'
                  }>
                    {contact.availability}
                  </Badge>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleEmergencyCall(contact.id)}
                  >
                    <Phone className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderActiveAlerts = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Emergency Alerts</h3>
        <Button 
          onClick={() => setShowNewAlertDialog(true)}
          className="bg-red-600 hover:bg-red-700"
        >
          <AlertTriangle className="w-4 h-4 mr-2" />
          New Alert
        </Button>
      </div>

      {emergencyAlerts.map((alert) => {
        const TypeIcon = getTypeIcon(alert.type);
        return (
          <Card key={alert.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                    <TypeIcon className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium text-foreground">{alert.title}</h4>
                      <Badge className={getTypeColor(alert.type)}>
                        {alert.type.toUpperCase()}
                      </Badge>
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{alert.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>Reported by: {alert.reportedBy}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Reported: {new Date(alert.reportedAt).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>Responders: {alert.responders.length}</span>
                      </div>
                    </div>

                    {alert.notes.length > 0 && (
                      <div className="mt-3">
                        <div className="text-xs font-medium text-muted-foreground mb-1">Latest Updates:</div>
                        <div className="text-xs text-muted-foreground">
                          {alert.notes[alert.notes.length - 1]}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="text-right space-y-2">
                  <Badge className={getStatusColor(alert.status)}>
                    {alert.status.replace('-', ' ').toUpperCase()}
                  </Badge>
                  <div className="flex gap-1">
                    <Button variant="outline" size="sm">
                      <Eye className="w-3 h-3" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setSelectedAlert(alert);
                        setShowEscalateDialog(true);
                      }}
                    >
                      <Flag className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  const renderResponseTeam = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Emergency Response Team</h3>
        <Button variant="outline">
          <Users className="w-4 h-4 mr-2" />
          Manage Team
        </Button>
      </div>

      {emergencyResponses.map((response) => (
        <Card key={response.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{response.responderName}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{response.responderType.toUpperCase()}</p>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div className="flex items-center gap-4">
                      <span>Contact: {response.contactInfo}</span>
                      <span>Dispatched: {new Date(response.dispatchedAt).toLocaleTimeString()}</span>
                    </div>
                    {response.estimatedArrival && (
                      <div>ETA: {new Date(response.estimatedArrival).toLocaleTimeString()}</div>
                    )}
                    {response.notes && (
                      <div>Notes: {response.notes}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-right space-y-2">
                <Badge className={getStatusColor(response.status)}>
                  {response.status.replace('-', ' ').toUpperCase()}
                </Badge>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm">
                    <Phone className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Navigation className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderEmergencyContacts = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Emergency Contact Directory</h3>
        <Button variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          Add Contact
        </Button>
      </div>

      {emergencyContacts.map((contact) => (
        <Card key={contact.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{contact.name}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{contact.role}</p>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div className="flex items-center gap-4">
                      <span>Phone: {contact.phone}</span>
                      <span>Email: {contact.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={
                        contact.type === 'internal' ? 'border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-400' : 'border-green-200 dark:border-green-800 text-green-800 dark:text-green-400'
                      }>
                        {contact.type}
                      </Badge>
                      <Badge variant="outline" className={
                        contact.availability === '24/7' ? 'border-green-200 dark:border-green-800 text-green-800 dark:text-green-400' : 'border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400'
                      }>
                        {contact.availability}
                      </Badge>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-3 h-3 ${
                              star <= contact.priority 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-muted-foreground'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleEmergencyCall(contact.id)}
                >
                  <Phone className="w-3 h-3" />
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="w-3 h-3" />
                </Button>
                <Button variant="outline" size="sm">
                  <Mail className="w-3 h-3" />
                </Button>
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
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            <div>
              <h2 className="font-semibold text-foreground">Emergency Management</h2>
              <p className="text-sm text-muted-foreground">
                Emergency alert and response system for {vehicleData?.id || vehicleId}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="border-red-200 dark:border-red-800 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 dark:bg-red-950/20"
            >
              <Bell className="w-4 h-4 mr-1" />
              Emergency Alert
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-1" />
              Refresh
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
              <MapPin className="w-3 h-3" />
              <span>{vehicleData.location}</span>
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
              <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
              <TabsTrigger value="response">Response Team</TabsTrigger>
              <TabsTrigger value="contacts">Contacts</TabsTrigger>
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

            <TabsContent value="alerts" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderActiveAlerts()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="response" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderResponseTeam()}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="contacts" className="h-full mt-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  {renderEmergencyContacts()}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* New Alert Dialog */}
      <Dialog open={showNewAlertDialog} onOpenChange={setShowNewAlertDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-red-600">Declare Emergency Alert</DialogTitle>
            <DialogDescription>
              Create a new emergency alert for immediate response
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800 dark:text-red-400">
                This will immediately notify emergency responders and escalate through proper channels.
              </AlertDescription>
            </Alert>

            <div>
              <Label>Alert Type</Label>
              <Select value={newAlert.type} onValueChange={(value) => setNewAlert(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="accident">Accident</SelectItem>
                  <SelectItem value="breakdown">Vehicle Breakdown</SelectItem>
                  <SelectItem value="medical">Medical Emergency</SelectItem>
                  <SelectItem value="security">Security Issue</SelectItem>
                  <SelectItem value="weather">Weather Emergency</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Severity Level</Label>
              <Select value={newAlert.severity} onValueChange={(value) => setNewAlert(prev => ({ ...prev, severity: value }))}>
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
              <Label>Alert Title</Label>
              <Input 
                value={newAlert.title}
                onChange={(e) => setNewAlert(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Brief description of emergency..."
              />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea 
                value={newAlert.description}
                onChange={(e) => setNewAlert(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Detailed description of the emergency situation..."
              />
            </div>

            <div>
              <Label>Location</Label>
              <Input 
                value={newAlert.location}
                onChange={(e) => setNewAlert(prev => ({ ...prev, location: e.target.value }))}
                placeholder="Specific location of emergency..."
              />
            </div>

            <div className="flex gap-2">
              <Button 
                onClick={handleCreateAlert} 
                className="flex-1 bg-red-600 hover:bg-red-700"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Declare Emergency
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowNewAlertDialog(false)}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Emergency Call Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              Emergency Call in Progress
            </DialogTitle>
            <DialogDescription className="text-center">
              Emergency Dispatch - Priority Line
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-6">
            {/* Call Status */}
            <div className="text-center">
              <div className="w-20 h-20 bg-transparent dark:bg-red-950/30 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Phone className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Emergency Dispatch</h3>
              <p className="text-sm text-muted-foreground mb-2">+1 (555) 911-EMRG</p>
              <div className="text-2xl font-mono text-red-600 font-bold">
                {formatCallDuration(callDuration)}
              </div>
              <div className="text-xs text-red-600 mt-1">
                EMERGENCY CALL ACTIVE
              </div>
            </div>

            {/* Emergency Call Controls */}
            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full w-12 h-12"
              >
                <Volume2 className="w-5 h-5" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="rounded-full w-12 h-12"
              >
                <Mic className="w-5 h-5" />
              </Button>
              
              <Button
                variant="destructive"
                size="sm"
                onClick={handleEndEmergencyCall}
                className="rounded-full w-12 h-12"
              >
                <Phone className="w-5 h-5 rotate-[135deg]" />
              </Button>
            </div>

            <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
              <Bell className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800 dark:text-yellow-400">
                This call is being recorded for emergency response purposes.
              </AlertDescription>
            </Alert>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
