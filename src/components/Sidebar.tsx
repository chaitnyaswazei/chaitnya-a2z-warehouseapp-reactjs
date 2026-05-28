import React, { useState, useEffect } from "react";
import { Badge } from "./ui/badge";
import Logo from "../imports/Logo";
import {
  LayoutDashboard,
  ShoppingCart,
  Archive,
  BarChart3,
  Settings,
  Shield,
  Users,
  X,
  Target,
  Crown,
  UserCheck,
  LifeBuoy,
  WifiOff,
  Wifi,
  AlertTriangle,
  RefreshCw,
  Truck
} from "lucide-react";
import { useNetworkStatus } from "../hooks/useNetworkStatus";

export type UserRole = "fulfillment-staff" | "warehouse-manager" | "super-admin";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  currentRole?: UserRole;
  isMobile?: boolean;
  onClose?: () => void;
  className?: string;
  onGetSupport?: () => void;
}

export function Sidebar({ 
  currentPage, 
  onPageChange, 
  currentRole = "fulfillment-staff", 
  isMobile = false,
  onClose,
  className = "",
  onGetSupport
}: SidebarProps) {
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", id: "dashboard", roles: ["warehouse-manager", "super-admin"] },
    { icon: ShoppingCart, label: "Order Management", id: "order-management", roles: ["fulfillment-staff"] },
    { icon: ShoppingCart, label: "Order Management", id: "manager-dashboard", roles: ["warehouse-manager"] },
    { icon: ShoppingCart, label: "Order Management", id: "admin-dashboard", roles: ["super-admin"] },
    { icon: Archive, label: "Inventory", id: "inventory", roles: ["fulfillment-staff", "warehouse-manager", "super-admin"] },
    { icon: Truck, label: "Suppliers", id: "supplier-management", roles: ["super-admin"] },
    { icon: UserCheck, label: "HRMS", id: "hrms", roles: ["fulfillment-staff", "warehouse-manager", "super-admin"] },
    { icon: BarChart3, label: "Reports & Analytics", id: "reports", roles: ["warehouse-manager", "super-admin"] },
    { icon: Shield, label: "SLA & Compliance", id: "sla-compliance", roles: ["super-admin"] },
    { icon: Users, label: "User Management", id: "user-management", roles: ["super-admin"] },
    { icon: LifeBuoy, label: "Get Help", id: "get-help", roles: ["fulfillment-staff", "warehouse-manager", "super-admin"] },
    { icon: Settings, label: "Settings", id: "settings", roles: ["fulfillment-staff", "warehouse-manager", "super-admin"] },
  ];

  const visibleMenuItems = menuItems.filter(item => item.roles.includes(currentRole));

  // Function to map workflow detail pages to their parent pages for highlighting
  const getActivePageForHighlighting = (page: string): string => {
    const workflowPageMapping: Record<string, string> = {
      "order-workflow-detail": "order-management",
      "manager-workflow-detail": "manager-dashboard", 
      "admin-workflow-detail": "admin-dashboard"
    };
    
    return workflowPageMapping[page] || page;
  };

  const roleLabels: Record<UserRole, string> = {
    "fulfillment-staff": "Warehouse User",
    "warehouse-manager": "Warehouse Manager", 
    "super-admin": "Warehouse Admin"
  };

  const handlePageChange = (pageId: string) => {
    onPageChange(pageId);
    // Auto-close sidebar on mobile after navigation
    if (isMobile && onClose) {
      onClose();
    }
  };

  const handleGetSupport = () => {
    if (onGetSupport) {
      onGetSupport();
    }
    // Auto-close sidebar on mobile after opening support
    if (isMobile && onClose) {
      onClose();
    }
  };

  // Debug: Log props when mobile
  if (isMobile) {
    console.log('Sidebar render - isMobile:', isMobile, 'className:', className);
  }

  return (
    <div className={`
      bg-card border-r border-border h-screen flex flex-col
      ${isMobile ? 'shadow-2xl' : 'relative'}
      ${className}
    `.trim()}>
      {/* Modern gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-transparent pointer-events-none" />
      
      {/* Mobile Close Button */}
      {isMobile && (
        <div className="relative flex justify-end p-3">
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors touch-manipulation"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      )}
      
      {/* Logo Section */}
      <div className={`relative px-3 xl:px-4 2xl:px-5 ${isMobile ? 'py-2' : 'py-3 xl:py-4 2xl:py-5'} border-b border-border`}>
        <div className="flex items-center justify-center mb-2">
          <div className={`${isMobile ? 'w-22 h-7' : 'w-24 h-8 xl:w-28 xl:h-10 2xl:w-32 2xl:h-12'}`}>
            <Logo />
          </div>
        </div>
        <p className={`${isMobile ? 'text-xs' : 'text-xs xl:text-sm 2xl:text-sm'} text-muted-foreground font-medium text-center`}>
          Warehouse Management
        </p>
      </div>

      {/* Navigation Menu */}
      <nav className="relative flex-1 px-2 xl:px-3 2xl:px-4 py-3 xl:py-3 2xl:py-4 overflow-y-auto">
        <div className="space-y-1 xl:space-y-1">
          {visibleMenuItems.map((item, index) => {
            const activePageForHighlighting = getActivePageForHighlighting(currentPage);
            const isActive = activePageForHighlighting === item.id;
            return (
              <div key={index}>
                <button
                  onClick={() => handlePageChange(item.id)}
                  className={`w-full flex items-center gap-3 xl:gap-3 px-3 xl:px-3 2xl:px-4 py-2.5 xl:py-2.5 2xl:py-3 rounded-lg text-left transition-all duration-200 group relative overflow-hidden touch-manipulation ${
                    isActive
                      ? "bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white shadow-lg shadow-indigo-500/25"
                      : "text-foreground hover:bg-muted/80 hover:text-foreground active:bg-muted"
                  }`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] opacity-100" />
                  )}
                  <div className="relative z-10 flex items-center gap-3 xl:gap-3 w-full">
                    <item.icon className={`w-4 h-4 xl:w-5 xl:h-5 2xl:w-5 2xl:h-5 transition-transform duration-200 ${
                      isActive ? 'scale-110' : 'group-hover:scale-105'
                    } flex-shrink-0`} />
                    <span className={`font-medium ${isMobile ? 'text-sm' : 'text-sm xl:text-sm 2xl:text-base'} tracking-wide truncate`}>
                      {item.label}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Bottom section - Network Status */}
      <SidebarNetworkStatus />
    </div>
  );
}

/**
 * Network status indicator for sidebar
 * Shows only when offline or slow connection
 * Green (reconnected) shows briefly then hides
 */
function SidebarNetworkStatus() {
  const {
    isOnline,
    wasOffline,
    isSlowConnection,
    acknowledgeReconnection,
    checkConnection,
  } = useNetworkStatus();

  const [showReconnected, setShowReconnected] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  // Handle reconnection - show green briefly then hide
  useEffect(() => {
    if (wasOffline && isOnline) {
      setShowReconnected(true);
      const timer = setTimeout(() => {
        setShowReconnected(false);
        acknowledgeReconnection();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [wasOffline, isOnline, acknowledgeReconnection]);

  // Handle retry
  const handleRetry = async () => {
    setIsChecking(true);
    await checkConnection();
    setIsChecking(false);
  };

  // Determine what to show
  const getStatus = () => {
    if (!isOnline) return 'offline';
    if (showReconnected) return 'reconnected';
    if (isSlowConnection) return 'slow';
    return null;
  };

  const status = getStatus();

  // Don't render if online and not showing reconnection
  if (!status) {
    return null;
  }

  const statusConfig = {
    offline: {
      icon: WifiOff,
      label: 'Offline',
      bgColor: 'bg-destructive/10',
      textColor: 'text-destructive',
      dotColor: 'bg-destructive',
      showRetry: true,
    },
    slow: {
      icon: AlertTriangle,
      label: 'Slow connection',
      bgColor: 'bg-yellow-500/10',
      textColor: 'text-yellow-600 dark:text-yellow-500',
      dotColor: 'bg-yellow-500',
      showRetry: false,
    },
    reconnected: {
      icon: Wifi,
      label: 'Back online',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-600 dark:text-green-500',
      dotColor: 'bg-green-500',
      showRetry: false,
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="relative p-3 border-t border-border flex-shrink-0">
      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${config.bgColor}`}>
        <span className={`w-2 h-2 rounded-full ${config.dotColor} ${status === 'reconnected' ? 'animate-pulse' : ''}`} />
        <Icon className={`w-4 h-4 ${config.textColor}`} />
        <span className={`text-sm font-medium ${config.textColor} flex-1`}>
          {config.label}
        </span>
        {config.showRetry && (
          <button
            onClick={handleRetry}
            disabled={isChecking}
            className={`p-1 rounded hover:bg-white/20 transition-colors ${config.textColor}`}
            aria-label="Retry connection"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>
    </div>
  );
}
