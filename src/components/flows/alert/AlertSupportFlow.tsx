import React, { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Textarea } from "../../ui/textarea";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Alert, AlertDescription } from "../../ui/alert";
import { Checkbox } from "../../ui/checkbox";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Eye,
  MessageSquare, 
  AlertTriangle, 
  Clock, 
  User, 
  Phone, 
  Mail,
  FileText,
  Save,
  RefreshCw,
  Send,
  CheckCircle,
  Bell,
  Settings,
  Target,
  Activity,
  Zap,
  Shield,
  TrendingUp,
  Upload,
  Download,
  ExternalLink,
  Copy,
  Paperclip,
  Calendar,
  Users,
  Headphones,
  Info
} from "lucide-react";
import { UserRole } from "../../../App";

interface SupportAlertData {
  id?: number | string;
  timestamp?: string;
  title?: string;
  description?: string;
  severity?: string;
  resolved?: boolean;
  action?: string;
  systemAffected?: string;
  priority?: string;
  category?: string;
  occurrenceCount?: number;
  lastOccurrence?: string;
  firstOccurrence?: string;
  affectedUsers?: number;
  estimatedImpact?: string;
  relatedMetrics?: Record<string, unknown>;
  [key: string]: unknown;
}

interface AlertSupportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  alertData?: SupportAlertData;
}

type SupportStep = 'contact-type' | 'ticket-details' | 'attach-data' | 'review-submit' | 'confirmation';

