import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft,
  UserCheck,
  Users,
  Clock,
  MessageSquare,
  Search,
  CheckCircle,
  Send,
  Calendar,
  MapPin,
  Activity,
  Star
} from "lucide-react";
import { UserRole } from "../../../App";
import { DeviceAlert } from "../constants/deviceMonitorData";

interface AlertReassignmentFlowProps {
  alert: DeviceAlert;
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  location: string;
  availability: 'available' | 'busy' | 'offline';
  currentTasks: number;
  maxTasks: number;
  specialties: string[];
  rating: number;
  responseTime: string;
  workload: number; // 0-100
}

interface Team {
  id: string;
  name: string;
  description: string;
  members: TeamMember[];
  availability: 'available' | 'busy' | 'unavailable';
}

const MOCK_TEAMS: Team[] = [
  {
    id: "team-1",
    name: "Zone A Operations",
    description: "Handling Zone A picking and device management",
    availability: "available",
    members: [
      {
        id: "user-1",
        name: "John Smith",
        role: "Senior Fulfillment Staff",
        email: "john.smith@company.com",
        location: "Zone A - Aisle 12",
        availability: "available",
        currentTasks: 3,
        maxTasks: 8,
        specialties: ["Barcode Scanners", "Troubleshooting"],
        rating: 4.8,
        responseTime: "< 5 min",
        workload: 38
      },
      {
        id: "user-2",
        name: "Sarah Johnson",
        role: "Fulfillment Staff",
        email: "sarah.j@company.com",
        location: "Zone A - Picking Station",
        availability: "busy",
        currentTasks: 7,
        maxTasks: 8,
        specialties: ["Mobile Computers", "Hardware Setup"],
        rating: 4.6,
        responseTime: "< 10 min",
        workload: 88
      }
    ]
  },
  {
    id: "team-2",
    name: "Technical Support",
    description: "Specialized technical support team",
    availability: "available", 
    members: [
      {
        id: "user-3",
        name: "Mike Chen",
        role: "Technical Specialist",
        email: "mike.chen@company.com",
        location: "IT Office - Floor 2",
        availability: "available",
        currentTasks: 2,
        maxTasks: 6,
        specialties: ["Network Issues", "Software Problems", "Hardware Repair"],
        rating: 4.9,
        responseTime: "< 3 min",
        workload: 33
      },
      {
        id: "user-4",
        name: "Lisa Wang",
        role: "Device Technician",
        email: "lisa.wang@company.com",
        location: "Tech Lab",
        availability: "available",
        currentTasks: 1,
        maxTasks: 5,
        specialties: ["Device Repair", "Battery Issues", "Maintenance"],
        rating: 4.7,
        responseTime: "< 8 min",
        workload: 20
      }
    ]
  }
];

