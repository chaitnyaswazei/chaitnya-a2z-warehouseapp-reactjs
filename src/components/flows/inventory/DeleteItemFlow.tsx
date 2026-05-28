import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Checkbox } from "../../ui/checkbox";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import {
  Trash2,
  Package,
  AlertTriangle,
  CheckCircle,
  Shield,
  FileText,
  User,
  Clock,
  Database,
  Lock,
  Skull,
  Eye,
  RotateCcw,
  Save,
  History,
  ShieldAlert,
  AlertCircle,
  X,
  ArrowLeft
} from "lucide-react";
import { UserRole } from "../../../App";
import { InventoryItem } from "../../../types/inventory";

interface DeleteItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: InventoryItem | null;
}

interface DeletionData {
  reason: string;
  customReason?: string;
  confirmationPhrase: string;
  backupData: boolean;
  notifyStakeholders: boolean;
  notes?: string;
  permanentDelete: boolean;
  understandConsequences: boolean;
  managerApproval?: string;
}

export function DeleteItemFlow({ onBack, onClose, currentRole, selectedItem }: DeleteItemFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [deletionData, setDeletionData] = useState<DeletionData>({
    reason: '',
    confirmationPhrase: '',
    backupData: true,
    notifyStakeholders: true,
    permanentDelete: false,
    understandConsequences: false,
    notes: ''
  });

  const mockItem = {
    name: selectedItem?.name || "POS Terminal Pro",
    sku: selectedItem?.sku || "PT-PRO-2024",
    currentStock: selectedItem?.quantity || 45,
    location: selectedItem?.location || "Zone A, Bin 15",
    status: selectedItem?.status || "in-stock",
    createdDate: "2023-08-15",
    lastUpdated: selectedItem?.lastUpdated || "2024-01-20",
    totalMovements: 156,
    averageMonthlySales: 12,
    supplier: "TechCorp Inc.",
    category: selectedItem?.category || "Terminals",
    totalValue: (selectedItem?.quantity || 45) * 450,
    linkedOrders: 8,
    activeReservations: 2
  };

  const deletionReasons = [
    { 
      value: 'duplicate', 
      label: 'Duplicate Entry', 
      description: 'Item was created in error as duplicate',
      severity: 'medium',
      requiresApproval: false
    },
    { 
      value: 'data-error', 
      label: 'Data Entry Error', 
      description: 'Item contains incorrect or invalid data',
      severity: 'medium',
      requiresApproval: false
    },
    { 
      value: 'never-used', 
      label: 'Never Used/Sold', 
      description: 'Item was never actually used or sold',
      severity: 'low',
      requiresApproval: false
    },
    { 
      value: 'regulatory', 
      label: 'Regulatory Compliance', 
      description: 'Item violates regulatory requirements',
      severity: 'critical',
      requiresApproval: true
    },
    { 
      value: 'security', 
      label: 'Security Concern', 
      description: 'Item poses security risk',
      severity: 'critical',
      requiresApproval: true
    },
    { 
      value: 'legal', 
      label: 'Legal Requirement', 
      description: 'Legal mandate requires deletion',
      severity: 'critical',
      requiresApproval: true
    },
    { 
      value: 'system-cleanup', 
      label: 'System Cleanup', 
      description: 'Part of scheduled system maintenance',
      severity: 'low',
      requiresApproval: currentRole !== 'super-admin'
    },
    { 
      value: 'other', 
      label: 'Other Reason', 
      description: 'Custom reason (requires approval)',
      severity: 'high',
      requiresApproval: true
    }
  ];

  const steps = [
    { id: 'reason', title: 'Deletion Reason', description: 'Why are you deleting this item?' },
    { id: 'impact', title: 'Impact Assessment', description: 'Review deletion consequences' },
    { id: 'options', title: 'Deletion Options', description: 'Configure deletion settings' },
    { id: 'confirm', title: 'Final Confirmation', description: 'Confirm permanent deletion' }
  ];

  const CONFIRMATION_PHRASE = `DELETE ${mockItem.sku}`;

  const getCurrentUserName = (): string => {
    switch (currentRole) {
      case "fulfillment-staff": return "John Smith";
      case "warehouse-manager": return "Sarah Johnson";
      case "super-admin": return "Mike Chen";
      default: return "Warehouse Staff";
    }
  };

  const getRequiresApproval = (): boolean => {
    const selectedReason = deletionReasons.find(r => r.value === deletionData.reason);
    return selectedReason?.requiresApproval || false;
  };

  const getSeverityLevel = (): { level: string; color: string; description: string } => {
    const reason = deletionReasons.find(r => r.value === deletionData.reason);
    if (!reason) return { level: 'Unknown', color: 'text-muted-foreground', description: 'Severity not determined' };

    switch (reason.severity) {
      case 'critical':
        return { level: 'Critical', color: 'text-red-600', description: 'Immediate action required, high risk' };
      case 'high':
        return { level: 'High', color: 'text-orange-600', description: 'Significant impact on operations' };
      case 'medium':
        return { level: 'Medium', color: 'text-yellow-600', description: 'Moderate impact, manageable risk' };
      case 'low':
        return { level: 'Low', color: 'text-green-600', description: 'Minimal impact on operations' };
      default:
        return { level: 'Unknown', color: 'text-muted-foreground', description: 'Impact level not determined' };
    }
  };

  const getBusinessImpact = () => {
    const impacts = [];
    
    const currentStock = mockItem.currentStock || 0;
    const totalValue = mockItem.totalValue || 0;
    const linkedOrders = mockItem.linkedOrders || 0;
    const activeReservations = mockItem.activeReservations || 0;
    const totalMovements = mockItem.totalMovements || 0;
    
    if (currentStock > 0) {
      impacts.push({
        type: 'inventory',
        level: 'high',
        description: `${currentStock} units will be removed from inventory`,
        value: `${totalValue.toLocaleString()}`
      });
    }
    
    if (linkedOrders > 0) {
      impacts.push({
        type: 'orders',
        level: 'critical',
        description: `${linkedOrders} linked orders may be affected`,
        value: 'Immediate attention required'
      });
    }
    
    if (activeReservations > 0) {
      impacts.push({
        type: 'reservations',
        level: 'high',
        description: `${activeReservations} active reservations will be cancelled`,
        value: 'Merchant impact expected'
      });
    }
    
    if (totalMovements > 100) {
      impacts.push({
        type: 'history',
        level: 'medium',
        description: `${totalMovements} transaction records will be affected`,
        value: 'Historical data impact'
      });
    }
    
    return impacts;
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const selectedReason = deletionReasons.find(r => r.value === deletionData.reason);
  const severityLevel = getSeverityLevel();
  const businessImpacts = getBusinessImpact();
  const requiresApproval = getRequiresApproval();

  if (submitted) {
    return (
      <div className="flex flex-col h-full">
        {/* Success Header */}
        <div className="flex-shrink-0 border-b bg-card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/25">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Item Deletion Completed</h1>
                <p className="text-sm text-muted-foreground">
                  {mockItem.name} has been permanently removed
                </p>
              </div>
            </div>
            <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
              <Trash2 className="w-3 h-3 mr-1" />
              Deleted
            </Badge>
          </div>
        </div>

        {/* Success Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              {/* Success Alert */}
              <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                <CheckCircle className="w-4 h-4 text-red-600" />
                <AlertDescription>
                  <p className="font-medium text-red-800 dark:text-red-400 mb-2">
                    🗑️ Item successfully deleted!
                  </p>
                  <p className="text-sm text-red-700">
                    The item has been permanently removed from the system. This action cannot be undone.
                  </p>
                </AlertDescription>
              </Alert>

              {/* Deletion Summary */}
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Deletion Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Item Deleted</Label>
                        <p className="font-medium text-foreground">{mockItem.name}</p>
                        <p className="text-sm text-muted-foreground">{mockItem.sku}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Deletion Reason</Label>
                        <p className="text-foreground">
                          {selectedReason?.label || deletionData.reason}
                        </p>
                        {deletionData.customReason && (
                          <p className="text-sm text-muted-foreground mt-1">{deletionData.customReason}</p>
                        )}
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Items Removed</Label>
                        <p className="text-foreground">{mockItem.currentStock || 0} units</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Deleted By</Label>
                        <p className="text-foreground">{getCurrentUserName()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Deletion Date</Label>
                        <p className="text-foreground">{new Date().toLocaleString()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Value Removed</Label>
                        <p className="text-foreground">${(mockItem.totalValue || 0).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  {deletionData.notes && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Deletion Notes</Label>
                      <div className="mt-1 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-foreground">{deletionData.notes}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Data Handling Summary */}
              <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-900">
                    <Database className="w-4 h-4" />
                    Data Handling Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    {deletionData.backupData ? (
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-900">Data Backed Up</p>
                          <p className="text-blue-700">Complete item data has been archived for compliance purposes</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2">
                        <X className="w-4 h-4 text-red-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-900">No Backup Created</p>
                          <p className="text-blue-700">Item data has been permanently deleted without backup</p>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-start gap-2">
                      <History className="w-4 h-4 text-orange-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">Transaction History</p>
                        <p className="text-blue-700">{mockItem.totalMovements || 0} transaction records have been marked as deleted</p>
                      </div>
                    </div>
                    
                    {deletionData.notifyStakeholders && (
                      <div className="flex items-start gap-2">
                        <User className="w-4 h-4 text-purple-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-900">Stakeholders Notified</p>
                          <p className="text-blue-700">Relevant team members have been informed of the deletion</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card className="border border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-yellow-900">
                    <AlertTriangle className="w-4 h-4" />
                    Important Reminders
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-yellow-800 dark:text-yellow-400">
                    <p>• This deletion is permanent and cannot be undone</p>
                    <p>• Any active orders or reservations have been automatically cancelled</p>
                    <p>• Historical reports may show gaps where this item existed</p>
                    <p>• Related inventory counts and valuations have been updated</p>
                    {requiresApproval && (
                      <p>• Manager approval was required and documented for this deletion</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t bg-card p-4">
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <FileText className="w-4 h-4 mr-2" />
              Download Deletion Report
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] text-white hover:opacity-90"
              onClick={onClose}
            >
              Continue Working
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/25">
                <Trash2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Delete Item</h1>
                <p className="text-sm text-muted-foreground">
                  Permanently remove {mockItem.name} from system
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              Step {currentStep + 1} of {steps.length}
            </Badge>
            <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">
              <Skull className="w-3 h-3 mr-1" />
              Destructive
            </Badge>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex-shrink-0 border-b bg-card p-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center gap-2 ${index <= currentStep ? 'text-red-600' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index < currentStep 
                    ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' 
                    : index === currentStep 
                    ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {index < currentStep ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-12 h-0.5 mx-4 ${index < currentStep ? 'bg-green-300' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Current Item Info */}
            <Card className="border border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="w-8 h-8 text-red-600" />
                    <div>
                      <h3 className="font-medium text-red-900">{mockItem.name}</h3>
                      <p className="text-sm text-red-700">{mockItem.sku} • {mockItem.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-red-700">Current Stock</p>
                    <p className="text-2xl font-bold text-red-900">{mockItem.currentStock || 0}</p>
                    <p className="text-xs text-red-600">${(mockItem.totalValue || 0).toLocaleString()} value</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Critical Warning */}
            <Alert className="border-red-500 bg-transparent dark:bg-red-950/30">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <AlertDescription>
                <p className="font-medium text-red-800 dark:text-red-400">⚠️ PERMANENT DELETION WARNING</p>
                <p className="text-sm text-red-700 mt-1">
                  This action will permanently delete the item and cannot be undone. All associated data, 
                  history, and references will be removed from the system.
                </p>
              </AlertDescription>
            </Alert>

            {/* Step Content */}
            {currentStep === 0 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Select Deletion Reason
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup 
                    value={deletionData.reason} 
                    onValueChange={(value) => setDeletionData(prev => ({ ...prev, reason: value }))}
                    className="space-y-3"
                  >
                    {deletionReasons.map((reason) => (
                      <div key={reason.value} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <RadioGroupItem value={reason.value} id={reason.value} className="mt-1" />
                        <Label htmlFor={reason.value} className="flex-1 cursor-pointer">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-foreground">{reason.label}</span>
                              {reason.requiresApproval && (
                                <Badge className="text-xs bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
                                  <Lock className="w-3 h-3 mr-1" />
                                  Approval Required
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{reason.description}</p>
                            <div className="mt-2">
                              <Badge className={`text-xs ${
                                reason.severity === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                                reason.severity === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                                reason.severity === 'medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                                'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                              }`}>
                                {reason.severity.charAt(0).toUpperCase() + reason.severity.slice(1)} Risk
                              </Badge>
                            </div>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>

                  {deletionData.reason === 'other' && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Custom Reason</Label>
                      <Textarea
                        value={deletionData.customReason || ''}
                        onChange={(e) => setDeletionData(prev => ({ ...prev, customReason: e.target.value }))}
                        placeholder="Please provide a detailed explanation for why this item needs to be deleted..."
                        className="mt-1 min-h-[100px]"
                      />
                    </div>
                  )}

                  {requiresApproval && (
                    <Alert className="border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
                      <Lock className="w-4 h-4 text-orange-600" />
                      <AlertDescription>
                        <p className="font-medium text-orange-800 dark:text-orange-400">Manager Approval Required</p>
                        <p className="text-sm text-orange-700 mt-1">
                          This deletion reason requires manager approval before proceeding. You will need to provide
                          manager authorization details in the next steps.
                        </p>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            )}

            {currentStep === 1 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Deletion Impact Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert className={`${
                    severityLevel.level === 'Critical' ? 'border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20' :
                    severityLevel.level === 'High' ? 'border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20' :
                    severityLevel.level === 'Medium' ? 'border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20' :
                    'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20'
                  }`}>
                    <AlertTriangle className={`w-4 h-4 ${severityLevel.color}`} />
                    <AlertDescription>
                      <p className={`font-medium ${severityLevel.color}`}>
                        {severityLevel.level} Risk Level
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {severityLevel.description}
                      </p>
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Business Impact Analysis</h4>
                    
                    {businessImpacts.length > 0 ? (
                      <div className="space-y-3">
                        {businessImpacts.map((impact, index) => (
                          <div key={index} className={`p-3 rounded-lg border ${
                            impact.level === 'critical' ? 'border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20' :
                            impact.level === 'high' ? 'border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20' :
                            'border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20'
                          }`}>
                            <div className="flex items-start justify-between">
                              <div>
                                <p className={`font-medium ${
                                  impact.level === 'critical' ? 'text-red-800 dark:text-red-400' :
                                  impact.level === 'high' ? 'text-orange-800 dark:text-orange-400' :
                                  'text-yellow-800 dark:text-yellow-400'
                                }`}>
                                  {impact.type.charAt(0).toUpperCase() + impact.type.slice(1)} Impact
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">{impact.description}</p>
                              </div>
                              <Badge className={`text-xs ${
                                impact.level === 'critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                                impact.level === 'high' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                                'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400'
                              }`}>
                                {impact.value}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 bg-transparent dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <p className="font-medium text-green-800 dark:text-green-400">Low Impact Deletion</p>
                        </div>
                        <p className="text-sm text-green-700 mt-1">
                          This deletion has minimal business impact and can proceed with standard approval.
                        </p>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border border-border">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Item Statistics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Value:</span>
                          <span className="font-medium">${(mockItem.totalValue || 0).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Movements:</span>
                          <span className="font-medium">{mockItem.totalMovements || 0}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Linked Orders:</span>
                          <span className="font-medium">{mockItem.linkedOrders || 0}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Active Reservations:</span>
                          <span className="font-medium">{mockItem.activeReservations || 0}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">System Impact</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Database className="w-4 h-4 text-blue-600 mt-0.5" />
                          <div>
                            <p className="font-medium">Database Records</p>
                            <p className="text-muted-foreground">Multiple tables affected</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <History className="w-4 h-4 text-purple-600 mt-0.5" />
                          <div>
                            <p className="font-medium">Historical Data</p>
                            <p className="text-muted-foreground">Transaction history impacted</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Eye className="w-4 h-4 text-orange-600 mt-0.5" />
                          <div>
                            <p className="font-medium">Reporting</p>
                            <p className="text-muted-foreground">Historical reports affected</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 2 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Deletion Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Data Handling Options</h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                        <Checkbox
                          id="backupData"
                          checked={deletionData.backupData}
                          onCheckedChange={(checked) => setDeletionData(prev => ({ 
                            ...prev, 
                            backupData: Boolean(checked) 
                          }))}
                        />
                        <Label htmlFor="backupData" className="flex-1">
                          <div>
                            <span className="font-medium text-foreground">Create Data Backup</span>
                            <p className="text-sm text-muted-foreground mt-1">
                              Create a backup copy of all item data before deletion (recommended for compliance)
                            </p>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                        <Checkbox
                          id="notifyStakeholders"
                          checked={deletionData.notifyStakeholders}
                          onCheckedChange={(checked) => setDeletionData(prev => ({ 
                            ...prev, 
                            notifyStakeholders: Boolean(checked) 
                          }))}
                        />
                        <Label htmlFor="notifyStakeholders" className="flex-1">
                          <div>
                            <span className="font-medium text-foreground">Notify Stakeholders</span>
                            <p className="text-sm text-muted-foreground mt-1">
                              Send notifications to relevant team members about this deletion
                            </p>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3 p-3 bg-transparent dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                        <Checkbox
                          id="permanentDelete"
                          checked={deletionData.permanentDelete}
                          onCheckedChange={(checked) => setDeletionData(prev => ({ 
                            ...prev, 
                            permanentDelete: Boolean(checked) 
                          }))}
                        />
                        <Label htmlFor="permanentDelete" className="flex-1">
                          <div>
                            <span className="font-medium text-red-900">Permanent Deletion</span>
                            <p className="text-sm text-red-700 mt-1">
                              ⚠️ Permanently remove all traces of this item (cannot be recovered)
                            </p>
                          </div>
                        </Label>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {requiresApproval && (
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Manager Approval Code</Label>
                      <Input
                        type="password"
                        value={deletionData.managerApproval || ''}
                        onChange={(e) => setDeletionData(prev => ({ ...prev, managerApproval: e.target.value }))}
                        placeholder="Enter manager approval code..."
                        className="mt-1"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Contact your manager for the approval code required for this deletion type
                      </p>
                    </div>
                  )}

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Deletion Notes</Label>
                    <Textarea
                      value={deletionData.notes || ''}
                      onChange={(e) => setDeletionData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Add any additional notes about this deletion..."
                      className="mt-1 min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 3 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Skull className="w-4 h-4" />
                    Final Confirmation Required
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert className="border-red-500 bg-transparent dark:bg-red-950/30">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <AlertDescription>
                      <p className="font-medium text-red-800 dark:text-red-400">🚨 FINAL WARNING</p>
                      <p className="text-sm text-red-700 mt-1">
                        You are about to permanently delete this item. This action is irreversible and will:
                      </p>
                      <ul className="text-sm text-red-700 mt-2 ml-4 list-disc">
                        <li>Remove all {mockItem.currentStock || 0} units from inventory</li>
                        <li>Cancel {mockItem.activeReservations || 0} active reservations</li>
                        <li>Affect {mockItem.linkedOrders || 0} linked orders</li>
                        <li>Remove ${(mockItem.totalValue || 0).toLocaleString()} in inventory value</li>
                        <li>Mark {mockItem.totalMovements || 0} transaction records as deleted</li>
                      </ul>
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Confirmation Requirements
                      </Label>
                      
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <Checkbox
                            id="understandConsequences"
                            checked={deletionData.understandConsequences}
                            onCheckedChange={(checked) => setDeletionData(prev => ({ 
                              ...prev, 
                              understandConsequences: Boolean(checked) 
                            }))}
                          />
                          <Label htmlFor="understandConsequences" className="text-sm">
                            I understand the consequences of this deletion and confirm it is necessary
                          </Label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        Type "{CONFIRMATION_PHRASE}" to confirm deletion
                      </Label>
                      <Input
                        value={deletionData.confirmationPhrase}
                        onChange={(e) => setDeletionData(prev => ({ ...prev, confirmationPhrase: e.target.value }))}
                        placeholder={CONFIRMATION_PHRASE}
                        className="mt-1 font-mono"
                      />
                      {deletionData.confirmationPhrase && deletionData.confirmationPhrase !== CONFIRMATION_PHRASE && (
                        <p className="text-xs text-red-600 mt-1">
                          Confirmation phrase does not match. Please type exactly: {CONFIRMATION_PHRASE}
                        </p>
                      )}
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Item to Delete</Label>
                        <p className="font-medium text-foreground">{mockItem.name}</p>
                        <p className="text-sm text-muted-foreground">{mockItem.sku}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Deletion Reason</Label>
                        <p className="text-foreground">
                          {selectedReason?.label || deletionData.reason}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Risk Level</Label>
                        <Badge className={`${
                          severityLevel.level === 'Critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                          severityLevel.level === 'High' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                          severityLevel.level === 'Medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                          'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                        }`}>
                          {severityLevel.level}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Final Stock Count</Label>
                        <p className="text-foreground">{mockItem.currentStock || 0} units</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Deleted By</Label>
                        <p className="text-foreground">{getCurrentUserName()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Data Backup</Label>
                        <Badge className={deletionData.backupData ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'}>
                          {deletionData.backupData ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer Actions */}
      <div className="flex-shrink-0 border-t bg-card p-4">
        <div className="flex gap-2">
          {currentStep > 0 && (
            <Button variant="outline" onClick={handlePrevious}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
          )}
          <Button variant="outline" onClick={onBack}>
            Cancel
          </Button>
          {currentStep < steps.length - 1 ? (
            <Button 
              className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white hover:opacity-90"
              onClick={handleNext}
              disabled={
                (currentStep === 0 && !deletionData.reason) ||
                (currentStep === 0 && deletionData.reason === 'other' && !deletionData.customReason) ||
                (currentStep === 2 && requiresApproval && !deletionData.managerApproval)
              }
            >
              Next
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </Button>
          ) : (
            <Button 
              className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white hover:opacity-90"
              onClick={handleSubmit}
              disabled={
                isSubmitting || 
                !deletionData.understandConsequences || 
                deletionData.confirmationPhrase !== CONFIRMATION_PHRASE
              }
            >
              {isSubmitting ? (
                <>
                  <RotateCcw className="w-4 h-4 mr-2 animate-spin" />
                  Deleting Item...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  DELETE ITEM PERMANENTLY
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
