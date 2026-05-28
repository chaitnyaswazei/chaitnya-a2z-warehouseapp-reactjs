import { UserRole } from "../../../App";

// Helper function to format numbers for display in cards
export const formatNumber = (value: number, isPercentage: boolean = false) => {
  if (isPercentage) {
    // Round percentages to 1 decimal place if needed, or whole number
    return value % 1 === 0 ? value.toString() : value.toFixed(1);
  }
  
  // Format large numbers with K, M suffixes
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  } else if (value >= 1000) {
    return (value / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  } else if (value % 1 !== 0) {
    // Round decimals to 1 decimal place
    return value.toFixed(1);
  }
  
  return value.toString();
};

export const getInitialDashboardData = (currentRole: UserRole) => {
  const getRoleBasedMetrics = (role: UserRole) => {
    const metricsData = {
      "fulfillment-staff": {
        totalOrders: 42,      // Individual task count
        pendingTasks: 8,      // Personal pending items
        teamPerformance: 89,  // Personal performance score
        alertsCount: 2,       // Personal alerts
      },
      "warehouse-manager": {
        totalOrders: 347,     // Team orders being processed
        pendingTasks: 23,     // Team pending tasks
        teamPerformance: 91,  // Overall team performance
        alertsCount: 7,       // Team-wide alerts
      },
      "super-admin": {
        totalOrders: 1284,    // Global daily operations
        pendingTasks: 89,     // System-wide pending items
        teamPerformance: 94,  // Global efficiency score
        alertsCount: 15,      // System-wide alerts
      },
    };
    return metricsData[role];
  };

  return {
    welcomeData: {
      staffInfo: {
        name: "John Doe",
        role: currentRole,
      },
      shiftDetails: {
        startTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
        hoursLogged: 4.2,
        productivity: currentRole === 'fulfillment-staff' ? 87 : 
                     currentRole === 'warehouse-manager' ? 89 : 94,
        liveStatus: "active" as const,
      },
      todaysPerformance: {
        tasksCompleted: currentRole === 'fulfillment-staff' ? 24 : 
                       currentRole === 'warehouse-manager' ? 45 : 78,
        accuracyRate: currentRole === 'fulfillment-staff' ? 98.5 : 
                     currentRole === 'warehouse-manager' ? 94.8 : 99.1,
        slaCompliance: currentRole === 'fulfillment-staff' ? 96.2 : 
                      currentRole === 'warehouse-manager' ? 97.1 : 98.9,
      },
    },
    metrics: {
      totalOrders: getRoleBasedMetrics(currentRole).totalOrders,
      pendingTasks: getRoleBasedMetrics(currentRole).pendingTasks,
      teamPerformance: getRoleBasedMetrics(currentRole).teamPerformance,
      alertsCount: getRoleBasedMetrics(currentRole).alertsCount,
    },
    realTimeData: {
      processingRate: 94.3,
      systemHealth: 99.2,
      activeUsers: currentRole === 'super-admin' ? 47 : 23,
    },
  };
};
