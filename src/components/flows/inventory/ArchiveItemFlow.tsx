import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Checkbox } from "../../ui/checkbox";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import { AsyncDataContainer } from "../../ui/async-data-container";
import {
  Archive,
  ArrowLeft,
  Package,
  AlertTriangle,
  CheckCircle,
  Calendar,
  FileText,
  User,
  MapPin,
  Clock,
  Info,
  Pause,
  RotateCcw,
  Save,
  Eye,
  Database,
  Shield,
  History
} from "lucide-react";
import { UserRole } from "../../../App";
import { InventoryItem } from "../../../types/inventory";

interface ArchiveItemFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: InventoryItem | null;
}

interface ArchivalData {
  reason: string;
  customReason?: string;
  preserveData: boolean;
  preserveHistory: boolean;
  notifyStakeholders: boolean;
  scheduledDate?: string;
  notes?: string;
  replacementSku?: string;
  transferLocation?: string;
}

export function ArchiveItemFlow({ onBack, onClose, currentRole, selectedItem }: ArchiveItemFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [archivalData, setArchivalData] = useState<ArchivalData>({
    reason: '',
    preserveData: true,
    preserveHistory: true,
    notifyStakeholders: true,
    notes: ''
  });

  const mockItem = selectedItem || {
    name: "POS Terminal Pro",
    sku: "PT-PRO-2024",
    currentStock: 45,
    location: "Zone A, Bin 15",
    status: "active",
    createdDate: "2023-08-15",
    lastUpdated: "2024-01-20",
    totalMovements: 156,
    averageMonthlySales: 12,
    supplier: "TechCorp Inc.",
    category: "Terminals"
  };

  const archivalReasons = [
    { 
      value: 'discontinued', 
      label: 'Product Discontinued', 
      description: 'Manufacturer has discontinued this product',
      impact: 'High - Need replacement product identification'
    },
    { 
      value: 'low-demand', 
      label: 'Low Demand', 
      description: 'Product has consistently low sales/usage',
      impact: 'Medium - Monitor for future demand patterns'
    },
    { 
      value: 'obsolete', 
      label: 'Technology Obsolete', 
      description: 'Newer technology has made this product obsolete',
      impact: 'High - Merchants may need upgrade path'
    },
    { 
      value: 'seasonal', 
      label: 'Seasonal Item', 
      description: 'Product is out of season',
      impact: 'Low - Can be reactivated next season'
    },
    { 
      value: 'quality-issues', 
      label: 'Quality Issues', 
      description: 'Product has recurring quality problems',
      impact: 'Critical - Immediate action required'
    },
    { 
      value: 'supplier-change', 
      label: 'Supplier Change', 
      description: 'Changing suppliers, archiving current version',
      impact: 'Medium - New supplier product needed'
    },
    { 
      value: 'compliance', 
      label: 'Compliance Issues', 
      description: 'Product no longer meets regulatory requirements',
      impact: 'Critical - Legal compliance required'
    },
    { 
      value: 'other', 
      label: 'Other Reason', 
      description: 'Custom reason (specify below)',
      impact: 'Variable - Depends on specific reason'
    }
  ];

  const steps = [
    { id: 'reason', title: 'Archive Reason', description: 'Select reason for archiving' },
    { id: 'options', title: 'Archive Options', description: 'Configure archival settings' },
    { id: 'impact', title: 'Impact Assessment', description: 'Review business impact' },
    { id: 'confirm', title: 'Confirm Archive', description: 'Final confirmation' }
  ];

  const getCurrentUserName = (): string => {
    switch (currentRole) {
      case "fulfillment-staff": return "John Smith";
      case "warehouse-manager": return "Sarah Johnson";
      case "super-admin": return "Mike Chen";
      default: return "Warehouse Staff";
    }
  };

  const getImpactLevel = (): { level: string; color: string; description: string } => {
    const reason = archivalReasons.find(r => r.value === archivalData.reason);
    if (!reason) return { level: 'Unknown', color: 'text-muted-foreground', description: 'Impact level not determined' };

    if (reason.impact.startsWith('Critical')) {
      return { level: 'Critical', color: 'text-red-600', description: 'Immediate attention required' };
    } else if (reason.impact.startsWith('High')) {
      return { level: 'High', color: 'text-orange-600', description: 'Significant business impact' };
    } else if (reason.impact.startsWith('Medium')) {
      return { level: 'Medium', color: 'text-yellow-600', description: 'Moderate business impact' };
    } else {
      return { level: 'Low', color: 'text-green-600', description: 'Minimal business impact' };
    }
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
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const selectedReason = archivalReasons.find(r => r.value === archivalData.reason);
  const impactLevel = getImpactLevel();

  if (submitted) {
    return (
      <div className="flex flex-col h-full">
        {/* Success Header */}
        <div className="flex-shrink-0 border-b bg-card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/25">
                <Archive className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Item Successfully Archived</h1>
                <p className="text-sm text-muted-foreground">
                  {mockItem.name} has been moved to archive status
                </p>
              </div>
            </div>
            <Badge className="bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
              <Archive className="w-3 h-3 mr-1" />
              Archived
            </Badge>
          </div>
        </div>

        {/* Success Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              {/* Success Alert */}
              <Alert className="border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
                <Archive className="w-4 h-4 text-orange-600" />
                <AlertDescription>
                  <p className="font-medium text-orange-800 dark:text-orange-400 mb-2">
                    📦 Item archived successfully!
                  </p>
                  <p className="text-sm text-orange-700">
                    The item is now in archive status and will no longer appear in active inventory listings.
                  </p>
                </AlertDescription>
              </Alert>

              {/* Archive Summary */}
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Archive Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Item Archived</Label>
                        <p className="font-medium text-foreground">{mockItem.name}</p>
                        <p className="text-sm text-muted-foreground">{mockItem.sku}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Archive Reason</Label>
                        <p className="text-foreground">
                          {selectedReason?.label || archivalData.reason}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Final Stock Count</Label>
                        <p className="text-foreground">{mockItem.currentStock} units</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Archived By</Label>
                        <p className="text-foreground">{getCurrentUserName()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Archive Date</Label>
                        <p className="text-foreground">{new Date().toLocaleString()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Data Preservation</Label>
                        <div className="flex gap-2 mt-1">
                          {archivalData.preserveData && (
                            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">
                              <Database className="w-3 h-3 mr-1" />
                              Data Preserved
                            </Badge>
                          )}
                          {archivalData.preserveHistory && (
                            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs">
                              <History className="w-3 h-3 mr-1" />
                              History Preserved
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {archivalData.notes && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Archive Notes</Label>
                      <div className="mt-1 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-foreground">{archivalData.notes}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-900">
                    <Info className="w-4 h-4" />
                    Next Steps & Important Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">Archived Status Active</p>
                        <p className="text-blue-700">Item is now hidden from active inventory but data is preserved</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <Eye className="w-4 h-4 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">Access Archived Items</p>
                        <p className="text-blue-700">View archived items through Inventory → Filters → Show Archived</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <RotateCcw className="w-4 h-4 text-orange-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">Restoration Available</p>
                        <p className="text-blue-700">Items can be restored from archive status if needed</p>
                      </div>
                    </div>

                    {archivalData.notifyStakeholders && (
                      <div className="flex items-start gap-2">
                        <User className="w-4 h-4 text-purple-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-900">Stakeholders Notified</p>
                          <p className="text-blue-700">Relevant team members have been notified of the archive action</p>
                        </div>
                      </div>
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
              <Eye className="w-4 h-4 mr-2" />
              View Archived Items
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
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
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/25">
                <Archive className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Archive Item</h1>
                <p className="text-sm text-muted-foreground">
                  Move {mockItem.name} to archive status
                </p>
              </div>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">
            Step {currentStep + 1} of {steps.length}
          </Badge>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex-shrink-0 border-b bg-card p-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center gap-2 ${index <= currentStep ? 'text-orange-600' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index < currentStep 
                    ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' 
                    : index === currentStep 
                    ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' 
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
            <Card className="border border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="w-8 h-8 text-orange-600" />
                    <div>
                      <h3 className="font-medium text-orange-900">{mockItem.name}</h3>
                      <p className="text-sm text-orange-700">{mockItem.sku} • {mockItem.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-orange-700">Current Stock</p>
                    <p className="text-2xl font-bold text-orange-900">{mockItem.currentStock}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step Content */}
            {currentStep === 0 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Select Archive Reason
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup 
                    value={archivalData.reason} 
                    onValueChange={(value) => setArchivalData(prev => ({ ...prev, reason: value }))}
                    className="space-y-3"
                  >
                    {archivalReasons.map((reason) => (
                      <div key={reason.value} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <RadioGroupItem value={reason.value} id={reason.value} className="mt-1" />
                        <Label htmlFor={reason.value} className="flex-1 cursor-pointer">
                          <div>
                            <span className="font-medium text-foreground">{reason.label}</span>
                            <p className="text-sm text-muted-foreground mt-1">{reason.description}</p>
                            <div className="mt-2">
                              <Badge className={`text-xs ${
                                reason.impact.startsWith('Critical') ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                                reason.impact.startsWith('High') ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                                reason.impact.startsWith('Medium') ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                                'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                              }`}>
                                {reason.impact}
                              </Badge>
                            </div>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>

                  {archivalData.reason === 'other' && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Custom Reason</Label>
                      <Textarea
                        value={archivalData.customReason || ''}
                        onChange={(e) => setArchivalData(prev => ({ ...prev, customReason: e.target.value }))}
                        placeholder="Please specify the reason for archiving this item..."
                        className="mt-1 min-h-[80px]"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {currentStep === 1 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Archive Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Data Preservation Options</h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                        <Checkbox
                          id="preserveData"
                          checked={archivalData.preserveData}
                          onCheckedChange={(checked) => setArchivalData(prev => ({ 
                            ...prev, 
                            preserveData: Boolean(checked) 
                          }))}
                        />
                        <Label htmlFor="preserveData" className="flex-1">
                          <div>
                            <span className="font-medium text-foreground">Preserve Item Data</span>
                            <p className="text-sm text-muted-foreground mt-1">
                              Keep all item information (recommended for compliance and future reference)
                            </p>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                        <Checkbox
                          id="preserveHistory"
                          checked={archivalData.preserveHistory}
                          onCheckedChange={(checked) => setArchivalData(prev => ({ 
                            ...prev, 
                            preserveHistory: Boolean(checked) 
                          }))}
                        />
                        <Label htmlFor="preserveHistory" className="flex-1">
                          <div>
                            <span className="font-medium text-foreground">Preserve Transaction History</span>
                            <p className="text-sm text-muted-foreground mt-1">
                              Keep all movement and transaction records for audit purposes
                            </p>
                          </div>
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                        <Checkbox
                          id="notifyStakeholders"
                          checked={archivalData.notifyStakeholders}
                          onCheckedChange={(checked) => setArchivalData(prev => ({ 
                            ...prev, 
                            notifyStakeholders: Boolean(checked) 
                          }))}
                        />
                        <Label htmlFor="notifyStakeholders" className="flex-1">
                          <div>
                            <span className="font-medium text-foreground">Notify Stakeholders</span>
                            <p className="text-sm text-muted-foreground mt-1">
                              Send notifications to relevant team members about this archive action
                            </p>
                          </div>
                        </Label>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Additional Options</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Replacement SKU (if applicable)</Label>
                        <div className="relative mt-1">
                          <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <input
                            type="text"
                            value={archivalData.replacementSku || ''}
                            onChange={(e) => setArchivalData(prev => ({ ...prev, replacementSku: e.target.value }))}
                            placeholder="Enter replacement SKU..."
                            className="pl-10 w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Transfer Location (if applicable)</Label>
                        <div className="relative mt-1">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <input
                            type="text"
                            value={archivalData.transferLocation || ''}
                            onChange={(e) => setArchivalData(prev => ({ ...prev, transferLocation: e.target.value }))}
                            placeholder="Enter transfer location..."
                            className="pl-10 w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Archive Notes</Label>
                    <Textarea
                      value={archivalData.notes || ''}
                      onChange={(e) => setArchivalData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Add any additional notes about why this item is being archived..."
                      className="mt-1 min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 2 && selectedReason && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Business Impact Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert className={`${
                    impactLevel.level === 'Critical' ? 'border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20' :
                    impactLevel.level === 'High' ? 'border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20' :
                    impactLevel.level === 'Medium' ? 'border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20' :
                    'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20'
                  }`}>
                    <AlertTriangle className={`w-4 h-4 ${impactLevel.color}`} />
                    <AlertDescription>
                      <p className={`font-medium ${impactLevel.color}`}>
                        {impactLevel.level} Impact Level
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {impactLevel.description}
                      </p>
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border border-border">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Current Item Statistics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Current Stock:</span>
                          <span className="font-medium">{mockItem.currentStock} units</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Movements:</span>
                          <span className="font-medium">{mockItem.totalMovements}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Monthly Sales Avg:</span>
                          <span className="font-medium">{mockItem.averageMonthlySales} units</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Days Since Created:</span>
                          <span className="font-medium">
                            {Math.floor((new Date().getTime() - new Date(mockItem.createdDate).getTime()) / (1000 * 3600 * 24))} days
                          </span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border border-border">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Archive Implications</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Pause className="w-4 h-4 text-orange-600 mt-0.5" />
                          <div>
                            <p className="font-medium">Item becomes inactive</p>
                            <p className="text-muted-foreground">No longer available for new orders</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Database className="w-4 h-4 text-blue-600 mt-0.5" />
                          <div>
                            <p className="font-medium">Data preservation</p>
                            <p className="text-muted-foreground">Historical data maintained for reporting</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <RotateCcw className="w-4 h-4 text-green-600 mt-0.5" />
                          <div>
                            <p className="font-medium">Reversible action</p>
                            <p className="text-muted-foreground">Can be restored if needed</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {selectedReason.impact.startsWith('Critical') && (
                    <Alert className="border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <AlertDescription>
                        <p className="font-medium text-red-800 dark:text-red-400">Critical Impact Warning</p>
                        <p className="text-sm text-red-700 mt-1">
                          This archive action may have significant business implications. Please ensure:
                        </p>
                        <ul className="text-sm text-red-700 mt-2 ml-4 list-disc">
                          <li>All stakeholders have been notified</li>
                          <li>Alternative solutions have been identified</li>
                          <li>Merchant impact has been assessed</li>
                          <li>Proper documentation is in place</li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            )}

            {currentStep === 3 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Confirm Archive Action
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Item to Archive</Label>
                        <p className="font-medium text-foreground">{mockItem.name}</p>
                        <p className="text-sm text-muted-foreground">{mockItem.sku}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Archive Reason</Label>
                        <p className="text-foreground">
                          {selectedReason?.label || archivalData.reason}
                        </p>
                        {archivalData.customReason && (
                          <p className="text-sm text-muted-foreground mt-1">{archivalData.customReason}</p>
                        )}
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Impact Level</Label>
                        <Badge className={`${
                          impactLevel.level === 'Critical' ? 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' :
                          impactLevel.level === 'High' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                          impactLevel.level === 'Medium' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                          'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400'
                        }`}>
                          {impactLevel.level}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Final Stock</Label>
                        <p className="text-foreground">{mockItem.currentStock} units</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Processed By</Label>
                        <p className="text-foreground">{getCurrentUserName()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Archive Options</Label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {archivalData.preserveData && (
                            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 text-xs">Data Preserved</Badge>
                          )}
                          {archivalData.preserveHistory && (
                            <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs">History Preserved</Badge>
                          )}
                          {archivalData.notifyStakeholders && (
                            <Badge className="bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 text-xs">Stakeholders Notified</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {archivalData.notes && (
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Archive Notes</Label>
                      <div className="mt-1 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-foreground">{archivalData.notes}</p>
                      </div>
                    </div>
                  )}

                  <Alert className="border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20">
                    <Info className="w-4 h-4 text-orange-600" />
                    <AlertDescription>
                      <p className="font-medium text-orange-800 dark:text-orange-400">Final Confirmation Required</p>
                      <p className="text-sm text-orange-700 mt-1">
                        Once archived, this item will be removed from active inventory listings. 
                        You can restore it later if needed through the archive management interface.
                      </p>
                    </AlertDescription>
                  </Alert>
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
              className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 text-white hover:opacity-90"
              onClick={handleNext}
              disabled={
                (currentStep === 0 && !archivalData.reason) ||
                (currentStep === 0 && archivalData.reason === 'other' && !archivalData.customReason)
              }
            >
              Next
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </Button>
          ) : (
            <Button 
              className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 text-white hover:opacity-90"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <RotateCcw className="w-4 h-4 mr-2 animate-spin" />
                  Archiving Item...
                </>
              ) : (
                <>
                  <Archive className="w-4 h-4 mr-2" />
                  Archive Item
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
