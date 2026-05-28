import { useState, useEffect } from "react";
import {
  Shield,
  Save,
  AlertTriangle,
  Bell,
  User,
  Users,
  UserCog,
  FileText,
  Settings
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Switch } from "../../ui/switch";
import { Textarea } from "../../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { toast } from "sonner";

interface SLARule {
  id: string;
  name: string;
  category: "picking" | "packing" | "dispatch" | "delivery" | "returns";
  threshold: number;
  escalationLevels: {
    level1: number;
    level2: number;
    level3: number;
  };
  autoAssignTimeout: number;
  status: "active" | "paused" | "inactive";
  compliance: number;
}

interface SLAConfigurationFlowProps {
  open: boolean;
  onClose: () => void;
  rule?: SLARule | null;
}

export function SLAConfigurationFlow({
  open,
  onClose,
  rule
}: SLAConfigurationFlowProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    threshold: "",
    escalationLevel1: "",
    escalationLevel2: "",
    escalationLevel3: "",
    notificationSettings: {
      emailAlerts: true,
      smsAlerts: false,
      webhookAlerts: true
    },
    isActive: true
  });

  // Time unit state for each escalation level
  const [timeUnit1, setTimeUnit1] = useState<"min" | "hrs">("min");
  const [timeUnit2, setTimeUnit2] = useState<"min" | "hrs">("min");
  const [timeUnit3, setTimeUnit3] = useState<"min" | "hrs">("min");

  // Initialize form data when rule changes
  useEffect(() => {
    if (rule) {
      setFormData({
        name: rule.name || "",
        description: `Service level agreement for ${rule.category} operations with ${rule.threshold} minute threshold`,
        threshold: rule.threshold?.toString() || "",
        escalationLevel1: rule.escalationLevels?.level1?.toString() || "",
        escalationLevel2: rule.escalationLevels?.level2?.toString() || "",
        escalationLevel3: rule.escalationLevels?.level3?.toString() || "",
        notificationSettings: {
          emailAlerts: true,
          smsAlerts: false,
          webhookAlerts: true
        },
        isActive: rule.status === "active"
      });
    } else {
      // Reset form for new SLA rule
      setFormData({
        name: "",
        description: "",
        threshold: "",
        escalationLevel1: "",
        escalationLevel2: "",
        escalationLevel3: "",
        notificationSettings: {
          emailAlerts: true,
          smsAlerts: false,
          webhookAlerts: true
        },
        isActive: true
      });
    }
  }, [rule]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setFormData(prev => ({
      ...prev,
      notificationSettings: {
        ...prev.notificationSettings,
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    // Validate required fields
    if (!formData.name || !formData.description ||
        !formData.escalationLevel1 || !formData.escalationLevel2 || !formData.escalationLevel3) {
      toast.error("Please fill in all required fields");
      return;
    }

    const mode = rule ? "edit" : "create";
    toast.success(`SLA rule ${mode === "create" ? "created" : "updated"} successfully`, {
      description: `${formData.name} has been ${mode === "create" ? "created" : "updated"}`
    });
    onClose();
  };

  const mode = rule ? "edit" : "create";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            {mode === "create" ? "Create" : "Edit"} SLA Rule
          </DialogTitle>
          <DialogDescription>
            Configure SLA rule settings and escalation policies
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto flex-1">
          <div className="p-6 space-y-6">
            {/* Basic Information */}
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center">
                    <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    SLA Rule Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g., Order Picking SLA"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium">
                    Description <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Describe the SLA rule and its purpose..."
                    rows={3}
                    className="resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Escalation Levels */}
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  Escalation Levels
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Level 1 - User */}
                <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-100">Level 1</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">User Notification</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={formData.escalationLevel1}
                        onChange={(e) => handleInputChange("escalationLevel1", e.target.value)}
                        placeholder="6"
                        className="w-20 h-9 text-center"
                      />
                      <Select value={timeUnit1} onValueChange={(value: "min" | "hrs") => setTimeUnit1(value)}>
                        <SelectTrigger className="w-[70px] h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="min">min</SelectItem>
                          <SelectItem value="hrs">hrs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Level 2 - Manager */}
                <div className="p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="font-medium text-purple-900 dark:text-purple-100">Level 2</p>
                        <p className="text-xs text-purple-600 dark:text-purple-400">Manager Escalation</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={formData.escalationLevel2}
                        onChange={(e) => handleInputChange("escalationLevel2", e.target.value)}
                        placeholder="18"
                        className="w-20 h-9 text-center"
                      />
                      <Select value={timeUnit2} onValueChange={(value: "min" | "hrs") => setTimeUnit2(value)}>
                        <SelectTrigger className="w-[70px] h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="min">min</SelectItem>
                          <SelectItem value="hrs">hrs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Level 3 - Admin */}
                <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center">
                        <UserCog className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div>
                        <p className="font-medium text-indigo-900 dark:text-indigo-100">Level 3</p>
                        <p className="text-xs text-indigo-600 dark:text-indigo-400">Admin Escalation</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        value={formData.escalationLevel3}
                        onChange={(e) => handleInputChange("escalationLevel3", e.target.value)}
                        placeholder="30"
                        className="w-20 h-9 text-center"
                      />
                      <Select value={timeUnit3} onValueChange={(value: "min" | "hrs") => setTimeUnit3(value)}>
                        <SelectTrigger className="w-[70px] h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="min">min</SelectItem>
                          <SelectItem value="hrs">hrs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg flex items-center justify-center">
                    <Bell className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                      <Bell className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-blue-900 dark:text-blue-100">Email Alerts</p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">Receive notifications via email</p>
                    </div>
                  </div>
                  <Switch
                    checked={formData.notificationSettings.emailAlerts}
                    onCheckedChange={(checked) => handleNotificationChange("emailAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center">
                      <Bell className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                      <p className="font-medium text-orange-900 dark:text-orange-100">SMS Alerts</p>
                      <p className="text-xs text-orange-600 dark:text-orange-400">Receive notifications via SMS</p>
                    </div>
                  </div>
                  <Switch
                    checked={formData.notificationSettings.smsAlerts}
                    onCheckedChange={(checked) => handleNotificationChange("smsAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
                      <Settings className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="font-medium text-purple-900 dark:text-purple-100">Webhook Alerts</p>
                      <p className="text-xs text-purple-600 dark:text-purple-400">Send notifications to webhook endpoints</p>
                    </div>
                  </div>
                  <Switch
                    checked={formData.notificationSettings.webhookAlerts}
                    onCheckedChange={(checked) => handleNotificationChange("webhookAlerts", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Status Toggle */}
            <Card className="border-border/60">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 rounded-lg flex items-center justify-center">
                      <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">SLA Rule Status</p>
                      <p className="text-xs text-muted-foreground">Enable or disable this SLA rule</p>
                    </div>
                  </div>
                  <Switch
                    checked={formData.isActive}
                    onCheckedChange={(checked) => handleInputChange("isActive", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t">
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
          >
            <Save className="w-4 h-4 mr-2" />
            {mode === "create" ? "Create SLA Rule" : "Save Changes"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
