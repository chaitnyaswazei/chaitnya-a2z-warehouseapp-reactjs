import React, { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  Download, 
  FileText, 
  Table, 
  FileSpreadsheet,
  CheckCircle,
  X,
  RefreshCw,
  Calendar as CalendarIcon,
  Filter,
  AlertTriangle,
  Settings
} from "lucide-react";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface AuditLogsExportFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

type ExportStep = 'configure' | 'exporting' | 'complete';

export function AuditLogsExportFlow({ onBack, onClose, currentRole }: AuditLogsExportFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<ExportStep>('configure');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [exportConfig, setExportConfig] = useState<{
    format: string;
    dateRange: {
      from: Date | undefined;
      to: Date | undefined;
    };
    presetRange: string;
    includeFields: {
      timestamp: boolean;
      user: boolean;
      action: boolean;
      resource: boolean;
      description: boolean;
      ipAddress: boolean;
      userAgent: boolean;
      severity: boolean;
      location: boolean;
      changes: boolean;
    };
    filters: {
      severity: string[];
      actions: string[];
      users: string[];
      modules: string[];
    };
    compression: boolean;
    splitFiles: boolean;
    maxRecords: string;
  }>({
    format: 'csv',
    dateRange: {
      from: undefined,
      to: undefined
    },
    presetRange: 'last-7-days',
    includeFields: {
      timestamp: true,
      user: true,
      action: true,
      resource: true,
      description: true,
      ipAddress: true,
      userAgent: true,
      severity: true,
      location: true,
      changes: true
    },
    filters: {
      severity: [],
      actions: [],
      users: [],
      modules: []
    },
    compression: false,
    splitFiles: false,
    maxRecords: 'all'
  });

  const exportFormats = [
    {
      value: 'csv',
      label: 'CSV (Comma Separated Values)',
      icon: Table,
      description: 'Best for data analysis in Excel or other tools',
      size: '~2.4 MB'
    },
    {
      value: 'json',
      label: 'JSON (JavaScript Object Notation)',
      icon: FileText,
      description: 'Best for programmatic processing',
      size: '~3.8 MB'
    },
    {
      value: 'xlsx',
      label: 'Excel Spreadsheet',
      icon: FileSpreadsheet,
      description: 'Best for business reporting',
      size: '~2.1 MB'
    },
    {
      value: 'pdf',
      label: 'PDF Report',
      icon: FileText,
      description: 'Best for archival and compliance',
      size: '~5.2 MB'
    }
  ];

  const dateRangePresets = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'this-month', label: 'This Month' },
    { value: 'last-month', label: 'Last Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const severityOptions = [
    { value: 'info', label: 'Info', count: 1045 },
    { value: 'warning', label: 'Warning', count: 234 },
    { value: 'high', label: 'High', count: 67 },
    { value: 'critical', label: 'Critical', count: 12 }
  ];

  const actionOptions = [
    { value: 'order_updated', label: 'Order Updated', count: 345 },
    { value: 'user_login', label: 'User Login', count: 298 },
    { value: 'inventory_adjustment', label: 'Inventory Adjustment', count: 156 },
    { value: 'device_configuration', label: 'Device Configuration', count: 89 },
    { value: 'failed_login', label: 'Failed Login', count: 23 }
  ];

  const userOptions = [
    { value: 'john.smith@warehouse.com', label: 'John Smith', count: 156 },
    { value: 'sarah.chen@warehouse.com', label: 'Sarah Chen', count: 134 },
    { value: 'mike.davis@warehouse.com', label: 'Mike Davis', count: 98 },
    { value: 'system@warehouse.com', label: 'System', count: 445 }
  ];

  // Simple date formatter
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: '2-digit', 
      year: 'numeric' 
    });
  };

  const handleExport = async () => {
    setIsExporting(true);
    setCurrentStep('exporting');
    setExportProgress(0);

    // Simulate export process
    const steps = [
      { progress: 20, message: "Querying database..." },
      { progress: 40, message: "Filtering records..." },
      { progress: 60, message: "Formatting data..." },
      { progress: 80, message: "Generating file..." },
      { progress: 100, message: "Export complete!" }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setExportProgress(step.progress);
    }

    setIsExporting(false);
    setCurrentStep('complete');
  };

  const handleFilterChange = (filterType: keyof typeof exportConfig.filters, value: string, checked: boolean) => {
    setExportConfig(prev => ({
      ...prev,
      filters: {
        ...prev.filters,
        [filterType]: checked 
          ? [...prev.filters[filterType], value]
          : prev.filters[filterType].filter((item: string) => item !== value)
      }
    }));
  };

  const handleFieldChange = (field: keyof typeof exportConfig.includeFields, checked: boolean) => {
    setExportConfig(prev => ({
      ...prev,
      includeFields: {
        ...prev.includeFields,
        [field]: checked
      }
    }));
  };

  const getEstimatedRecords = () => {
    let base = 1358; // Total records
    
    // Apply filters
    if (exportConfig.filters.severity.length > 0) {
      base = base * 0.7; // Approximate filtering
    }
    
    if (exportConfig.presetRange === 'today') base = base * 0.1;
    else if (exportConfig.presetRange === 'last-7-days') base = base * 0.5;
    else if (exportConfig.presetRange === 'last-30-days') base = base * 0.8;
    
    return Math.floor(base);
  };

  const renderConfigure = () => (
    <div className="space-y-6">
      {/* Export Format */}
      <Card>
        <CardHeader>
          <CardTitle>Export Format</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {exportFormats.map((format) => (
              <div
                key={format.value}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  exportConfig.format === format.value
                    ? 'border-blue-500 bg-transparent dark:bg-blue-950/20'
                    : 'border-border hover:border-border'
                }`}
                onClick={() => setExportConfig(prev => ({ ...prev, format: format.value }))}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                    <format.icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{format.label}</h4>
                      {exportConfig.format === format.value && (
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                      )}
                      <Badge variant="secondary" className="ml-auto">
                        {format.size}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{format.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Date Range */}
      <Card>
        <CardHeader>
          <CardTitle>Date Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Time Period</Label>
            <Select 
              value={exportConfig.presetRange} 
              onValueChange={(value) => setExportConfig(prev => ({ ...prev, presetRange: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {dateRangePresets.map(preset => (
                  <SelectItem key={preset.value} value={preset.value}>
                    {preset.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {exportConfig.presetRange === 'custom' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>From Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      {exportConfig.dateRange.from ? formatDate(exportConfig.dateRange.from) : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={exportConfig.dateRange.from}
                      onSelect={(date) => setExportConfig(prev => ({ 
                        ...prev, 
                        dateRange: { ...prev.dateRange, from: date } 
                      }))}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label>To Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      {exportConfig.dateRange.to ? formatDate(exportConfig.dateRange.to) : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={exportConfig.dateRange.to}
                      onSelect={(date) => setExportConfig(prev => ({ 
                        ...prev, 
                        dateRange: { ...prev.dateRange, to: date } 
                      }))}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Severity Filter */}
          <div>
            <Label className="text-sm font-medium">Severity Levels</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {severityOptions.map(severity => (
                <div key={severity.value} className="flex items-center space-x-2">
                  <Checkbox
                    checked={exportConfig.filters.severity.includes(severity.value)}
                    onCheckedChange={(checked) => handleFilterChange('severity', severity.value, !!checked)}
                  />
                  <Label className="text-sm flex-1">{severity.label}</Label>
                  <Badge variant="secondary" className="text-xs">
                    {severity.count}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Action Filter */}
          <div>
            <Label className="text-sm font-medium">Actions</Label>
            <div className="grid grid-cols-1 gap-2 mt-2">
              {actionOptions.map(action => (
                <div key={action.value} className="flex items-center space-x-2">
                  <Checkbox
                    checked={exportConfig.filters.actions.includes(action.value)}
                    onCheckedChange={(checked) => handleFilterChange('actions', action.value, !!checked)}
                  />
                  <Label className="text-sm flex-1">{action.label}</Label>
                  <Badge variant="secondary" className="text-xs">
                    {action.count}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* User Filter */}
          <div>
            <Label className="text-sm font-medium">Users</Label>
            <div className="grid grid-cols-1 gap-2 mt-2">
              {userOptions.slice(0, 3).map(user => (
                <div key={user.value} className="flex items-center space-x-2">
                  <Checkbox
                    checked={exportConfig.filters.users.includes(user.value)}
                    onCheckedChange={(checked) => handleFilterChange('users', user.value, !!checked)}
                  />
                  <Label className="text-sm flex-1">{user.label}</Label>
                  <Badge variant="secondary" className="text-xs">
                    {user.count}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fields to Include */}
      <Card>
        <CardHeader>
          <CardTitle>Fields to Include</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(exportConfig.includeFields).map(([field, checked]) => (
              <div key={field} className="flex items-center space-x-2">
                <Checkbox
                  checked={checked}
                  onCheckedChange={(c) => handleFieldChange(field as keyof typeof exportConfig.includeFields, !!c)}
                />
                <Label className="text-sm capitalize">
                  {field.replace(/([A-Z])/g, ' $1')}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Export Options
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={exportConfig.compression}
              onCheckedChange={(checked) => setExportConfig(prev => ({ ...prev, compression: !!checked }))}
            />
            <Label className="text-sm">Compress files (ZIP format)</Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={exportConfig.splitFiles}
              onCheckedChange={(checked) => setExportConfig(prev => ({ ...prev, splitFiles: !!checked }))}
            />
            <Label className="text-sm">Split large files (1000 records per file)</Label>
          </div>

          <div>
            <Label className="text-sm font-medium">Maximum Records</Label>
            <Select 
              value={exportConfig.maxRecords} 
              onValueChange={(value) => setExportConfig(prev => ({ ...prev, maxRecords: value }))}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Records</SelectItem>
                <SelectItem value="1000">1,000 Records</SelectItem>
                <SelectItem value="5000">5,000 Records</SelectItem>
                <SelectItem value="10000">10,000 Records</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Export Summary:</strong> {getEstimatedRecords()} records will be exported in {exportConfig.format.toUpperCase()} format.
          {exportConfig.compression && " Files will be compressed."}
          {exportConfig.splitFiles && " Large files will be split."}
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderExporting = () => (
    <div className="text-center py-12 space-y-6">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw className="w-8 h-8 text-white animate-spin" />
      </div>
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Exporting Audit Logs</h3>
        <p className="text-muted-foreground mb-4">
          Preparing your {exportConfig.format.toUpperCase()} export with {getEstimatedRecords()} records...
        </p>
        <div className="space-y-3 max-w-md mx-auto">
          <Progress value={exportProgress} className="w-full" />
          <p className="text-sm text-muted-foreground">{exportProgress}% complete</p>
        </div>
      </div>
    </div>
  );

  const renderComplete = () => (
    <div className="space-y-6">
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Export Complete!</h3>
        <p className="text-muted-foreground">Your audit logs have been successfully exported.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Download Files
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-transparent dark:bg-blue-950/30 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">audit-logs-{new Date().toISOString().split('T')[0]}.{exportConfig.format}</p>
                  <p className="text-sm text-muted-foreground">
                    {getEstimatedRecords()} records • {exportFormats.find(f => f.value === exportConfig.format)?.size}
                  </p>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-center">
        <Button 
          onClick={() => {
            setCurrentStep('configure');
            setExportProgress(0);
          }}
          className="bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Export Again
        </Button>
        <Button variant="outline" onClick={onClose}>
          Done
        </Button>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 'configure': return renderConfigure();
      case 'exporting': return renderExporting();
      case 'complete': return renderComplete();
      default: return renderConfigure();
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={currentStep === 'complete' ? onClose : onBack}
              className="h-8 w-8 p-0"
            >
              ← 
            </Button>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Export Audit Logs</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {currentStep === 'configure' && 'Configure your export settings'}
                {currentStep === 'exporting' && 'Processing your export...'}
                {currentStep === 'complete' && 'Export ready for download'}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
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
      {currentStep === 'configure' && (
        <div className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex justify-between">
            <div className="text-sm text-muted-foreground">
              Estimated records: {getEstimatedRecords()}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleExport}
                className="bg-gradient-to-r from-blue-600 to-indigo-600"
              >
                <Download className="w-4 h-4 mr-2" />
                Start Export
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
