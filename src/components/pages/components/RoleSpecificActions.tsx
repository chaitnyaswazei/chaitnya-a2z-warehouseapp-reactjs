import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Progress } from "../../ui/progress";
import { ArrowRight, Zap, CheckCircle, Clock, TrendingUp, Users, Package, AlertCircle, Target, BarChart3, Activity, Wifi, Shield } from "lucide-react";
import { UserRole } from "../../../App";
import { getRoleActions } from "../constants/dashboardData";
import { mockNotifications } from "../../constants/notificationData";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface RoleSpecificActionsProps {
  currentRole: UserRole;
  setActiveFlow: (flow: string) => void;
}

export function RoleSpecificActions({ currentRole, setActiveFlow }: RoleSpecificActionsProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const actions = getRoleActions(currentRole, setActiveFlow);

  // Get role-specific metrics and status
  const getRoleMetrics = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return {
          status: "active" as const,
          primary: {
            value: "12",
            label: "Tasks Today",
            trend: 8
          },
          secondary: {
            value: "8",
            label: "Completed",
            progress: 67
          }
        };
      
      case "warehouse-manager":
        return {
          status: "busy" as const,
          primary: {
            value: "24",
            label: "Team Members",
            trend: -3
          },
          secondary: {
            value: "156",
            label: "Orders Today",
            progress: 82
          }
        };
      
      case "super-admin":
        return {
          status: "active" as const,
          primary: {
            value: "3",
            label: "System Alerts",
            trend: -25
          },
          secondary: {
            value: "98.5%",
            label: "System Health",
            progress: 98
          }
        };
      
      default:
        return {
          status: "active" as const,
          primary: { value: "0", label: "Items", trend: 0 },
          secondary: { value: "0", label: "Completed", progress: 0 }
        };
    }
  };

  // Get role-specific priority alerts/information
  const getRoleAlerts = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return [
          {
            priority: "high" as const,
            title: "Urgent Pick Required",
            description: "Order #ORD-2024-0156 - Express delivery needed",
            count: "1"
          },
          {
            priority: "medium" as const,
            title: "Low Stock Items",
            description: "3 items in your pick list are running low",
            count: "3"
          }
        ];
      
      case "warehouse-manager":
        return [
          {
            priority: "high" as const,
            title: "Staff Shortage",
            description: "Evening shift needs 2 additional team members",
            count: "2"
          },
          {
            priority: "medium" as const,
            title: "Pending Approvals",
            description: "Order exceptions requiring manager approval",
            count: "7"
          },
          {
            priority: "low" as const,
            title: "Daily Report Ready",
            description: "Team performance metrics available for review"
          }
        ];
      
      case "super-admin":
        return [
          {
            priority: "medium" as const,
            title: "System Update Available",
            description: "Security patch ready for deployment",
            count: "1"
          },
          {
            priority: "low" as const,
            title: "User Management",
            description: "3 pending user access requests for review",
            count: "3"
          },
          {
            priority: "low" as const,
            title: "Compliance Check",
            description: "Weekly compliance report generated"
          }
        ];
      
      default:
        return [];
    }
  };

  // Get current shift information
  const getCurrentShiftInfo = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 14) {
      return "Morning (6AM-2PM)";
    } else if (hour >= 14 && hour < 22) {
      return "Afternoon (2PM-10PM)";
    } else {
      return "Night (10PM-6AM)";
    }
  };

  // Get performance KPIs for role
  const getPerformanceKPIs = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return [
          {
            icon: CheckCircle,
            iconBg: "bg-transparent dark:bg-green-950/30",
            iconColor: "text-green-600",
            value: "94%",
            label: "Pick Accuracy",
            progress: 94,
            trend: 2
          },
          {
            icon: Clock,
            iconBg: "bg-transparent dark:bg-blue-950/30",
            iconColor: "text-blue-600",
            value: "4.2m",
            label: "Avg Pick Time",
            trend: -8
          },
          {
            icon: TrendingUp,
            iconBg: "bg-transparent dark:bg-purple-950/30",
            iconColor: "text-purple-600",
            value: "127",
            label: "Items/Hour",
            progress: 85,
            trend: 12
          },
          {
            icon: Package,
            iconBg: "bg-transparent dark:bg-orange-950/30",
            iconColor: "text-orange-600",
            value: "2",
            label: "Items Pending",
            trend: -50
          }
        ];
      
      case "warehouse-manager":
        return [
          {
            icon: Users,
            iconBg: "bg-transparent dark:bg-blue-950/30",
            iconColor: "text-blue-600",
            value: "89%",
            label: "Team Efficiency",
            progress: 89,
            trend: 5
          },
          {
            icon: Target,
            iconBg: "bg-transparent dark:bg-green-950/30",
            iconColor: "text-green-600",
            value: "92%",
            label: "SLA Compliance",
            progress: 92,
            trend: 3
          },
          {
            icon: BarChart3,
            iconBg: "bg-transparent dark:bg-purple-950/30",
            iconColor: "text-purple-600",
            value: "1,247",
            label: "Orders Processed",
            trend: 18
          },
          {
            icon: AlertCircle,
            iconBg: "bg-transparent dark:bg-orange-950/30",
            iconColor: "text-orange-600",
            value: "7",
            label: "Issues Pending",
            trend: -22
          }
        ];
      
      case "super-admin":
        return [
          {
            icon: Activity,
            iconBg: "bg-transparent dark:bg-green-950/30",
            iconColor: "text-green-600",
            value: "99.2%",
            label: "System Uptime",
            progress: 99,
            trend: 0.1
          },
          {
            icon: Wifi,
            iconBg: "bg-transparent dark:bg-blue-950/30",
            iconColor: "text-blue-600",
            value: "247ms",
            label: "Avg Response",
            trend: -12
          },
          {
            icon: Shield,
            iconBg: "bg-transparent dark:bg-purple-950/30",
            iconColor: "text-purple-600",
            value: "0",
            label: "Security Alerts",
            trend: -100
          },
          {
            icon: Users,
            iconBg: "bg-transparent dark:bg-orange-950/30",
            iconColor: "text-orange-600",
            value: "127",
            label: "Active Users",
            trend: 8
          }
        ];
      
      default:
        return [];
    }
  };

  // Get notification feed (same data as header notification popup)
  const getNotificationFeed = () => {
    // Sort notifications by timestamp (newest first) and filter based on role if needed
    return mockNotifications
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .filter(notification => {
        // Optionally filter notifications based on role relevance
        switch (currentRole) {
          case "fulfillment-staff":
            return notification.category === "orders" || notification.category === "inventory" || notification.category === "hardware";
          case "warehouse-manager":
            return notification.category !== "user" || (notification.priority as string) === "high";
          case "super-admin":
            return true; // Admin sees all notifications
          default:
            return true;
        }
      });
  };

  // Get workload distribution data
  const getWorkloadData = () => {
    switch (currentRole) {
      case "fulfillment-staff":
        return [
          { label: "Completed", value: "8", percentage: 67, color: "#10b981" },
          { label: "In Progress", value: "2", percentage: 17, color: "#f59e0b" },
          { label: "Pending", value: "2", percentage: 16, color: "#6b7280" }
        ];
      
      case "warehouse-manager":
        return [
          { label: "On Track", value: "18", percentage: 75, color: "#10b981" },
          { label: "Behind", value: "4", percentage: 17, color: "#f59e0b" },
          { label: "Offline", value: "2", percentage: 8, color: "#ef4444" }
        ];
      
      case "super-admin":
        return [
          { label: "Active Systems", value: "12", percentage: 86, color: "#10b981" },
          { label: "Maintenance", value: "1", percentage: 7, color: "#f59e0b" },
          { label: "Monitoring", value: "1", percentage: 7, color: "#3b82f6" }
        ];
      
      default:
        return [];
    }
  };



  return (
    <AsyncDataContainer isLoading={isLoading}>
      <div className="space-y-4">
        {/* Role-specific content rendered here */}
      </div>
    </AsyncDataContainer>
  );
}
