import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { 
  ArrowRightLeft,
  ArrowLeft,
  User,
  Search,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Calendar,
  Send,
  Save,
  RefreshCw,
  ArrowRight,
  Star,
  History,
  UserCheck,
  Handshake,
  Clock,
  AlertCircle,
  Info
} from "lucide-react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { UserRole } from "../../../App";
import { HandoverChecklist } from "../components/HandoverChecklist";
import { 
  mockTechnicians, 
  reassignmentReasons, 
  defaultHandoverSteps, 
  mockReassignmentHistory,
  type HandoverStep,
  type Technician
} from "../constants/reassignmentData";
import {
  getAvailabilityColor,
  getAvailabilityIcon,
  getDeviceIcon,
  getWorkloadColor,
  validateReassignment,
  getRecommendedTechnician
} from "../utils/reassignmentUtils";

interface SelectedDevice {
  id: string;
  name: string;
  type: string;
  model: string;
  serial: string;
  location: string;
  currentTech: string;
  assignedTech?: string;
  status: string;
  health: string;
  lastSeen: string;
  uptime: string;
  issues: number;
  assignedAt: string;
}

interface ReassignDeviceFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedDevice?: SelectedDevice;
}

export function ReassignDeviceFlow({ onBack, onClose, currentRole, selectedDevice }: ReassignDeviceFlowProps) {
  const [activeTab, setActiveTab] = useState("details");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFromTech, setSelectedFromTech] = useState(selectedDevice?.assignedTech || "");
  const [selectedToTech, setSelectedToTech] = useState("");
  const [reassignmentReason, setReassignmentReason] = useState("");
  const [urgency, setUrgency] = useState("normal");
  const [handoverDate, setHandoverDate] = useState("immediate");
  const [notes, setNotes] = useState("");
  const [notifyStakeholders, setNotifyStakeholders] = useState(true);
  const [handoverSteps, setHandoverSteps] = useState<HandoverStep[]>(defaultHandoverSteps);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const mockDevice = selectedDevice || {
    id: "DEV-003",
    name: "Barcode Scanner C",
    type: "scanner",
    model: "Zebra DS2208",
    serial: "DS22-2024-003",
    location: "Zone C",
    currentTech: "Mike Chen",
    status: "offline",
    health: "error",
    lastSeen: "2 hours ago",
    uptime: "0 days",
    issues: 2,
    assignedAt: "2 weeks ago"
  };

  const filteredTechnicians = mockTechnicians.filter(tech =>
    tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tech.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const recommendedTech = getRecommendedTechnician(mockTechnicians, mockDevice.type, mockDevice.location);
  const DeviceIcon = getDeviceIcon(mockDevice.type);

  const handleStepToggle = (stepId: string) => {
    setHandoverSteps(prev => prev.map(step => 
      step.id === stepId ? { ...step, completed: !step.completed } : step
    ));
  };

  const submitReassignment = async () => {
    const validation = validateReassignment(selectedFromTech, selectedToTech, reassignmentReason);
    if (!validation.isValid) {
      alert(validation.errors.join('\n'));
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <ArrowRightLeft className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Reassign Device</h1>
                <p className="text-sm text-muted-foreground">Transfer device responsibility between technicians</p>
              </div>
            </div>
          </div>
          <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
            {mockDevice.name}
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-shrink-0 border-b bg-card px-6">
            <TabsList className="grid w-full max-w-lg grid-cols-4 mx-0">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="technicians">Technicians</TabsTrigger>
              <TabsTrigger value="handover">Handover</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="details" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-6">
                  {/* Device Info */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <DeviceIcon className="w-4 h-4" />
                        Device Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Device Name</Label>
                        <div className="mt-1 text-sm text-foreground">{mockDevice.name}</div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Model</Label>
                        <div className="mt-1 text-sm text-foreground">{mockDevice.model}</div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Location</Label>
                        <div className="mt-1 text-sm text-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {mockDevice.location}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Current Technician</Label>
                        <div className="mt-1 text-sm text-foreground">{mockDevice.currentTech}</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Reassignment Form */}
                  <Card className="border border-border/60 shadow-sm">
                    <CardHeader>
                      <CardTitle>Reassignment Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="reason">Reason for Reassignment</Label>
                          <Select value={reassignmentReason} onValueChange={setReassignmentReason}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select reason..." />
                            </SelectTrigger>
                            <SelectContent>
                              {reassignmentReasons.map((reason) => (
                                <SelectItem key={reason.id} value={reason.id}>
                                  {reason.label}
                                  {reason.requiresApproval && (
                                    <Badge className="ml-2 bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 text-xs">
                                      Requires Approval
                                    </Badge>
                                  )}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="urgency">Urgency Level</Label>
                          <Select value={urgency} onValueChange={setUrgency}>
                            <SelectTrigger className="mt-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low Priority</SelectItem>
                              <SelectItem value="normal">Normal Priority</SelectItem>
                              <SelectItem value="high">High Priority</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="handover-date">Handover Schedule</Label>
                        <RadioGroup value={handoverDate} onValueChange={setHandoverDate} className="mt-2">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="immediate" id="immediate" />
                            <Label htmlFor="immediate">Immediate handover</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="scheduled" id="scheduled" />
                            <Label htmlFor="scheduled">Schedule for later</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="next-shift" id="next-shift" />
                            <Label htmlFor="next-shift">Next shift change</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div>
                        <Label htmlFor="notes">Additional Notes</Label>
                        <Textarea
                          id="notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Any additional information or special instructions..."
                          className="mt-1"
                          rows={3}
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={notifyStakeholders}
                          onCheckedChange={setNotifyStakeholders}
                        />
                        <Label>Notify all stakeholders (managers, technicians, merchant)</Label>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recommended Technician */}
                  {recommendedTech && (
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Recommended:</strong> {recommendedTech.name} - Available in {recommendedTech.location} with {recommendedTech.workload}% workload.
                        <Button
                          variant="outline"
                          size="sm"
                          className="ml-2"
                          onClick={() => setSelectedToTech(recommendedTech.id)}
                        >
                          Select
                        </Button>
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="technicians" className="h-full m-0">
              <div className="h-full flex flex-col">
                <div className="flex-shrink-0 border-b bg-card p-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search technicians..."
                      className="pl-10 w-64"
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <AsyncDataContainer
                      isLoading={isLoading}
                    >
                      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {filteredTechnicians.map((tech: any) => {
                        const AvailabilityIcon = getAvailabilityIcon(tech.availability);
                        const availabilityColor = getAvailabilityColor(tech.availability);
                        const workloadColor = getWorkloadColor(tech.workload);
                        const isSelected = selectedToTech === tech.id;
                        
                        return (
                          <Card 
                            key={tech.id}
                            className={`cursor-pointer transition-all border-2 ${
                              isSelected ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' : 'border-border hover:border-border'
                            }`}
                            onClick={() => setSelectedToTech(tech.id)}
                          >
                            <CardContent className="p-4">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                                      <User className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <div className="font-medium text-foreground">{tech.name}</div>
                                      <div className="text-sm text-muted-foreground">{tech.role}</div>
                                    </div>
                                  </div>
                                  <Badge className={`bg-${availabilityColor}-100 text-${availabilityColor}-800 text-xs`}>
                                    <AvailabilityIcon className="w-3 h-3 mr-1" />
                                    {tech.availability}
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <div className="text-muted-foreground">Location</div>
                                    <div className="font-medium">{tech.location}</div>
                                  </div>
                                  <div>
                                    <div className="text-muted-foreground">Devices</div>
                                    <div className="font-medium">{tech.currentDevices}/{tech.maxDevices}</div>
                                  </div>
                                </div>
                                
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Workload</span>
                                    <span className="font-medium">{tech.workload}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full bg-${workloadColor}-500`}
                                      style={{ width: `${tech.workload}%` }}
                                    ></div>
                                  </div>
                                </div>
                                
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1">
                                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                    <span className="text-sm">{tech.performance.rating}</span>
                                  </div>
                                  <div className="text-xs text-muted-foreground">{tech.lastActive}</div>
                                </div>
                                
                                {isSelected && (
                                  <div className="pt-2 border-t border-blue-200 dark:border-blue-800">
                                    <CheckCircle className="w-4 h-4 text-blue-600" />
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        );
                        })}
                      </div>
                    </AsyncDataContainer>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="handover" className="h-full m-0">
              <div className="p-6">
                <HandoverChecklist
                  steps={handoverSteps}
                  onStepToggle={handleStepToggle}
                  currentTech={selectedFromTech || mockDevice.currentTech}
                  newTech={selectedToTech ? mockTechnicians.find(t => t.id === selectedToTech)?.name || "New Technician" : "Select Technician"}
                />
              </div>
            </TabsContent>

            <TabsContent value="history" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <History className="w-4 h-4" />
                    <h3 className="font-medium text-foreground">Recent Reassignments</h3>
                  </div>
                  
                  {mockReassignmentHistory.map((reassignment) => (
                    <Card key={reassignment.id} className="border border-border/60 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-foreground">{reassignment.deviceName}</div>
                            <div className="text-sm text-muted-foreground">
                              {reassignment.fromTech} → {reassignment.toTech}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {reassignment.reason} • {reassignment.requestedAt}
                            </div>
                          </div>
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                            {reassignment.status}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button 
            className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
            onClick={submitReassignment}
            disabled={!selectedToTech || !reassignmentReason || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Submit Reassignment
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
