import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Input } from "../ui/input";
import { 
  ArrowLeft,
  Users,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Award,
  Search,
  Filter,
  Download,
  BarChart3,
  Activity,
  CheckCircle,
  AlertTriangle,
  Zap,
  Star
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { UserRole } from "../../App";
import { 
  ResponsiveContainer, 
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { AsyncDataContainer } from "../ui/async-data-container";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  efficiency: number;
  tasksCompleted: number;
  tasksTarget: number;
  accuracy: number;
  hoursWorked: number;
  trend: {
    isPositive: boolean;
    value: number;
  };
  status: 'excellent' | 'good' | 'needs-improvement' | 'offline';
  lastActive: string;
  zone: string;
  specialization: string[];
}

interface TeamEfficiencyDetailPageProps {
  currentRole: UserRole;
  onBack: () => void;
}

const teamMembers: TeamMember[] = [
  {
    id: "tm-001",
    name: "Sarah Chen",
    role: "Senior Picker",
    efficiency: 98.5,
    tasksCompleted: 247,
    tasksTarget: 250,
    accuracy: 99.2,
    hoursWorked: 8.5,
    trend: { isPositive: true, value: 3.2 },
    status: 'excellent',
    lastActive: "2 min ago",
    zone: "Zone A",
    specialization: ["Electronics", "Small Items"]
  },
  {
    id: "tm-002", 
    name: "Marcus Rodriguez",
    role: "Warehouse Associate",
    efficiency: 94.3,
    tasksCompleted: 189,
    tasksTarget: 200,
    accuracy: 97.8,
    hoursWorked: 8.0,
    trend: { isPositive: true, value: 1.8 },
    status: 'excellent',
    lastActive: "5 min ago",
    zone: "Zone B",
    specialization: ["Hardware", "Large Items"]
  },
  {
    id: "tm-003",
    name: "Jennifer Park",
    role: "Quality Controller",
    efficiency: 92.1,
    tasksCompleted: 156,
    tasksTarget: 170,
    accuracy: 99.8,
    hoursWorked: 7.5,
    trend: { isPositive: false, value: -0.5 },
    status: 'good',
    lastActive: "12 min ago", 
    zone: "Quality Zone",
    specialization: ["Quality Control", "Returns"]
  },
  {
    id: "tm-004",
    name: "David Kim",
    role: "Packer",
    efficiency: 89.7,
    tasksCompleted: 203,
    tasksTarget: 230,
    accuracy: 96.4,
    hoursWorked: 8.0,
    trend: { isPositive: true, value: 2.1 },
    status: 'good',
    lastActive: "8 min ago",
    zone: "Packing Zone",
    specialization: ["Packing", "Shipping"]
  },
  {
    id: "tm-005",
    name: "Lisa Thompson",
    role: "Warehouse Associate",
    efficiency: 87.2,
    tasksCompleted: 167,
    tasksTarget: 200,
    accuracy: 95.1,
    hoursWorked: 7.8,
    trend: { isPositive: false, value: -1.3 },
    status: 'needs-improvement',
    lastActive: "1 hour ago",
    zone: "Zone C",
    specialization: ["General Picking", "Inventory"]
  },
  {
    id: "tm-006",
    name: "Ahmed Hassan",
    role: "Team Lead",
    efficiency: 96.8,
    tasksCompleted: 178,
    tasksTarget: 180,
    accuracy: 98.9,
    hoursWorked: 8.5,
    trend: { isPositive: true, value: 4.2 },
    status: 'excellent',
    lastActive: "1 min ago",
    zone: "Zone D",
    specialization: ["Team Management", "Complex Orders"]
  },
  {
    id: "tm-007",
    name: "Emily Johnson",
    role: "Picker",
    efficiency: 84.5,
    tasksCompleted: 142,
    tasksTarget: 180,
    accuracy: 94.7,
    hoursWorked: 6.5,
    trend: { isPositive: false, value: -2.8 },
    status: 'needs-improvement',
    lastActive: "45 min ago",
    zone: "Zone A",
    specialization: ["Electronics", "Fragile Items"]
  },
  {
    id: "tm-008",
    name: "Robert Wilson",
    role: "Senior Associate",
    efficiency: 91.3,
    tasksCompleted: 198,
    tasksTarget: 215,
    accuracy: 97.2,
    hoursWorked: 8.0,
    trend: { isPositive: true, value: 0.8 },
    status: 'good',
    lastActive: "20 min ago",
    zone: "Zone B",
    specialization: ["Heavy Items", "Bulk Orders"]
  }
];

const weeklyEfficiencyData = [
  { day: 'Mon', team: 94.2, target: 92.0 },
  { day: 'Tue', team: 91.8, target: 92.0 },
  { day: 'Wed', team: 96.1, target: 92.0 },
  { day: 'Thu', team: 89.5, target: 92.0 },
  { day: 'Fri', team: 93.7, target: 92.0 },
  { day: 'Sat', team: 88.9, target: 92.0 },
  { day: 'Sun', team: 90.3, target: 92.0 }
];

const performanceDistribution = [
  { name: 'Excellent (95%+)', value: 3, color: '#10b981' },
  { name: 'Good (85-95%)', value: 3, color: '#3b82f6' },
  { name: 'Needs Improvement (<85%)', value: 2, color: '#f59e0b' }
];

export function TeamEfficiencyDetailPage({ currentRole, onBack }: TeamEfficiencyDetailPageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [selectedZone, setSelectedZone] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<string>("efficiency");

  const getStatusColor = (status: TeamMember['status']) => {
    switch (status) {
      case 'excellent': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'good': return 'bg-transparent dark:bg-blue-950/30 text-blue-700 border-blue-200 dark:border-blue-800';
      case 'needs-improvement': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'offline': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status: TeamMember['status']) => {
    switch (status) {
      case 'excellent': return <Star className="w-3 h-3" />;
      case 'good': return <CheckCircle className="w-3 h-3" />;
      case 'needs-improvement': return <AlertTriangle className="w-3 h-3" />;
      case 'offline': return <Clock className="w-3 h-3" />;
      default: return <Activity className="w-3 h-3" />;
    }
  };

  const filteredMembers = teamMembers
    .filter(member => {
      const matchesZone = selectedZone === 'all' || member.zone === selectedZone;
      const matchesStatus = selectedStatus === 'all' || member.status === selectedStatus;
      const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.role.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesZone && matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'efficiency': return b.efficiency - a.efficiency;
        case 'name': return a.name.localeCompare(b.name);
        case 'tasks': return b.tasksCompleted - a.tasksCompleted;
        case 'accuracy': return b.accuracy - a.accuracy;
        default: return 0;
      }
    });

  const teamStats = {
    averageEfficiency: Math.round(teamMembers.reduce((sum, member) => sum + member.efficiency, 0) / teamMembers.length * 10) / 10,
    totalTasksCompleted: teamMembers.reduce((sum, member) => sum + member.tasksCompleted, 0),
    totalTasksTarget: teamMembers.reduce((sum, member) => sum + member.tasksTarget, 0),
    averageAccuracy: Math.round(teamMembers.reduce((sum, member) => sum + member.accuracy, 0) / teamMembers.length * 10) / 10,
    activeMembers: teamMembers.filter(member => member.status !== 'offline').length,
    totalMembers: teamMembers.length
  };

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="flex items-center gap-2 hover:bg-muted"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Team Efficiency Overview</h1>
            <p className="text-muted-foreground">Detailed performance analytics for all team members</p>
          </div>
        </div>
        <div className="flex items-center gap-2">

        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Team Efficiency</p>
                <p className="text-xl font-semibold text-foreground">{teamStats.averageEfficiency}%</p>
                <p className="text-xs text-muted-foreground">above 85% target</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tasks Completed</p>
                <p className="text-xl font-semibold text-foreground">{teamStats.totalTasksCompleted}</p>
                <p className="text-xs text-muted-foreground">of {teamStats.totalTasksTarget} target</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/200 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Accuracy</p>
                <p className="text-xl font-semibold text-foreground">{teamStats.averageAccuracy}%</p>
                <p className="text-xs text-muted-foreground">quality benchmark</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Members</p>
                <p className="text-xl font-semibold text-foreground">{teamStats.activeMembers}</p>
                <p className="text-xs text-muted-foreground">of {teamStats.totalMembers} total</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Efficiency Trend */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#568EF5]" />
              Weekly Efficiency Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyEfficiencyData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} domain={[80, 100]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="team" 
                    stroke="#568EF5" 
                    strokeWidth={3}
                    dot={{ fill: '#568EF5', strokeWidth: 2, r: 4 }}
                    name="Team Efficiency"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#e2e8f0" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="Target"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Performance Distribution */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#568EF5]" />
              Performance Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={performanceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {performanceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {performanceDistribution.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-medium text-foreground ml-auto">{item.value} members</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Team Members List */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#568EF5]" />
              Team Members ({filteredMembers.length})
            </CardTitle>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            <Select value={selectedZone} onValueChange={setSelectedZone}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Zone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Zones</SelectItem>
                <SelectItem value="Zone A">Zone A</SelectItem>
                <SelectItem value="Zone B">Zone B</SelectItem>
                <SelectItem value="Zone C">Zone C</SelectItem>
                <SelectItem value="Zone D">Zone D</SelectItem>
                <SelectItem value="Quality Zone">Quality Zone</SelectItem>
                <SelectItem value="Packing Zone">Packing Zone</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="excellent">Excellent</SelectItem>
                <SelectItem value="good">Good</SelectItem>
                <SelectItem value="needs-improvement">Needs Improvement</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="efficiency">Efficiency</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="tasks">Tasks</SelectItem>
                <SelectItem value="accuracy">Accuracy</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="w-[200px]">Team Member</TableHead>

                  <TableHead>Zone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-center">Efficiency</TableHead>
                  <TableHead className="text-center">Tasks</TableHead>
                  <TableHead className="text-center">Accuracy</TableHead>



                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((member) => (
                  <TableRow key={member.id} className="hover:bg-muted/80 border-border">
                    {/* Team Member */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-full flex items-center justify-center text-white font-medium text-sm">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{member.name}</div>
                        </div>
                      </div>
                    </TableCell>



                    {/* Zone */}
                    <TableCell>
                      <Badge variant="outline" className="bg-transparent dark:bg-blue-950/20 text-blue-700 border-blue-200 dark:border-blue-800">
                        {member.zone}
                      </Badge>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge className={`${getStatusColor(member.status)} flex items-center gap-1 w-fit`}>
                        {getStatusIcon(member.status)}
                        <span className="hidden sm:inline">
                          {member.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                        <span className="sm:hidden">
                          {member.status === 'excellent' ? 'Exc' : 
                           member.status === 'good' ? 'Good' : 
                           member.status === 'needs-improvement' ? 'Needs' : 'Off'}
                        </span>
                      </Badge>
                    </TableCell>

                    {/* Efficiency */}
                    <TableCell className="text-center">
                      <span className="font-semibold text-foreground">{member.efficiency}%</span>
                    </TableCell>

                    {/* Tasks */}
                    <TableCell className="text-center">
                      <div className="font-semibold text-foreground">
                        {member.tasksCompleted}/{member.tasksTarget}
                      </div>
                    </TableCell>

                    {/* Accuracy */}
                    <TableCell className="text-center">
                      <div className="font-semibold text-foreground">{member.accuracy}%</div>
                    </TableCell>

                    {/* Hours */}


                    {/* Specialization */}



                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-2">No team members found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to see more results.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
    </AsyncDataContainer>
  );
}
