import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { ScrollArea } from "../../ui/scroll-area";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  User, 
  Package, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  RefreshCw,
  ArrowRight,
  Calendar,
  MapPin,
  Target,
  Timer,
  Users,
  FileText,
  Zap
} from "lucide-react";
import { UserRole } from "../../../App";

interface AssignToMeFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  orderId?: string;
  orderData?: {
    orderNumber: string;
    merchant: string;
    items: number;
    priority: 'low' | 'low' | 'medium' | 'high';
    estimatedTime: string;
    value: number;
    dueDate: string;
    status: string;
  };
}

interface AssignmentData {
  estimatedCompletionTime: string;
  priority: 'low' | 'low' | 'medium' | 'high';
  notes: string;
  startImmediately: boolean;
}

const mockUserData = {
  name: "John Smith",
  role: "Senior Fulfillment Specialist",
  currentWorkload: 3,
  maxCapacity: 8,
  avgCompletionTime: "2.5 hours",
  completionRate: 94,
  activeOrders: [
    { id: "ORD-001", merchant: "TechStore", priority: "high", eta: "1.5h" },
    { id: "ORD-003", merchant: "RetailHub", priority: "medium", eta: "3h" },
    { id: "ORD-007", merchant: "QuickMart", priority: "low", eta: "4h" }
  ]
};

