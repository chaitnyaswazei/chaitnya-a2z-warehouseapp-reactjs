import React, { useState, useCallback, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Switch } from "../../ui/switch";
import { 
  Eye,
  Settings,
  RefreshCw,
  AlertTriangle,
  Package,
  User,
  Monitor,
  BarChart3,
  Bell,
  Clock,
  Loader2,
  CheckCircle
} from "lucide-react";
import { Notification, NotificationSettings, defaultNotificationSettings } from "../../constants/notificationData";
import { UserRole } from "../../../App";

interface NotificationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  initialNotification?: Notification;
}

export function NotificationFlow({
  onBack,
  onClose,
  currentRole,
  initialNotification
}: NotificationFlowProps) {
  const [activeTab, setActiveTab] = useState(initialNotification ? "details" : "settings");
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(initialNotification || null);
  const [settings, setSettings] = useState<NotificationSettings>(defaultNotificationSettings);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleRefreshData = useCallback(async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "hardware": return <Package className="w-4 h-4" />;
      case "orders": return <CheckCircle className="w-4 h-4" />;
      case "inventory": return <Package className="w-4 h-4" />;
      case "system": return <Monitor className="w-4 h-4" />;
      case "user": return <User className="w-4 h-4" />;
      case "performance": return <BarChart3 className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string, priority: string) => {
    if (priority === "high") return "text-red-600 bg-transparent dark:bg-red-950/30";
    
    switch (type) {
      case "alert": return "text-red-600 bg-transparent dark:bg-red-950/30";
      case "task": return "text-blue-600 bg-transparent dark:bg-blue-950/30";
      case "warning": return "text-orange-600 bg-transparent dark:bg-orange-950/30";
      case "info": return "text-blue-600 bg-transparent dark:bg-blue-950/30";
      case "update": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "system": return "text-purple-600 bg-transparent dark:bg-purple-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-muted text-foreground border-border";
    }
  };



  // Notification Details Tab
  const renderDetailsTab = () => {
    if (!selectedNotification) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center h-full">
          <Bell className="w-16 h-16 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No notification selected</h3>
          <p className="text-muted-foreground max-w-sm">
            Select a notification from the system to view its details here.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-6">


        {/* Notification Header */}
        <Card className="border border-border/60 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${getTypeColor(selectedNotification.type, selectedNotification.priority)}`}>
                  {getCategoryIcon(selectedNotification.category)}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-2">{selectedNotification.title}</h2>
                  <div className="flex items-center gap-3 mb-4">
                    <Badge className={getPriorityColor(selectedNotification.priority)}>
                      {selectedNotification.priority.toUpperCase()}
                    </Badge>
                    <Badge variant="outline">
                      {selectedNotification.category}
                    </Badge>
                    <Badge variant={selectedNotification.isRead ? "secondary" : "default"}>
                      {selectedNotification.isRead ? "Read" : "Unread"}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-4">{selectedNotification.message}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Timestamp</p>
                      <p className="font-medium">{new Date(selectedNotification.timestamp).toLocaleString()}</p>
                    </div>
                    {selectedNotification.location && (
                      <div>
                        <p className="text-muted-foreground">Location</p>
                        <p className="font-medium">{selectedNotification.location}</p>
                      </div>
                    )}
                    {selectedNotification.assignedTo && (
                      <div>
                        <p className="text-muted-foreground">Assigned To</p>
                        <p className="font-medium">{selectedNotification.assignedTo}</p>
                      </div>
                    )}
                    {selectedNotification.relatedEntity && (
                      <div>
                        <p className="text-muted-foreground">Related Entity</p>
                        <p className="font-medium">{selectedNotification.relatedEntity.name}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>


            </div>
          </CardContent>
        </Card>

        {/* Action Required */}
        {selectedNotification.actionRequired && selectedNotification.actionLabel && (
          <Card className="border border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <div>
                  <h4 className="font-medium text-orange-900">Action Required</h4>
                  <p className="text-sm text-orange-700">This notification originally required attention - view only</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Metadata */}
        {selectedNotification.metadata && (
          <Card className="border border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(selectedNotification.metadata).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                    <span className="font-medium">{String(value)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  // Settings Tab
  const renderSettingsTab = () => (
    <div className="space-y-6">
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* General Settings */}
          <div className="space-y-4">
            <h4 className="font-medium">General Settings</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="email-notifications">Email Notifications</Label>
                <Switch
                  id="email-notifications"
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) =>
                    setSettings((prev: NotificationSettings) => ({ ...prev, emailNotifications: checked === true }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="push-notifications">Push Notifications</Label>
                <Switch
                  id="push-notifications"
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) =>
                    setSettings((prev: NotificationSettings) => ({ ...prev, pushNotifications: checked === true }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="desktop-notifications">Desktop Notifications</Label>
                <Switch
                  id="desktop-notifications"
                  checked={settings.desktopNotifications}
                  onCheckedChange={(checked) =>
                    setSettings((prev: NotificationSettings) => ({ ...prev, desktopNotifications: checked === true }))
                  }
                />
              </div>
            </div>
          </div>

          {/* Category Settings */}
          <div className="space-y-4">
            <h4 className="font-medium">Categories</h4>
            <div className="space-y-3">
              {Object.entries(settings.categories).map(([category, enabled]) => (
                <div key={category} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(category)}
                    <Label className="capitalize">{category}</Label>
                  </div>
                  <Switch
                    checked={enabled as boolean}
                    onCheckedChange={(checked) =>
                      setSettings((prev: NotificationSettings) => ({
                        ...prev,
                        categories: { ...prev.categories, [category]: checked === true }
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Priority Settings */}
          <div className="space-y-4">
            <h4 className="font-medium">Priority Levels</h4>
            <div className="space-y-3">
              {Object.entries(settings.priorities).map(([priority, enabled]) => (
                <div key={priority} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(priority)}>
                      {priority.toUpperCase()}
                    </Badge>
                  </div>
                  <Switch
                    checked={enabled as boolean}
                    onCheckedChange={(checked) =>
                      setSettings((prev: NotificationSettings) => ({
                        ...prev,
                        priorities: { ...prev.priorities, [priority]: checked === true }
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Quiet Hours */}
          <div className="space-y-4">
            <h4 className="font-medium">Quiet Hours</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="quiet-hours">Enable Quiet Hours</Label>
                <Switch
                  id="quiet-hours"
                  checked={settings.quietHours.enabled}
                  onCheckedChange={(checked) =>
                    setSettings((prev: NotificationSettings) => ({
                      ...prev,
                      quietHours: { ...prev.quietHours, enabled: checked === true }
                    }))
                  }
                />
              </div>
              {settings.quietHours.enabled && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="start-time">Start Time</Label>
                    <Input
                      id="start-time"
                      type="time"
                      value={settings.quietHours.start}
                      onChange={(e) =>
                        setSettings((prev: NotificationSettings) => ({
                          ...prev,
                          quietHours: { ...prev.quietHours, start: e.target.value }
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="end-time">End Time</Label>
                    <Input
                      id="end-time"
                      type="time"
                      value={settings.quietHours.end}
                      onChange={(e) =>
                        setSettings((prev: NotificationSettings) => ({
                          ...prev,
                          quietHours: { ...prev.quietHours, end: e.target.value }
                        }))
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t">
            <Button className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF]">
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden">
      {/* Fixed Header with Tabs */}
      <div className="flex-shrink-0 border-b border-border bg-card sticky top-0 z-10">
        <div className="px-6 py-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-lg grid-cols-2 h-12 bg-muted rounded-lg p-1">
              <TabsTrigger 
                value="details" 
                className="flex items-center gap-2 h-10 rounded-md data-[state=active]:bg-card data-[state=active]:text-[#747ED1] data-[state=active]:shadow-sm font-medium"
              >
                <Eye className="w-4 h-4" />
                Details
              </TabsTrigger>
              <TabsTrigger 
                value="settings" 
                className="flex items-center gap-2 h-10 rounded-md data-[state=active]:bg-card data-[state=active]:text-[#747ED1] data-[state=active]:shadow-sm font-medium"
              >
                <Settings className="w-4 h-4" />
                Settings
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <TabsContent 
            value="details" 
            className="flex-1 overflow-hidden m-0 data-[state=active]:flex data-[state=active]:flex-col"
          >
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-6">
                {renderDetailsTab()}
              </div>
            </div>
          </TabsContent>

          <TabsContent 
            value="settings" 
            className="flex-1 overflow-hidden m-0 data-[state=active]:flex data-[state=active]:flex-col"
          >
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-6">
                {renderSettingsTab()}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t border-border bg-muted/50 px-6 py-4 sticky bottom-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefreshData}
              disabled={isLoading}
              className="h-9"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="h-9"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
