import { useState, useEffect } from "react";
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, Info, X, Download } from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Progress } from "../../ui/progress";
import { Badge } from "../../ui/badge";
import { Alert, AlertDescription } from "../../ui/alert";
import { toast } from "sonner";
import { UserRole } from "../../../App";

interface ImportInventoryFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}

export function ImportInventoryFlow({ open, onClose, currentRole }: ImportInventoryFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importProgress, setImportProgress] = useState(0);
  const [validationResults, setValidationResults] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setStep(2);
      
      // Simulate file validation
      setTimeout(() => {
        setValidationResults({
          totalRows: 1250,
          validRows: 1230,
          errorRows: 20,
          warnings: 15,
          columns: ['SKU', 'Name', 'Category', 'Quantity', 'Cost', 'Supplier', 'Location']
        });
      }, 1000);
    }
  };

  const handleImport = async () => {
    setIsProcessing(true);
    setStep(3);
    
    // Simulate import progress
    for (let i = 0; i <= 100; i += 5) {
      setImportProgress(i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    setStep(4);
    setIsProcessing(false);
    
    toast.success("Import Completed", {
      description: `Successfully imported ${validationResults?.validRows || 0} inventory items.`
    });
  };

  const downloadTemplate = () => {
    toast.info("Download Started", {
      description: "Downloading inventory import template..."
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">


            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>File Requirements:</strong>
                <ul className="mt-2 ml-4 list-disc space-y-1 text-sm">
                  <li>Supported formats: CSV, XLS, XLSX</li>
                  <li>Maximum file size: 10MB</li>
                  <li>Required columns: SKU, Name, Category, Quantity</li>
                  <li>Optional columns: Cost, Supplier, Location, Description</li>
                </ul>
              </AlertDescription>
            </Alert>

            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer relative"
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add('border-primary', 'bg-transparent dark:bg-blue-950/20');
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove('border-primary', 'bg-transparent dark:bg-blue-950/20');
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove('border-primary', 'bg-transparent dark:bg-blue-950/20');
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                  const file = files[0];
                  if (file.type === 'text/csv' || file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || file.name.endsWith('.csv') || file.name.endsWith('.xlsx')) {
                    setSelectedFile(file);
                    setStep(2);
                    setTimeout(() => {
                      setValidationResults({
                        totalRows: 1250,
                        validRows: 1230,
                        errorRows: 20,
                        warnings: 15,
                        columns: ['SKU', 'Name', 'Category', 'Quantity', 'Cost', 'Supplier', 'Location']
                      });
                    }, 1000);
                  } else {
                    toast.error('Invalid file type', {
                      description: 'Please upload a CSV or Excel file (.csv, .xlsx)'
                    });
                  }
                }
              }}
              onClick={() => {
                const fileInput = document.createElement('input');
                fileInput.type = 'file';
                fileInput.accept = '.csv,.xlsx';
                fileInput.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) {
                    setSelectedFile(file);
                    setStep(2);
                    setTimeout(() => {
                      setValidationResults({
                        totalRows: 1250,
                        validRows: 1230,
                        errorRows: 20,
                        warnings: 15,
                        columns: ['SKU', 'Name', 'Category', 'Quantity', 'Cost', 'Supplier', 'Location']
                      });
                    }, 1000);
                  }
                };
                fileInput.click();
              }}
            >
              <FileSpreadsheet className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <div className="space-y-2">
                <p className="text-lg font-medium">Choose file to upload</p>
                <p className="text-sm text-muted-foreground">or drag and drop here</p>
                <p className="text-xs text-muted-foreground">Supports CSV and Excel files</p>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">File Validation</h3>
              <p className="text-muted-foreground">
                Reviewing your file for data integrity and format compliance
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5" />
                  {selectedFile?.name}
                </CardTitle>
                <CardDescription>
                  File size: {((selectedFile?.size || 0) / 1024 / 1024).toFixed(2)} MB
                </CardDescription>
              </CardHeader>
              <CardContent>
                {validationResults && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Rows:</span>
                        <Badge variant="secondary">{validationResults.totalRows}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Valid Rows:</span>
                        <Badge className="bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400">{validationResults.validRows}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Errors:</span>
                        <Badge className="bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400">{validationResults.errorRows}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Warnings:</span>
                        <Badge className="bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400">{validationResults.warnings}</Badge>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium mb-2">Detected Columns:</h4>
                      <div className="flex flex-wrap gap-1">
                        {validationResults.columns.map((col: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {col}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {validationResults?.errorRows > 0 && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Found {validationResults.errorRows} rows with errors.</strong> These will be skipped during import. 
                  Common issues include missing required fields, invalid SKU formats, or duplicate entries.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1"
              >
                Choose Different File
              </Button>
              <Button
                onClick={handleImport}
                className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                disabled={validationResults?.validRows === 0}
              >
                Import {validationResults?.validRows || 0} Items
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 text-center">
            <div className="mx-auto w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Importing Data</h3>
            <p className="text-muted-foreground mb-6">
              Processing your inventory data. Please do not close this window.
            </p>

            <div className="space-y-3">
              <Progress value={importProgress} className="w-full" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Processing items...</span>
                <span>{Math.round((importProgress / 100) * (validationResults?.validRows || 0))} / {validationResults?.validRows || 0}</span>
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              Estimated time remaining: {Math.max(0, Math.round((100 - importProgress) / 10))} seconds
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 text-center">
            <div className="mx-auto w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Import Completed</h3>
            <p className="text-muted-foreground mb-6">
              Your inventory data has been successfully imported into the system.
            </p>

            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {validationResults?.validRows || 0}
                    </div>
                    <div className="text-sm text-muted-foreground">Items Imported</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {validationResults?.errorRows || 0}
                    </div>
                    <div className="text-sm text-muted-foreground">Items Skipped</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setStep(1);
                  setSelectedFile(null);
                  setValidationResults(null);
                  setImportProgress(0);
                }}
                variant="outline"
                className="flex-1"
              >
                Import More Items
              </Button>
              <Button
                onClick={onClose}
                className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              >
                Done
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-primary" />
            Import Inventory
          </DialogTitle>
          <DialogDescription>
            Import inventory data from external files
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto flex-1">
          <div className="p-6 space-y-6">
            {renderStep()}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
