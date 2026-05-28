import { useState, useEffect } from "react";
import { Download, FileSpreadsheet, Filter, CheckCircle, Calendar, Package, Settings } from "lucide-react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Checkbox } from "../../ui/checkbox";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { toast } from "sonner";
import { UserRole } from "../../../App";

interface ExportInventoryFlowProps {
  open: boolean;
  onClose: () => void;
  currentRole: UserRole;
}

export function ExportInventoryFlow({ open, onClose, currentRole }: ExportInventoryFlowProps) {
  const [step, setStep] = useState(1);
  const [exportFormat, setExportFormat] = useState("csv");
  const [selectedFields, setSelectedFields] = useState<string[]>([
    "sku", "name", "category", "quantity", "location"
  ]);
  const [filters, setFilters] = useState({
    category: "all",
    stockStatus: "all",
    location: "all"
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const availableFields = [
    { id: "sku", label: "SKU", required: true },
    { id: "name", label: "Product Name", required: true },
    { id: "category", label: "Category", required: false },
    { id: "quantity", label: "Current Stock", required: false },
    { id: "reserved", label: "Reserved Stock", required: false },
    { id: "available", label: "Available Stock", required: false },
    { id: "reorderLevel", label: "Reorder Level", required: false },
    { id: "location", label: "Storage Location", required: false },
    { id: "supplier", label: "Supplier", required: false },
    { id: "cost", label: "Unit Cost", required: false },
    { id: "value", label: "Total Value", required: false },
    { id: "receivedDate", label: "Received Date", required: false },
    { id: "receivedBy", label: "Received By", required: false },
    { id: "warrantyPeriod", label: "Warranty Period", required: false }
  ];

  const categories = ["All Categories", "Terminals", "Accessories", "Components", "Cables"];
  const stockStatuses = ["All Status", "In Stock", "Low Stock", "Out of Stock"];
  const locations = ["All Locations", "Zone A", "Zone B", "Zone C", "Storage"];

  const handleFieldToggle = (fieldId: string) => {
    const field = availableFields.find(f => f.id === fieldId);
    if (field?.required) return; // Can't uncheck required fields

    setSelectedFields(prev => 
      prev.includes(fieldId)
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  const handleExport = async () => {
    setIsExporting(true);
    setStep(3);
    
    // Simulate export progress
    for (let i = 0; i <= 100; i += 10) {
      setExportProgress(i);
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    setStep(4);
    setIsExporting(false);
    
    toast.success("Export Completed", {
      description: `Inventory data has been exported successfully.`
    });
  };

  const getEstimatedRecords = () => {
    // Mock calculation based on filters
    let total = 1250;
    if (filters.stockStatus !== "all") total = Math.floor(total * 0.7);
    if (filters.category !== "all") total = Math.floor(total * 0.6);
    if (filters.location !== "all") total = Math.floor(total * 0.4);
    return total;
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">


            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <FileSpreadsheet className="w-5 h-5" />
                    Export Format
                  </CardTitle>
                  <CardDescription>Choose your preferred file format</CardDescription>
                </CardHeader>
                <CardContent>
                  <Select value={exportFormat} onValueChange={setExportFormat}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV (.csv)</SelectItem>
                      <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                      <SelectItem value="pdf">PDF Report (.pdf)</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Filter className="w-5 h-5" />
                    Data Filters
                  </CardTitle>
                  <CardDescription>Filter the data to export</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm">Category</Label>
                    <Select value={filters.category} onValueChange={(value) => setFilters(prev => ({...prev, category: value}))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat.toLowerCase().replace(/\s+/g, '-')}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm">Stock Status</Label>
                    <Select value={filters.stockStatus} onValueChange={(value) => setFilters(prev => ({...prev, stockStatus: value}))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {stockStatuses.map(status => (
                          <SelectItem key={status} value={status.toLowerCase().replace(/\s+/g, '-')}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm">Location</Label>
                    <Select value={filters.location} onValueChange={(value) => setFilters(prev => ({...prev, location: value}))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map(loc => (
                          <SelectItem key={loc} value={loc.toLowerCase().replace(/\s+/g, '-')}>
                            {loc}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>



            <div className="flex gap-3">
              <Button
                onClick={() => setStep(2)}
                className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
              >
                Configure Fields
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">


            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Available Fields</span>
                  <Badge variant="secondary">
                    {selectedFields.length} of {availableFields.length} selected
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Select the data fields you want to include in your export
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {availableFields.map((field) => (
                    <div key={field.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={field.id}
                        checked={selectedFields.includes(field.id)}
                        onCheckedChange={() => handleFieldToggle(field.id)}
                        disabled={field.required}
                      />
                      <Label 
                        htmlFor={field.id}
                        className={`text-sm ${field.required ? 'font-medium' : ''}`}
                      >
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="bg-transparent dark:bg-blue-950/20 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Export Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-blue-700">Format:</span>
                  <span className="ml-2 font-medium">{exportFormat.toUpperCase()}</span>
                </div>
                <div>
                  <span className="text-blue-700">Records:</span>
                  <span className="ml-2 font-medium">{getEstimatedRecords()}</span>
                </div>
                <div>
                  <span className="text-blue-700">Fields:</span>
                  <span className="ml-2 font-medium">{selectedFields.length}</span>
                </div>
                <div>
                  <span className="text-blue-700">File Size:</span>
                  <span className="ml-2 font-medium">~{Math.round(getEstimatedRecords() * selectedFields.length * 0.01)}KB</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1"
              >
                Back to Filters
              </Button>
              <Button
                onClick={handleExport}
                className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                disabled={selectedFields.length === 0}
              >
                Start Export
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 text-center">
            <div className="mx-auto w-16 h-16 bg-transparent dark:bg-blue-950/30 rounded-full flex items-center justify-center mb-4">
              <Download className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Generating Export</h3>
            <p className="text-muted-foreground mb-6">
              Processing your inventory data for export. Please wait...
            </p>

            <div className="space-y-3">
              <Progress value={exportProgress} className="w-full" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Processing records...</span>
                <span>{Math.round((exportProgress / 100) * getEstimatedRecords())} / {getEstimatedRecords()}</span>
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              Estimated time remaining: {Math.max(0, Math.round((100 - exportProgress) / 10))} seconds
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 text-center">
            <div className="mx-auto w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Export Completed</h3>
            <p className="text-muted-foreground mb-6">
              Your inventory export has been generated and is ready for download.
            </p>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileSpreadsheet className="w-8 h-8 text-blue-600" />
                      <div className="text-left">
                        <div className="font-medium">inventory_export_{new Date().toISOString().split('T')[0]}.{exportFormat}</div>
                        <div className="text-sm text-muted-foreground">
                          {getEstimatedRecords()} records • {selectedFields.length} fields
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                      onClick={() => {
                        toast.success("Download Started", {
                          description: "Your inventory export is being downloaded."
                        });
                      }}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>


          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="border-b">
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5 text-primary" />
            Export Inventory
          </DialogTitle>
          <DialogDescription>
            Export inventory data to external formats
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
