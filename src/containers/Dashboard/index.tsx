import { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import { DashboardPage } from "src/components/pages/DashboardPage";
import { getInitialDashboardData } from "src/components/pages/utils/dashboardUtils";
import { USE_MOCK_DATA } from "src/configuration/network/Constants";
import { useInjectReducer, useInjectSaga } from "redux-injectors";

import type { UserRole } from "src/routes/constants";

import {
  apiGetOverview,
  apiGetRealtime,
  resetData,
  updateClassDTO,
  updateResponseDTO,
} from "./actions";
import { pageName } from "./constants";
import reducer from "./reducer";
import saga from "./saga";
import { getClassDTO, getResponseDTO } from "./selectors";

interface DashboardContainerProps {
  currentRole: UserRole;
  onNavigate?: (page: string) => void;
}

const REALTIME_POLL_API_MS = 10_000;
const REALTIME_POLL_MOCK_MS = 2_000;

const DashboardContainer = ({ currentRole, onNavigate }: DashboardContainerProps) => {
  useInjectReducer({ key: pageName, reducer });
  useInjectSaga({ key: pageName, saga });

  const dispatch = useDispatch();
  const classDTO = useSelector(getClassDTO());
  const { dashboardData } = useSelector(getResponseDTO());

  // Seed the response with the role-specific defaults exactly once so the
  // first paint matches the legacy page before any API resolves.
  const seededRef = useRef(false);
  useEffect(() => {
    if (seededRef.current) return;
    seededRef.current = true;
    dispatch(updateResponseDTO({ dashboardData: getInitialDashboardData(currentRole) }));
    dispatch(apiGetOverview());
    return () => {
      dispatch(resetData(currentRole));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Real-time polling: dispatch the saga in API mode, simulate locally in
  // mock mode to mirror the prior page behaviour.
  useEffect(() => {
    if (!classDTO.liveUpdates) return;
    const interval = window.setInterval(() => {
      if (!USE_MOCK_DATA) {
        dispatch(apiGetRealtime());
        return;
      }
      dispatch(
        updateResponseDTO({
          dashboardData: {
            ...dashboardData,
            realTimeData: {
              processingRate: Math.max(
                85,
                Math.min(
                  100,
                  dashboardData.realTimeData.processingRate +
                    (Math.random() - 0.5) * 3,
                ),
              ),
              systemHealth: Math.max(
                95,
                Math.min(
                  100,
                  dashboardData.realTimeData.systemHealth +
                    (Math.random() - 0.5) * 0.5,
                ),
              ),
              activeUsers: Math.max(
                15,
                Math.min(
                  35,
                  dashboardData.realTimeData.activeUsers +
                    Math.floor((Math.random() - 0.5) * 3),
                ),
              ),
            },
          },
        }),
      );
    }, USE_MOCK_DATA ? REALTIME_POLL_MOCK_MS : REALTIME_POLL_API_MS);
    return () => window.clearInterval(interval);
  }, [classDTO.liveUpdates, dashboardData, dispatch]);

  const handleTimePeriodChange = useCallback(
    (period: string) => dispatch(updateClassDTO({ timePeriod: period })),
    [dispatch],
  );
  const handleActiveFlowChange = useCallback(
    (flow: string | null) => dispatch(updateClassDTO({ activeFlow: flow })),
    [dispatch],
  );

  return (
    <DashboardPage
      currentRole={currentRole}
      onNavigate={onNavigate}
      dashboardData={dashboardData}
      isLoading={classDTO.isLoading}
      errorMessage={classDTO.errorMessage}
      timePeriod={classDTO.timePeriod}
      onTimePeriodChange={handleTimePeriodChange}
      activeFlow={classDTO.activeFlow}
      onActiveFlowChange={handleActiveFlowChange}
    />
  );
};

export default DashboardContainer;
