import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { ScrollArea } from "../../ui/scroll-area";
import { Switch } from "../../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Settings, 
  Package,
  Users,
  Bell,
  Shield,
  MapPin,
  Clock,
  CheckCircle,
  X,
  Building,
  Truck,
  Database,
  Zap,
  Target,
  AlertTriangle
} from "lucide-react";
import { UserRole } from "../../../App";

interface OrderConfigurationFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
}

export function OrderConfigurationFlow({ open, onOpenChange, currentRole }: OrderConfigurationFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [activeTab, setActiveTab] = useState("warehouse");
  const [configurations, setConfigurations] = useState({
    warehouse: {
      zones: ["Zone A", "Zone B", "Zone C", "Zone D"],
      pickingMethod: "wave",
      packingStations: 4,
      maxOrdersPerPicker: 5,
      autoAssignment: true,
      priorityRules: "sla-based"
    },
    workflow: {
      autoValidation: false,
      managerApprovalRequired: true,
      merchantApprovalThreshold: 50,
      packingQualityChecks: true,
      trackingEnabled: true,
      slaMonitoring: true
    },
    notifications: {
      orderReceived: true,
      pickingStarted: true,
      packingComplete: true,
      shippingReady: true,
      delays: true,
      exceptions: true
    },
    integration: {
      inventorySync: true,
      merchantNotifications: true,
      carrierIntegration: true,
      accountingSync: false,
      analyticsEnabled: true
    },
    sla: {
      pickingTime: 30,
      packingTime: 15,
      shippingTime: 60,
      totalFulfillment: 120,
      escalationThreshold: 80
    }
  });

  if (!open) return null;

  type ConfigSection = keyof typeof configurations;

  const updateConfiguration = (section: ConfigSection, key: string, value: string | number | boolean | string[]) => {
    setConfigurations(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const renderWarehouseConfig = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            Warehouse Layout
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Active Zones</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {configurations.warehouse.zones.map((zone, index) => (
                <div key={index} className="flex items-center gap-2 bg-muted px-3 py-1 rounded">
                  <MapPin className="w-3 h-3" />
                  <span className="text-sm">{zone}</span>
                  <button className="text-red-500 hover:text-red-700">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <Button variant="outline" size="sm">Add Zone</Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Picking Method</Label>
              <Select 
                value={configurations.warehouse.pickingMethod} 
                onValueChange={(value) => updateConfiguration('warehouse', 'pickingMethod', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wave">Wave Picking</SelectItem>
                  <SelectItem value="batch">Batch Picking</SelectItem>
                  <SelectItem value="zone">Zone Picking</SelectItem>
                  <SelectItem value="cluster">Cluster Picking</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Packing Stations</Label>
              <Input 
                type="number" 
                value={configurations.warehouse.packingStations}
                onChange={(e) => updateConfiguration('warehouse', 'packingStations', parseInt(e.target.value))}
              />
            </div>
          </div>

          <div>
            <Label>Max Orders per Picker</Label>
            <Input 
              type="number" 
              value={configurations.warehouse.maxOrdersPerPicker}
              onChange={(e) => updateConfiguration('warehouse', 'maxOrdersPerPicker', parseInt(e.target.value))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Auto Assignment</Label>
              <p className="text-sm text-muted-foreground">Automatically assign orders to available pickers</p>
            </div>
            <Switch 
              checked={configurations.warehouse.autoAssignment}
              onCheckedChange={(checked) => updateConfiguration('warehouse', 'autoAssignment', checked)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Priority Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <Select 
            value={configurations.warehouse.priorityRules} 
            onValueChange={(value) => updateConfiguration('warehouse', 'priorityRules', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sla-based">SLA Based</SelectItem>
              <SelectItem value="value-based">Order Value</SelectItem>
              <SelectItem value="merchant-tier">Merchant Tier</SelectItem>
              <SelectItem value="fifo">First In, First Out</SelectItem>
              <SelectItem value="shipping-date">Shipping Date</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
    </div>
  );

  const renderWorkflowConfig = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Automation Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Auto Validation</Label>
              <p className="text-sm text-muted-foreground">Automatically validate simple orders</p>
            </div>
            <Switch 
              checked={configurations.workflow.autoValidation}
              onCheckedChange={(checked) => updateConfiguration('workflow', 'autoValidation', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Manager Approval Required</Label>
              <p className="text-sm text-muted-foreground">Require manager approval for all orders</p>
            </div>
            <Switch 
              checked={configurations.workflow.managerApprovalRequired}
              onCheckedChange={(checked) => updateConfiguration('workflow', 'managerApprovalRequired', checked)}
            />
          </div>

          <div>
            <Label>Merchant Approval Threshold ($)</Label>
            <p className="text-sm text-muted-foreground mb-2">Require merchant approval for substitutions above this amount</p>
            <Input 
              type="number" 
              value={configurations.workflow.merchantApprovalThreshold}
              onChange={(e) => updateConfiguration('workflow', 'merchantApprovalThreshold', parseInt(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quality Control</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Packing Quality Checks</Label>
              <p className="text-sm text-muted-foreground">Mandatory quality checklist before shipping</p>
            </div>
            <Switch 
              checked={configurations.workflow.packingQualityChecks}
              onCheckedChange={(checked) => updateConfiguration('workflow', 'packingQualityChecks', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Real-time Tracking</Label>
              <p className="text-sm text-muted-foreground">Enable real-time order tracking</p>
            </div>
            <Switch 
              checked={configurations.workflow.trackingEnabled}
              onCheckedChange={(checked) => updateConfiguration('workflow', 'trackingEnabled', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>SLA Monitoring</Label>
              <p className="text-sm text-muted-foreground">Monitor and enforce SLA compliance</p>
            </div>
            <Switch 
              checked={configurations.workflow.slaMonitoring}
              onCheckedChange={(checked) => updateConfiguration('workflow', 'slaMonitoring', checked)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotificationConfig = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            System Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(configurations.notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <Label className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</Label>
              <Switch 
                checked={value}
                onCheckedChange={(checked) => updateConfiguration('notifications', key, checked)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Escalation Rules</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Escalation Conditions</Label>
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked />
                <span className="text-sm">SLA breach imminent (80% threshold)</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked />
                <span className="text-sm">Multiple failed attempts</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <span className="text-sm">High-value order delays</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked />
                <span className="text-sm">Merchant complaints</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderIntegrationConfig = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            System Integrations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Inventory Sync</Label>
              <p className="text-sm text-muted-foreground">Real-time inventory synchronization</p>
            </div>
            <Switch 
              checked={configurations.integration.inventorySync}
              onCheckedChange={(checked) => updateConfiguration('integration', 'inventorySync', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Merchant Notifications</Label>
              <p className="text-sm text-muted-foreground">Send automated updates to merchants</p>
            </div>
            <Switch 
              checked={configurations.integration.merchantNotifications}
              onCheckedChange={(checked) => updateConfiguration('integration', 'merchantNotifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Carrier Integration</Label>
              <p className="text-sm text-muted-foreground">Connect with shipping carriers</p>
            </div>
            <Switch 
              checked={configurations.integration.carrierIntegration}
              onCheckedChange={(checked) => updateConfiguration('integration', 'carrierIntegration', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Accounting Sync</Label>
              <p className="text-sm text-muted-foreground">Sync with accounting systems</p>
            </div>
            <Switch 
              checked={configurations.integration.accountingSync}
              onCheckedChange={(checked) => updateConfiguration('integration', 'accountingSync', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label>Analytics</Label>
              <p className="text-sm text-muted-foreground">Enable advanced analytics and reporting</p>
            </div>
            <Switch 
              checked={configurations.integration.analyticsEnabled}
              onCheckedChange={(checked) => updateConfiguration('integration', 'analyticsEnabled', checked)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSLAConfig = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            SLA Targets (minutes)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Picking Time</Label>
              <Input 
                type="number" 
                value={configurations.sla.pickingTime}
                onChange={(e) => updateConfiguration('sla', 'pickingTime', parseInt(e.target.value))}
              />
            </div>
            <div>
              <Label>Packing Time</Label>
              <Input 
                type="number" 
                value={configurations.sla.packingTime}
                onChange={(e) => updateConfiguration('sla', 'packingTime', parseInt(e.target.value))}
              />
            </div>
            <div>
              <Label>Shipping Preparation</Label>
              <Input 
                type="number" 
                value={configurations.sla.shippingTime}
                onChange={(e) => updateConfiguration('sla', 'shippingTime', parseInt(e.target.value))}
              />
            </div>
            <div>
              <Label>Total Fulfillment</Label>
              <Input 
                type="number" 
                value={configurations.sla.totalFulfillment}
                onChange={(e) => updateConfiguration('sla', 'totalFulfillment', parseInt(e.target.value))}
              />
            </div>
          </div>

          <div>
            <Label>Escalation Threshold (%)</Label>
            <p className="text-sm text-muted-foreground mb-2">Escalate when SLA breach risk reaches this percentage</p>
            <Input 
              type="number" 
              max="100"
              value={configurations.sla.escalationThreshold}
              onChange={(e) => updateConfiguration('sla', 'escalationThreshold', parseInt(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-green-700 font-medium">Current Performance</div>
              <div className="text-2xl font-bold text-green-800 dark:text-green-400">94.2%</div>
              <div className="text-green-600">SLA Compliance</div>
            </div>
            <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="text-blue-700 font-medium">Average Fulfillment</div>
              <div className="text-2xl font-bold text-blue-800 dark:text-blue-400">98 min</div>
              <div className="text-blue-600">Actual vs 120 min target</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-4xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[90vw] max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Order Management Configuration</h2>
              <p className="text-sm text-muted-foreground">Configure warehouse operations and workflows</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid grid-cols-5 w-full mb-6">
                  <TabsTrigger value="warehouse" className="flex items-center gap-2">
                    <Building className="w-4 h-4" />
                    Warehouse
                  </TabsTrigger>
                  <TabsTrigger value="workflow" className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Workflow
                  </TabsTrigger>
                  <TabsTrigger value="notifications" className="flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Notifications
                  </TabsTrigger>
                  <TabsTrigger value="integration" className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    Integration
                  </TabsTrigger>
                  <TabsTrigger value="sla" className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    SLA
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="warehouse">{renderWarehouseConfig()}</TabsContent>
                <TabsContent value="workflow">{renderWorkflowConfig()}</TabsContent>
                <TabsContent value="notifications">{renderNotificationConfig()}</TabsContent>
                <TabsContent value="integration">{renderIntegrationConfig()}</TabsContent>
                <TabsContent value="sla">{renderSLAConfig()}</TabsContent>
              </Tabs>
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        <div className="border-t p-6">
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <div className="flex gap-2">
              <Button variant="outline">
                Reset to Defaults
              </Button>
              <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                <CheckCircle className="w-4 h-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
