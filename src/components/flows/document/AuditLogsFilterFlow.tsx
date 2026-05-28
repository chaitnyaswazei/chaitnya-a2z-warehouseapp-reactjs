import React, { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Input } from "../../ui/input";
import { 
  Filter, 
  Calendar as CalendarIcon, 
  X, 
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  User,
  Activity,
  Shield,
  Database,
  Search,
  Clock
} from "lucide-react";
import { UserRole } from "../../../App";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface AuditLogFilters {
  severity: string[];
  actions: string[];
  users: string[];
  modules: string[];
  dateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  presetRange: string;
  ipAddress: string;
  resourceTypes: string[];
  locations: string[];
}

interface AuditLogsFilterFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
  onApplyFilters: (filters: AuditLogFilters) => void;
}

export function AuditLogsFilterFlow({ onBack, onClose, currentRole, onApplyFilters }: AuditLogsFilterFlowProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<{
    severity: string[];
    actions: string[];
    users: string[];
    modules: string[];
    dateRange: {
      from: Date | undefined;
      to: Date | undefined;
    };
    presetRange: string;
    ipAddress: string;
    resourceTypes: string[];
    locations: string[];
  }>({
    severity: [],
    actions: [],
    users: [],
    modules: [],
    dateRange: {
      from: undefined,
      to: undefined
    },
    presetRange: 'last-7-days',
    ipAddress: '',
    resourceTypes: [],
    locations: []
  });

  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Simple date formatter
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: '2-digit', 
      year: 'numeric' 
    });
  };

  const severityOptions = [
    { value: 'info', label: 'Info', count: 1045, color: 'bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400' },
    { value: 'warning', label: 'Warning', count: 234, color: 'bg-transparent dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-400' },
    { value: 'high', label: 'High', count: 67, color: 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' },
    { value: 'critical', label: 'Critical', count: 12, color: 'bg-transparent dark:bg-red-950/30 text-red-800 dark:text-red-400' }
  ];

  const actionOptions = [
    { value: 'order_updated', label: 'Order Updated', count: 345, icon: Activity },
    { value: 'user_login', label: 'User Login', count: 298, icon: User },
    { value: 'inventory_adjustment', label: 'Inventory Adjustment', count: 156, icon: Database },
    { value: 'device_configuration', label: 'Device Configuration', count: 89, icon: Shield },
    { value: 'failed_login', label: 'Failed Login', count: 23, icon: AlertTriangle },
    { value: 'user_role_changed', label: 'User Role Changed', count: 34, icon: User },
    { value: 'data_export', label: 'Data Export', count: 45, icon: Database },
    { value: 'automated_backup', label: 'Automated Backup', count: 78, icon: Database }
  ];

  const userOptions = [
    { value: 'john.smith@warehouse.com', label: 'John Smith', count: 156, role: 'warehouse-manager' },
    { value: 'sarah.chen@warehouse.com', label: 'Sarah Chen', count: 134, role: 'fulfillment-staff' },
    { value: 'mike.davis@warehouse.com', label: 'Mike Davis', count: 98, role: 'fulfillment-staff' },
    { value: 'admin@warehouse.com', label: 'Admin User', count: 67, role: 'super-admin' },
    { value: 'system@warehouse.com', label: 'System', count: 445, role: 'system' }
  ];

  const moduleOptions = [
    { value: 'authentication', label: 'Authentication', count: 234 },
    { value: 'order-management', label: 'Order Management', count: 456 },
    { value: 'inventory', label: 'Inventory', count: 345 },
    { value: 'device-management', label: 'Device Management', count: 123 },
    { value: 'user-management', label: 'User Management', count: 89 },
    { value: 'system', label: 'System', count: 567 }
  ];

  const resourceTypeOptions = [
    { value: 'order', label: 'Orders', count: 456 },
    { value: 'inventory', label: 'Inventory Items', count: 234 },
    { value: 'device', label: 'Devices', count: 123 },
    { value: 'user', label: 'Users', count: 89 },
    { value: 'system', label: 'System', count: 234 }
  ];

  const locationOptions = [
    { value: 'san-francisco', label: 'San Francisco, CA', count: 789 },
    { value: 'new-york', label: 'New York, NY', count: 456 },
    { value: 'chicago', label: 'Chicago, IL', count: 234 },
    { value: 'data-center', label: 'Data Center', count: 123 },
    { value: 'unknown', label: 'Unknown', count: 45 }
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

  const handleFilterChange = (filterType: 'severity' | 'actions' | 'users' | 'modules' | 'resourceTypes' | 'locations', value: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: checked 
        ? [...prev[filterType], value]
        : prev[filterType].filter((item: string) => item !== value)
    }));
  };

  const calculateActiveFilters = () => {
    let count = 0;
    if (filters.severity.length > 0) count++;
    if (filters.actions.length > 0) count++;
    if (filters.users.length > 0) count++;
    if (filters.modules.length > 0) count++;
    if (filters.resourceTypes.length > 0) count++;
    if (filters.locations.length > 0) count++;
    if (filters.dateRange.from || filters.dateRange.to) count++;
    if (filters.ipAddress) count++;
    
    setActiveFiltersCount(count);
    return count;
  };

  const clearAllFilters = () => {
    setFilters({
      severity: [],
      actions: [],
      users: [],
      modules: [],
      dateRange: { from: undefined, to: undefined },
      presetRange: 'last-7-days',
      ipAddress: '',
      resourceTypes: [],
      locations: []
    });
    setActiveFiltersCount(0);
  };

  const handleApplyFilters = () => {
    const activeCount = calculateActiveFilters();
    setActiveFiltersCount(activeCount);
    onApplyFilters(filters);
    onClose();
  };

  interface CheckboxOption {
    value: string;
    label: string;
    count: number;
    color?: string;
    icon?: React.ComponentType<{ className?: string }>;
    role?: string;
    description?: string;
  }

  const renderCheckboxGroup = (options: CheckboxOption[], filterType: 'severity' | 'actions' | 'users' | 'modules' | 'resourceTypes' | 'locations', title: string, IconComponent?: React.ComponentType<{ className?: string }>) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          {IconComponent && <IconComponent className="w-4 h-4" />}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {options.map(option => {
            const OptionIcon = option.icon;
            return (
              <div key={option.value} className="flex items-center justify-between p-2 rounded hover:bg-muted">
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={filters[filterType].includes(option.value)}
                    onCheckedChange={(checked) => handleFilterChange(filterType, option.value, !!checked)}
                  />
                  <div className="flex items-center gap-2">
                    {OptionIcon && <OptionIcon className="w-3 h-3 text-muted-foreground" />}
                    <label className="text-sm cursor-pointer">{option.label}</label>
                  </div>
                </div>
                <Badge className={`${option.color || 'bg-muted text-foreground'} text-xs`}>
                  {option.count}
                </Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Fixed Header */}
      <div className="flex-shrink-0 border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="h-8 w-8 p-0"
            >
              ← 
            </Button>
            <div>
              <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter Audit Logs
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Apply filters to find specific audit events
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400">
                {activeFiltersCount} active
              </Badge>
            )}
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
                    variant={filters.severity.includes("critical") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange("severity", "critical", !filters.severity.includes("critical"))}
                  >
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    Critical
                  </Button>
                  <Button
                    variant={filters.actions.includes("failed_login") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange("actions", "failed_login", !filters.actions.includes("failed_login"))}
                  >
                    <Shield className="w-4 h-4 mr-1" />
                    Failed Logins
                  </Button>
                  <Button
                    variant={filters.users.includes("system@warehouse.com") ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleFilterChange("users", "system@warehouse.com", !filters.users.includes("system@warehouse.com"))}
                  >
                    <Database className="w-4 h-4 mr-1" />
                    System Events
                  </Button>
                  <Button
                    variant={filters.presetRange === "today" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilters(prev => ({ ...prev, presetRange: "today" }))}
                  >
                    <Clock className="w-4 h-4 mr-1" />
                    Today Only
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Date Range */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <CalendarIcon className="w-4 h-4" />
                  Date Range
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Time Period</Label>
                  <Select 
                    value={filters.presetRange} 
                    onValueChange={(value) => setFilters(prev => ({ ...prev, presetRange: value }))}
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

                {filters.presetRange === 'custom' && (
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
                            selected={filters.dateRange.from}
                            onSelect={(date) => setFilters(prev => ({ 
                              ...prev, 
                              dateRange: { ...prev.dateRange, from: date } 
                            }))}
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
                            selected={filters.dateRange.to}
                            onSelect={(date) => setFilters(prev => ({ 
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

            {/* IP Address Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Search className="w-4 h-4" />
                  IP Address Filter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search by IP address (e.g., 192.168.1.45)"
                    className="pl-10"
                    value={filters.ipAddress}
                    onChange={(e) => setFilters(prev => ({ ...prev, ipAddress: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Severity Filter */}
            {renderCheckboxGroup(severityOptions, "severity", "Severity Levels", AlertTriangle)}

            {/* Actions Filter */}
            {renderCheckboxGroup(actionOptions, "actions", "Actions", Activity)}

            {/* Users Filter */}
            {renderCheckboxGroup(userOptions, "users", "Users", User)}

            {/* Modules Filter */}
            {renderCheckboxGroup(moduleOptions, "modules", "Modules", Database)}

            {/* Resource Types Filter */}
            {renderCheckboxGroup(resourceTypeOptions, "resourceTypes", "Resource Types")}

            {/* Locations Filter */}
            {renderCheckboxGroup(locationOptions, "locations", "Locations")}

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
