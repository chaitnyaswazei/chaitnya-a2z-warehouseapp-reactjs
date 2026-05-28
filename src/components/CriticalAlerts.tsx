import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import {
  AlertTriangle,
  Clock,
  Upload,
  Settings,
  ArrowRight,
  Eye,
  AlertCircle,
  Package,
  Users,
  Monitor,
  Wrench,
  Activity,
  Shield,
  CheckCircle,
  RefreshCw,
  Calendar,
  MapPin,
  User,
  FileText,
  Send,
  Search,
  Filter,
  ChevronDown,
  ExternalLink,
  History,
  Star,
  MessageSquare,
  LucideIcon
} from "lucide-react";
import { UserRole } from "../App";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";

interface CriticalAlertsProps {
  currentRole: UserRole;
  timePeriod: string;
}

interface Alert {
  id: number;
  title: string;
  description: string;
  itemsAffected: number;
  time: string;
  priority: "CRITICAL" | "HIGH" | "MEDIUM";
  icon: LucideIcon;
  urgency: "critical" | "high" | "medium";
  category: string;
  location?: string;
  assignedTo?: string;
  relatedOrders?: string[];
  impact?: string;
  estimatedResolutionTime?: string;
  details?: {
    symptoms: string[];
    rootCause?: string;
    affectedSystems: string[];
    merchantImpact: string;
    nextSteps: string[];
  };
}

