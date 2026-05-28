import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  UserCheck,
  Route,
  User,
  Truck,
  Clock,
  MapPin,
  Package,
  AlertCircle,
  CheckCircle,
  Target,
  TrendingUp,
  ArrowRight,
  RotateCcw,
  X,
  Zap,
  Brain,
  Activity,
  Star,
  AlertTriangle,
  Download
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface AutoAssignAllRoutesFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface AssignmentStep {
  id: string;
  title: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  duration?: number;
}

interface RouteAssignment {
  id: string;
  name: string;
  originalStatus: string;
  assignedDriver: string;
  driverId: string;
  estimatedDuration: string;
  totalDistance: string;
  packages: number;
  efficiency: number;
  reasons: string[];
  confidence: number;
}

export function AutoAssignAllRoutesFlow({ onBack, onClose, currentRole }: AutoAssignAllRoutesFlowProps) {
  const [currentStep, setCurrentStep] = useState<'analysis' | 'processing' | 'results' | 'confirmation'>('analysis');
  const [processingProgress, setProcessingProgress] = useState(0);
  const [assignmentSteps, setAssignmentSteps] = useState<AssignmentStep[]>([
    { id: 'analyze', title: 'Analyzing unassigned routes', status: 'pending', duration: 1500 },
    { id: 'drivers', title: 'Evaluating available drivers', status: 'pending', duration: 1000 },
    { id: 'optimize', title: 'Optimizing assignments', status: 'pending', duration: 2500 },
    { id: 'validate', title: 'Validating constraints', status: 'pending', duration: 800 },
    { id: 'finalize', title: 'Finalizing assignments', status: 'pending', duration: 700 }
  ]);
  const [assignments, setAssignments] = useState<RouteAssignment[]>([]);
  const [statistics, setStatistics] = useState({
    totalRoutes: 0,
    assignedRoutes: 0,
    averageEfficiency: 0,
    totalTimeSaved: '0 hours',
    driversUtilized: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const mockAssignments: RouteAssignment[] = [
    {
      id: 'RT-001',
      name: 'Downtown District',
      originalStatus: 'unassigned',
      assignedDriver: 'Mike Johnson',
      driverId: 'DRV-001',
      estimatedDuration: '4.5 hours',
      totalDistance: '32.5 km',
      packages: 8,
      efficiency: 94,
      confidence: 96,
      reasons: ['Best efficiency match', 'Experience with fragile items', 'Optimal route proximity']
    },
    {
      id: 'RT-003',
      name: 'Residential Area',
      originalStatus: 'unassigned',
      assignedDriver: 'David Chen',
      driverId: 'DRV-003',
      estimatedDuration: '5.8 hours',
      totalDistance: '45.2 km',
      packages: 12,
      efficiency: 89,
      confidence: 92,
      reasons: ['Residential specialization', 'Available capacity', 'Geographic optimization']
    },
    {
      id: 'RT-004',
      name: 'Express Delivery',
      originalStatus: 'unassigned',
      assignedDriver: 'Mike Johnson',
      driverId: 'DRV-001',
      estimatedDuration: '2.2 hours',
      totalDistance: '18.7 km',
      packages: 3,
      efficiency: 97,
      confidence: 98,
      reasons: ['Express specialization', 'High performance rating', 'Time slot availability']
    }
  ];

  const startAssignment = () => {
    setCurrentStep('processing');
    processAssignmentSteps();
  };

  const processAssignmentSteps = async () => {
    let totalDuration = 0;
    const totalTime = assignmentSteps.reduce((sum, step) => sum + (step.duration || 0), 0);

    for (let i = 0; i < assignmentSteps.length; i++) {
      // Update current step to processing
      setAssignmentSteps(prev => prev.map((step, index) => 
        index === i ? { ...step, status: 'processing' } : step
      ));

      // Simulate progress
      const stepDuration = assignmentSteps[i].duration || 1000;
      const progressIncrement = (stepDuration / totalTime) * 100;
      
      await new Promise(resolve => {
        let stepProgress = 0;
        const interval = setInterval(() => {
          stepProgress += 2;
          totalDuration += (stepDuration / 50);
          setProcessingProgress(Math.min((totalDuration / totalTime) * 100, 100));
          
          if (stepProgress >= 100) {
            clearInterval(interval);
            resolve(undefined);
          }
        }, stepDuration / 50);
      });

      // Mark step as completed
      setAssignmentSteps(prev => prev.map((step, index) => 
        index === i ? { ...step, status: 'completed' } : step
      ));
    }

    // Show results
    setTimeout(() => {
      setAssignments(mockAssignments);
      setStatistics({
        totalRoutes: 3,
        assignedRoutes: 3,
        averageEfficiency: 93,
        totalTimeSaved: '2.1 hours',
        driversUtilized: 2
      });
      setCurrentStep('results');
      toast.success('Auto-assignment completed!', {
        description: `Successfully assigned ${mockAssignments.length} routes to drivers.`
      });
    }, 500);
  };

  const confirmAssignments = () => {
    setCurrentStep('confirmation');
    setTimeout(() => {
      toast.success('Routes assigned successfully!', {
        description: 'All drivers have been notified of their new assignments.'
      });
      // Simulate going back to main routes page
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1000);
  };

  const rejectAssignments = () => {
    toast.info('Auto-assignment cancelled', {
      description: 'No routes were assigned. Returning to manual assignment.'
    });
    onBack();
  };

  const renderAnalysis = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Auto-Assignment Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Alert>
              <Zap className="w-4 h-4" />
              <AlertDescription>
                The system will automatically assign all unassigned routes to the most suitable available drivers based on efficiency, specialization, and workload balance.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">3</div>
                <div className="text-sm text-muted-foreground">Unassigned Routes</div>
              </div>
              <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">2</div>
                <div className="text-sm text-muted-foreground">Available Drivers</div>
              </div>
              <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">23</div>
                <div className="text-sm text-muted-foreground">Total Packages</div>
              </div>
              <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">96.5</div>
                <div className="text-sm text-muted-foreground">Total Distance (km)</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Assignment Criteria</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Driver specializations</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Current workload balance</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Geographic optimization</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Performance ratings</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Vehicle capacity</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Time availability</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-800 dark:text-blue-400">Expected Benefits</span>
              </div>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Optimal driver-route matching based on skills and location</li>
                <li>• Balanced workload distribution across available drivers</li>
                <li>• Reduced total travel time and increased efficiency</li>
                <li>• Automatic compliance with driver specialization requirements</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderProcessing = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 animate-pulse" />
            Processing Auto-Assignment...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {Math.round(processingProgress)}%
              </div>
              <Progress value={processingProgress} className="h-3 mb-4" />
              <p className="text-sm text-muted-foreground">
                Analyzing routes and matching optimal driver assignments...
              </p>
            </div>

            <div className="space-y-3">
              {assignmentSteps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    step.status === 'completed' ? 'bg-transparent dark:bg-green-950/30' :
                    step.status === 'processing' ? 'bg-transparent dark:bg-blue-950/30' :
                    'bg-muted'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : step.status === 'processing' ? (
                      <Activity className="w-4 h-4 text-blue-600 animate-spin" />
                    ) : (
                      <div className="w-2 h-2 bg-gray-400 rounded-full" />
                    )}
                  </div>
                  <span className={`text-sm ${
                    step.status === 'completed' ? 'text-green-600' :
                    step.status === 'processing' ? 'text-blue-600' :
                    'text-muted-foreground'
                  }`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderResults = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Assignment Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-2xl font-bold text-green-600">{statistics.assignedRoutes}</div>
              <div className="text-sm text-muted-foreground">Routes Assigned</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="text-2xl font-bold text-blue-600">{statistics.driversUtilized}</div>
              <div className="text-sm text-muted-foreground">Drivers Utilized</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="text-2xl font-bold text-purple-600">{statistics.averageEfficiency}%</div>
              <div className="text-sm text-muted-foreground">Avg Efficiency</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <div className="text-2xl font-bold text-orange-600">{statistics.totalTimeSaved}</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-cyan-950/20 rounded-lg border border-cyan-200">
              <div className="text-2xl font-bold text-cyan-600">100%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Proposed Assignments</h4>
            {assignments.map((assignment, index) => (
              <Card key={assignment.id} className="border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                        <Route className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h5 className="font-medium text-foreground">{assignment.name}</h5>
                        <p className="text-sm text-muted-foreground">
                          Assigned to <span className="font-medium">{assignment.assignedDriver}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                        <Star className="w-3 h-3 mr-1" />
                        {assignment.confidence}% confidence
                      </Badge>
                      <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                        {assignment.efficiency}% efficiency
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                    <div className="text-center">
                      <div className="text-sm font-medium text-foreground">{assignment.packages}</div>
                      <div className="text-xs text-muted-foreground">Packages</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-foreground">{assignment.totalDistance}</div>
                      <div className="text-xs text-muted-foreground">Distance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-foreground">{assignment.estimatedDuration}</div>
                      <div className="text-xs text-muted-foreground">Duration</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-green-600">{assignment.efficiency}%</div>
                      <div className="text-xs text-muted-foreground">Efficiency</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-medium text-muted-foreground">Assignment Reasons:</div>
                    {assignment.reasons.map((reason, reasonIndex) => (
                      <div key={reasonIndex} className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-3 h-3 text-green-500" />
                        <span className="text-muted-foreground">{reason}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderConfirmation = () => (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Routes Assigned Successfully!
          </h3>
          <p className="text-muted-foreground mb-6">
            All {statistics.assignedRoutes} unassigned routes have been optimally assigned to {statistics.driversUtilized} drivers. 
            Drivers will be automatically notified of their new assignments.
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">{statistics.assignedRoutes}</div>
              <div className="text-sm text-muted-foreground">Routes Assigned</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">{statistics.averageEfficiency}%</div>
              <div className="text-sm text-muted-foreground">Avg Efficiency</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">{statistics.totalTimeSaved}</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={onClose}>
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-indigo-600"
              onClick={onClose}
            >
              View Updated Routes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="flex flex-col h-full bg-card">
        {/* Fixed Header */}
        <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {currentStep === 'analysis' && 'Auto-Assignment Analysis'}
                {currentStep === 'processing' && 'Processing Auto-Assignment'}
                {currentStep === 'results' && 'Assignment Results'}
                {currentStep === 'confirmation' && 'Assignment Complete'}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {currentStep === 'analysis' && 'Review and initiate automatic route assignment'}
                {currentStep === 'processing' && 'Optimizing driver-route assignments'}
                {currentStep === 'results' && 'Review proposed assignments before confirming'}
                {currentStep === 'confirmation' && 'All routes have been successfully assigned'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {currentStep === 'analysis' && renderAnalysis()}
        {currentStep === 'processing' && renderProcessing()}
        {currentStep === 'results' && renderResults()}
        {currentStep === 'confirmation' && renderConfirmation()}
      </div>

      {/* Footer Actions */}
      <div className="flex-shrink-0 border-t bg-card px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            {currentStep === 'analysis' && '3 unassigned routes • 2 available drivers'}
            {currentStep === 'processing' && 'Auto-assignment in progress...'}
            {currentStep === 'results' && `${statistics.assignedRoutes} routes ready for assignment`}
            {currentStep === 'confirmation' && 'Assignment completed successfully'}
          </div>
          <div className="flex gap-3">
            {currentStep === 'analysis' && (
              <>
                <Button variant="outline" onClick={onBack}>
                  Cancel
                </Button>
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600"
                  onClick={startAssignment}
                >
                  <UserCheck className="w-4 h-4 mr-2" />
                  Start Auto-Assignment
                </Button>
              </>
            )}
            {currentStep === 'processing' && (
              <Button variant="outline" disabled>
                <Activity className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </Button>
            )}
            {currentStep === 'results' && (
              <>
                <Button variant="outline" onClick={rejectAssignments}>
                  <X className="w-4 h-4 mr-2" />
                  Reject Assignments
                </Button>
                <Button 
                  className="bg-gradient-to-r from-green-600 to-green-700"
                  onClick={confirmAssignments}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Confirm Assignments
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
      </div>
    </AsyncDataContainer>
  );
}
