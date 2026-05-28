import { useCallback, useEffect, useState } from "react";
import { UserRole } from "../../App";
import { WelcomeCard } from "../WelcomeCard";
import { PerformanceAnalytics } from "../PerformanceAnalytics";
import { CriticalAlerts } from "../CriticalAlerts";
import { ActivityFeed } from "../ActivityFeed";

import { QuickMetrics } from "./components/QuickMetrics";
import { FlowDialogs } from "./components/FlowDialogs";
import { getInitialDashboardData } from "./utils/dashboardUtils";
import { AsyncDataContainer } from "../ui/async-data-container";
import { dashboardService } from "../../services/api";
import { USE_MOCK_DATA } from "../../config/api";

interface DashboardData {
  welcomeData: {
    staffInfo: {
      name: string;
      role: UserRole;
      avatar?: string;
    };
    shiftDetails: {
      startTime: Date;
      hoursLogged: number;
      productivity: number;
      liveStatus: "active" | "on_break" | "idle";
    };
    todaysPerformance: {
      tasksCompleted: number;
      accuracyRate: number;
      slaCompliance: number;
    };
  };
  metrics: {
    totalOrders: number;
    pendingTasks: number;
    teamPerformance: number;
    alertsCount: number;
  };
  realTimeData: {
    processingRate: number;
    systemHealth: number;
    activeUsers: number;
  };
}

interface DashboardPageProps {
  currentRole: UserRole;
  onNavigate?: (page: string) => void;
  // Container-managed props. When supplied the page renders the provided
  // state and skips its internal data fetch. Legacy callers can omit them
  // to keep the standalone behaviour.
  dashboardData?: DashboardData;
  isLoading?: boolean;
  errorMessage?: string | null;
  timePeriod?: string;
  onTimePeriodChange?: (period: string) => void;
  activeFlow?: string | null;
  onActiveFlowChange?: (flow: string | null) => void;
}

export function DashboardPage({
  currentRole,
  onNavigate,
  dashboardData: managedDashboardData,
  isLoading: managedIsLoading,
  errorMessage: managedErrorMessage,
  timePeriod: managedTimePeriod,
  onTimePeriodChange,
  activeFlow: managedActiveFlow,
  onActiveFlowChange,
}: DashboardPageProps) {
  const isManaged = managedDashboardData !== undefined;

  // Local state — only used when the page is rendered without a container.
  const [localActiveFlow, setLocalActiveFlow] = useState<string | null>(null);
  const [localDashboardData, setLocalDashboardData] = useState<DashboardData>(
    getInitialDashboardData(currentRole),
  );
  const [localLiveUpdates] = useState(true);
  const [localTimePeriod, setLocalTimePeriod] = useState<string>("daily");
  const [localIsLoading, setLocalIsLoading] = useState(false);
  const [localError, setLocalError] = useState<Error | null>(null);

  const dashboardData = managedDashboardData ?? localDashboardData;
  const isLoading = managedIsLoading ?? localIsLoading;
  const error = managedErrorMessage
    ? new Error(managedErrorMessage)
    : localError;
  const timePeriod = managedTimePeriod ?? localTimePeriod;
  const activeFlow = managedActiveFlow ?? localActiveFlow;

  const handleTimePeriodChange = useCallback(
    (period: string) => {
      if (onTimePeriodChange) onTimePeriodChange(period);
      else setLocalTimePeriod(period);
    },
    [onTimePeriodChange],
  );

  const handleActiveFlowChange = useCallback(
    (flow: string | null) => {
      if (onActiveFlowChange) onActiveFlowChange(flow);
      else setLocalActiveFlow(flow);
    },
    [onActiveFlowChange],
  );

  const fetchDashboard = useCallback(async () => {
    if (USE_MOCK_DATA) return;
    setLocalIsLoading(true);
    setLocalError(null);
    try {
      const overview = await dashboardService.getOverview();
      setLocalDashboardData((prev) => ({
        ...prev,
        metrics: {
          totalOrders: overview.total_orders ?? prev.metrics.totalOrders,
          pendingTasks: overview.pending_orders ?? prev.metrics.pendingTasks,
          teamPerformance: Math.round(
            overview.sla_compliance_rate ?? prev.metrics.teamPerformance,
          ),
          alertsCount: prev.metrics.alertsCount,
        },
      }));
    } catch (err) {
      console.error("[Dashboard] API error, using mock data:", err);
      setLocalError(err instanceof Error ? err : new Error("Failed to load dashboard"));
      setLocalDashboardData(getInitialDashboardData(currentRole));
    } finally {
      setLocalIsLoading(false);
    }
  }, [currentRole]);

  useEffect(() => {
    if (isManaged) return;
    fetchDashboard();
  }, [fetchDashboard, isManaged]);

  useEffect(() => {
    if (isManaged) return;
    if (!localLiveUpdates) return;
    const interval = setInterval(async () => {
      if (!USE_MOCK_DATA) {
        try {
          const realtime = await dashboardService.getRealtimeData();
          setLocalDashboardData((prev) => ({
            ...prev,
            realTimeData: {
              processingRate:
                realtime.current_picking + realtime.current_packing > 0
                  ? 94
                  : prev.realTimeData.processingRate,
              systemHealth: 99.2,
              activeUsers: realtime.staff_on_duty ?? prev.realTimeData.activeUsers,
            },
          }));
        } catch {
          // silently fall back to simulated data on polling failure
        }
      } else {
        setLocalDashboardData((prev) => ({
          ...prev,
          realTimeData: {
            processingRate: Math.max(85, Math.min(100, prev.realTimeData.processingRate + (Math.random() - 0.5) * 3)),
            systemHealth: Math.max(95, Math.min(100, prev.realTimeData.systemHealth + (Math.random() - 0.5) * 0.5)),
            activeUsers: Math.max(15, Math.min(35, prev.realTimeData.activeUsers + Math.floor((Math.random() - 0.5) * 3))),
          },
        }));
      }
    }, USE_MOCK_DATA ? 2000 : 10000);
    return () => clearInterval(interval);
  }, [isManaged, localLiveUpdates]);

  return (
    <AsyncDataContainer isLoading={isLoading} error={error} minHeight="auto">
    <div className="p-4 sm:p-6 lg:p-8 mx-auto w-full space-y-6">
      <WelcomeCard currentRole={currentRole} timePeriod={timePeriod} onTimePeriodChange={handleTimePeriodChange} />
      <CriticalAlerts currentRole={currentRole} timePeriod={timePeriod} />
      <QuickMetrics currentRole={currentRole} dashboardData={dashboardData as any} onNavigate={onNavigate} timePeriod={timePeriod} />
      <div className="w-full space-y-4 sm:space-y-6 lg:space-y-8 xl:space-y-10">
        <PerformanceAnalytics currentRole={currentRole} timePeriod={timePeriod} />
        <ActivityFeed currentRole={currentRole} timePeriod={timePeriod} />
      </div>
      <FlowDialogs
        activeFlow={activeFlow}
        setActiveFlow={handleActiveFlowChange}
        currentRole={currentRole}
      />
    </div>
    </AsyncDataContainer>
  );
}
