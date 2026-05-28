import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Users, 
  UserCheck, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  Truck, 
  Route, 
  Star, 
  Activity,
  Phone,
  Mail,
  MapPin,
  AlertTriangle,
  CheckCircle,
  X,
  Edit,
  Settings,
  BarChart3,
  TrendingUp,
  Target,
  Award,
  Zap,
  Shield,
  Eye,
  UserPlus,
  UserMinus,
  RotateCcw,
  Download,
  Upload,
  FileText,
  MessageSquare,
  Bell,
  Briefcase,
  GraduationCap,
  Wrench,
  Send,
  ArrowLeft,
  Save,
  Trash2,
  BookOpen,
  Timer,
  Radio,
  Navigation
} from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Switch } from "../../ui/switch";
import { UserRole } from "../../../App";

interface DispatchManageTeamFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

export function DispatchManageTeamFlow({ onBack, onClose, currentRole }: DispatchManageTeamFlowProps) {
  const [currentView, setCurrentView] = useState("overview"); // overview, add-member, edit-member, schedule, performance, assignments, communications, training, equipment
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("team");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [messageText, setMessageText] = useState("");
  const [broadcastType, setBroadcastType] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const teamMembers = [
    {
      id: "DRV-001",
      name: "Mike Rodriguez",
      role: "Senior Driver",
      status: "active",
      phone: "+1 (555) 123-4567",
      email: "mike.rodriguez@a2zpos.com",
      vehicle: "VAN-004",
      currentRoute: "Route A",
      deliveriesCompleted: 15,
      deliveriesTarget: 20,
      efficiency: 92,
      rating: 4.8,
      experience: "3 years",
      lastActive: "2 minutes ago",
      currentLocation: "Downtown SF",
      todayEarnings: "$156.75",
      weeklyHours: 38.5,
      avatar: "MR",
      shift: "Morning (6AM-2PM)",
      certifications: ["Commercial License", "Safety Training", "First Aid"],
      trainingProgress: 85,
      nextTraining: "Defensive Driving - Dec 15",
      performanceScore: 92
    },
    {
      id: "DRV-002", 
      name: "Sarah Chen",
      role: "Driver",
      status: "active",
      phone: "+1 (555) 234-5678",
      email: "sarah.chen@a2zpos.com",
      vehicle: "VAN-007",
      currentRoute: "Route B",
      deliveriesCompleted: 12,
      deliveriesTarget: 18,
      efficiency: 87,
      rating: 4.6,
      experience: "2 years",
      lastActive: "5 minutes ago",
      currentLocation: "Mission District",
      todayEarnings: "$124.50",
      weeklyHours: 32.0,
      avatar: "SC",
      shift: "Afternoon (2PM-10PM)",
      certifications: ["Commercial License", "Safety Training"],
      trainingProgress: 72,
      nextTraining: "Merchant Service - Dec 20",
      performanceScore: 87
    },
    {
      id: "DRV-003",
      name: "James Wilson",
      role: "Driver",
      status: "break",
      phone: "+1 (555) 345-6789",
      email: "james.wilson@a2zpos.com",
      vehicle: "VAN-002",
      currentRoute: "Route C",
      deliveriesCompleted: 8,
      deliveriesTarget: 16,
      efficiency: 78,
      rating: 4.3,
      experience: "1 year",
      lastActive: "15 minutes ago",
      currentLocation: "SOMA",
      todayEarnings: "$98.25",
      weeklyHours: 28.5,
      avatar: "JW",
      shift: "Morning (6AM-2PM)",
      certifications: ["Commercial License"],
      trainingProgress: 45,
      nextTraining: "Safety Training - Dec 10",
      performanceScore: 78
    },
    {
      id: "DRV-004",
      name: "Emily Davis",
      role: "Senior Driver",
      status: "offline",
      phone: "+1 (555) 456-7890",
      email: "emily.davis@a2zpos.com",
      vehicle: "VAN-009",
      currentRoute: "Route D",
      deliveriesCompleted: 20,
      deliveriesTarget: 20,
      efficiency: 95,
      rating: 4.9,
      experience: "4 years",
      lastActive: "1 hour ago",
      currentLocation: "Warehouse",
      todayEarnings: "$185.00",
      weeklyHours: 40.0,
      avatar: "ED",
      shift: "Flexible",
      certifications: ["Commercial License", "Safety Training", "First Aid", "Team Lead"],
      trainingProgress: 100,
      nextTraining: "None scheduled",
      performanceScore: 95
    }
  ];

  const vehicles = [
    { id: "VAN-001", type: "Delivery Van", status: "available", mileage: "45,230", lastMaintenance: "Nov 15", nextMaintenance: "Dec 15" },
    { id: "VAN-002", type: "Delivery Van", status: "in-use", driver: "James Wilson", mileage: "52,100", lastMaintenance: "Oct 20", nextMaintenance: "Dec 20" },
    { id: "VAN-003", type: "Delivery Van", status: "maintenance", mileage: "68,900", lastMaintenance: "Nov 25", nextMaintenance: "In Progress" },
    { id: "VAN-004", type: "Delivery Van", status: "in-use", driver: "Mike Rodriguez", mileage: "38,760", lastMaintenance: "Nov 10", nextMaintenance: "Dec 10" },
    { id: "VAN-005", type: "Cargo Van", status: "available", mileage: "23,450", lastMaintenance: "Nov 20", nextMaintenance: "Dec 20" },
  ];

  const shiftSchedule = [
    { time: "06:00", driver: "Mike Rodriguez", route: "Route A", status: "active", vehicle: "VAN-004" },
    { time: "06:00", driver: "James Wilson", route: "Route C", status: "active", vehicle: "VAN-002" },
    { time: "07:00", driver: "Sarah Chen", route: "Route B", status: "break", vehicle: "VAN-007" },
    { time: "09:00", driver: "Emily Davis", route: "Route D", status: "completed", vehicle: "VAN-009" },
    { time: "10:00", driver: "Available", route: "Route E", status: "unassigned", vehicle: "VAN-001" },
    { time: "11:00", driver: "Available", route: "Route F", status: "unassigned", vehicle: "VAN-005" }
  ];

  const trainingPrograms = [
    { id: "T001", name: "Safety Training", duration: "4 hours", completionRate: 85, nextSession: "Dec 10, 2024" },
    { id: "T002", name: "Merchant Service", duration: "2 hours", completionRate: 72, nextSession: "Dec 15, 2024" },
    { id: "T003", name: "Defensive Driving", duration: "6 hours", completionRate: 90, nextSession: "Dec 20, 2024" },
    { id: "T004", name: "First Aid Certification", duration: "8 hours", completionRate: 65, nextSession: "Jan 5, 2025" }
  ];

  const teamStats = {
    totalDrivers: 12,
    activeDrivers: 8,
    onBreak: 2,
    offline: 2,
    totalVehicles: 15,
    vehiclesInUse: 10,
    availableVehicles: 5,
    avgEfficiency: 88,
    totalDeliveries: 234,
    targetDeliveries: 280,
    completionRate: 84,
    avgRating: 4.6,
    trainingCompletion: 76
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400";
      case "break": return "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400";
      case "offline": return "bg-muted text-foreground";
      case "available": return "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400";
      case "in-use": return "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400";
      case "maintenance": return "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400";
      default: return "bg-muted text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return CheckCircle;
      case "break": return Clock;
      case "offline": return X;
      default: return Activity;
    }
  };

  const filteredTeamMembers = teamMembers.filter(member => {
    if (searchTerm && !member.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !member.vehicle.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (statusFilter !== "all" && member.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const getViewTitle = () => {
    switch (currentView) {
      case "overview": return "Team Management";
      case "add-member": return "Add New Team Member";
      case "edit-member": return `Edit Member - ${selectedMember?.name}`;
      case "schedule": return "Schedule Management";
      case "performance": return "Performance Analytics";
      case "assignments": return "Route & Vehicle Assignments";
      case "communications": return "Team Communications";
      case "training": return "Training & Certifications";
      case "equipment": return "Equipment Management";
      default: return "Team Management";
    }
  };

  const getViewDescription = () => {
    switch (currentView) {
      case "overview": return "Manage dispatch team members, assignments, and performance";
      case "add-member": return "Register a new team member to the dispatch team";
      case "edit-member": return "View and manage team member profile and assignments";
      case "schedule": return "Manage shift schedules and availability";
      case "performance": return "Track team performance metrics and analytics";
      case "assignments": return "Assign routes and vehicles to team members";
      case "communications": return "Send messages and announcements to team";
      case "training": return "Manage training programs and certifications";
      case "equipment": return "Manage vehicle and equipment assignments";
      default: return "Manage dispatch team members, assignments, and performance";
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Team Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Drivers</p>
                <p className="text-2xl font-bold text-green-600">{teamStats.activeDrivers}/{teamStats.totalDrivers}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Vehicles in Use</p>
                <p className="text-2xl font-bold text-blue-600">{teamStats.vehiclesInUse}/{teamStats.totalVehicles}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Efficiency</p>
                <p className="text-2xl font-bold text-purple-600">{teamStats.avgEfficiency}%</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Training Progress</p>
                <p className="text-2xl font-bold text-orange-600">{teamStats.trainingCompletion}%</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-orange-950/30 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button 
          variant="outline" 
          className="h-20 flex flex-col gap-2 hover:bg-blue-50 dark:hover:bg-blue-950/20 dark:bg-blue-950/20 hover:border-blue-300"
          onClick={() => setCurrentView("add-member")}
        >
          <UserPlus className="w-6 h-6 text-blue-600" />
          <span>Add Team Member</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-20 flex flex-col gap-2 hover:bg-green-50 dark:hover:bg-green-950/20 dark:bg-green-950/20 hover:border-green-300"
          onClick={() => setCurrentView("schedule")}
        >
          <Calendar className="w-6 h-6 text-green-600" />
          <span>Manage Schedule</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-20 flex flex-col gap-2 hover:bg-purple-50 dark:hover:bg-purple-950/20 dark:bg-purple-950/20 hover:border-purple-300"
          onClick={() => setCurrentView("performance")}
        >
          <BarChart3 className="w-6 h-6 text-purple-600" />
          <span>View Performance</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-20 flex flex-col gap-2 hover:bg-orange-50 dark:hover:bg-orange-950/20 dark:bg-orange-950/20 hover:border-orange-300"
          onClick={() => setCurrentView("communications")}
        >
          <MessageSquare className="w-6 h-6 text-orange-600" />
          <span>Send Message</span>
        </Button>
      </div>

      {/* Team Members List */}
      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Team Members
            </CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search members..." 
                  className="pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="break">On Break</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={filteredTeamMembers.length === 0}
            skeletonType="list"
            skeletonCount={3}
            emptyState={{
              title: "No Team Members",
              description: "No team members match your search criteria.",
              icon: Users
            }}
          >
            <div className="space-y-3">
              {filteredTeamMembers.map((member) => {
              const StatusIcon = getStatusIcon(member.status);
              return (
                <div 
                  key={member.id} 
                  className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedMember(member);
                    setCurrentView("edit-member");
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-full flex items-center justify-center text-white font-medium">
                      {member.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{member.name}</h3>
                        <Badge className={getStatusColor(member.status)}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {member.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{member.role} • {member.vehicle} • {member.currentRoute}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                        <span>Deliveries: {member.deliveriesCompleted}/{member.deliveriesTarget}</span>
                        <span>Efficiency: {member.efficiency}%</span>
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          {member.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Contact member
                      }}
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      Contact
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMember(member);
                        setCurrentView("edit-member");
                      }}
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              );
            })}
            </div>
          </AsyncDataContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderAddMember = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Enter the new team member's details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter full name" />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="email@a2zpos.com" />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" placeholder="+1 (555) 000-0000" />
            </div>
            <div>
              <Label htmlFor="role">Role</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="driver">Driver</SelectItem>
                  <SelectItem value="senior-driver">Senior Driver</SelectItem>
                  <SelectItem value="team-lead">Team Lead</SelectItem>
                  <SelectItem value="dispatcher">Dispatcher</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Work Assignment</CardTitle>
          <CardDescription>Assign vehicle, shift, and route</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="vehicle">Assign Vehicle</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select vehicle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="van-001">VAN-001 (Available)</SelectItem>
                  <SelectItem value="van-003">VAN-003 (Available)</SelectItem>
                  <SelectItem value="van-005">VAN-005 (Available)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="shift">Default Shift</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select shift" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (6:00 AM - 2:00 PM)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (2:00 PM - 10:00 PM)</SelectItem>
                  <SelectItem value="flexible">Flexible Hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="route">Preferred Route</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select route" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="route-a">Route A (Downtown)</SelectItem>
                  <SelectItem value="route-b">Route B (Mission)</SelectItem>
                  <SelectItem value="route-c">Route C (SOMA)</SelectItem>
                  <SelectItem value="flexible-route">Flexible Assignment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="experience">Experience Level</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entry">Entry Level (0-1 years)</SelectItem>
                  <SelectItem value="intermediate">Intermediate (1-3 years)</SelectItem>
                  <SelectItem value="experienced">Experienced (3+ years)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea id="notes" placeholder="Any additional information about the team member..." />
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Required Certifications</CardTitle>
          <CardDescription>Select required training and certifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="commercial-license" className="rounded" />
              <Label htmlFor="commercial-license">Commercial Driver's License</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="safety-training" className="rounded" />
              <Label htmlFor="safety-training">Safety Training Certification</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="first-aid" className="rounded" />
              <Label htmlFor="first-aid">First Aid Certification</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="defensive-driving" className="rounded" />
              <Label htmlFor="defensive-driving">Defensive Driving Course</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => setCurrentView("overview")}>
          Cancel
        </Button>
        <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
          <UserPlus className="w-4 h-4 mr-2" />
          Add Team Member
        </Button>
      </div>
    </div>
  );

  const renderEditMember = () => (
    selectedMember && (
      <div className="space-y-6">
        {/* Member Profile Header */}
        <Card className="border border-border/60">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-full flex items-center justify-center text-white text-lg font-medium">
                  {selectedMember.avatar}
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{selectedMember.name}</h2>
                  <p className="text-muted-foreground">{selectedMember.role} • {selectedMember.experience}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {selectedMember.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {selectedMember.email}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className={getStatusColor(selectedMember.status)}>
                  {selectedMember.status}
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-medium">{selectedMember.rating}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Member Details Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="training">Training</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border border-border/60">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="edit-name">Full Name</Label>
                    <Input id="edit-name" defaultValue={selectedMember.name} />
                  </div>
                  <div>
                    <Label htmlFor="edit-email">Email</Label>
                    <Input id="edit-email" defaultValue={selectedMember.email} />
                  </div>
                  <div>
                    <Label htmlFor="edit-phone">Phone</Label>
                    <Input id="edit-phone" defaultValue={selectedMember.phone} />
                  </div>
                  <div>
                    <Label htmlFor="edit-role">Role</Label>
                    <Select defaultValue={selectedMember.role.toLowerCase().replace(' ', '-')}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="driver">Driver</SelectItem>
                        <SelectItem value="senior-driver">Senior Driver</SelectItem>
                        <SelectItem value="team-lead">Team Lead</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/60">
                <CardHeader>
                  <CardTitle>Current Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Current Location</span>
                      <span className="font-medium">{selectedMember.currentLocation}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Assigned Vehicle</span>
                      <span className="font-medium">{selectedMember.vehicle}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Current Route</span>
                      <span className="font-medium">{selectedMember.currentRoute}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Shift</span>
                      <span className="font-medium">{selectedMember.shift}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Last Active</span>
                      <span className="font-medium">{selectedMember.lastActive}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border border-border/60">
                <CardHeader>
                  <CardTitle>Today's Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Deliveries Completed</span>
                      <span className="font-medium">{selectedMember.deliveriesCompleted}/{selectedMember.deliveriesTarget}</span>
                    </div>
                    <Progress 
                      value={(selectedMember.deliveriesCompleted / selectedMember.deliveriesTarget) * 100} 
                      className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Efficiency Rate</span>
                      <span className={`font-medium ${selectedMember.efficiency >= 90 ? 'text-green-600' : selectedMember.efficiency >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {selectedMember.efficiency}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Merchant Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{selectedMember.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Today's Earnings</span>
                      <span className="font-medium">{selectedMember.todayEarnings}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/60">
                <CardHeader>
                  <CardTitle>Weekly Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Hours Worked</span>
                      <span className="font-medium">{selectedMember.weeklyHours}h / 40h</span>
                    </div>
                    <Progress 
                      value={(selectedMember.weeklyHours / 40) * 100} 
                      className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Performance Score</span>
                      <span className="font-medium">{selectedMember.performanceScore}/100</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Training Progress</span>
                      <span className="font-medium">{selectedMember.trainingProgress}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="assignments" className="mt-6">
            <Card className="border border-border/60">
              <CardHeader>
                <CardTitle>Current Assignments</CardTitle>
                <CardDescription>Manage vehicle and route assignments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="assign-vehicle">Assigned Vehicle</Label>
                    <Select defaultValue={selectedMember.vehicle.toLowerCase()}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="van-004">VAN-004 (Current)</SelectItem>
                        <SelectItem value="van-001">VAN-001 (Available)</SelectItem>
                        <SelectItem value="van-005">VAN-005 (Available)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="assign-route">Current Route</Label>
                    <Select defaultValue={selectedMember.currentRoute.toLowerCase().replace(' ', '-')}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="route-a">Route A (Current)</SelectItem>
                        <SelectItem value="route-b">Route B</SelectItem>
                        <SelectItem value="route-c">Route C</SelectItem>
                        <SelectItem value="flexible">Flexible Assignment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="assign-shift">Shift Schedule</Label>
                    <Select defaultValue="morning">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning (6AM-2PM)</SelectItem>
                        <SelectItem value="afternoon">Afternoon (2PM-10PM)</SelectItem>
                        <SelectItem value="flexible">Flexible Hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="priority">Priority Level</Label>
                    <Select defaultValue="normal">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High Priority Routes</SelectItem>
                        <SelectItem value="normal">Normal Priority</SelectItem>
                        <SelectItem value="training">Training Routes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reassign Route
                  </Button>
                  <Button variant="outline">
                    <Truck className="w-4 h-4 mr-2" />
                    Change Vehicle
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="training" className="mt-6">
            <Card className="border border-border/60">
              <CardHeader>
                <CardTitle>Training & Certifications</CardTitle>
                <CardDescription>Manage training progress and certifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Overall Training Progress</span>
                    <span className="font-medium">{selectedMember.trainingProgress}%</span>
                  </div>
                  <Progress 
                    value={selectedMember.trainingProgress} 
                    className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                  />
                </div>
                
                <div className="space-y-3 mt-6">
                  <h4 className="font-medium">Current Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.certifications.map((cert, index) => (
                      <Badge key={index} className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                        <Award className="w-3 h-3 mr-1" />
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  <h4 className="font-medium">Upcoming Training</h4>
                  <div className="flex items-center justify-between p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-4 h-4 text-yellow-600" />
                      <span className="font-medium">{selectedMember.nextTraining}</span>
                    </div>
                    <Button size="sm" variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule
                    </Button>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Assign Training
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    View Certificates
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule" className="mt-6">
            <Card className="border border-border/60">
              <CardHeader>
                <CardTitle>Schedule Management</CardTitle>
                <CardDescription>View and modify work schedule</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Current Shift</Label>
                    <div className="mt-1 p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">{selectedMember.shift}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label>Weekly Hours</Label>
                    <div className="mt-1 p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Timer className="w-4 h-4 text-green-600" />
                        <span className="font-medium">{selectedMember.weeklyHours}h / 40h</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label>Availability</Label>
                    <div className="mt-1 p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-600" />
                        <span className="font-medium">Available</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mt-6">
                  <h4 className="font-medium">Schedule Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="justify-start">
                      <Calendar className="w-4 h-4 mr-2" />
                      Request Time Off
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Change Shift
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Clock className="w-4 h-4 mr-2" />
                      Overtime Request
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Settings className="w-4 h-4 mr-2" />
                      Schedule Preferences
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setCurrentView("overview")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Overview
          </Button>
          <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    )
  );

  const renderCommunications = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Team Communications
          </CardTitle>
          <CardDescription>Send messages and announcements to team members</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="broadcast-type">Message Type</Label>
              <Select value={broadcastType} onValueChange={setBroadcastType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select message type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Team Members</SelectItem>
                  <SelectItem value="active">Active Drivers Only</SelectItem>
                  <SelectItem value="route-a">Route A Team</SelectItem>
                  <SelectItem value="route-b">Route B Team</SelectItem>
                  <SelectItem value="morning-shift">Morning Shift</SelectItem>
                  <SelectItem value="afternoon-shift">Afternoon Shift</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="priority">Priority Level</Label>
              <Select defaultValue="normal">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgent">🚨 Urgent</SelectItem>
                  <SelectItem value="high">🔴 High</SelectItem>
                  <SelectItem value="normal">🟡 Normal</SelectItem>
                  <SelectItem value="low">🟢 Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea 
              id="message" 
              placeholder="Type your message to the team..."
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="sms" className="rounded" />
              <Label htmlFor="sms">Send via SMS</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="app-notification" className="rounded" defaultChecked />
              <Label htmlFor="app-notification">In-app Notification</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="email" className="rounded" />
              <Label htmlFor="email">Email Notification</Label>
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </Button>
            <Button variant="outline">
              <Bell className="w-4 h-4 mr-2" />
              Emergency Alert
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Quick Messages</CardTitle>
          <CardDescription>Send pre-defined messages quickly</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Route Update</div>
                <div className="text-sm text-muted-foreground">Traffic conditions and route changes</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Schedule Change</div>
                <div className="text-sm text-muted-foreground">Shift or break time modifications</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Safety Reminder</div>
                <div className="text-sm text-muted-foreground">Important safety protocols</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-4">
              <div className="text-left">
                <div className="font-medium">Performance Update</div>
                <div className="text-sm text-muted-foreground">Goals and achievements</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPerformance = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Team Avg Rating</p>
                <p className="text-2xl font-bold text-yellow-600">{teamStats.avgRating}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-yellow-950/30 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completion Rate</p>
                <p className="text-2xl font-bold text-green-600">{teamStats.completionRate}%</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Efficiency</p>
                <p className="text-2xl font-bold text-purple-600">{teamStats.avgEfficiency}%</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Training Complete</p>
                <p className="text-2xl font-bold text-blue-600">{teamStats.trainingCompletion}%</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-4 h-4" />
            Top Performers This Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {teamMembers
              .sort((a, b) => b.performanceScore - a.performanceScore)
              .slice(0, 5)
              .map((member, index) => (
                <div key={member.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-medium ${
                      index === 0 ? 'bg-transparent dark:bg-yellow-950/200' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-transparent dark:bg-orange-950/200' : 'bg-transparent dark:bg-blue-950/200'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-full flex items-center justify-center text-white font-medium text-sm">
                      {member.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{member.name}</div>
                      <div className="text-xs text-muted-foreground">{member.role} • {member.vehicle}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-sm text-green-600">{member.performanceScore}/100</div>
                    <div className="text-xs text-muted-foreground">{member.deliveriesCompleted} deliveries</div>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div key={member.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{member.name}</span>
                    <span className="text-muted-foreground">{member.efficiency}%</span>
                  </div>
                  <Progress 
                    value={member.efficiency} 
                    className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Training Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trainingPrograms.map((program) => (
                <div key={program.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{program.name}</span>
                    <span className="text-muted-foreground">{program.completionRate}%</span>
                  </div>
                  <Progress 
                    value={program.completionRate} 
                    className="h-2 [&>*[data-slot='progress-indicator']]:bg-gradient-to-r [&>*[data-slot='progress-indicator']]:from-[#568EF5] [&>*[data-slot='progress-indicator']]:to-[#4B36BF]"
                  />
                  <div className="text-xs text-muted-foreground">Next session: {program.nextSession}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderSchedule = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Today's Schedule
              </CardTitle>
              <CardDescription>Manage driver shifts and route assignments</CardDescription>
            </div>
            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" />
              Add Shift
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {shiftSchedule.map((shift, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium w-16">{shift.time}</div>
                  <div className="flex items-center gap-3">
                    <Route className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{shift.route}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{shift.driver}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{shift.vehicle}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    className={
                      shift.status === "active" ? "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" :
                      shift.status === "completed" ? "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" :
                      shift.status === "scheduled" ? "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" :
                      "bg-muted text-foreground"
                    }
                  >
                    {shift.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Shift Templates</CardTitle>
            <CardDescription>Quick schedule templates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Clock className="w-4 h-4 mr-2" />
                Morning Shift (6AM - 2PM)
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="w-4 h-4 mr-2" />
                Afternoon Shift (2PM - 10PM)
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="w-4 h-4 mr-2" />
                Weekend Coverage
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="w-4 h-4 mr-2" />
                Holiday Schedule
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Schedule Actions</CardTitle>
            <CardDescription>Manage schedules and coverage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Auto-Assign Coverage
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency Coverage
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Export Schedule
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Schedule Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderTraining = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Programs</p>
                <p className="text-2xl font-bold text-blue-600">{trainingPrograms.length}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Completion</p>
                <p className="text-2xl font-bold text-green-600">{teamStats.trainingCompletion}%</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Certified Members</p>
                <p className="text-2xl font-bold text-purple-600">8/12</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-purple-950/30 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Training Programs
            </CardTitle>
            <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" />
              New Program
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {trainingPrograms.map((program) => (
              <div key={program.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{program.name}</h3>
                    <p className="text-sm text-muted-foreground">Duration: {program.duration} • Next: {program.nextSession}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={program.completionRate} className="w-32 h-2" />
                      <span className="text-xs text-muted-foreground">{program.completionRate}%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    Schedule
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle>Training Progress by Member</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-full flex items-center justify-center text-white font-medium text-sm">
                    {member.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{member.name}</div>
                    <div className="text-xs text-muted-foreground">Next: {member.nextTraining}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium">{member.trainingProgress}%</div>
                    <Progress value={member.trainingProgress} className="w-20 h-2" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    Assign
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderEquipment = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Vehicles</p>
                <p className="text-2xl font-bold text-blue-600">{vehicles.length}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-green-600">{vehicles.filter(v => v.status === 'available').length}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Maintenance</p>
                <p className="text-2xl font-bold text-red-600">{vehicles.filter(v => v.status === 'maintenance').length}</p>
              </div>
              <div className="w-10 h-10 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                <Wrench className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              Vehicle Fleet
            </CardTitle>
            <Button variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Add Vehicle
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                    <Truck className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground">{vehicle.id}</h3>
                      <Badge className={getStatusColor(vehicle.status)}>
                        {vehicle.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.type} • {vehicle.mileage} miles
                      {vehicle.driver && ` • Assigned to ${vehicle.driver}`}
                    </p>
                    <div className="text-xs text-muted-foreground mt-1">
                      Last maintenance: {vehicle.lastMaintenance} • Next: {vehicle.nextMaintenance}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-1" />
                    Maintain
                  </Button>
                  <Button variant="outline" size="sm">
                    <UserCheck className="w-4 h-4 mr-1" />
                    Assign
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Maintenance Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-transparent dark:bg-red-950/20 rounded-lg">
                <div>
                  <div className="font-medium text-red-900">VAN-003 - Overdue</div>
                  <div className="text-sm text-red-700">Scheduled for Nov 25</div>
                </div>
                <Button size="sm" variant="outline">
                  <Wrench className="w-4 h-4 mr-1" />
                  Schedule
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                <div>
                  <div className="font-medium text-yellow-900">VAN-004 - Due Soon</div>
                  <div className="text-sm text-yellow-700">Due Dec 10</div>
                </div>
                <Button size="sm" variant="outline">
                  <Calendar className="w-4 h-4 mr-1" />
                  Remind
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                <div>
                  <div className="font-medium text-green-900">VAN-005 - Up to Date</div>
                  <div className="text-sm text-green-700">Next due Dec 20</div>
                </div>
                <Button size="sm" variant="outline">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Good
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Equipment Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reassign Vehicles
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Wrench className="w-4 h-4 mr-2" />
                Schedule Maintenance
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Fleet Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Fleet Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderAssignments = () => (
    <div className="space-y-6">
      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="w-4 h-4" />
            Current Assignments
          </CardTitle>
          <CardDescription>Manage driver and vehicle assignments for optimal efficiency</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamMembers.filter(m => m.status === "active" || m.status === "break").map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-full flex items-center justify-center text-white font-medium">
                    {member.avatar}
                  </div>
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground">{member.vehicle} • {member.currentRoute}</div>
                    <div className="text-xs text-muted-foreground">
                      Progress: {member.deliveriesCompleted}/{member.deliveriesTarget} • Efficiency: {member.efficiency}%
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(member.status)}>
                    {member.deliveriesCompleted}/{member.deliveriesTarget}
                  </Badge>
                  <Button variant="outline" size="sm">
                    <RotateCcw className="w-4 h-4 mr-1" />
                    Reassign
                  </Button>
                  <Button variant="outline" size="sm">
                    <Navigation className="w-4 h-4 mr-1" />
                    Optimize
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Assignment Tools</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Zap className="w-4 h-4 mr-2" />
                Auto-Assign All Routes
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Target className="w-4 h-4 mr-2" />
                Optimize Routes
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <RotateCcw className="w-4 h-4 mr-2" />
                Balance Workload
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency Reassign
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle>Unassigned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                <div>
                  <div className="font-medium">Route E</div>
                  <div className="text-sm text-muted-foreground">15 packages • Priority: Medium</div>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
                  Assign
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                <div>
                  <div className="font-medium">Route F</div>
                  <div className="text-sm text-muted-foreground">8 packages • Priority: Low</div>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90">
                  Assign
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderCurrentView = () => {
    switch (currentView) {
      case "overview": return renderOverview();
      case "add-member": return renderAddMember();
      case "edit-member": return renderEditMember();
      case "schedule": return renderSchedule();
      case "performance": return renderPerformance();
      case "assignments": return renderAssignments();
      case "communications": return renderCommunications();
      case "training": return renderTraining();
      case "equipment": return renderEquipment();
      default: return renderOverview();
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{getViewTitle()}</h2>
              <p className="text-sm text-muted-foreground mt-1">{getViewDescription()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {currentView !== "overview" && (
              <Button variant="outline" onClick={() => setCurrentView("overview")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Overview
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {renderCurrentView()}
      </div>
    </div>
  );
}