const getRoleSpecificAlerts = (role: UserRole): Alert[] => {
  const alertsData: Record<UserRole, Alert[]> = {
    "fulfillment-staff": [
      {
        id: 1,
        title: "Urgent device personalization needed",
        description: "3 POS devices require immediate configuration for merchant dispatch",
        itemsAffected: 3,
        time: "15 minutes ago",
        priority: "CRITICAL",
        icon: Wrench,
        urgency: "critical",
        category: "Hardware Configuration",
        location: "Zone B - Configuration Station",
        assignedTo: "John Smith",
        relatedOrders: ["ORD-2024-0156", "ORD-2024-0157", "ORD-2024-0158"],
        impact: "3 merchants waiting for device deployment",
        estimatedResolutionTime: "30 minutes",
        details: {
          symptoms: [
            "Device personalization queue backed up",
            "Merchant profiles not loading correctly",
            "Configuration timeout errors"
          ],
          rootCause: "SSL certificate expired on configuration server",
          affectedSystems: ["Device Configuration Portal", "Merchant Database", "SSL Gateway"],
          merchantImpact: "3 merchants cannot receive their POS devices as scheduled",
          nextSteps: [
            "Renew SSL certificate immediately",
            "Restart configuration services",
            "Re-run failed personalizations",
            "Notify affected merchants"
          ]
        }
      },
      {
        id: 2,
        title: "SLA Breach: Equipment Damage Detected",
        description: "Damaged equipment identified. Take photos and isolate item.",
        itemsAffected: 1,
        time: "8 minutes ago",
        priority: "CRITICAL",
        icon: AlertTriangle,
        urgency: "critical",
        category: "Equipment Handling SLA",
        location: "Zone C - Packing Station 4",
        assignedTo: "You",
        relatedOrders: ["ORD-2024-0189"],
        impact: "Order fulfillment blocked until equipment replaced",
        estimatedResolutionTime: "15 minutes",
        details: {
          symptoms: [
            "POS terminal damaged during packing",
            "Screen cracked on left corner",
            "Device requires replacement from inventory"
          ],
          rootCause: "Equipment mishandling during packing process",
          affectedSystems: ["Quality Control", "Inventory System", "Order Fulfillment"],
          merchantImpact: "Order shipment delayed pending replacement device",
          nextSteps: [
            "Take photos of damaged equipment immediately",
            "Isolate item and move to damaged goods area",
            "Complete damage report form with photos",
            "Request replacement device from inventory"
          ]
        }
      },
      {
        id: 3,
        title: "SLA Breach: Order Consolidation Timeout",
        description: "Request assistance to complete final verification and move to packing.",
        itemsAffected: 5,
        time: "12 minutes ago",
        priority: "HIGH",
        icon: Clock,
        urgency: "high",
        category: "Order Consolidation SLA",
        location: "Consolidation Station 2",
        assignedTo: "You",
        relatedOrders: ["ORD-2024-0185", "ORD-2024-0186"],
        impact: "Multi-item orders exceeding 15-minute consolidation SLA",
        estimatedResolutionTime: "10 minutes",
        details: {
          symptoms: [
            "2 orders at 90% of consolidation time limit",
            "Final verification incomplete for 5 items",
            "Packing queue backing up"
          ],
          rootCause: "High volume of multi-item orders during peak period",
          affectedSystems: ["Order Management", "WMS", "Packing System"],
          merchantImpact: "Potential same-day shipping deadline miss",
          nextSteps: [
            "Request assistance from supervisor immediately",
            "Complete final item verification",
            "Move verified items to packing station",
            "Update order status in system"
          ]
        }
      },
      {
        id: 4,
        title: "SLA Breach: Returns Processing Overdue",
        description: "Inspect returned items for damage. Document condition with photos.",
        itemsAffected: 3,
        time: "35 minutes ago",
        priority: "HIGH",
        icon: Package,
        urgency: "high",
        category: "Returns Processing SLA",
        location: "Returns Inspection Area",
        assignedTo: "You",
        relatedOrders: ["RET-2024-0067", "RET-2024-0068"],
        impact: "Returns exceeding 240-minute processing SLA threshold",
        estimatedResolutionTime: "45 minutes",
        details: {
          symptoms: [
            "3 returned POS devices awaiting inspection",
            "Processing time at 75% of 4-hour SLA limit",
            "Restocking decision pending damage assessment"
          ],
          rootCause: "Returns inspection backlog from weekend shipments",
          affectedSystems: ["Returns Management", "Inventory System", "Quality Control"],
          merchantImpact: "Delayed refund processing for 2 merchants",
          nextSteps: [
            "Inspect all returned items for physical damage",
            "Document item condition with photos",
            "Complete functional testing of POS hardware",
            "Update inventory system with restocking decision"
          ]
        }
      },
      {
        id: 5,
        title: "SLA Breach: Picking Deadline Approaching",
        description: "Complete serial number verification for POS terminals before packing.",
        itemsAffected: 4,
        time: "18 minutes ago",
        priority: "HIGH",
        icon: AlertCircle,
        urgency: "high",
        category: "Quality Control SLA",
        location: "Zone B - Picking Area",
        assignedTo: "You",
        relatedOrders: ["ORD-2024-0190", "ORD-2024-0191"],
        impact: "Quality control verification approaching 10-minute SLA limit",
        estimatedResolutionTime: "8 minutes",
        details: {
          symptoms: [
            "4 POS terminals require serial number verification",
            "Quality check at 75% of time limit",
            "Serial number scan errors reported"
          ],
          rootCause: "Barcode scanner intermittent connectivity issues",
          affectedSystems: ["QC Testing System", "Inventory Tracking", "WMS"],
          merchantImpact: "Orders cannot proceed to packing without verification",
          nextSteps: [
            "Complete serial number verification immediately",
            "Double-check serial numbers match order requirements",
            "Skip optional checks, focus on critical validation",
            "Report scanner issues to maintenance after completion"
          ]
        }
      }
    ],
    "warehouse-manager": [
      {
        id: 1,
        title: "Processing rate below target - Zone A",
        description: "Zone A processing efficiency at 78% - 17% below daily target of 95%",
        itemsAffected: 1,
        time: "15 minutes ago",
        priority: "CRITICAL",
        icon: AlertTriangle,
        urgency: "critical",
        category: "Performance Management",
        location: "Zone A - Operations Floor",
        assignedTo: "Zone A Supervisor",
        impact: "Daily delivery targets at risk",
        estimatedResolutionTime: "2 hours",
        details: {
          symptoms: [
            "Zone A throughput 22% below target",
            "3 staff members reporting equipment issues",
            "Order picking queue backing up"
          ],
          rootCause: "2 scanning devices malfunctioning, causing pick verification delays",
          affectedSystems: ["WMS", "Scanning Devices", "Pick Verification System"],
          merchantImpact: "Potential delays for 45 orders scheduled for same-day delivery",
          nextSteps: [
            "Deploy backup scanning devices immediately",
            "Redistribute Zone A workload to other zones",
            "Schedule device maintenance for tomorrow",
            "Review daily targets with operations team"
          ]
        }
      },
      {
        id: 2,
        title: "Staff shortage - evening shift",
        description: "3 staff members called in sick for evening shift - coverage needed",
        itemsAffected: 3,
        time: "45 minutes ago",
        priority: "HIGH",
        icon: Users,
        urgency: "high",
        category: "Staff Management",
        location: "Evening Shift Operations",
        assignedTo: "Shift Supervisor",
        impact: "Evening shift 30% understaffed",
        estimatedResolutionTime: "3 hours",
        details: {
          symptoms: [
            "Evening shift only 7 of 10 staff available",
            "Overtime required for day shift extensions",
            "Pick rate targets may not be met"
          ],
          affectedSystems: ["Staffing System", "Shift Planning", "Time Tracking"],
          merchantImpact: "Risk of delayed overnight order processing",
          nextSteps: [
            "Contact on-call staff for emergency coverage",
            "Extend day shift for critical operations",
            "Prioritize urgent orders for processing",
            "Review sick leave patterns and backup staffing"
          ]
        }
      },
      {
        id: 3,
        title: "Equipment maintenance overdue",
        description: "2 forklifts require mandatory safety inspections - operations impacted",
        itemsAffected: 2,
        time: "2 hours ago",
        priority: "HIGH",
        icon: Wrench,
        urgency: "high",
        category: "Equipment Management",
        location: "Equipment Bay - Dock 2",
        assignedTo: "Maintenance Team Lead",
        impact: "Heavy lifting capacity reduced by 40%",
        estimatedResolutionTime: "4 hours",
        details: {
          symptoms: [
            "Safety inspection overdue by 5 days",
            "Fork-1 hydraulic system showing wear",
            "Fork-2 brake system alert active"
          ],
          rootCause: "Scheduled maintenance delayed due to parts availability",
          affectedSystems: ["Equipment Management", "Safety System", "Maintenance Schedule"],
          merchantImpact: "Delays in large item processing and dock operations",
          nextSteps: [
            "Schedule emergency safety inspections",
            "Source replacement parts immediately",
            "Implement manual lifting procedures for large items",
            "Update preventive maintenance schedule"
          ]
        }
      },
      {
        id: 4,
        title: "Order fulfillment SLA breach",
        description: "12 orders approaching 24-hour SLA deadline - manager approval required",
        itemsAffected: 12,
        time: "3 hours ago",
        priority: "MEDIUM",
        icon: Clock,
        urgency: "medium",
        category: "SLA Management",
        location: "Order Processing Center",
        assignedTo: "Manager Review Required",
        impact: "Risk of SLA violations and merchant escalations",
        estimatedResolutionTime: "1 hour",
        details: {
          symptoms: [
            "12 orders in processing for >20 hours",
            "Merchant service receiving status inquiries",
            "Merchant satisfaction scores declining"
          ],
          affectedSystems: ["Order Management", "SLA Monitor", "Merchant Portal"],
          merchantImpact: "Potential contract penalties and merchant complaints",
          nextSteps: [
            "Priority escalation for affected orders",
            "Allocate additional staff to order processing",
            "Notify merchants of potential delays",
            "Review resource allocation for peak periods"
          ]
        }
      }
    ],
    "super-admin": [
      {
        id: 1,
        title: "Global SLA breach risk",
        description: "Los Angeles warehouse at 94.2% SLA compliance - below 95% target",
        itemsAffected: 1,
        time: "45 minutes ago",
        priority: "CRITICAL",
        icon: AlertTriangle,
        urgency: "critical",
        category: "SLA Compliance",
        location: "Los Angeles Warehouse",
        assignedTo: "Regional Operations Manager",
        impact: "Corporate SLA targets at risk",
        estimatedResolutionTime: "6 hours",
        details: {
          symptoms: [
            "SLA performance declining",
            "Multiple order delays",
            "Merchant escalations increasing"
          ],
          affectedSystems: ["Global SLA Monitor", "Regional Dashboard", "Merchant Portal"],
          merchantImpact: "Risk of contract penalties and merchant churn",
          nextSteps: [
            "Immediate performance review",
            "Deploy additional resources",
            "Implement recovery plan",
            "Executive escalation if needed"
          ]
        }
      },
      {
        id: 2,
        title: "System integration failure",
        description: "Merchant data sync failing for new POS vendor integration",
        itemsAffected: 23,
        time: "1 hour ago",
        priority: "HIGH",
        icon: Monitor,
        urgency: "high",
        category: "System Integration",
        location: "Data Center",
        assignedTo: "IT Operations Team",
        impact: "New merchant onboarding blocked",
        estimatedResolutionTime: "3 hours",
        details: {
          symptoms: [
            "API integration errors",
            "Data sync failures",
            "Merchant profiles incomplete"
          ],
          affectedSystems: ["Integration Hub", "Merchant Database", "POS Vendor API"],
          merchantImpact: "New merchants cannot complete onboarding process",
          nextSteps: [
            "Debug API connection issues",
            "Verify data mapping",
            "Test integration thoroughly",
            "Resume sync processes"
          ]
        }
      },
      {
        id: 3,
        title: "Multi-site compliance audit",
        description: "Quarterly compliance audit identifies 3 warehouses requiring immediate action",
        itemsAffected: 3,
        time: "2 hours ago",
        priority: "CRITICAL",
        icon: Shield,
        urgency: "critical",
        category: "Compliance Management",
        location: "Corporate Office",
        assignedTo: "Compliance Team",
        impact: "Regulatory compliance at risk",
        estimatedResolutionTime: "24 hours",
        details: {
          symptoms: [
            "Safety protocol violations",
            "Documentation gaps",
            "Training records incomplete"
          ],
          affectedSystems: ["Compliance Dashboard", "Training System", "Audit Platform"],
          merchantImpact: "Risk of regulatory fines and service interruption",
          nextSteps: [
            "Immediate site visits",
            "Corrective action plans",
            "Emergency training sessions",
            "Documentation updates"
          ]
        }
      },
      {
        id: 4,
        title: "Network infrastructure alert",
        description: "Primary data center connection experiencing intermittent outages",
        itemsAffected: 8,
        time: "5 hours ago",
        priority: "HIGH",
        icon: Activity,
        urgency: "high",
        category: "Infrastructure",
        location: "Primary Data Center",
        assignedTo: "Network Operations",
        impact: "All warehouse operations at risk",
        estimatedResolutionTime: "6 hours",
        details: {
          symptoms: [
            "Intermittent connection drops",
            "Increased latency",
            "System timeouts"
          ],
          affectedSystems: ["WMS", "Inventory System", "Order Management", "Communication"],
          merchantImpact: "Potential service disruptions across all locations",
          nextSteps: [
            "Activate backup connections",
            "Contact ISP for resolution",
            "Monitor system performance",
            "Prepare contingency plans"
          ]
        }
      }
    ]
  };
  return alertsData[role];
};

