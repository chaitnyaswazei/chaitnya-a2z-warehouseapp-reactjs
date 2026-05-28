import { useState } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Loader2
} from "lucide-react";
import { UserRole } from "../../../App";
import { useDeviceMonitoring } from "../hooks/useDeviceMonitoring";
import { AsyncDataContainer } from "../../ui/async-data-container";


import { AlertCard } from "../components/AlertCard";
import { AlertDetailsFlow } from "../alert/AlertDetailsFlow";
import { AlertEscalationFlow } from "../alert/AlertEscalationFlow";
import { AlertReassignmentFlow } from "../alert/AlertReassignmentFlow";
import { getAvailableAlertActions } from "../utils/deviceMonitorUtils";
import { DeviceAlert } from "../constants/deviceMonitorData";

interface MonitorDevicesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function MonitorDevicesFlow({ onBack, onClose, currentRole }: MonitorDevicesFlowProps) {
  const [activeTab, setActiveTab] = useState("alerts");
  const [activeAlertFlow, setActiveAlertFlow] = useState<'details' | 'escalate' | 'reassign' | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<DeviceAlert | null>(null);
  
  // Get current user based on role (mock implementation)
  const getCurrentUser = () => {
    switch (currentRole) {
      case 'fulfillment-staff': return 'John Smith'; // Mock current user
      case 'warehouse-manager': return 'Manager User';
      case 'super-admin': return 'Admin User';
      default: return undefined;
    }
  };

  const currentUser = getCurrentUser();

  const {
    // Data
    alerts,
    
    // State
    isLoading,
    error,
    lastUpdated,
    
    // Actions
    acknowledgeAlert,
    resolveAlert,
    
    // Permissions
    canManageAlerts
  } = useDeviceMonitoring(currentRole, currentUser);



  const handleAlertAction = async (alertId: string, action: string) => {
    try {
      // Find the alert
      const alert = alerts.find(a => a.id === alertId);
      if (!alert) return;

      let result;
      switch (action) {
        case 'view-details':
          setSelectedAlert(alert);
          setActiveAlertFlow('details');
          return;
        case 'escalate':
          setSelectedAlert(alert);
          setActiveAlertFlow('escalate');
          return;
        case 'assign':
          setSelectedAlert(alert);
          setActiveAlertFlow('reassign');
          return;
        case 'acknowledge':
          result = await acknowledgeAlert(alertId);
          break;
        case 'resolve':
        case 'auto-resolve':
          result = await resolveAlert(alertId, action);
          break;
        default:
          console.log(`Action ${action} not implemented yet`);
          return;
      }
      
      if (result.success) {
        console.log(result.message);
      } else {
        console.error(result.message);
      }
    } catch (error) {
      console.error('Alert action failed:', error);
    }
  };

  const handleBackToAlerts = () => {
    setActiveAlertFlow(null);
    setSelectedAlert(null);
  };

  const handleEscalateFromDetails = () => {
    setActiveAlertFlow('escalate');
  };

  const handleReassignFromDetails = () => {
    setActiveAlertFlow('reassign');
  };



  // Render alert flows if active
  if (activeAlertFlow && selectedAlert) {
    switch (activeAlertFlow) {
      case 'details':
        return (
          <AlertDetailsFlow
            alert={selectedAlert}
            onBack={handleBackToAlerts}
            onClose={onClose}
            onEscalate={handleEscalateFromDetails}
            onReassign={handleReassignFromDetails}
            currentRole={currentRole}
          />
        );
      case 'escalate':
        return (
          <AlertEscalationFlow
            alert={selectedAlert}
            onBack={handleBackToAlerts}
            onClose={onClose}
            currentRole={currentRole}
          />
        );
      case 'reassign':
        return (
          <AlertReassignmentFlow
            alert={selectedAlert}
            onBack={handleBackToAlerts}
            onClose={onClose}
            currentRole={currentRole}
          />
        );
    }
  }

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-gradient-to-r from-blue-50 to-indigo-50">

      </div>

      {/* Content is handled by AsyncDataContainer below */}

      {/* Content Tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 px-4 lg:px-6 pt-4">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-foreground">Device Monitoring Dashboard</h3>
              <p className="text-sm text-muted-foreground mt-1">Monitor and manage device alerts and system status</p>
            </div>
            <TabsList className="grid w-full grid-cols-1">
              <TabsTrigger value="alerts" className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Alerts</span>
                <span className="sm:hidden">Alerts</span>
                <span className="ml-1 text-xs">({alerts.filter(a => a.status === 'active').length})</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">


            {/* Alerts Tab */}
            <TabsContent value="alerts" className="h-full mt-0">
              <div className="h-full overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="p-4 lg:p-6 space-y-4">
                    <AsyncDataContainer
                      isLoading={isLoading}
                      isEmpty={alerts.length === 0}
                      error={error ? toAppError(error) : null}
                      skeletonType="list"
                      skeletonCount={3}
                      emptyState={{
                        icon: CheckCircle,
                        title: 'No alerts',
                        description: 'All devices are operating normally.',
                        variant: 'default',
                      }}
                    >
                      {alerts.map((alert) => (
                        <AlertCard
                          key={alert.id}
                          alert={alert}
                          onAction={handleAlertAction}
                          availableActions={getAvailableAlertActions(alert, currentRole)}
                          isLoading={isLoading}
                        />
                      ))}
                    </AsyncDataContainer>
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t px-4 lg:px-6 py-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {lastUpdated && `Last updated: ${lastUpdated.toLocaleTimeString()}`}
          </span>
          <span>
            Alert Management
          </span>
        </div>
      </div>
    </div>
  );
}
