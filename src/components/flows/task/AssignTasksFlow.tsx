import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  UserCheck, 
  Package, 
  Clock, 
  MapPin, 
  Search,
  Filter,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Users,
  Target,
  TrendingUp
} from "lucide-react";
import { UserRole } from "../../../App";

interface AssignTasksFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  zone: string;
  activeTasks: number;
  maxTasks: number;
  productivity: number;
  status: 'available' | 'busy' | 'offline';
}

interface UnassignedTask {
  id: string;
  taskNumber: string;
  orderNumber: string;
  merchant: string;
  priority: 'low' | 'low' | 'medium' | 'high';
  items: number;
  estimatedTime: string;
  zone: string;
  dueTime: string;
  type: 'picking' | 'packing' | 'receiving';
}

const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "John Smith",
    role: "Senior Picker",
    zone: "Zone A",
    activeTasks: 2,
    maxTasks: 4,
    productivity: 95,
    status: "available"
  },
  {
    id: "2",
    name: "Sarah Johnson",
    role: "Picker",
    zone: "Zone B",
    activeTasks: 3,
    maxTasks: 3,
    productivity: 88,
    status: "busy"
  },
  {
    id: "3",
    name: "Mike Davis",
    role: "Packer",
    zone: "Packing Area",
    activeTasks: 1,
    maxTasks: 3,
    productivity: 92,
    status: "available"
  }
];

const mockUnassignedTasks: UnassignedTask[] = [
  {
    id: "1",
    taskNumber: "PICK-2024-010",
    orderNumber: "ORD-2024-010",
    merchant: "TechWorld Express",
    priority: "high",
    items: 8,
    estimatedTime: "35 mins",
    zone: "Zone A",
    dueTime: "14:30",
    type: "picking"
  },
  {
    id: "2",
    taskNumber: "PACK-2024-005",
    orderNumber: "ORD-2024-011",
    merchant: "Digital Solutions",
    priority: "high",
    items: 12,
    estimatedTime: "25 mins",
    zone: "Packing Area",
    dueTime: "15:00",
    type: "packing"
  }
];

