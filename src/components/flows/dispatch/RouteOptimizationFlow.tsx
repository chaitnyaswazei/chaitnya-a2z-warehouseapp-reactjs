import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Target, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  MapPin, 
  Route,
  Truck,
  Package,
  TrendingUp,
  ArrowRight,
  X,
  RotateCcw,
  Download
} from "lucide-react";
import { UserRole } from "../../../App";
import { toast } from "sonner";

interface RouteOptimizationFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface OptimizationStep {
  id: string;
  title: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  duration?: number;
}

interface OptimizedRoute {
  id: string;
  name: string;
  originalDistance: string;
  optimizedDistance: string;
  timeSaved: string;
  costSaved: string;
  efficiency: number;
  driverAssignment: string;
  orders: string[];
  changes: string[];
}

export function RouteOptimizationFlow({ onBack, onClose, currentRole }: RouteOptimizationFlowProps) {
  const [currentStep, setCurrentStep] = useState<'analysis' | 'processing' | 'results' | 'confirmation'>('analysis');
  const [processingProgress, setProcessingProgress] = useState(0);
  const [optimizationSteps, setOptimizationSteps] = useState<OptimizationStep[]>([
    { id: 'analysis', title: 'Analyzing current routes', status: 'pending', duration: 2000 },
    { id: 'traffic', title: 'Checking traffic patterns', status: 'pending', duration: 1500 },
    { id: 'constraints', title: 'Applying constraints & preferences', status: 'pending', duration: 1000 },
    { id: 'calculation', title: 'Calculating optimal routes', status: 'pending', duration: 3000 },
    { id: 'validation', title: 'Validating optimization results', status: 'pending', duration: 1000 }
  ]);
  const [optimizedRoutes, setOptimizedRoutes] = useState<OptimizedRoute[]>([]);
  const [totalSavings, setTotalSavings] = useState({
    time: '0 hours',
    distance: '0 km',
    cost: '$0',
    efficiency: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const mockOptimizedRoutes: OptimizedRoute[] = [
    {
      id: 'RT-001',
      name: 'Downtown District (Optimized)',
      originalDistance: '32.5 km',
      optimizedDistance: '28.2 km',
      timeSaved: '45 minutes',
      costSaved: '$18.50',
      efficiency: 94,
      driverAssignment: 'Mike Johnson',
      orders: ['ORD-104', 'ORD-107', 'ORD-112'],
      changes: ['Reordered stops for efficiency', 'Avoided high-traffic areas']
    },
    {
      id: 'RT-002',
      name: 'Business Complex (Optimized)',
      originalDistance: '28.1 km',
      optimizedDistance: '26.8 km',
      timeSaved: '20 minutes',
      costSaved: '$12.30',
      efficiency: 92,
      driverAssignment: 'David Chen',
      orders: ['ORD-108', 'ORD-110'],
      changes: ['Combined with nearby deliveries', 'Optimized route sequence']
    },
    {
      id: 'RT-003',
      name: 'Residential Area (Optimized)',
      originalDistance: '45.2 km',
      optimizedDistance: '38.7 km',
      timeSaved: '1.2 hours',
      costSaved: '$24.80',
      efficiency: 89,
      driverAssignment: 'Sarah Wilson',
      orders: ['ORD-105', 'ORD-109', 'ORD-111', 'ORD-113'],
      changes: ['Split into two sub-routes', 'Balanced driver workload']
    }
  ];

  const startOptimization = () => {
    setCurrentStep('processing');
    processOptimizationSteps();
  };

  const processOptimizationSteps = async () => {
    let totalDuration = 0;
    const totalTime = optimizationSteps.reduce((sum, step) => sum + (step.duration || 0), 0);

    for (let i = 0; i < optimizationSteps.length; i++) {
      // Update current step to processing
      setOptimizationSteps(prev => prev.map((step, index) => 
        index === i ? { ...step, status: 'processing' } : step
      ));

      // Simulate progress
      const stepDuration = optimizationSteps[i].duration || 1000;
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
      setOptimizationSteps(prev => prev.map((step, index) => 
        index === i ? { ...step, status: 'completed' } : step
      ));
    }

    // Show results
    setTimeout(() => {
      setOptimizedRoutes(mockOptimizedRoutes);
      setTotalSavings({
        time: '2.25 hours',
        distance: '12.8 km',
        cost: '$55.60',
        efficiency: 92
      });
      setCurrentStep('results');
      toast.success('Route optimization completed!', {
        description: 'Review the optimized routes and apply changes.'
      });
    }, 500);
  };

  const applyOptimization = () => {
    setCurrentStep('confirmation');
    setTimeout(() => {
      toast.success('Routes optimized successfully!', {
        description: 'All routes have been updated with optimized assignments.'
      });
      // Simulate going back to main dispatch page
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1000);
  };

  const rejectOptimization = () => {
    toast.info('Optimization cancelled', {
      description: 'Returning to original route assignments.'
    });
    onBack();
  };

  const renderAnalysis = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Route Optimization Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Alert>
              <AlertCircle className="w-4 h-4" />
              <AlertDescription>
                The system will analyze your current routes and suggest optimizations based on distance, traffic patterns, driver capacity, and delivery priorities.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">3</div>
                <div className="text-sm text-muted-foreground">Active Routes</div>
              </div>
              <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">9</div>
                <div className="text-sm text-muted-foreground">Total Orders</div>
              </div>
              <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">105.8</div>
                <div className="text-sm text-muted-foreground">Total Distance (km)</div>
              </div>
              <div className="text-center p-4 bg-transparent dark:bg-orange-950/20 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">13.5</div>
                <div className="text-sm text-muted-foreground">Est. Duration (hrs)</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Optimization Factors</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Minimize total distance</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Balance driver workloads</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Consider traffic patterns</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Respect delivery priorities</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Match driver specializations</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Optimize fuel efficiency</span>
                </div>
              </div>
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
            <Target className="w-5 h-5 animate-spin" />
            Optimizing Routes...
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
                Analyzing routes and calculating optimal assignments...
              </p>
            </div>

            <div className="space-y-3">
              {optimizationSteps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    step.status === 'completed' ? 'bg-transparent dark:bg-green-950/30' :
                    step.status === 'processing' ? 'bg-transparent dark:bg-blue-950/30' :
                    'bg-muted'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : step.status === 'processing' ? (
                      <Clock className="w-4 h-4 text-blue-600 animate-spin" />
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
            Optimization Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-2xl font-bold text-green-600">{totalSavings.time}</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="text-2xl font-bold text-blue-600">{totalSavings.distance}</div>
              <div className="text-sm text-muted-foreground">Distance Saved</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="text-2xl font-bold text-purple-600">{totalSavings.cost}</div>
              <div className="text-sm text-muted-foreground">Cost Saved</div>
            </div>
            <div className="text-center p-4 bg-transparent dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <div className="text-2xl font-bold text-orange-600">{totalSavings.efficiency}%</div>
              <div className="text-sm text-muted-foreground">Avg Efficiency</div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Optimized Routes</h4>
            {optimizedRoutes.map((route, index) => (
              <Card key={route.id} className="border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-transparent dark:bg-green-950/30 rounded-lg flex items-center justify-center">
                        <Route className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h5 className="font-medium text-foreground">{route.name}</h5>
                        <p className="text-sm text-muted-foreground">Assigned to {route.driverAssignment}</p>
                      </div>
                    </div>
                    <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
                      {route.efficiency}% efficiency
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                    <div className="text-center">
                      <div className="text-sm font-medium text-foreground">{route.originalDistance}</div>
                      <div className="text-xs text-muted-foreground">Original</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-green-600">{route.optimizedDistance}</div>
                      <div className="text-xs text-muted-foreground">Optimized</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-green-600">{route.timeSaved}</div>
                      <div className="text-xs text-muted-foreground">Time Saved</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-green-600">{route.costSaved}</div>
                      <div className="text-xs text-muted-foreground">Cost Saved</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Package className="w-4 h-4 text-muted-foreground" />
                      <span>Orders: {route.orders.join(', ')}</span>
                    </div>
                    <div className="space-y-1">
                      {route.changes.map((change, changeIndex) => (
                        <div key={changeIndex} className="flex items-center gap-2 text-sm">
                          <ArrowRight className="w-3 h-3 text-green-500" />
                          <span className="text-muted-foreground">{change}</span>
                        </div>
                      ))}
                    </div>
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
            Routes Successfully Optimized!
          </h3>
          <p className="text-muted-foreground mb-6">
            Your delivery routes have been updated with the optimized assignments. 
            Drivers will be notified of their new routes automatically.
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">{totalSavings.time}</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">{totalSavings.distance}</div>
              <div className="text-sm text-muted-foreground">Distance Saved</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">{totalSavings.cost}</div>
              <div className="text-sm text-muted-foreground">Cost Saved</div>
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
              Continue to Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {currentStep === 'analysis' && 'Route Optimization Analysis'}
                {currentStep === 'processing' && 'Processing Optimization'}
                {currentStep === 'results' && 'Optimization Results'}
                {currentStep === 'confirmation' && 'Optimization Complete'}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {currentStep === 'analysis' && 'Review factors and start optimization process'}
                {currentStep === 'processing' && 'Calculating optimal route assignments'}
                {currentStep === 'results' && 'Review and apply optimized routes'}
                {currentStep === 'confirmation' && 'Routes have been successfully updated'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <AsyncDataContainer isLoading={isLoading}>
        {currentStep === 'analysis' && renderAnalysis()}
        {currentStep === 'processing' && renderProcessing()}
        {currentStep === 'results' && renderResults()}
        {currentStep === 'confirmation' && renderConfirmation()}
        </AsyncDataContainer>
      </div>

      {/* Footer Actions */}
      <div className="flex-shrink-0 border-t bg-card px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            {currentStep === 'analysis' && '3 routes • 9 orders • 3 drivers available'}
            {currentStep === 'processing' && 'Optimization in progress...'}
            {currentStep === 'results' && 'Review changes before applying'}
            {currentStep === 'confirmation' && 'Optimization completed successfully'}
          </div>
          <div className="flex gap-3">
            {currentStep === 'analysis' && (
              <>
                <Button variant="outline" onClick={onBack}>
                  Cancel
                </Button>
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600"
                  onClick={startOptimization}
                >
                  <Target className="w-4 h-4 mr-2" />
                  Start Optimization
                </Button>
              </>
            )}
            {currentStep === 'processing' && (
              <Button variant="outline" disabled>
                <Clock className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </Button>
            )}
            {currentStep === 'results' && (
              <>
                <Button variant="outline" onClick={rejectOptimization}>
                  <X className="w-4 h-4 mr-2" />
                  Reject Changes
                </Button>
                <Button 
                  className="bg-gradient-to-r from-green-600 to-green-700"
                  onClick={applyOptimization}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Apply Optimization
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
