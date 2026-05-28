import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  UserCheck,
  Users,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Activity,
  ArrowLeft,
  Search,
  Filter,
  RefreshCw,
  X,
  Info,
  BarChart3,
  Zap,
  Star,
  AlertCircle,
  Calendar,
  Package,
  Timer
} from "lucide-react";
import { UserRole } from "../../../App";

interface PicklistReassignTasksFlowProps {
  onClose: () => void;
  currentRole: UserRole;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  status: 'available' | 'busy' | 'break' | 'offline';
  currentTasks: number;
  maxCapacity: number;
  efficiency: number;
  zone: string;
  shiftEnd: string;
  todayCompleted: number;
  averagePickTime: number;
}

interface PicklistTask {
  id: string;
  orderNumber: string;
  merchant: string;
  priority: 'low' | 'low' | 'medium' | 'high';
  itemCount: number;
  estimatedTime: number;
  zone: string;
  currentAssignee: string;
  status: 'pending' | 'in-progress' | 'paused';
  dueTime: string;
  complexity: 'simple' | 'moderate' | 'complex';
  selected?: boolean;
}

type FlowStep = 'select-tasks' | 'choose-assignee' | 'confirm-reassignment' | 'processing' | 'completed';

const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "John Smith", 
    email: "john.smith@a2zpos.com",
    status: "available",
    currentTasks: 2,
    maxCapacity: 5,
    efficiency: 94,
    zone: "Zone A",
    shiftEnd: "17:00",
    todayCompleted: 12,
    averagePickTime: 3.2
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.johnson@a2zpos.com", 
    status: "busy",
    currentTasks: 4,
    maxCapacity: 5,
    efficiency: 89,
    zone: "Zone B",
    shiftEnd: "17:30",
    todayCompleted: 8,
    averagePickTime: 3.8
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike.chen@a2zpos.com",
    status: "available",
    currentTasks: 1,
    maxCapacity: 4,
    efficiency: 96,
    zone: "Zone A",
    shiftEnd: "16:00",
    todayCompleted: 15,
    averagePickTime: 2.9
  },
  {
    id: "4",
    name: "Lisa Wang",
    email: "lisa.wang@a2zpos.com",
    status: "break",
    currentTasks: 3,
    maxCapacity: 5,
    efficiency: 91,
    zone: "Zone C",
    shiftEnd: "18:00",
    todayCompleted: 6,
    averagePickTime: 3.5
  }
];

const mockPicklistTasks: PicklistTask[] = [
  {
    id: "PL-001",
    orderNumber: "ORD-001",
    merchant: "TechCorp Solutions",
    priority: "high",
    itemCount: 15,
    estimatedTime: 45,
    zone: "Zone A",
    currentAssignee: "John Smith",
    status: "in-progress",
    dueTime: "16:30",
    complexity: "moderate"
  },
  {
    id: "PL-002",
    orderNumber: "ORD-003", 
    merchant: "Quick Mart",
    priority: "medium",
    itemCount: 23,
    estimatedTime: 60,
    zone: "Zone B",
    currentAssignee: "Sarah Johnson",
    status: "pending",
    dueTime: "17:15",
    complexity: "complex"
  },
  {
    id: "PL-004",
    orderNumber: "ORD-007",
    merchant: "Food Haven",
    priority: "high",
    itemCount: 19,
    estimatedTime: 50,
    zone: "Zone C",
    currentAssignee: "Lisa Wang",
    status: "paused",
    dueTime: "15:45",
    complexity: "moderate"
  },
  {
    id: "PL-005",
    orderNumber: "ORD-009",
    merchant: "Retail Express",
    priority: "low",
    itemCount: 8,
    estimatedTime: 30,
    zone: "Zone A", 
    currentAssignee: "Mike Chen",
    status: "pending",
    dueTime: "18:00",
    complexity: "simple"
  }
];

