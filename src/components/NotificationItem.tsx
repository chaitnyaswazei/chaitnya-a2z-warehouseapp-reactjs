import { useEffect } from "react";
import React, { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Info, 
  Package, 
  User, 
  Monitor, 
  BarChart3,
  ChevronRight,
  Dot,
  MapPin,
  Calendar,
  Loader2
} from "lucide-react";
import { Notification } from "./constants/notificationData";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onAction: (notification: Notification) => void;
  onViewDetails: (notification: Notification) => void;
  compact?: boolean;
}

export function NotificationItem({ 
  notification, 
  onMarkAsRead, 
  onAction, 
  onViewDetails,
  compact = false 
}: NotificationItemProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [isActionLoading, setIsActionLoading] = useState(false);
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "alert": return <AlertTriangle className="w-4 h-4" />;
      case "task": return <CheckCircle className="w-4 h-4" />;
      case "warning": return <AlertTriangle className="w-4 h-4" />;
      case "info": return <Info className="w-4 h-4" />;
      case "update": return <CheckCircle className="w-4 h-4" />;
      case "system": return <Monitor className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string, priority: string) => {
    if (priority === "high") return "text-red-600 bg-transparent dark:bg-red-950/30";
    
    switch (type) {
      case "alert": return "text-red-600 bg-transparent dark:bg-red-950/30";
      case "task": return "text-blue-600 bg-transparent dark:bg-blue-950/30";
      case "warning": return "text-orange-600 bg-transparent dark:bg-orange-950/30";
      case "info": return "text-blue-600 bg-transparent dark:bg-blue-950/30";
      case "update": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "system": return "text-purple-600 bg-transparent dark:bg-purple-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
      case "high": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800";
      case "medium": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
      case "low": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
      default: return "bg-muted text-foreground border-border";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "hardware": return <Package className="w-3 h-3" />;
      case "orders": return <CheckCircle className="w-3 h-3" />;
      case "inventory": return <Package className="w-3 h-3" />;
      case "system": return <Monitor className="w-3 h-3" />;
      case "user": return <User className="w-3 h-3" />;
      case "performance": return <BarChart3 className="w-3 h-3" />;
      default: return <Info className="w-3 h-3" />;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now.getTime() - time.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return time.toLocaleDateString();
  };

  const handleMarkAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log('Marking notification as read:', notification.id);
    onMarkAsRead(notification.id);
  };

  const handleAction = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log('Notification action triggered:', notification.actionLabel, notification.actionId);
    
    setIsActionLoading(true);
    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 500));
      onAction(notification);
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log('Viewing notification details:', notification.id);
    onViewDetails(notification);
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div
      className={`
        group relative border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors cursor-pointer
        ${!notification.isRead ? "bg-transparent dark:bg-blue-950/20/30" : ""}
        ${compact ? "p-3" : "p-4"}
      `}
      onClick={handleViewDetails}
    >
      {/* Unread indicator */}
      {!notification.isRead && (
        <div className="absolute left-3 top-4 w-2 h-2 bg-transparent dark:bg-blue-950/200 rounded-full flex-shrink-0" />
      )}

      <div className={`flex items-start gap-3 ${!notification.isRead ? "ml-5" : "ml-3"}`}>
        {/* Type Icon */}
        <div className={`p-2.5 rounded-lg ${getTypeColor(notification.type, notification.priority)} flex-shrink-0 mt-0.5`}>
          {getTypeIcon(notification.type)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h4 className={`font-medium text-foreground line-clamp-2 leading-snug ${compact ? "text-sm" : "text-base"}`}>
              {notification.title}
            </h4>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`text-xs text-muted-foreground font-medium ${compact ? "text-xs" : "text-xs"}`}>
                {formatTimeAgo(notification.timestamp)}
              </span>
              {!notification.isRead && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-6 h-6 p-0 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-transparent dark:bg-blue-950/30 rounded-full"
                  onClick={handleMarkAsRead}
                  title="Mark as read"
                >
                  <CheckCircle className="w-4 h-4 text-blue-500 hover:text-blue-600" />
                </Button>
              )}
            </div>
          </div>

          <p className={`text-muted-foreground line-clamp-2 mb-3 leading-relaxed ${compact ? "text-sm" : "text-sm"}`}>
            {notification.message}
          </p>

          {/* Metadata Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              {/* Priority Badge */}
              <Badge 
                variant="outline" 
                className={`
                  text-xs h-5 px-2 border font-medium flex items-center
                  ${getPriorityColor(notification.priority)}
                `}
              >
                {notification.priority.toUpperCase()}
              </Badge>

              {/* Category */}
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {getCategoryIcon(notification.category)}
                <span className="capitalize font-medium">{notification.category}</span>
              </div>

              {/* Location */}
              {notification.location && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate max-w-20">{notification.location}</span>
                </div>
              )}

              {/* Assigned To */}
              {notification.assignedTo && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <User className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate max-w-24">{notification.assignedTo}</span>
                </div>
              )}

              {/* Related Entity */}
              {notification.relatedEntity && (
                <div className="flex items-center gap-1 text-xs text-blue-600 font-medium">
                  <span>#{notification.relatedEntity.id}</span>
                </div>
              )}
            </div>

            {/* Action Button */}
            {notification.actionRequired && notification.actionLabel && 
             notification.actionLabel !== "Process Order" && 
             notification.actionLabel !== "Reorder Stock" && (
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7 px-3 flex-shrink-0 font-medium hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300 hover:text-blue-700 transition-all duration-200 shadow-sm"
                onClick={handleAction}
                disabled={isActionLoading}
              >
                {isActionLoading ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {notification.actionLabel}
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
