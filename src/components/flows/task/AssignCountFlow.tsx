import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ScrollArea } from "../../ui/scroll-area";
import {
  UserCheck,
  Users,
  Package,
  Calendar,
  Clock,
  CheckCircle,
  MapPin,
  AlertTriangle
} from "lucide-react";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface AssignCountFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface StaffMember {
  id: string;
  name: string;
  role: string;
  currentTasks: number;
  availability: 'available' | 'busy' | 'on-break';
  efficiency: number;
  location: string;
}

interface CountTask {
  id: string;
  zone: string;
  items: number;
  priority: 'high' | 'medium' | 'low';
  estimatedTime: string;
  deadline: string;
}

const mockStaff: StaffMember[] = [
  {
    id: "1",
    name: "John Smith",
    role: "Inventory Specialist",
    currentTasks: 2,
    availability: "available",
    efficiency: 95,
    location: "Zone A"
  },
  {
    id: "2",
    name: "Sarah Johnson",
    role: "Fulfillment Staff",
    currentTasks: 1,
    availability: "busy",
    efficiency: 88,
    location: "Zone B"
  },
  {
    id: "3",
    name: "Mike Wilson",
    role: "Inventory Specialist",
    currentTasks: 0,
    availability: "available",
    efficiency: 92,
    location: "Zone C"
  }
];

const mockCountTasks: CountTask[] = [
  {
    id: "1",
    zone: "Zone A - Electronics",
    items: 45,
    priority: "high",
    estimatedTime: "2.5 hours",
    deadline: "Today 5:00 PM"
  },
  {
    id: "2",
    zone: "Zone B - Accessories",
    items: 23,
    priority: "medium",
    estimatedTime: "1.5 hours",
    deadline: "Tomorrow 12:00 PM"
  },
  {
    id: "3",
    zone: "Zone C - Storage",
    items: 67,
    priority: "low",
    estimatedTime: "3 hours",
    deadline: "Tomorrow 5:00 PM"
  }
];

export function AssignCountFlow({ onBack, onClose, currentRole }: AssignCountFlowProps) {
  const [selectedStaff, setSelectedStaff] = useState<string>("");
  const [selectedTask, setSelectedTask] = useState<string>("");
  const [assignments, setAssignments] = useState<{task: string, staff: string}[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAssign = () => {
    if (selectedStaff && selectedTask) {
      setAssignments(prev => [...prev, {task: selectedTask, staff: selectedStaff}]);
      setSelectedStaff("");
      setSelectedTask("");
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'busy': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'on-break': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Staff */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Available Staff
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AsyncDataContainer
              isLoading={isLoading}
              error={null}
            >
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {mockStaff.map((member: { id: string; name: string; role: string; availability: string; currentTasks: number; efficiency: number; location: string }) => (
                    <Card 
                      key={member.id}
                      className={`cursor-pointer transition-all ${
                        selectedStaff === member.id 
                          ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                          : 'border-border hover:border-border'
                      }`}
                      onClick={() => setSelectedStaff(member.id)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{member.name}</h4>
                            <p className="text-sm text-muted-foreground">{member.role}</p>
                          </div>
                          <Badge className={getAvailabilityColor(member.availability)}>
                            {member.availability}
                          </Badge>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          <div>Tasks: {member.currentTasks} • Efficiency: {member.efficiency}%</div>
                          <div>Location: {member.location}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </AsyncDataContainer>
          </CardContent>
        </Card>

        {/* Count Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Pending Count Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AsyncDataContainer
              isLoading={isLoading}
              error={null}
            >
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {mockCountTasks.map((task) => (
                    <Card 
                      key={task.id}
                      className={`cursor-pointer transition-all ${
                        selectedTask === task.id 
                          ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                          : 'border-border hover:border-border'
                      }`}
                      onClick={() => setSelectedTask(task.id)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{task.zone}</h4>
                            <p className="text-sm text-muted-foreground">{task.items} items</p>
                          </div>
                          <Badge className={getPriorityColor(task.priority)}>
                            {task.priority}
                          </Badge>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          <div>Est. Time: {task.estimatedTime}</div>
                          <div>Deadline: {task.deadline}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </AsyncDataContainer>
          </CardContent>
        </Card>
      </div>

      {/* Assignment Actions */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium">Selected Staff:</label>
              <p className="text-muted-foreground">
                {selectedStaff ? mockStaff.find(s => s.id === selectedStaff)?.name : "None selected"}
              </p>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium">Selected Task:</label>
              <p className="text-muted-foreground">
                {selectedTask ? mockCountTasks.find(t => t.id === selectedTask)?.zone : "None selected"}
              </p>
            </div>
            <Button
              onClick={handleAssign}
              disabled={!selectedStaff || !selectedTask}
              className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
            >
              <UserCheck className="h-4 w-4 mr-2" />
              Assign Task
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Assignments */}
      {assignments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Task Assignments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {assignments.map((assignment, index) => {
                const staff = mockStaff.find(s => s.id === assignment.staff);
                const task = mockCountTasks.find(t => t.id === assignment.task);
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                    <div>
                      <span className="font-medium">{staff?.name}</span>
                      <span className="text-muted-foreground ml-2">→</span>
                      <span className="text-muted-foreground ml-2">{task?.zone}</span>
                    </div>
                    <Badge variant="secondary" className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Assigned
                    </Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex gap-3 pt-4">
        <Button onClick={onClose} className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90">
          Complete Assignments
        </Button>
      </div>
    </div>
  );
}
