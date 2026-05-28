import { useState, useEffect } from 'react';
import { 
  Settings, 
  Save,
  Eye,
  EyeOff,
  Mail,
  MessageSquare,
  Bell,
  Users,
  Plus,
  X,
  Check,
  AlertCircle,
  Monitor,
  Palette,
  Shield,
  Clock,
  Send,
  TestTube
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { UserRole } from "../../App";
import { toast } from "sonner";


interface SettingsPageProps {
  currentRole: UserRole;
}

// Order stage types for notification triggers
type OrderStage = 'order_received' | 'order_packed' | 'order_ready_to_ship' | 'order_shipped' | 'order_delivered';

// Notification delivery methods
type NotificationMethod = 'email' | 'sms' | 'push';

// Recipient types
type RecipientType = 'merchant' | 'sales_admin' | 'warehouse_admin' | 'warehouse_manager' | 'fulfillment_staff';

interface NotificationRule {
  id: string;
  stage: OrderStage;
  methods: NotificationMethod[];
  recipients: RecipientType[];
  enabled: boolean;
  customMessage?: string;
  delayMinutes?: number;
}

interface Recipient {
  id: string;
  name: string;
  email: string;
  phone?: string;
  type: RecipientType;
  enabled: boolean;
}

export function SettingsPage({ currentRole }: SettingsPageProps) {
  // Reset to profile tab when role changes to refresh content
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    setActiveTab("profile");
  }, [currentRole]);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Notification management state
  const [notificationRules, setNotificationRules] = useState<NotificationRule[]>([
    {
      id: '1',
      stage: 'order_received',
      methods: ['email', 'push'],
      recipients: ['merchant', 'sales_admin'],
      enabled: true,
      delayMinutes: 0
    },
    {
      id: '2',
      stage: 'order_packed',
      methods: ['email'],
      recipients: ['merchant'],
      enabled: true,
      delayMinutes: 0
    },
    {
      id: '3',
      stage: 'order_ready_to_ship',
      methods: ['email', 'sms'],
      recipients: ['merchant', 'warehouse_manager'],
      enabled: true,
      delayMinutes: 0
    },
    {
      id: '4',
      stage: 'order_shipped',
      methods: ['email', 'sms', 'push'],
      recipients: ['merchant', 'sales_admin'],
      enabled: true,
      delayMinutes: 0
    },
    {
      id: '5',
      stage: 'order_delivered',
      methods: ['email'],
      recipients: ['merchant', 'sales_admin'],
      enabled: true,
      delayMinutes: 0
    }
  ]);

  const [recipients, setRecipients] = useState<Recipient[]>([
    {
      id: '1',
      name: 'Default Merchant Contact',
      email: 'merchant@example.com',
      phone: '+1 (555) 123-4567',
      type: 'merchant',
      enabled: true
    },
    {
      id: '2',
      name: 'Sales Admin',
      email: 'sales.admin@a2zpos.com',
      phone: '+1 (555) 234-5678',
      type: 'sales_admin',
      enabled: true
    },
    {
      id: '3',
      name: 'Warehouse Admin',
      email: 'warehouse.admin@a2zpos.com',
      phone: '+1 (555) 345-6789',
      type: 'warehouse_admin',
      enabled: true
    },
    {
      id: '4',
      name: 'Warehouse Manager',
      email: 'warehouse.manager@a2zpos.com',
      type: 'warehouse_manager',
      enabled: true
    }
  ]);

  // Global notification settings
  const [globalSettings, setGlobalSettings] = useState({
    enableBatchNotifications: true,
    batchIntervalMinutes: 30,
    enableQuietHours: true,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    enableDigestEmails: true,
    digestFrequency: 'daily',
    maxRetriesPerNotification: 3,
    enableDeliveryTracking: true
  });

  // Helper functions for notification management
  const getStageDisplayName = (stage: OrderStage): string => {
    const stageNames: Record<OrderStage, string> = {
      'order_received': 'Order Received',
      'order_packed': 'Order Packed',
      'order_ready_to_ship': 'Ready to Ship',
      'order_shipped': 'Order Shipped',
      'order_delivered': 'Order Delivered'
    };
    return stageNames[stage];
  };

  const getStageDescription = (stage: OrderStage): string => {
    const descriptions: Record<OrderStage, string> = {
      'order_received': 'Triggered when a new order is received and enters the fulfillment queue',
      'order_packed': 'Triggered when all items in an order have been packed and prepared',
      'order_ready_to_ship': 'Triggered when the order is ready for dispatch to shipping carrier',
      'order_shipped': 'Triggered when the order has been picked up by shipping carrier',
      'order_delivered': 'Triggered when the order has been successfully delivered to merchant'
    };
    return descriptions[stage];
  };

  const getMethodIcon = (method: NotificationMethod) => {
    switch (method) {
      case 'email': return <Mail className="w-4 h-4" />;
      case 'sms': return <MessageSquare className="w-4 h-4" />;
      case 'push': return <Bell className="w-4 h-4" />;
    }
  };

  const getMethodName = (method: NotificationMethod): string => {
    const names: Record<NotificationMethod, string> = {
      'email': 'Email',
      'sms': 'SMS',
      'push': 'Push Notification'
    };
    return names[method];
  };

  const getRecipientTypeDisplayName = (type: RecipientType): string => {
    const typeNames: Record<RecipientType, string> = {
      'merchant': 'Merchant',
      'sales_admin': 'Sales Admin',
      'warehouse_admin': 'Warehouse Admin',
      'warehouse_manager': 'Warehouse Manager',
      'fulfillment_staff': 'Fulfillment Staff'
    };
    return typeNames[type];
  };

  const updateNotificationRule = (ruleId: string, updates: Partial<NotificationRule>) => {
    setNotificationRules(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, ...updates } : rule
    ));
  };

  const toggleMethod = (ruleId: string, method: NotificationMethod) => {
    setNotificationRules(prev => prev.map(rule => {
      if (rule.id === ruleId) {
        const methods = rule.methods.includes(method)
          ? rule.methods.filter(m => m !== method)
          : [...rule.methods, method];
        return { ...rule, methods };
      }
      return rule;
    }));
  };

  const toggleRecipient = (ruleId: string, recipient: RecipientType) => {
    setNotificationRules(prev => prev.map(rule => {
      if (rule.id === ruleId) {
        const recipients = rule.recipients.includes(recipient)
          ? rule.recipients.filter(r => r !== recipient)
          : [...rule.recipients, recipient];
        return { ...rule, recipients };
      }
      return rule;
    }));
  };

  const updateRecipient = (recipientId: string, updates: Partial<Recipient>) => {
    setRecipients(prev => prev.map(recipient => 
      recipient.id === recipientId ? { ...recipient, ...updates } : recipient
    ));
  };

  const addRecipient = (type: RecipientType) => {
    const newRecipient: Recipient = {
      id: `recipient_${Date.now()}`,
      name: `New ${getRecipientTypeDisplayName(type)}`,
      email: '',
      type,
      enabled: true
    };
    setRecipients(prev => [...prev, newRecipient]);
  };

  const removeRecipient = (recipientId: string) => {
    setRecipients(prev => prev.filter(r => r.id !== recipientId));
  };

  const sendTestNotification = async (ruleId: string) => {
    const rule = notificationRules.find(r => r.id === ruleId);
    if (!rule) return;

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success("Test Notification Sent", {
        description: `Test notification for "${getStageDisplayName(rule.stage)}" sent successfully to configured recipients.`
      });
    } catch (error) {
      toast.error("Failed to Send Test", {
        description: "Could not send test notification. Please check your configuration."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const saveNotificationSettings = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success("Settings Saved", {
        description: "Notification settings have been successfully updated."
      });
    } catch (error) {
      toast.error("Save Failed", {
        description: "Could not save notification settings. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-foreground tracking-tight leading-tight">Settings</h1>
            <p className="text-sm text-muted-foreground font-medium leading-tight">Configure system preferences and administrative settings</p>
          </div>
        </div>
        {((activeTab === "profile" && currentRole === "super-admin") || activeTab === "security" || activeTab === "appearance") && (
          <Button 
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={saveNotificationSettings}
            disabled={isLoading}
          >
            <Save className="w-4 h-4 mr-2" />
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        )}
      </div>

      {/* Settings Tabs */}
      <Card className="border border-border/60 shadow-sm">
        <CardHeader>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="appearance">Appearance</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Profile Information</h3>
                <p className="text-sm text-muted-foreground">
                  {currentRole === 'super-admin' 
                    ? 'Update your personal information and preferences.'
                    : 'View your personal information and preferences.'}
                </p>
                {currentRole !== 'super-admin' && (
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Contact your administrator to update your profile information.
                  </p>
                )}
              </div>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input 
                      id="firstName" 
                      defaultValue="John" 
                      disabled={currentRole !== 'super-admin'}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input 
                      id="lastName" 
                      defaultValue="Smith" 
                      disabled={currentRole !== 'super-admin'}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      defaultValue="john.smith@warehouse.com" 
                      disabled={currentRole !== 'super-admin'}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      defaultValue="+1 (555) 123-4567" 
                      disabled={currentRole !== 'super-admin'}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select 
                      defaultValue="pst" 
                      disabled={currentRole !== 'super-admin'}
                    >
                      <SelectTrigger disabled={currentRole !== 'super-admin'}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pst">Pacific Standard Time</SelectItem>
                        <SelectItem value="mst">Mountain Standard Time</SelectItem>
                        <SelectItem value="cst">Central Standard Time</SelectItem>
                        <SelectItem value="est">Eastern Standard Time</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Security Settings</h3>
                <p className="text-sm text-muted-foreground">Manage your password and security preferences.</p>
              </div>
              <Separator />
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Change Password</CardTitle>
                    <CardDescription>Update your password to keep your account secure.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Input 
                          id="currentPassword" 
                          type={showPassword ? "text" : "password"} 
                          placeholder="Enter current password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input id="newPassword" type="password" placeholder="Enter new password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input id="confirmPassword" type="password" placeholder="Confirm new password" />
                    </div>
                    <Button>Update Password</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Two-Factor Authentication</CardTitle>
                    <CardDescription>Add an extra layer of security to your account.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">SMS Authentication</p>
                        <p className="text-sm text-muted-foreground">Receive codes via text message</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Appearance Tab */}
            <TabsContent value="appearance" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium">Appearance Settings</h3>
                <p className="text-sm text-muted-foreground">Customize the look and feel of your workspace.</p>
              </div>
              <Separator />
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      Theme Preferences
                    </CardTitle>
                    <CardDescription>Choose your preferred color theme and display options.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Theme</Label>
                      <Select defaultValue="light">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light Mode</SelectItem>
                          <SelectItem value="dark">Dark Mode</SelectItem>
                          <SelectItem value="system">System Preference</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
