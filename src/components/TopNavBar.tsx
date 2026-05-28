import React, { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { SimpleThemeToggle } from "./ui/theme-toggle";
import { Bell, ChevronDown, User, Check, Menu, X, LogOut } from "lucide-react";
import { NotificationPanel } from "./NotificationPanel";
import { mockNotifications, Notification } from "./constants/notificationData";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,

} from "./ui/dropdown-menu";

export type UserRole = "fulfillment-staff" | "warehouse-manager" | "super-admin";

interface TopNavBarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onSidebarToggle?: () => void;
  sidebarOpen?: boolean;
  isMobile?: boolean;
  onNotificationClick?: (notification: Notification) => void;
  onOpenNotificationFlow?: () => void;
  onLogout?: () => void;
}

export function TopNavBar({
  currentRole,
  onRoleChange,
  onSidebarToggle,
  sidebarOpen = false,
  isMobile = false,
  onNotificationClick,
  onOpenNotificationFlow,
  onLogout
}: TopNavBarProps) {
  const [notificationPanelOpen, setNotificationPanelOpen] = useState(false);
  const [notifications] = useState(mockNotifications);
  const roleLabels: Record<UserRole, string> = {
    "fulfillment-staff": "Warehouse User",
    "warehouse-manager": "Warehouse Manager",
    "super-admin": "Warehouse Admin"
  };

  const roleIcons: Record<UserRole, string> = {
    "fulfillment-staff": "👷",
    "warehouse-manager": "👔",
    "super-admin": "⚡"
  };

  const roles: UserRole[] = ["fulfillment-staff", "warehouse-manager", "super-admin"];

  // Calculate unread notifications count
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleNotificationClick = (notification: Notification) => {
    console.log('Notification clicked:', notification);
    setNotificationPanelOpen(false);
    
    // If no external handler, provide default behavior
    if (onNotificationClick) {
      onNotificationClick(notification);
    } else {
      // Default action based on notification type
      if (notification.actionRequired && notification.actionId) {
        console.log(`Taking action: ${notification.actionLabel} for ${notification.actionId}`);
        // Could trigger toast or navigate to relevant page
      }
    }
  };

  const handleOpenFullView = () => {
    console.log('Opening full notification view');
    setNotificationPanelOpen(false);
    
    if (onOpenNotificationFlow) {
      onOpenNotificationFlow();
    } else {
      // Default behavior - could navigate to notifications page
      console.log('No full view handler provided');
    }
  };

  const handleLogout = () => {
    console.log('User logging out');
    if (onLogout) {
      onLogout();
    } else {
      // Default logout behavior
      console.log('Logout requested - clearing session...');
      // Here you would typically clear authentication tokens, redirect to login, etc.
    }
  };



  return (
    <div className="h-14 xl:h-16 2xl:h-18 bg-card backdrop-blur-sm border-b border-border px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 flex items-center justify-between sticky top-0 z-30">
      {/* Left Side - Mobile Menu + Role Selector */}
      <div className="flex items-center gap-3 xl:gap-4 2xl:gap-5">
        {/* Mobile Hamburger Menu */}
        {isMobile && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              console.log('TopNavBar: Hamburger clicked! onSidebarToggle exists:', !!onSidebarToggle);
              onSidebarToggle?.();
            }}
            className="p-2 hover:bg-muted/80 rounded-lg touch-manipulation"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </Button>
        )}

        {/* Role Selector - Hidden on small mobile, shown on larger screens */}
        <div className="hidden sm:block">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/80 rounded-lg border border-border hover:bg-muted transition-colors cursor-pointer">
                <User className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-medium text-foreground hidden md:inline">
                  {roleLabels[currentRole]}
                </span>
                <span className="text-sm font-medium text-foreground md:hidden">
                  {roleIcons[currentRole]}
                </span>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {roles.map((role) => (
                <DropdownMenuItem
                  key={role}
                  onClick={() => onRoleChange(role)}
                  className="flex items-center justify-between cursor-pointer p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{roleIcons[role]}</span>
                    <div className="flex flex-col">
                      <span className="font-medium">{roleLabels[role]}</span>
                      <span className="text-xs text-muted-foreground">
                        {role === "fulfillment-staff" && "Daily operations & task execution"}
                        {role === "warehouse-manager" && "Team oversight & management"}
                        {role === "super-admin" && "Full system configuration"}
                      </span>
                    </div>
                  </div>
                  {currentRole === role && (
                    <Check className="w-4 h-4 text-indigo-600" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Right Side - Adaptive layout */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Date - Hidden on small screens */}
        <div className="hidden lg:flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>

            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-32">
              <DropdownMenuItem className="cursor-pointer">
                Weekly
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                Monthly
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                Yearly
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Theme Toggle */}
        <SimpleThemeToggle />

        {/* Notifications */}
        <Popover open={notificationPanelOpen} onOpenChange={setNotificationPanelOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="relative hover:bg-muted/80 rounded-lg p-2 touch-manipulation"
            >
              <Bell className="w-5 h-5 text-foreground" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 text-xs bg-red-500 text-white hover:bg-red-600 border-2 border-card flex items-center justify-center">
                  {unreadCount > 2 ? "2" : unreadCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent 
            className="w-auto p-0 border-0 shadow-lg" 
            align="end" 
            sideOffset={8}
          >
            <NotificationPanel
              currentRole={currentRole}
              onClose={() => setNotificationPanelOpen(false)}
              onNotificationClick={handleNotificationClick}
              onOpenFullView={handleOpenFullView}
            />
          </PopoverContent>
        </Popover>
        
        {/* User Profile - Adaptive layout */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted/80 rounded-lg transition-colors cursor-pointer touch-manipulation">
              <Avatar className="w-8 h-8 ring-2 ring-indigo-100 dark:ring-indigo-900">
                <AvatarFallback className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white font-semibold text-sm">
                  JD
                </AvatarFallback>
              </Avatar>
              {/* User name - Hidden on mobile */}
              <div className="text-left hidden sm:block">
                <div className="text-sm font-semibold text-foreground">John Doe</div>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-3 py-2 border-b">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 ring-2 ring-indigo-100 dark:ring-indigo-900">
                  <AvatarFallback className="bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white font-semibold">
                    JD
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">John Doe</div>
                  <div className="text-sm text-muted-foreground">{roleLabels[currentRole]}</div>
                </div>
              </div>
            </div>
            <DropdownMenuItem 
              onClick={handleLogout}
              className="cursor-pointer p-3 text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/20 dark:bg-red-950/20"
            >
              <LogOut className="w-4 h-4 mr-3" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
