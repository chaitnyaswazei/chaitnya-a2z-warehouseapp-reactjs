import { useState, useEffect } from "react";
import {
  CheckCircle,
  ArrowLeft,
  Package,
  MapPin,
  Camera,
  Calendar,
  Clock,
  User,
  AlertTriangle,
  FileText,
  Barcode,
  Badge as BadgeIcon,
  Star,
  Info,
  Upload,
  Trash2,
  RotateCw,
  Save,
  Send,
  Eye,
  Shield,
  TrendingUp,
  Target,
  Activity,
  Zap,
  Award
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Alert, AlertDescription } from "../../ui/alert";
import { Label } from "../../ui/label";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Checkbox } from "../../ui/checkbox";
import { Separator } from "../../ui/separator";
import { UserRole } from "../../../App";

interface SelectedItem {
  name: string;
  sku: string;
  location: string;
  quantity: number;
  status: string;
  lastSeen?: string;
  category?: string;
}

interface MarkAsFoundFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  selectedItem: SelectedItem | null;
}

interface VerificationData {
  foundAt: string;
  condition: 'excellent' | 'good' | 'fair' | 'damaged';
  quantity: number;
  verifiedBy: string;
  timestamp: string;
  notes: string;
  photos: string[];
  barcodeVerified: boolean;
  locationVerified: boolean;
  requiresFollowUp: boolean;
  issuesFound: string[];
  confidence: number;
}

interface CompletionMetrics {
  timeToFind: string;
  accuracy: number;
  efficiency: string;
  steps: number;
}

