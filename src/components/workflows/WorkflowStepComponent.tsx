import { useState } from "react";
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Package, 
  QrCode, 
  MapPin, 
  Camera,
  FileText,
  Printer,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  Eye,
  Edit,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Alert, AlertDescription } from "../ui/alert";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";

interface WorkflowStepProps {
  stepId: string;
  title: string;
  description: string;
  status: "pending" | "active" | "completed" | "blocked" | "error";
  estimatedTime?: number;
  elapsedTime?: number;
  slaStatus?: "on-time" | "warning" | "breach";
  items?: WorkflowStepItem[];
  onStepComplete?: () => void;
  onStepStart?: () => void;
  onItemAction?: (itemId: string, action: string, data?: Record<string, unknown>) => void;
  onReportIssue?: (issue: WorkflowIssue) => void;
  allowUserActions?: boolean;
  customActions?: WorkflowAction[];
}

interface WorkflowStepItem {
  id: string;
  name: string;
  description?: string;
  location?: string;
  quantity?: number;
  status: "pending" | "in-progress" | "completed" | "blocked" | "issue";
  scanned?: boolean;
  packed?: boolean;
  issues?: WorkflowIssue[];
}

interface WorkflowIssue {
  id: string;
  type: "missing" | "damaged" | "expired" | "wrong-item" | "quality" | "other";
  description: string;
  severity: "low" | "medium" | "high";
  reportedAt: string;
  reportedBy: string;
  status: "reported" | "investigating" | "resolved" | "escalated";
  photos?: string[];
}

interface WorkflowAction {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  variant: "default" | "secondary" | "destructive" | "outline" | "ghost" | "link";
  action: () => void;
  enabled: boolean;
}