export function AlertSupportFlow({ onBack, onClose, currentRole, alertData }: AlertSupportFlowProps) {
  const [currentStep, setSupportStep] = useState<SupportStep>('contact-type');
  const [contactMethod, setContactMethod] = useState<string>("");
  const [priority, setPriority] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [attachSystemData, setAttachSystemData] = useState(true);
  const [attachLogs, setAttachLogs] = useState(true);
  const [attachMetrics, setAttachMetrics] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock alert data if not provided, with defensive fallbacks
  const defaultAlert = {
    id: 1,
    timestamp: "14:20:15",
    title: "High Queue Length Detected",
    description: "Processing queue has reached 12 items",
    severity: "warning",
    resolved: false,
    action: "Consider adding more processing resources",
    systemAffected: "Document Processing Engine",
    priority: "high",
    category: "Performance",
    occurrenceCount: 3,
    lastOccurrence: "14:20:15",
    firstOccurrence: "13:45:30",
    affectedUsers: 45,
    estimatedImpact: "Medium"
  };

  // Merge with provided alert data and ensure required fields exist
  const alert = {
    ...defaultAlert,
    ...alertData,
    // Ensure required fields have fallbacks
    systemAffected: alertData?.systemAffected || "System Component",
    priority: alertData?.priority || "medium",
    category: alertData?.category || "General",
    occurrenceCount: alertData?.occurrenceCount || 1,
    lastOccurrence: alertData?.lastOccurrence || alertData?.timestamp || "Unknown",
    firstOccurrence: alertData?.firstOccurrence || alertData?.timestamp || "Unknown",
    affectedUsers: alertData?.affectedUsers || 0,
    estimatedImpact: alertData?.estimatedImpact || "Low"
  };

  const contactMethods = [
    { 
      value: "phone", 
      label: "Phone Support", 
      description: "Immediate assistance via phone",
      availability: "24/7 for critical issues",
      responseTime: "Immediate"
    },
    { 
      value: "email", 
      label: "Email Support", 
      description: "Detailed technical support via email",
      availability: "Business hours",
      responseTime: "2-4 hours"
    },
    { 
      value: "chat", 
      label: "Live Chat", 
      description: "Real-time chat with support team",
      availability: "Business hours",
      responseTime: "5-10 minutes"
    },
    { 
      value: "escalation", 
      label: "Engineering Escalation", 
      description: "Direct escalation to engineering team",
      availability: "24/7 for critical issues",
      responseTime: "30-60 minutes"
    }
  ];

  const priorityLevels = [
    { value: "critical", label: "Critical", description: "System down, major impact" },
    { value: "high", label: "High", description: "Significant impact on operations" },
    { value: "medium", label: "Medium", description: "Moderate impact, workaround available" },
    { value: "low", label: "Low", description: "Minor issue, no immediate impact" }
  ];

  const supportCategories = [
    { value: "system-alert", label: "System Alert", description: "Issues related to system alerts" },
    { value: "performance", label: "Performance", description: "System performance problems" },
    { value: "configuration", label: "Configuration", description: "System configuration issues" },
    { value: "bug-report", label: "Bug Report", description: "Software bugs or errors" },
    { value: "feature-request", label: "Feature Request", description: "Request for new features" },
    { value: "other", label: "Other", description: "Other technical issues" }
  ];

  const systemData = {
    alertId: `ALT-${alert.id.toString().padStart(3, '0')}`,
    timestamp: alert.timestamp,
    severity: alert.severity,
    systemAffected: alert.systemAffected,
    occurrenceCount: alert.occurrenceCount,
    currentMetrics: alert.relatedMetrics || {
      queueLength: 12,
      processingTime: "4.2 min",
      errorRate: "0.3%",
      throughput: "1.8 docs/min"
    }
  };

  const handleSubmitTicket = async () => {
    setIsSubmitting(true);
    
    // Generate ticket ID
    const newTicketId = `SUP-${Date.now().toString().slice(-6)}`;
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setTicketId(newTicketId);
    setIsSubmitting(false);
    setSupportStep('confirmation');
  };

  const renderContactTypeStep = () => (
    <div className="space-y-6">
      {/* Alert Context */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Alert Requiring Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <h4 className="font-semibold text-yellow-900 mb-1">{alert.title}</h4>
            <p className="text-yellow-800 dark:text-yellow-400 text-sm mb-2">{alert.description}</p>
            <div className="flex gap-4 text-xs text-yellow-700">
              <span>Severity: {alert.severity.toUpperCase()}</span>
              <span>System: {alert.systemAffected}</span>
              <span>Occurrences: {alert.occurrenceCount}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Method Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Headphones className="w-4 h-4" />
            Choose Contact Method
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {contactMethods.map((method) => (
              <div
                key={method.value}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  contactMethod === method.value 
                    ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                    : 'border-border hover:border-border'
                }`}
                onClick={() => setContactMethod(method.value)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{method.label}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{method.description}</p>
                    <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Available: {method.availability}</span>
                      <span>Response: {method.responseTime}</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      contactMethod === method.value 
                        ? 'border-blue-500 bg-transparent dark:bg-blue-950/200' 
                        : 'border-border'
                    }`}>
                      {contactMethod === method.value && (
                        <div className="w-full h-full rounded-full bg-card scale-50" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Priority Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            Priority Level
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger>
              <SelectValue placeholder="Select the urgency level for this issue" />
            </SelectTrigger>
            <SelectContent>
              {priorityLevels.map((level) => (
                <SelectItem key={level.value} value={level.value}>
                  <div className="flex flex-col">
                    <span className="font-medium">{level.label}</span>
                    <span className="text-sm text-muted-foreground">{level.description}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {priority && (
            <div className={`mt-3 p-3 rounded-lg border ${
              priority === 'high' ? 'bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800' :
              priority === 'high' ? 'bg-transparent dark:bg-orange-950/20 border-orange-200 dark:border-orange-800' :
              priority === 'medium' ? 'bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800' :
              'bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800'
            }`}>
              <p className="text-sm">
                <strong>Expected Response:</strong> {
                  priority === 'high' ? 'Immediate (15 minutes)' :
                  priority === 'high' ? 'Within 1 hour' :
                  priority === 'medium' ? 'Within 4 hours' :
                  'Within 24 hours'
                }
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderTicketDetailsStep = () => (
    <div className="space-y-6">
      {/* Support Category */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Support Category
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select the type of support needed" />
            </SelectTrigger>
            <SelectContent>
              {supportCategories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  <div className="flex flex-col">
                    <span className="font-medium">{cat.label}</span>
                    <span className="text-sm text-muted-foreground">{cat.description}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Subject Line */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Issue Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Subject Line <span className="text-red-500">*</span>
              </label>
              <Input
                placeholder="Brief summary of the issue"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={!subject.trim() ? 'border-red-300' : ''}
              />
              {!subject.trim() && (
                <p className="text-sm text-red-600 mt-1">Subject line is required</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Detailed Description <span className="text-red-500">*</span>
              </label>
              <Textarea
                placeholder="Provide detailed information about the issue, including:
- What happened?
- When did it occur?
- What was the expected behavior?
- What troubleshooting steps have you tried?
- Any error messages or relevant details"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={8}
                className={!description.trim() ? 'border-red-300' : ''}
              />
              {!description.trim() && (
                <p className="text-sm text-red-600 mt-1">Detailed description is required</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {contactMethod === 'phone' ? <Phone className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              {contactMethod === 'phone' ? 'Phone Number' : 'Email Address'} <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder={
                contactMethod === 'phone' 
                  ? "Enter your phone number for callback"
                  : "Enter your email address for updates"
              }
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
              className={!contactInfo.trim() ? 'border-red-300' : ''}
            />
            {!contactInfo.trim() && (
              <p className="text-sm text-red-600 mt-1">Contact information is required</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAttachDataStep = () => (
    <div className="space-y-6">
      {/* System Data Attachment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Paperclip className="w-4 h-4" />
            Attach Supporting Data
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Attaching relevant system data will help our support team diagnose and resolve your issue faster.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="system-data"
                  checked={attachSystemData}
                  onCheckedChange={(checked) => setAttachSystemData(checked === true)}
                />
                <label htmlFor="system-data" className="flex-1">
                  <div className="font-medium">Alert System Data</div>
                  <div className="text-sm text-muted-foreground">Alert details, timeline, and current status</div>
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="logs"
                  checked={attachLogs}
                  onCheckedChange={(checked) => setAttachLogs(checked === true)}
                />
                <label htmlFor="logs" className="flex-1">
                  <div className="font-medium">System Logs</div>
                  <div className="text-sm text-muted-foreground">Recent system logs around the time of the alert</div>
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="metrics"
                  checked={attachMetrics}
                  onCheckedChange={(checked) => setAttachMetrics(checked === true)}
                />
                <label htmlFor="metrics" className="flex-1">
                  <div className="font-medium">Performance Metrics</div>
                  <div className="text-sm text-muted-foreground">System performance data and trends</div>
                </label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Preview */}
      {(attachSystemData || attachLogs || attachMetrics) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Data Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attachSystemData && (
                <div className="p-3 bg-muted border rounded-lg">
                  <h4 className="font-medium text-sm mb-2">Alert System Data</h4>
                  <div className="text-xs font-mono text-muted-foreground">
                    <pre>{JSON.stringify(systemData, null, 2)}</pre>
                  </div>
                </div>
              )}

              {attachLogs && (
                <div className="p-3 bg-muted border rounded-lg">
                  <h4 className="font-medium text-sm mb-2">System Logs (Last 1 hour)</h4>
                  <div className="text-xs text-muted-foreground">
                    <p>2024-01-15 14:20:15 [WARN] Queue length exceeded threshold: 12 items</p>
                    <p>2024-01-15 14:19:45 [INFO] Processing document: business_license.pdf</p>
                    <p>2024-01-15 14:19:30 [INFO] Queue status: 10 items pending</p>
                    <p>2024-01-15 14:18:15 [INFO] Document completed: menu_images.zip</p>
                    <p className="text-muted-foreground">... (additional log entries will be included)</p>
                  </div>
                </div>
              )}

              {attachMetrics && (
                <div className="p-3 bg-muted border rounded-lg">
                  <h4 className="font-medium text-sm mb-2">Performance Metrics</h4>
                  <div className="text-xs text-muted-foreground">
                    <p>CPU Usage: 34% | Memory: 56% | Storage: 78%</p>
                    <p>Throughput: 2.3 docs/min | Error Rate: 0.2%</p>
                    <p>Queue Length: 12 items | Avg Processing: 3.2 min</p>
                    <p className="text-muted-foreground">... (additional metrics will be included)</p>
                  </div>
                </div>
              )}
            </div>

            <Alert className="mt-4">
              <Info className="h-4 w-4" />
              <AlertDescription>
                All attached data will be securely transmitted and handled according to our privacy policy. 
                No sensitive merchant data will be included.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderReviewSubmitStep = () => (
    <div className="space-y-6">
      {/* Ticket Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Support Ticket Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Contact Method</p>
                <p className="font-medium">
                  {contactMethods.find(m => m.value === contactMethod)?.label}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Priority</p>
                <Badge className={
                  priority === 'high' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                  priority === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                  priority === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                  'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
                }>
                  {priority?.toUpperCase()}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-medium">
                  {supportCategories.find(c => c.value === category)?.label}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Contact Info</p>
                <p className="font-medium">{contactInfo}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Subject</p>
              <p className="font-medium">{subject}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Description</p>
              <div className="p-3 bg-muted border rounded-lg">
                <p className="text-sm whitespace-pre-wrap">{description}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alert Context */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Related Alert
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-3 bg-transparent dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <h4 className="font-semibold text-yellow-900">{alert.title}</h4>
            <p className="text-yellow-800 dark:text-yellow-400 text-sm">{alert.description}</p>
            <div className="flex gap-4 mt-2 text-xs text-yellow-700">
              <span>ID: ALT-{alert.id.toString().padStart(3, '0')}</span>
              <span>Severity: {alert.severity.toUpperCase()}</span>
              <span>System: {alert.systemAffected}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attached Data Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Paperclip className="w-4 h-4" />
            Attached Data
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {attachSystemData && (
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Alert system data</span>
              </div>
            )}
            {attachLogs && (
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>System logs</span>
              </div>
            )}
            {attachMetrics && (
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Performance metrics</span>
              </div>
            )}
            {!attachSystemData && !attachLogs && !attachMetrics && (
              <p className="text-sm text-muted-foreground">No additional data will be attached</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Expected Response */}
      <Alert>
        <Clock className="h-4 w-4" />
        <AlertDescription>
          <strong>Expected Response Time:</strong> {
            priority === 'high' ? 'Within 15 minutes' :
            priority === 'high' ? 'Within 1 hour' :
            priority === 'medium' ? 'Within 4 hours' :
            'Within 24 hours'
          } via {contactMethods.find(m => m.value === contactMethod)?.label.toLowerCase()}
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderConfirmationStep = () => (
    <div className="space-y-6">
      <Card>
        <CardContent className="text-center p-8">
          <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Support Ticket Created Successfully!
          </h3>
          <p className="text-muted-foreground mb-4">
            Your support request has been submitted and assigned ticket ID: <strong>{ticketId}</strong>
          </p>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Support team has been notified</p>
            <p>• You will receive updates via {contactMethod === 'phone' ? 'phone' : 'email'}</p>
            <p>• Expected response within {
              priority === 'high' ? '15 minutes' :
              priority === 'high' ? '1 hour' :
              priority === 'medium' ? '4 hours' :
              '24 hours'
            }</p>
            <p>• Reference your ticket ID for all communications</p>
          </div>
        </CardContent>
      </Card>

      {/* Ticket Details */}
      <Card>
        <CardHeader>
          <CardTitle>Ticket Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Ticket ID</p>
                <div className="flex items-center gap-2">
                  <p className="font-medium font-mono">{ticketId}</p>
                  <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(ticketId)}>
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Created</p>
                <p className="font-medium">{new Date().toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Priority</p>
                <Badge className={
                  priority === 'high' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                  priority === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                  priority === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                  'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
                }>
                  {priority?.toUpperCase()}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">Open</Badge>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Subject</p>
              <p className="font-medium">{subject}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Next Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-blue-600">1</span>
              </div>
              <div>
                <p className="font-medium">Ticket Assignment</p>
                <p className="text-sm text-muted-foreground">Your ticket will be assigned to the appropriate support specialist</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-blue-600">2</span>
              </div>
              <div>
                <p className="font-medium">Initial Response</p>
                <p className="text-sm text-muted-foreground">You'll receive an initial response acknowledging your ticket</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-blue-600">3</span>
              </div>
              <div>
                <p className="font-medium">Investigation & Resolution</p>
                <p className="text-sm text-muted-foreground">Our team will investigate and work on resolving your issue</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'contact-type': return renderContactTypeStep();
      case 'ticket-details': return renderTicketDetailsStep();
      case 'attach-data': return renderAttachDataStep();
      case 'review-submit': return renderReviewSubmitStep();
      case 'confirmation': return renderConfirmationStep();
      default: return renderContactTypeStep();
    }
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 'contact-type': return contactMethod && priority;
      case 'ticket-details': return category && subject.trim() && description.trim() && contactInfo.trim();
      case 'attach-data': return true;
      case 'review-submit': return true;
      default: return false;
    }
  };

  const getNextStepLabel = () => {
    switch (currentStep) {
      case 'contact-type': return 'Continue';
      case 'ticket-details': return 'Continue';
      case 'attach-data': return 'Review & Submit';
      case 'review-submit': return 'Submit Ticket';
      default: return 'Next';
    }
  };

  const handleNextStep = () => {
    switch (currentStep) {
      case 'contact-type': setSupportStep('ticket-details'); break;
      case 'ticket-details': setSupportStep('attach-data'); break;
      case 'attach-data': setSupportStep('review-submit'); break;
      case 'review-submit': handleSubmitTicket(); break;
    }
  };

  const handlePreviousStep = () => {
    switch (currentStep) {
      case 'ticket-details': setSupportStep('contact-type'); break;
      case 'attach-data': setSupportStep('ticket-details'); break;
      case 'review-submit': setSupportStep('attach-data'); break;
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {currentStep === 'confirmation' ? 'Support Ticket Created' : 'Contact Support'}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {currentStep === 'contact-type' && 'Choose how you\'d like to receive support'}
                {currentStep === 'ticket-details' && 'Provide details about your issue'}
                {currentStep === 'attach-data' && 'Include supporting system data'}
                {currentStep === 'review-submit' && 'Review your support request'}
                {currentStep === 'confirmation' && 'Your support request has been submitted'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {currentStep !== 'confirmation' && (
              <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                Step {['contact-type', 'ticket-details', 'attach-data', 'review-submit'].indexOf(currentStep) + 1} of 4
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Footer */}
      {currentStep !== 'confirmation' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div>
              {currentStep !== 'contact-type' && (
                <Button variant="outline" onClick={handlePreviousStep}>
                  Previous Step
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleNextStep}
                disabled={!canProceedToNextStep() || isSubmitting}
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Creating Ticket...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    {getNextStepLabel()}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