export function MarkAsFoundFlow({ onBack, onClose, currentRole, selectedItem }: MarkAsFoundFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [verificationData, setVerificationData] = useState<VerificationData>({
    foundAt: new Date().toLocaleString(),
    condition: 'excellent',
    quantity: selectedItem?.quantity || 1,
    verifiedBy: getCurrentUserName(),
    timestamp: new Date().toISOString(),
    notes: '',
    photos: [],
    barcodeVerified: false,
    locationVerified: false,
    requiresFollowUp: false,
    issuesFound: [],
    confidence: 95
  });

  const [completionMetrics, setCompletionMetrics] = useState<CompletionMetrics>({
    timeToFind: "2m 45s",
    accuracy: 98,
    efficiency: "Excellent",
    steps: 847
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function getCurrentUserName(): string {
    // In a real app, this would come from authentication context
    switch (currentRole) {
      case "fulfillment-staff": return "John Smith";
      case "warehouse-manager": return "Sarah Johnson";
      case "super-admin": return "Mike Chen";
      default: return "Warehouse Staff";
    }
  }

  const steps = [
    {
      id: 'verify',
      title: 'Verify Item',
      description: 'Confirm item details and location'
    },
    {
      id: 'condition',
      title: 'Assess Condition',
      description: 'Check item condition and quantity'
    },
    {
      id: 'document',
      title: 'Document Findings',
      description: 'Add notes and photos if needed'
    },
    {
      id: 'confirm',
      title: 'Confirm & Submit',
      description: 'Review and submit verification'
    }
  ];

  const conditionOptions = [
    { value: 'excellent', label: 'Excellent', description: 'Perfect condition, no issues', color: 'text-green-600' },
    { value: 'good', label: 'Good', description: 'Minor wear, fully functional', color: 'text-blue-600' },
    { value: 'fair', label: 'Fair', description: 'Noticeable wear, requires attention', color: 'text-yellow-600' },
    { value: 'damaged', label: 'Damaged', description: 'Significant damage, unusable', color: 'text-red-600' }
  ];

  const commonIssues = [
    'Packaging damaged',
    'Missing accessories',
    'Incorrect quantity',
    'Wrong location',
    'Barcode unreadable',
    'Expiry date concerns',
    'Quality control issue',
    'Documentation mismatch'
  ];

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
    
    // Simulate API submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handlePhotoCapture = () => {
    // Simulate photo capture
    const newPhoto = `photo_${Date.now()}.jpg`;
    setVerificationData(prev => ({
      ...prev,
      photos: [...prev.photos, newPhoto]
    }));
  };

  const handleBarcodeVerification = () => {
    setVerificationData(prev => ({
      ...prev,
      barcodeVerified: !prev.barcodeVerified,
      confidence: !prev.barcodeVerified ? Math.min(100, prev.confidence + 5) : Math.max(80, prev.confidence - 5)
    }));
  };

  const handleLocationVerification = () => {
    setVerificationData(prev => ({
      ...prev,
      locationVerified: !prev.locationVerified,
      confidence: !prev.locationVerified ? Math.min(100, prev.confidence + 3) : Math.max(80, prev.confidence - 3)
    }));
  };

  const handleIssueToggle = (issue: string) => {
    setVerificationData(prev => ({
      ...prev,
      issuesFound: prev.issuesFound.includes(issue)
        ? prev.issuesFound.filter(i => i !== issue)
        : [...prev.issuesFound, issue],
      requiresFollowUp: prev.issuesFound.includes(issue) 
        ? prev.issuesFound.length > 1 
        : true
    }));
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'good': return 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'fair': return 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'damaged': return 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      default: return 'bg-muted text-foreground border-border';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 95) return 'text-green-600';
    if (confidence >= 85) return 'text-blue-600';
    if (confidence >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (submitted) {
    return (
      <div className="flex flex-col h-full bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        {/* Success Header */}
        <div className="flex-shrink-0 border-b bg-white/80 backdrop-blur-sm">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Item Successfully Marked as Found</h1>
                <p className="text-sm text-muted-foreground">
                  Verification completed for {selectedItem?.name}
                </p>
              </div>
            </div>
            <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">
              <Award className="w-3 h-3 mr-1" />
              Task Complete
            </Badge>
          </div>
        </div>

        {/* Success Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              {/* Success Message */}
              <Alert className="border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <AlertDescription>
                  <p className="font-medium text-green-800 dark:text-green-400 mb-2">
                    ✅ Item verification completed successfully!
                  </p>
                  <p className="text-sm text-green-700">
                    Your findings have been recorded and the item status has been updated in the system.
                  </p>
                </AlertDescription>
              </Alert>

              {/* Completion Summary */}
              <Card className="border border-green-200 dark:border-green-800/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-800 dark:text-green-400">
                    <Target className="w-4 h-4" />
                    Completion Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Clock className="w-6 h-6 text-green-600" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">Time to Complete</p>
                      <p className="text-lg font-bold text-foreground">{completionMetrics.timeToFind}</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                        <TrendingUp className="w-6 h-6 text-blue-600" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">Accuracy</p>
                      <p className="text-lg font-bold text-foreground">{completionMetrics.accuracy}%</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-transparent dark:bg-purple-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Zap className="w-6 h-6 text-purple-600" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">Efficiency</p>
                      <p className="text-lg font-bold text-foreground">{completionMetrics.efficiency}</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-transparent dark:bg-orange-950/30 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Activity className="w-6 h-6 text-orange-600" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">Steps Taken</p>
                      <p className="text-lg font-bold text-foreground">{completionMetrics.steps}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Verification Details */}
              <Card className="border border-border/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Verification Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Item Condition</Label>
                        <Badge className={`mt-1 ${getConditionColor(verificationData.condition)}`}>
                          {verificationData.condition.charAt(0).toUpperCase() + verificationData.condition.slice(1)}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Quantity Verified</Label>
                        <p className="text-foreground">{verificationData.quantity} units</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Verification Confidence</Label>
                        <p className={`font-semibold ${getConfidenceColor(verificationData.confidence)}`}>
                          {verificationData.confidence}%
                        </p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Verified By</Label>
                        <p className="text-foreground">{verificationData.verifiedBy}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Date & Time</Label>
                        <p className="text-foreground">{verificationData.foundAt}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Photos Captured</Label>
                        <p className="text-foreground">{verificationData.photos.length} photos</p>
                      </div>
                    </div>
                  </div>

                  {verificationData.notes && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Notes</Label>
                      <div className="mt-1 p-3 bg-muted rounded-lg">
                        <p className="text-sm text-foreground">{verificationData.notes}</p>
                      </div>
                    </div>
                  )}

                  {verificationData.issuesFound.length > 0 && (
                    <div className="mt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Issues Identified</Label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {verificationData.issuesFound.map((issue, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            {issue}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Next Actions */}
              <Card className="border border-blue-200 dark:border-blue-800/60 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    What's Next?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center">
                        <Package className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Continue with next task</p>
                        <p className="text-sm text-muted-foreground">Check your task list for the next assignment</p>
                      </div>
                    </div>
                    
                    {verificationData.requiresFollowUp && (
                      <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-yellow-950/20 rounded-lg">
                        <div className="w-8 h-8 bg-transparent dark:bg-yellow-950/30 rounded-full flex items-center justify-center">
                          <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Follow-up required</p>
                          <p className="text-sm text-muted-foreground">Issues identified require manager attention</p>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3 p-3 bg-transparent dark:bg-green-950/20 rounded-lg">
                      <div className="w-8 h-8 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Performance updated</p>
                        <p className="text-sm text-muted-foreground">Your task completion metrics have been recorded</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </div>

        {/* Footer Actions */}
        <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm p-4">
          <div className="flex items-center justify-between max-w-none mx-auto">
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                Item marked as found successfully
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                View Report
              </Button>
              <Button variant="outline" size="sm">
                <Send className="w-4 h-4 mr-2" />
                Share Results
              </Button>
              <Button 
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={onClose}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Continue Working
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex-shrink-0 border-b bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between p-6">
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
              <div className="w-10 h-10 bg-gradient-to-br from-[#568EF5] via-[#4B36BF] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Mark as Found</h1>
                <p className="text-sm text-muted-foreground">
                  Verify and record item discovery
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-xs">
              Step {currentStep + 1} of {steps.length}
            </Badge>
            <Badge className={`text-xs ${getConfidenceColor(verificationData.confidence)}`}>
              {verificationData.confidence}% Confidence
            </Badge>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex-shrink-0 border-b bg-white/60">
        <div className="p-4">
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
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Step Content */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <Card className="border border-border/60 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      Item Verification
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Item Name</Label>
                        <p className="text-foreground font-medium">{selectedItem?.name}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">SKU</Label>
                        <p className="text-foreground font-mono">{selectedItem?.sku}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Expected Location</Label>
                        <p className="text-foreground">{selectedItem?.location}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Expected Quantity</Label>
                        <p className="text-foreground">{selectedItem?.quantity} units</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Verification Checks</h4>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <Barcode className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-foreground">Barcode Verification</p>
                              <p className="text-sm text-muted-foreground">Scan or manually verify barcode</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={verificationData.barcodeVerified}
                              onCheckedChange={handleBarcodeVerification}
                            />
                            <Button size="sm" variant="outline">
                              <Camera className="w-4 h-4 mr-1" />
                              Scan
                            </Button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-foreground">Location Verification</p>
                              <p className="text-sm text-muted-foreground">Confirm item is in expected location</p>
                            </div>
                          </div>
                          <Switch
                            checked={verificationData.locationVerified}
                            onCheckedChange={handleLocationVerification}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <Card className="border border-border/60 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Item Condition Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">Overall Condition</Label>
                      <RadioGroup 
                        value={verificationData.condition} 
                        onValueChange={(value: 'excellent' | 'good' | 'fair' | 'damaged') => setVerificationData(prev => ({ ...prev, condition: value }))}
                        className="space-y-3"
                      >
                        {conditionOptions.map((option) => (
                          <div key={option.value} className="flex items-center space-x-3">
                            <RadioGroupItem value={option.value} id={option.value} />
                            <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                              <div className="flex items-center justify-between">
                                <div>
                                  <span className={`font-medium ${option.color}`}>{option.label}</span>
                                  <p className="text-sm text-muted-foreground">{option.description}</p>
                                </div>
                              </div>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <Separator />

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">Quantity Count</Label>
                      <div className="flex items-center gap-4">
                        <Input
                          type="number"
                          value={verificationData.quantity}
                          onChange={(e) => setVerificationData(prev => ({ ...prev, quantity: parseInt(e.target.value) || 0 }))}
                          className="w-32"
                          min="0"
                        />
                        <span className="text-sm text-muted-foreground">units found</span>
                        {verificationData.quantity !== selectedItem?.quantity && (
                          <Badge variant="outline" className="text-yellow-600 border-yellow-200 dark:border-yellow-800">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Quantity Mismatch
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">Issues Found (if any)</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {commonIssues.map((issue) => (
                          <div key={issue} className="flex items-center space-x-2">
                            <Checkbox
                              id={issue}
                              checked={verificationData.issuesFound.includes(issue)}
                              onCheckedChange={() => handleIssueToggle(issue)}
                            />
                            <Label htmlFor={issue} className="text-sm cursor-pointer">
                              {issue}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <Card className="border border-border/60 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Documentation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-2 block">
                        Additional Notes (Optional)
                      </Label>
                      <Textarea
                        value={verificationData.notes}
                        onChange={(e) => setVerificationData(prev => ({ ...prev, notes: e.target.value }))}
                        placeholder="Add any additional observations, concerns, or notes about the item..."
                        className="min-h-[100px]"
                      />
                    </div>

                    <Separator />

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground mb-3 block">
                        Photo Documentation
                      </Label>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            onClick={handlePhotoCapture}
                            className="flex-1"
                          >
                            <Camera className="w-4 h-4 mr-2" />
                            Capture Photo
                          </Button>
                          <Button variant="outline">
                            <Upload className="w-4 h-4 mr-2" />
                            Upload
                          </Button>
                        </div>

                        {verificationData.photos.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">
                              {verificationData.photos.length} photo(s) captured
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {verificationData.photos.map((photo, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  <Camera className="w-3 h-3 mr-1" />
                                  {photo}
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-auto p-0 ml-1"
                                    onClick={() => setVerificationData(prev => ({
                                      ...prev,
                                      photos: prev.photos.filter((_, i) => i !== index)
                                    }))}
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </Button>
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {verificationData.issuesFound.length > 0 && (
                      <>
                        <Separator />
                        <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                          <AlertTriangle className="w-4 h-4 text-yellow-600" />
                          <AlertDescription>
                            <p className="font-medium text-yellow-800 dark:text-yellow-400 mb-1">
                              Issues Require Follow-up
                            </p>
                            <p className="text-sm text-yellow-700">
                              The identified issues will be flagged for management review and follow-up action.
                            </p>
                          </AlertDescription>
                        </Alert>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <Card className="border border-border/60 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Review & Confirm
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Item</Label>
                          <p className="text-foreground font-medium">{selectedItem?.name}</p>
                          <p className="text-sm text-muted-foreground">{selectedItem?.sku}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Condition</Label>
                          <Badge className={`mt-1 ${getConditionColor(verificationData.condition)}`}>
                            {verificationData.condition.charAt(0).toUpperCase() + verificationData.condition.slice(1)}
                          </Badge>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Quantity Found</Label>
                          <p className="text-foreground">{verificationData.quantity} units</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Verification Status</Label>
                          <div className="space-y-1 mt-1">
                            <div className="flex items-center gap-2">
                              <BadgeIcon className="w-3 h-3" />
                              <span className="text-sm">Barcode: </span>
                              <Badge className={verificationData.barcodeVerified ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'}>
                                {verificationData.barcodeVerified ? 'Verified' : 'Not Verified'}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3 h-3" />
                              <span className="text-sm">Location: </span>
                              <Badge className={verificationData.locationVerified ? 'bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400' : 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400'}>
                                {verificationData.locationVerified ? 'Verified' : 'Not Verified'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Confidence Level</Label>
                          <p className={`font-semibold ${getConfidenceColor(verificationData.confidence)}`}>
                            {verificationData.confidence}%
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Photos</Label>
                          <p className="text-foreground">{verificationData.photos.length} captured</p>
                        </div>
                      </div>
                    </div>

                    {verificationData.notes && (
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Notes</Label>
                        <div className="mt-1 p-3 bg-muted rounded-lg">
                          <p className="text-sm text-foreground">{verificationData.notes}</p>
                        </div>
                      </div>
                    )}

                    {verificationData.issuesFound.length > 0 && (
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Issues Identified</Label>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {verificationData.issuesFound.map((issue, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              {issue}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {verificationData.requiresFollowUp && (
                      <Alert className="border-yellow-200 dark:border-yellow-800 bg-transparent dark:bg-yellow-950/20">
                        <Info className="w-4 h-4 text-yellow-600" />
                        <AlertDescription>
                          <p className="text-yellow-800 dark:text-yellow-400">
                            This item will be flagged for follow-up due to identified issues.
                          </p>
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Footer Actions */}
      <div className="flex-shrink-0 border-t bg-white/80 backdrop-blur-sm p-4">
        <div className="flex items-center justify-between max-w-none mx-auto">
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              {steps[currentStep].title}
            </div>
          </div>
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
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                onClick={handleNext}
              >
                Next
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            ) : (
              <Button 
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:opacity-90"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <RotateCw className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark as Found
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