export function AssignTasksFlow({ onBack, onClose, currentRole }: AssignTasksFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [unassignedTasks, setUnassignedTasks] = useState<UnassignedTask[]>([]);
  const [selectedTask, setSelectedTask] = useState<UnassignedTask | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isAssigning, setIsAssigning] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterZone, setFilterZone] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setTeamMembers(mockTeamMembers);
        setUnassignedTasks(mockUnassignedTasks);
        setIsLoading(false);
      } catch (err) {
        setError(err as Error);
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAssignTask = async (task: UnassignedTask, member: TeamMember) => {
    setIsAssigning(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Remove task from unassigned list
    setUnassignedTasks(prev => prev.filter(t => t.id !== task.id));
    
    // Update team member task count
    setTeamMembers(prev => prev.map(m => 
      m.id === member.id 
        ? { ...m, activeTasks: m.activeTasks + 1 }
        : m
    ));
    
    setIsAssigning(false);
    setSelectedTask(null);
    setSelectedMember(null);
  };

  const getStatusColor = (status: TeamMember['status']) => {
    const colors = {
      available: 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400',
      busy: 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400',
      offline: 'bg-muted text-foreground'
    };
    return colors[status];
  };

  const getPriorityColor = (priority: UnassignedTask['priority']) => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-transparent dark:bg-blue-950/30 text-blue-700',
      high: 'bg-transparent dark:bg-orange-950/30 text-orange-700',
      urgent: 'bg-transparent dark:bg-red-950/30 text-red-700'
    };
    return colors[priority];
  };

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = filterZone === "all" || member.zone === filterZone;
    return matchesSearch && matchesZone;
  });

  if (isLoading || error) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <UserCheck className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Assign Tasks</h3>
              <p className="text-sm text-muted-foreground">Assign unassigned tasks to team members</p>
            </div>
          </div>
        </div>
        <div className="flex-1 p-8">
          <AsyncDataContainer
            isLoading={isLoading}
            isEmpty={false}
            error={error ? toAppError(error) : null}
            skeletonType="list"
            skeletonCount={4}
            emptyState={{
              icon: Users,
              title: "No Data Available",
              description: "Unable to load team data",
              variant: "default" as const,
            }}
          >
            <div />
          </AsyncDataContainer>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <UserCheck className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Assign Tasks</h3>
            <p className="text-sm text-muted-foreground">Assign unassigned tasks to team members</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex">
        {/* Left Panel - Unassigned Tasks */}
        <div className="w-1/2 border-r flex flex-col">
          <div className="p-4 border-b bg-transparent dark:bg-orange-950/20">
            <h4 className="font-semibold text-foreground mb-2">Unassigned Tasks ({unassignedTasks.length})</h4>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                className="pl-10 h-8"
              />
            </div>
          </div>
          
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {unassignedTasks.map((task) => (
                <Card 
                  key={task.id}
                  className={`cursor-pointer transition-all duration-200 border ${
                    selectedTask?.id === task.id 
                      ? 'border-orange-300 bg-transparent dark:bg-orange-950/20 shadow-md' 
                      : 'border-border hover:border-orange-300 hover:shadow-sm'
                  }`}
                  onClick={() => setSelectedTask(task)}
                >
                  <CardContent className="p-3">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-semibold text-foreground">{task.taskNumber}</h5>
                          <p className="text-sm text-muted-foreground">{task.orderNumber} • {task.merchant}</p>
                        </div>
                        <Badge className={getPriorityColor(task.priority)}>
                          {task.priority}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center gap-1">
                          <Package className="h-3 w-3 text-muted-foreground" />
                          <span>{task.items} items</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span>{task.estimatedTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span>{task.zone}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3 text-red-400" />
                          <span>Due {task.dueTime}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel - Team Members */}
        <div className="w-1/2 flex flex-col">
          <div className="p-4 border-b bg-transparent dark:bg-green-950/20">
            <h4 className="font-semibold text-foreground mb-2">Team Members</h4>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search team..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-8"
                />
              </div>
              <Select value={filterZone} onValueChange={setFilterZone}>
                <SelectTrigger className="w-28 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Zones</SelectItem>
                  <SelectItem value="Zone A">Zone A</SelectItem>
                  <SelectItem value="Zone B">Zone B</SelectItem>
                  <SelectItem value="Packing Area">Packing</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {filteredMembers.map((member) => (
                <Card 
                  key={member.id}
                  className={`cursor-pointer transition-all duration-200 border ${
                    selectedMember?.id === member.id 
                      ? 'border-green-300 bg-transparent dark:bg-green-950/20 shadow-md' 
                      : 'border-border hover:border-green-300 hover:shadow-sm'
                  } ${
                    member.status === 'offline' ? 'opacity-60' : ''
                  }`}
                  onClick={() => member.status !== 'offline' && setSelectedMember(member)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-transparent dark:bg-blue-950/30 text-blue-600">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h5 className="font-semibold text-foreground truncate">{member.name}</h5>
                          <Badge className={getStatusColor(member.status)}>
                            {member.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{member.role} • {member.zone}</p>
                        
                        <div className="flex items-center gap-4 mt-2 text-xs">
                          <div className="flex items-center gap-1">
                            <Target className="h-3 w-3 text-muted-foreground" />
                            <span>{member.activeTasks}/{member.maxTasks} tasks</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            <span>{member.productivity}%</span>
                          </div>
                        </div>
                        
                        {/* Task capacity bar */}
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div 
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                member.activeTasks === member.maxTasks 
                                  ? 'bg-transparent dark:bg-red-950/200' 
                                  : member.activeTasks / member.maxTasks > 0.7 
                                    ? 'bg-transparent dark:bg-yellow-950/200' 
                                    : 'bg-transparent dark:bg-green-950/200'
                              }`}
                              style={{ width: `${(member.activeTasks / member.maxTasks) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Assignment Panel */}
      {selectedTask && selectedMember && (
        <div className="border-t bg-muted p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Assigning:</p>
                <p className="font-semibold text-foreground">{selectedTask.taskNumber}</p>
              </div>
              <div className="text-muted-foreground">→</div>
              <div>
                <p className="text-sm text-muted-foreground">To:</p>
                <p className="font-semibold text-foreground">{selectedMember.name}</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedTask(null);
                  setSelectedMember(null);
                }}
                disabled={isAssigning}
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleAssignTask(selectedTask, selectedMember)}
                disabled={isAssigning || selectedMember.activeTasks >= selectedMember.maxTasks}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isAssigning ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Assigning...
                  </>
                ) : (
                  <>
                    <UserCheck className="h-4 w-4 mr-2" />
                    Assign Task
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
