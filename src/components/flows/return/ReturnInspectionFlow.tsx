import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle, 
  Eye, 
  Camera,
  FileText,
  AlertTriangle,
  CheckSquare,
  X,
  Zap,
  Package,
  Star,
  Clock,
  RotateCcw,
  Archive,
  Wifi,
  Battery,
  Smartphone,
  CreditCard,
  Printer,
  Monitor,
  Calculator
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Alert, AlertDescription } from "../../ui/alert";
import { Progress } from "../../ui/progress";
import { toast } from "sonner";

interface ReturnOrderData {
  id: string;
  returnId: string;
  orderId: string;
  status: string;
  reason?: string;
  itemName?: string;
  quantity?: number;
  [key: string]: string | number | boolean | undefined;
}

interface InspectionResults {
  [key: string]: string | number | boolean;
}

interface ReturnInspectionFlowProps {
  returnOrder: ReturnOrderData;
  open: boolean;
  onClose: () => void;
  currentRole: string;
}

export function ReturnInspectionFlow({ returnOrder, open, onClose, currentRole }: ReturnInspectionFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [inspectionResults, setInspectionResults] = useState<InspectionResults>({});
  const [notes, setNotes] = useState("");
  const [overallCondition, setOverallCondition] = useState("");
  const [functionalityScore, setFunctionalityScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    {
      id: "visual",
      title: "Visual Inspection",
      description: "Check physical condition and completeness",
      icon: Eye,
      color: "text-blue-600"
    },
    {
      id: "functional",
      title: "Functional Testing", 
      description: "Test all features and functionality",
      icon: Zap,
      color: "text-purple-600"
    },
    {
      id: "documentation",
      title: "Documentation",
      description: "Record findings and recommendations",
      icon: FileText,
      color: "text-green-600"
    }
  ];

  const getDeviceIcon = (itemName: string) => {
    const lower = itemName.toLowerCase();
    if (lower.includes('terminal') || lower.includes('pos')) return Monitor;
    if (lower.includes('card reader') || lower.includes('reader')) return CreditCard;
    if (lower.includes('printer') || lower.includes('receipt')) return Printer;
    if (lower.includes('scanner') || lower.includes('barcode')) return Package;
    if (lower.includes('tablet') || lower.includes('mobile')) return Smartphone;
    if (lower.includes('cash') || lower.includes('drawer')) return Calculator;
    return Package;
  };

  const visualChecks = [
    { id: "exterior", label: "No scratches or dents on exterior", category: "Physical" },
    { id: "screen", label: "Screen intact and undamaged", category: "Display" },
    { id: "ports", label: "All ports and connectors clean", category: "Connectivity" },
    { id: "buttons", label: "All buttons present and responsive", category: "Physical" },
    { id: "cables", label: "Cables included and undamaged", category: "Accessories" },
    { id: "packaging", label: "Original packaging materials", category: "Accessories" },
    { id: "labels", label: "Serial numbers and labels intact", category: "Identification" },
    { id: "cleanliness", label: "Device cleaned and sanitized", category: "Hygiene" }
  ];

  const functionalTests = [
    { id: "power", label: "Powers on correctly", test: "Power cycle test", category: "Basic" },
    { id: "connectivity", label: "Network connectivity working", test: "Wi-Fi/Ethernet connection", category: "Network" },
    { id: "display", label: "Display clear and responsive", test: "Screen brightness and touch", category: "Interface" },
    { id: "payment", label: "Payment processing functional", test: "Test transaction processing", category: "Payment" },
    { id: "printing", label: "Receipt printing works", test: "Print test receipt", category: "Printing" },
    { id: "scanning", label: "Barcode scanning accurate", test: "Scan various barcode types", category: "Scanning" },
    { id: "software", label: "Software loads without errors", test: "Boot sequence and app loading", category: "Software" },
    { id: "performance", label: "Response time acceptable", test: "Speed and performance test", category: "Performance" }
  ];

  const [visualResults, setVisualResults] = useState<Record<string, boolean>>({});
  const [functionalResults, setFunctionalResults] = useState<Record<string, boolean>>({});
  const [testNotes, setTestNotes] = useState<Record<string, string>>({});

  const handleVisualCheck = (checkId: string, passed: boolean) => {
    setVisualResults(prev => ({ ...prev, [checkId]: passed }));
  };

  const handleFunctionalTest = (testId: string, passed: boolean) => {
    setFunctionalResults(prev => ({ ...prev, [testId]: passed }));
  };

  const calculateScore = () => {
    const visualPassed = Object.values(visualResults).filter(Boolean).length;
    const functionalPassed = Object.values(functionalResults).filter(Boolean).length;
    const totalChecks = visualChecks.length + functionalTests.length;
    const totalPassed = visualPassed + functionalPassed;
    return Math.round((totalPassed / totalChecks) * 100);
  };

  const getConditionFromScore = (score: number) => {
    if (score >= 95) return "Excellent";
    if (score >= 85) return "Good"; 
    if (score >= 70) return "Fair";
    if (score >= 50) return "Poor";
    return "Defective";
  };

  const handleStepComplete = () => {
    if (currentStep === steps.length - 1) {
      const finalScore = calculateScore();
      const finalCondition = getConditionFromScore(finalScore);
      
      const results = {
        returnId: returnOrder?.id,
        overallCondition: finalCondition,
        functionalityScore: finalScore,
        visualResults,
        functionalResults,
        notes,
        testNotes,
        inspectedBy: "Current User",
        inspectionDate: new Date().toISOString()
      };

      toast.success("Inspection completed successfully", {
        description: `Return ${returnOrder?.id} rated as ${finalCondition} (${finalScore}% functional)`
      });
      onClose();
    } else {
      setCurrentStep(currentStep + 1);
      toast.success(`${steps[currentStep].title} completed`);
    }
  };

  const renderVisualInspectionStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Eye className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">Visual Inspection Checklist</h4>
            <p className="text-sm text-blue-700 mt-1">
              Examine the physical condition and completeness of all returned items.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Item Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Return ID</label>
              <p className="font-medium">{returnOrder?.id}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Items</label>
              <p className="font-medium">{returnOrder?.itemsReturned}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {['Physical', 'Display', 'Connectivity', 'Accessories'].map(category => (
          <Card key={category}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{category} Inspection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {visualChecks
                  .filter(check => check.category === category)
                  .map(check => (
                    <div key={check.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span className="text-sm font-medium">{check.label}</span>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant={visualResults[check.id] === true ? "default" : "outline"}
                          onClick={() => handleVisualCheck(check.id, true)}
                          className={visualResults[check.id] === true ? "bg-green-600 hover:bg-green-700" : ""}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Pass
                        </Button>
                        <Button
                          size="sm"
                          variant={visualResults[check.id] === false ? "destructive" : "outline"}
                          onClick={() => handleVisualCheck(check.id, false)}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Fail
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>



      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">Visual Inspection Notes</label>
        <Textarea
          placeholder="Note any visual defects, missing items, or concerns..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );

  const renderFunctionalTestingStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-purple-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-purple-900">Functional Testing Suite</h4>
            <p className="text-sm text-purple-700 mt-1">
              Test all device functions and features to ensure proper operation.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {['Basic', 'Network', 'Interface', 'Payment'].map(category => (
          <Card key={category}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{category} Testing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {functionalTests
                  .filter(test => test.category === category)
                  .map(test => (
                    <div key={test.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h5 className="font-medium">{test.label}</h5>
                          <p className="text-sm text-muted-foreground">{test.test}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant={functionalResults[test.id] === true ? "default" : "outline"}
                            onClick={() => handleFunctionalTest(test.id, true)}
                            className={functionalResults[test.id] === true ? "bg-green-600 hover:bg-green-700" : ""}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Pass
                          </Button>
                          <Button
                            size="sm"
                            variant={functionalResults[test.id] === false ? "destructive" : "outline"}
                            onClick={() => handleFunctionalTest(test.id, false)}
                          >
                            <X className="w-4 h-4 mr-1" />
                            Fail
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Test notes or error details..."
                        value={testNotes[test.id] || ""}
                        onChange={(e) => setTestNotes(prev => ({ ...prev, [test.id]: e.target.value }))}
                        className="text-sm"
                      />
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Functionality Score</span>
              <Badge variant="outline" className="text-lg">
                {calculateScore()}%
              </Badge>
            </div>
            <Progress value={calculateScore()} className="h-3" />
            <div className="grid grid-cols-5 gap-2 text-xs text-center">
              <div className={calculateScore() >= 95 ? "text-green-600 font-medium" : "text-muted-foreground"}>
                Excellent<br/>95%+
              </div>
              <div className={calculateScore() >= 85 && calculateScore() < 95 ? "text-blue-600 font-medium" : "text-muted-foreground"}>
                Good<br/>85-94%
              </div>
              <div className={calculateScore() >= 70 && calculateScore() < 85 ? "text-yellow-600 font-medium" : "text-muted-foreground"}>
                Fair<br/>70-84%
              </div>
              <div className={calculateScore() >= 50 && calculateScore() < 70 ? "text-orange-600 font-medium" : "text-muted-foreground"}>
                Poor<br/>50-69%
              </div>
              <div className={calculateScore() < 50 ? "text-red-600 font-medium" : "text-muted-foreground"}>
                Defective<br/>&lt;50%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDocumentationStep = () => (
    <div className="space-y-6">
      <div className="bg-transparent dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">Inspection Documentation</h4>
            <p className="text-sm text-green-700 mt-1">
              Review findings and provide final assessment and recommendations.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Inspection Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Return ID</label>
              <p className="font-medium">{returnOrder?.id}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Overall Condition</label>
              <Badge className="ml-2" variant={
                getConditionFromScore(calculateScore()) === "Excellent" ? "default" :
                getConditionFromScore(calculateScore()) === "Good" ? "secondary" :
                getConditionFromScore(calculateScore()) === "Fair" ? "outline" :
                "destructive"
              }>
                {getConditionFromScore(calculateScore())}
              </Badge>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Functionality Score</label>
              <p className="font-medium text-lg">{calculateScore()}%</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Test Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Visual Checks Passed</span>
              <span className="font-medium">
                {Object.values(visualResults).filter(Boolean).length}/{visualChecks.length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Functional Tests Passed</span>
              <span className="font-medium">
                {Object.values(functionalResults).filter(Boolean).length}/{functionalTests.length}
              </span>
            </div>
            <div className="flex items-center justify-between border-t pt-3">
              <span className="text-sm font-medium">Overall Pass Rate</span>
              <span className="font-medium text-lg">{calculateScore()}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Final Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Inspector Recommendation</label>
            <Select value={overallCondition} onValueChange={setOverallCondition}>
              <SelectTrigger>
                <SelectValue placeholder="Select final recommendation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="restock">✅ Restock - Ready for Sale</SelectItem>
                <SelectItem value="minor-repair">🔧 Minor Repair Required</SelectItem>
                <SelectItem value="major-repair">⚠️ Major Repair Required</SelectItem>
                <SelectItem value="damaged">❌ Damaged - Cannot Resell</SelectItem>
                <SelectItem value="refurbish">🔄 Requires Refurbishment</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">Inspector Notes & Recommendations</label>
            <Textarea
              placeholder="Provide detailed notes about the inspection, any issues found, repair recommendations, or special handling instructions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </div>

          <Alert>
            <AlertTriangle className="w-4 h-4" />
            <AlertDescription>
              This inspection report will be used to determine the final disposition of returned items. 
              Ensure all information is accurate and complete.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return renderVisualInspectionStep();
      case 1:
        return renderFunctionalTestingStep();
      case 2:
        return renderDocumentationStep();
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
              <Eye className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <span>Return Item Inspection</span>
            </div>
          </DialogTitle>
          <DialogDescription>
            Detailed inspection workflow for return {returnOrder.id} from {returnOrder.merchantSource}. Complete visual inspection, functional testing, and documentation to determine item condition and next steps.
          </DialogDescription>
        </DialogHeader>

        {/* Progress Header */}
        <div className="border-b pb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all
                    ${index === currentStep 
                      ? 'border-blue-500 bg-transparent dark:bg-blue-950/20' 
                      : index < currentStep 
                        ? 'border-green-500 bg-transparent dark:bg-green-950/20'
                        : 'border-border bg-muted'
                    }
                  `}>
                    {index < currentStep ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <step.icon className={`w-5 h-5 ${
                        index === currentStep ? 'text-blue-600' : 'text-muted-foreground'
                      }`} />
                    )}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      index === currentStep ? 'text-blue-600' : 
                      index < currentStep ? 'text-green-600' : 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-muted-foreground mx-4 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Progress 
            value={(currentStep / (steps.length - 1)) * 100} 
            className="h-2"
          />
        </div>

        {/* Step Content */}
        <div className="py-6">
          {renderStepContent()}
        </div>

        {/* Footer Actions */}
        <div className="border-t pt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Step {currentStep + 1} of {steps.length}
            </Badge>
            <Badge className="text-xs bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400">
              In Inspection
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {currentStep > 0 && (
              <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
            <Button 
              onClick={handleStepComplete}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90"
            >
              {currentStep === steps.length - 1 ? "Complete Inspection" : "Next Step"}
              {currentStep < steps.length - 1 && <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
