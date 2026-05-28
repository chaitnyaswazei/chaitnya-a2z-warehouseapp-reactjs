import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { ScrollArea } from "../../ui/scroll-area";
import { Textarea } from "../../ui/textarea";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { toast } from "sonner";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  AlertTriangle, 
  Package,
  Camera,
  FileText,
  CheckCircle,
  X,
  User,
  Clock,
  MapPin,
  DollarSign,
  Upload,
  Eye,
  Shield,
  Phone,
  Mail,
  Calendar,
  Archive,
  Send,
  Save,
  ArrowRight
} from "lucide-react";
import { UserRole } from "../../../App";

interface Order {
  id: string;
  orderNumber: string;
  merchant: string;
  items?: Array<{
    id: string;
    sku: string;
    name: string;
    quantity: number;
  }>;
}

interface DamageReportFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  currentRole: UserRole;
}

export function DamageReportFlow({ open, onOpenChange, order, currentRole }: DamageReportFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [reportType, setReportType] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [damageDetails, setDamageDetails] = useState("");
  const [damagePhotos, setDamagePhotos] = useState<string[]>([]);
  const [reporterInfo, setReporterInfo] = useState({
    name: "John Smith",
    id: "EMP-001",
    location: "Zone A",
    timestamp: new Date().toISOString(),
    contact: "john.smith@a2zpos.com",
    phone: "+1 (555) 123-4567"
  });
  const [immediateAction, setImmediateAction] = useState("");
  const [rootCause, setRootCause] = useState("");
  const [preventiveMeasures, setPreventiveMeasures] = useState("");
  const [urgencyLevel, setUrgencyLevel] = useState("medium");
  const [affectsShipping, setAffectsShipping] = useState(false);
  const [notifyManager, setNotifyManager] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  if (!open || !order) return null;

  // Mock order items
  const orderItems = [
    {
      id: "SKU-001",
      name: "POS Terminal Model X200",
      quantity: 2,
      value: 899.99,
      location: "A-12-C",
      condition: "New"
    },
    {
      id: "SKU-002", 
      name: "Receipt Printer TP-80",
      quantity: 3,
      value: 249.99,
      location: "B-05-A",
      condition: "New"
    },
    {
      id: "SKU-003",
      name: "Barcode Scanner BS-100",
      quantity: 1,
      value: 199.99,
      location: "A-08-B",
      condition: "New"
    }
  ];

  const reportTypes = [
    { value: "physical-damage", label: "Physical Damage", description: "Broken, cracked, or physically damaged items" },
    { value: "missing-items", label: "Missing Items", description: "Items not found in expected location" },
    { value: "packaging-damage", label: "Packaging Damage", description: "Damaged packaging affecting product integrity" },
    { value: "water-damage", label: "Water Damage", description: "Items damaged by water or moisture" },
    { value: "defective", label: "Manufacturing Defect", description: "Items with manufacturing defects" },
    { value: "tampering", label: "Evidence of Tampering", description: "Items showing signs of tampering or theft" }
  ];

  const immediateActions = [
    { value: "quarantine", label: "Quarantine Item(s)" },
    { value: "replace", label: "Request Replacement" },
    { value: "repair", label: "Send for Repair" },
    { value: "investigate", label: "Further Investigation Required" },
    { value: "dispose", label: "Dispose Safely" },
    { value: "return-supplier", label: "Return to Supplier" }
  ];

  const handleItemSelection = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems(prev => [...prev, itemId]);
    } else {
      setSelectedItems(prev => prev.filter(id => id !== itemId));
    }
  };

  const handlePhotoUpload = () => {
    // Mock photo upload
    const newPhoto = `photo-${Date.now()}.jpg`;
    setDamagePhotos(prev => [...prev, newPhoto]);
  };

  const getTotalValue = () => {
    return selectedItems.reduce((total, itemId) => {
      const item = orderItems.find(i => i.id === itemId);
      return total + (item ? item.value * item.quantity : 0);
    }, 0);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Issue Type
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {reportTypes.map((type) => (
                  <div 
                    key={type.value}
                    className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-sm ${
                      reportType === type.value
                        ? 'border-red-500 bg-transparent dark:bg-red-950/20 shadow-md'
                        : 'border-border hover:border-border'
                    }`}
                    onClick={() => setReportType(type.value)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground">{type.label}</div>
                        <div className="text-sm text-muted-foreground mt-1">{type.description}</div>
                      </div>
                      {reportType === type.value && (
                        <CheckCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Reporter Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Employee:</span>
                      <span className="font-medium">{reporterInfo.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ID:</span>
                      <span className="font-medium">{reporterInfo.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium">{reporterInfo.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contact:</span>
                      <span className="font-medium">{reporterInfo.contact}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Report Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="urgency">Urgency Level</Label>
                    <Select value={urgencyLevel} onValueChange={setUrgencyLevel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low - No immediate impact</SelectItem>
                        <SelectItem value="medium">Medium - Some impact</SelectItem>
                        <SelectItem value="high">High - Significant impact</SelectItem>
                        <SelectItem value="critical">Critical - Order stopped</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="affects-shipping" 
                        checked={affectsShipping}
                        onCheckedChange={(checked) => setAffectsShipping(checked === true)}
                      />
                      <Label htmlFor="affects-shipping" className="text-sm">
                        Affects shipping schedule
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="notify-manager" 
                        checked={notifyManager}
                        onCheckedChange={(checked) => setNotifyManager(checked === true)}
                      />
                      <Label htmlFor="notify-manager" className="text-sm">
                        Notify warehouse manager immediately
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <AsyncDataContainer
                  isLoading={isLoading}
                >
                  <div className="space-y-3">
                    {orderItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 border rounded-lg">
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onCheckedChange={(checked) => handleItemSelection(item.id, checked as boolean)}
                        />
                        <div className="w-12 h-12 bg-card rounded border flex items-center justify-center">
                          <Package className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-foreground">{item.name}</div>
                          <div className="text-sm text-muted-foreground">
                            SKU: {item.id} | Qty: {item.quantity} | Location: {item.location}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Value: ${item.value} each | Total: ${(item.value * item.quantity).toFixed(2)}
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {item.condition}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </AsyncDataContainer>

                {selectedItems.length > 0 && (
                  <div className="mt-4 p-3 bg-transparent dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <div className="text-sm font-medium text-red-900">
                      Selected Items: {selectedItems.length}
                    </div>
                    <div className="text-sm text-red-700">
                      Total Value at Risk: ${getTotalValue().toFixed(2)}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="damageDetails">Detailed Description</Label>
                  <Textarea
                    id="damageDetails"
                    placeholder="Describe the damage, how it was discovered, and any relevant circumstances..."
                    value={damageDetails}
                    onChange={(e) => setDamageDetails(e.target.value)}
                    rows={4}
                  />
                </div>

                <div>
                  <Label>Root Cause (if known)</Label>
                  <Select value={rootCause} onValueChange={setRootCause}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select possible cause" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="handling">Poor Handling</SelectItem>
                      <SelectItem value="packaging">Inadequate Packaging</SelectItem>
                      <SelectItem value="transport">Transport Damage</SelectItem>
                      <SelectItem value="storage">Storage Conditions</SelectItem>
                      <SelectItem value="equipment">Equipment Malfunction</SelectItem>
                      <SelectItem value="human-error">Human Error</SelectItem>
                      <SelectItem value="supplier">Supplier Issue</SelectItem>
                      <SelectItem value="unknown">Unknown</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Photo Documentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {damagePhotos.map((photo, index) => (
                      <div key={index} className="aspect-video bg-muted rounded border flex items-center justify-center">
                        <div className="text-center">
                          <Camera className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                          <div className="text-xs text-muted-foreground">{photo}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={handlePhotoUpload}>
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload File
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Immediate Action</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Action Taken</Label>
                  <Select value={immediateAction} onValueChange={setImmediateAction}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select action taken" />
                    </SelectTrigger>
                    <SelectContent>
                      {immediateActions.map((action) => (
                        <SelectItem key={action.value} value={action.value}>
                          {action.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="preventiveMeasures">Preventive Measures</Label>
                  <Textarea
                    id="preventiveMeasures"
                    placeholder="Suggest measures to prevent similar issues in the future..."
                    value={preventiveMeasures}
                    onChange={(e) => setPreventiveMeasures(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        const reportId = `DMG-${Date.now().toString().slice(-6)}`;
        return (
          <div className="space-y-6">
            <Card className="border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800 dark:text-green-400">
                  <CheckCircle className="w-5 h-5" />
                  Report Ready for Submission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Report ID:</span>
                      <span className="font-medium">{reportId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium">
                        {reportTypes.find(t => t.value === reportType)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Priority:</span>
                      <Badge className={`text-xs ${getUrgencyColor()}`}>
                        {urgencyLevel.charAt(0).toUpperCase() + urgencyLevel.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Items Affected:</span>
                      <span className="font-medium">{selectedItems.length}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Value:</span>
                      <span className="font-medium text-red-600">${getTotalValue().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Photos:</span>
                      <span className="font-medium">{damagePhotos.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Action Taken:</span>
                      <span className="font-medium">
                        {immediateActions.find(a => a.value === immediateAction)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Affects Shipping:</span>
                      <span className={`font-medium ${affectsShipping ? 'text-red-600' : 'text-green-600'}`}>
                        {affectsShipping ? 'Yes' : 'No'}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Timeline & Next Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-transparent dark:bg-green-950/200 rounded-full"></div>
                      <div>
                        <div className="font-medium">Report Submitted</div>
                        <div className="text-muted-foreground">Now</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-transparent dark:bg-yellow-950/200 rounded-full"></div>
                      <div>
                        <div className="font-medium">Manager Review</div>
                        <div className="text-muted-foreground">Within 2 hours</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-transparent dark:bg-blue-950/200 rounded-full"></div>
                      <div>
                        <div className="font-medium">Investigation (if needed)</div>
                        <div className="text-muted-foreground">1-2 business days</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-transparent dark:bg-purple-950/200 rounded-full"></div>
                      <div>
                        <div className="font-medium">Resolution & Closure</div>
                        <div className="text-muted-foreground">3-5 business days</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Report confirmation email sent</span>
                    </div>
                    {notifyManager && (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Warehouse manager notified</span>
                      </div>
                    )}
                    {affectsShipping && (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-orange-600" />
                        <span>Dispatch team alerted</span>
                      </div>
                    )}
                    {urgencyLevel === "critical" && (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-red-600" />
                        <span>Emergency escalation triggered</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Need Immediate Help?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Supervisor
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Eye className="w-4 h-4 mr-2" />
                    Track This Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const handleCompleteReport = () => {
    const reportId = `DMG-${Date.now().toString().slice(-6)}`;
    toast.success("Damage report submitted successfully!", {
      description: `Report ${reportId} has been created and sent for review`
    });
    onOpenChange(false);
  };

  const getUrgencyColor = () => {
    switch (urgencyLevel) {
      case "low": return "text-green-600 bg-transparent dark:bg-green-950/30";
      case "medium": return "text-yellow-600 bg-transparent dark:bg-yellow-950/30";
      case "high": return "text-orange-600 bg-transparent dark:bg-orange-950/30";
      case "critical": return "text-red-600 bg-transparent dark:bg-red-950/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  return (
    <UnifiedDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Damage & Issue Report"
      description={`Report issues for Order ${order?.id}`}
      maxWidth="3xl"
    >
      <div className="space-y-6">
        {/* Report Header with Priority */}
        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Damage & Issue Report
                    <Badge className={`text-xs ${getUrgencyColor()}`}>
                      {urgencyLevel.charAt(0).toUpperCase() + urgencyLevel.slice(1)} Priority
                    </Badge>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Order {order?.id} • {orderItems.length} items • {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Reporter</div>
                <div className="font-medium">{reporterInfo.name}</div>
                <div className="text-xs text-muted-foreground">{reporterInfo.location}</div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Progress Steps */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              {[
                { step: 1, label: "Type", icon: AlertTriangle },
                { step: 2, label: "Items", icon: Package },
                { step: 3, label: "Details", icon: FileText },
                { step: 4, label: "Submit", icon: Send }
              ].map(({ step, label, icon: Icon }) => (
                <div key={step} className="flex items-center">
                  <div className={`relative w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= step 
                      ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg' 
                      : 'bg-gray-200 text-muted-foreground'
                  }`}>
                    <Icon className="w-5 h-5" />
                    {currentStep > step && (
                      <CheckCircle className="absolute -top-1 -right-1 w-4 h-4 bg-transparent dark:bg-green-950/200 text-white rounded-full" />
                    )}
                  </div>
                  {step < 4 && (
                    <div className={`w-16 h-1 mx-2 rounded ${
                      currentStep > step ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Report Type</span>
              <span>Select Items</span>
              <span>Add Details</span>
              <span>Submit Report</span>
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {renderStepContent()}
        </div>

        {/* Enhanced Footer */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Started: {new Date(reporterInfo.timestamp).toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{reporterInfo.location}</span>
            </div>
          </div>
          
          <div className="flex gap-3">
            {currentStep > 1 && (
              <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                Previous
              </Button>
            )}
            
            {currentStep < 4 ? (
              <Button 
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={
                  (currentStep === 1 && !reportType) ||
                  (currentStep === 2 && selectedItems.length === 0) ||
                  (currentStep === 3 && (!damageDetails || !immediateAction))
                }
                className="bg-gradient-to-r from-red-500 to-red-600 text-white hover:opacity-90"
              >
                {currentStep === 1 ? "Continue" : 
                 currentStep === 2 ? "Add Details" :
                 "Review & Submit"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Draft
                </Button>
                <Button 
                  onClick={handleCompleteReport}
                  className="bg-gradient-to-r from-red-500 to-red-600 text-white hover:opacity-90 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Report
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </UnifiedDialog>
  );
}
