import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import {
  Users,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Award,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Activity,
  Filter,
  Download,
  Eye,
  ArrowUp,
  ArrowDown,
  User
} from "lucide-react";
import { UserRole } from "../../../App";

interface TeamPerformanceFlowProps {
  onClose: () => void;
  onBack: () => void;
  currentRole: UserRole;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  status: "active" | "on_break" | "idle";
  todayMetrics: {
    tasksCompleted: number;
    accuracyRate: number;
    productivity: number;
    slaCompliance: number;
  };
  weeklyTrend: {
    tasksChange: number;
    accuracyChange: number;
    productivityChange: number;
  };
  currentShift: {
    startTime: string;
    hoursWorked: number;
    breaksTaken: number;
  };
}

const mockTeamData: TeamMember[] = [
  {
    id: "emp001",
    name: "Sarah Chen",
    role: "Senior Fulfillment Staff",
    status: "active",
    todayMetrics: {
      tasksCompleted: 34,
      accuracyRate: 98.2,
      productivity: 92,
      slaCompliance: 96.8
    },
    weeklyTrend: {
      tasksChange: 8.3,
      accuracyChange: 2.1,
      productivityChange: 5.2
    },
    currentShift: {
      startTime: "08:00",
      hoursWorked: 6.5,
      breaksTaken: 2
    }
  },
  {
    id: "emp002",
    name: "Marcus Johnson",
    role: "Fulfillment Staff",
    status: "active",
    todayMetrics: {
      tasksCompleted: 28,
      accuracyRate: 94.7,
      productivity: 87,
      slaCompliance: 94.2
    },
    weeklyTrend: {
      tasksChange: -2.1,
      accuracyChange: 1.8,
      productivityChange: -1.2
    },
    currentShift: {
      startTime: "08:00",
      hoursWorked: 6.5,
      breaksTaken: 1
    }
  },
  {
    id: "emp003",
    name: "Elena Rodriguez",
    role: "Fulfillment Staff",
    status: "on_break",
    todayMetrics: {
      tasksCompleted: 31,
      accuracyRate: 96.4,
      productivity: 89,
      slaCompliance: 95.7
    },
    weeklyTrend: {
      tasksChange: 12.4,
      accuracyChange: 3.2,
      productivityChange: 7.1
    },
    currentShift: {
      startTime: "07:30",
      hoursWorked: 7.0,
      breaksTaken: 2
    }
  },
  {
    id: "emp004",
    name: "David Park",
    role: "Equipment Specialist",
    status: "active",
    todayMetrics: {
      tasksCompleted: 22,
      accuracyRate: 99.1,
      productivity: 94,
      slaCompliance: 98.3
    },
    weeklyTrend: {
      tasksChange: 4.7,
      accuracyChange: 0.8,
      productivityChange: 3.4
    },
    currentShift: {
      startTime: "09:00",
      hoursWorked: 5.5,
      breaksTaken: 1
    }
  },
  {
    id: "emp005",
    name: "Jennifer Liu",
    role: "Quality Inspector",
    status: "active",
    todayMetrics: {
      tasksCompleted: 45,
      accuracyRate: 97.8,
      productivity: 91,
      slaCompliance: 97.1
    },
    weeklyTrend: {
      tasksChange: 6.2,
      accuracyChange: 1.4,
      productivityChange: 2.8
    },
    currentShift: {
      startTime: "08:30",
      hoursWorked: 6.0,
      breaksTaken: 2
    }
  }
];

