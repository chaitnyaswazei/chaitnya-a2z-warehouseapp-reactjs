import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { 
  Package, 
  Wrench, 
  Users, 
  Activity, 
  AlertTriangle, 
  Monitor, 
  Target, 
  Settings, 
  X,
  Truck,
  BarChart3,
  CheckCircle,
  Eye,
  UserCheck,
  Plus,
  Filter,
  Globe,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";
import { HardwareReceivingFlow } from "../../flows/document/HardwareReceivingFlow";
import { EquipmentMaintenanceFlow } from "../../flows/device/EquipmentMaintenanceFlow";
import { TeamPerformanceFlow } from "../../flows/analytics/TeamPerformanceFlow";
import { SystemConfigurationFlow } from "../../flows/config/SystemConfigurationFlow";
import { MonitorDevicesFlow } from "../../flows/device/MonitorDevicesFlow";
import { ReportIssueFlow } from "../../flows/alert/ReportIssueFlow";
import { AddDeviceFlow } from "../../flows/device/AddDeviceFlow";
import { DevicePersonalizationFlow } from "../../flows/device/DevicePersonalizationFlow";
import { SystemConfigFlow } from "../../flows/config/SystemConfigFlow";
import { ExportReportFlow } from "../../flows/analytics/ExportReportFlow";
import { BulkUpdateFlow } from "../../flows/inventory/BulkUpdateFlow";
import { ConfigureDeviceFlow } from "../../flows/device/ConfigureDeviceFlow";
import { DeviceDetailsFlow } from "../../flows/device/DeviceDetailsFlow";
import { DeviceHealthFlow } from "../../flows/device/DeviceHealthFlow";
import { DeviceFilterFlow } from "../../flows/device/DeviceFilterFlow";
import { DeviceStatusFlow } from "../../flows/device/DeviceStatusFlow";
import { DeviceTypeFlow } from "../../flows/device/DeviceTypeFlow";
import { AssignDevicesFlow } from "../../flows/device/AssignDevicesFlow";
import { TeamSupportFlow } from "../../flows/support/TeamSupportFlow";
import { ReassignDeviceFlow } from "../../flows/device/ReassignDeviceFlow";
import { ExceptionResolutionFlow } from "../../flows/alert/ExceptionResolutionFlow";
import { GlobalOperationsFlow } from "../../flows/config/GlobalOperationsFlow";
import { SLAComplianceFlow } from "../../flows/support/SLAComplianceFlow";

interface DeviceData {
  id: string;
  name?: string;
  type?: string;
  status?: string;
  location?: string;
  assignedTo?: string;
  serialNumber?: string;
  [key: string]: string | number | boolean | undefined;
}

interface FlowDialogsProps {
  activeFlow: string | null;
  setActiveFlow: (flow: string | null) => void;
  currentRole: UserRole;
  selectedDevice?: DeviceData;
}

export function FlowDialogs({ activeFlow, setActiveFlow, currentRole, selectedDevice }: FlowDialogsProps) {
  return (
    <>
      {/* Hardware Receiving Flow Dialog */}
      <Dialog open={activeFlow === 'hardware-receiving'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-6xl w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Hardware Receiving Workflow</DialogTitle>
          <DialogDescription className="sr-only">
            Complete end-to-end workflow for receiving and processing incoming POS hardware inventory.
          </DialogDescription>
          <div className="h-full flex flex-col">
            {/* Fixed Header */}
            <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-lg">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg text-foreground">Hardware Receiving</h2>
                  <p className="text-sm text-muted-foreground">Scan & log incoming POS hardware</p>
                </div>
              </div>
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="flex justify-center w-full">
                <div className="w-full max-w-4xl">
                  <HardwareReceivingFlow
                    onBack={() => setActiveFlow(null)}
                    onClose={() => setActiveFlow(null)}
                    currentRole={currentRole}
                  />
                </div>
              </div>
            </div>
            
            {/* Fixed Footer */}
            <div className="flex-shrink-0 border-t bg-card p-4">
              <div className="flex gap-3 max-w-4xl mx-auto">
                <Button onClick={() => setActiveFlow(null)} className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Equipment Maintenance Flow Dialog */}
      <Dialog open={activeFlow === 'equipment-maintenance'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-7xl w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Equipment Maintenance Workflow</DialogTitle>
          <DialogDescription className="sr-only">
            Complete equipment maintenance tracking including inspection, issue reporting, and scheduling.
          </DialogDescription>
          <div className="h-full flex flex-col">
            {/* Fixed Header */}
            <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-orange-50 to-amber-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-orange-950/30 rounded-lg">
                  <Wrench className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-lg text-foreground">Equipment Maintenance</h2>
                  <p className="text-sm text-muted-foreground">Track and schedule equipment maintenance</p>
                </div>
              </div>
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="flex justify-center w-full">
                <div className="w-full max-w-6xl p-6">
                  <EquipmentMaintenanceFlow
                    onBack={() => setActiveFlow(null)}
                    onClose={() => setActiveFlow(null)}
                    currentRole={currentRole}
                  />
                </div>
              </div>
            </div>
            
            {/* Fixed Footer */}
            <div className="flex-shrink-0 border-t bg-card p-4">
              <div className="flex gap-3 max-w-6xl mx-auto">
                <Button onClick={() => setActiveFlow(null)} className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Team Performance Flow Dialog */}
      <Dialog open={activeFlow === 'team-performance'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Team Performance Dashboard</DialogTitle>
          <DialogDescription className="sr-only">
            Monitor and analyze staff productivity, SLA compliance, and team metrics.
          </DialogDescription>
          <div className="h-full flex flex-col">
            {/* Fixed Header */}
            <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-emerald-50 to-teal-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Users className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-lg text-foreground">Team Performance</h2>
                  <p className="text-sm text-muted-foreground">Monitor staff productivity & SLA compliance</p>
                </div>
              </div>
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="flex justify-center w-full">
                <div className="w-full max-w-4xl p-6">
                  <TeamPerformanceFlow
                    onBack={() => setActiveFlow(null)}
                    onClose={() => setActiveFlow(null)}
                    currentRole={currentRole}
                  />
                </div>
              </div>
            </div>
            
            {/* Fixed Footer */}
            <div className="flex-shrink-0 border-t bg-card p-4">
              <div className="flex gap-3 max-w-4xl mx-auto">
                <Button onClick={() => setActiveFlow(null)} className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Exception Resolution Flow Dialog */}
      <Dialog open={activeFlow === 'exception-resolution'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Exception Resolution</DialogTitle>
          <DialogDescription className="sr-only">
            Manage and resolve critical issues across hardware, orders, system, and inventory.
          </DialogDescription>
          <ExceptionResolutionFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Global Operations Flow Dialog */}
      <Dialog open={activeFlow === 'global-operations'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[96vw] w-[98vw] h-[94vh] max-h-[1100px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Global Operations Dashboard</DialogTitle>
          <DialogDescription className="sr-only">
            Multi-location performance overview, analytics, and cross-location coordination.
          </DialogDescription>
          <div className="h-full flex flex-col">
            {/* Fixed Header */}
            <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg text-foreground">Global Operations Dashboard</h2>
                  <p className="text-sm text-muted-foreground">Multi-location performance overview & cross-location coordination</p>
                </div>
              </div>
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="w-full">
                <div className="w-full max-w-[1800px] mx-auto p-6">
                  <GlobalOperationsFlow
                    onBack={() => setActiveFlow(null)}
                    onClose={() => setActiveFlow(null)}
                    currentRole={currentRole}
                  />
                </div>
              </div>
            </div>
            
            {/* Fixed Footer */}
            <div className="flex-shrink-0 border-t bg-card p-4">
              <div className="flex gap-3 max-w-[1800px] mx-auto">
                <Button onClick={() => setActiveFlow(null)} className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* SLA Compliance Flow Dialog */}
      <Dialog open={activeFlow === 'sla-compliance'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">SLA Compliance Dashboard</DialogTitle>
          <DialogDescription className="sr-only">
            Comprehensive SLA monitoring, merchant onboarding tracking, violation management, and predictive analytics.
          </DialogDescription>
          <SLAComplianceFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* System Configuration Flow Dialog */}
      <Dialog open={activeFlow === 'system-configuration'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">System Configuration</DialogTitle>
          <DialogDescription className="sr-only">
            Manage system-wide settings and configuration parameters.
          </DialogDescription>
          <div className="h-full flex flex-col">
            {/* Fixed Header */}
            <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-gray-50 to-slate-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg">
                  <Settings className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <h2 className="text-lg text-foreground">System Configuration</h2>
                  <p className="text-sm text-muted-foreground">Manage system-wide settings and configuration parameters</p>
                </div>
              </div>
            </div>
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="w-full">
                <div className="w-full max-w-5xl mx-auto p-6">
                  <SystemConfigurationFlow
                    onBack={() => setActiveFlow(null)}
                    onClose={() => setActiveFlow(null)}
                    currentRole={currentRole}
                  />
                </div>
              </div>
            </div>
            
            {/* Fixed Footer */}
            <div className="flex-shrink-0 border-t bg-card p-4">
              <div className="flex gap-3 max-w-5xl mx-auto">
                <Button onClick={() => setActiveFlow(null)} className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  Close
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Monitor Devices Flow Dialog */}
      <Dialog open={activeFlow === 'monitor-devices'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Monitor Devices</DialogTitle>
          <DialogDescription className="sr-only">
            Monitor device status, performance, and alerts in real-time.
          </DialogDescription>
          <MonitorDevicesFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Report Issue Flow Dialog */}
      <Dialog open={activeFlow === 'report-issue'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-4xl w-[94vw] h-[85vh] max-h-[800px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Report Issue</DialogTitle>
          <DialogDescription className="sr-only">
            Report device issues and technical problems for resolution.
          </DialogDescription>
          <ReportIssueFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Device System Config Flow Dialog */}
      <Dialog open={activeFlow === 'device-system-config'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">System Configuration</DialogTitle>
          <DialogDescription className="sr-only">
            Configure system-wide device settings and management parameters.
          </DialogDescription>
          <SystemConfigFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Export Report Flow Dialog */}
      <Dialog open={activeFlow === 'export-device-report'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Export Device Report</DialogTitle>
          <DialogDescription className="sr-only">
            Generate and export comprehensive device reports and analytics.
          </DialogDescription>
          <ExportReportFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Bulk Update Flow Dialog */}
      <Dialog open={activeFlow === 'bulk-update-devices'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Bulk Update Devices</DialogTitle>
          <DialogDescription className="sr-only">
            Apply bulk updates and configuration changes to multiple devices.
          </DialogDescription>
          <BulkUpdateFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Device Health Flow Dialog */}
      <Dialog open={activeFlow === 'device-health'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Device Health Monitoring</DialogTitle>
          <DialogDescription className="sr-only">
            Monitor device health status and perform diagnostic operations.
          </DialogDescription>
          <DeviceHealthFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
            {...{deviceData: selectedDevice} as any}
          />
        </DialogContent>
      </Dialog>

      {/* Assign Devices Flow Dialog */}
      <Dialog open={activeFlow === 'assign-devices-flow'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Assign Devices</DialogTitle>
          <DialogDescription className="sr-only">
            Assign devices to team members and manage device allocations.
          </DialogDescription>
          <AssignDevicesFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Team Support Flow Dialog */}
      <Dialog open={activeFlow === 'team-support'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Team Support</DialogTitle>
          <DialogDescription className="sr-only">
            Manage team collaboration and support requests for device operations.
          </DialogDescription>
          <TeamSupportFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Reassign Device Flow Dialog */}
      <Dialog open={activeFlow === 'reassign-device-flow'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Reassign Device</DialogTitle>
          <DialogDescription className="sr-only">
            Reassign device ownership and manage handover procedures.
          </DialogDescription>
          <ReassignDeviceFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
            {...{deviceData: selectedDevice} as any}
          />
        </DialogContent>
      </Dialog>

      {/* Configure Device Flow Dialog */}
      <Dialog open={activeFlow === 'configure-device'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Configure Device</DialogTitle>
          <DialogDescription className="sr-only">
            Configure device settings, parameters, and system integration.
          </DialogDescription>
          <ConfigureDeviceFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
            {...{deviceData: selectedDevice} as any}
          />
        </DialogContent>
      </Dialog>

      {/* Device Details Flow Dialog */}
      <Dialog open={activeFlow === 'device-details'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Device Details</DialogTitle>
          <DialogDescription className="sr-only">
            View comprehensive device information, status, and configuration details.
          </DialogDescription>
          <DeviceDetailsFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
            {...{deviceData: selectedDevice} as any}
          />
        </DialogContent>
      </Dialog>

      {/* Device Filter Flow Dialog */}
      <Dialog open={activeFlow === 'device-filter'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Device Filter</DialogTitle>
          <DialogDescription className="sr-only">
            Advanced device filtering with multiple criteria and search options.
          </DialogDescription>
          <DeviceFilterFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Device Status Flow Dialog */}
      <Dialog open={activeFlow === 'device-status'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Device Status Management</DialogTitle>
          <DialogDescription className="sr-only">
            Monitor and manage device status across your fleet with bulk actions and automation.
          </DialogDescription>
          <DeviceStatusFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Device Type Flow Dialog */}
      <Dialog open={activeFlow === 'device-type'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-[90vw] w-[96vw] h-[92vh] max-h-[1000px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Device Type Management</DialogTitle>
          <DialogDescription className="sr-only">
            Manage and analyze devices by type classification with detailed analytics.
          </DialogDescription>
          <DeviceTypeFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Device Personalization Flow Dialog */}
      <Dialog open={activeFlow === 'device-personalization'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-5xl w-[95vw] h-[90vh] max-h-[900px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Device Personalization</DialogTitle>
          <DialogDescription className="sr-only">
            Personalize devices with merchant-specific configurations and settings.
          </DialogDescription>
          <DevicePersonalizationFlow
            onBack={() => setActiveFlow(null)}
            onClose={() => setActiveFlow(null)}
            currentRole={currentRole}
          />
        </DialogContent>
      </Dialog>

      {/* Refresh Devices Flow Dialog */}
      <Dialog open={activeFlow === 'refresh-devices'} onOpenChange={(open) => !open && setActiveFlow(null)}>
        <DialogContent className="max-w-2xl w-[95vw] h-[60vh] max-h-[500px] p-0 overflow-hidden">
          <DialogTitle className="sr-only">Refresh Device Status</DialogTitle>
          <DialogDescription className="sr-only">
            Refresh device status and synchronize with remote devices.
          </DialogDescription>
          <div className="h-full flex flex-col">
            <div className="flex-shrink-0 px-6 py-4 border-b border-border bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-lg">
                  <RefreshCw className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg text-foreground">Refresh Device Status</h2>
                  <p className="text-sm text-muted-foreground">Synchronize with remote devices and update status</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RefreshCw className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg text-foreground mb-2">Device Status Refresh</h3>
                  <p className="text-muted-foreground mb-4">Refreshing device status and connectivity</p>
                  <p className="text-sm text-muted-foreground">Status refresh completed successfully</p>
                </div>
              </div>
            </div>
            
            <div className="flex-shrink-0 border-t bg-card p-4">
              <div className="flex gap-3">
                <Button onClick={() => setActiveFlow(null)} className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
                  Done
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