export function WorkflowStepComponent({
  stepId,
  title,
  description,
  status,
  estimatedTime,
  elapsedTime,
  slaStatus,
  items = [],
  onStepComplete,
  onStepStart,
  onItemAction,
  onReportIssue,
  allowUserActions = true,
  customActions = []
}: WorkflowStepProps) {
  const [scannerActive, setScannerActive] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [issueDialog, setIssueDialog] = useState<{
    open: boolean;
    itemId: string | null;
    type: string;
    description: string;
  }>({
    open: false,
    itemId: null,
    type: "",
    description: ""
  });

  const getStatusColor = (stepStatus: string) => {
    switch (stepStatus) {
      case "completed": return "border-green-500 bg-transparent dark:bg-green-950/20";
      case "active": return "border-blue-500 bg-transparent dark:bg-blue-950/20";
      case "pending": return "border-border bg-muted";
      case "blocked": return "border-orange-500 bg-transparent dark:bg-orange-950/20";
      case "error": return "border-red-500 bg-transparent dark:bg-red-950/20";
      default: return "border-border bg-muted";
    }
  };

  const getStatusIcon = (stepStatus: string) => {
    switch (stepStatus) {
      case "completed": return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "active": return <Play className="w-5 h-5 text-blue-600" />;
      case "pending": return <Clock className="w-5 h-5 text-muted-foreground" />;
      case "blocked": return <Pause className="w-5 h-5 text-orange-500" />;
      case "error": return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getSLAColor = (sla?: string) => {
    switch (sla) {
      case "on-time": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "warning": return "text-yellow-600 bg-transparent dark:bg-yellow-950/30";
      case "breach": return "text-red-600 bg-transparent dark:bg-red-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getItemStatusColor = (itemStatus: string) => {
    switch (itemStatus) {
      case "completed": return "border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20";
      case "in-progress": return "border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20";
      case "pending": return "border-border bg-muted";
      case "blocked": return "border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20";
      case "issue": return "border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20";
      default: return "border-border bg-muted";
    }
  };

  const handleStartStep = () => {
    if (onStepStart) {
      onStepStart();
    }
    toast.info(`Started: ${title}`, {
      description: description
    });
  };

  const handleCompleteStep = () => {
    if (onStepComplete) {
      onStepComplete();
    }
    toast.success(`Completed: ${title}`, {
      description: "Step has been marked as completed"
    });
  };

  const handleScanItem = (itemId: string) => {
    setSelectedItem(itemId);
    setScannerActive(true);
    
    // Simulate scanning process
    setTimeout(() => {
      setScannerActive(false);
      setSelectedItem(null);
      
      if (onItemAction) {
        onItemAction(itemId, "scan", { timestamp: new Date().toISOString() });
      }
      
      toast.success("Item scanned successfully", {
        description: "Item has been verified and logged"
      });
    }, 2000);
  };

  const handleReportIssue = () => {
    if (!issueDialog.itemId || !issueDialog.type || !issueDialog.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    const issue: WorkflowIssue = {
      id: `ISS-${Date.now()}`,
      type: issueDialog.type as any,
      description: issueDialog.description,
      severity: "medium",
      reportedAt: new Date().toISOString(),
      reportedBy: "Current User",
      status: "reported"
    };

    if (onReportIssue) {
      onReportIssue(issue);
    }

    if (onItemAction && issueDialog.itemId) {
      onItemAction(issueDialog.itemId, "report-issue", issue as unknown as Record<string, unknown>);
    }

    setIssueDialog({ open: false, itemId: null, type: "", description: "" });

    toast.warning("Issue reported", {
      description: "Manager has been notified of the issue"
    });
  };

  const calculateProgress = () => {
    if (items.length === 0) return status === "completed" ? 100 : 0;
    
    const completedItems = items.filter(item => item.status === "completed").length;
    return (completedItems / items.length) * 100;
  };

  const getTimeRemaining = () => {
    if (!estimatedTime || !elapsedTime) return null;
    
    const remaining = estimatedTime - elapsedTime;
    return remaining > 0 ? remaining : 0;
  };

  return (
    <Card className={`border-2 ${getStatusColor(status)} transition-all duration-200`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getStatusIcon(status)}
            <div>
              <CardTitle className="flex items-center gap-2">
                {title}
                {slaStatus && (
                  <Badge className={getSLAColor(slaStatus)} variant="secondary">
                    {slaStatus}
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </div>
          
          {estimatedTime && elapsedTime && (
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">
                {elapsedTime}/{estimatedTime} min
              </div>
              <div className="text-xs text-muted-foreground">
                {getTimeRemaining()}m remaining
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {items.length > 0 && (
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm text-muted-foreground">
                {Math.round(calculateProgress())}%
              </span>
            </div>
            <Progress value={calculateProgress()} className="h-2" />
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* SLA Warning */}
        {slaStatus === "warning" && (
          <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-yellow-800 dark:text-yellow-400">
              <strong>SLA Warning:</strong> Step is approaching time limit. 
              {getTimeRemaining() && ` ${getTimeRemaining()} minutes remaining.`}
            </AlertDescription>
          </Alert>
        )}

        {slaStatus === "breach" && (
          <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-800 dark:text-red-400">
              <strong>SLA Breach:</strong> Step has exceeded allocated time limit.
            </AlertDescription>
          </Alert>
        )}

        {/* Items List */}
        {items.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Items</h4>
            <div className="space-y-2">
              {items.map((item) => (
                <Card key={item.id} className={`border ${getItemStatusColor(item.status)}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex-1">
                        <h5 className="font-medium text-foreground">{item.name}</h5>
                        {item.description && (
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        )}
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          {item.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{item.location}</span>
                            </div>
                          )}
                          {item.quantity && (
                            <span>Qty: {item.quantity}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Badge 
                          className={
                            item.status === "completed" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                            item.status === "in-progress" ? "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" :
                            item.status === "issue" ? "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" :
                            "bg-muted text-foreground"
                          }
                          variant="secondary"
                        >
                          {item.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Item Actions */}
                    {allowUserActions && item.status !== "completed" && (
                      <div className="flex gap-2 mt-3">
                        {stepId === "picking" && !item.scanned && (
                          <Button
                            size="sm"
                            onClick={() => handleScanItem(item.id)}
                            disabled={scannerActive && selectedItem !== item.id}
                          >
                            {scannerActive && selectedItem === item.id ? (
                              <>
                                <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin mr-2" />
                                Scanning
                              </>
                            ) : (
                              <>
                                <QrCode className="w-4 h-4 mr-1" />
                                Scan
                              </>
                            )}
                          </Button>
                        )}
                        
                        {stepId === "packing" && item.scanned && !item.packed && (
                          <Button
                            size="sm"
                            onClick={() => onItemAction && onItemAction(item.id, "pack")}
                          >
                            <Package className="w-4 h-4 mr-1" />
                            Pack
                          </Button>
                        )}

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIssueDialog({ 
                            open: true, 
                            itemId: item.id, 
                            type: "", 
                            description: "" 
                          })}
                        >
                          <AlertTriangle className="w-4 h-4 mr-1" />
                          Issue
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onItemAction && onItemAction(item.id, "navigate")}
                        >
                          <MapPin className="w-4 h-4 mr-1" />
                          Navigate
                        </Button>
                      </div>
                    )}

                    {/* Item Issues */}
                    {item.issues && item.issues.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {item.issues.map((issue) => (
                          <Alert key={issue.id} className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription className="text-red-800 dark:text-red-400 text-sm">
                              <strong>{issue.type}:</strong> {issue.description}
                            </AlertDescription>
                          </Alert>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step Actions */}
        {allowUserActions && (
          <div className="flex gap-2 pt-4 border-t">
            {status === "pending" && onStepStart && (
              <Button onClick={handleStartStep}>
                <Play className="w-4 h-4 mr-2" />
                Start {title}
              </Button>
            )}

            {status === "active" && calculateProgress() === 100 && onStepComplete && (
              <Button onClick={handleCompleteStep}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Complete {title}
              </Button>
            )}

            {customActions.map((action) => (
              <Button
                key={action.id}
                variant={action.variant}
                onClick={action.action}
                disabled={!action.enabled}
              >
                <action.icon className="w-4 h-4 mr-2" />
                {action.label}
              </Button>
            ))}

            {stepId === "completion" && (
              <>
                <Button variant="outline">
                  <Printer className="w-4 h-4 mr-2" />
                  Print Packing Slip
                </Button>
                <Button variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  Print Label
                </Button>
              </>
            )}
          </div>
        )}

        {/* Scanner Modal */}
        {scannerActive && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-sm">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 bg-muted border-2 border-dashed border-border rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Scanning Item</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Point camera at barcode to scan
                </p>
                <div className="flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Issue Reporting Modal */}
        {issueDialog.open && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Report Issue</CardTitle>
                <CardDescription>
                  Report an issue with the selected item
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="font-medium text-muted-foreground text-sm">Issue Type</label>
                  <select
                    value={issueDialog.type}
                    onChange={(e) => setIssueDialog(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full mt-1 p-2 border border-border rounded-md text-sm"
                  >
                    <option value="">Select issue type</option>
                    <option value="missing">Item Missing</option>
                    <option value="damaged">Item Damaged</option>
                    <option value="expired">Item Expired</option>
                    <option value="wrong-item">Wrong Item</option>
                    <option value="quality">Quality Issue</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="font-medium text-muted-foreground text-sm">Description</label>
                  <Textarea
                    value={issueDialog.description}
                    onChange={(e) => setIssueDialog(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the issue in detail"
                    rows={3}
                    className="text-sm"
                  />
                </div>

                <div className="flex gap-2">
                  <Button 
                    onClick={handleReportIssue}
                    disabled={!issueDialog.type || !issueDialog.description}
                    className="flex-1"
                  >
                    Report Issue
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setIssueDialog({ open: false, itemId: null, type: "", description: "" })}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