export function CriticalAlerts({ currentRole, timePeriod }: CriticalAlertsProps) {
  const [pageIsLoading, setPageIsLoading] = useState(false);
  const [pageError, setPageError] = useState<Error | null>(null);

  const [alerts, setAlerts] = useState(getRoleSpecificAlerts(currentRole));

  // Update alerts when role changes
  useEffect(() => {
    setAlerts(getRoleSpecificAlerts(currentRole));
  }, [currentRole]);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [viewMode, setViewMode] = useState<"detail" | "resolve" | "all" | null>(null);
  const [openedFromAll, setOpenedFromAll] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resolutionData, setResolutionData] = useState({
    action: "",
    notes: "",
    assignTo: "",
    priority: "",
    dueDate: "",
    notifyStakeholders: false
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case "CRITICAL":
        return {
          badge: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800",
          border: "border-red-200 dark:border-red-800",
          accent: "bg-transparent dark:bg-red-950/20"
        };
      case "HIGH":
        return {
          badge: "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800",
          border: "border-orange-200 dark:border-orange-800",
          accent: "bg-transparent dark:bg-orange-950/20"
        };
      default:
        return {
          badge: "bg-muted text-foreground border-border",
          border: "border-border",
          accent: "bg-muted"
        };
    }
  };

  const handleViewAlert = (alert: Alert, fromAll: boolean = false) => {
    setSelectedAlert(alert);
    setOpenedFromAll(fromAll || viewMode === "all");
    setViewMode("detail");
  };

  const handleResolveAlert = (alert: Alert, fromAll: boolean = false) => {
    setSelectedAlert(alert);
    setOpenedFromAll(fromAll || viewMode === "all");
    setViewMode("resolve");
    setResolutionData({
      action: "",
      notes: "",
      assignTo: "",
      priority: alert.priority,
      dueDate: "",
      notifyStakeholders: false
    });
  };

  const handleViewAll = () => {
    setOpenedFromAll(false);
    setViewMode("all");
  };

  const handleDialogClose = () => {
    // If detail/resolve was opened from "all" view, return to "all" view
    if (openedFromAll && (viewMode === "detail" || viewMode === "resolve")) {
      setViewMode("all");
      setSelectedAlert(null);
      setOpenedFromAll(false);
    } else {
      setViewMode(null);
      setSelectedAlert(null);
      setOpenedFromAll(false);
    }
  };

  const handleResolveSubmit = async () => {
    if (!selectedAlert) return;

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Remove resolved alert from list
    setAlerts(prev => prev.filter(alert => alert.id !== selectedAlert.id));

    setIsLoading(false);

    // If resolve was opened from "all" view, return to "all" view
    if (openedFromAll) {
      setViewMode("all");
      setOpenedFromAll(false);
    } else {
      setViewMode(null);
    }
    setSelectedAlert(null);
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === "all" || alert.priority === filterPriority;
    const matchesCategory = filterCategory === "all" || alert.category === filterCategory;

    return matchesSearch && matchesPriority && matchesCategory;
  });

  const categories = [...new Set(alerts.map(alert => alert.category))];

  const getDialogTitle = () => {
    switch (viewMode) {
      case "detail": return "Alert Details";
      case "resolve": return "Resolve Alert";
      case "all": return "All Critical Alerts";
      default: return "Critical Alerts";
    }
  };

  const renderAlertDetail = () => {
    if (!selectedAlert) return null;

    const priorityStyles = getPriorityStyles(selectedAlert.priority);

    return (
      <div className="space-y-6">
        {/* Alert Overview Card */}
        <Card className="border-border/60">
          <CardTitle className="flex items-center gap-2 text-base p-0">
            <div className="w-8 h-8 bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900/30 dark:to-orange-900/30 rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>
            Alert Overview
          </CardTitle>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{selectedAlert.title}</h3>
              <p className="text-sm text-muted-foreground">{selectedAlert.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Affected</span>
                </div>
                <p className="text-lg font-bold text-foreground">{selectedAlert.itemsAffected}</p>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Location</span>
                </div>
                <p className="text-sm text-foreground">{selectedAlert.location || "Not specified"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alert Details Card */}
        {selectedAlert.details && (
          <Card className="border-border/60">
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
              Details & Impact
            </CardTitle>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground mb-2 block">Symptoms</Label>
                <ul className="space-y-1">
                  {selectedAlert.details.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      {symptom}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground mb-2 block">Merchant Impact</Label>
                <p className="text-sm text-foreground bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                  {selectedAlert.details.merchantImpact}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  const renderResolveForm = () => {
    if (!selectedAlert) return null;

    return (
      <div className="space-y-6">
        {/* Resolution Action Card */}
        <CardTitle className="flex items-center gap-2 text-base">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
            <Wrench className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          Resolution Action
        </CardTitle>
        <CardContent className="space-y-4">
          <RadioGroup
            value={resolutionData.action}
            onValueChange={(value) => setResolutionData(prev => ({ ...prev, action: value }))}
            className="space-y-3"
          >
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="immediate" id="immediate" className="border-2 border-gray-400 text-primary" />
              <Label htmlFor="immediate" className="text-sm text-foreground cursor-pointer">
                Take immediate action
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="escalate" id="escalate" className="border-2 border-gray-400 text-primary" />
              <Label htmlFor="escalate" className="text-sm text-foreground cursor-pointer">
                Escalate to next level
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="assign" id="assign" className="border-2 border-gray-400 text-primary" />
              <Label htmlFor="assign" className="text-sm text-foreground cursor-pointer">
                Assign to team member
              </Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="schedule" id="schedule" className="border-2 border-gray-400 text-primary" />
              <Label htmlFor="schedule" className="text-sm text-foreground cursor-pointer">
                Schedule for later
              </Label>
            </div>
          </RadioGroup>

          {/* Conditional Fields */}
          {resolutionData.action === "assign" && (
            <div className="space-y-2 pt-2">
              <Label htmlFor="assignTo" className="text-sm font-medium text-muted-foreground">
                Assign To
              </Label>
              <Select
                value={resolutionData.assignTo}
                onValueChange={(value) => setResolutionData(prev => ({ ...prev, assignTo: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select team member" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="john-smith">John Smith</SelectItem>
                  <SelectItem value="sarah-johnson">Sarah Johnson</SelectItem>
                  <SelectItem value="mike-davis">Mike Davis</SelectItem>
                  <SelectItem value="emily-chen">Emily Chen</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {(resolutionData.action === "schedule" || resolutionData.action === "assign") && (
            <div className="space-y-2">
              <Label htmlFor="dueDate" className="text-sm font-medium text-muted-foreground">
                Due Date
              </Label>
              <Input
                id="dueDate"
                type="datetime-local"
                value={resolutionData.dueDate}
                onChange={(e) => setResolutionData(prev => ({ ...prev, dueDate: e.target.value }))}
              />
            </div>
          )}

          {/* Notification Checkbox */}
          <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
            <Checkbox
              id="notify"
              checked={resolutionData.notifyStakeholders}
              onCheckedChange={(checked) =>
                setResolutionData(prev => ({ ...prev, notifyStakeholders: checked as boolean }))
              }
              className="mt-0.5"
            />
            <div className="space-y-1">
              <Label htmlFor="notify" className="text-sm font-medium text-foreground cursor-pointer">
                Notify stakeholders of resolution
              </Label>
              <p className="text-xs text-muted-foreground">
                Send notification to relevant team members and stakeholders about the resolution status.
              </p>
            </div>
          </div>
        </CardContent>
      </div>
    );
  };

  const renderAllAlerts = () => {
    return (
      <div className="space-y-6">
        {/* Alerts List */}
        {filteredAlerts.map((alert) => {
          const priorityStyles = getPriorityStyles(alert.priority);

          return (
            <Card key={alert.id} className={`border ${priorityStyles.border} hover:shadow-md transition-shadow`}>
              <CardContent>
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground mb-1">{alert.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {alert.itemsAffected} affected
                        </span>
                        {alert.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {alert.location}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewAlert(alert)}
                          className="text-xs"
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleResolveAlert(alert)}
                          className="text-xs bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
                        >
                          Resolve
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError} minHeight="auto">
    <>
      <Accordion type="single" collapsible defaultValue="alerts" className="w-full">
        <AccordionItem value="alerts" className="border border-border bg-card rounded-lg shadow-sm">
          <AccordionTrigger className="group px-6 py-3 hover:no-underline bg-muted hover:bg-muted/50 rounded-t-lg [&[data-state=open]]:rounded-t-lg [&[data-state=closed]]:rounded-lg [&>svg]:hidden">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <h3 className="font-semibold text-foreground leading-none">Critical Alerts</h3>
                <Badge variant="secondary" className="bg-transparent dark:bg-red-950/20 text-red-700 border-red-200 dark:border-red-800 px-2 py-0.5 leading-none">
                  {alerts.length}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="h-7 px-2 leading-none flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewAll();
                  }}
                >
                  View All
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0">
            {/* Alert Cards - Horizontal Scrollable Container */}
            <div className="flex gap-6 p-6 overflow-x-auto scrollbar-hide">
              {alerts.slice(0, 4).map((alert) => {
                const priorityStyles = getPriorityStyles(alert.priority);

                return (
                  <Card
                    key={alert.id}
                    className={`bg-card border ${priorityStyles.border} shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] relative flex-shrink-0 justify-between w-[280px] sm:w-[320px]`}
                  >
                    <CardHeader>
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-foreground leading-tight line-clamp-2 flex-1 text-sm">
                            {alert.title}
                          </h4>
                          <Badge
                            variant="secondary"
                            className={`${priorityStyles.badge} px-1.5 py-0.5 text-xs leading-none flex-shrink-0`}
                          >
                            {alert.priority}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground leading-tight line-clamp-2 text-xs">
                          {alert.description}
                        </p>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-2">
                        {/* Alert Meta Info */}
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs">{alert.time}</span>
                          </div>
                          {alert.itemsAffected > 0 && (
                            <div className="flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              <span className="text-xs">{alert.itemsAffected} affected</span>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 h-7 text-xs hover:bg-muted border-border px-2"
                            onClick={() => handleViewAlert(alert)}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            className={`flex-1 h-7 text-xs px-2 ${
                              alert.priority === 'CRITICAL'
                                ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-sm shadow-red-500/20'
                                : 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90 text-white shadow-sm shadow-indigo-500/20'
                            }`}
                            onClick={() => handleResolveAlert(alert)}
                          >
                            Resolve
                            <ArrowRight className="w-3 h-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Alert Detail/Resolution Dialog */}
      <Dialog open={viewMode !== null} onOpenChange={handleDialogClose}>
        <DialogContent className="max-w-3xl max-h-[90vh] p-0">
          <DialogHeader className="border-b px-6 py-4">
            <DialogTitle className="flex items-center gap-2">
              {viewMode === "detail" && <Eye className="w-5 h-5 text-primary" />}
              {viewMode === "resolve" && <Wrench className="w-5 h-5 text-primary" />}
              {viewMode === "all" && <AlertTriangle className="w-5 h-5 text-primary" />}
              {getDialogTitle()}
            </DialogTitle>
            <DialogDescription>
              {viewMode === "detail" && "Review alert information and impact details"}
              {viewMode === "resolve" && "Take action to resolve this critical alert"}
              {viewMode === "all" && "Manage all critical alerts in your system"}
            </DialogDescription>
          </DialogHeader>

          {/* Scrollable Content */}
          <div className="overflow-y-auto flex-1">
            <div className="p-6 space-y-4">
              {viewMode === "detail" && renderAlertDetail()}
              {viewMode === "resolve" && renderResolveForm()}
              {viewMode === "all" && renderAllAlerts()}
            </div>
          </div>

          {/* Fixed Footer - Only for Resolve View */}
          {viewMode === "resolve" && (
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t">
              <Button
                onClick={handleResolveSubmit}
                disabled={!resolutionData.action || !resolutionData.notes || isLoading}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Resolving...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Resolve Alert
                  </>
                )}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
    </AsyncDataContainer>
  );
}
