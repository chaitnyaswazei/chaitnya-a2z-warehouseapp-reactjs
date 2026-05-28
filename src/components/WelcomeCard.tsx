import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

import {
  Clock,
  Target,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
  Star,
  Flame,
  Trophy,
  Coffee,
  Zap,
  CheckCircle,
  Activity,
  Calendar,
  MapPin,
  Sun,
  Moon,
  Sunrise,
  CloudRain,
  ChevronDown,
  LucideIcon
} from "lucide-react";
import { UserRole } from "../App";
import { AsyncDataContainer } from "./ui/async-data-container";
import { toAppError } from "../types/error";

interface WelcomeCardProps {
  currentRole: UserRole;
  timePeriod: string;
  onTimePeriodChange: (period: string) => void;
}

interface StaffInfo {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
  preferredGreeting: string;
}

interface ShiftDetails {
  startTime: Date;
  endTime: Date;
  currentTime: Date;
  hoursLogged: number;
  breakTime: number;
  productivity: number;
  liveStatus: 'active' | 'on_break' | 'idle' | 'offline';
}

interface TodaysPerformance {
  tasksCompleted: number;
  accuracyRate: number;
  slaCompliance: number;
  trendsVsYesterday: {
    metric: string;
    value: number;
    trend: 'up' | 'down' | 'stable';
    percentage: number;
  }[];
}

interface Achievement {
  type: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  achieved: boolean;
}



