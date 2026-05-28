import { useState, useEffect } from "react";
import { AsyncDataContainer } from "../../ui/async-data-container";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { 
  Filter, 
  X, 
  Search, 
  Calendar, 
  FileText,
  User,
  CheckCircle,
  RefreshCw
} from "lucide-react";
import { UserRole } from "../../../App";

interface FilterState {
  status: string[];
  category: string[];
  priority: string[];
  merchant: string;
  dateRange: {
    start: string | null;
    end: string | null;
  };
  fileType: string[];
  uploadedBy: string[];
  reviewedBy: string[];
}

type ArrayFilterKey = 'status' | 'category' | 'priority' | 'fileType' | 'uploadedBy' | 'reviewedBy';

interface MerchantFilterFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  onApplyFilters: (filters: FilterState) => void;
}

export function MerchantFilterFlow({ onBack, onClose, currentRole, onApplyFilters }: MerchantFilterFlowProps) {
  const [filters, setFilters] = useState<FilterState>({
    status: [],
    category: [],
    priority: [],
    merchant: "",
    dateRange: {
      start: null,
      end: null
    },
    fileType: [],
    uploadedBy: [],
    reviewedBy: []
  });

  const [activeFiltersCount, setActiveFiltersCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const statusOptions = [
    { value: "pending-review", label: "Pending Review", count: 23 },
    { value: "processing", label: "Processing", count: 8 },
    { value: "approved", label: "Approved", count: 156 },
    { value: "rejected", label: "Rejected", count: 12 }
  ];

  const categoryOptions = [
    { value: "business-documents", label: "Business Documents", count: 34 },
    { value: "tax-documents", label: "Tax Documents", count: 18 },
    { value: "store-images", label: "Store Images", count: 22 },
    { value: "insurance-documents", label: "Insurance Documents", count: 11 },
    { value: "product-images", label: "Product Images", count: 15 },
    { value: "legal-documents", label: "Legal Documents", count: 8 },
    { value: "financial-records", label: "Financial Records", count: 5 }
  ];

  const priorityOptions = [
    { value: "high", label: "High", count: 45, color: "bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400" },
    { value: "medium", label: "Medium", count: 78, color: "bg-transparent dark:bg-orange-950/30 text-orange-800 dark:text-orange-400" },
    { value: "low", label: "Low", count: 32, color: "bg-transparent dark:bg-green-950/30 text-green-800 dark:text-green-400" }
  ];

  const fileTypeOptions = [
    { value: "document", label: "Documents (PDF, DOC)", count: 89 },
    { value: "image", label: "Images (JPG, PNG)", count: 45 },
    { value: "archive", label: "Archives (ZIP, RAR)", count: 21 }
  ];

  const uploaderOptions = [
    { value: "john-smith", label: "John Smith", count: 34 },
    { value: "sarah-johnson", label: "Sarah Johnson", count: 28 },
    { value: "mike-chen", label: "Mike Chen", count: 19 },
    { value: "lisa-wang", label: "Lisa Wang", count: 15 }
  ];

  const merchantOptions = [
    "TechCorp Solutions",
    "Quick Mart", 
    "Urban Style",
    "Food Haven",
    "Retail Express",
    "Green Valley Market",
    "Coffee Corner"
  ];

  const handleArrayFilterChange = (filterType: ArrayFilterKey, value: string, checked: boolean) => {
    setFilters(prev => {
      const currentArray = prev[filterType];
      if (checked) {
        return { ...prev, [filterType]: [...currentArray, value] };
      } else {
        return { ...prev, [filterType]: currentArray.filter(item => item !== value) };
      }
    });
  };

  const handleMerchantChange = (value: string) => {
    setFilters(prev => ({ ...prev, merchant: value }));
  };

  const calculateActiveFilters = () => {
    let count = 0;
    if (filters.status.length > 0) count++;
    if (filters.category.length > 0) count++;
    if (filters.priority.length > 0) count++;
    if (filters.merchant) count++;
    if (filters.dateRange.start || filters.dateRange.end) count++;
    if (filters.fileType.length > 0) count++;
    if (filters.uploadedBy.length > 0) count++;
    if (filters.reviewedBy.length > 0) count++;
    
    setActiveFiltersCount(count);
    return count;
  };

  const clearAllFilters = () => {
    setFilters({
      status: [],
      category: [],
      priority: [],
      merchant: "",
      dateRange: { start: null, end: null },
      fileType: [],
      uploadedBy: [],
      reviewedBy: []
    });
    setActiveFiltersCount(0);
  };

  const handleApplyFilters = () => {
    const activeCount = calculateActiveFilters();
    setActiveFiltersCount(activeCount);
    onApplyFilters(filters);
    onClose();
  };

  interface FilterOption {
    value: string;
    label: string;
    count: number;
    color?: string;
  }

  const renderCheckboxGroup = (options: FilterOption[], filterType: ArrayFilterKey, title: string) => (
    <div className="space-y-3">
      <Label className="text-base font-medium">{title}</Label>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {options.map(option => (
          <div key={option.value} className="flex items-center justify-between p-2 rounded hover:bg-muted">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={filters[filterType].includes(option.value)}
                onCheckedChange={(checked) => handleArrayFilterChange(filterType, option.value, !!checked)}
              />
              <label className="text-sm cursor-pointer">{option.label}</label>
            </div>
            <div className="flex items-center gap-2">
              {option.color && (
                <Badge className={`${option.color} text-xs`}>
                  {option.count}
                </Badge>
              )}
              {!option.color && (
                <span className="text-xs text-muted-foreground">{option.count}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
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
                Filter Documents
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Apply filters to find specific documents and uploads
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
                    variant={filters.status.includes("pending-review") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleArrayFilterChange("status", "pending-review", !filters.status.includes("pending-review"))}
                  >
                    Pending Review
                  </Button>
                  <Button
                    variant={filters.priority.includes("high") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleArrayFilterChange("priority", "high", !filters.priority.includes("high"))}
                  >
                    High Priority
                  </Button>
                  <Button
                    variant={filters.category.includes("business-documents") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleArrayFilterChange("category", "business-documents", !filters.category.includes("business-documents"))}
                  >
                    Business Docs
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Status Filter */}
            <Card>
              <CardContent className="pt-6">
                {renderCheckboxGroup(statusOptions, "status", "Document Status")}
              </CardContent>
            </Card>

            {/* Category Filter */}
            <Card>
              <CardContent className="pt-6">
                {renderCheckboxGroup(categoryOptions, "category", "Document Category")}
              </CardContent>
            </Card>

            {/* Priority Filter */}
            <Card>
              <CardContent className="pt-6">
                {renderCheckboxGroup(priorityOptions, "priority", "Priority Level")}
              </CardContent>
            </Card>

            {/* Merchant Filter */}
            <Card>
              <CardContent className="pt-6 space-y-3">
                <Label className="text-base font-medium">Merchant</Label>
                <Select 
                  value={filters.merchant} 
                  onValueChange={handleMerchantChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select merchant" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Merchants</SelectItem>
                    {merchantOptions.map(merchant => (
                      <SelectItem key={merchant} value={merchant}>
                        {merchant}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Date Range Filter */}
            <Card>
              <CardContent className="pt-6 space-y-3">
                <Label className="text-base font-medium">Upload Date Range</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">Start Date</Label>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <Calendar className="w-4 h-4 mr-2" />
                      {filters.dateRange.start ? filters.dateRange.start : "Select date"}
                    </Button>
                  </div>
                  <div>
                    <Label className="text-sm">End Date</Label>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <Calendar className="w-4 h-4 mr-2" />
                      {filters.dateRange.end ? filters.dateRange.end : "Select date"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* File Type Filter */}
            <Card>
              <CardContent className="pt-6">
                {renderCheckboxGroup(fileTypeOptions, "fileType", "File Type")}
              </CardContent>
            </Card>

            {/* Uploaded By Filter */}
            <Card>
              <CardContent className="pt-6">
                {renderCheckboxGroup(uploaderOptions, "uploadedBy", "Uploaded By")}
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
