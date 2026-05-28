import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import {
  Filter,
  Search,
  X,
  RotateCcw,
  CheckCircle,
  Package,
  DollarSign,
  Calendar,
  TrendingUp,
  TrendingDown,
  AlertTriangle
} from "lucide-react";
import { UserRole } from "../../../App";

interface FilterInventoryFlowProps {
  onBack: () => void;
  onClose: () => void;
  currentRole: UserRole;
}

interface FilterState {
  categories: string[];
  stockStatus: string[];
  locations: string[];
  priceRange: { min: string; max: string };
  stockRange: { min: string; max: string };
  dateRange: { from: string; to: string };
  suppliers: string[];
  showOutOfStock: boolean;
  showLowStock: boolean;
  showOverstock: boolean;
}

export function FilterInventoryFlow({ onBack, onClose, currentRole }: FilterInventoryFlowProps) {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    stockStatus: [],
    locations: [],
    priceRange: { min: "", max: "" },
    stockRange: { min: "", max: "" },
    dateRange: { from: "", to: "" },
    suppliers: [],
    showOutOfStock: false,
    showLowStock: true,
    showOverstock: false
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [appliedFilters, setAppliedFilters] = useState<FilterState | null>(null);

  const categories = [
    "POS Terminals", "Receipt Printers", "Barcode Scanners", 
    "Cash Drawers", "Payment Devices", "Accessories", "Cables"
  ];

  const stockStatuses = [
    "In Stock", "Low Stock", "Out of Stock", "Overstocked", "Reserved"
  ];

  const locations = [
    "Zone A", "Zone B", "Zone C", "Zone D", 
    "Receiving", "Shipping", "Quality Control", "Maintenance"
  ];

  const suppliers = [
    "TechCorp Inc.", "Hardware Solutions", "POS Direct", 
    "Equipment Plus", "Device World", "Terminal Pro"
  ];

  const handleCategoryChange = (category: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      categories: checked 
        ? [...prev.categories, category]
        : prev.categories.filter(c => c !== category)
    }));
  };

  const handleStockStatusChange = (status: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      stockStatus: checked 
        ? [...prev.stockStatus, status]
        : prev.stockStatus.filter(s => s !== status)
    }));
  };

  const handleLocationChange = (location: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      locations: checked 
        ? [...prev.locations, location]
        : prev.locations.filter(l => l !== location)
    }));
  };

  const handleSupplierChange = (supplier: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      suppliers: checked 
        ? [...prev.suppliers, supplier]
        : prev.suppliers.filter(s => s !== supplier)
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      categories: [],
      stockStatus: [],
      locations: [],
      priceRange: { min: "", max: "" },
      stockRange: { min: "", max: "" },
      dateRange: { from: "", to: "" },
      suppliers: [],
      showOutOfStock: false,
      showLowStock: true,
      showOverstock: false
    });
    setSearchTerm("");
    setAppliedFilters(null);
  };

  const applyFilters = () => {
    setAppliedFilters({ ...filters });
    console.log("Applied filters:", filters);
  };

  const getActiveFiltersCount = () => {
    return filters.categories.length + 
           filters.stockStatus.length + 
           filters.locations.length + 
           filters.suppliers.length +
           (filters.priceRange.min || filters.priceRange.max ? 1 : 0) +
           (filters.stockRange.min || filters.stockRange.max ? 1 : 0) +
           (filters.dateRange.from || filters.dateRange.to ? 1 : 0) +
           (filters.showOutOfStock ? 1 : 0) +
           (filters.showOverstock ? 1 : 0);
  };

  const removeFilter = (type: string, value: string) => {
    switch (type) {
      case 'category':
        handleCategoryChange(value, false);
        break;
      case 'status':
        handleStockStatusChange(value, false);
        break;
      case 'location':
        handleLocationChange(value, false);
        break;
      case 'supplier':
        handleSupplierChange(value, false);
        break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search items within filtered results..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Active Filters */}
      {getActiveFiltersCount() > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Active Filters ({getActiveFiltersCount()})</CardTitle>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                <RotateCcw className="h-3 w-3 mr-1" />
                Clear All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {filters.categories.map(category => (
                <Badge key={category} variant="secondary" className="text-xs">
                  {category}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-3 w-3 p-0 ml-1 hover:bg-transparent"
                    onClick={() => removeFilter('category', category)}
                  >
                    <X className="h-2 w-2" />
                  </Button>
                </Badge>
              ))}
              {filters.stockStatus.map(status => (
                <Badge key={status} variant="secondary" className="text-xs">
                  {status}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-3 w-3 p-0 ml-1 hover:bg-transparent"
                    onClick={() => removeFilter('status', status)}
                  >
                    <X className="h-2 w-2" />
                  </Button>
                </Badge>
              ))}
              {filters.locations.map(location => (
                <Badge key={location} variant="secondary" className="text-xs">
                  {location}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-3 w-3 p-0 ml-1 hover:bg-transparent"
                    onClick={() => removeFilter('location', location)}
                  >
                    <X className="h-2 w-2" />
                  </Button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Categories
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {categories.map(category => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={category}
                  checked={filters.categories.includes(category)}
                  onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                />
                <Label htmlFor={category} className="text-sm">{category}</Label>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Stock Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Stock Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stockStatuses.map(status => (
              <div key={status} className="flex items-center space-x-2">
                <Checkbox
                  id={status}
                  checked={filters.stockStatus.includes(status)}
                  onCheckedChange={(checked) => handleStockStatusChange(status, checked as boolean)}
                />
                <Label htmlFor={status} className="text-sm">{status}</Label>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Locations */}
        {currentRole !== "fulfillment-staff" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Locations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {locations.map(location => (
                <div key={location} className="flex items-center space-x-2">
                  <Checkbox
                    id={location}
                    checked={filters.locations.includes(location)}
                    onCheckedChange={(checked) => handleLocationChange(location, checked as boolean)}
                  />
                  <Label htmlFor={location} className="text-sm">{location}</Label>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Suppliers */}
        {currentRole === "super-admin" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Suppliers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suppliers.map(supplier => (
                <div key={supplier} className="flex items-center space-x-2">
                  <Checkbox
                    id={supplier}
                    checked={filters.suppliers.includes(supplier)}
                    onCheckedChange={(checked) => handleSupplierChange(supplier, checked as boolean)}
                  />
                  <Label htmlFor={supplier} className="text-sm">{supplier}</Label>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Price Range */}
      {(currentRole === "warehouse-manager" || currentRole === "super-admin") && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Price Range
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minPrice">Min Price</Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="0.00"
                value={filters.priceRange.min}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  priceRange: { ...prev.priceRange, min: e.target.value }
                }))}
              />
            </div>
            <div>
              <Label htmlFor="maxPrice">Max Price</Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="999.99"
                value={filters.priceRange.max}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  priceRange: { ...prev.priceRange, max: e.target.value }
                }))}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stock Quantity Range */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Stock Quantity Range
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="minStock">Min Quantity</Label>
            <Input
              id="minStock"
              type="number"
              placeholder="0"
              value={filters.stockRange.min}
              onChange={(e) => setFilters(prev => ({
                ...prev,
                stockRange: { ...prev.stockRange, min: e.target.value }
              }))}
            />
          </div>
          <div>
            <Label htmlFor="maxStock">Max Quantity</Label>
            <Input
              id="maxStock"
              type="number"
              placeholder="1000"
              value={filters.stockRange.max}
              onChange={(e) => setFilters(prev => ({
                ...prev,
                stockRange: { ...prev.stockRange, max: e.target.value }
              }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="showOutOfStock"
              checked={filters.showOutOfStock}
              onCheckedChange={(checked) => setFilters(prev => ({
                ...prev,
                showOutOfStock: checked as boolean
              }))}
            />
            <Label htmlFor="showOutOfStock" className="text-sm flex items-center gap-2">
              <TrendingDown className="h-3 w-3 text-red-500" />
              Include Out of Stock Items
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="showLowStock"
              checked={filters.showLowStock}
              onCheckedChange={(checked) => setFilters(prev => ({
                ...prev,
                showLowStock: checked as boolean
              }))}
            />
            <Label htmlFor="showLowStock" className="text-sm flex items-center gap-2">
              <AlertTriangle className="h-3 w-3 text-yellow-500" />
              Show Low Stock Alerts
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="showOverstock"
              checked={filters.showOverstock}
              onCheckedChange={(checked) => setFilters(prev => ({
                ...prev,
                showOverstock: checked as boolean
              }))}
            />
            <Label htmlFor="showOverstock" className="text-sm flex items-center gap-2">
              <TrendingUp className="h-3 w-3 text-blue-500" />
              Show Overstocked Items
            </Label>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Cancel
        </Button>
        <Button variant="outline" onClick={clearAllFilters} className="flex-1">
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
        <Button 
          onClick={applyFilters} 
          className="flex-1 bg-gradient-to-r from-[#568EF5] to-[#4B36BF] hover:opacity-90"
        >
          <CheckCircle className="h-4 w-4 mr-2" />
          Apply Filters ({getActiveFiltersCount()})
        </Button>
      </div>
    </div>
  );
}
