import React, { useState, useCallback, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { 
  Bell, 
  MoreHorizontal, 
  Search, 
  Filter, 
  CheckCircle, 
  RefreshCw,
  X,
  AlertTriangle,
  Package,
  User,
  Monitor,
  BarChart3,
  Info,
  Eye,
  EyeOff,
  Trash2,
  Archive
} from "lucide-react";
import { NotificationItem } from "./NotificationItem";
import { Notification, mockNotifications } from "./constants/notificationData";
import { UserRole } from "../App";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";

interface NotificationPanelProps {
  currentRole: UserRole;
  onClose: () => void;
  onNotificationClick: (notification: Notification) => void;
  onOpenFullView: () => void;
}

export function NotificationPanel({ 
  currentRole, 
  onClose, 
  onNotificationClick,
  onOpenFullView 
}: NotificationPanelProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  // Filter notifications based on role and current filters
  const filteredNotifications = notifications.filter(notification => {
    // Role-based filtering
    const roleFilter = currentRole === "super-admin" || 
      (currentRole === "warehouse-manager" && ["hardware", "orders", "inventory", "user"].includes(notification.category)) ||
      (currentRole === "fulfillment-staff" && ["hardware", "orders", "inventory"].includes(notification.category));

    if (!roleFilter) return false;

    // Tab filtering
    const tabFilter = activeTab === "all" || 
      (activeTab === "unread" && !notification.isRead) ||
      (activeTab === "urgent" && notification.priority === "high") ||
      (activeTab === "tasks" && notification.actionRequired);

    if (!tabFilter) return false;

    // Search filtering
    const searchFilter = searchTerm === "" || 
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase());

    if (!searchFilter) return false;

    // Type filtering
    const typeFilter = filterType === "all" || notification.type === filterType;

    return typeFilter;
  });

  // Calculate counts based on displayed notifications (limited to 2)
  const displayedNotifications = filteredNotifications.slice(0, 2);
  const unreadCount = displayedNotifications.filter(n => !n.isRead).length;
  const urgentCount = displayedNotifications.filter(n => n.priority === "high" && !n.isRead).length;
  const taskCount = displayedNotifications.filter(n => n.actionRequired && !n.isRead).length;

  const handleMarkAsRead = useCallback((id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  }, []);

  const handleMarkAllAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, isRead: true }))
    );
  }, []);

  const handleNotificationAction = useCallback((notification: Notification) => {
    console.log('Notification action handled in panel:', notification.actionLabel);
    onNotificationClick(notification);
    handleMarkAsRead(notification.id);
  }, [onNotificationClick, handleMarkAsRead]);

  const handleClearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "hardware": return <Package className="w-4 h-4" />;
      case "orders": return <CheckCircle className="w-4 h-4" />;
      case "inventory": return <Package className="w-4 h-4" />;
      case "system": return <Monitor className="w-4 h-4" />;
      case "user": return <User className="w-4 h-4" />;
      case "performance": return <BarChart3 className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="w-96 max-w-sm bg-card border border-border rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-foreground" />
            <h3 className="font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <Badge variant="secondary" className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {unreadCount}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="w-8 h-8 p-0 hover:bg-destructive/10 transition-colors duration-200"
              title="Close"
            >
              <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            className="text-xs h-7 transition-all duration-200"
          >
            <CheckCircle className="w-3 h-3 mr-1" />
            Mark All Read
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearAll}
            disabled={notifications.length === 0}
            className="text-xs h-7 transition-all duration-200"
          >
            <Archive className="w-3 h-3 mr-1" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 border-b border-border rounded-none bg-transparent">
          <TabsTrigger value="all" className="relative">
            All
            {displayedNotifications.length > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs bg-muted">
                {displayedNotifications.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="unread" className="relative">
            Unread
            {unreadCount > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="urgent" className="relative">
            Urgent
            {urgentCount > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
                {urgentCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="tasks" className="relative">
            Tasks
            {taskCount > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                {taskCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Search and Filter */}
        <div className="p-3 border-b border-border space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-8 text-sm"
            />
          </div>
          
          <div className="flex items-center gap-2">

          </div>
        </div>

        {/* Notification Content */}
        <TabsContent value={activeTab} className="m-0">
          <ScrollArea className="h-96">
            {filteredNotifications.length > 0 ? (
              <div className="divide-y divide-border/50">
                {filteredNotifications.slice(0, 2).map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onMarkAsRead={handleMarkAsRead}
                    onAction={handleNotificationAction}
                    onViewDetails={() => onNotificationClick(notification)}
                    compact={true}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Bell className="w-12 h-12 text-muted-foreground/50 mb-3" />
                <h4 className="font-medium text-foreground mb-1">No notifications</h4>
                <p className="text-sm text-muted-foreground">
                  {activeTab === "unread" && "All caught up! No unread notifications."}
                  {activeTab === "urgent" && "No urgent notifications at the moment."}
                  {activeTab === "tasks" && "No pending tasks in notifications."}
                  {activeTab === "all" && searchTerm && "No notifications match your search."}
                  {activeTab === "all" && !searchTerm && "You're all caught up!"}
                </p>
              </div>
            )}
          </ScrollArea>
        </TabsContent>
      </Tabs>


    </div>
    </AsyncDataContainer>
  );
}
