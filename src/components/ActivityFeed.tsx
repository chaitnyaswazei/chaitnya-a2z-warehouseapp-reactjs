import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import {
  Activity,
  Package,
  Truck,
  CheckCircle,
  ArrowRight,
  User,
  Users,
  Clock,
  MapPin,
  AlertCircle,
  Settings,
  Shield,
  Database,
  BarChart3,
  Target,
  LucideIcon
} from "lucide-react";
import { UserRole } from "../App";

interface ActivityFeedProps {
  currentRole: UserRole;
  timePeriod: string;
}

interface ActivityItem {
  id: number;
  type: "assignment" | "picking" | "packing" | "shipping" | "system" | "user" | "admin" | "security" | "compliance" | "analytics";
  title: string;
  description: string;
  user?: string;
  location?: string;
  time: string;
  status: "completed" | "in-progress" | "pending" | "warning" | "critical";
  icon: LucideIcon;
  orderNumber?: string;
}

export function ActivityFeed({ currentRole, timePeriod }: ActivityFeedProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Mock activity data - in real app this would come from an API
  const getActivityData = (): ActivityItem[] => {
    // Warehouse User (Fulfillment Staff) specific activities
    const warehouseActivities: ActivityItem[] = [
      {
        id: 1,
        type: "picking",
        title: "Pick task completed",
        description: "Successfully picked 8 items from Order #ORD-2024-0156",
        user: "You",
        location: "Zone A - Aisle 2",
        time: "3 minutes ago",
        status: "completed",
        icon: CheckCircle,
        orderNumber: "ORD-2024-0156"
      },
      {
        id: 2,
        type: "assignment",
        title: "New pick task assigned",
        description: "12 POS terminals and accessories - Priority order",
        user: "Sarah Manager",
        location: "Zone B - Multiple",
        time: "5 minutes ago",
        status: "pending",
        icon: Package,
        orderNumber: "ORD-2024-0158"
      },
      {
        id: 3,
        type: "packing",
        title: "Order packed and ready",
        description: "5 card readers packed with documentation included",
        user: "Mike Davis",
        location: "Packing Station 3",
        time: "12 minutes ago",
        status: "completed",
        icon: Package,
        orderNumber: "ORD-2024-0154"
      },
      {
        id: 4,
        type: "system",
        title: "Stock location updated",
        description: "Moved 25 POS stands from A-2-15 to B-1-08",
        user: "You",
        location: "Zone A → Zone B",
        time: "18 minutes ago",
        status: "completed",
        icon: ArrowRight
      },
      {
        id: 5,
        type: "picking",
        title: "Item substitution required",
        description: "POS Model X-200 out of stock - awaiting manager approval",
        user: "You",
        location: "Zone C - Aisle 5",
        time: "25 minutes ago",
        status: "warning",
        icon: AlertCircle,
        orderNumber: "ORD-2024-0152"
      },
      {
        id: 6,
        type: "assignment",
        title: "Quality check completed",
        description: "Verified 3 POS devices - all passed functionality tests",
        user: "You",
        location: "QC Station 1",
        time: "32 minutes ago",
        status: "completed",
        icon: CheckCircle,
        orderNumber: "ORD-2024-0149"
      },
      {
        id: 7,
        type: "system",
        title: "Inventory count logged",
        description: "Cycle count completed for Zone A - 2 discrepancies found",
        user: "You",
        location: "Zone A",
        time: "45 minutes ago",
        status: "warning",
        icon: Package
      },
      {
        id: 8,
        type: "picking",
        title: "Express order prioritized",
        description: "Rush delivery required - moved to front of pick queue",
        user: "System",
        location: "Priority Queue",
        time: "52 minutes ago",
        status: "in-progress",
        icon: Clock,
        orderNumber: "ORD-2024-0160"
      }
    ];

    const managerActivities: ActivityItem[] = [
      {
        id: 1,
        type: "user",
        title: "Team member shift started",
        description: "Sarah Johnson clocked in for afternoon shift - Zone B supervisor",
        user: "Sarah Johnson",
        location: "Zone B",
        time: "5 minutes ago",
        status: "completed",
        icon: User
      },
      {
        id: 2,
        type: "assignment",
        title: "Priority order approval required",
        description: "Express shipment #ORD-2024-0158 needs manager authorization",
        user: "System Alert",
        location: "Manager Queue",
        time: "8 minutes ago",
        status: "pending",
        icon: AlertCircle,
        orderNumber: "ORD-2024-0158"
      },
      {
        id: 3,
        type: "system",
        title: "Exception resolution completed",
        description: "Out-of-stock substitution approved for Order #ORD-2024-0152",
        user: "You",
        location: "Manager Console",
        time: "12 minutes ago",
        status: "completed",
        icon: CheckCircle,
        orderNumber: "ORD-2024-0152"
      },
      {
        id: 4,
        type: "assignment",
        title: "Team performance target met",
        description: "Zone A team exceeded daily picking quota by 15%",
        user: "Mike Davis (Lead)",
        location: "Zone A",
        time: "18 minutes ago",
        status: "completed",
        icon: CheckCircle
      },
      {
        id: 5,
        type: "system",
        title: "Inventory discrepancy escalated",
        description: "2 unit variance in POS terminals requires manager review",
        user: "Emily Chen",
        location: "Zone C - Aisle 7",
        time: "25 minutes ago",
        status: "warning",
        icon: AlertCircle
      },
      {
        id: 6,
        type: "shipping",
        title: "Late shipment alert resolved",
        description: "Expedited processing authorized for delayed order",
        user: "You",
        location: "Dispatch Center",
        time: "32 minutes ago",
        status: "completed",
        icon: Truck,
        orderNumber: "ORD-2024-0149"
      },
      {
        id: 7,
        type: "user",
        title: "Staff training completed",
        description: "3 team members completed safety certification renewal",
        user: "Training System",
        location: "Training Room",
        time: "45 minutes ago",
        status: "completed",
        icon: CheckCircle
      },
      {
        id: 8,
        type: "system",
        title: "Equipment maintenance scheduled",
        description: "Forklift #FL-003 scheduled for preventive maintenance",
        user: "You",
        location: "Equipment Bay",
        time: "52 minutes ago",
        status: "in-progress",
        icon: AlertCircle
      },
      {
        id: 9,
        type: "assignment",
        title: "Overtime authorization granted",
        description: "Extended shift approved for urgent order completion",
        user: "You",
        location: "HR System",
        time: "1 hour ago",
        status: "completed",
        icon: Clock
      },
      {
        id: 10,
        type: "shipping",
        title: "Daily dispatch summary",
        description: "18 orders shipped successfully, 2 pending carrier pickup",
        user: "Dispatch System",
        location: "Loading Dock",
        time: "1 hour ago",
        status: "completed",
        icon: Package
      }
    ];

    // Warehouse Admin specific activities
    const adminActivities: ActivityItem[] = [
      {
        id: 1,
        type: "admin",
        title: "User Role Updated",
        description: "Manager privileges assigned to Sarah Chen for Zone A operations",
        user: "System Admin",
        location: "User Management",
        time: "2 minutes ago",
        status: "completed",
        icon: User
      },
      {
        id: 2,
        type: "compliance",
        title: "SLA Compliance Alert",
        description: "Processing time threshold exceeded - immediate review required",
        user: "System Monitor",
        location: "Zone B",
        time: "8 minutes ago",
        status: "critical",
        icon: AlertCircle
      },
      {
        id: 3,
        type: "system",
        title: "Warehouse Zone Reconfiguration",
        description: "Storage layout optimization completed for improved efficiency",
        user: "Operations Team",
        location: "Zone C",
        time: "15 minutes ago",
        status: "completed",
        icon: Settings
      },
      {
        id: 4,
        type: "analytics",
        title: "Performance Metrics Compiled",
        description: "Monthly performance analytics generated for management review",
        user: "Analytics System",
        location: "All Zones",
        time: "32 minutes ago",
        status: "completed",
        icon: BarChart3
      },
      {
        id: 5,
        type: "system",
        title: "Equipment Maintenance Scheduled",
        description: "Preventive maintenance initiated for sorting equipment",
        user: "Maintenance Team",
        location: "Zone A",
        time: "45 minutes ago",
        status: "in-progress",
        icon: Settings
      },
      {
        id: 6,
        type: "security",
        title: "Security Access Updated",
        description: "Access permissions modified for contractor personnel",
        user: "Security Admin",
        location: "Main Entrance",
        time: "1 hour ago",
        status: "completed",
        icon: Shield
      },
      {
        id: 7,
        type: "system",
        title: "Capacity Planning Alert",
        description: "Storage utilization approaching 85% threshold - expansion needed",
        user: "Planning System",
        location: "All Zones",
        time: "1 hour ago",
        status: "warning",
        icon: Database
      },
      {
        id: 8,
        type: "admin",
        title: "Cross-Department Coordination",
        description: "Quality team aligned with fulfillment for new protocols",
        user: "Department Heads",
        location: "Conference Room",
        time: "2 hours ago",
        status: "completed",
        icon: Users
      },
      {
        id: 9,
        type: "compliance",
        title: "Audit Log Review",
        description: "Weekly compliance audit completed - 2 minor issues noted",
        user: "Compliance Officer",
        location: "Admin Office",
        time: "3 hours ago",
        status: "warning",
        icon: Shield
      },
      {
        id: 10,
        type: "analytics",
        title: "Strategic KPI Assessment",
        description: "Q1 objectives tracking shows 98% target achievement",
        user: "Business Intelligence",
        location: "Executive Dashboard",
        time: "4 hours ago",
        status: "completed",
        icon: Target
      }
    ];

    // Return role-specific activities
    if (currentRole === "fulfillment-staff") {
      return warehouseActivities;
    } else if (currentRole === "warehouse-manager") {
      return managerActivities;
    } else {
      return adminActivities; // Admins see admin-specific view
    }
  };

  const activities = getActivityData();

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "completed":
        return {
          badge: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800",
          accent: "bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800"
        };
      case "in-progress":
        return {
          badge: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800",
          accent: "bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
        };
      case "pending":
        return {
          badge: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
          accent: "bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800"
        };
      case "warning":
        return {
          badge: "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800",
          accent: "bg-transparent dark:bg-orange-950/20 border-orange-200 dark:border-orange-800"
        };
      case "critical":
        return {
          badge: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800",
          accent: "bg-transparent dark:bg-red-950/20 border-red-200 dark:border-red-800"
        };
      default:
        return {
          badge: "bg-muted text-foreground border-border",
          accent: "bg-muted border-border"
        };
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "assignment":
        return "text-[#747ED1]";
      case "picking":
        return "text-blue-600";
      case "packing":
        return "text-green-600";
      case "shipping":
        return "text-purple-600";
      case "system":
        return "text-muted-foreground";
      case "user":
        return "text-indigo-600";
      case "admin":
        return "text-[#747ED1]";
      case "security":
        return "text-red-600";
      case "compliance":
        return "text-orange-600";
      case "analytics":
        return "text-emerald-600";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading} minHeight="auto">
      <Card className="bg-card border border-border shadow-sm w-full">
        <CardHeader className="flex items-center gap-2">
          {/* Header */}
          <div className="w-8 h-8 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground leading-none">
              {currentRole === "super-admin" ? "System Activity" : "Activity Feed"}
            </h3>
            <p className="text-xs text-muted-foreground">
              {currentRole === "super-admin" ? "Administrative operations overview" : "Recent warehouse operations"}
            </p>
          </div>
        </CardHeader>

        <CardContent>
          {/* Activity Feed - Scrollable Container */}
          <ScrollArea className="h-[300px] md:h-[320px] lg:h-[340px] xl:h-[360px] w-full pr-2">
            <div className="space-y-4">
              {activities.map((activity) => {
                const statusStyles = getStatusStyles(activity.status);
                const typeColor = getTypeColor(activity.type);
                
                return (
                  <div 
                    key={activity.id} 
                    className="bg-card border border-border rounded-lg p-3 hover:shadow-sm transition-all duration-200 hover:border-border"
                  >
                    {/* Single line with all information */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0 flex items-center gap-2">
                        <span className="text-base text-foreground truncate">
                          {activity.description}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="text-xs text-muted-foreground">
                {activities.length} recent activities
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </AsyncDataContainer>
  );
}
