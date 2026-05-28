import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { ScrollArea } from "../../ui/scroll-area";
import { Checkbox } from "../../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { UnifiedDialog } from "../../ui/unified-dialog";
import { toast } from "sonner";
import { 
  PackageCheck, 
  Package, 
  Scale, 
  CheckCircle, 
  AlertTriangle, 
  Truck,
  X,
  Camera,
  Printer,
  QrCode,
  Shield,
  FileText,
  Clock,
  ArrowRight,
  Eye,
  Scan,
  Thermometer,
  Weight,
  Ruler,
  BarChart3,
  Timer,
  User,
  MapPin
} from "lucide-react";
import { UserRole } from "../../../App";

interface Order {
  id: string;
  merchantName: string;
  items?: number;
  priority?: string;
  dueDate?: string;
  status?: string;
}

interface OrderPackingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  currentRole: UserRole;
}

export function OrderPackingFlow({ open, onOpenChange, order, currentRole }: OrderPackingFlowProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPackageType, setSelectedPackageType] = useState("");
  const [packageWeight, setPackageWeight] = useState("");
  const [qualityCheckPassed, setQualityCheckPassed] = useState(false);
  const [shippingLabel, setShippingLabel] = useState("");
  const [packingNotes, setPackingNotes] = useState("");
  const [packingStartTime] = useState(new Date());
  const [estimatedTime, setEstimatedTime] = useState("15 min");
  const [packingPriority, setPackingPriority] = useState("normal");
  const [qualityChecks, setQualityChecks] = useState({
    itemsVerified: false,
    packagingIntact: false,
    labelsCorrect: false,
    documentsIncluded: false,
    weightsAccurate: false,
    barcodeScanned: false
  });

  if (!open || !order) return null;

  // Mock picked items data
  const pickedItems = [
    {
      id: "SKU-001",
      name: "POS Terminal Model X200",
      quantity: 2,
      picked: 2,
      weight: "2.5 lb each",
      fragile: true,
      verified: false
    },
    {
      id: "SKU-002", 
      name: "Receipt Printer TP-80",
      quantity: 3,
      picked: 3,
      weight: "1.75 lb each",
      fragile: false,
      verified: false
    },
    {
      id: "SKU-003",
      name: "Barcode Scanner BS-100",
      quantity: 1,
      picked: 1,
      weight: "0.7 lb",
      fragile: false,
      verified: false
    }
  ];

  const packageTypes = [
    { value: "small-box", label: "Small Box (30x20x15cm)", maxWeight: "11 lb" },
    { value: "medium-box", label: "Medium Box (40x30x20cm)", maxWeight: "22 lb" },
    { value: "large-box", label: "Large Box (50x40x30cm)", maxWeight: "44 lb" },
    { value: "fragile-box", label: "Fragile Package (Bubble Wrap)", maxWeight: "33 lb" },
    { value: "custom", label: "Custom Packaging", maxWeight: "Variable" }
  ];

  const handleQualityCheckChange = (checkName: string, checked: boolean) => {
    setQualityChecks(prev => ({
      ...prev,
      [checkName]: checked
    }));
  };

  const isQualityCheckComplete = () => {
    return Object.values(qualityChecks).every(check => check);
  };

  const getPackageTypeInfo = () => {
    return packageTypes.find(type => type.value === selectedPackageType);
  };

  const getTotalWeight = () => {
    // Calculate estimated weight based on items
    return "10 lb"; // Mock calculation
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Picked Items Verification</CardTitle>
              </CardHeader>
              <CardContent>
                <AsyncDataContainer
                  isLoading={isLoading}
                  isEmpty={pickedItems.length === 0}
                  error={error ? toAppError(error) : null}
                  skeletonType="list"
                  skeletonCount={3}
                  emptyState={{
                    icon: Package,
                    title: "No Items",
                    description: "No items to pack",
                    variant: "default" as const,
                  }}
                >
                  <div className="space-y-3">
                    {pickedItems.map((item, index) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <Checkbox
                        checked={item.verified}
                        onCheckedChange={(checked) => {
                          // Update verification status
                        }}
                      />
                      <div className="w-12 h-12 bg-card rounded border flex items-center justify-center">
                        <Package className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{item.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Qty: {item.picked}/{item.quantity} | Weight: {item.weight}
                          {item.fragile && <Badge className="ml-2 bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400 text-xs">Fragile</Badge>}
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.id}
                      </Badge>
                    </div>
                    ))}
                  </div>
                </AsyncDataContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Package Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Estimated Weight:</span>
                    <div className="font-medium">{getTotalWeight()}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Fragile Items:</span>
                    <div className="font-medium">
                      {pickedItems.filter(item => item.fragile).length > 0 ? "Yes" : "No"}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Special Handling:</span>
                    <div className="font-medium">Standard</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Insurance Required:</span>
                    <div className="font-medium">No</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Package Type Selection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {packageTypes.map((packageType) => (
                    <div 
                      key={packageType.value}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedPackageType === packageType.value
                          ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                          : 'border-border hover:border-border'
                      }`}
                      onClick={() => setSelectedPackageType(packageType.value)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-foreground">{packageType.label}</div>
                          <div className="text-sm text-muted-foreground">Max Weight: {packageType.maxWeight}</div>
                        </div>
                        {selectedPackageType === packageType.value && (
                          <CheckCircle className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {selectedPackageType && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Scale className="w-5 h-5" />
                    Package Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="packageWeight">Actual Weight (lb)</Label>
                    <Input
                      id="packageWeight"
                      type="number"
                      step="0.1"
                      placeholder="0.0"
                      value={packageWeight}
                      onChange={(e) => setPackageWeight(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="packingNotes">Packing Notes (Optional)</Label>
                    <Input
                      id="packingNotes"
                      placeholder="Special packing instructions..."
                      value={packingNotes}
                      onChange={(e) => setPackingNotes(e.target.value)}
                    />
                  </div>

                  {getPackageTypeInfo() && (
                    <div className="p-3 bg-transparent dark:bg-blue-950/20 rounded-lg">
                      <div className="text-sm font-medium text-blue-900 mb-1">Selected Package</div>
                      <div className="text-sm text-blue-700">{getPackageTypeInfo()?.label}</div>
                      <div className="text-xs text-blue-600 mt-1">Max Weight: {getPackageTypeInfo()?.maxWeight}</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Packing Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <span>Use bubble wrap for fragile items</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span>Include packing slip in transparent pouch</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <PackageCheck className="w-4 h-4 text-blue-600" />
                    <span>Seal package securely with tape</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-blue-600" />
                    <span>Attach shipping label to top surface</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Quality Checklist
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { key: "itemsVerified", label: "All items verified against order", desc: "Check quantities and condition" },
                    { key: "packagingIntact", label: "Packaging is secure and intact", desc: "No tears, proper sealing" },
                    { key: "labelsCorrect", label: "Shipping label is correct and readable", desc: "Address and barcode visible" },
                    { key: "documentsIncluded", label: "All required documents included", desc: "Packing slip, invoices, etc." }
                  ].map((check) => (
                    <div key={check.key} className="flex items-start gap-3 p-3 border rounded-lg">
                      <Checkbox
                        checked={qualityChecks[check.key as keyof typeof qualityChecks]}
                        onCheckedChange={(checked) => handleQualityCheckChange(check.key, checked as boolean)}
                        className="mt-0.5"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{check.label}</div>
                        <div className="text-sm text-muted-foreground">{check.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {isQualityCheckComplete() && (
                  <div className="mt-4 p-3 bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center gap-2 text-green-800 dark:text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      <span className="font-medium">Quality control passed</span>
                    </div>
                    <div className="text-sm text-green-700 mt-1">
                      Package is ready for shipping
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping Label</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="shippingLabel">Shipping Label Barcode</Label>
                  <div className="flex gap-2">
                    <Input
                      id="shippingLabel"
                      placeholder="Scan shipping label barcode"
                      value={shippingLabel}
                      onChange={(e) => setShippingLabel(e.target.value)}
                    />
                    <Button variant="outline" size="sm">
                      <Scan className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Printer className="w-4 h-4 mr-2" />
                    Print Label
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Camera className="w-4 h-4 mr-2" />
                    Photo Proof
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Issue Reporting */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  Report Issues
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="h-auto p-3 flex-col">
                    <AlertTriangle className="w-4 h-4 mb-1" />
                    <span className="text-xs">Packaging Damage</span>
                  </Button>
                  <Button variant="outline" size="sm" className="h-auto p-3 flex-col">
                    <FileText className="w-4 h-4 mb-1" />
                    <span className="text-xs">Missing Documents</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Packing Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Package Type:</span>
                    <div className="font-medium">{getPackageTypeInfo()?.label}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Weight:</span>
                    <div className="font-medium">{packageWeight || getTotalWeight()}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Items Count:</span>
                    <div className="font-medium">{pickedItems.reduce((sum, item) => sum + item.picked, 0)}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Quality Check:</span>
                    <div className="font-medium text-green-600">Passed</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Tracking Number:</span>
                    <div className="font-medium">TRK{Date.now().toString().slice(-8)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <Eye className="w-4 h-4 mr-2" />
                View Package
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white">
                <Truck className="w-4 h-4 mr-2" />
                Ready for Pickup
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const handleCompleteFlow = () => {
    toast.success("Order packed successfully!", {
      description: `Order ${order?.id} is ready for dispatch`
    });
    onOpenChange(false);
  };

  return (
    <UnifiedDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Order Packing Workflow"
      description={`Pack and prepare Order ${order?.id} for shipment`}
      maxWidth="4xl"
    >
      <div className="space-y-6">
        {/* Packing Header with Status */}
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#568EF5] to-[#4B36BF] rounded-xl flex items-center justify-center shadow-lg">
                  <PackageCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Order Packing Workflow
                    <Badge className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs">
                      {packingPriority === "urgent" ? "High Priority" : "Standard"}
                    </Badge>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Order {order?.id} • {order?.items || 8} items • Est. {estimatedTime}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Started</div>
                <div className="font-medium">{packingStartTime.toLocaleTimeString()}</div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Progress Steps */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              {[
                { step: 1, label: "Verify", icon: Eye },
                { step: 2, label: "Package", icon: Package },
                { step: 3, label: "Quality", icon: CheckCircle },
                { step: 4, label: "Ship", icon: Truck }
              ].map(({ step, label, icon: Icon }) => (
                <div key={step} className="flex items-center">
                  <div className={`relative w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= step 
                      ? 'bg-gradient-to-br from-[#568EF5] to-[#4B36BF] text-white shadow-lg' 
                      : 'bg-gray-200 text-muted-foreground'
                  }`}>
                    <Icon className="w-5 h-5" />
                    {currentStep > step && (
                      <CheckCircle className="absolute -top-1 -right-1 w-4 h-4 bg-transparent dark:bg-green-950/200 text-white rounded-full" />
                    )}
                  </div>
                  {step < 4 && (
                    <div className={`w-16 h-1 mx-2 rounded ${
                      currentStep > step ? 'bg-gradient-to-r from-[#568EF5] to-[#4B36BF]' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Verify Items</span>
              <span>Package Selection</span>
              <span>Quality Control</span>
              <span>Ready to Ship</span>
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
              <Timer className="w-4 h-4" />
              <span>Elapsed: {Math.floor((Date.now() - packingStartTime.getTime()) / 1000 / 60)}min</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="w-4 h-4" />
              <span>Packed by: John Smith</span>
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
                disabled={currentStep === 3 && !isQualityCheckComplete()}
                className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              >
                {currentStep === 1 ? "Start Packing" : 
                 currentStep === 2 ? "Continue to Quality" :
                 "Finalize Package"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleCompleteFlow}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white hover:opacity-90"
              >
                <Truck className="w-4 h-4 mr-2" />
                Mark Ready for Dispatch
              </Button>
            )}
          </div>
        </div>
      </div>
    </UnifiedDialog>
  );
}
