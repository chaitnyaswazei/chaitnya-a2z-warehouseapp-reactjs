import { useState, useEffect } from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Button } from "../../ui/button";
import { Search, Filter, X, Users } from "lucide-react";
import { DeviceFilters as DeviceFiltersType, DEVICE_FILTER_OPTIONS } from "../constants/deviceMonitorData";
import { AsyncDataContainer } from "../../ui/async-data-container";

export interface DeviceFiltersProps {
  searchTerm: string;
  filters: DeviceFiltersType;
  onSearchChange: (search: string) => void;
  onFiltersChange: (filters: Partial<DeviceFiltersType>) => void;
  onClearFilters: () => void;
  showAssignedUser?: boolean;
  className?: string;
}

export function DeviceFilters({
  searchTerm,
  filters,
  onSearchChange,
  onFiltersChange,
  onClearFilters,
  showAssignedUser = true,
  className = ""
}: DeviceFiltersProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const hasActiveFilters = searchTerm || 
    filters.status !== 'all' || 
    filters.type !== 'all' || 
    filters.location !== 'all' || 
    filters.battery !== 'all' ||
    (showAssignedUser && filters.assignedUser !== 'all');

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className={`space-y-4 p-4 lg:p-6 border-b bg-muted ${className}`}>
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search devices by name, type, user, location, or serial number..."
          className="pl-10 pr-4"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            onClick={() => onSearchChange('')}
          >
            <X className="w-3 h-3" />
          </Button>
        )}
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
        <div className="flex items-center gap-2 flex-shrink-0">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Label className="text-sm font-medium">Filters:</Label>
        </div>
        
        <div className="flex flex-wrap items-center gap-2 lg:gap-3 flex-1">
          {/* Status Filter */}
          <div className="min-w-[120px]">
            <Select 
              value={filters.status} 
              onValueChange={(value) => onFiltersChange({ status: value })}
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DEVICE_FILTER_OPTIONS.status.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Type Filter */}
          <div className="min-w-[140px]">
            <Select 
              value={filters.type} 
              onValueChange={(value) => onFiltersChange({ type: value })}
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DEVICE_FILTER_OPTIONS.type.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Battery Filter */}
          <div className="min-w-[120px]">
            <Select 
              value={filters.battery} 
              onValueChange={(value) => onFiltersChange({ battery: value })}
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DEVICE_FILTER_OPTIONS.battery.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Location Filter */}
          <div className="min-w-[120px]">
            <Input
              placeholder="Location..."
              className="h-9"
              value={filters.location === 'all' ? '' : filters.location}
              onChange={(e) => onFiltersChange({ location: e.target.value || 'all' })}
            />
          </div>

          {/* Assigned User Filter - Only show for managers/admins */}
          {showAssignedUser && (
            <div className="min-w-[120px]">
              <div className="relative">
                <Users className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground w-3 h-3" />
                <Input
                  placeholder="Assigned to..."
                  className="h-9 pl-7"
                  value={filters.assignedUser === 'all' ? '' : filters.assignedUser}
                  onChange={(e) => onFiltersChange({ assignedUser: e.target.value || 'all' })}
                />
              </div>
            </div>
          )}
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            className="flex items-center gap-1 whitespace-nowrap"
          >
            <X className="w-3 h-3" />
            Clear
          </Button>
        )}
      </div>

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t">
          <span className="text-xs text-muted-foreground">Active filters:</span>
          {searchTerm && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs rounded-md">
              Search: "{searchTerm}"
              <button onClick={() => onSearchChange('')}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.status !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs rounded-md">
              Status: {DEVICE_FILTER_OPTIONS.status.find(o => o.value === filters.status)?.label}
              <button onClick={() => onFiltersChange({ status: 'all' })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.type !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs rounded-md">
              Type: {DEVICE_FILTER_OPTIONS.type.find(o => o.value === filters.type)?.label}
              <button onClick={() => onFiltersChange({ type: 'all' })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.battery !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs rounded-md">
              Battery: {DEVICE_FILTER_OPTIONS.battery.find(o => o.value === filters.battery)?.label}
              <button onClick={() => onFiltersChange({ battery: 'all' })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.location !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs rounded-md">
              Location: {filters.location}
              <button onClick={() => onFiltersChange({ location: 'all' })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {showAssignedUser && filters.assignedUser !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-transparent dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-xs rounded-md">
              User: {filters.assignedUser}
              <button onClick={() => onFiltersChange({ assignedUser: 'all' })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
    </AsyncDataContainer>
  );
}