export function AlertReassignmentFlow({ alert, onBack, onClose, currentRole }: AlertReassignmentFlowProps) {
  const [currentStep, setCurrentStep] = useState<'select-target' | 'configure' | 'confirm' | 'success'>('select-target');
  const [assignmentType, setAssignmentType] = useState<'individual' | 'team'>('individual');
  const [selectedUser, setSelectedUser] = useState<TeamMember | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [priority, setPriority] = useState(alert.severity);
  const [reason, setReason] = useState("");
  const [instructions, setInstructions] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [transferKnowledge, setTransferKnowledge] = useState(true);
  const [notifyOriginal, setNotifyOriginal] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getAllMembers = (): TeamMember[] => {
    return MOCK_TEAMS.flatMap(team => team.members);
  };

  const getFilteredMembers = (): TeamMember[] => {
    const members = getAllMembers();
    if (!searchTerm) return members;
    
    return members.filter(member =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
      member.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const getRecommendedAssignment = (): TeamMember | null => {
    const members = getAllMembers();
    
    // Filter by alert type specialty
    const specialists = members.filter(member => {
      const alertTypeMap: Record<string, string[]> = {
        'battery': ['Battery Issues', 'Device Repair'],
        'connectivity': ['Network Issues', 'Technical Support'],
        'performance': ['Troubleshooting', 'Technical Support'],
        'software': ['Software Problems', 'Technical Support'],
        'maintenance': ['Maintenance', 'Device Repair']
      };
      
      const relevantSpecialties = alertTypeMap[alert.type] || [];
      return member.specialties.some(s => 
        relevantSpecialties.some(rs => s.includes(rs))
      );
    });
    
    // Sort by availability, workload, and rating
    const sortedSpecialists = specialists.sort((a, b) => {
      if (a.availability !== b.availability) {
        if (a.availability === 'available') return -1;
        if (b.availability === 'available') return 1;
      }
      if (a.workload !== b.workload) return a.workload - b.workload;
      return b.rating - a.rating;
    });
    
    return sortedSpecialists[0] || members[0];
  };

  const handleReassign = async () => {
    if ((!selectedUser && !selectedTeam) || !reason.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setCurrentStep('success');
  };

  const canReassign = () => {
    return (selectedUser || selectedTeam) && reason.trim().length > 0;
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'busy': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'offline': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getWorkloadColor = (workload: number) => {
    if (workload < 40) return 'bg-transparent dark:bg-green-950/200';
    if (workload < 70) return 'bg-transparent dark:bg-yellow-950/200';
    return 'bg-transparent dark:bg-red-950/200';
  };

  const renderSelectTarget = () => (
    <div className="space-y-6">


      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Current Alert</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">{alert.title}</span>
              <Badge className={
                alert.severity === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                alert.severity === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                alert.severity === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
              }>
                {alert.severity}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{alert.description}</p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Currently assigned: {alert.assignedTo}</span>
              <span>Device: {alert.deviceName}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommended Assignment */}
      {(() => {
        const recommended = getRecommendedAssignment();
        return recommended ? (
          <Card className="border-2 border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Star className="w-4 h-4 text-blue-600" />
                Recommended Assignment
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div 
                className="cursor-pointer"
                onClick={() => {
                  setSelectedUser(recommended);
                  setAssignmentType('individual');
                }}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-transparent dark:bg-blue-950/30 text-blue-600">
                      {recommended.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{recommended.name}</span>
                      <Badge className={getAvailabilityColor(recommended.availability)}>
                        {recommended.availability}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{recommended.role}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span>{recommended.rating}/5</span>
                      <span className="mx-1">•</span>
                      <span>{recommended.responseTime} avg response</span>
                    </div>
                  </div>
                  {selectedUser?.id === recommended.id && (
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ) : null;
      })()}

      {/* Assignment Type Selector */}
      <div className="space-y-3">
        <Label>Assignment Type</Label>
        <div className="grid grid-cols-2 gap-3">
          <Card 
            className={`cursor-pointer transition-all hover:shadow-md ${
              assignmentType === 'individual' ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setAssignmentType('individual')}
          >
            <CardContent className="p-4 text-center">
              <UserCheck className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
              <span className="text-sm font-medium">Individual</span>
            </CardContent>
          </Card>
          <Card 
            className={`cursor-pointer transition-all hover:shadow-md ${
              assignmentType === 'team' ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setAssignmentType('team')}
          >
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
              <span className="text-sm font-medium">Team</span>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label>Search {assignmentType === 'individual' ? 'Team Members' : 'Teams'}</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, role, or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Assignment Options */}
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {assignmentType === 'individual' ? (
          <AsyncDataContainer
            isLoading={isLoading}
          >
            {getFilteredMembers().map(member => (
            <Card 
              key={member.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedUser?.id === member.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedUser(member)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-muted">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{member.name}</span>
                      <Badge className={getAvailabilityColor(member.availability)}>
                        {member.availability}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{member.role}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{member.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        <span>{member.currentTasks}/{member.maxTasks} tasks</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{member.responseTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${getWorkloadColor(member.workload)}`}
                          style={{ width: `${member.workload}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{member.workload}%</span>
                    </div>
                  </div>
                  {selectedUser?.id === member.id && (
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  )}
                </div>
              </CardContent>
            </Card>
            ))}
          </AsyncDataContainer>
        ) : (
          <AsyncDataContainer
            isLoading={isLoading}
          >
            {MOCK_TEAMS.map(team => (
            <Card 
              key={team.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedTeam?.id === team.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedTeam(team)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{team.name}</span>
                      <Badge className={getAvailabilityColor(team.availability)}>
                        {team.availability}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{team.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{team.members.length} members</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        <span>{team.members.filter(m => m.availability === 'available').length} available</span>
                      </div>
                    </div>
                  </div>
                  {selectedTeam?.id === team.id && (
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  )}
                </div>
              </CardContent>
            </Card>
            ))}
          </AsyncDataContainer>
        )}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={() => setCurrentStep('configure')} 
          disabled={!selectedUser && !selectedTeam}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          Next
        </Button>
      </div>
    </div>
  );

  const renderConfigure = () => (
    <div className="space-y-6">
      <div className="text-center">
        <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Configure Reassignment</h3>
        <p className="text-sm text-muted-foreground">
          Provide details for reassigning to {selectedUser?.name || selectedTeam?.name}
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="priority">Assignment Priority</Label>
          <Select value={priority} onValueChange={(value) => setPriority(value as "high" | "medium" | "low" | "critical")}>
            <SelectTrigger>
              <SelectValue placeholder="Select priority level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">
                <div>
                  <div className="font-medium">Low</div>
                  <div className="text-xs text-muted-foreground">Can be handled in regular workflow</div>
                </div>
              </SelectItem>
              <SelectItem value="medium">
                <div>
                  <div className="font-medium">Medium</div>
                  <div className="text-xs text-muted-foreground">Should be prioritized</div>
                </div>
              </SelectItem>
              <SelectItem value="high">
                <div>
                  <div className="font-medium">High</div>
                  <div className="text-xs text-muted-foreground">Requires immediate attention</div>
                </div>
              </SelectItem>
              <SelectItem value="critical">
                <div>
                  <div className="font-medium">Critical</div>
                  <div className="text-xs text-muted-foreground">Emergency priority</div>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="reason">Reassignment Reason *</Label>
          <Textarea
            id="reason"
            placeholder="Explain why this alert is being reassigned..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="min-h-[100px]"
          />
        </div>

        <div>
          <Label htmlFor="instructions">Special Instructions</Label>
          <Textarea
            id="instructions"
            placeholder="Any specific instructions or context for the assignee..."
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="transfer-knowledge"
              checked={transferKnowledge}
              onChange={(e) => setTransferKnowledge(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="transfer-knowledge" className="text-sm">
              Transfer existing troubleshooting history
            </Label>
          </div>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="notify-original"
              checked={notifyOriginal}
              onChange={(e) => setNotifyOriginal(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="notify-original" className="text-sm">
              Notify original assignee of reassignment
            </Label>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setCurrentStep('select-target')} className="flex-1">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={() => setCurrentStep('confirm')} 
          disabled={!canReassign()}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          Review
        </Button>
      </div>
    </div>
  );

  const renderConfirm = () => (
    <div className="space-y-6">
      <div className="text-center">
        <UserCheck className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Confirm Reassignment</h3>
        <p className="text-sm text-muted-foreground">
          Review the reassignment details before proceeding
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Reassignment Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Alert:</span>
              <p className="font-medium">{alert.title}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Current Assignee:</span>
              <p className="font-medium">{alert.assignedTo}</p>
            </div>
            <div>
              <span className="text-muted-foreground">New Assignee:</span>
              <p className="font-medium">{selectedUser?.name || selectedTeam?.name}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Priority:</span>
              <Badge className={
                priority === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                priority === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                priority === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
              }>
                {priority}
              </Badge>
            </div>
          </div>
          
          <div>
            <span className="text-muted-foreground text-sm">Reason:</span>
            <p className="text-sm mt-1 p-2 bg-muted rounded">{reason}</p>
          </div>

          {instructions && (
            <div>
              <span className="text-muted-foreground text-sm">Instructions:</span>
              <p className="text-sm mt-1 p-2 bg-muted rounded">{instructions}</p>
            </div>
          )}

          <div className="space-y-2">
            {transferKnowledge && (
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Will transfer troubleshooting history</span>
              </div>
            )}
            {notifyOriginal && (
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Will notify {alert.assignedTo} of reassignment</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Alert>
        <UserCheck className="h-4 w-4" />
        <AlertDescription>
          This reassignment will immediately transfer the alert to {selectedUser?.name || selectedTeam?.name} 
          and send appropriate notifications.
        </AlertDescription>
      </Alert>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setCurrentStep('configure')} className="flex-1">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={handleReassign}
          disabled={isSubmitting}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Reassigning...
            </div>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Reassign Alert
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="text-center space-y-6">
      <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Reassignment Successful</h3>
        <p className="text-muted-foreground">
          Alert has been reassigned to {selectedUser?.name || selectedTeam?.name}. 
          They will be notified immediately.
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Assignment ID:</span>
              <span className="font-mono">ASG-{Date.now().toString().slice(-6)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">New Assignee:</span>
              <span>{selectedUser?.name || selectedTeam?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Priority:</span>
              <Badge className={
                priority === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                priority === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                priority === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400'
              }>
                {priority}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Button 
          onClick={onClose} 
          className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        >
          Return to Alerts
        </Button>
        <Button variant="outline" onClick={onBack} className="w-full">
          View Alert Details
        </Button>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="p-4 lg:p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <UserCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Alert Reassignment</h2>
              <p className="text-sm text-muted-foreground">
                Reassign alert to the most appropriate team member or team
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 lg:p-6 max-w-4xl mx-auto">
            {currentStep === 'select-target' && renderSelectTarget()}
            {currentStep === 'configure' && renderConfigure()}
            {currentStep === 'confirm' && renderConfirm()}
            {currentStep === 'success' && renderSuccess()}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
