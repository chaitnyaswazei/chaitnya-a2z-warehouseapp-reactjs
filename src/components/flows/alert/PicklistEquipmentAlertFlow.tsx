import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  Zap, 
  Battery, 
  Wifi, 
  ThermometerSun, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Wrench, 
  Phone,
  MessageSquare,
  RefreshCw,
  Shield,
  Camera
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Progress } from "../../ui/progress";
import { UserRole } from "../../../App";

interface Picklist {
  id: string;
  orderNumber: string;
  items: number;
  priority: string;
  zone: string;
  assignedTo?: string;
  status: string;
  [key: string]: unknown;
}

interface PicklistEquipmentAlertFlowProps {
  onClose: () => void;
  currentRole: UserRole;
  selectedPicklist: Picklist | null;
  equipmentType: string;
  alertSeverity: 'critical' | 'high' | 'medium' | 'low';
}

export function PicklistEquipmentAlertFlow({
  onClose,
  currentRole,
  selectedPicklist,
  equipmentType,
  alertSeverity
}: PicklistEquipmentAlertFlowProps) {
  const [activeStep, setActiveStep] = useState<'diagnosis' | 'action' | 'resolution'>('diagnosis');
  const [selectedAction, setSelectedAction] = useState("");
  const [notes, setNotes] = useState("");
  const [replacementRequested, setReplacementRequested] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const equipmentData = {
    scanner: {
      icon: Zap,
      name: "Handheld Scanner",
      id: "SC-001",
      battery: 8,
      status: "Critical",
      issues: ["Battery critically low", "Charging port loose", "Screen flickering"]
    },
    cart: {
      icon: Battery,
      name: "Picking Cart",
      id: "CT-045",
      battery: 78,
      status: "Good",
      issues: ["Wheel alignment", "Display brightness"]
    },
    tablet: {
      icon: Wifi,
      name: "Tablet Device",
      id: "TB-023",
      battery: 45,
      status: "Warning",
      issues: ["Slow connectivity", "Touch response delay"]
    }
  };

  const currentEquipment = equipmentData[equipmentType as keyof typeof equipmentData] || equipmentData.scanner;

  const handleAction = async () => {
    setIsProcessing(true);
    
    // Simulate action processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (selectedAction === 'replace') {
      setReplacementRequested(true);
      setActiveStep('resolution');
    } else if (selectedAction === 'troubleshoot') {
      setActiveStep('resolution');
    } else if (selectedAction === 'contact') {
      // Handle contact action
      setActiveStep('resolution');
    }
    
    setIsProcessing(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-transparent dark:bg-red-950/20 text-red-900 border-red-200 dark:border-red-800';
      case 'high': return 'bg-transparent dark:bg-orange-950/20 text-orange-900 border-orange-200 dark:border-orange-800';
      case 'medium': return 'bg-transparent dark:bg-yellow-950/20 text-yellow-900 border-yellow-200 dark:border-yellow-800';
      case 'low': return 'bg-transparent dark:bg-blue-950/20 text-blue-900 border-blue-200 dark:border-blue-800';
      default: return 'bg-muted text-foreground border-border';
    }
  };

  const renderDiagnosis = () => (
    <div className="space-y-6">
      {/* Equipment Status */}
      <Card className={`border-2 ${getSeverityColor(alertSeverity)}`}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-transparent dark:bg-red-950/30 rounded-lg flex items-center justify-center">
                <currentEquipment.icon className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <CardTitle className="text-lg">{currentEquipment.name}</CardTitle>
                <p className="text-sm text-muted-foreground">ID: {currentEquipment.id}</p>
              </div>
            </div>
            <Badge className={`${getSeverityColor(alertSeverity)} border`}>
              <AlertTriangle className="w-3 h-3 mr-1" />
              {alertSeverity.toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Battery Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Battery Level</span>
              <span className="text-sm font-medium">{currentEquipment.battery}%</span>
            </div>
            <Progress 
              value={currentEquipment.battery} 
              className={`h-2 ${currentEquipment.battery < 20 ? '[&>*]:bg-transparent dark:bg-red-950/200' : 
                               currentEquipment.battery < 50 ? '[&>*]:bg-transparent dark:bg-yellow-950/200' : '[&>*]:bg-transparent dark:bg-green-950/200'}`}
            />
          </div>

          {/* Issues */}
          <div className="space-y-2">
            <span className="text-sm font-medium">Detected Issues:</span>
            <div className="space-y-1">
              {currentEquipment.issues.map((issue, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-card rounded border">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">{issue}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Last Update */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Last diagnostic: 2 minutes ago</span>
            <Button variant="ghost" size="sm">
              <RefreshCw className="w-3 h-3 mr-1" />
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Impact Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Impact Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-muted-foreground">Productivity Impact</span>
              <div className="font-medium text-red-600">High (40% reduction)</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Estimated Downtime</span>
              <div className="font-medium text-orange-600">15-30 minutes</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">SLA Risk</span>
              <div className="font-medium text-red-600">May miss deadline</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Alternative Available</span>
              <div className="font-medium text-green-600">Yes (backup device)</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-3">
        <Button
          variant={selectedAction === 'replace' ? 'default' : 'outline'}
          className={`justify-start h-auto py-4 ${selectedAction === 'replace' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' : ''}`}
          onClick={() => setSelectedAction('replace')}
        >
          <div className="flex items-center gap-3">
            <Wrench className="w-5 h-5" />
            <div className="text-left">
              <div className="font-medium">Request Replacement Device</div>
              <div className="text-sm opacity-75">Get backup equipment immediately</div>
            </div>
          </div>
        </Button>

        <Button
          variant={selectedAction === 'troubleshoot' ? 'default' : 'outline'}
          className={`justify-start h-auto py-4 ${selectedAction === 'troubleshoot' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' : ''}`}
          onClick={() => setSelectedAction('troubleshoot')}
        >
          <div className="flex items-center gap-3">
            <RefreshCw className="w-5 h-5" />
            <div className="text-left">
              <div className="font-medium">Guided Troubleshooting</div>
              <div className="text-sm opacity-75">Try to resolve the issue</div>
            </div>
          </div>
        </Button>

        <Button
          variant={selectedAction === 'contact' ? 'default' : 'outline'}
          className={`justify-start h-auto py-4 ${selectedAction === 'contact' ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white' : ''}`}
          onClick={() => setSelectedAction('contact')}
        >
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5" />
            <div className="text-left">
              <div className="font-medium">Contact Technical Support</div>
              <div className="text-sm opacity-75">Get expert assistance</div>
            </div>
          </div>
        </Button>
      </div>
    </div>
  );

  const renderAction = () => (
    <div className="space-y-6">
      {selectedAction === 'replace' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="w-5 h-5" />
              Equipment Replacement Request
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Replacement Type</label>
                <Select defaultValue="same">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="same">Same Model</SelectItem>
                    <SelectItem value="upgraded">Upgraded Model</SelectItem>
                    <SelectItem value="alternative">Alternative Device</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Priority</label>
                <Select defaultValue="urgent">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (Immediate)</SelectItem>
                    <SelectItem value="high">High (Within 1 hour)</SelectItem>
                    <SelectItem value="normal">Normal (End of shift)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Delivery Location</label>
              <Input defaultValue="Zone A - Picking Station 3" />
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Additional Notes</label>
              <Textarea 
                placeholder="Describe any specific requirements or issues..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <Card className="bg-transparent dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">Estimated Delivery Time</p>
                    <p className="text-sm text-blue-700">Backup device will be delivered to your location within 5-10 minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}

      {selectedAction === 'troubleshoot' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5" />
              Guided Troubleshooting
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm">Step 1: Check power connection</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm">Step 2: Restart device</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">3</div>
                <span className="text-sm">Step 3: Clean scanner lens and check for debris</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
                <div className="w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs">4</div>
                <span className="text-sm text-muted-foreground">Step 4: Test scanning functionality</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-muted-foreground">Issue Resolution Notes</label>
              <Textarea 
                placeholder="Document troubleshooting steps taken and results..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {selectedAction === 'contact' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Technical Support Contact
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-auto py-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Call Support</div>
                    <div className="text-sm text-muted-foreground">Ext. 2847</div>
                  </div>
                </div>
              </Button>
              <Button variant="outline" className="h-auto py-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Chat Support</div>
                    <div className="text-sm text-muted-foreground">Online now</div>
                  </div>
                </div>
              </Button>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Issue Description</label>
              <Textarea 
                placeholder="Describe the equipment issue in detail..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
              />
            </div>

            <Card className="bg-transparent dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-900">Support Ticket Created</p>
                    <p className="text-sm text-yellow-700">Ticket #TS-2024-001234 has been created. Expected response time: 5-10 minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderResolution = () => (
    <div className="space-y-6">
      <Card className="bg-transparent dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <CheckCircle className="w-16 h-16 mx-auto text-green-600" />
            <div>
              <h3 className="text-lg font-semibold text-green-900">
                {replacementRequested ? 'Replacement Requested' : 'Action Initiated'}
              </h3>
              <p className="text-sm text-green-700 mt-1">
                {replacementRequested 
                  ? 'Backup equipment is being prepared and will be delivered shortly'
                  : 'Your request has been processed successfully'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {replacementRequested && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Delivery Tracking</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <span className="text-sm font-medium">Request Approved</span>
                  <span className="text-xs text-muted-foreground block">Just now</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="w-5 h-5 border-2 border-blue-600 rounded-full animate-spin" />
                <div className="flex-1">
                  <span className="text-sm font-medium">Equipment Prepared</span>
                  <span className="text-xs text-muted-foreground block">In progress</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
                <div className="w-5 h-5 bg-gray-400 rounded-full" />
                <div className="flex-1">
                  <span className="text-sm font-medium text-muted-foreground">En Route</span>
                  <span className="text-xs text-muted-foreground block">Pending</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
                <div className="w-5 h-5 bg-gray-400 rounded-full" />
                <div className="flex-1">
                  <span className="text-sm font-medium text-muted-foreground">Delivered</span>
                  <span className="text-xs text-muted-foreground block">Pending</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Next Steps</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm">Continue with current picklist using backup equipment</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-sm">Monitor replacement delivery status</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-orange-600" />
              <span className="text-sm">Return faulty equipment to tech support</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <AlertTriangle className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Equipment Alert</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {currentEquipment.name} requiring immediate attention
              </p>
            </div>
          </div>
          <Badge className={`${getSeverityColor(alertSeverity)} border`}>
            {alertSeverity.toUpperCase()} ALERT
          </Badge>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mt-4">
          {['diagnosis', 'action', 'resolution'].map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                activeStep === step 
                  ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white'
                  : index < ['diagnosis', 'action', 'resolution'].indexOf(activeStep)
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-muted-foreground'
              }`}>
                {index < ['diagnosis', 'action', 'resolution'].indexOf(activeStep) ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  index + 1
                )}
              </div>
              <span className={`text-sm font-medium capitalize ${
                activeStep === step ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {step}
              </span>
              {index < 2 && <div className="w-8 h-0.5 bg-gray-300" />}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {activeStep === 'diagnosis' && renderDiagnosis()}
        {activeStep === 'action' && renderAction()}
        {activeStep === 'resolution' && renderResolution()}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {activeStep !== 'diagnosis' && (
              <Button 
                variant="outline" 
                onClick={() => {
                  if (activeStep === 'action') setActiveStep('diagnosis');
                  if (activeStep === 'resolution') setActiveStep('action');
                }}
              >
                Back
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            {activeStep === 'resolution' ? (
              <Button 
                onClick={onClose}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              >
                Complete
              </Button>
            ) : activeStep === 'diagnosis' ? (
              <Button 
                onClick={() => setActiveStep('action')}
                disabled={!selectedAction}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              >
                Continue
              </Button>
            ) : (
              <Button 
                onClick={handleAction}
                disabled={isProcessing}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white"
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  'Execute Action'
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