export function TeamPerformanceFlow({ onClose, onBack, currentRole }: TeamPerformanceFlowProps) {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [sortBy, setSortBy] = useState<"productivity" | "tasks" | "accuracy" | "sla">("productivity");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "on_break" | "idle">("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const teamStats = {
    totalMembers: mockTeamData.length,
    activeMembers: mockTeamData.filter(m => m.status === "active").length,
    averageProductivity: Math.round(mockTeamData.reduce((sum, m) => sum + m.todayMetrics.productivity, 0) / mockTeamData.length),
    totalTasksCompleted: mockTeamData.reduce((sum, m) => sum + m.todayMetrics.tasksCompleted, 0),
    averageAccuracy: Math.round((mockTeamData.reduce((sum, m) => sum + m.todayMetrics.accuracyRate, 0) / mockTeamData.length) * 10) / 10,
    averageSLA: Math.round((mockTeamData.reduce((sum, m) => sum + m.todayMetrics.slaCompliance, 0) / mockTeamData.length) * 10) / 10,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-700 border-green-200 dark:border-green-800";
      case "on_break": return "bg-transparent dark:bg-yellow-950/30 text-yellow-700 border-yellow-200 dark:border-yellow-800";
      case "idle": return "bg-muted text-muted-foreground border-border";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <CheckCircle className="w-3 h-3" />;
      case "on_break": return <Clock className="w-3 h-3" />;
      case "idle": return <Activity className="w-3 h-3" />;
      default: return <Activity className="w-3 h-3" />;
    }
  };

  const filteredTeamData = mockTeamData
    .filter(member => filterStatus === "all" || member.status === filterStatus)
    .sort((a, b) => {
      switch (sortBy) {
        case "productivity": return b.todayMetrics.productivity - a.todayMetrics.productivity;
        case "tasks": return b.todayMetrics.tasksCompleted - a.todayMetrics.tasksCompleted;
        case "accuracy": return b.todayMetrics.accuracyRate - a.todayMetrics.accuracyRate;
        case "sla": return b.todayMetrics.slaCompliance - a.todayMetrics.slaCompliance;
        default: return 0;
      }
    });

  const renderOverview = () => (
    <div className="space-y-4">
      {/* Team Summary Cards - Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-transparent dark:bg-blue-950/20 rounded-lg flex-shrink-0">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground mb-1">Total Team</p>
                <p className="text-xl font-bold text-foreground mb-1">{teamStats.totalMembers}</p>
                <p className="text-sm text-green-600">{teamStats.activeMembers} active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-transparent dark:bg-green-950/20 rounded-lg flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground mb-1">Productivity</p>
                <p className="text-xl font-bold text-foreground mb-1">{teamStats.averageProductivity}%</p>
                <p className="text-sm text-green-600">+3.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-transparent dark:bg-purple-950/20 rounded-lg flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground mb-1">Tasks Today</p>
                <p className="text-xl font-bold text-foreground mb-1">{teamStats.totalTasksCompleted}</p>
                <p className="text-sm text-green-600">+12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-transparent dark:bg-orange-950/20 rounded-lg flex-shrink-0">
                <Target className="w-5 h-5 text-orange-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground mb-1">SLA</p>
                <p className="text-xl font-bold text-foreground mb-1">{teamStats.averageSLA}%</p>
                <p className="text-sm text-green-600">95% target</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compact Performance Chart */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center">
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="w-4 h-4" />
              Performance Metrics
            </CardTitle>

          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Productivity</span>
                  <span className="font-medium">{teamStats.averageProductivity}%</span>
                </div>
                <Progress value={teamStats.averageProductivity} className="h-1.5" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Accuracy</span>
                  <span className="font-medium">{teamStats.averageAccuracy}%</span>
                </div>
                <Progress value={teamStats.averageAccuracy} className="h-1.5" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>SLA</span>
                  <span className="font-medium">{teamStats.averageSLA}%</span>
                </div>
                <Progress value={teamStats.averageSLA} className="h-1.5" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTeamList = () => (
    <div className="space-y-4">
      {/* Compact Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-3 h-3 text-muted-foreground" />
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="border border-border rounded-md px-2 py-1 text-xs"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="on_break">On Break</option>
            <option value="idle">Idle</option>
          </select>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value as any)}
            className="border border-border rounded-md px-2 py-1 text-xs"
          >
            <option value="productivity">By Productivity</option>
            <option value="tasks">By Tasks</option>
            <option value="accuracy">By Accuracy</option>
            <option value="sla">By SLA</option>
          </select>
        </div>
        <Badge variant="secondary" className="text-xs">{filteredTeamData.length} members</Badge>
      </div>

      {/* Team Members List */}
      <AsyncDataContainer
        isLoading={isLoading}
        isEmpty={filteredTeamData.length === 0}
        error={null}
        skeletonType="list"
        skeletonCount={5}
        emptyState={{
          icon: Users,
          title: "No Team Members",
          description: "No team members found",
          variant: "default" as const,
        }}
      >
        <div className="space-y-2">
          {filteredTeamData.map((member) => (
          <Card key={member.id} className="hover:shadow-sm transition-shadow cursor-pointer" onClick={() => setSelectedMember(member)}>
            <CardContent className="p-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                  {member.name.charAt(0)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium text-sm text-foreground truncate">{member.name}</h4>
                      <p className="text-xs text-muted-foreground truncate">{member.role}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className={`${getStatusColor(member.status)} text-xs px-1.5 py-0.5`}>
                          {getStatusIcon(member.status)}
                          <span className="ml-1 capitalize">{member.status.replace('_', ' ')}</span>
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {member.currentShift.hoursWorked}h
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-center ml-3">
                      <div>
                        <p className="text-sm font-bold text-foreground">{member.todayMetrics.tasksCompleted}</p>
                        <p className="text-xs text-muted-foreground">Tasks</p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-bold text-foreground">{member.todayMetrics.accuracyRate}%</p>
                        <p className="text-xs text-muted-foreground">Accuracy</p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-bold text-foreground">{member.todayMetrics.productivity}%</p>
                        <p className="text-xs text-muted-foreground">Productivity</p>
                      </div>
                      
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      </AsyncDataContainer>
    </div>
  );

  const renderDetailView = () => {
    if (!selectedMember) return null;

    return (
      <div className="space-y-4 px-[9px] py-[0px]">


        {/* Compact Member Details */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                {selectedMember.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-foreground">{selectedMember.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{selectedMember.role}</p>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={getStatusColor(selectedMember.status)}>
                    {getStatusIcon(selectedMember.status)}
                    <span className="ml-1 capitalize">{selectedMember.status.replace('_', ' ')}</span>
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {selectedMember.currentShift.startTime} • {selectedMember.currentShift.hoursWorked}h worked
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compact Performance Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-blue-600">{selectedMember.todayMetrics.tasksCompleted}</div>
              <div className="text-xs text-muted-foreground">Tasks</div>
              <div className="flex items-center justify-center mt-1">
                {selectedMember.weeklyTrend.tasksChange > 0 ? (
                  <TrendingUp className="w-3 h-3 text-green-500" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-red-500" />
                )}
                <span className={`text-xs ml-1 ${selectedMember.weeklyTrend.tasksChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedMember.weeklyTrend.tasksChange > 0 ? '+' : ''}{selectedMember.weeklyTrend.tasksChange}%
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-green-600">{selectedMember.todayMetrics.accuracyRate}%</div>
              <div className="text-xs text-muted-foreground">Accuracy</div>
              <Progress value={selectedMember.todayMetrics.accuracyRate} className="h-1.5 mt-1" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-purple-600">{selectedMember.todayMetrics.productivity}%</div>
              <div className="text-xs text-muted-foreground">Productivity</div>
              <div className="flex items-center justify-center mt-1">
                {selectedMember.weeklyTrend.productivityChange > 0 ? (
                  <TrendingUp className="w-3 h-3 text-green-500" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-red-500" />
                )}
                <span className={`text-xs ml-1 ${selectedMember.weeklyTrend.productivityChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedMember.weeklyTrend.productivityChange > 0 ? '+' : ''}{selectedMember.weeklyTrend.productivityChange}%
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-orange-600">{selectedMember.todayMetrics.slaCompliance}%</div>
              <div className="text-xs text-muted-foreground">SLA</div>
              <Progress value={selectedMember.todayMetrics.slaCompliance} className="h-1.5 mt-1" />
            </CardContent>
          </Card>
        </div>

        {/* Compact Shift Details */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Today's Shift</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-3 gap-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-medium">Start Time</p>
                  <p className="text-xs text-muted-foreground">{selectedMember.currentShift.startTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-500 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-medium">Hours</p>
                  <p className="text-xs text-muted-foreground">{selectedMember.currentShift.hoursWorked}h</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-medium">Breaks</p>
                  <p className="text-xs text-muted-foreground">{selectedMember.currentShift.breaksTaken}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {selectedMember ? (
        renderDetailView()
      ) : (
        <div className="space-y-4">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="overview">Team Overview</TabsTrigger>
              <TabsTrigger value="members">Individual Performance</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="mt-4">
              {renderOverview()}
            </TabsContent>
            
            <TabsContent value="members" className="mt-4">
              {renderTeamList()}
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
