import React, { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { Badge } from "../../ui/badge";
import { 
  Download, 
  FileText, 
  Table, 
  FileSpreadsheet,
  CheckCircle,
  AlertTriangle,
  X,
  RefreshCw,
  Share2,
  Mail,
  Calendar,
  Settings
} from "lucide-react";
import { UserRole } from "../../../App";

interface ReportData {
  [key: string]: unknown;
}

interface ExportedFile {
  name: string;
  size: string;
  type: string;
  downloadUrl: string;
}

interface ReportsExportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  reportData?: ReportData;
}

type ExportStep = 'select-format' | 'configure-export' | 'exporting' | 'export-complete';

export function ReportsExportFlow({ onBack, onClose, currentRole, reportData }: ReportsExportFlowProps) {
  const [currentStep, setCurrentStep] = useState<ExportStep>('select-format');
  const [selectedFormat, setSelectedFormat] = useState("");
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeRawData, setIncludeRawData] = useState(false);
  const [includeSummary, setIncludeSummary] = useState(true);
  const [compressionLevel, setCompressionLevel] = useState("standard");
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportedFiles, setExportedFiles] = useState<ExportedFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const exportFormats = [
    {
      id: "pdf",
      name: "PDF Document",
      description: "Professional report format with charts and formatting",
      icon: FileText,
      size: "2.4 MB",
      pros: ["Print-friendly", "Maintains formatting", "Includes charts"],
      cons: ["Not editable", "Larger file size"]
    },
    {
      id: "excel",
      name: "Excel Spreadsheet",
      description: "Editable data tables with multiple sheets",
      icon: FileSpreadsheet,
      size: "1.8 MB",
      pros: ["Editable data", "Multiple worksheets", "Formulas"],
      cons: ["Requires Excel", "Charts may not display properly"]
    },
    {
      id: "csv",
      name: "CSV Data",
      description: "Raw data export for external analysis",
      icon: Table,
      size: "890 KB",
      pros: ["Universal format", "Small file size", "Easy to import"],
      cons: ["No formatting", "No charts", "Data only"]
    },
    {
      id: "html",
      name: "HTML Report",
      description: "Web-friendly format with interactive elements",
      icon: Download,
      size: "1.2 MB",
      pros: ["Interactive charts", "Web-friendly", "Responsive"],
      cons: ["Requires web browser", "May have compatibility issues"]
    }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    setCurrentStep('exporting');
    setExportProgress(0);

    // Simulate export process
    const steps = [
      { progress: 20, message: "Preparing data..." },
      { progress: 40, message: "Generating charts..." },
      { progress: 60, message: "Formatting content..." },
      { progress: 80, message: "Compressing files..." },
      { progress: 100, message: "Export complete!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setExportProgress(step.progress);
    }

    // Generate exported files
    const files = [
      {
        name: `Daily_Operations_Report.${selectedFormat}`,
        size: exportFormats.find(f => f.id === selectedFormat)?.size,
        type: selectedFormat.toUpperCase(),
        downloadUrl: "#"
      }
    ];

    if (includeRawData && selectedFormat !== "csv") {
      files.push({
        name: "Raw_Data_Export.csv",
        size: "456 KB",
        type: "CSV",
        downloadUrl: "#"
      });
    }

    setExportedFiles(files);
    setIsExporting(false);
    setCurrentStep('export-complete');
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const renderSelectFormat = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Choose Export Format</h3>
        <AsyncDataContainer
          isLoading={isLoading}
          error={null}
          onRetry={() => {
            setIsLoading(true);
            const timer = setTimeout(() => setIsLoading(false), 800);
            return () => clearTimeout(timer);
          }}
          loadingMessage="Loading export formats..."
          icon={Download}
        >
          <div className="grid gap-4">
            {exportFormats.map((format) => (
            <div
              key={format.id}
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                selectedFormat === format.id
                  ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                  : 'border-border hover:border-border hover:shadow-sm'
              }`}
              onClick={() => setSelectedFormat(format.id)}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  <format.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{format.name}</h4>
                    {selectedFormat === format.id && (
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                    )}
                    <Badge variant="secondary" className="text-xs">
                      {format.size}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{format.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-medium text-green-700 mb-1">Advantages:</p>
                      <ul className="text-green-600 space-y-1">
                        {format.pros.map((pro, index) => (
                          <li key={index}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-orange-700 mb-1">Limitations:</p>
                      <ul className="text-orange-600 space-y-1">
                        {format.cons.map((con, index) => (
                          <li key={index}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>
        </AsyncDataContainer>
      </div>
    </div>
  );

  const renderConfigureExport = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Export Configuration</h3>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Content Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Include Charts & Graphs</Label>
                <p className="text-sm text-muted-foreground">Visual representations of data</p>
              </div>
              <Checkbox 
                checked={includeCharts}
                onCheckedChange={setIncludeCharts}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Include Summary Section</Label>
                <p className="text-sm text-muted-foreground">Executive summary and key insights</p>
              </div>
              <Checkbox 
                checked={includeSummary}
                onCheckedChange={setIncludeSummary}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Include Raw Data</Label>
                <p className="text-sm text-muted-foreground">Detailed data tables and metrics</p>
              </div>
              <Checkbox 
                checked={includeRawData}
                onCheckedChange={setIncludeRawData}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Export Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Compression Level</Label>
              <Select value={compressionLevel} onValueChange={setCompressionLevel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Compression (Fastest)</SelectItem>
                  <SelectItem value="standard">Standard (Recommended)</SelectItem>
                  <SelectItem value="high">High Compression (Smallest Size)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Selected format: <strong>{exportFormats.find(f => f.id === selectedFormat)?.name}</strong>
            <br />
            Estimated export time: 30-60 seconds
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );

  const renderExporting = () => (
    <div className="text-center py-12 space-y-6">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw className="w-8 h-8 text-white animate-spin" />
      </div>
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Exporting Report</h3>
        <p className="text-muted-foreground mb-4">
          Please wait while we prepare your {exportFormats.find(f => f.id === selectedFormat)?.name}
        </p>
        <div className="space-y-3 max-w-md mx-auto">
          <Progress value={exportProgress} className="w-full" />
          <p className="text-sm text-muted-foreground">{exportProgress}% complete</p>
        </div>
      </div>
    </div>
  );

  const renderExportComplete = () => (
    <div className="space-y-6">
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Export Complete!</h3>
        <p className="text-muted-foreground">Your report has been successfully exported and is ready for download.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Exported Files
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {exportedFiles.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{file.name}</p>
                    <p className="text-sm text-muted-foreground">{file.type} • {file.size}</p>
                  </div>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-center">
        <Button 
          onClick={() => {
            // Reset and start new export
            setCurrentStep('select-format');
            setSelectedFormat('');
            setExportProgress(0);
            setExportedFiles([]);
          }}
          className="bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Export Another Format
        </Button>
        <Button variant="outline">
          <Share2 className="w-4 h-4 mr-2" />
          Share Files
        </Button>
        <Button variant="outline">
          <Mail className="w-4 h-4 mr-2" />
          Email Report
        </Button>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'select-format': return renderSelectFormat();
      case 'configure-export': return renderConfigureExport();
      case 'exporting': return renderExporting();
      case 'export-complete': return renderExportComplete();
      default: return renderSelectFormat();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'select-format':
        return selectedFormat !== "";
      case 'configure-export':
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep === 'configure-export') {
      handleExport();
    } else {
      const steps: ExportStep[] = ['select-format', 'configure-export', 'exporting', 'export-complete'];
      const currentIndex = steps.indexOf(currentStep);
      if (currentIndex < steps.length - 1) {
        setCurrentStep(steps[currentIndex + 1]);
      }
    }
  };

  const handlePrevious = () => {
    const steps: ExportStep[] = ['select-format', 'configure-export', 'exporting', 'export-complete'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="text-xl font-semibold text-foreground">Export Report</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Export your report in various formats for sharing and analysis
              </p>
            </div>
          </div>

        </div>

        {/* Progress Steps */}
        {currentStep !== 'export-complete' && (
          <div className="mt-4">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Step {['select-format', 'configure-export', 'exporting'].indexOf(currentStep) + 1} of 3</span>
              <span>
                {currentStep === 'select-format' && 'Choose Format'}
                {currentStep === 'configure-export' && 'Configure Export'}
                {currentStep === 'exporting' && 'Processing'}
              </span>
            </div>
            <Progress 
              value={
                currentStep === 'select-format' ? 33 :
                currentStep === 'configure-export' ? 66 :
                currentStep === 'exporting' ? exportProgress :
                100
              } 
              className="h-2" 
            />
          </div>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6">
            {renderStepContent()}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      {currentStep !== 'exporting' && currentStep !== 'export-complete' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div>
              {currentStep !== 'select-format' && (
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
              >
                {currentStep === 'configure-export' ? 'Start Export' : 'Next'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