export function AssignToMeFlow({ onBack, onClose, currentRole, orderId, orderData }: AssignToMeFlowProps) {
  const [step, setStep] = useState<'confirm' | 'details' | 'processing' | 'success'>('confirm');
  const [assignmentData, setAssignmentData] = useState<AssignmentData>({
    estimatedCompletionTime: '2-3 hours',
    priority: orderData?.priority || 'medium',
    notes: '',
    startImmediately: true
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAssign = async () => {
    setIsProcessing(true);
    setStep('processing');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setStep('success');
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-transparent dark:bg-green-950/30 text-green-700 border-green-200 dark:border-green-800',
      medium: 'bg-transparent dark:bg-orange-950/30 text-orange-700 border-orange-200 dark:border-orange-800',
      high: 'bg-transparent dark:bg-red-950/30 text-red-700 border-red-200 dark:border-red-800'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const renderConfirmStep = () => (
    <div className="space-y-6">
      {/* Order Summary */}
      <div className="p-4 bg-muted rounded-lg border">
        <h3 className="font-semibold text-foreground mb-3">Order Assignment Confirmation</h3>
        
        {orderData && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">{orderData.orderNumber}</h4>
                <p className="text-sm text-muted-foreground">{orderData.merchant}</p>
              </div>
              <Badge variant="outline" className={getPriorityColor(orderData.priority)}>
                {orderData.priority} priority
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <span>{orderData.items} items</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Est. {orderData.estimatedTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Due {orderData.dueDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>${orderData.value.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Current Workload */}
      <Card>
        <CardHeader className="pb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Users className="h-4 w-4" />
            Your Current Workload
          </h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
              <div className="text-xl font-bold text-blue-600">{mockUserData.currentWorkload}</div>
              <div className="text-xs text-blue-600">Active Orders</div>
            </div>
            <div className="p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
              <div className="text-xl font-bold text-green-600">{mockUserData.completionRate}%</div>
              <div className="text-xs text-green-600">Completion Rate</div>
            </div>
            <div className="p-3 bg-transparent dark:bg-purple-950/20 rounded-lg">
              <div className="text-xl font-bold text-purple-600">{mockUserData.avgCompletionTime}</div>
              <div className="text-xs text-purple-600">Avg Time</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Capacity</span>
              <span className="font-medium">{mockUserData.currentWorkload} / {mockUserData.maxCapacity}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] h-2 rounded-full transition-all duration-300"
                style={{ width: `${(mockUserData.currentWorkload / mockUserData.maxCapacity) * 100}%` }}
              />
            </div>
          </div>

          {mockUserData.activeOrders.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">Current Orders:</h4>
              <div className="space-y-1">
                {mockUserData.activeOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between text-xs p-2 bg-muted rounded">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{order.id}</span>
                      <span className="text-muted-foreground">{order.merchant}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getPriorityColor(order.priority)}>
                        {order.priority}
                      </Badge>
                      <span className="text-muted-foreground">ETA: {order.eta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Impact Assessment */}
      <div className="p-4 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-3">
          <Target className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Assignment Impact</h4>
            <div className="text-sm text-blue-700 mt-1 space-y-1">
              <p>• Your workload will increase to {mockUserData.currentWorkload + 1} / {mockUserData.maxCapacity} orders</p>
              <p>• Estimated additional time: {orderData?.estimatedTime || '2-3 hours'}</p>
              <p>• This order will be prioritized based on {orderData?.priority || 'medium'} priority level</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Cancel
        </Button>
        <Button 
          onClick={() => setStep('details')} 
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          <User className="h-4 w-4 mr-2" />
          Assign to Me
        </Button>
      </div>
    </div>
  );

  const renderDetailsStep = () => (
    <div className="space-y-6">
      <div className="text-center pb-4 border-b">
        <h3 className="font-semibold text-foreground">Assignment Details</h3>
        <p className="text-sm text-muted-foreground mt-1">Configure assignment preferences</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Estimated Completion Time
          </label>
          <Select value={assignmentData.estimatedCompletionTime} onValueChange={(value) => 
            setAssignmentData(prev => ({ ...prev, estimatedCompletionTime: value }))
          }>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1-2 hours">1-2 hours</SelectItem>
              <SelectItem value="2-3 hours">2-3 hours</SelectItem>
              <SelectItem value="3-4 hours">3-4 hours</SelectItem>
              <SelectItem value="4+ hours">4+ hours</SelectItem>
              <SelectItem value="end-of-day">End of day</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Priority Override
          </label>
          <Select value={assignmentData.priority} onValueChange={(value: string) =>
            setAssignmentData(prev => ({ ...prev, priority: value as "low" | "medium" | "high" }))
          }>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low Priority</SelectItem>
              <SelectItem value="medium">Medium Priority</SelectItem>
              <SelectItem value="high">High Priority</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Assignment Notes (Optional)
          </label>
          <Textarea
            placeholder="Add any notes about this assignment..."
            value={assignmentData.notes}
            onChange={(e) => setAssignmentData(prev => ({ ...prev, notes: e.target.value }))}
            className="min-h-20"
          />
        </div>

        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <input
            type="checkbox"
            id="startImmediately"
            checked={assignmentData.startImmediately}
            onChange={(e) => setAssignmentData(prev => ({ ...prev, startImmediately: e.target.checked }))}
            className="rounded border-border"
          />
          <label htmlFor="startImmediately" className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Zap className="h-4 w-4 text-orange-500" />
            Start working on this order immediately
          </label>
        </div>

        {assignmentData.startImmediately && (
          <div className="p-3 bg-transparent dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
            <div className="flex items-start gap-2">
              <Timer className="h-4 w-4 text-orange-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-orange-900">Immediate Start</p>
                <p className="text-orange-700">This order will be moved to the top of your queue and any current work will be paused.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep('confirm')} className="flex-1">
          Back
        </Button>
        <Button 
          onClick={handleAssign}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          Confirm Assignment
        </Button>
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="space-y-6 text-center py-8">
      <div className="flex justify-center">
        <RefreshCw className="h-12 w-12 text-blue-600 animate-spin" />
      </div>
      <div>
        <h3 className="font-semibold text-foreground">Assigning Order</h3>
        <p className="text-sm text-muted-foreground mt-1">Processing your assignment request...</p>
      </div>
      <div className="space-y-2">
        <div className="text-xs text-muted-foreground">• Updating order status</div>
        <div className="text-xs text-muted-foreground">• Adjusting your workload</div>
        <div className="text-xs text-muted-foreground">• Sending notifications</div>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="space-y-6 text-center py-8">
      <div className="flex justify-center">
        <CheckCircle className="h-12 w-12 text-green-600" />
      </div>
      <div>
        <h3 className="font-semibold text-foreground">Assignment Successful!</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Order {orderData?.orderNumber} has been assigned to you
        </p>
      </div>

      <Card className="text-left">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Status:</span>
            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">Assigned to You</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Estimated Completion:</span>
            <span className="text-sm text-foreground">{assignmentData.estimatedCompletionTime}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Priority:</span>
            <Badge variant="outline" className={getPriorityColor(assignmentData.priority)}>
              {assignmentData.priority}
            </Badge>
          </div>
          {assignmentData.startImmediately && (
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Start Time:</span>
              <span className="text-sm text-green-600 font-medium">Immediate</span>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onClose} className="flex-1">
          Close
        </Button>
        <Button 
          onClick={onClose}
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          {assignmentData.startImmediately ? 'Start Working' : 'View My Queue'}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );

  return (
    <AsyncDataContainer isLoading={isLoading} error={null}>
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="p-4 border-b bg-card">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-transparent dark:bg-blue-950/30 rounded-lg">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Assign Order to Me</h2>
              <p className="text-sm text-muted-foreground">Take ownership of this order</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1">
          <div className="p-4">
            {step === 'confirm' && renderConfirmStep()}
            {step === 'details' && renderDetailsStep()}
            {step === 'processing' && renderProcessingStep()}
            {step === 'success' && renderSuccessStep()}
          </div>
        </ScrollArea>
      </div>
    </AsyncDataContainer>
  );
}
