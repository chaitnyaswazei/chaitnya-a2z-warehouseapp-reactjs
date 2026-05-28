import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Alert, AlertDescription } from "../../ui/alert";
import { Separator } from "../../ui/separator";
import {
  RefreshCw,
  Package,
  Plus,
  Minus,
  AlertTriangle,
  CheckCircle,
  Calculator,
  Clipboard,
  FileText,
  TrendingUp,
  TrendingDown,
  User,
  Calendar,
  MapPin,
  Save,
  RotateCcw,
  Info,
  Target,
  History
} from "lucide-react";
import { UserRole } from "../../../App";

interface SelectedItem {
  name: string;
  sku: string;
  location: string;
  quantity: number;
  status: string;
  category?: string;
  minStock?: number;
  maxStock?: number;
}

interface UpdateStockFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: SelectedItem | null;
}

interface StockAdjustment {
  type: 'increase' | 'decrease' | 'set';
  quantity: number;
  reason: string;
  customReason?: string;
  batchNumber?: string;
  expiryDate?: string;
  cost?: number;
  supplier?: string;
  notes?: string;
}

export function UpdateStockFlow({ onBack, onClose, currentRole, selectedItem }: UpdateStockFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [adjustment, setAdjustment] = useState<StockAdjustment>({
    type: 'increase',
    quantity: 0,
    reason: '',
    notes: ''
  });

  const mockItem = selectedItem || {
    name: "POS Terminal Pro",
    sku: "PT-PRO-2024",
    currentStock: 45,
    location: "Zone A, Bin 15",
    minThreshold: 10,
    maxThreshold: 100,
    avgCost: 450,
    supplier: "TechCorp Inc."
  };

  const adjustmentReasons = {
    increase: [
      { value: 'receiving', label: 'New Stock Received', description: 'Items received from supplier' },
      { value: 'return', label: 'Merchant Return', description: 'Items returned by merchant' },
      { value: 'found', label: 'Found Missing Items', description: 'Previously lost items discovered' },
      { value: 'transfer-in', label: 'Transfer In', description: 'Items transferred from another location' },
      { value: 'correction', label: 'Count Correction', description: 'Physical count adjustment' },
      { value: 'other', label: 'Other', description: 'Custom reason (specify below)' }
    ],
    decrease: [
      { value: 'sold', label: 'Items Sold', description: 'Items sold to merchants' },
      { value: 'damaged', label: 'Damaged/Defective', description: 'Items damaged or defective' },
      { value: 'expired', label: 'Expired Items', description: 'Items past expiration date' },
      { value: 'transfer-out', label: 'Transfer Out', description: 'Items transferred to another location' },
      { value: 'theft', label: 'Theft/Loss', description: 'Items lost or stolen' },
      { value: 'correction', label: 'Count Correction', description: 'Physical count adjustment' },
      { value: 'other', label: 'Other', description: 'Custom reason (specify below)' }
    ]
  };

  const steps = [
    { id: 'type', title: 'Adjustment Type', description: 'Select adjustment method' },
    { id: 'quantity', title: 'Quantity & Reason', description: 'Enter quantity and reason' },
    { id: 'details', title: 'Additional Details', description: 'Add supplementary information' },
    { id: 'confirm', title: 'Review & Confirm', description: 'Review all changes' }
  ];

  const getCurrentUserName = (): string => {
    switch (currentRole) {
      case "fulfillment-staff": return "John Smith";
      case "warehouse-manager": return "Sarah Johnson";
      case "super-admin": return "Mike Chen";
      default: return "Warehouse Staff";
    }
  };

  const calculateNewStock = (): number => {
    switch (adjustment.type) {
      case 'increase':
        return mockItem.currentStock + adjustment.quantity;
      case 'decrease':
        return Math.max(0, mockItem.currentStock - adjustment.quantity);
      case 'set':
        return adjustment.quantity;
      default:
        return mockItem.currentStock;
    }
  };

  const getStockStatus = (newStock: number): { status: string; color: string; message: string } => {
    if (newStock <= 0) {
      return { status: 'Out of Stock', color: 'text-red-600', message: 'Item will be out of stock' };
    } else if (newStock < mockItem.minThreshold) {
      return { status: 'Low Stock', color: 'text-orange-600', message: 'Below minimum threshold' };
    } else if (newStock > mockItem.maxThreshold) {
      return { status: 'Overstock', color: 'text-yellow-600', message: 'Above maximum threshold' };
    } else {
      return { status: 'Normal', color: 'text-green-600', message: 'Within normal range' };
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

  const newStock = calculateNewStock();
  const stockStatus = getStockStatus(newStock);

  if (submitted) {
    return (
      <div className="flex flex-col h-full">
        {/* Success Header */}
        <div className="flex-shrink-0 border-b bg-card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Stock Updated Successfully</h1>
                <p className="text-sm text-muted-foreground">
                  {mockItem.name} inventory has been updated
                </p>
              </div>
            </div>
            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
              <CheckCircle className="w-3 h-3 mr-1" />
              Complete
            </Badge>
          </div>
        </div>

        {/* Success Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              {/* Success Alert */}
              <Alert className="border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <AlertDescription>
                  <p className="font-medium text-green-800 dark:text-green-400 mb-2">
                    ✅ Stock adjustment completed successfully!
                  </p>
                  <p className="text-sm text-green-700">
                    The inventory has been updated and all relevant systems have been notified.
                  </p>
                </AlertDescription>
              </Alert>

              {/* Updated Stock Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border border-border/60 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Previous Stock</p>
                        <p className="text-2xl font-bold text-muted-foreground">
                          {mockItem.currentStock}
                        </p>
                      </div>
                      <History className="w-8 h-8 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-700">Current Stock</p>
                        <p className="text-2xl font-bold text-blue-900">
                          {newStock}
                        </p>
                      </div>
                      <Package className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-green-700">Change</p>
                        <p className={`text-2xl font-bold ${
                          adjustment.type === 'increase' ? 'text-green-900' : 
                          adjustment.type === 'decrease' ? 'text-red-900' : 'text-blue-900'
                        }`}>
                          {adjustment.type === 'increase' ? '+' : adjustment.type === 'decrease' ? '-' : ''}
                          {adjustment.type === 'set' ? newStock - mockItem.currentStock : adjustment.quantity}
                        </p>
                      </div>
                      {adjustment.type === 'increase' ? (
                        <TrendingUp className="w-8 h-8 text-green-600" />
                      ) : adjustment.type === 'decrease' ? (
                        <TrendingDown className="w-8 h-8 text-red-600" />
                      ) : (
                        <Target className="w-8 h-8 text-blue-600" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Adjustment Details */}
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Adjustment Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Adjustment Type</Label>
                        <p className="text-foreground capitalize">{adjustment.type}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Reason</Label>
                        <p className="text-foreground">
                          {adjustmentReasons[adjustment.type as 'increase' | 'decrease']?.find(r => r.value === adjustment.reason)?.label || adjustment.reason}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Quantity Adjusted</Label>
                        <p className="text-foreground">{adjustment.quantity} units</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Processed By</Label>
                        <p className="text-foreground">{getCurrentUserName()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Date & Time</Label>
                        <p className="text-foreground">{new Date().toLocaleString()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">New Stock Status</Label>
                        <Badge className={`${
                          stockStatus.status === 'Normal' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' :
                          stockStatus.status === 'Low Stock' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                          stockStatus.status === 'Overstock' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                          'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'
                        }`}>
                          {stockStatus.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {adjustment.notes && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Notes</Label>
                      <div className="mt-1 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-foreground">{adjustment.notes}</p>
                      </div>
                    </div>
                  )}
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
              View Transaction Log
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

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <RefreshCw className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Update Stock</h1>
                <p className="text-sm text-muted-foreground">
                  Adjust inventory levels for {mockItem.name}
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
              <div className={`flex items-center gap-2 ${index <= currentStep ? 'text-blue-600' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index < currentStep 
                    ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' 
                    : index === currentStep 
                    ? 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400' 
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
            <Card className="border border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="w-8 h-8 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-blue-900">{mockItem.name}</h3>
                      <p className="text-sm text-blue-700">{mockItem.sku} • {mockItem.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-700">Current Stock</p>
                    <p className="text-2xl font-bold text-blue-900">{mockItem.currentStock}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step Content */}
            {currentStep === 0 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="w-4 h-4" />
                    Select Adjustment Type
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup 
                    value={adjustment.type} 
                    onValueChange={(value: 'increase' | 'decrease' | 'set') => setAdjustment(prev => ({ ...prev, type: value }))}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-3 border rounded-lg">
                        <RadioGroupItem value="increase" id="increase" />
                        <Label htmlFor="increase" className="flex-1 cursor-pointer">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Plus className="w-4 h-4 text-green-600" />
                              <div>
                                <span className="font-medium text-green-700">Increase Stock</span>
                                <p className="text-sm text-muted-foreground">Add items to inventory</p>
                              </div>
                            </div>
                          </div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-3 p-3 border rounded-lg">
                        <RadioGroupItem value="decrease" id="decrease" />
                        <Label htmlFor="decrease" className="flex-1 cursor-pointer">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Minus className="w-4 h-4 text-red-600" />
                              <div>
                                <span className="font-medium text-red-700">Decrease Stock</span>
                                <p className="text-sm text-muted-foreground">Remove items from inventory</p>
                              </div>
                            </div>
                          </div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-3 p-3 border rounded-lg">
                        <RadioGroupItem value="set" id="set" />
                        <Label htmlFor="set" className="flex-1 cursor-pointer">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Target className="w-4 h-4 text-blue-600" />
                              <div>
                                <span className="font-medium text-blue-700">Set Exact Stock</span>
                                <p className="text-sm text-muted-foreground">Set inventory to specific amount</p>
                              </div>
                            </div>
                          </div>
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            )}

            {currentStep === 1 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clipboard className="w-4 h-4" />
                    Quantity & Reason
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                      {adjustment.type === 'set' ? 'New Stock Level' : 'Quantity to Adjust'}
                    </Label>
                    <Input
                      type="number"
                      value={adjustment.quantity || ''}
                      onChange={(e) => setAdjustment(prev => ({ ...prev, quantity: parseInt(e.target.value) || 0 }))}
                      placeholder="Enter quantity..."
                      className="text-lg"
                      min="0"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      {adjustment.type === 'set' 
                        ? `Current stock: ${mockItem.currentStock}` 
                        : `Current stock: ${mockItem.currentStock} → New stock: ${calculateNewStock()}`
                      }
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground mb-3 block">Reason for Adjustment</Label>
                    <RadioGroup 
                      value={adjustment.reason} 
                      onValueChange={(value) => setAdjustment(prev => ({ ...prev, reason: value }))}
                      className="space-y-2"
                    >
                      {(adjustmentReasons[adjustment.type as 'increase' | 'decrease'] || []).map((reason) => (
                        <div key={reason.value} className="flex items-center space-x-3">
                          <RadioGroupItem value={reason.value} id={reason.value} />
                          <Label htmlFor={reason.value} className="flex-1 cursor-pointer">
                            <div>
                              <span className="font-medium">{reason.label}</span>
                              <p className="text-sm text-muted-foreground">{reason.description}</p>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>

                    {adjustment.reason === 'other' && (
                      <div className="mt-3">
                        <Label className="text-sm font-medium text-muted-foreground">Custom Reason</Label>
                        <Input
                          value={adjustment.customReason || ''}
                          onChange={(e) => setAdjustment(prev => ({ ...prev, customReason: e.target.value }))}
                          placeholder="Please specify the reason..."
                          className="mt-1"
                        />
                      </div>
                    )}
                  </div>

                  {/* Stock Level Warning */}
                  {adjustment.quantity > 0 && (
                    <Alert className={`${
                      stockStatus.status === 'Out of Stock' ? 'border-red-200 dark:border-red-800 bg-transparent dark:bg-red-950/20' :
                      stockStatus.status === 'Low Stock' ? 'border-orange-200 dark:border-orange-800 bg-transparent dark:bg-orange-950/20' :
                      stockStatus.status === 'Overstock' ? 'border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20' :
                      'border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20'
                    }`}>
                      <Info className={`w-4 h-4 ${stockStatus.color}`} />
                      <AlertDescription>
                        <p className={`font-medium ${stockStatus.color}`}>
                          New stock level: {newStock} units ({stockStatus.status})
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {stockStatus.message}
                        </p>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            )}

            {currentStep === 2 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Additional Details (Optional)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Notes</Label>
                    <Textarea
                      value={adjustment.notes || ''}
                      onChange={(e) => setAdjustment(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Add any additional notes about this adjustment..."
                      className="mt-1 min-h-[80px]"
                    />
                  </div>

                  {adjustment.type === 'increase' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Batch Number</Label>
                          <Input
                            value={adjustment.batchNumber || ''}
                            onChange={(e) => setAdjustment(prev => ({ ...prev, batchNumber: e.target.value }))}
                            placeholder="Enter batch number..."
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Unit Cost</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={adjustment.cost || ''}
                            onChange={(e) => setAdjustment(prev => ({ ...prev, cost: parseFloat(e.target.value) || 0 }))}
                            placeholder="0.00"
                            className="mt-1"
                          />
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Supplier</Label>
                        <Input
                          value={adjustment.supplier || ''}
                          onChange={(e) => setAdjustment(prev => ({ ...prev, supplier: e.target.value }))}
                          placeholder="Supplier name..."
                          className="mt-1"
                        />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            {currentStep === 3 && (
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Review & Confirm Changes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Item</Label>
                        <p className="font-medium text-foreground">{mockItem.name}</p>
                        <p className="text-sm text-muted-foreground">{mockItem.sku}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Adjustment Type</Label>
                        <p className="text-foreground capitalize">{adjustment.type}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Quantity</Label>
                        <p className="text-foreground">{adjustment.quantity} units</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Stock Change</Label>
                        <p className="text-lg">
                          <span className="text-muted-foreground">{mockItem.currentStock}</span>
                          <span className="mx-2">→</span>
                          <span className={`font-bold ${stockStatus.color}`}>{newStock}</span>
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">New Status</Label>
                        <Badge className={`${
                          stockStatus.status === 'Normal' ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' :
                          stockStatus.status === 'Low Stock' ? 'bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400' :
                          stockStatus.status === 'Overstock' ? 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' :
                          'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'
                        }`}>
                          {stockStatus.status}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Processed By</Label>
                        <p className="text-foreground">{getCurrentUserName()}</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Reason</Label>
                    <p className="text-foreground">
                      {adjustmentReasons[adjustment.type as 'increase' | 'decrease']?.find(r => r.value === adjustment.reason)?.label || adjustment.reason}
                      {adjustment.customReason && ` - ${adjustment.customReason}`}
                    </p>
                  </div>

                  {adjustment.notes && (
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Notes</Label>
                      <div className="mt-1 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-foreground">{adjustment.notes}</p>
                      </div>
                    </div>
                  )}

                  {(stockStatus.status === 'Out of Stock' || stockStatus.status === 'Low Stock') && (
                    <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                      <AlertTriangle className="w-4 h-4 text-yellow-600" />
                      <AlertDescription>
                        <p className="font-medium text-yellow-800 dark:text-yellow-400">Stock Level Warning</p>
                        <p className="text-sm text-yellow-700">
                          This adjustment will result in {stockStatus.status.toLowerCase()}. Consider reordering soon.
                        </p>
                      </AlertDescription>
                    </Alert>
                  )}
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
              className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              onClick={handleNext}
              disabled={
                (currentStep === 0 && !adjustment.type) ||
                (currentStep === 1 && (!adjustment.quantity || !adjustment.reason))
              }
            >
              Next
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </Button>
          ) : (
            <Button 
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:opacity-90"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <RotateCcw className="w-4 h-4 mr-2 animate-spin" />
                  Updating Stock...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Update Stock
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
