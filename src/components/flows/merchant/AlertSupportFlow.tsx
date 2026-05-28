import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Textarea } from "../../ui/textarea";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { 
  MessageSquare, 
  AlertTriangle, 
  Send,
  RefreshCw,
  ArrowLeft,
  Phone,
  Mail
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

interface AlertSupportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  alertData: AlertData | null;
}

export function AlertSupportFlow({ onBack, onClose, currentRole, alertData }: AlertSupportFlowProps) {
  const [supportMessage, setSupportMessage] = useState("");
  const [urgency, setUrgency] = useState("");
  const [contactMethod, setContactMethod] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Support request submitted", {
      description: "A support representative will contact you shortly"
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
          <h2 className="text-lg font-semibold">Contact Support</h2>
          <p className="text-sm text-muted-foreground">Request assistance for this alert</p>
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
                Alert Information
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
              <p className="text-sm">
                <span className="text-muted-foreground">Recommended Action:</span>
                <span className="ml-2">{alertData.action}</span>
              </p>
            </CardContent>
          </Card>

          {/* Support Request Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Support Request
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Urgency Level</label>
                <Select value={urgency} onValueChange={setUrgency}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgency level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low - Can wait 24-48 hours</SelectItem>
                    <SelectItem value="medium">Medium - Need response today</SelectItem>
                    <SelectItem value="high">High - Need immediate assistance</SelectItem>
                    <SelectItem value="critical">Critical - Business impacting</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Preferred Contact Method</label>
                <Select value={contactMethod} onValueChange={setContactMethod}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select contact method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </div>
                    </SelectItem>
                    <SelectItem value="phone">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Phone Call
                      </div>
                    </SelectItem>
                    <SelectItem value="chat">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Live Chat
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {contactMethod === "phone" && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Phone Number</label>
                  <Input
                    placeholder="Enter your phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
              )}

              <div>
                <label className="text-sm font-medium mb-2 block">Describe Your Issue</label>
                <Textarea
                  placeholder="Please provide additional details about the problem you're experiencing..."
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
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
            disabled={!urgency || !contactMethod || !supportMessage || isSubmitting}
            className="bg-gradient-to-r from-blue-600 to-indigo-600"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Submit Request
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

