import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  Eye, 
  X, 
  Download, 
  Share2, 
  Calendar, 
  User, 
  MapPin, 
  Monitor, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Shield, 
  Database, 
  FileText, 
  Clock, 
  Globe, 
  Settings, 
  History, 
  Flag, 
  Copy, 
  ExternalLink, 
  Search, 
  Filter, 
  RefreshCw, 
  Bell, 
  Lock, 
  Zap, 
  BarChart3, 
  TrendingUp, 
  MessageSquare, 
  Phone, 
  Mail, 
  Play, 
  Pause, 
  RotateCcw, 
  Save, 
  Edit, 
  Trash2, 
  Plus, 
  Minus,
  FileSearch,
  Target,
  Layers,
  Network,
  HardDrive,
  Cpu,
  Wifi,
  Server,
  Code,
  Terminal,
  Bug,
  Scan,
  Fingerprint,
  Key,
  UserCheck,
  AlertCircle,
  Info,
  HelpCircle,
  BookOpen,
  Link,
  Tag,
  Bookmark,
  Star,
  Archive,
  Folder,
  FileCode,
  FileImage,
  ChevronRight,
  ChevronDown,
  TreePine,
  GitBranch,
  GitCommit,
  GitPullRequest,
  Workflow,
  Layers2,
  Route,
  Timer,
  Gauge,
  Signal,
  Crosshair,
  Radar,
  Microscope,
  Telescope,
  Compass,
  Navigation,
  Anchor,
  Building,
  Users,
  UserPlus,
  UserMinus,
  UserX,
  Crown,
  Award,
  Medal,
  Trophy,
  Wrench,
  Hammer,
  Cog,
  Sliders,
  ToggleLeft,
  ToggleRight,
  Power,
  PowerOff,
  Wifi as WifiIcon,
  WifiOff,
  Bluetooth,
  BluetoothConnected,
  Usb,
  Plug,
  Cable,
  Radio,
  Satellite,
  Antenna,
  Radar as RadarIcon,
  Rss,
  Volume2,
  VolumeX,
  Headphones,
  Mic,
  MicOff,
  Camera,
  CameraOff,
  Video,
  VideoOff,
  Image,
  ImageOff,
  Film,
  Tv,
  Monitor as MonitorIcon,
  Smartphone,
  Tablet,
  Laptop,
  Watch,
  Gamepad2,
  Joystick,
  Mouse,
  Keyboard,
  Printer,
  PrinterCheck,
  Projector,
  Lightbulb,
  LightbulbOff,
  Flashlight,
  FlashlightOff,
  Battery,
  BatteryCharging,
  BatteryFull,
  BatteryLow,
  BatteryWarning,
  Plug2,
  Unplug,
  Zap as ZapIcon,
  Sparkles,
  Sparkle,
  Sun,
  Moon,
  Stars,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudDrizzle,
  CloudLightning,
  CloudOff,
  Umbrella,
  UmbrellaOff,
  Wind,
  Tornado,
  Rainbow,
  Snowflake,
  Droplet,
  Droplets,
  Flame,
  Thermometer,
  ThermometerSun,
  ThermometerSnowflake,
  Waves,
  Mountain,
  MountainSnow,
  TreePine as TreePineIcon,
  Flower,
  Flower2,
  Leaf,
  Clover,
  Apple,
  Cherry,
  Grape,
  Banana,
  Carrot,
  Wheat,
  Coffee,
  Beer,
  Wine,
  Martini,
  Candy,
  Cookie,
  Cake,
  Pizza,
  Sandwich,
  Soup,
  Egg,
  Fish,
  Beef,
  Milk,
  Salad,
  Utensils,
  UtensilsCrossed,
  ChefHat,
  CookingPot,
  Refrigerator,
  Microwave,
  Scale,
  Wine as WineIcon,
  Martini as MartiniIcon,
  Beer as BeerIcon,
  Coffee as   CoffeeIcon,
  IceCream,
  IceCream2,
  Candy as CandyIcon,
  Cookie as CookieIcon,
  Cake as CakeIcon,
  Pizza as PizzaIcon,
  Sandwich as SandwichIcon,
  Soup as SoupIcon,
  Egg as EggIcon,
  Fish as FishIcon,
  Beef as BeefIcon,
  Milk as MilkIcon,
  Salad as SaladIcon,
  Utensils as UtensilsIcon,
  ChefHat as ChefHatIcon,
  CookingPot as CookingPotIcon,
  Refrigerator as RefrigeratorIcon,
  Microwave as   MicrowaveIcon,
  Scale as ScaleIcon
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Switch } from "../../ui/switch";
import { Separator } from "../../ui/separator";
import { Alert, AlertDescription } from "../../ui/alert";
import { ScrollArea } from "../../ui/scroll-area";
import { UserRole } from "../../../App";