export function WelcomeCard({ currentRole, timePeriod, onTimePeriodChange }: WelcomeCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data based on role
  const getStaffInfo = (): StaffInfo => {
    const baseInfo = {
      id: "user_001",
      name: "John Doe",
      role: currentRole,
      preferredGreeting: "John"
    };

    return baseInfo;
  };

  const getShiftDetails = (): ShiftDetails => {
    const startTime = new Date();
    startTime.setHours(8, 0, 0, 0);
    const endTime = new Date();
    endTime.setHours(17, 0, 0, 0);

    const hoursWorked = Math.max(0, (currentTime.getTime() - startTime.getTime()) / (1000 * 60 * 60));
    const productivity = currentRole === 'fulfillment-staff' ? 92.5 : 
                        currentRole === 'warehouse-manager' ? 89.2 : 96.4;

    return {
      startTime,
      endTime,
      currentTime,
      hoursLogged: Math.min(hoursWorked, 8),
      breakTime: 0.5,
      productivity,
      liveStatus: 'active'
    };
  };

  const getTodaysPerformance = (): TodaysPerformance => {
    const basePerformance = {
      fulfillment: {
        tasksCompleted: 23,
        accuracyRate: 98.5,
        slaCompliance: 96.2,
        trendsVsYesterday: [
          { metric: "Tasks", value: 23, trend: 'up' as const, percentage: 12 },
          { metric: "Accuracy", value: 98.5, trend: 'up' as const, percentage: 2.1 },
          { metric: "SLA", value: 96.2, trend: 'up' as const, percentage: 5.3 }
        ]
      },
      manager: {
        tasksCompleted: 45,
        accuracyRate: 94.8,
        slaCompliance: 97.1,
        trendsVsYesterday: [
          { metric: "Team Performance", value: 91.2, trend: 'up' as const, percentage: 8.5 },
          { metric: "Efficiency", value: 94.8, trend: 'up' as const, percentage: 3.2 },
          { metric: "SLA", value: 97.1, trend: 'up' as const, percentage: 2.8 }
        ]
      },
      admin: {
        tasksCompleted: 78,
        accuracyRate: 99.1,
        slaCompliance: 98.9,
        trendsVsYesterday: [
          { metric: "Global Performance", value: 96.4, trend: 'up' as const, percentage: 4.1 },
          { metric: "System Health", value: 98.2, trend: 'up' as const, percentage: 1.8 },
          { metric: "Compliance", value: 99.1, trend: 'up' as const, percentage: 0.5 }
        ]
      }
    };

    switch (currentRole) {
      case 'warehouse-manager':
        return basePerformance.manager;
      case 'super-admin':
        return basePerformance.admin;
      default:
        return basePerformance.fulfillment;
    }
  };

  const getAchievements = (): Achievement[] => {
    const achievements = {
      fulfillment: [
        { type: "status", title: "On Track", description: "Meeting daily targets", icon: Target, color: "bg-emerald-50 text-emerald-700 border-emerald-200/50", achieved: true },
        { type: "productivity", title: "High Performer", description: "Above 90% productivity", icon: Zap, color: "bg-transparent dark:bg-blue-950/20 text-blue-700 border-blue-200 dark:border-blue-800/50", achieved: true },
        { type: "streak", title: "7-Day Streak", description: "Consistent excellence", icon: Flame, color: "bg-transparent dark:bg-orange-950/20 text-orange-700 border-orange-200 dark:border-orange-800/50", achieved: true },
        { type: "quality", title: "Quality Champion", description: "98%+ accuracy rate", icon: Award, color: "bg-violet-50 text-violet-700 border-violet-200/50", achieved: true }
      ],
      manager: [
        { type: "leadership", title: "Team Leader", description: "Excellent team management", icon: Trophy, color: "bg-amber-50 text-amber-700 border-amber-200/50", achieved: true },
        { type: "efficiency", title: "Efficiency Master", description: "Optimized operations", icon: Activity, color: "bg-emerald-50 text-emerald-700 border-emerald-200/50", achieved: true },
        { type: "problem", title: "Problem Solver", description: "Quick issue resolution", icon: CheckCircle, color: "bg-transparent dark:bg-blue-950/20 text-blue-700 border-blue-200 dark:border-blue-800/50", achieved: true }
      ],
      admin: [
        { type: "system", title: "System Guardian", description: "Maintaining system health", icon: Award, color: "bg-emerald-50 text-emerald-700 border-emerald-200/50", achieved: true },
        { type: "security", title: "Security Expert", description: "Zero security incidents", icon: Star, color: "bg-transparent dark:bg-blue-950/20 text-blue-700 border-blue-200 dark:border-blue-800/50", achieved: true },
        { type: "innovation", title: "Innovation Leader", description: "Driving improvements", icon: Zap, color: "bg-violet-50 text-violet-700 border-violet-200/50", achieved: true }
      ]
    };

    switch (currentRole) {
      case 'warehouse-manager':
        return achievements.manager;
      case 'super-admin':
        return achievements.admin;
      default:
        return achievements.fulfillment;
    }
  };



  const getTimeBasedGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 6) return { text: "Working late", emoji: "", icon: Moon };
    if (hour < 12) return { text: "Good morning", emoji: "", icon: Sunrise };
    if (hour < 17) return { text: "Good afternoon", emoji: "", icon: Sun };
    if (hour < 21) return { text: "Good evening", emoji: "", icon: Moon };
    return { text: "Good night", emoji: "", icon: Moon };
  };

  const getWeatherData = () => {
    // Mock weather data for Los Angeles
    return {
      temperature: 72,
      condition: "Sunny",
      icon: Sun,
      humidity: 45,
      windSpeed: 8
    };
  };

  const getMotivationalMessage = () => {
    const messages = {
      fulfillment: [
        "You're crushing it today! 🚀",
        "Keep up the excellent work! 💪",
        "You're ahead of schedule! ⭐",
        "Outstanding performance! 🏆"
      ],
      manager: [
        "Your team is performing excellently! 👏",
        "Great leadership driving results! 🎯",
        "Operational excellence achieved! 📈",
        "Team morale is at an all-time high! 🌟"
      ],
      admin: [
        "All systems running smoothly! ✅",
        "Security posture excellent! 🛡️",
        "Performance metrics outstanding! 📊",
        "Innovation initiatives on track! 🚀"
      ]
    };

    const roleMessages = currentRole === 'warehouse-manager' ? messages.manager :
                        currentRole === 'super-admin' ? messages.admin :
                        messages.fulfillment;

    return roleMessages[Math.floor(Math.random() * roleMessages.length)];
  };

  const staffInfo = getStaffInfo();
  const shiftDetails = getShiftDetails();
  const performance = getTodaysPerformance();
  const achievements = getAchievements();

  const greeting = getTimeBasedGreeting();
  const weather = getWeatherData();
  const motivationalMessage = getMotivationalMessage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-500';
      case 'on_break': return 'bg-amber-500';
      case 'idle': return 'bg-transparent dark:bg-orange-950/200';
      case 'offline': return 'bg-transparent dark:bg-red-950/200';
      default: return 'bg-muted0';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'on_break': return 'On Break';
      case 'idle': return 'Idle';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  const formatTime = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.floor((hours - h) * 60);
    return `${h}h ${m}m`;
  };



  return (
    <AsyncDataContainer isLoading={isLoading} minHeight="auto">
      <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-[#568EF5] to-[#4B36BF] w-full">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Avatar className="w-9 sm:w-10 lg:w-11 xl:w-12 2xl:w-14 h-9 sm:h-10 lg:h-11 xl:h-12 2xl:h-14 ring-2 ring-white/70 shadow-md flex-shrink-0">
            <AvatarFallback className="bg-white/20 backdrop-blur-sm text-white text-sm lg:text-base xl:text-lg font-medium border border-white/30">
              {staffInfo.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-3 lg:gap-4 flex-1 min-w-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-medium text-white">
              {greeting.text}, {staffInfo.preferredGreeting}!
            </h2>
            
            {/* Time Period Dropdown */}
            <div className="hidden md:flex items-center gap-2 ml-auto flex-shrink-0">
              <Select value={timePeriod} onValueChange={onTimePeriodChange}>
                <SelectTrigger className="w-[120px] bg-white/10 border-white/20 text-white hover:bg-white/15 focus:ring-white/30">
                  <div className="flex items-center justify-between w-full">
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </Card>
    </AsyncDataContainer>
  );
}
