import React, { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { 
  Filter, 
  Calendar as CalendarIcon, 
  X, 
  RefreshCw,
  CheckCircle,
  FileText,
  BarChart3,
  Clock,
  Users,
  Target
} from "lucide-react";
import { UserRole } from "../../../App";
// Simple date formatter without external dependencies
const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: '2-digit', 
    year: 'numeric' 
  });
};

interface ReportFilters {
  reportTypes: string[];
  status: string[];
  dateRange: {
    from: Date | null;
    to: Date | null;
  };
  scheduleFrequency: string[];
  recipients: string;
  formats: string[];
  size: {
    min: string;
    max: string;
  };
}

interface ReportsFilterFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  onApplyFilters: (filters: ReportFilters) => void;
}

export function ReportsFilterFlow({ onBack, onClose, currentRole, onApplyFilters }: ReportsFilterFlowProps) {
  const [filters, setFilters] = useState({
    reportTypes: [] as string[],
    status: [] as string[],
    dateRange: {
      from: null as Date | null,
      to: null as Date | null
    },
    scheduleFrequency: [] as string[],
    recipients: "",
    formats: [] as string[],
    size: {
      min: "",
      max: ""
    }
  });

  const [activeFiltersCount, setActiveFiltersCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const reportTypes = [
    { value: "operational", label: "Operational Reports", count: 12, color: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" },
    { value: "performance", label: "Performance Reports", count: 8, color: "bg-transparent dark:bg-purple-950/30 text-purple-800 dark:text-purple-400" },
    { value: "inventory", label: "Inventory Reports", count: 15, color: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" },
    { value: "technical", label: "Technical Reports", count: 6, color: "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" },
    { value: "analytics", label: "Analytics Reports", count: 10, color: "bg-transparent dark:bg-pink-950/30 text-pink-800 dark:text-pink-400" },
    { value: "custom", label: "Custom Reports", count: 4, color: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" }
  ];

  const statusOptions = [
    { value: "completed", label: "Completed", count: 34, color: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" },
    { value: "scheduled", label: "Scheduled", count: 12, color: "bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400" },
    { value: "failed", label: "Failed", count: 3, color: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" },
    { value: "running", label: "Running", count: 2, color: "bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400" }
  ];

  const scheduleFrequencies = [
    { value: "daily", label: "Daily", count: 18 },
    { value: "weekly", label: "Weekly", count: 12 },
    { value: "monthly", label: "Monthly", count: 8 },
    { value: "quarterly", label: "Quarterly", count: 3 },
    { value: "on-demand", label: "On-Demand", count: 14 }
  ];

  const formatOptions = [
    { value: "pdf", label: "PDF", count: 28 },
    { value: "excel", label: "Excel", count: 15 },
    { value: "csv", label: "CSV", count: 22 },
    { value: "html", label: "HTML", count: 8 }
  ];

  const handleFilterChange = (
    filterType: keyof ReportFilters,
    value: string | { from?: Date | null; to?: Date | null; min?: string; max?: string },
    checked?: boolean
  ) => {
    setFilters(prev => {
      const newFilters = { ...prev };

      if (filterType === 'reportTypes' || filterType === 'status' || filterType === 'scheduleFrequency' || filterType === 'formats') {
        const currentArray = newFilters[filterType];
        if (checked && typeof value === 'string') {
          newFilters[filterType] = [...currentArray, value];
        } else if (!checked && typeof value === 'string') {
          newFilters[filterType] = currentArray.filter(item => item !== value);
        }
      } else if (filterType === 'dateRange' && typeof value === 'object') {
        newFilters.dateRange = value as { from: Date | null; to: Date | null };
      } else if (filterType === 'size' && typeof value === 'object') {
        newFilters.size = value as { min: string; max: string };
      } else if (filterType === 'recipients' && typeof value === 'string') {
        newFilters.recipients = value;
      }

      return newFilters;
    });
  };

  const calculateActiveFilters = () => {
    let count = 0;
    if (filters.reportTypes.length > 0) count++;
    if (filters.status.length > 0) count++;
    if (filters.dateRange.from || filters.dateRange.to) count++;
    if (filters.scheduleFrequency.length > 0) count++;
    if (filters.recipients) count++;
    if (filters.formats.length > 0) count++;
    if (filters.size.min || filters.size.max) count++;
    
    setActiveFiltersCount(count);
    return count;
  };

  const clearAllFilters = () => {
    setFilters({
      reportTypes: [],
      status: [],
      dateRange: { from: null, to: null },
      scheduleFrequency: [],
      recipients: "",
      formats: [],
      size: { min: "", max: "" }
    });
    setActiveFiltersCount(0);
  };

  const handleApplyFilters = () => {
    const activeCount = calculateActiveFilters();
    setActiveFiltersCount(activeCount);
    onApplyFilters(filters);
    onClose();
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const renderCheckboxGroup = (
    options: { value: string; label: string; count: number; color?: string }[],
    filterType: 'reportTypes' | 'status' | 'scheduleFrequency' | 'formats',
    title: string
  ) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <AsyncDataContainer
          isLoading={isLoading}
          error={null}
        >
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {options.map(option => (
            <div key={option.value} className="flex items-center justify-between p-2 rounded hover:bg-muted">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={filters[filterType].includes(option.value)}
                  onCheckedChange={(checked) => handleFilterChange(filterType, option.value, checked === true ? true : undefined)}
                />
                <label className="text-sm cursor-pointer">{option.label}</label>
              </div>
              <Badge className={`${option.color || 'bg-muted text-foreground'} text-xs`}>
                {option.count}
              </Badge>
            </div>
          ))}
          </div>
        </AsyncDataContainer>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div>
              <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter Reports
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Apply filters to find specific reports and analytics
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {activeFiltersCount} active
              </Badge>
            )}

          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Quick Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={filters.status.includes("completed") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange("status", "completed", !filters.status.includes("completed"))}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Completed
                  </Button>
                  <Button
                    variant={filters.reportTypes.includes("operational") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange("reportTypes", "operational", !filters.reportTypes.includes("operational"))}
                  >
                    <FileText className="w-4 h-4 mr-1" />
                    Operational
                  </Button>
                  <Button
                    variant={filters.scheduleFrequency.includes("daily") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange("scheduleFrequency", "daily", !filters.scheduleFrequency.includes("daily"))}
                  >
                    <Clock className="w-4 h-4 mr-1" />
                    Daily
                  </Button>
                  <Button
                    variant={filters.formats.includes("pdf") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange("formats", "pdf", !filters.formats.includes("pdf"))}
                  >
                    PDF Only
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Report Type Filter */}
            {renderCheckboxGroup(reportTypes, "reportTypes", "Report Type")}

            {/* Status Filter */}
            {renderCheckboxGroup(statusOptions, "status", "Report Status")}

            {/* Date Range Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Date Range</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">From Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          {filters.dateRange.from ? formatDate(filters.dateRange.from) : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={filters.dateRange.from ?? undefined}
                          onSelect={(date) => handleFilterChange("dateRange", { ...filters.dateRange, from: date })}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="text-sm">To Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          {filters.dateRange.to ? formatDate(filters.dateRange.to) : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={filters.dateRange.to ?? undefined}
                          onSelect={(date) => handleFilterChange("dateRange", { ...filters.dateRange, to: date })}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Schedule Frequency Filter */}
            {renderCheckboxGroup(scheduleFrequencies, "scheduleFrequency", "Schedule Frequency")}

            {/* Format Filter */}
            {renderCheckboxGroup(formatOptions, "formats", "File Format")}

            {/* File Size Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">File Size Range</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">Minimum Size (MB)</Label>
                    <Select 
                      value={filters.size.min} 
                      onValueChange={(value) => handleFilterChange("size", { ...filters.size, min: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Any</SelectItem>
                        <SelectItem value="1">1 MB</SelectItem>
                        <SelectItem value="5">5 MB</SelectItem>
                        <SelectItem value="10">10 MB</SelectItem>
                        <SelectItem value="50">50 MB</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm">Maximum Size (MB)</Label>
                    <Select 
                      value={filters.size.max} 
                      onValueChange={(value) => handleFilterChange("size", { ...filters.size, max: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Any" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Any</SelectItem>
                        <SelectItem value="10">10 MB</SelectItem>
                        <SelectItem value="50">50 MB</SelectItem>
                        <SelectItem value="100">100 MB</SelectItem>
                        <SelectItem value="500">500 MB</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Active Filters Summary */}
            {activeFiltersCount > 0 && (
              <Card className="border-blue-200 dark:border-blue-800 bg-transparent dark:bg-blue-950/20">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-blue-900">Active Filters</h4>
                      <p className="text-sm text-blue-700">{activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} applied</p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={clearAllFilters}
                      className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-950/30 dark:bg-blue-950/30"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Clear All
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Fixed Footer */}
      <div className="flex-shrink-0 border-t bg-card px-6 py-4">
        <div className="flex justify-between">
          <Button variant="outline" onClick={clearAllFilters}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Clear Filters
          </Button>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleApplyFilters}
              className="bg-gradient-to-r from-blue-600 to-indigo-600"
            >
              Apply Filters
              {activeFiltersCount > 0 && (
                <Badge className="ml-2 bg-card text-blue-600 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