export function PicklistReassignTasksFlow({ 
  onClose, 
  currentRole 
}: PicklistReassignTasksFlowProps) {
  const [currentStep, setCurrentStep] = useState<FlowStep>('select-tasks');
  const [selectedTasks, setSelectedTasks] = useState<PicklistTask[]>([]);
  const [selectedAssignee, setSelectedAssignee] = useState<TeamMember | null>(null);
  const [reassignmentReason, setReassignmentReason] = useState("");
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [zoneFilter, setZoneFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [reassignmentResults, setReassignmentResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      case 'busy': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'break': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400';
      case 'offline': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400';
      case 'high': return 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400';
      case 'low': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400';
      default: return 'bg-muted text-foreground';
    }
  };

  const getWorkloadPercentage = (member: TeamMember) => {
    return Math.round((member.currentTasks / member.maxCapacity) * 100);
  };

  const getRecommendedAssignee = () => {
    const availableMembers = mockTeamMembers.filter(member => 
      member.status === 'available' && member.currentTasks < member.maxCapacity
    );
    
    if (availableMembers.length === 0) return null;
    
    // Score based on capacity, efficiency, and zone matching
    return availableMembers.reduce((best, current) => {
      const bestScore = (1 - best.currentTasks / best.maxCapacity) * 0.4 + best.efficiency * 0.006;
      const currentScore = (1 - current.currentTasks / current.maxCapacity) * 0.4 + current.efficiency * 0.006;
      return currentScore > bestScore ? current : best;
    });
  };

  const filteredTasks = mockPicklistTasks.filter(task => {
    const matchesSearch = task.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = zoneFilter === "all" || task.zone === zoneFilter;
    const matchesUrgent = !urgentOnly || task.priority === 'high';
    return matchesSearch && matchesZone && matchesUrgent;
  });

  const handleTaskSelect = (task: PicklistTask) => {
    const isSelected = selectedTasks.some(t => t.id === task.id);
    if (isSelected) {
      setSelectedTasks(prev => prev.filter(t => t.id !== task.id));
    } else {
      setSelectedTasks(prev => [...prev, task]);
    }
  };

  const handleBulkSelect = (selectAll: boolean) => {
    if (selectAll) {
      setSelectedTasks(filteredTasks);
    } else {
      setSelectedTasks([]);
    }
  };

  const handleReassignment = async () => {
    if (!selectedAssignee || selectedTasks.length === 0) return;
    
    setIsProcessing(true);
    setProcessingProgress(0);
    setCurrentStep('processing');

    // Simulate reassignment process
    const steps = [
      { progress: 20, message: "Validating task assignments..." },
      { progress: 40, message: "Checking team member availability..." },
      { progress: 60, message: "Updating task assignments..." },
      { progress: 80, message: "Notifying team members..." },
      { progress: 100, message: "Reassignment completed!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessingProgress(step.progress);
    }

    // Generate results
    setReassignmentResults({
      tasksReassigned: selectedTasks.length,
      newAssignee: selectedAssignee.name,
      estimatedTimeReduction: Math.round(selectedTasks.reduce((sum, task) => sum + task.estimatedTime, 0) * 0.15),
      workloadBalance: getWorkloadPercentage(selectedAssignee) + Math.round(selectedTasks.length / selectedAssignee.maxCapacity * 100)
    });

    setIsProcessing(false);
    setCurrentStep('completed');
  };

  const renderSelectTasks = () => (
    <div className="space-y-6">


      {/* Filters and Search */}
      <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={zoneFilter} onValueChange={setZoneFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Zones" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Zones</SelectItem>
                  <SelectItem value="Zone A">Zone A</SelectItem>
                  <SelectItem value="Zone B">Zone B</SelectItem>
                  <SelectItem value="Zone C">Zone C</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="urgent-only"
                  checked={urgentOnly}
                  onCheckedChange={(checked) => setUrgentOnly(checked === true)}
                />
                <Label htmlFor="urgent-only" className="text-sm">
                  High priority only
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleBulkSelect(true)}
          >
            Select All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleBulkSelect(false)}
          >
            Clear All
          </Button>
          {selectedTasks.length > 0 && (
            <Badge variant="secondary">
              {selectedTasks.length} task{selectedTasks.length > 1 ? 's' : ''} selected
            </Badge>
          )}
        </div>
        
        {selectedTasks.length > 0 && (
          <Button
            className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
            onClick={() => setCurrentStep('choose-assignee')}
          >
            Continue to Assignment
            <UserCheck className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <Card 
            key={task.id}
            className={`cursor-pointer transition-all border-2 ${
              selectedTasks.some(t => t.id === task.id)
                ? 'border-blue-300 bg-transparent dark:bg-blue-950/20'
                : 'border-border hover:border-border'
            }`}
            onClick={() => handleTaskSelect(task)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Checkbox
                  checked={selectedTasks.some(t => t.id === task.id)}
                  onChange={() => {}} // Handled by card click
                  className="h-5 w-5"
                />
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-foreground">{task.id}</h4>
                    <Badge className={getPriorityColor(task.priority)}>
                      {task.priority.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {task.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                    <div>
                      <span className="font-medium">Order:</span> {task.orderNumber}
                    </div>
                    <div>
                      <span className="font-medium">Merchant:</span> {task.merchant}
                    </div>
                    <div>
                      <span className="font-medium">Items:</span> {task.itemCount}
                    </div>
                    <div>
                      <span className="font-medium">Zone:</span> {task.zone}
                    </div>
                    <div>
                      <span className="font-medium">Est. Time:</span> {task.estimatedTime}m
                    </div>
                    <div>
                      <span className="font-medium">Due:</span> {task.dueTime}
                    </div>
                    <div>
                      <span className="font-medium">Current:</span> {task.currentAssignee}
                    </div>
                    <div>
                      <span className="font-medium">Complexity:</span> {task.complexity}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Tasks Found</h3>
          <p className="text-muted-foreground">
            {searchTerm || urgentOnly || zoneFilter !== "all"
              ? "Try adjusting your filters"
              : "No tasks available for reassignment"
            }
          </p>
        </div>
      )}
    </div>
  );

  const renderChooseAssignee = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => setCurrentStep('select-tasks')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Choose New Assignee</h3>
          <p className="text-muted-foreground">
            Select the best team member for the {selectedTasks.length} selected task{selectedTasks.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Selected Tasks Summary */}
      <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="text-base">Selected Tasks Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="font-medium text-foreground">
                {selectedTasks.length}
              </div>
              <div className="text-muted-foreground">Tasks</div>
            </div>
            <div>
              <div className="font-medium text-foreground">
                {selectedTasks.reduce((sum, task) => sum + task.itemCount, 0)}
              </div>
              <div className="text-muted-foreground">Total Items</div>
            </div>
            <div>
              <div className="font-medium text-foreground">
                {selectedTasks.reduce((sum, task) => sum + task.estimatedTime, 0)}m
              </div>
              <div className="text-muted-foreground">Est. Time</div>
            </div>
            <div>
              <div className="font-medium text-foreground">
                {selectedTasks.filter(task => task.priority === 'high').length}
              </div>
              <div className="text-muted-foreground">High Priority</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommended Assignee */}
      {getRecommendedAssignee() && (
        <Alert>
          <Star className="h-4 w-4" />
          <AlertDescription>
            <strong>Recommended:</strong> {getRecommendedAssignee()?.name} - Best availability and efficiency match
          </AlertDescription>
        </Alert>
      )}

      {/* Team Members */}
      <div className="space-y-3">
        {mockTeamMembers.map((member) => (
          <Card 
            key={member.id}
            className={`cursor-pointer transition-all border-2 ${
              selectedAssignee?.id === member.id
                ? 'border-green-300 bg-transparent dark:bg-green-950/20'
                : member.status === 'available'
                ? 'border-border hover:border-border'
                : 'border-border bg-muted opacity-60'
            }`}
            onClick={() => member.status === 'available' && setSelectedAssignee(member)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold text-foreground">{member.name}</h4>
                      <Badge className={getStatusColor(member.status)}>
                        {member.status}
                      </Badge>
                      {member.id === getRecommendedAssignee()?.id && (
                        <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400">
                          <Star className="w-3 h-3 mr-1" />
                          Recommended
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">{member.email}</div>
                  </div>
                </div>
                
                <div className="text-right space-y-2">
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <div className="font-medium">{member.currentTasks}/{member.maxCapacity}</div>
                      <div className="text-muted-foreground">Capacity</div>
                    </div>
                    <div>
                      <div className="font-medium">{member.efficiency}%</div>
                      <div className="text-muted-foreground">Efficiency</div>
                    </div>
                    <div>
                      <div className="font-medium">{member.zone}</div>
                      <div className="text-muted-foreground">Zone</div>
                    </div>
                  </div>
                  
                  <div className="w-32">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Workload</span>
                      <span>{getWorkloadPercentage(member)}%</span>
                    </div>
                    <Progress 
                      value={getWorkloadPercentage(member)} 
                      className="h-2"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Reassignment Reason */}
      <div className="space-y-2">
        <Label htmlFor="reason">Reassignment Reason (Optional)</Label>
        <Textarea
          id="reason"
          placeholder="Explain why these tasks are being reassigned..."
          value={reassignmentReason}
          onChange={(e) => setReassignmentReason(e.target.value)}
          className="min-h-20"
        />
      </div>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => setCurrentStep('select-tasks')}
          className="flex-1"
        >
          Back to Tasks
        </Button>
        <Button
          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600"
          onClick={() => setCurrentStep('confirm-reassignment')}
          disabled={!selectedAssignee}
        >
          Review Assignment
        </Button>
      </div>
    </div>
  );

  const renderConfirmReassignment = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => setCurrentStep('choose-assignee')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Confirm Reassignment</h3>
          <p className="text-muted-foreground">Review the assignment details before proceeding</p>
        </div>
      </div>

      {/* Assignment Summary */}
      <Card className="border-2 border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-orange-600" />
            Assignment Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium text-foreground mb-2">From Current Assignees</h5>
              <div className="space-y-1">
                {Array.from(new Set(selectedTasks.map(task => task.currentAssignee))).map(assignee => (
                  <div key={assignee} className="text-sm text-muted-foreground">
                    • {assignee}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-foreground mb-2">To New Assignee</h5>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {selectedAssignee?.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-medium">{selectedAssignee?.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedAssignee?.zone}</div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-foreground">{selectedTasks.length}</div>
              <div className="text-sm text-muted-foreground">Tasks</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                {selectedTasks.reduce((sum, task) => sum + task.estimatedTime, 0)}m
              </div>
              <div className="text-sm text-muted-foreground">Total Time</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">
                {getWorkloadPercentage(selectedAssignee!) + Math.round(selectedTasks.length / selectedAssignee!.maxCapacity * 100)}%
              </div>
              <div className="text-sm text-muted-foreground">New Workload</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Impact Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Impact Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium">Expected efficiency improvement</span>
              </div>
              <span className="text-green-600 font-semibold">+12%</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="flex items-center gap-2">
                <Timer className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Estimated time reduction</span>
              </div>
              <span className="text-blue-600 font-semibold">-15 minutes</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium">Workload balance improvement</span>
              </div>
              <span className="text-purple-600 font-semibold">Better</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks Detail */}
      <Card>
        <CardHeader>
          <CardTitle>Tasks to be Reassigned</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {selectedTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{task.id} - {task.merchant}</div>
                  <div className="text-sm text-muted-foreground">
                    {task.itemCount} items • {task.estimatedTime}m • {task.zone}
                  </div>
                </div>
                <Badge className={getPriorityColor(task.priority)}>
                  {task.priority}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {reassignmentReason && (
        <Card>
          <CardHeader>
            <CardTitle>Reassignment Reason</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{reassignmentReason}</p>
          </CardContent>
        </Card>
      )}

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => setCurrentStep('choose-assignee')}
          className="flex-1"
        >
          Back to Selection
        </Button>
        <Button
          className="flex-1 bg-gradient-to-r from-orange-600 to-red-600"
          onClick={handleReassignment}
        >
          <UserCheck className="w-4 h-4 mr-2" />
          Confirm Reassignment
        </Button>
      </div>
    </div>
  );

  const renderProcessing = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw className="w-8 h-8 text-orange-600 animate-spin" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Processing Reassignment</h3>
        <p className="text-muted-foreground">
          Updating assignments and notifying team members...
        </p>
      </div>

      <div className="space-y-2">
        <Progress value={processingProgress} className="w-full max-w-md mx-auto" />
        <div className="text-sm text-muted-foreground">{processingProgress}% complete</div>
      </div>
    </div>
  );

  const renderCompleted = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-green-900 mb-2">Reassignment Complete!</h3>
        <p className="text-muted-foreground">
          All selected tasks have been successfully reassigned.
        </p>
      </div>

      {reassignmentResults && (
        <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {reassignmentResults.tasksReassigned}
                </div>
                <div className="text-sm text-green-700">Tasks Reassigned</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  {reassignmentResults.estimatedTimeReduction}m
                </div>
                <div className="text-sm text-blue-700">Time Saved</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Team members have been notified of their new assignments via email and system notifications.
        </AlertDescription>
      </Alert>

      <Button
        className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
        onClick={onClose}
      >
        Close
      </Button>
    </div>
  );

  const getStepProgress = () => {
    const steps = ['select-tasks', 'choose-assignee', 'confirm-reassignment', 'processing', 'completed'];
    const currentIndex = steps.indexOf(currentStep);
    return ((currentIndex + 1) / steps.length) * 100;
  };

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="flex flex-col h-full w-full">
        {/* Header */}
        <div className="flex-shrink-0 p-4 border-b bg-gradient-to-r from-orange-50 to-red-50">
        <div className="flex items-center justify-between mb-3">
          <div className="min-w-0 flex-1 pr-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <UserCheck className="w-5 h-5 flex-shrink-0" />
              <span className="truncate">Reassign Tasks</span>
            </h2>
            <p className="text-sm text-muted-foreground truncate">
              {currentStep === 'select-tasks' && 'Select tasks that need reassignment'}
              {currentStep === 'choose-assignee' && 'Choose the best team member'}
              {currentStep === 'confirm-reassignment' && 'Review assignment details'}
              {currentStep === 'processing' && 'Processing reassignment'}
              {currentStep === 'completed' && 'Reassignment completed successfully'}
            </p>
          </div>

        </div>
        
        {/* Progress Bar */}
        {currentStep !== 'completed' && (
          <div className="space-y-2">
            <Progress value={getStepProgress()} className="h-2" />
            <div className="grid grid-cols-5 text-xs text-muted-foreground">
              <span className="text-center">Select</span>
              <span className="text-center">Assign</span>
              <span className="text-center">Confirm</span>
              <span className="text-center">Process</span>
              <span className="text-center">Complete</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <div className="h-full overflow-y-auto">
          <div className="p-4 pb-6">
            {currentStep === 'select-tasks' ? renderSelectTasks() :
             currentStep === 'choose-assignee' ? renderChooseAssignee() :
             currentStep === 'confirm-reassignment' ? renderConfirmReassignment() :
             currentStep === 'processing' ? renderProcessing() :
             currentStep === 'completed' ? renderCompleted() : null}
          </div>
        </div>
      </div>
      </div>
    </AsyncDataContainer>
  );
}
