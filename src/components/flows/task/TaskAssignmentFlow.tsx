import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Users, 
  User,
  Package,
  CheckCircle,
  X,
  Zap,
  BarChart3,
  TrendingUp,
  Activity,
  Award
} from "lucide-react";
import { UserRole } from "../../../App";
import { pendingOrders, staffMembers, assignmentStrategies } from "../constants/taskAssignmentData";
import { getAutoAssignments, getAvailableStaff, calculateWorkloadBalance } from "../utils/taskAssignmentUtils";
import { OrderSelectionCard } from "../components/OrderSelectionCard";
import { StaffSelectionCard } from "../components/StaffSelectionCard";

interface TaskAssignmentFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRole: UserRole;
}

export function TaskAssignmentFlow({ open, onOpenChange, currentRole }: TaskAssignmentFlowProps) {
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [assignmentMode, setAssignmentMode] = useState("manual");
  const [selectedStaff, setSelectedStaff] = useState<string[]>([]);
  const [assignmentStrategy, setAssignmentStrategy] = useState("efficiency");
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  const handleOrderSelection = (orderId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders(prev => [...prev, orderId]);
    } else {
      setSelectedOrders(prev => prev.filter(id => id !== orderId));
    }
  };

  const handleStaffSelection = (staffId: string, checked: boolean) => {
    if (checked) {
      setSelectedStaff(prev => [...prev, staffId]);
    } else {
      setSelectedStaff(prev => prev.filter(id => id !== staffId));
    }
  };

  const autoAssignments = getAutoAssignments();
  const availableStaff = getAvailableStaff();
  const workloadBalance = calculateWorkloadBalance();

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pending Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Pending Orders ({pendingOrders.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AsyncDataContainer
                  isLoading={isLoading}
                  error={null}
                >
                  <div className="space-y-3">
                    {pendingOrders.map((order) => (
                    <OrderSelectionCard
                      key={order.id}
                      order={order}
                      isSelected={selectedOrders.includes(order.id)}
                      onSelect={handleOrderSelection}
                    />
                  ))}
                  </div>
                </AsyncDataContainer>
              </CardContent>
            </Card>

            {/* Staff Members */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Available Staff ({availableStaff.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AsyncDataContainer
                  isLoading={isLoading}
                  error={null}
                >
                  <div className="space-y-3">
                    {staffMembers.map((staff) => (
                      <StaffSelectionCard
                        key={staff.id}
                        staff={staff}
                        isSelected={selectedStaff.includes(staff.id)}
                        onSelect={handleStaffSelection}
                      />
                    ))}
                  </div>
                </AsyncDataContainer>
              </CardContent>
            </Card>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {assignmentMode === "auto" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {autoAssignments.map((assignment, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{assignment.orderId}</span>
                            <span className="text-muted-foreground">→</span>
                            <span className="font-medium text-blue-600">
                              {staffMembers.find(s => s.id === assignment.staffId)?.name}
                            </span>
                          </div>
                          <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
                            {assignment.confidence}% match
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{assignment.reason}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Assignment Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{selectedOrders.length}</div>
                    <div className="text-sm text-blue-700">Orders Selected</div>
                  </div>
                  <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{selectedStaff.length}</div>
                    <div className="text-sm text-green-700">Staff Assigned</div>
                  </div>
                  <div className="p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{workloadBalance}%</div>
                    <div className="text-sm text-purple-700">Team Capacity</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Assignments Complete!</h3>
              <p className="text-muted-foreground">
                Successfully assigned {selectedOrders.length} orders to {selectedStaff.length} team members.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Assignment Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedOrders.slice(0, 3).map((orderId, index) => (
                    <div key={orderId} className="flex items-center justify-between p-2 bg-muted rounded">
                      <span className="font-medium">{orderId}</span>
                      <span className="text-green-600">✓ Assigned</span>
                    </div>
                  ))}
                  {selectedOrders.length > 3 && (
                    <div className="text-sm text-muted-foreground">
                      +{selectedOrders.length - 3} more assignments
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                <Award className="w-4 h-4 mr-2" />
                Start Tasks
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-[95vw] sm:max-w-4xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[90vw] max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Task Assignment</h2>
              <p className="text-sm text-muted-foreground">Assign orders to available team members</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Assignment Mode Selection */}


        {/* Progress Steps */}
        <div className="px-6 py-4 border-b bg-muted">
          <div className="flex items-center justify-between max-w-md mx-auto">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white' 
                    : 'bg-gray-200 text-muted-foreground'
                }`}>
                  {currentStep > step ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                {step < 3 && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-2">
            <p className="text-sm text-muted-foreground">
              {currentStep === 1 && "Select Orders & Staff"}
              {currentStep === 2 && "Review Assignments"}
              {currentStep === 3 && "Complete"}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              {renderStepContent()}
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        {currentStep < 3 && (
          <div className="border-t p-6">
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <div className="flex gap-2">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                    Previous
                  </Button>
                )}
                <Button 
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={currentStep === 1 && (selectedOrders.length === 0 || selectedStaff.length === 0)}
                  className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
                >
                  {currentStep === 1 ? "Review Assignments" : 
                   currentStep === 2 ? "Confirm & Assign" : "Complete"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
