import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Separator } from "../../ui/separator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Badge } from "../../ui/badge";
import { Switch } from "../../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Bell, 
  Eye, 
  Lock, 
  Save,
  Camera,
  Check,
  AlertCircle
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface ProfileSettingsFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  employeeId: string;
  department: string;
  location: string;
  timezone: string;
  language: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  systemAlerts: boolean;
  orderUpdates: boolean;
  inventoryAlerts: boolean;
  taskAssignments: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: string;
  passwordExpirationReminder: boolean;
  loginAlerts: boolean;
}

const roleLabels: Record<UserRole, string> = {
  "fulfillment-staff": "Warehouse User",
  "warehouse-manager": "Warehouse Manager", 
  "super-admin": "Warehouse Admin"
};

const roleDescriptions: Record<UserRole, string> = {
  "fulfillment-staff": "Daily operations & task execution",
  "warehouse-manager": "Team oversight & management",
  "super-admin": "Full system configuration"
};

export function ProfileSettingsFlow({ onBack, onClose, currentRole }: ProfileSettingsFlowProps) {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  
  // Profile data state
  const [profile, setProfile] = useState<UserProfile>({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@a2zpos.com",
    phone: "+1 (555) 123-4567",
    employeeId: "EMP-12345",
    department: "Warehouse Operations",
    location: "Main Distribution Center",
    timezone: "America/New_York",
    language: "English (US)"
  });

  // Notification settings state
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    systemAlerts: true,
    orderUpdates: true,
    inventoryAlerts: true,
    taskAssignments: true
  });

  // Security settings state
  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: "8h",
    passwordExpirationReminder: true,
    loginAlerts: true
  });

  const handleProfileUpdate = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationUpdate = (field: keyof NotificationSettings, value: boolean) => {
    setNotifications(prev => ({ ...prev, [field]: value }));
  };

  const handleSecurityUpdate = (field: keyof SecuritySettings, value: boolean | string) => {
    setSecurity(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success("Profile updated successfully", {
        description: "Your changes have been saved."
      });
      
      // Close the dialog after successful save
      setTimeout(() => {
        onClose();
      }, 500);
      
    } catch (error) {
      toast.error("Failed to update profile", {
        description: "Please try again or contact support if the issue persists."
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = () => {
    toast.info("Password change initiated", {
      description: "Check your email for password reset instructions."
    });
  };

  return (
    <div className="h-full flex flex-col bg-muted">
      {/* Header */}
      <div className="flex-shrink-0 bg-card border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Profile Settings</h2>
            <p className="text-sm text-muted-foreground">Manage your account information and preferences</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              disabled={isSaving}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                    <CardDescription>
                      Update your personal details and contact information
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Avatar className="w-20 h-20 ring-2 ring-indigo-100 dark:ring-indigo-900">
                          <AvatarFallback className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white text-xl font-semibold">
                            JD
                          </AvatarFallback>
                        </Avatar>
                        <Button
                          size="sm"
                          variant="outline"
                          className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
                          onClick={() => toast.info("Profile picture upload coming soon")}
                        >
                          <Camera className="w-4 h-4" />
                        </Button>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">Profile Picture</h4>
                        <p className="text-sm text-muted-foreground">JPG, PNG up to 5MB</p>
                      </div>
                    </div>

                    {/* Role Badge */}
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-transparent dark:bg-indigo-950/20 text-indigo-700 border-indigo-200 dark:border-indigo-800">
                        <Shield className="w-3 h-3 mr-1" />
                        {roleLabels[currentRole]}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{roleDescriptions[currentRole]}</span>
                    </div>

                    <Separator />

                    {/* Personal Details */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profile.firstName}
                          onChange={(e) => handleProfileUpdate('firstName', e.target.value)}
                          className="bg-card"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profile.lastName}
                          onChange={(e) => handleProfileUpdate('lastName', e.target.value)}
                          className="bg-card"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => handleProfileUpdate('email', e.target.value)}
                        className="bg-card"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => handleProfileUpdate('phone', e.target.value)}
                        className="bg-card"
                      />
                    </div>

                    <Separator />

                    {/* Work Information */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="employeeId">Employee ID</Label>
                        <Input
                          id="employeeId"
                          value={profile.employeeId}
                          disabled
                          className="bg-muted text-muted-foreground"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                        <Input
                          id="department"
                          value={profile.department}
                          onChange={(e) => handleProfileUpdate('department', e.target.value)}
                          className="bg-card"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Work Location</Label>
                      <Input
                        id="location"
                        value={profile.location}
                        onChange={(e) => handleProfileUpdate('location', e.target.value)}
                        className="bg-card"
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      Notification Preferences
                    </CardTitle>
                    <CardDescription>
                      Choose how you want to receive notifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Email Notifications</h4>
                          <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                        </div>
                        <Switch
                          checked={notifications.emailNotifications}
                          onCheckedChange={(checked) => handleNotificationUpdate('emailNotifications', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Push Notifications</h4>
                          <p className="text-sm text-muted-foreground">Browser and mobile push notifications</p>
                        </div>
                        <Switch
                          checked={notifications.pushNotifications}
                          onCheckedChange={(checked) => handleNotificationUpdate('pushNotifications', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">SMS Notifications</h4>
                          <p className="text-sm text-muted-foreground">Receive urgent alerts via SMS</p>
                        </div>
                        <Switch
                          checked={notifications.smsNotifications}
                          onCheckedChange={(checked) => handleNotificationUpdate('smsNotifications', checked)}
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">System Alerts</h4>
                          <p className="text-sm text-muted-foreground">Critical system notifications</p>
                        </div>
                        <Switch
                          checked={notifications.systemAlerts}
                          onCheckedChange={(checked) => handleNotificationUpdate('systemAlerts', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Order Updates</h4>
                          <p className="text-sm text-muted-foreground">New orders and status changes</p>
                        </div>
                        <Switch
                          checked={notifications.orderUpdates}
                          onCheckedChange={(checked) => handleNotificationUpdate('orderUpdates', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Inventory Alerts</h4>
                          <p className="text-sm text-muted-foreground">Stock levels and reorder alerts</p>
                        </div>
                        <Switch
                          checked={notifications.inventoryAlerts}
                          onCheckedChange={(checked) => handleNotificationUpdate('inventoryAlerts', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Task Assignments</h4>
                          <p className="text-sm text-muted-foreground">New task assignments and updates</p>
                        </div>
                        <Switch
                          checked={notifications.taskAssignments}
                          onCheckedChange={(checked) => handleNotificationUpdate('taskAssignments', checked)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="w-5 h-5" />
                      Security Settings
                    </CardTitle>
                    <CardDescription>
                      Manage your account security and privacy settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Two-Factor Authentication</h4>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                        </div>
                        <Switch
                          checked={security.twoFactorAuth}
                          onCheckedChange={(checked) => handleSecurityUpdate('twoFactorAuth', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Login Alerts</h4>
                          <p className="text-sm text-muted-foreground">Get notified when someone logs into your account</p>
                        </div>
                        <Switch
                          checked={security.loginAlerts}
                          onCheckedChange={(checked) => handleSecurityUpdate('loginAlerts', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Password Expiration Reminder</h4>
                          <p className="text-sm text-muted-foreground">Get reminded to change your password regularly</p>
                        </div>
                        <Switch
                          checked={security.passwordExpirationReminder}
                          onCheckedChange={(checked) => handleSecurityUpdate('passwordExpirationReminder', checked)}
                        />
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <Label>Session Timeout</Label>
                        <Select 
                          value={security.sessionTimeout} 
                          onValueChange={(value) => handleSecurityUpdate('sessionTimeout', value)}
                        >
                          <SelectTrigger className="bg-card">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1h">1 hour</SelectItem>
                            <SelectItem value="4h">4 hours</SelectItem>
                            <SelectItem value="8h">8 hours</SelectItem>
                            <SelectItem value="24h">24 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Separator />

                      <Button 
                        variant="outline" 
                        onClick={handleChangePassword}
                        className="w-full"
                      >
                        <Lock className="w-4 h-4 mr-2" />
                        Change Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      Display & Language
                    </CardTitle>
                    <CardDescription>
                      Customize your display preferences and language settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Timezone</Label>
                        <Select 
                          value={profile.timezone} 
                          onValueChange={(value) => handleProfileUpdate('timezone', value)}
                        >
                          <SelectTrigger className="bg-card">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="America/New_York">Eastern Time (EST)</SelectItem>
                            <SelectItem value="America/Chicago">Central Time (CST)</SelectItem>
                            <SelectItem value="America/Denver">Mountain Time (MST)</SelectItem>
                            <SelectItem value="America/Los_Angeles">Pacific Time (PST)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Language</Label>
                        <Select 
                          value={profile.language} 
                          onValueChange={(value) => handleProfileUpdate('language', value)}
                        >
                          <SelectTrigger className="bg-card">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="English (US)">English (US)</SelectItem>
                            <SelectItem value="English (UK)">English (UK)</SelectItem>
                            <SelectItem value="Spanish">Spanish</SelectItem>
                            <SelectItem value="French">French</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