interface AuditLogData {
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
  sessionId: string;
  requestId: string;
  apiEndpoint: string;
  method: string;
  statusCode: number;
  responseTime: number;
  deviceInfo: {
    browser: string;
    version: string;
    os: string;
    device: string;
  };
  geolocation: {
    country: string;
    region: string;
    city: string;
    timezone: string;
    coordinates: string;
  };
  changes?: {
    field: string;
    oldValue: string;
    newValue: string;
  };
  metadata: {
    userAgent: string;
    referer: string;
    forwardedFor: string;
    correlationId: string;
    traceId: string;
  };
}

interface AuditLogsDetailFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  logData?: AuditLogData;
}

export function AuditLogsDetailFlow({ onBack, onClose, currentRole, logData }: AuditLogsDetailFlowProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [investigationMode, setInvestigationMode] = useState(false);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [saving, setSaving] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Enhanced default log data
  const defaultLog = {
    id: "AL-2024-001",
    timestamp: "2024-01-15 14:32:15",
    user: "john.smith@warehouse.com",
    userRole: "warehouse-manager",
    action: "order_updated",
    resource: "Order",
    resourceId: "ORD-001",
    description: "Updated order status from 'pending' to 'processing'",
    ipAddress: "192.168.1.45",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    severity: "info",
    location: "San Francisco, CA",
    sessionId: "sess_1234567890abcdef",
    requestId: "req_abcdef1234567890",
    apiEndpoint: "/api/v1/orders/ORD-001",
    method: "PATCH",
    statusCode: 200,
    responseTime: 124,
    deviceInfo: {
      browser: "Chrome",
      version: "120.0.0.0",
      os: "Windows 10",
      device: "Desktop"
    },
    geolocation: {
      country: "United States",
      region: "California",
      city: "San Francisco",
      timezone: "America/Los_Angeles",
      coordinates: "37.7749,-122.4194"
    },
    changes: {
      field: "status",
      oldValue: "pending",
      newValue: "processing"
    },
    metadata: {
      userAgent: "Chrome/120.0.0.0",
      referer: "https://warehouse.a2zpos.com/orders",
      forwardedFor: "192.168.1.45",
      correlationId: "corr_xyz789",
      traceId: "trace_abc123"
    }
  };

  const log = {
    ...defaultLog,
    ...logData
  };

  // Related logs with more comprehensive data
  const relatedLogs = [
    {
      id: "AL-2024-002",
      timestamp: "2024-01-15 14:28:42",
      action: "order_created",
      user: "sarah.chen@warehouse.com",
      severity: "info",
      description: "Created new order ORD-001",
      resource: "Order",
      resourceId: "ORD-001"
    },
    {
      id: "AL-2024-003",
      timestamp: "2024-01-15 14:35:21",
      action: "inventory_updated",
      user: "system",
      severity: "info",
      description: "Updated inventory for order ORD-001",
      resource: "Inventory",
      resourceId: "INV-123"
    },
    {
      id: "AL-2024-004",
      timestamp: "2024-01-15 14:40:15",
      action: "order_shipped",
      user: "mike.davis@warehouse.com",
      severity: "info",
      description: "Marked order ORD-001 as shipped",
      resource: "Order",
      resourceId: "ORD-001"
    }
  ];

  // Security analysis data
  const securityAnalysis = {
    riskScore: 2,
    riskLevel: "Low",
    threatIndicators: [
      { type: "IP Address", value: "192.168.1.45", status: "trusted", severity: "low" },
      { type: "User Agent", value: "Chrome/120.0.0.0", status: "normal", severity: "low" },
      { type: "Login Pattern", value: "Normal hours", status: "normal", severity: "low" },
      { type: "Geographic Location", value: "San Francisco, CA", status: "expected", severity: "low" }
    ],
    complianceChecks: [
      { rule: "GDPR Data Access", status: "compliant", details: "User accessed own data" },
      { rule: "SOX Financial Controls", status: "compliant", details: "Financial data unchanged" },
      { rule: "HIPAA Privacy", status: "not_applicable", details: "No healthcare data involved" },
      { rule: "PCI DSS", status: "compliant", details: "No payment data accessed" }
    ]
  };

  // Performance metrics
  const performanceMetrics = {
    responseTime: 124,
    databaseQueries: 3,
    cacheHits: 2,
    cacheMisses: 1,
    memoryUsage: "45.2 MB",
    cpuUsage: "12.5%",
    networkLatency: "23ms",
    errorRate: "0.0%"
  };

  // Impact assessment
  const impactAssessment = {
    scope: "Single Order",
    affectedUsers: 1,
    affectedResources: 1,
    businessImpact: "Low",
    dataClassification: "Internal",
    confidentiality: "Low",
    integrity: "Medium",
    availability: "High"
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "info": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical": return AlertTriangle;
      case "high": return AlertCircle;
      case "warning": return AlertTriangle;
      case "info": return Info;
      default: return Info;
    }
  };

  const getActionIcon = (action: string) => {
    if (action.includes("login")) return User;
    if (action.includes("order")) return FileText;
    if (action.includes("inventory")) return Database;
    if (action.includes("user")) return UserCheck;
    if (action.includes("system")) return Settings;
    return Activity;
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
      case "high": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getComplianceColor = (status: string) => {
    switch (status) {
      case "compliant": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "non_compliant": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "not_applicable": return "bg-muted text-foreground";
      default: return "bg-muted text-foreground";
    }
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(log.id);
    // In a real app, you'd show a toast notification
    alert("Log ID copied to clipboard");
  };

  const handleExportLog = () => {
    const logJson = JSON.stringify(log, null, 2);
    const blob = new Blob([logJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-log-${log.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    const shareText = `Audit Log ${log.id}: ${log.action} by ${log.user} at ${log.timestamp}`;
    navigator.clipboard.writeText(shareText);
    alert("Log summary copied to clipboard");
  };

  const handleSaveNotes = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert("Notes saved successfully");
    }, 1000);
  };

  const handleFlagForReview = () => {
    alert("Log flagged for security review");
  };

  const handleCreateAlert = () => {
    alert("Alert created for similar activities");
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const SeverityIcon = getSeverityIcon(log.severity);
  const ActionIcon = getActionIcon(log.action);

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Alert Banner for High Severity */}
      {(log.severity === "high" || log.severity === "critical") && (
        <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800 dark:text-red-400">
            This is a {log.severity} severity event that requires immediate attention.
          </AlertDescription>
        </Alert>
      )}

      {/* Main Log Details */}
      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ActionIcon className="w-5 h-5" />
              {log.action.replace('_', ' ')}
            </CardTitle>
            <Badge className={getSeverityColor(log.severity)}>
              <SeverityIcon className="w-3 h-3 mr-1" />
              {log.severity.toUpperCase()}
            </Badge>
          </div>
          <CardDescription>{log.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Log ID</Label>
              <div className="flex items-center gap-2 mt-1">
                <code className="text-sm font-mono bg-muted px-2 py-1 rounded">{log.id}</code>
                <Button variant="ghost" size="sm" onClick={handleCopyId}>
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Timestamp</Label>
              <div className="flex items-center gap-2 mt-1">
                <Calendar className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{log.timestamp}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Resource</Label>
              <div className="flex items-center gap-2 mt-1">
                <FileText className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{log.resource}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Resource ID</Label>
              <code className="text-sm font-mono bg-muted px-2 py-1 rounded block mt-1">{log.resourceId}</code>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Session ID</Label>
              <code className="text-sm font-mono bg-muted px-2 py-1 rounded block mt-1">{log.sessionId}</code>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Request ID</Label>
              <code className="text-sm font-mono bg-muted px-2 py-1 rounded block mt-1">{log.requestId}</code>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Information */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            User Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">User</Label>
              <div className="flex items-center gap-2 mt-1">
                <User className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{log.user}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Role</Label>
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 mt-1">
                {log.userRole.replace('-', ' ')}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">IP Address</Label>
              <div className="flex items-center gap-2 mt-1">
                <Monitor className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm font-mono">{log.ipAddress}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Location</Label>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{log.location}</span>
              </div>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-muted-foreground">Device Information</Label>
            <div className="grid grid-cols-2 gap-4 mt-1">
              <div className="text-sm">
                <span className="text-muted-foreground">Browser:</span> {log.deviceInfo.browser} {log.deviceInfo.version}
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">OS:</span> {log.deviceInfo.os}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Changes Made */}
      {log.changes && (
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="w-5 h-5" />
              Changes Made
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Field Modified</Label>
                <p className="text-sm font-mono mt-1">{log.changes.field}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Previous Value</Label>
                  <div className="bg-transparent dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded p-2 mt-1">
                    <code className="text-sm text-red-800 dark:text-red-400">{log.changes.oldValue}</code>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">New Value</Label>
                  <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded p-2 mt-1">
                    <code className="text-sm text-green-800 dark:text-green-400">{log.changes.newValue}</code>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Impact Assessment */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Impact Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Scope</Label>
              <p className="text-sm mt-1">{impactAssessment.scope}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Business Impact</Label>
              <Badge className={getRiskColor(impactAssessment.businessImpact)} variant="outline">
                {impactAssessment.businessImpact}
              </Badge>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Affected Users</Label>
              <p className="text-sm mt-1">{impactAssessment.affectedUsers}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Data Classification</Label>
              <Badge variant="outline">{impactAssessment.dataClassification}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      {/* Security Risk Score */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Security Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Risk Score</Label>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-2xl font-bold">{securityAnalysis.riskScore}/10</span>
                <Badge className={getRiskColor(securityAnalysis.riskLevel)}>
                  {securityAnalysis.riskLevel} Risk
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>
          
          <Progress value={(securityAnalysis.riskScore / 10) * 100} className="h-2" />
        </CardContent>
      </Card>

      {/* Threat Indicators */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Radar className="w-5 h-5" />
            Threat Indicators
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {securityAnalysis.threatIndicators.map((indicator, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <div className="font-medium text-sm">{indicator.type}</div>
                  <div className="text-sm text-muted-foreground">{indicator.value}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getSeverityColor(indicator.severity)}>
                    {indicator.severity}
                  </Badge>
                  <Badge variant="outline" className={
                    indicator.status === "trusted" ? "border-green-200 dark:border-green-800 text-green-800 dark:text-green-400" :
                    indicator.status === "normal" ? "border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-400" :
                    "border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-400"
                  }>
                    {indicator.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Checks */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Compliance Checks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {securityAnalysis.complianceChecks.map((check, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <div className="font-medium text-sm">{check.rule}</div>
                  <div className="text-sm text-muted-foreground">{check.details}</div>
                </div>
                <Badge className={getComplianceColor(check.status)}>
                  {check.status.replace('_', ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Actions */}
      {currentRole !== "fulfillment-staff" && (
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flag className="w-5 h-5" />
              Security Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" onClick={handleFlagForReview}>
                <Flag className="w-4 h-4 mr-2" />
                Flag for Review
              </Button>
              <Button variant="outline" onClick={handleCreateAlert}>
                <Bell className="w-4 h-4 mr-2" />
                Create Alert
              </Button>
              <Button variant="outline">
                <Lock className="w-4 h-4 mr-2" />
                Block IP
              </Button>
              <Button variant="outline">
                <UserX className="w-4 h-4 mr-2" />
                Suspend User
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderTechnicalTab = () => (
    <div className="space-y-6">
      {/* API Details */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5" />
            API Request Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Endpoint</Label>
              <code className="text-sm font-mono bg-muted px-2 py-1 rounded block mt-1">
                {log.apiEndpoint}
              </code>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Method</Label>
              <Badge variant="outline" className="mt-1">
                {log.method}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Status Code</Label>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={log.statusCode === 200 ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" : "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400"}>
                  {log.statusCode}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {log.statusCode === 200 ? "OK" : "Error"}
                </span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Response Time</Label>
              <div className="flex items-center gap-2 mt-1">
                <Timer className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{log.responseTime}ms</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Database Queries</Label>
              <div className="flex items-center gap-2 mt-1">
                <Database className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{performanceMetrics.databaseQueries}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Cache Performance</Label>
              <div className="text-sm mt-1">
                <span className="text-green-600">{performanceMetrics.cacheHits} hits</span> / 
                <span className="text-red-600"> {performanceMetrics.cacheMisses} misses</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Memory Usage</Label>
              <div className="flex items-center gap-2 mt-1">
                <HardDrive className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{performanceMetrics.memoryUsage}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">CPU Usage</Label>
              <div className="flex items-center gap-2 mt-1">
                <Cpu className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm">{performanceMetrics.cpuUsage}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Request Headers */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            Request Headers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted rounded p-3">
            <pre className="text-xs font-mono text-muted-foreground overflow-x-auto">
{`Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
Content-Type: application/json
User-Agent: ${log.userAgent}
X-Forwarded-For: ${log.ipAddress}
X-Correlation-ID: ${log.metadata.correlationId}
X-Trace-ID: ${log.metadata.traceId}
Accept: application/json
Accept-Encoding: gzip, deflate, br
Accept-Language: en-US,en;q=0.9
Cache-Control: no-cache
Connection: keep-alive
Host: warehouse.a2zpos.com
Origin: https://warehouse.a2zpos.com
Referer: ${log.metadata.referer}`}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* Geolocation Details */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Geolocation Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Country</Label>
              <p className="text-sm mt-1">{log.geolocation.country}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Region</Label>
              <p className="text-sm mt-1">{log.geolocation.region}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">City</Label>
              <p className="text-sm mt-1">{log.geolocation.city}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Timezone</Label>
              <p className="text-sm mt-1">{log.geolocation.timezone}</p>
            </div>
            <div className="md:col-span-2">
              <Label className="text-sm font-medium text-muted-foreground">Coordinates</Label>
              <p className="text-sm font-mono mt-1">{log.geolocation.coordinates}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderRelatedTab = () => (
    <div className="space-y-6">
      {/* Timeline View */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Activity Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
          >
          <div className="space-y-4">
            {[log, ...relatedLogs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map((item, index) => (
              <div key={item.id} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${item.id === log.id ? 'bg-transparent dark:bg-blue-950/200' : 'bg-gray-300'}`} />
                  {index < relatedLogs.length && <div className="w-px h-8 bg-gray-300 mt-2" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-medium text-sm ${item.id === log.id ? 'text-blue-600' : 'text-foreground'}`}>
                      {item.action.replace('_', ' ')}
                    </span>
                    <Badge className={getSeverityColor(item.severity)}>
                      {item.severity}
                    </Badge>
                    {item.id === log.id && <Badge variant="outline">Current</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{item.description}</p>
                  <div className="text-xs text-muted-foreground">
                    {item.timestamp} • {item.user} • {item.resource} {item.resourceId}
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>

      {/* Related Resources */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="w-5 h-5" />
            Related Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-sm">Order ORD-001</span>
              </div>
              <p className="text-sm text-muted-foreground">Primary resource affected by this action</p>
              <Button variant="outline" size="sm" className="mt-2">
                <ExternalLink className="w-3 h-3 mr-1" />
                View Order
              </Button>
            </div>
            <div className="p-3 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-green-600" />
                <span className="font-medium text-sm">Inventory INV-123</span>
              </div>
              <p className="text-sm text-muted-foreground">Inventory updated as result of order change</p>
              <Button variant="outline" size="sm" className="mt-2">
                <ExternalLink className="w-3 h-3 mr-1" />
                View Inventory
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Activity Pattern */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            User Activity Pattern
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">47</div>
                <div className="text-sm text-muted-foreground">Actions Today</div>
              </div>
              <div className="text-center p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">2.3h</div>
                <div className="text-sm text-muted-foreground">Avg Session</div>
              </div>
              <div className="text-center p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">98.5%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              <strong>Pattern Analysis:</strong> Normal activity pattern. User typically performs 40-60 actions per day during business hours.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderInvestigationTab = () => (
    <div className="space-y-6">
      {/* Investigation Tools */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Microscope className="w-5 h-5" />
            Investigation Tools
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto p-4">
              <div className="flex flex-col items-center">
                <Search className="w-6 h-6 mb-2" />
                <span className="font-medium">Find Similar Events</span>
                <span className="text-sm text-muted-foreground">Search for related activities</span>
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4">
              <div className="flex flex-col items-center">
                <TrendingUp className="w-6 h-6 mb-2" />
                <span className="font-medium">Analyze Patterns</span>
                <span className="text-sm text-muted-foreground">Identify behavioral patterns</span>
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4">
              <div className="flex flex-col items-center">
                <Network className="w-6 h-6 mb-2" />
                <span className="font-medium">Trace Dependencies</span>
                <span className="text-sm text-muted-foreground">Find connected resources</span>
              </div>
            </Button>
            <Button variant="outline" className="h-auto p-4">
              <div className="flex flex-col items-center">
                <Shield className="w-6 h-6 mb-2" />
                <span className="font-medium">Security Check</span>
                <span className="text-sm text-muted-foreground">Run security analysis</span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Investigation Notes */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Edit className="w-5 h-5" />
            Investigation Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea 
              placeholder="Add investigation notes, findings, or observations..."
              className="min-h-32"
            />
            <div className="flex items-center gap-2">
              <Button onClick={handleSaveNotes} disabled={saving}>
                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Notes
                  </>
                )}
              </Button>
              <Button variant="outline">
                <Tag className="w-4 h-4 mr-2" />
                Add Tags
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Evidence Collection */}
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Archive className="w-5 h-5" />
            Evidence Collection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">Raw Log Data</span>
                <Badge variant="outline">JSON</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Complete audit log entry with all metadata</p>
              <Button variant="outline" size="sm">
                <Download className="w-3 h-3 mr-1" />
                Collect
              </Button>
            </div>
            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">Related Events</span>
                <Badge variant="outline">CSV</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">All related audit events in timeline</p>
              <Button variant="outline" size="sm">
                <Download className="w-3 h-3 mr-1" />
                Collect
              </Button>
            </div>
            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">System Context</span>
                <Badge variant="outline">PDF</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">System state and configuration at time of event</p>
              <Button variant="outline" size="sm">
                <Download className="w-3 h-3 mr-1" />
                Collect
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Case Management */}
      {currentRole === "super-admin" && (
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Folder className="w-5 h-5" />
              Case Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Switch 
                  id="investigation-mode"
                  checked={investigationMode}
                  onCheckedChange={setInvestigationMode}
                />
                <Label htmlFor="investigation-mode">Enable Investigation Mode</Label>
              </div>
              
              {investigationMode && (
                <div className="space-y-3 p-4 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium text-sm">Investigation Mode Active</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <Button variant="outline" size="sm">
                      <FileText className="w-3 h-3 mr-1" />
                      Create Case
                    </Button>
                    <Button variant="outline" size="sm">
                      <UserPlus className="w-3 h-3 mr-1" />
                      Assign Investigator
                    </Button>
                    <Button variant="outline" size="sm">
                      <Bell className="w-3 h-3 mr-1" />
                      Set Alerts
                    </Button>
                    <Button variant="outline" size="sm">
                      <Lock className="w-3 h-3 mr-1" />
                      Preserve Evidence
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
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
            <FileSearch className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Audit Log Details</h1>
            <p className="text-sm text-muted-foreground">{log.action.replace('_', ' ')} • {log.timestamp}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportLog}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="technical">Technical</TabsTrigger>
              <TabsTrigger value="related">Related</TabsTrigger>
              <TabsTrigger value="investigation">Investigation</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="overview" className="mt-0">
                {renderOverviewTab()}
              </TabsContent>
              <TabsContent value="security" className="mt-0">
                {renderSecurityTab()}
              </TabsContent>
              <TabsContent value="technical" className="mt-0">
                {renderTechnicalTab()}
              </TabsContent>
              <TabsContent value="related" className="mt-0">
                {renderRelatedTab()}
              </TabsContent>
              <TabsContent value="investigation" className="mt-0">
                {renderInvestigationTab()}
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Log ID: {log.id} • Session: {log.sessionId} • Request: {log.requestId}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Copy className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
            {currentRole !== "fulfillment-staff" && (
              <Button 
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                size="sm"
              >
                <Flag className="w-4 h-4 mr-2" />
                Flag for Review
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
