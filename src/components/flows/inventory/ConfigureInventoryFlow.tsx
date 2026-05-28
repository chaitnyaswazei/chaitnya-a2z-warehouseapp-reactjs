import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Switch } from "../../ui/switch";
import { Label } from "../../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import {
  Settings,
  Database,
  Bell,
  Shield,
  Clock,
  BarChart3,
  Save,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";

interface ConfigureInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function ConfigureInventoryFlow({ onBack, onClose, currentRole }: ConfigureInventoryFlowProps) {
  const [settings, setSettings] = useState({
    // General Settings
    autoReorderEnabled: true,
    lowStockThreshold: "20",
    criticalStockThreshold: "5",
    maxInventoryAge: "90",

    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    managerNotifications: true,
    reorderAlerts: true,

    // Security
    auditTrail: true,
    accessLogging: true,
    dataRetention: "365",
    backupFrequency: "daily",

    // Performance
    batchSize: "100",
    syncInterval: "5",
    cacheEnabled: true,
    compressionEnabled: true
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("Saving inventory configuration:", settings);
    setIsSaving(false);
    onClose();
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                General Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto Reorder</Label>
                  <p className="text-sm text-muted-foreground">Automatically create reorder alerts</p>
                </div>
                <Switch
                  checked={settings.autoReorderEnabled}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, autoReorderEnabled: checked }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="lowStock">Low Stock Threshold (%)</Label>
                  <Input
                    id="lowStock"
                    type="number"
                    value={settings.lowStockThreshold}
                    onChange={(e) => 
                      setSettings(prev => ({ ...prev, lowStockThreshold: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="criticalStock">Critical Stock Threshold (%)</Label>
                  <Input
                    id="criticalStock"
                    type="number"
                    value={settings.criticalStockThreshold}
                    onChange={(e) => 
                      setSettings(prev => ({ ...prev, criticalStockThreshold: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="maxAge">Maximum Inventory Age (days)</Label>
                <Input
                  id="maxAge"
                  type="number"
                  value={settings.maxInventoryAge}
                  onChange={(e) => 
                    setSettings(prev => ({ ...prev, maxInventoryAge: e.target.value }))
                  }
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Alert when items have been in inventory longer than this period
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send alerts via email</p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, emailNotifications: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                  </div>
                  <Switch
                    checked={settings.smsNotifications}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, smsNotifications: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Manager Notifications</Label>
                    <p className="text-sm text-muted-foreground">Notify managers of critical issues</p>
                  </div>
                  <Switch
                    checked={settings.managerNotifications}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, managerNotifications: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Reorder Alerts</Label>
                    <p className="text-sm text-muted-foreground">Automatic reorder notifications</p>
                  </div>
                  <Switch
                    checked={settings.reorderAlerts}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, reorderAlerts: checked }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Audit Trail</Label>
                    <p className="text-sm text-muted-foreground">Log all inventory changes</p>
                  </div>
                  <Switch
                    checked={settings.auditTrail}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, auditTrail: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Access Logging</Label>
                    <p className="text-sm text-muted-foreground">Log user access and actions</p>
                  </div>
                  <Switch
                    checked={settings.accessLogging}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, accessLogging: checked }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="retention">Data Retention (days)</Label>
                    <Input
                      id="retention"
                      type="number"
                      value={settings.dataRetention}
                      onChange={(e) => 
                        setSettings(prev => ({ ...prev, dataRetention: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="backup">Backup Frequency</Label>
                    <select 
                      className="w-full p-2 border rounded-md"
                      value={settings.backupFrequency}
                      onChange={(e) => 
                        setSettings(prev => ({ ...prev, backupFrequency: e.target.value }))
                      }
                    >
                      <option value="hourly">Hourly</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Performance Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="batchSize">Batch Processing Size</Label>
                  <Input
                    id="batchSize"
                    type="number"
                    value={settings.batchSize}
                    onChange={(e) => 
                      setSettings(prev => ({ ...prev, batchSize: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="syncInterval">Sync Interval (minutes)</Label>
                  <Input
                    id="syncInterval"
                    type="number"
                    value={settings.syncInterval}
                    onChange={(e) => 
                      setSettings(prev => ({ ...prev, syncInterval: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Caching</Label>
                    <p className="text-sm text-muted-foreground">Cache frequently accessed data</p>
                  </div>
                  <Switch
                    checked={settings.cacheEnabled}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, cacheEnabled: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Data Compression</Label>
                    <p className="text-sm text-muted-foreground">Compress data for storage</p>
                  </div>
                  <Switch
                    checked={settings.compressionEnabled}
                    onCheckedChange={(checked) => 
                      setSettings(prev => ({ ...prev, compressionEnabled: checked }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Cancel
        </Button>
        <Button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          {isSaving ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Configuration
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
