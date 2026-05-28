import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  RefreshCw,
  ArrowLeft
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface AlertData {
  id: number;
  timestamp: string;
  title: string;
  description: string;
  severity: "info" | "warning" | "error";
  resolved: boolean;
  action: string;
  systemAffected: string;
  priority: "low" | "medium" | "high";
  category: string;
  occurrenceCount: number;
  lastOccurrence: string;
  firstOccurrence: string;
  affectedUsers: number;
  estimatedImpact: string;
  relatedMetrics: Record<string, string | number>;
}

interface AlertResolutionFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  alertData: AlertData | null;
}

export function AlertResolutionFlow({ onBack, onClose, currentRole, alertData }: AlertResolutionFlowProps) {
  const [resolutionNotes, setResolutionNotes] = useState("");
  const [resolutionType, setResolutionType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Alert marked as resolved", {
      description: `Alert "${alertData?.title}" has been resolved`
    });
    setIsSubmitting(false);
    onBack();
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "error": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      case "warning": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      default: return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
    }
  };

  if (!alertData) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-muted-foreground">No alert selected</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div className="flex-1">
          <h2 className="text-lg font-semibold">Resolve Alert</h2>
          <p className="text-sm text-muted-foreground">Mark alert as resolved with resolution details</p>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Alert Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Alert Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">{alertData.title}</h3>
                <Badge className={getSeverityColor(alertData.severity)}>
                  {alertData.severity}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{alertData.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">System Affected:</span>
                  <span className="ml-2 font-medium">{alertData.systemAffected}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Category:</span>
                  <span className="ml-2 font-medium">{alertData.category}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Occurrences:</span>
                  <span className="ml-2 font-medium">{alertData.occurrenceCount}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Affected Users:</span>
                  <span className="ml-2 font-medium">{alertData.affectedUsers}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resolution Form */}
          <Card>
            <CardHeader>
              <CardTitle>Resolution Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Resolution Type</label>
                <Select value={resolutionType} onValueChange={setResolutionType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select resolution type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fixed">Issue Fixed</SelectItem>
                    <SelectItem value="workaround">Workaround Applied</SelectItem>
                    <SelectItem value="false-positive">False Positive</SelectItem>
                    <SelectItem value="known-issue">Known Issue (Accepted)</SelectItem>
                    <SelectItem value="escalated">Escalated to Engineering</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Resolution Notes</label>
                <Textarea
                  placeholder="Describe how the alert was resolved..."
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t">
        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!resolutionType || !resolutionNotes || isSubmitting}
            className="bg-gradient-to-r from-green-600 to-emerald-600"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Mark as Resolved
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

